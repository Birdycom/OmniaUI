// File: scripts/build-nav.mjs
// Generates the sidebar navigation for components and blocks from the content files of the site.
// Map: read first-line meta of each content file -> label + category -> group -> public/data/oc-*-nav.json
// Run: "npm run gen:nav" (part of "npm run site:build").
//
// A content file starts with one meta line (JSON inside an HTML comment):
//   <!--oc-page {"title": "OmniaUI - Button", "category": "Forms", "nav": "Button", "layout": "sidebar", ...}-->
// - label    = "nav" when present, else the title without "OmniaUI - " / " Block(s)".
// - category = "category" when present, else "Components" (components) or "Blocks" (blocks).
// Groups follow scripts/lib/categories.mjs (the same order as the overview galleries), unknown groups after them by name;
// items are sorted by label. The fixed "Overview" group always comes first.
// Badges: "new" for pages brought by the newest release, "updated" for older pages it added to (scripts/lib/page-version.mjs),
// "pro" for OmniaUI Pro ("all") and free pages with a Pro addition ("some").

import fs from "node:fs";
import path from "node:path";
import { OMNIACSS_URL } from "../apps/site/src/lib/site.mjs";
import { COMPONENT_CATEGORIES, BLOCK_CATEGORIES, byCategoryOrder } from "./lib/categories.mjs";
import { freshness, newestOnPages } from "./lib/page-version.mjs";

const root = process.cwd();
const contentDir = path.join(root, "apps/site/src/content/ui");

const SECTIONS = [
  {
    folder: "components",
    out: "oc-components-nav.json",
    title: "OmniaUI Components",
    fallback: "Components",
    categories: COMPONENT_CATEGORIES,
    overview: [
      { id: "components", label: "All components", href: "/ui/components.html" },
      { id: "frameworks-react", label: "React", href: "/ui/frameworks-react.html" },
      { id: "frameworks-vue", label: "Vue", href: "/ui/frameworks-vue.html" },
      { id: "frameworks-laravel", label: "Laravel", href: "/ui/frameworks-laravel.html" },
      { id: "frameworks-go", label: "Go", href: "/ui/frameworks-go.html" },
      { id: "frameworks-rust", label: "Rust", href: "/ui/frameworks-rust.html" },
      { id: "frameworks-blood", label: "Blood", href: "/ui/frameworks-blood.html" },
      { id: "agents", label: "AI agents", href: "/ui/agents.html" },
    ],
  },
  {
    folder: "blocks",
    out: "oc-blocks-nav.json",
    title: "OmniaUI Blocks",
    fallback: "Blocks",
    categories: BLOCK_CATEGORIES,
    overview: [{ id: "blocks", label: "All blocks", href: "/ui/blocks.html" }, { id: "pro", label: "OmniaUI Pro", href: "/ui/pro.html" }, { id: "security", label: "Security notices", href: "/ui/security.html" }],
  },
];

/** The JSON meta of the first line ({} when the file has none). */
function readMeta(file) {
  const first = fs.readFileSync(file, "utf8").split(/\r?\n/, 1)[0];
  const m = first.match(/^<!--oc-page (.*?)-->/);
  if (!m) return {};
  try { return JSON.parse(m[1]); } catch { console.warn(`[nav] invalid meta JSON in ${path.relative(root, file)}`); return {}; }
}

/** Sidebar label: "nav" in the meta, else the page title without the site prefix and " Block(s)" suffix. */
const labelOf = (meta, id) => meta.nav || (meta.title || id).replace(/^Omnia(?:CSS|UI)(?: UI)? - /, "").replace(/ Blocks?$/, "");

