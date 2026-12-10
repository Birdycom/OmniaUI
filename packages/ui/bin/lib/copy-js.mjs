// File: packages/ui/bin/lib/copy-js.mjs
// `omniaui copy-js`: copy the scripts of the installed OmniaUI packages into the project's public folder as
// oc-<name>.js, the name that makes them start on their own from a plain <script type="module"> tag.
// Map: scripts per package -> installed ones -> target folder (Laravel/Vite: public/js) -> copy (--force, --dry-run) -> script tags

import fs from "node:fs/promises";
import path from "node:path";
import { cwd, exists, pkgDir, posix } from "./project.mjs";

/** 0.18.0: a copied script without its .map file loses the //# sourceMappingURL comment (no 404 in the devtools). */
export const stripSourceMap = (code) => code.replace(/\r?\n?\/\/[#@] sourceMappingURL=\S+\s*$/, "\n");

/** [package, file in the package, name in the project, what it does]. */
const SCRIPTS = [
  ["@birdycom/omniaui", "dist/data-table.js", "oc-data-table.js", "list table: sort, filter, select, paginate"],
  ["@birdycom/omniaui", "dist/carousel.js", "oc-carousel.js", "looping carousel (.oc-carousel--loop)"],
  ["@birdycom/omniaui", "dist/barcode.js", "oc-barcode.js", "barcode SVG (.oc-barcode: EAN-13, EAN-8, UPC-A, Code 128, QR)"],
  ["@birdycom/omniaui", "dist/sortable-list.js", "oc-sortable-list.js", "sortable list: reorder by drag (touch, pen, mouse) or Space + arrows, oc-reorder event ([data-oc-sortable])"],
  // rich text: the engine and the sanitizer first (installed by the app), then the editor; the script tags keep this order
  ["squire-rte", "dist/squire.js", "oc-squire.js", "rich text engine (squire-rte, MIT, window.Squire): npm install squire-rte"],
  ["dompurify", "dist/purify.min.js", "oc-purify.js", "HTML sanitizer for the rich text editor (DOMPurify, window.DOMPurify): npm install dompurify"],
  ["@birdycom/omniaui", "dist/rich-text.js", "oc-rich-text.js", "rich text editor for mail texts and signatures ([data-oc-rich-text]); needs oc-squire.js and oc-purify.js"],
  ["@birdycom/omniaui", "dist/lazy.js", "oc-lazy.js", "lazy images: fade in over the placeholder (.oc-lazy)"],
  ["@birdycom/omniaui", "dist/back-link.js", "oc-back-link.js", "back link: history.back() within the site, else the fallback href and label (.oc-back-link[data-oc-back])"],
  ["@birdycom/omniaui", "dist/contact-form.js", "oc-contact-form.js", "contact form: send with fetch, field errors and the result in place ([data-contact-form])"],
  ["@birdycom/omniaui", "dist/fly.js", "oc-fly.js", "cards that fly in from the middle of their row on scroll (.oc-reveal--fly)"],
  ["@birdycom/omniaui", "dist/particles.js", "oc-particles.js", "particle field: drifting points with lines on a background canvas (canvas.oc-particles)"],
  ["@birdycom/omniaui", "dist/language-select.js", "oc-language-select.js", "language select: go to the chosen language's page, keeping the #hash ([data-oc-language-select])"],
  ["@birdycom/omniaui", "dist/calendar.js", "oc-calendar.js", "calendar: pick a day or a range with a click or Enter, arrow keys between the days ([data-oc-calendar])"],
  ["@birdycom/omniaui", "dist/glass-lens.js", "oc-glass-lens.js", "glass lens: the backdrop bends at the edge of .oc-glass / .oc-glass-bar (Chromium; elsewhere frosted glass); data-oc-glass-drag makes a sheet draggable"],
  ["@birdycom/omniaui", "dist/countdown.js", "oc-countdown.js", "countdown: time left that ticks, turns orange when low and fires oc-countdown-end ([data-oc-countdown])"],
  ["@birdycom/omniaui", "dist/combobox.js", "oc-combobox.js", "combobox: filter while typing, arrow keys, choose with Enter or a click ([data-oc-combobox])"],
  ["@birdycom/omniaui", "dist/logo.js", "oc-logo.js", "logo: a neutral plate only in the theme where the logo would disappear (.oc-logo[data-plate=auto])"],
  ["@birdycom/omniaui", "dist/theme.js","oc-theme.js", "theme: remember the choice of a .oc-theme-switch, data-theme on <html>, a light/dark toggle button"],
  ["@birdycom/omniaui", "dist/menu.js", "oc-menu.js", "dropdown menu keyboard: focus on open, arrow keys, Home/End, type-ahead, sub-menus, Escape and Tab (.oc-dropdown-menu)"],
  ["@birdycom/omniaui", "dist/popover.js", "oc-popover.js", "popover in a sheet, drawer or dialog: opens once its trigger has stopped moving, at its place (.oc-popover[popover])"],
  ["@birdycom/omniaui", "dist/tabs.js", "oc-tabs.js", "class-toggle tabs: aria-selected, the .is-active panel and arrow keys ([data-oc-tabs], <x-oc::tabs mode=\"buttons\">)"],
  ["@birdycom/omniaui", "dist/input-mask.js", "oc-input-mask.js", "input masks and validation: IBAN, BIC, VAT, phone or a pattern while typing, checked on blur (input[data-oc-mask], input[data-oc-validate])"],
  ["@birdycom/omniaui", "dist/nav-overflow.js", "oc-nav-overflow.js", "app header overflow: items that do not fit go into a More menu ([data-oc-nav-overflow])"],
  ["@birdycom/omniaui", "dist/sidebar.js", "oc-sidebar.js", "sidebar provider: persist, trigger, rail, mobile overlay ([data-oc-sidebar-provider])"],
  ["@birdycom/omniaui", "dist/app-shell.js", "oc-app-shell.js", "app shell block: a link in the overlay sidebar or Escape closes it (.oc-block-shell)"],
  ["@birdycom/omniaui", "dist/toc.js", "oc-toc.js", "table of contents: highlight the heading you are reading where :target-current is missing (.oc-toc)"],
  ["@birdycom/omniaui", "dist/form-extras.js", "oc-form-extras.js", "ISO week in date fields, name card rename, avatar picker preview, quantity steps, language code"],
  ["@birdycom/omniaui", "dist/agent.js", "oc-agent.js", "agent bridge: AI agents in the browser read and use only the elements you opt in with data-agent (snapshot, query, act; optional WebMCP tools)"],
  ["@birdycom/omniaui-pro", "dist/spotlight.js", "oc-spotlight.js", "spotlight cards (Pro)"],
  ["@birdycom/omniaui-pro", "dist/ecosystem-map.js", "oc-ecosystem-map.js", "ecosystem map lines (Pro)"],
  ["@birdycom/omniaui-pro", "dist/infinite-carousel.js", "oc-infinite-carousel.js", "infinite carousel (Pro)"],
  ["@birdycom/omniaui-pro", "dist/data-table-pro.js", "oc-data-table-pro.js", "data table column width and row drag (Pro)"],
  ["@birdycom/omniaui-pro", "dist/product-picker.js", "oc-product-picker.js", "product picker dialog: search and pick (Pro)"],
  ["@birdycom/omniaui-pro", "dist/shop.js", "oc-shop.js", "shop catalog filters and cart totals (Pro)"],
  ["@birdycom/omniaui-pro", "dist/network-graph.js", "oc-network-graph.js", "network graph: a center with its nodes on a ring, tooltip and highlight (Pro)"],
  ["@birdycom/omniaui-pro", "dist/barcode-maker.js", "oc-barcode-maker.js", "barcode maker: live preview and SVG download (Pro, needs oc-barcode.js)"],
];

/** public/js when the project has a public folder (Laravel, Vite, Astro …), else js. */
async function defaultJsDir() {
  return (await exists(path.join(cwd, "public"))) ? "public/js" : "js";
}

export async function cmdCopyJs(names, flags) {
  const dir = path.resolve(cwd, flags.to || flags.dir || (await defaultJsDir()));
  const wanted = names.map((n) => n.replace(/^oc-|\.js$/g, ""));
  const picked = SCRIPTS.filter(([, , target]) => !wanted.length || wanted.includes(target.replace(/^oc-|\.js$/g, "")));
  if (wanted.length && picked.length !== wanted.length) {
    const known = SCRIPTS.map(([, , t]) => t.replace(/^oc-|\.js$/g, ""));
    throw new Error(`unknown script: ${wanted.filter((w) => !known.includes(w)).join(", ")} (known: ${known.join(", ")})`);
  }

  const copied = [];
  for (const [pkg, file, target, what] of picked) {
    let from;
    try { from = path.join(pkgDir(pkg), file); } catch { if (wanted.length) console.log(`skip ${target}: ${pkg} is not installed`); continue; }
    if (!(await exists(from))) continue;
    const to = path.join(dir, target);
    const rel = posix(path.relative(cwd, to));
    if ((await exists(to)) && !flags.force && !flags["dry-run"]) { console.log(`skip ${rel} (exists, use --force)`); continue; }
    if (!flags["dry-run"]) {
      await fs.mkdir(dir, { recursive: true });
      // A Pro script that builds on a free one imports "@birdycom/omniaui/<name>.js": in the copy that is ./oc-<name>.js.
      const code = await fs.readFile(from, "utf8");
      // 0.18.0: the source map of a vendor build is not copied along, so its sourceMappingURL comment goes (no 404 in devtools)
      await fs.writeFile(to, stripSourceMap(code.replace(/(["'])@birdycom\/omniaui\/([\w-]+)\.js\1/g, "$1./oc-$2.js$1")));
    }
    console.log(`${flags["dry-run"] ? "would copy" : "copied"} ${rel}  (${what})`);
    copied.push(target);
  }
  if (!copied.length) {
    console.log("No scripts copied. They come with @birdycom/omniaui and @birdycom/omniaui-pro: install those first.");
    return;
  }
  // The URL the page uses: the folder under public/ is served from the site root.
  const base = "/" + posix(path.relative(path.join(cwd, "public"), dir)).replace(/^(\.\.\/)+/, "");
  console.log(`\nLoad the ones a page needs; each starts on its own:`);
  for (const target of copied) console.log(`  <script type="module" src="${base}/${target}"></script>`);
}
