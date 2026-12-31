// File: packages/ui/bin/lib/catalog.mjs
// What can be added, per flavour (css | vue | react | blade), and which files an entry needs.
// Map: registry (snippet manifests) + names.json -> flavourRoot -> base entries (one per wrapper) -> page entries (one name
//      per component for every flavour, names.json) -> closure (internal imports) -> findEntries (name, then alias)
//
// One name per component: the docs page name (= the HTML snippet). In a flavour where the wrapper has another name (Topbar
// on "site-header", OcLazyImage on "lazy"), the page entry copies that wrapper; the wrapper's own name stays an alias. A
// component without a wrapper in a flavour (chart tokens, backgrounds …) copies its HTML snippet there ("html: true").

import fs from "node:fs/promises";
import path from "node:path";
import { binDir, cwd, exists, kebab, pkgDir, posix, readJson } from "./project.mjs";

export const INSTALL_HINT = { vue: "npm i @birdycom/omniaui-vue", react: "npm i @birdycom/omniaui-react", blade: "composer require birdycom/omniaui-laravel", block: "npm i @birdycom/omniaui-blocks" };
export const PRO_INSTALL = "https://omniaui.eu/ui/pro.html#install";

// Package roots inside the OmniaUI monorepo (used when the package is not installed, e.g. while developing).
const uiRoot = path.resolve(binDir, "..");
const monoPackages = path.resolve(binDir, "../..");
const monoBlade = path.resolve(binDir, "../../../php-packages/omniaui-laravel/resources/views/components");

/** Folder of a package, or a monorepo fallback folder, or null. */
async function findPkg(name, fallback) {
  try { return pkgDir(name); } catch { /* not installed */ }
  return (await exists(path.join(fallback, "package.json"))) ? fallback : null;
}

const registryCache = {};
/** Snippet registry: { dir, manifest } of @birdycom/omniaui (components) or @birdycom/omniaui-blocks (blocks). */
export async function registry(kind) {
  if (!registryCache[kind]) {
    const dir = kind === "block" ? await findPkg("@birdycom/omniaui-blocks", path.join(monoPackages, "blocks")) : uiRoot;
    if (!dir) throw new Error(`Cannot find the blocks. Install them with: ${INSTALL_HINT.block}`);
    registryCache[kind] = { dir, manifest: await readJson(path.join(dir, "manifest.json")) };
  }
  return registryCache[kind];
}

let namesCache;
/** packages/ui/names.json: per component/block name the React, Vue, Blade (and Livewire) names, aliases and guides. */
export async function names() {
  namesCache ??= await readJson(path.join(uiRoot, "names.json")).catch(() => ({ guides: [], component: {}, block: {} }));
  return namesCache;
}

/** OmniaUI Pro snippets ({ dir, manifest }) when @birdycom/omniaui-pro is installed, else null. */
async function proRegistry() {
  try {
    const dir = pkgDir("@birdycom/omniaui-pro");
    return { dir, manifest: await readJson(path.join(dir, "manifest.json")) };
  } catch { return null; }
}

/** pro.json of @birdycom/omniaui-blocks: names (and per flavour the code names) of the Pro blocks and components. */
async function proList() {
  try { return await readJson(path.join((await registry("block")).dir, "pro.json")); } catch { return { items: [], components: [] }; }
}

/** The Pro block or component with this name ({ kind, name, extends?, frameworks? }), or null. */
export async function proItem(input) {
  const list = await proList();
  const name = kebab(input).replace(/^oc-/, "");
  const block = (list.items || []).find((i) => i.name === name.replace(/^block-/, ""));
  if (block) return { kind: "block", ...block };
  const comp = (list.components || []).find((i) => i.name === name);
  return comp ? { kind: "component", ...comp } : null;
}

/** Names of the OmniaUI Pro blocks (kept for older callers). */
export async function proBlockNames() { return ((await proList()).items || []).map((i) => i.name); }
/** Names of the OmniaUI Pro components (column-menu, mega-menu, network-graph, …). */
export async function proComponentNames() { return ((await proList()).components || []).map((i) => i.name); }

