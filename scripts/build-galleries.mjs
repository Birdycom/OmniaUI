// File: scripts/build-galleries.mjs
// Generates the overview galleries apps/site/src/content/ui/components.html and ui/blocks.html from the content files.
// Map: first-line meta of each page (title, category, description) + manifests (CLI names) -> one card per page,
//      grouped as in scripts/lib/categories.mjs; blocks get a thumbnail from public/img/blocks/<name>.jpg when present.
// Run: "npm run gen:galleries" (part of "npm run site:build"). Do not edit the two overview pages by hand.
//
// Card text = "description" in the meta, else the manifest description, else the first sentence of the hero.
// "What is new" (#whats-new, in the hero): the pages the newest release brought ("new") or added to ("updated"), as links.
// Same design as the block that stood on the docs home of omniacss.eu (.dx-new); every page is listed, nothing folded away.
// Thumbnails (light + "-dark.jpg", 16:10) are screenshots of the first demo; a block without one gets a text card.

import fs from "node:fs";
import path from "node:path";
import { COMPONENT_CATEGORIES, BLOCK_CATEGORIES, byCategoryOrder } from "./lib/categories.mjs";
import { freshness, introducedIn, newestOnPages, newestVersion } from "./lib/page-version.mjs";
import { proLabel } from "../apps/site/src/lib/pro.mjs";
import { RELEASES } from "../apps/site/src/lib/site.mjs";

const root = process.cwd();
const contentDir = path.join(root, "apps/site/src/content/ui");
const TONES = ["vividblue", "indigo", "purple", "magenta", "red", "orange", "green", "teal"];

/** Manifest names per kind, for the "omniaui add" line, and their descriptions as a fallback. */
const registry = { components: new Map(), blocks: new Map() };
for (const [kind, pkg] of [["components", "ui"], ["blocks", "blocks"]]) {
  for (const it of JSON.parse(fs.readFileSync(path.join(root, "packages", pkg, "manifest.json"), "utf8")).items) registry[kind].set(it.name, it.description);
}

/** Number of blocks: free (packages/blocks) and Pro (vendor/omniaui-pro, committed copy of the Pro manifest). A gallery
 *  card is one page and can hold several numbered blocks, so these counts differ from the number of cards. */
const proPath = path.join(root, "vendor/omniaui-pro/manifest.json");
const proManifest = fs.existsSync(proPath) ? JSON.parse(fs.readFileSync(proPath, "utf8")) : { items: [] };
const blockCount = { free: registry.blocks.size, pro: proManifest.items.length };
/** Pro components from the same manifest (packages/pro/manifest.json "components"). A free page with a Pro addition
 *  ("extends": tint card, data table) counts once as free and its addition once as Pro, like a Pro block next to free ones. */
const proComponentCount = (proManifest.components || []).length;

/** Every Pro component has its label: its own page "all", or "some" on the free page it extends. Nothing else is Pro,
 *  so the counts and the labels cannot drift apart (a missing or extra label stops the build). */
