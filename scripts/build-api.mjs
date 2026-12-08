// File: scripts/build-api.mjs
// Writes packages/ui/api.json and packages/ui/api/<name>.json: props, events, v-model and slots of every component
// (React, Vue, Blade), read from the wrappers and the DOM events in packages/ui/src.
// Map: scripts/lib/component-api.mjs -> buildComponentApi(root) -> one JSON file per component + the index
// Run: "npm run gen:api" (part of "npm run build:wrappers"; "npm test" checks the files with check-api.mjs)
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildComponentApi } from "./lib/component-api.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const text = (obj) => JSON.stringify(obj, null, 1) + "\n";

/** The API as text: { "api.json": ..., "api/<name>.json": ... }. Same texts as the files on disk. */
export async function renderApi(root) {
  const { index, files } = await buildComponentApi(root);
  const out = { "api.json": text(index) };
  for (const [name, file] of files) out["api/" + name + ".json"] = text(file);
  return out;
}

async function main() {
  const { index, files } = await buildComponentApi(root);
  const dir = path.join(root, "packages/ui/api");
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith(".json") && !files.has(f.slice(0, -5))) fs.rmSync(path.join(dir, f));
  }
  for (const [name, file] of files) fs.writeFileSync(path.join(dir, name + ".json"), text(file));
  fs.writeFileSync(path.join(root, "packages/ui/api.json"), text(index));
  const withReact = index.components.filter((c) => c.react.length).length;
  const withVue = index.components.filter((c) => c.vue.length).length;
  const events = index.components.reduce((n, c) => n + c.events.length, 0);
  console.log(`[api] ${index.components.length} components, ${withReact} with React, ${withVue} with Vue, ${events} events -> packages/ui/api.json`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
