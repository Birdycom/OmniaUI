// File: scripts/build-names.mjs
// One name per component and block that works in every flavour: writes packages/ui/names.json.
// Map: HTML registry (packages/ui + packages/blocks manifests) + docs pages (guides) + React/Vue manifests (snippet of each
//      wrapper) + Blade/Livewire views + EXTRA (hand-kept) -> per name: React, Vue, Blade, Livewire code names + aliases
// Run: "npm run gen:names" (part of "npm run build:wrappers", after the React/Vue manifests). The omniaui CLI ("add",
//      "list"), the galleries, the MCP server (OmniaCSS repo) and the tests read this one file.
//
// The name is the docs page name (= the HTML snippet name). A wrapper with another name (Topbar on "site-header",
// OcLazyImage on "lazy") is a member of that page; its own name stays an alias, so old commands keep working.
// A component without a wrapper in a flavour (chart tokens, backgrounds …) has empty lists there: the CLI then copies the
// HTML snippet. Guides (meta "kind": "guide") are explanation pages, nothing to add.

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const rd = (p) => fs.readFileSync(path.join(root, p), "utf8");
const json = (p) => JSON.parse(rd(p));
const base = (f) => path.basename(f).replace(/\.[^.]+$/, "");
const snippetName = (s) => (s ? base(s) : null);
// Same kebab rule as the React/Vue generators: Login01 -> login-01.
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])([0-9])/g, "$1-$2").toLowerCase();

/** Pages that copy the wrappers of other pages too (their demos are built from them). Values are page names. */
export const EXTRA = {
  component: {
    "dropdown-menu": ["dropdown"],
    "toast-stack": ["toast"],
    "native-select": ["select"],
    "table-actions": ["table"],
    "section-header": ["section-block"],
    "fly-in": ["feature-card"],
  },
  block: {},
};
/** Livewire views whose name differs from the page (wire.otp is the OTP input). */
const LIVEWIRE_PAGE = { otp: "otp-input" };

export function buildNames() {
  const registry = {
    component: json("packages/ui/manifest.json").items.map((i) => i.name),
    block: json("packages/blocks/manifest.json").items.map((i) => i.name),
  };
  const guides = [];
  const docsDir = path.join(root, "apps/site/src/content/ui/components");
  for (const f of fs.readdirSync(docsDir).filter((x) => x.endsWith(".html")).sort()) {
    const meta = JSON.parse(fs.readFileSync(path.join(docsDir, f), "utf8").match(/^<!--oc-page (.*?)-->/)?.[1] || "{}");
    if (meta.kind === "guide") guides.push(base(f));
  }

  // Wrapper items per flavour: { kind, key (kebab), code (name in code), page (snippet name or own key) }
  const react = json("packages/react/manifest.json").items.map((i) => ({ kind: i.kind, key: i.name, code: base(i.file), page: snippetName(i.snippet) }));
  const vue = json("packages/vue/manifest.json").items.map((i) => ({ kind: i.kind, key: kebab(i.name.replace(/^Oc(Block)?/, "")), code: i.name, page: snippetName(i.snippet) }));
  const bladeDir = "php-packages/omniaui-laravel/resources/views/components";
  const blade = [];
  for (const e of fs.readdirSync(path.join(root, bladeDir), { withFileTypes: true })) {
    if (e.isFile() && e.name.endsWith(".blade.php")) blade.push({ kind: "component", key: e.name.slice(0, -10) });
  }
  for (const f of fs.readdirSync(path.join(root, bladeDir, "block")).filter((x) => x.endsWith(".blade.php"))) blade.push({ kind: "block", key: f.slice(0, -10) });
  const lwDir = path.join(root, "php-packages/omniaui-livewire/resources/views/components");
  const livewire = [
    ...fs.readdirSync(path.join(lwDir, "wire")).filter((x) => x.endsWith(".blade.php")).map((f) => ({ key: f.slice(0, -10), tag: `wire.${f.slice(0, -10)}` })),
    ...fs.readdirSync(lwDir).filter((x) => x.endsWith(".blade.php")).map((f) => ({ key: f.slice(0, -10), tag: f.slice(0, -10) })),
  ];

  const out = { guides, component: {}, block: {} };
  for (const kind of ["component", "block"]) {
    const pages = new Set(registry[kind]);
    // Own members: wrappers whose snippet (or own name) is this page.
    const own = (list, name) => list.filter((w) => w.kind === kind && ((w.page ?? w.key) === name || w.key === name));
    const members = (name, seen = new Set()) => {
      seen.add(name);
      const r = own(react, name), v = own(vue, name);
      for (const extra of EXTRA[kind][name] || []) {
        if (seen.has(extra)) continue;
        const sub = members(extra, seen);
        r.push(...sub.r); v.push(...sub.v);
      }
      return { r: [...new Set(r)], v: [...new Set(v)] };
    };
    for (const name of [...pages].sort()) {
      const { r, v } = members(name);
      const keys = new Set([name, ...r.map((w) => w.key), ...v.map((w) => w.key)]);
      for (const extra of EXTRA[kind][name] || []) keys.add(extra);
      const b = blade.filter((w) => w.kind === kind && keys.has(w.key)).map((w) => w.key);
      const lw = kind === "component" ? livewire.filter((w) => keys.has(LIVEWIRE_PAGE[w.key] || w.key) && (LIVEWIRE_PAGE[w.key] ? LIVEWIRE_PAGE[w.key] === name : true)).map((w) => w.tag) : [];
      // Aliases: the own names of this page's wrappers (not those of the EXTRA pages, which have their own page).
      const ownKeys = new Set([...own(react, name), ...own(vue, name)].map((w) => w.key));
      const aliases = [...ownKeys].filter((k) => k !== name && !pages.has(k)).sort();
      out[kind][name] = {
        react: [...new Set(r.map((w) => w.code))].sort(),
        vue: [...new Set(v.map((w) => w.code))].sort(),
        blade: [...new Set(b)].sort(),
        ...(lw.length ? { livewire: [...new Set(lw)].sort() } : {}),
        ...(aliases.length ? { aliases } : {}),
      };
    }
  }
  return out;
}

export const NAMES_FILE = "packages/ui/names.json";
export const serialize = (names) => JSON.stringify({ $comment: "Generated by scripts/build-names.mjs: one name per component/block for every flavour. Do not edit by hand.", ...names }, null, 1) + "\n";

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/build-names.mjs")) {
  const names = buildNames();
  fs.writeFileSync(path.join(root, NAMES_FILE), serialize(names));
  const count = (k) => Object.keys(names[k]).length;
  const noWrapper = Object.entries(names.component).filter(([, v]) => !v.react.length && !v.vue.length && !v.blade.length).map(([k]) => k);
  console.log(`[names] ${NAMES_FILE}: ${count("component")} components, ${count("block")} blocks, ${names.guides.length} guides; HTML only: ${noWrapper.join(", ")}`);
}