/** Root folder holding the sources of a flavour (installed package first, monorepo second). Returns null when missing. */
async function flavourRoot(fw) {
  if (fw === "vue" || fw === "react") return findPkg(`@birdycom/omniaui-${fw}`, path.join(monoPackages, fw));
  if (fw === "blade") {
    for (const base of [path.join(cwd, "vendor/birdycom/omniaui-laravel/resources/views/components"), monoBlade]) {
      if (await exists(base)) return base;
    }
  }
  return null;
}

async function walk(dir, base = dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full, base)));
    else out.push(posix(path.relative(base, full)));
  }
  return out.sort();
}

// Same kebab rule as the wrapper generators: OcBlockLogin01 -> login-01.
const vueKey = (name) => name.replace(/^Oc(Block)?/, "").replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])([0-9])/g, "$1-$2").toLowerCase();

/**
 * Catalog of one flavour: { root, entries, bases }.
 * entries: what "add" and "list" offer: [{ kind, name, files, description, aliases?, code?, html?, hidden?, root? }].
 * bases: one entry per wrapper (Accordion.tsx, OcAccordionItem.vue, accordion.blade.php + accordion/), for the closure.
 */
export async function catalog(fw) {
  const describe = {};
  const regs = {};
  for (const kind of ["component", "block"]) {
    // Blocks are optional (separate package): without them, only components are listed.
    try { regs[kind] = await registry(kind); } catch (err) { if (kind === "component") throw err; regs[kind] = null; }
    for (const i of regs[kind]?.manifest.items || []) describe[`${kind}:${i.name}`] = i;
  }
  const map = await names();
  if (fw === "css" || fw === "blood") {
    const entries = [];
    for (const kind of ["component", "block"]) {
      for (const i of regs[kind]?.manifest.items || []) entries.push({ kind, name: i.name, files: [i.file], description: i.description, root: regs[kind].dir, aliases: map[kind]?.[i.name]?.aliases || [] });
    }
    const pro = await proRegistry();
    for (const i of pro?.manifest.items || []) entries.push({ kind: "block", name: i.name, files: [i.file], description: i.description, root: pro.dir, pro: true });
    for (const i of pro?.manifest.components || []) entries.push({ kind: "component", name: i.name, files: [i.file], description: i.description, root: pro.dir, pro: true });
    return { root: null, entries, bases: entries };
  }
  const root = await flavourRoot(fw);
  if (!root) throw new Error(`Cannot find the ${fw} sources. Install them with: ${INSTALL_HINT[fw]}`);

  // Base entries: one per wrapper. code = the name used in code (Accordion, OcAccordion, accordion).
  const groups = new Map();
  const put = (kind, name, file, code) => {
    const key = `${kind}:${name}`;
    if (!groups.has(key)) groups.set(key, { kind, name, files: [], code, description: describe[key]?.description });
    groups.get(key).files.push(file);
  };
  if (fw === "blade") {
    for (const file of await walk(root)) {
      if (!file.endsWith(".blade.php")) continue;
      const segs = file.slice(0, -".blade.php".length).split("/");
      if (segs[0] === "block" && segs.length > 1) put("block", segs[1], file, segs[1]);
      else put("component", segs[0], file, segs[0]);
    }
  } else {
    const manifest = await readJson(path.join(root, "manifest.json"));
    for (const i of manifest.items) {
      if (fw === "vue") put(i.kind, vueKey(i.name), i.file, i.name);
      else put(i.kind, i.name, i.file, path.basename(i.file).replace(/\.tsx?$/, ""));
    }
  }
  const bases = [...groups.values()];

  // Page entries (names.json): the page name copies every wrapper of that page in this flavour.
  const pages = new Map();
  const member = new Set();
  for (const kind of ["component", "block"]) {
    for (const [name, info] of Object.entries(map[kind] || {})) {
      const codes = info[fw] || [];
      const own = bases.filter((b) => b.kind === kind && codes.includes(b.code));
      const same = groups.get(`${kind}:${name}`);
      if (same && !own.includes(same)) own.unshift(same);
      if (!own.length) {
        // No wrapper in this flavour: the HTML snippet (oc- classes work in any template).
        const reg = regs[kind];
        const item = reg?.manifest.items.find((i) => i.name === name);
        if (item) pages.set(`${kind}:${name}`, { kind, name, files: [item.file], root: reg.dir, html: true, description: item.description, aliases: info.aliases || [] });
        continue;
      }
      for (const b of own) member.add(b);
      const main = own.find((b) => b.name === name) || own[0];
      pages.set(`${kind}:${name}`, {
        kind, name, files: [...new Set(own.flatMap((b) => b.files))], code: main.code, codes: own.map((b) => b.code),
        description: describe[`${kind}:${name}`]?.description || main.description, aliases: info.aliases || [], page: true,
      });
    }
  }
  const entries = [...pages.values()];
  for (const b of bases) {
    if (pages.has(`${b.kind}:${b.name}`)) continue; // the page entry of the same name replaces it
    // A wrapper of a page under another name (topbar on site-header): still addable by its own name, not listed twice.
    entries.push(member.has(b) ? { ...b, hidden: true } : b);
  }
  return { root, entries: entries.sort((a, b) => a.name.localeCompare(b.name)), bases };
}

