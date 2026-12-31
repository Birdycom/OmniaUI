// File: packages/ui/bin/lib/webicons.mjs
// `omniaui webicons`: a small JSON file with only the webicons an app uses, read from the Iconify sets installed in
// node_modules (@iconify-json/<set>/icons.json). Nothing is fetched. The app imports the file and passes it to
// addWebicons() (React / Vue); Blade reads it through config('omniacss.webicons.files').
// Map: names (arguments and/or --scan of the source) -> resolve per set (aliases) -> write --out (or print) -> report

import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { cwd } from "./project.mjs";

/** The icons OmniaUI ships built in (scripts/build-webicons.mjs): used when their set is not installed in the app. */
const BUILTIN = JSON.parse(await fs.readFile(new URL("./webicons-builtin.json", import.meta.url), "utf8"));

/** The webicon sets (Iconify prefixes). */
export const WEBICON_SETS = ["mdi", "mdi-light", "material-symbols", "svg-spinners", "flag", "vscode-icons"];
const NAME = new RegExp(`(?<![\\w-])(${WEBICON_SETS.join("|")}):([a-z0-9]+(?:-[a-z0-9]+)*)`, "g");
const SCAN_EXT = new Set([".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".astro", ".php", ".html", ".md", ".mdx", ".json", ".blood"]);
const SKIP_DIR = new Set(["node_modules", "vendor", "dist", "build", ".git", ".next", ".nuxt", "storage", "coverage"]);

/** Every webicon name in the files under `dir`. */
export async function scanNames(dir, skip = new Set()) {
  const found = new Set();
  async function walk(d) {
    for (const entry of await fs.readdir(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIR.has(entry.name) && !entry.name.startsWith(".")) await walk(full);
      } else if (SCAN_EXT.has(path.extname(entry.name)) && !skip.has(path.resolve(full))) {
        for (const m of (await fs.readFile(full, "utf8")).matchAll(NAME)) found.add(`${m[1]}:${m[2]}`);
      }
    }
  }
  await walk(dir);
  return [...found].sort();
}

/** One icon of an Iconify JSON set with its aliases resolved, or null. */
export function resolveIcon(set, name) {
  let extra = {};
  let rotate = 0;
  let hFlip = false;
  let vFlip = false;
  for (let n = name, depth = 0; depth < 6; depth++) {
    const icon = set.icons[n];
    if (icon) {
      const out = { ...icon, ...extra, body: icon.body };
      out.width ??= set.width ?? 16;
      out.height ??= set.height ?? 16;
      if (set.left && out.left == null) out.left = set.left;
      if (set.top && out.top == null) out.top = set.top;
      const r = ((icon.rotate ?? 0) + rotate) % 4;
      const h = !!icon.hFlip !== hFlip;
      const v = !!icon.vFlip !== vFlip;
      delete out.rotate; delete out.hFlip; delete out.vFlip;
      if (r) out.rotate = r;
      if (h) out.hFlip = true;
      if (v) out.vFlip = true;
      return out;
    }
    const alias = set.aliases?.[n];
    if (!alias) return null;
    const { parent, rotate: ar = 0, hFlip: ah = false, vFlip: av = false, ...rest } = alias;
    extra = { ...rest, ...extra };
    rotate += ar;
    hFlip = hFlip !== ah;
    vFlip = vFlip !== av;
    n = parent;
  }
  return null;
}

/** { icons: { "mdi:home": {...} }, missing: [names], noSet: [prefixes] } for the given names. */
export async function buildSubset(names, from = cwd) {
  const require = createRequire(path.join(from, "package.json"));
  // `npx -p @birdycom/omniaui -p @iconify-json/mdi …`: the set is next to this package instead of in the project
  const near = createRequire(import.meta.url);
  const setFile = (id) => { try { return require.resolve(id); } catch { return near.resolve(id); } };
  const sets = new Map();
  const icons = {};
  const missing = [];
  const noSet = new Set();
  for (const full of [...new Set(names)].sort()) {
    const i = full.indexOf(":");
    const prefix = full.slice(0, i);
    if (i < 1) { missing.push(full); continue; }
    if (!sets.has(prefix)) {
      try {
        sets.set(prefix, JSON.parse(await fs.readFile(setFile(`@iconify-json/${prefix}/icons.json`), "utf8")));
      } catch {
        sets.set(prefix, null);
      }
    }
    const set = sets.get(prefix);
    if (!set && BUILTIN[full]) { icons[full] = BUILTIN[full]; continue; }
    if (!set) { noSet.add(prefix); missing.push(full); continue; }
    const icon = resolveIcon(set, full.slice(i + 1));
    if (icon) icons[full] = icon;
    else missing.push(full);
  }
  return { icons, missing, noSet: [...noSet] };
}

/** The SVG body of an icon, wrapped in a <g transform> when it is rotated or flipped (as webiconSvg in the packages). */
function iconBody(icon) {
  const t = [];
  const { left = 0, top = 0, width: w, height: h } = icon;
  if (icon.rotate) t.push(`rotate(${icon.rotate * 90} ${left + w / 2} ${top + h / 2})`);
  if (icon.hFlip) t.push(`translate(${2 * left + w} 0) scale(-1 1)`);
  if (icon.vFlip) t.push(`translate(0 ${2 * top + h}) scale(1 -1)`);
  return t.length ? `<g transform="${t.join(" ")}">${icon.body}</g>` : icon.body;
}

/** The Blood source file: one match arm per icon, a safe fallback, the icons as inline SVG. */
export function bloodSource(icons, namespace) {
  if (!/^[a-z_][a-z0-9_]*(\.[a-z_][a-z0-9_]*)*$/i.test(namespace)) throw new Error(`invalid namespace "${namespace}"`);
  const lines = [
    "// Generated by `omniaui webicons`. Run the command again to change the icons.",
    `namespace ${namespace}`,
    "",
    "/// The icon as inline SVG in the color of the text; an unknown name gives nothing. Sizes: xs, sm, md, lg, xl.",
    "pub fn webicon(name: str, size: str = \"\") -> html.Html {",
    "    let class = match size {",
    "        \"xs\" | \"sm\" | \"md\" | \"lg\" | \"xl\" => \"oc-icon oc-icon--$size\"",
    "        _ => \"oc-icon\"",
    "    }",
    "    let rest = match name {",
  ];
  for (const [name, icon] of Object.entries(icons)) {
    const { left = 0, top = 0, width: w, height: h } = icon;
    const ratio = Math.round((w / h) * 10000) / 10000;
    const width = ratio !== 1 ? `width=\"${ratio}em\" ` : "width=\"1em\" ";
    const style = ratio !== 1 ? ` style=\"--oc-icon-ratio: ${ratio}\"` : "";
    const text = ` viewBox=\"${left} ${top} ${w} ${h}\" ${width}height=\"1em\" fill=\"currentColor\"${style} aria-hidden=\"true\">${iconBody(icon)}</svg>`;
    let hashes = 1;
    while (text.includes(`"${"#".repeat(hashes)}`)) hashes++;
    const fence = `r${"#".repeat(hashes)}"`;
    lines.push(`        "${name}" => ${fence}${text}"${"#".repeat(hashes)}`);
  }
  lines.push("        _ => return html.Html.empty()");
  lines.push("    }");
  lines.push("    html.Html.raw_trusted(\"<svg class=\\\"$class\\\"$rest\")");
  lines.push("}");
  return lines.join("\n") + "\n";
}

/** `omniaui webicons [name...] [--scan <dir>] [--out <file>]` */
export async function cmdWebicons(names, values) {
  const out = values.out ?? values.to;
  const list = [...names];
  if (values.scan) {
    const skip = new Set(out ? [path.resolve(cwd, out)] : []);
    list.push(...(await scanNames(path.resolve(cwd, values.scan), skip)));
  }
  if (!list.length) throw new Error('name the icons ("mdi:home flag:nl-4x3") or scan the source with --scan src');
  const { icons, missing, noSet } = await buildSubset(list);
  const blood = out && out.endsWith(".blood");
  let ns = "app.icons";
  if (blood) {
    for (const dir of [cwd, path.dirname(path.resolve(cwd, out))]) {
      try {
        const m = (await fs.readFile(path.join(dir, "package.blood"), "utf8")).match(/name:\s*"([^"]+)"/);
        if (m) { ns = `${m[1]}.icons`; break; }
      } catch {}
    }
  }
  const text = blood ? bloodSource(icons, ns) : JSON.stringify(icons, null, 1) + "\n";
  if (out && !values["dry-run"]) {
    await fs.mkdir(path.dirname(path.resolve(cwd, out)), { recursive: true });
    await fs.writeFile(path.resolve(cwd, out), text);
  } else if (!out) {
    process.stdout.write(text);
  }
  const log = out ? console.log : console.error;
  if (out) log(`omniaui: ${Object.keys(icons).length} webicons -> ${out} (${(text.length / 1024).toFixed(1)} KB)`);
  for (const p of noSet) log(WEBICON_SETS.includes(p) ? `  set ${p} is not installed: npm i -D @iconify-json/${p}` : `  ${p}: not a webicon set (${WEBICON_SETS.join(", ")})`);
  const unknown = missing.filter((m) => !noSet.includes(m.slice(0, m.indexOf(":"))));
  if (unknown.length) log(`  not found: ${unknown.join(", ")}`);
  if (out) {
    if (blood) {
      const first = Object.keys(icons)[0];
      if (first) log(`  Blood: ${ns}.webicon("${first}")`);
    } else {
      log(`  React/Vue: import icons from "./${path.basename(out)}"; addWebicons(icons)`);
    }
  }
}
