// File: scripts/sync-site.mjs
// After "astro build": copy the generated pages into public/ (served by Herd at https://omniaui.test) and
// build the site's utility CSS on demand with the vendored OmniaCSS engine (vendor/omniacss).
// Map: copy dist HTML -> search index -> Markdown twins (.md, scripts/lib/page-md.mjs) -> on-demand public/css/omnia-site.css
// Run: "npm run site:build".

import fs from "node:fs/promises";
import path from "node:path";
import { buildCss } from "../vendor/omniacss/src/engine.mjs";
import { buildSearchIndex } from "./lib/search-index.mjs";
import { isMarkdownPage, pageToMarkdown } from "./lib/page-md.mjs";

const root = process.cwd();
const dist = path.join(root, "apps/site/dist");
const out = path.join(root, "public");

async function copyHtml(from) {
  let n = 0;
  for await (const rel of fs.glob("**/*.html", { cwd: from })) {
    const target = path.join(out, rel);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.copyFile(path.join(from, rel), target);
    n++;
  }
  return n;
}

// public/ui and public/index.html are fully generated: clear the old pages first so removed pages disappear.
await fs.rm(path.join(out, "ui"), { recursive: true, force: true });
const pages = await copyHtml(dist);
console.log(`[site] ${pages} pages → public/`);

// Search index for the Ctrl K dialog (public/js/oc-docs-v2.js)
const indexed = await buildSearchIndex(dist, path.join(out, "data/search-index.json"), {
  siteName: "OmniaUI",
  featured: ["/ui/components.html", "/ui/blocks.html", "/ui/components/button.html", "/ui/components/modal.html", "/ui/components/data-table.html", "/ui/blocks/cms-dashboard.html", "/ui/blocks/pricing.html"],
});
console.log(`[site] data/search-index.json ${indexed} pages`);

// Markdown twins: the main content of every docs page as a .md file next to the HTML (agents, "Open as Markdown").
const version = JSON.parse(await fs.readFile(path.join(root, "package.json"), "utf8")).version;
const siteUrl = "https://omniaui.eu"; // the live site, same default as siteUrl in scripts/deploy.mjs
// Pro-only classes: in oc-blocks-pro.css but not in the free component and block sheets (the Pro sheet also styles free parts).
const classesIn = async (file) => new Set([...(await fs.readFile(path.join(out, "css", file), "utf8").catch(() => "")).matchAll(/\.(oc-[a-z0-9_-]+)/gi)].map((m) => m[1]));
const freeClasses = new Set([...(await classesIn("oc-components.css")), ...(await classesIn("oc-blocks.css"))]);
const proClasses = new Set([...(await classesIn("oc-blocks-pro.css"))].filter((name) => !freeClasses.has(name)));
let twins = 0;
for await (const rel of fs.glob("**/*.html", { cwd: dist })) {
  const posix = rel.split(path.sep).join("/");
  const html = await fs.readFile(path.join(dist, rel), "utf8");
  if (!isMarkdownPage(posix, html)) continue;
  const url = siteUrl + "/" + posix.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
  const page = pageToMarkdown(html, { url, version });
  if (!page) continue;
  // Pro guard: a fenced code block must not show Pro markup (oc-blocks-pro classes) on the public site.
  for (const block of page.markdown.matchAll(/```[\s\S]*?```/g)) {
    for (const attr of block[0].matchAll(/class="([^"]*)"/g)) {
      for (const name of attr[1].split(/\s+/)) {
        if (proClasses.has(name)) throw new Error(`[site] ${posix}: Pro markup in the Markdown twin (${name})`);
      }
    }
  }
  const target = path.join(out, posix.replace(/\.html$/, ".md"));
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, page.markdown);
  twins++;
}
console.log(`[site] ${twins} Markdown twins (.md)`);

// Site CSS: only the utilities used by the generated pages and by the two icon scripts (they build tiles and a toolbar).
// Tokens (var(--color-…)) used by the component and site stylesheets must stay in the utility build.
const siteSheets = ["oc-components.css", "oc-code-syntax.css", "oc-blocks.css", "oc-blocks-pro.css", "omnia_site.css", "oc-docs-shell.css", "oc-docs-v2.css", "oc-layout-module.css", "oc-home.css", "oc-home-color.css"];
const referencedBy = await Promise.all(siteSheets.map((f) => fs.readFile(path.join(out, "css", f), "utf8").catch(() => "")));
const { css, stats } = await buildCss({
  content: ["apps/site/dist/**/*.html", "public/js/oc-icons.js", "public/js/oc-icons-search.js", "public/js/oc-webicons.js"],
  cwd: root,
  layer: false,
  dist: path.join(root, "vendor/omniacss/dist"),
  referencedBy,
});
await fs.writeFile(path.join(out, "css/omnia-site.css"), css);
console.log(`[site] css/omnia-site.css ${(stats.outputBytes / 1024).toFixed(0)} KB (full build ${(stats.inputBytes / 1024 / 1024).toFixed(1)} MB)`);
