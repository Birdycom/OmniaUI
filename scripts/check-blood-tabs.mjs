// File: scripts/check-blood-tabs.mjs | Map: every free demo on ui/components + ui/blocks -> the Blood tab as the site builds it ->
// one Blood program -> run it -> compare each rendered fragment with the HTML tab
//
// npm run check:blood                       all pages
// npm run check:blood -- --pages a.html,b.html

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { REPO, listPages, parseDemos } from "./lib/code-tabs.mjs";
import { orderDemoCodes, withBlood } from "../apps/site/src/lib/transform.mjs";
import { BLOOD_VERSION, bloodIcons } from "../packages/ui/bin/lib/blood.mjs";
import { buildSubset, bloodSource } from "../packages/ui/bin/lib/webicons.mjs";

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const only = opt("--pages")?.split(",").map((p) => p.trim().replace(/\\/g, "/")).filter(Boolean);

const TMP = path.join(REPO, "node_modules/.cache/blood-check");
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });

// Collect demos with Blood tabs
const demos = []; // { name, htmlCode, bloodCode }
let skipped = 0;

for (const page of listPages()) {
  if (only && !only.some((o) => page.rel === o || `${page.page}.html` === o || page.page === o)) continue;
  for (const demo of parseDemos(fs.readFileSync(page.file, "utf8"))) {
    if (demo.pro) continue;
    // Filter to non-empty codes, then order and add Blood tab
    const nonEmpty = demo.codes.filter((c) => c.code.trim());
    const codes = withBlood(orderDemoCodes(nonEmpty, demo.preview));
    const htmlTab = codes.find((c) => c.lang === "html");
    const bloodTab = codes.find((c) => c.lang === "blood");
    if (!bloodTab) { skipped++; continue; }
    const name = `${page.folder}/${page.page}#${demo.index} ${demo.title}`;
    demos.push({ name, htmlCode: htmlTab?.code || "", bloodCode: bloodTab.code });
  }
}

if (!demos.length) {
  console.log(`[check:blood] OK: 0 demos (${skipped} skipped), 0 icons`);
  process.exit(0);
}

// Collect all icon names from all HTML codes
const allIconNames = new Set();
for (const d of demos) {
  for (const n of bloodIcons(d.htmlCode)) allIconNames.add(n);
}

// Build icon subset
const { icons, missing } = await buildSubset([...allIconNames], REPO);
if (missing.length) {
  console.error(`[check:blood] Missing icons: ${missing.join(", ")}`);
  process.exit(1);
}

// Write package.blood
fs.writeFileSync(path.join(TMP, "package.blood"), 'Package {\n    name: "my_app"\n    entry: "my_app.main"\n    deps: [Dep { name: "html", source: .Blood }]\n}\n');

// Write icons.blood
fs.writeFileSync(path.join(TMP, "icons.blood"), bloodSource(icons, "my_app.icons"));

// Write function files (60 per file)
const FN_PER_FILE = 60;
const fnFiles = [];
for (let i = 0; i < demos.length; i += FN_PER_FILE) {
  const chunk = demos.slice(i, i + FN_PER_FILE);
  const lines = ["namespace my_app", ""];
  for (let j = 0; j < chunk.length; j++) {
    const globalIdx = i + j;
    const fnName = `s${globalIdx}`;
    const bloodCode = chunk[j].bloodCode.replace("pub fn example()", `priv fn ${fnName}()`);
    lines.push(bloodCode);
    lines.push("");
  }
  const fileName = `s${Math.floor(i / FN_PER_FILE)}.blood`;
  fs.writeFileSync(path.join(TMP, fileName), lines.join("\n"));
  fnFiles.push(fileName);
}

// Write main.blood
const calls = demos.map((_, i) => `    out.push_str("\\u{1}${i}\\n");\n    out.push_str(s${i}().as_str());`);
const mainSrc = `namespace my_app

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    let out = std.bytes.Bytes.new()
${calls.join("\n")}
    std.sys.Stdio.write_out(out)?
}
`;
fs.writeFileSync(path.join(TMP, "main.blood"), mainSrc);

// Run blood pkg lock if no package.lock
const lockFile = path.join(TMP, "package.lock");
const bloodCmd = process.env.BLOOD || "blood";
if (!fs.existsSync(lockFile)) {
  try {
    execFileSync(bloodCmd, ["pkg", "lock"], { cwd: TMP, windowsHide: true, encoding: "utf8", maxBuffer: 64 << 20 });
  } catch (e) {
    if (e.code === "ENOENT") {
      console.error("blood not found: set BLOOD to the path of the program, or put it in PATH");
      process.exit(2);
    }
    const output = `${e.stdout || ""}${e.stderr || ""}`.split("\n");
    console.error(output.slice(-60).join("\n"));
    process.exit(1);
  }
}