const pageFiles = (folder) => fs.readdirSync(path.join(contentDir, folder)).filter((f) => f.endsWith(".html"));
// The hand-written menus (webicons, starter kits) get the same labels: their "updated" pages count towards the newest.
const EXTRA_SOURCES = ["ui/webicons.html", "ui/icons/catalog.html", "ui/starter-kits.html"];
const newest = newestOnPages([...SECTIONS.flatMap((s) => pageFiles(s.folder).map((f) => fs.readFileSync(path.join(contentDir, s.folder, f), "utf8"))), ...EXTRA_SOURCES.map((f) => fs.readFileSync(path.join(root, "apps/site/src/content", f), "utf8"))]);

// Overview pages with their own content file (AI agents: apps/site/src/content/ui/agents.html) get the same New /
// Updated label as the component and block pages.
for (const s of SECTIONS) {
  for (const item of s.overview) {
    const file = path.join(contentDir, item.href.replace(/^\/ui\//, ""));
    if (!fs.existsSync(file)) continue;
    const fresh = freshness(fs.readFileSync(file, "utf8"), newest);
    if (fresh === "new") item.new = newest;
    if (fresh === "updated") item.updated = newest;
  }
}

for (const s of SECTIONS) {
  const dir = path.join(contentDir, s.folder);
  const groups = new Map();
  for (const file of pageFiles(s.folder)) {
    const id = file.replace(/\.html$/, "");
    const meta = readMeta(path.join(dir, file));
    const category = meta.category || s.fallback;
    if (!groups.has(category)) groups.set(category, []);
    const item = { id, label: labelOf(meta, id), href: `/ui/${s.folder}/${file}` };
    const fresh = freshness(fs.readFileSync(path.join(dir, file), "utf8"), newest);
    if (fresh === "new") item.new = newest;
    if (fresh === "updated") item.updated = newest;
    // "all" (Pro) or "some" (Free + Pro): the same label as the galleries (apps/site/src/lib/pro.mjs).
    if (meta.pro) item.pro = meta.pro;
    groups.get(category).push(item);
  }
  const sections = [...groups.keys()].sort(byCategoryOrder(s.categories)).map((title) => ({
    title,
    items: groups.get(title).sort((a, b) => a.label.localeCompare(b.label)),
  }));
  const nav = {
    sidebarTitle: s.title,
    quickLinks: [
      { label: "Home", href: "/index.html" },
      { label: "OmniaCSS docs", href: `${OMNIACSS_URL}/docs/index.html` },
    ],
    leftSections: [{ title: "Overview", items: s.overview }, ...sections],
  };
  fs.writeFileSync(path.join(root, "public/data", s.out), JSON.stringify(nav, null, 2) + "\n");
  const count = sections.reduce((n, g) => n + g.items.length, 0);
  const fresh = sections.reduce((n, g) => n + g.items.filter((i) => i.new).length, 0);
  console.log(`[nav] public/data/${s.out}: ${count} items in ${sections.length} group(s), ${fresh} new in v${newest}`);
}

// The hand-written menus (webicons, starter kits): drop the old labels, then set "new" / "updated" on the items whose
// href points to a content file (no "#"): the same freshness as the generated menus. Written back only when it changed.
for (const file of ["oc-icons-nav.json", "oc-starter-kits-nav.json"]) {
  const full = path.join(root, "public/data", file);
  const before = fs.readFileSync(full, "utf8");
  const data = JSON.parse(before);
  for (const section of data.leftSections || []) {
    for (const item of section.items || []) {
      delete item.new;
      delete item.updated;
      const href = item.href || "";
      if (href.includes("#")) continue;
      const content = path.join(contentDir, href.replace(/^\/ui\//, "").replace(/[?#].*$/, ""));
      if (!fs.existsSync(content)) continue;
      const fresh = freshness(fs.readFileSync(content, "utf8"), newest);
      if (fresh === "new") item.new = newest;
      if (fresh === "updated") item.updated = newest;
    }
  }
  const after = JSON.stringify(data, null, 2) + (before.endsWith("\r\n") ? "\r\n" : "\n");
  if (after !== before) fs.writeFileSync(full, after);
}