const EXT = ["", ".ts", ".tsx", ".vue", "/index.ts", "/index.tsx"];
/** Local files a vue/react source imports (relative specifiers inside the package only; ../../ui/src/*.js is the
 *  @birdycom/omniaui package and is rewritten on copy). */
async function localImports(root, file) {
  const text = await fs.readFile(path.join(root, file), "utf8");
  const found = [];
  for (const m of text.matchAll(/(?:from|import)\s*["'](\.{1,2}\/[^"']+)["']/g)) {
    const base = path.posix.normalize(path.posix.join(path.posix.dirname(file), m[1]));
    if (base.startsWith("../")) continue;
    for (const ext of EXT) {
      if (path.extname(base + ext) && (await fs.stat(path.join(root, base + ext)).catch(() => null))?.isFile()) { found.push(base + ext); break; }
    }
  }
  return found;
}

/** Blade components a file uses, as files: <x-oc::button> -> button.blade.php, <x-oc::block.hero> -> block/hero.blade.php. */
async function bladeUses(root, file) {
  const text = await fs.readFile(path.join(root, file), "utf8");
  const found = new Set();
  for (const m of text.matchAll(/<x-oc::([\w.-]+)/g)) {
    const rel = `${m[1].replace(/\./g, "/")}.blade.php`;
    if (await exists(path.join(root, rel))) found.add(rel);
    else if (await exists(path.join(root, m[1].replace(/\./g, "/"), "index.blade.php"))) found.add(`${m[1].replace(/\./g, "/")}/index.blade.php`);
  }
  return [...found];
}

/** All files an entry needs: its own files plus internal dependencies (utils, hooks, composables, sub-components). */
export async function closure(fw, root, entry, bases) {
  const seen = new Set();
  const queue = [...entry.files];
  while (queue.length) {
    const file = queue.shift();
    if (seen.has(file)) continue;
    seen.add(file);
    const deps = fw === "blade" ? await bladeUses(root, file) : await localImports(root, file);
    for (const dep of deps) {
      queue.push(dep);
      // blade: pull in the whole wrapper (root file + sub-parts like accordion/item)
      if (fw === "blade") {
        const owner = bases.find((e) => e.files.includes(dep));
        if (owner) queue.push(...owner.files);
      }
    }
  }
  return [...seen].sort();
}

/** Find the entries for a user-typed name ("button", "OcButton", "app-shell", "topbar"): own name first, then alias. */
export function findEntries(entries, input, kind) {
  let name = kebab(input).replace(/([a-zA-Z])([0-9])/g, "$1-$2");
  if (name.startsWith("oc-")) name = name.slice(3);
  if (name.startsWith("block-") && !kind) {
    const hit = entries.filter((e) => e.kind === "block" && e.name === name.slice(6));
    if (hit.length) return hit;
  }
  const exact = entries.filter((e) => e.name === name && (!kind || e.kind === kind));
  if (exact.length) return exact;
  return entries.filter((e) => !e.hidden && (e.aliases || []).includes(name) && (!kind || e.kind === kind));
}
