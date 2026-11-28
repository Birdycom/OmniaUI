// File: scripts/check-cli-copies.mjs
// Every component and block, copied with the omniaui CLI into an empty project folder, must work there.
// Map: per flavour "omniaui add --all" (components, then blocks) into node_modules/.cache/cli-copies/<fw> -> imports and
//      Blade tags resolve inside the copy -> React: tsc, Vue: vue-tsc on the copied files -> exit 1 on any problem
// Run: "npm run check:cli" (part of "npm test"). Single names (each page name, alias and Pro name in every flavour) are
// tested in packages/ui/test/v0180-names.test.mjs; this script checks that the copied code itself compiles.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const REPO = process.cwd();
const CLI = path.join(REPO, "packages/ui/bin/omniaui.mjs");
// Below the repo's node_modules, so react, vue, their types and @birdycom/omniaui (workspace link) resolve from the copy.
const TMP = path.join(REPO, "node_modules/.cache", `cli-copies${process.env.CODE_TABS_RUN ? `-${process.env.CODE_TABS_RUN}` : ""}`);
const uiExports = JSON.parse(fs.readFileSync(path.join(REPO, "packages/ui/package.json"), "utf8")).exports;
const problems = [];

fs.rmSync(TMP, { recursive: true, force: true });
const files = (dir) => fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.join(e.parentPath ?? e.path, e.name));
const rel = (f) => path.relative(TMP, f).split(path.sep).join("/");
const stripComments = (t) => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:'"\\])\/\/.*$/gm, "$1").replace(/<!--[\s\S]*?-->/g, "");

for (const fw of ["css", "react", "vue", "blade"]) {
  const dir = path.join(TMP, fw);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "package.json"), "{}\n");
  for (const kind of ["component", "block"]) {
    try {
      execFileSync(process.execPath, [CLI, "add", "--all", "--kind", kind, "-f", fw, "--dir", "out"], { cwd: dir, encoding: "utf8", stdio: "pipe" });
    } catch (e) { problems.push(`${fw}: "add --all --kind ${kind}" failed: ${(e.stderr || e.message).trim()}`); }
  }
  const out = path.join(dir, "out");
  if (!fs.existsSync(out)) { problems.push(`${fw}: nothing copied`); continue; }
  for (const f of files(out)) {
    const text = fs.readFileSync(f, "utf8");
    if (!text.trim()) problems.push(`${rel(f)}: empty file`);
    if (/\.(tsx?|vue)$/.test(f)) {
      for (const m of stripComments(text).matchAll(/(?:from|import)\s*["']([^"']+)["']/g)) {
        const spec = m[1];
        if (spec.startsWith(".")) {
          const b = path.resolve(path.dirname(f), spec);
          if (!["", ".ts", ".tsx", ".vue", "/index.ts", "/index.tsx", ".js"].some((x) => fs.existsSync(b + x) && fs.statSync(b + x).isFile())) problems.push(`${rel(f)}: import "${spec}" was not copied`);
        } else if (/^@birdycom\/omniaui\/[\w-]+\.js$/.test(spec)) {
          if (!uiExports[`./${spec.split("/").pop()}`]) problems.push(`${rel(f)}: "${spec}" is not exported by @birdycom/omniaui`);
        } else if (!/^(react|react-dom|react\/jsx-runtime|vue)$/.test(spec)) problems.push(`${rel(f)}: imports "${spec}" (a copy may only need react/vue and @birdycom/omniaui)`);
      }
    }
    if (fw === "blade" && f.endsWith(".blade.php")) {
      if (/x-oc::(?!wire\.)/.test(text)) problems.push(`${rel(f)}: still has x-oc:: (not rewritten to x-oc.)`);
      for (const m of text.matchAll(/<x-oc\.([\w.-]+)/g)) {
        const p = m[1].replace(/\./g, "/");
        if (![`${p}.blade.php`, `${p}/index.blade.php`].some((x) => fs.existsSync(path.join(out, x)))) problems.push(`${rel(f)}: <x-oc.${m[1]}> was not copied`);
      }
    }
  }
}

// Typecheck the copies: the same compiler options as the packages, only the copied files.
const tsc = (bin, dir, options) => {
  fs.writeFileSync(path.join(dir, "tsconfig.json"), JSON.stringify({ compilerOptions: options, include: ["out/**/*"] }, null, 2));
  try { execFileSync(process.execPath, [bin, "-p", path.join(dir, "tsconfig.json"), "--noEmit"], { cwd: dir, encoding: "utf8", stdio: "pipe" }); }
  catch (e) { problems.push(`${path.basename(dir)} copy does not compile:\n${(e.stdout || "").trim().split(/\r?\n/).slice(0, 40).join("\n")}`); }
};
const common = { target: "ES2022", lib: ["ES2022", "DOM", "DOM.Iterable"], module: "ESNext", moduleResolution: "Bundler", strict: true, skipLibCheck: true, isolatedModules: true, noEmit: true, types: [] };
tsc(path.join(REPO, "node_modules/typescript/bin/tsc"), path.join(TMP, "react"), { ...common, jsx: "react-jsx", esModuleInterop: true });
tsc(path.join(REPO, "node_modules/vue-tsc/bin/vue-tsc.js"), path.join(TMP, "vue"), { ...common, jsx: "preserve", verbatimModuleSyntax: true });

const count = (fw) => (fs.existsSync(path.join(TMP, fw, "out")) ? files(path.join(TMP, fw, "out")).length : 0);
if (problems.length) {
  console.error(`[check:cli] ${problems.length} problem(s) in the copied components and blocks:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`[check:cli] OK: css ${count("css")}, react ${count("react")}, vue ${count("vue")}, blade ${count("blade")} files copied; imports resolve, React and Vue copies compile.`);
