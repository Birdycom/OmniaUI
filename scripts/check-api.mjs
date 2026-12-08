// File: scripts/check-api.mjs
// Checks that packages/ui/api.json and packages/ui/api/<name>.json match what the wrappers and the DOM events say:
// nothing missing, nothing different, nothing left over; every component has an API in at least one flavour; Pro names
// stay name + description only and never leak into the free API files.
// Map: scripts/build-api.mjs renderApi(root) vs the files on disk -> problems on stdout
// Run: "npm run check:api" (part of "npm test")
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderApi } from "./build-api.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const expected = await renderApi(root);
const dir = path.join(root, "packages/ui/api");
const onDisk = new Map();
if (fs.existsSync(dir)) {
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith(".json")) onDisk.set(f.slice(0, -5), fs.readFileSync(path.join(dir, f), "utf8").replace(/\r\n/g, "\n"));
  }
}
const indexFile = path.join(root, "packages/ui/api.json");
const indexOnDisk = fs.existsSync(indexFile) ? fs.readFileSync(indexFile, "utf8").replace(/\r\n/g, "\n") : undefined;
for (const [key, want] of Object.entries(expected)) {
  const have = key === "api.json" ? indexOnDisk : onDisk.get(key.slice("api/".length, -".json".length));
  if (have === undefined) problems.push(`missing ${key} (run npm run gen:api)`);
  else if (have !== want) problems.push(`${key} differs (run npm run gen:api)`);
}
for (const name of onDisk.keys()) {
  if (!expected["api/" + name + ".json"]) problems.push(`extra api/${name}.json (run npm run gen:api)`);
}
const index = JSON.parse(expected["api.json"]);
const names = Object.keys(JSON.parse(fs.readFileSync(path.join(root, "packages/ui/names.json"), "utf8")).component);
// CSS-only components (backgrounds, neon …) have no wrapper; a wrapper name that is listed must be found in its source.
const reactDir = path.join(root, "packages/react/src/components");
const reactSource = fs.readdirSync(reactDir).map((f) => fs.readFileSync(path.join(reactDir, f), "utf8")).join("\n");
for (const c of index.components) {
  const api = JSON.parse(expected[`api/${c.name}.json`]);
  for (const r of api.react) if (!new RegExp(`export (const|function) ${r.component}\\b`).test(reactSource)) problems.push(`${c.name}: React ${r.component} not found`);
  for (const v of api.vue) if (!fs.existsSync(path.join(root, `packages/vue/src/components/${v.component}.vue`))) problems.push(`${c.name}: Vue ${v.component} not found`);
}
const proPath = path.join(root, "packages/blocks/pro.json");
if (fs.existsSync(proPath)) {
  for (const p of JSON.parse(fs.readFileSync(proPath, "utf8")).components || []) {
    if (!names.includes(p.name) && onDisk.has(p.name)) problems.push(`api/${p.name}.json exists for a Pro name that is not in names.json`);
  }
}
for (const [key, want] of Object.entries(expected)) {
  if (want.includes("omniaui-pro")) problems.push(`${key} mentions omniaui-pro`);
}
if (problems.length) {
  for (const p of problems) console.log(`[check:api] ${p}`);
  process.exit(1);
}
console.log(`[check:api] OK (${index.components.length} components)`);