// Run the Blood program
let runOutput = "";
try {
  runOutput = execFileSync(bloodCmd, ["run"], { cwd: TMP, windowsHide: true, encoding: "utf8", maxBuffer: 64 << 20 });
} catch (e) {
  if (e.code === "ENOENT") {
    console.error("blood not found: set BLOOD to the path of the program, or put it in PATH");
    process.exit(2);
  }
  const output = `${e.stdout || ""}${e.stderr || ""}`.split("\n");
  console.error(output.slice(-60).join("\n"));
  process.exit(1);
}

// Parse the output: each fragment starts with \u{1}N\n followed by the rendered HTML
const fragments = new Map();
const parts = runOutput.split("\u0001");
for (const part of parts) {
  if (!part) continue;
  const nlIdx = part.indexOf("\n");
  if (nlIdx < 0) continue;
  const idxStr = part.slice(0, nlIdx).trim();
  const idx = parseInt(idxStr, 10);
  if (isNaN(idx)) continue;
  fragments.set(idx, part.slice(nlIdx + 1));
}

// The rendered SVG of every icon -> its name, so a wrong icon is an error too
const svgName = new Map([...bloodSource(icons, "my_app.icons").matchAll(/^ {8}"([^"]+)" => r(#+)"([\s\S]*?)"\2$/gm)].map((m) => [m[3], m[1]]));

// Both sides: an icon, with the span around it that carries its class or label, becomes <i-icon set:name>
function normalize(html) {
  let s = html.replace(/<svg class="oc-icon[^"]*"([\s\S]*?<\/svg>)/g, (all, rest) => `<i-icon ${svgName.get(rest) ?? "unknown"}>`);
  s = s.replace(/<iconify-icon((?:\s+(?:icon|aria-hidden|aria-label|class)="[^"]*")*)\s*(?:\/>|>\s*<\/iconify-icon>)/g, (all, attrs) => `<i-icon ${attrs.match(/icon="([^"]*)"/)?.[1]}>`);
  for (let before = ""; before !== s;) { before = s; s = s.replace(/<span(?: [^>]*)?>(<i-icon [^>]*>)<\/span>/g, "$1"); }
  // Normalize line endings and trim trailing spaces per line
  s = s.replace(/\r\n/g, "\n");
  const lines = s.split("\n").map((l) => l.replace(/\s+$/, ""));
  // Strip outer blank lines
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  return lines.join("\n");
}

// Compare
const errors = [];
for (let i = 0; i < demos.length; i++) {
  const rendered = fragments.get(i);
  if (rendered === undefined) {
    errors.push(`${demos[i].name}: no output fragment`);
    continue;
  }
  const normalizedRendered = normalize(rendered);
  const normalizedSource = normalize(demos[i].htmlCode);
  if (normalizedRendered !== normalizedSource) {
    // Find first differing line
    const rLines = normalizedRendered.split("\n");
    const sLines = normalizedSource.split("\n");
    let firstDiff = -1;
    const maxLen = Math.max(rLines.length, sLines.length);
    for (let j = 0; j < maxLen; j++) {
      if ((rLines[j] || "") !== (sLines[j] || "")) { firstDiff = j; break; }
    }
    errors.push(`${demos[i].name}: mismatch at line ${firstDiff + 1}\n  rendered: ${(rLines[firstDiff] || "").slice(0, 200)}\n  source:   ${(sLines[firstDiff] || "").slice(0, 200)}`);
  }
}

// The version the site names must be the one that ran
let bloodVersion = "unknown";
try {
  bloodVersion = execFileSync(bloodCmd, ["--version"], { windowsHide: true, encoding: "utf8", maxBuffer: 1 << 20 }).trim();
} catch {}

if (!bloodVersion.includes(BLOOD_VERSION)) errors.push(`this is Blood ${bloodVersion}, but BLOOD_VERSION in packages/ui/bin/lib/blood.mjs is ${BLOOD_VERSION}`);

if (errors.length) {
  console.error(`[check:blood] ${errors.length} error(s):`);
  for (const e of errors) console.error(e);
  process.exit(1);
}

console.log(`[check:blood] OK: ${demos.length} demos (${skipped} skipped), ${Object.keys(icons).length} icons, Blood ${bloodVersion}`);