function checkProPages(pages) {
  if (!proManifest.components) return;
  const want = new Map();
  for (const c of proManifest.components) want.set(c.extends || c.name, c.extends ? "some" : "all");
  const errors = [];
  for (const [name, pro] of want) {
    const page = pages.find((p) => p.name === name);
    if (!page) errors.push(`${name}: no page in ui/components (Pro component in vendor/omniaui-pro/manifest.json)`);
    else if (page.pro !== pro) errors.push(`${name}.html: meta "pro" is "${page.pro}", the Pro manifest wants "${pro}"`);
  }
  for (const p of pages) if (p.pro && !want.has(p.name)) errors.push(`${p.name}.html: meta "pro" is "${p.pro}" but the Pro manifest has no component for it`);
  if (errors.length) throw new Error(`[galleries] Pro labels do not match the Pro manifest:\n  ${errors.join("\n  ")}`);
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s) => s.replace(/&(?!\w+;|#\d+;)/g, "&amp;");
const sentence = (s) => (/[.!?]$/.test(s) ? s : `${s}.`);

/** packages/ui/names.json (scripts/build-names.mjs): the guides, and per name the React, Vue and Blade wrappers. */
const NAMES = JSON.parse(fs.readFileSync(path.join(root, "packages/ui/names.json"), "utf8"));
const GUIDES = new Set(NAMES.guides || []);
const otherKind = { components: "blocks", blocks: "components" };

/** The CLI name: the page name, or its numbered variants (login -> login-01 … 05), or "" when there is none. A name that
 *  is both a component and a block (site-header, site-footer, data-table) gets --kind, else the CLI cannot choose. */
function addName(kind, name) {
  if (registry[kind].has(name)) return registry[otherKind[kind]].has(name) ? `${name} --kind ${kind.slice(0, -1)}` : name;
  if (name === "password-reset") return "forgot-password reset-password";
  const stem = name.replace(/s$/, "");
  const variants = [...registry[kind].keys()].filter((n) => n.startsWith(`${stem}-`) && /-\d+$/.test(n)).sort();
  if (variants.length > 1) return `${variants[0]} … ${variants.at(-1).match(/\d+$/)[0]}`;
  return variants[0] || "";
}

function readPages(kind) {
  return fs.readdirSync(path.join(contentDir, kind)).filter((f) => f.endsWith(".html")).map((file) => {
    const src = fs.readFileSync(path.join(contentDir, kind, file), "utf8");
    const m = src.match(/^<!--oc-page (.*?)-->/);
    const meta = m ? JSON.parse(m[1]) : {};
    const name = file.replace(/\.html$/, "");
    let desc = meta.description || registry[kind].get(name) || "";
    if (!desc) {
      const hero = src.match(/<p class="oc-hero-text">([\s\S]*?)<\/p>/);
      desc = hero ? hero[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().split(/(?<=\.)\s/)[0] : "";
    }
    return {
      name,
      title: (meta.nav || meta.title || name).replace(/^OmniaUI\s*-\s*/, "").replace(/\s+Blocks?$/, ""),
      category: meta.category || (kind === "blocks" ? "Blocks" : "Components"),
      desc: desc && sentence(desc),
      demos: (src.match(/<oc-demo\b/g) || []).length,
      // "0.12.6": the release that brought the page (scripts/lib/page-version.mjs).
      since: introducedIn(src),
      src,
      // "all": an OmniaUI Pro block, "some": a family with Pro variants (meta "pro" of the page)
      pro: meta.pro || "",
      // "guide": an explanation page (forms, theming …): no component of its own, not counted, "Guide" in the card footer
      guide: meta.kind === "guide" || (kind === "components" && GUIDES.has(name)),
    };
  });
}

function thumbnail(name) {
  const img = (n) => fs.existsSync(path.join(root, "public/img/blocks", n));
  if (!img(`${name}.jpg`)) return "";
  // Both images, CSS shows the one of the current site theme (the switch or data-theme, else the OS): a <picture>
  // with prefers-color-scheme would follow the OS only. Lazy images that are not shown are not downloaded.
  const tag = (file, cls) => `<img class="${cls}" src="/img/blocks/${file}" alt="" loading="lazy" decoding="async" width="640" height="400">`;
  const dark = img(`${name}-dark.jpg`) ? tag(`${name}-dark.jpg`, "gx-dark") : "";
  return `<span class="gx-shot${dark ? " gx-shot--themed" : ""}">${tag(`${name}.jpg`, "gx-light")}${dark}</span>`;
}

const tone = (t) => `gx-tone--${t}`;

// The card CSS of the galleries (and the starter kits page) lives in public/css/oc-docs-shell.css ("Gallery cards").

// "2026-12-04" -> "4 December 2026": a fixed English format, the same on every machine (no locale data needed).
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dateText = (iso) => { const [y, m, d] = String(iso).split("-").map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };

/** The "What is new" panel of one gallery: the new pages, then the updated ones, all as chips (Pro ones marked), then the
 *  "improved" sentences of the newest release that name this kind. The title always names the newest version, even when
 *  no page of this kind is fresh: the release notes still say what changed. */
function freshPanel(kind, pages, newest) {
  if (!newest) return "";
  const byTitle = (a, b) => a.title.localeCompare(b.title);
  const fresh = pages.filter((p) => freshness(p.src, newest) === "new").sort(byTitle);
  const updated = pages.filter((p) => freshness(p.src, newest) === "updated").sort(byTitle);
  const notes = (RELEASES[0]?.notes?.improved || []).filter((n) => new RegExp(kind.slice(0, -1), "i").test(n));
  if (!fresh.length && !updated.length && !notes.length) return "";
  const chip = (p) => `<a class="dx-new-chip" href="${kind}/${p.name}.html">${esc(p.title)}${p.pro === "all" ? "<em>Pro</em>" : ""}</a>`;
  const group = (title, items) => items.length ? `<div class="dx-new-group"><h3>${title} <small>${items.length}</small></h3><div class="dx-new-chips">${items.map(chip).join("")}</div></div>` : "";
  const latest = RELEASES[0];
  return `
        <aside class="dx-new" id="whats-new" aria-labelledby="whats-new-title">
          <div class="dx-new-head"><span class="dx-new-badge">New</span><h2 id="whats-new-title">What is new in v${newest}</h2>
          ${latest ? `<p>Latest release <b>v${esc(latest.version)}</b> on ${dateText(latest.date)}. <a href="components.html">All components</a> · <a href="blocks.html">All blocks</a></p>` : ""}</div>
          ${notes.length ? `<ul class="dx-new-notes">${notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
          ${group(`New ${kind}`, fresh)}${group(`Updated ${kind}`, updated)}
        </aside>`;
}

const USED_BY_DOCS = `
      <section class="oc-docs-section" id="used-by-docs">
        <div class="oc-section-header">
          <h2 class="oc-section-header__title">The components this documentation is built with</h2>
          <p class="oc-section-header__desc">The documentation site does not use private styles for its own chrome: every piece you see around the content is an OmniaUI component, so you can build the same thing in your project.</p>
        </div>
        <div class="oc-section-content">
          <table class="oc-table-ref">
            <thead><tr><th class="w-perc-1/3">Where on this site</th><th>Component</th></tr></thead>
            <tbody>
              <tr><td>Top bar with the menu</td><td><a href="components/site-header.html">Site header</a> with <a href="components/navmenu.html">Navigation menu</a> (<code>--site</code>)</td></tr>
              <tr><td>Light / dark / system switch</td><td><a href="components/theme-switch.html">Theme switch</a></td></tr>
              <tr><td>Left menu</td><td><a href="components/sidebar.html#docs-sidebar">Sidebar, docs variant</a></td></tr>
              <tr><td>Right "On this page"</td><td><a href="components/toc.html">Table of contents</a></td></tr>
              <tr><td>Examples with preview and code</td><td><a href="components/demo-panel.html">Demo panel</a> and <a href="components/code.html">Code block</a></td></tr>
              <tr><td>Buttons ("Show more", links, actions)</td><td><a href="components/button.html">Button</a>, <a href="components/expandable-table.html">Expandable table</a></td></tr>
              <tr><td>Reference tables</td><td><a href="components/table.html">Table</a></td></tr>
              <tr><td>Version badge, status pills</td><td><a href="components/badge.html">Badge</a></td></tr>
              <tr><td>Section intros and cards</td><td><a href="components/section-header.html">Section header</a>, <a href="components/card.html">Card</a></td></tr>
              <tr><td>Footer line</td><td><a href="components/site-footer.html">Site footer</a></td></tr>
            </tbody>
          </table>
        </div>
      </section>
`;

const KINDS = {
  components: {
    categories: COMPONENT_CATEGORIES,
    example: "modal",
    packages: "@birdycom/omniaui",
    hero: `<h1 class="oc-hero-title">Components</h1>
        <p class="oc-hero-text">Themeable building blocks with the <code>oc-</code> prefix. Native HTML does the behaviour: dialogs on <code>&lt;dialog&gt;</code>, menus on <code>popover</code>, tabs on radio inputs and <code>:has()</code>. Every page has live demos you can resize, copy-ready code and the browser support straight from MDN.</p>`,
    tail: USED_BY_DOCS,
  },
  blocks: {
    categories: BLOCK_CATEGORIES,
    example: "pricing",
    packages: "@birdycom/omniaui @birdycom/omniaui-blocks",
    hero: `<h1 class="oc-hero-title">Blocks</h1>
        <p class="oc-hero-text">Whole sections and screens, composed from OmniaCSS utilities and OmniaUI components: dashboards, sign-in flows, landing page sections. Open one to resize the live demo, copy the HTML, or add it to your project as Vue, React or Blade with one command. Blocks marked <b>Pro</b> are part of <a href="pro.html">OmniaUI Pro</a>: their demos are live here, their code comes with a license.</p>`,
    tail: "",
  },
};

// "New" / "Updated" = the newest release that any page names, also in a demo badge (components and blocks together), so
// the badge moves on by itself: once a v0.15.0 demo exists, the v0.14.1 pages lose it.
const newest = newestVersion([newestOnPages(Object.keys(KINDS).flatMap((kind) => readPages(kind).map((p) => p.src))), ...(RELEASES[0]?.version ? [RELEASES[0].version] : [])]);

const allCounts = {};
for (const [kind, k] of Object.entries(KINDS)) {
  const pages = readPages(kind);
  const freshCount = pages.filter((p) => p.since === newest).length;
  const updatedCount = pages.filter((p) => freshness(p.src, newest) === "updated").length;
  // Free and Pro: blocks from the two manifests (a card can hold several numbered blocks); free components per page
  // (every page that is not Pro only), Pro components from the Pro manifest (a page can hold a free and a Pro one).
  const proPages = pages.filter((p) => p.pro === "all").length;
  // Only real components count: guides (explanation pages) are cards in the gallery, not components.
  const guidePages = pages.filter((p) => p.guide).length;
  const free = pages.length - proPages - guidePages;
  if (kind === "components") checkProPages(pages);
  const pro = proComponentCount;
  const counts = kind === "blocks"
    ? { total: blockCount.free + blockCount.pro, free: blockCount.free, pro: blockCount.pro }
    : { total: free + pro, free, pro };
  allCounts[kind] = counts;
  const titles = [...new Set(pages.map((p) => p.category))].sort(byCategoryOrder(k.categories));
  const groups = titles.map((title, i) => ({
    title,
    tone: TONES[i % TONES.length],
    items: pages.filter((p) => p.category === title).sort((a, b) => a.title.localeCompare(b.title)),
  }));
  const card = (p, t) => {
    const state = freshness(p.src, newest);
    const fresh = state === "new" ? `<em class="gx-new">New</em>` : state === "updated" ? `<em class="gx-new gx-new--updated">Updated</em>` : "";
    const cli = p.pro === "all" || p.guide ? "" : addName(kind, p.name);
    const badge = p.pro ? `<em class="gx-pro">${proLabel(p.pro)}</em>` : "";
    const footer = cli ? `omniaui add ${cli}` : p.pro === "all" ? "OmniaUI Pro" : p.guide ? "Guide" : "";
    // Every card says how to get it: a command that works in every flavour, OmniaUI Pro, or Guide. Never an empty footer.
    if (!footer) throw new Error(`[galleries] ${kind}/${p.name}.html: no "omniaui add" name (no snippet in packages/${kind === "blocks" ? "blocks/blocks" : "ui/snippets"}), not Pro and not a guide (meta "kind": "guide")`);
    return `<a class="gx-card ${tone(t)}" href="${kind}/${p.name}.html">${kind === "blocks" ? thumbnail(p.name) : ""}<div class="gx-head"><b>${esc(p.title)}</b>${fresh}${badge}</div><span>${p.desc}</span><small><i>${footer}</i>${p.demos ? `<em>${p.demos} ${p.demos === 1 ? "demo" : "demos"}</em>` : ""}</small></a>`;
  };
  const single = kind === "blocks" ? "block" : "component";
  const body = `<section class="oc-hero gx-hero" id="overview" data-oc-no-compat>
        ${k.hero}
        <ul class="gx-stats"><li><b>${counts.total}</b>${kind}</li><li><b>${counts.free}</b>free</li><li><b>${counts.pro}</b>Pro</li>${freshCount ? `<li><b>${freshCount}</b>new in v${newest}</li>` : ""}${updatedCount ? `<li><b>${updatedCount}</b>updated in v${newest}</li>` : ""}<li><b>${groups.length}</b>categories</li><li><b>4</b>flavours: HTML, React, Vue, Blade (Livewire uses Blade)</li><li>Blood (experimental)</li>${guidePages ? `<li><b>${guidePages}</b>guides</li>` : ""}</ul>
        <nav class="gx-jump" aria-label="Categories">${groups.map((g) => `<a class="gx-chip ${tone(g.tone)}" href="#${slug(g.title)}">${esc(g.title)} <small>${g.items.length}</small></a>`).join("")}</nav>${freshPanel(kind, pages, newest)}
      </section>

      <section class="oc-docs-section" id="install">
        <div class="oc-section-header"><h2 class="oc-section-header__title">Add one to your project</h2>
          <p class="oc-section-header__desc">Install the package for the styles, then copy the ${single} you need in the flavour you use. The command writes the file into your project; you own the code from then on.</p></div>
        <div class="oc-section-content">
          <oc-code lang="bash">npm install ${k.packages}
npx omniaui add ${k.example}                 # plain HTML
npx omniaui add ${k.example} -f vue          # or -f react, -f blade, -f blood (experimental)
npx omniaui list ${kind}</oc-code>
          <p><strong>In your editor:</strong> <a href="/docs/editor.html">OmniaCSS IntelliSense</a> for VS Code and Cursor completes every <code>oc-*</code> class and shows its CSS on hover, from the OmniaUI version your project has installed (Pro included when you have it).</p>
        </div>
      </section>
${groups.map((g) => `
      <section class="oc-docs-section" id="${slug(g.title)}">
        <div class="oc-section-header"><h2 class="oc-section-header__title">${esc(g.title)}</h2>${k.categories[g.title] ? `<p class="oc-section-header__desc">${k.categories[g.title]}</p>` : ""}</div>
        <div class="oc-section-content"><div class="gx-grid${kind === "blocks" ? " gx-grid--blocks" : ""}">
          ${g.items.map((p) => card(p, g.tone)).join("\n          ")}
        </div></div>
      </section>`).join("\n")}
${k.tail}`;
  const total = `${counts.total} ${kind} (${counts.free} free, ${counts.pro} Pro)`;
  // 120-155 characters (search result snippet): the counts plus what every page in the gallery offers.
  const description = `${total} for OmniaCSS in ${groups.length} categories, as HTML, React, Vue, Blade and Livewire, each with a live demo and copy-ready code.`;
  const meta = { title: `OmniaUI - ${kind === "blocks" ? "Blocks" : "Components"}`, description, layout: "sidebar", shell: "ui", shellClass: "ocd-shell", bodyClass: "", head: [] };
  fs.writeFileSync(path.join(contentDir, `${kind}.html`), `<!--oc-page ${JSON.stringify(meta)}-->\n<!-- Generated by scripts/build-galleries.mjs from the meta lines of ui/${kind}/*.html. Do not edit by hand. -->\n${body}`);
  const missing = pages.filter((p) => !p.desc).map((p) => p.name);
  console.log(`[galleries] apps/site/src/content/ui/${kind}.html: ${pages.length} cards in ${groups.length} group(s)${missing.length ? ` (no description: ${missing.join(", ")})` : ""}`);
}

// The same counts on the other pages that name them: <span data-ocd-count="components">180</span> in the home page and
// the Pro page is rewritten here, so a number can never differ from the galleries. Also public/data/oc-counts.json
// (scripts/build-llms.mjs). Keys: components, blocks, free-components, free-blocks, pro-components, pro-blocks.
const countValues = {
  components: allCounts.components.total, blocks: allCounts.blocks.total,
  "free-components": allCounts.components.free, "free-blocks": allCounts.blocks.free,
  "pro-components": allCounts.components.pro, "pro-blocks": allCounts.blocks.pro,
};
fs.writeFileSync(path.join(root, "public/data/oc-counts.json"), JSON.stringify({ ...countValues, proComponents: (proManifest.components || []).map((c) => c.name) }, null, 2) + "\n");
for (const file of ["index.html", "ui/pro.html"]) {
  const full = path.join(contentDir, "..", file);
  const src = fs.readFileSync(full, "utf8");
  const out = src.replace(/(<span data-ocd-count="([a-z-]+)">)[^<]*(<\/span>)/g, (m, open, key, close) => {
    if (!(key in countValues)) throw new Error(`[galleries] ${file}: unknown data-ocd-count "${key}"`);
    return `${open}${countValues[key]}${close}`;
  });
  if (out !== src) fs.writeFileSync(full, out);
}
// Every Pro component is on the Pro page (a link to its page), so the list there cannot miss one.
const proPage = fs.readFileSync(path.join(contentDir, "pro.html"), "utf8");
const unlisted = (proManifest.components || []).filter((c) => !proPage.includes(`href="components/${c.extends || c.name}.html`));
if (unlisted.length) throw new Error(`[galleries] ui/pro.html does not list the Pro component(s) ${unlisted.map((c) => c.name).join(", ")}`);
console.log(`[galleries] counts: ${Object.entries(countValues).map(([k, v]) => `${k} ${v}`).join(", ")}`);
