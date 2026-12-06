// File: packages/ui/test/v0180-fixc.test.mjs
// Map: regression tests of the 0.18.0 fix round (part C): docs example kit on subgrid -> .oc-card-grid--subgrid ->
//      toggle field --start -> chart axis width -> menu.js (roles, keys, sub-menus, toggle mode, nav opt-out) ->
//      tooltips instead of native titles -> registrations (export, copy-js, site copy)

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");
const REPO = path.resolve(here, "../../..");
const readRepo = (f) => read(path.join(REPO, f));

async function dom(html) {
  const { JSDOM } = await import("jsdom");
  return new JSDOM(`<!doctype html><html><body>${html}</body></html>`, { url: "https://example.test/", pretendToBeVisual: true }).window;
}
const key = (win, el, k, extra = {}) => el.dispatchEvent(new win.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true, ...extra }));
const tick = () => new Promise((r) => setTimeout(r, 0));

test("C1 docs example kit: panels take three rows of the panels grid (subgrid), stages fill and share 1fr rows", async () => {
  const css = await readRepo("public/css/oc-docs-shell.css");
  const has = (s) => assert.ok(css.includes(s), s);
  has("grid-auto-rows: minmax(calc(var(--eg-name-lines, 1) * var(--eg-name-h)), auto) minmax(calc(var(--eg-note-lines, 2) * var(--eg-line-h)), auto) 1fr;");
  assert.match(css, /\.oc-eg__panel \{[^}]*grid-row: span 3;[^}]*grid-template-rows: subgrid;/);
  assert.match(css, /\.oc-eg__stage \{[^}]*align-self: stretch;/);
  has(".oc-eg__stage:has(> .oc-paper, > .oc-paper-lift), .oc-eg__stage > .oc-paper-lift { display: grid; }");
  assert.doesNotMatch(css, /\.oc-eg__panels \{[^}]*grid-auto-rows: 1fr;/, "no single 1fr row per panel any more");
});

test("C1b docs example kit (0.18.0): name and note rows equal across row groups in pure CSS (reserved lines, no script); overview titles share one link style", async () => {
  const css = await readRepo("public/css/oc-docs-shell.css");
  // whole lines reserved on the name and the note themselves (the subgrid padding adds to the first row)
  const has = (s) => assert.ok(css.includes(s), s);
  has(".oc-eg__panels > .oc-eg__panel > .oc-eg__name { min-block-size: calc(var(--eg-name-lines, 1) * 1lh); }");
  has(".oc-eg__panels > .oc-eg__panel > .oc-eg__note { min-block-size: calc(var(--eg-note-lines, 2) * 1lh); }");
  has(".oc-eg__panels--note-3 { --eg-note-lines: 3; }");
  has(".oc-eg__panels--name-2 { --eg-name-lines: 2; }");
  // one column (container narrower than two panels and the gap): own heights, no reserved lines
  has(".oc-eg { container: oc-eg / inline-size; }");
  has('@container oc-eg (width < 31rem) { .oc-eg__panels:not([class*="oc-eg__panels--min-"]) { grid-auto-rows: auto; --eg-name-lines: 0; --eg-note-lines: 0; } }');
  has("@container oc-eg (width < 27rem) { .oc-eg__panels--min-13 { grid-auto-rows: auto;");
  has("@container oc-eg (width < 20rem) { .oc-eg__panels--min-9\\.5 {");
  assert.doesNotMatch(css, /--eg-r1|--eg-r2/, "no measured row heights any more");
  // overview titles: underlined link; hover and focus only change the line thickness (no layout change), calm with reduced motion
  assert.match(css, /\.oc-eg__name--link \{[^}]*text-decoration: underline;[^}]*text-decoration-thickness: 1px;/);
  has(".oc-eg__name--link:hover, .oc-eg__name--link:focus-visible { text-decoration-thickness: 3px; }");
  has("@media (prefers-reduced-motion: reduce) { .oc-eg__name--link { transition: none; } }");
  const js = await readRepo("public/js/oc-docs-v2.js");
  assert.doesNotMatch(js, /oc-eg__panels|CSSStyleSheet|--eg-r/, "no script for panel heights");
});

test("C2 .oc-card-grid--subgrid: one row per part, counted on the grid; card header and toggle field split into two rows", async () => {
  const css = await read("../src/showcase.css");
  assert.match(css, /\.oc-card-grid\.oc-card-grid--subgrid > \* \{[^}]*grid-template-rows: subgrid;[^}]*grid-row: span var\(--oc-card-rows, calc\(var\(--_oc-card-rows\) \+ var\(--_oc-card-extra\)\)\);/);
  for (let i = 2; i <= 10; i++) assert.ok(css.includes(`.oc-card-grid--subgrid:has(> * > :nth-child(${i} of :not([hidden], template, script, style))) { --_oc-card-rows: ${i}; }`), `count ${i}`);
  assert.match(css, /\.oc-card-grid--subgrid:has\(> \.oc-card > \.oc-card-header > \.oc-card-description\) \{ --_oc-card-extra: 1; \}/);
  assert.match(css, /\.oc-card-grid--subgrid > \.oc-toggle-field > \.oc-toggle-field-text \{ display: contents; \}/);
  assert.match(css, /\.oc-card-grid\.oc-card-grid--subgrid > \.oc-empty \{ justify-items: center; \}/);
  assert.match(css, /\.oc-card-grid--subgrid \{[^}]*grid-auto-rows: var\(--oc-card-tracks, auto\);/);
  // the block grid helper and the stat strip are equally high across rows
  const comp = await read("../src/components.css");
  assert.match(comp, /\.oc-block-grid \{[^}]*grid-auto-rows: 1fr;/);
  assert.match(css, /\.oc-stat-strip \{[^}]*grid-auto-rows: 1fr;/);
});

test("C2 cards: price card head wraps the badge, bands start at the top, copy field display keeps its caption row", async () => {
  const price = await read("../src/parts/site-price-card.css");
  assert.match(price, /\.oc-price-card__head \{[^}]*flex-wrap: wrap;/);
  const bands = await read("../src/parts/app-mode-badge.css");
  assert.match(bands, /\.oc-card-grid--bands > \.oc-card > \.oc-card-band \{[^}]*align-items: flex-start;[^}]*align-content: flex-start;/);
  const comp = await read("../src/components.css");
  assert.match(comp, /\.oc-copy-field--display:has\(> \.oc-copy-field-caption\) \{ display: grid;[^}]*grid-template-rows: 1fr auto; \}/);
  assert.match(comp, /\.oc-copy-field--display > \.oc-copy-field-caption \{ grid-row: 2; grid-column: 1 \/ -1; \}/);
  const contact = await readRepo("packages/blocks/src/parts/site-contact-grid.css");
  assert.match(contact, /\.oc-block-contact-grid > \.oc-block-contact-card \{ grid-row: span var\(--_oc-contact-rows\); grid-template-rows: subgrid; \}/);
  // the product grid block uses the modifier in every layer
  for (const f of ["packages/blocks/blocks/product-grid.html", "packages/react/src/blocks/BlockProductGrid.tsx", "packages/vue/src/blocks/OcBlockProductGrid.vue", "php-packages/omniaui-laravel/resources/views/components/block/product-grid.blade.php"]) {
    assert.ok((await readRepo(f)).includes("oc-card-grid oc-card-grid--subgrid"), f);
  }
});

test("C5 toggle field --start: the switch at the top, beside the title", async () => {
  const css = await read("../src/parts/forms-toggle-field.css");
  assert.match(css, /\.oc-toggle-field--start \{ align-items: flex-start; \}/);
});

test("C4 chart line: --oc-chart-line-axis-width sets the y axis column (default auto)", async () => {
  const css = await read("../src/parts/data-chart-line.css");
  assert.match(css, /\.oc-chart-line__body \{[^}]*grid-template-columns: var\(--oc-chart-line-axis-width, auto\) minmax\(0, 1fr\);/);
  assert.doesNotMatch(css, /\.oc-chart-line \{[^}]*--oc-chart-line-axis-width/, "no default on the chart itself, so a parent can set it");
});

const MENU = `
<button id="t" type="button" popovertarget="m">Actions</button>
<div class="oc-dropdown-menu" id="m" popover>
  <button class="oc-dropdown-item" type="button">Edit</button>
  <button class="oc-dropdown-item" type="button" disabled>Locked</button>
  <button class="oc-dropdown-item" type="button">Duplicate</button>
  <div class="oc-dropdown-sub">
    <button class="oc-dropdown-item" type="button">Share</button>
    <div class="oc-dropdown-submenu"><button class="oc-dropdown-item" type="button">Copy link</button><button class="oc-dropdown-item" type="button">Email</button></div>
  </div>
  <div class="oc-dropdown-separator"></div>
  <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">Archived</button>
</div>`;

test("C6 menu.js: roles of the menu pattern; an explicit role is kept; a menu in <nav> is left alone", async () => {
  const win = await dom(`${MENU}<nav><button popovertarget="n">Site</button><div class="oc-dropdown-menu" id="n" popover><a class="oc-dropdown-item" href="/a">A</a></div></nav>`);
  const { applyMenuRoles, isAppMenu, installMenus } = await import("../src/menu.js?roles");
  const doc = win.document;
  installMenus(doc);
  const m = doc.getElementById("m");
  assert.equal(m.getAttribute("role"), "menu");
  assert.deepEqual([...m.querySelectorAll(".oc-dropdown-item")].map((b) => b.getAttribute("role")), ["menuitem", "menuitem", "menuitem", "menuitem", "menuitem", "menuitem", "menuitemcheckbox"]);
  assert.equal(m.querySelector(".oc-dropdown-separator").getAttribute("role"), "separator");
  assert.equal(m.querySelector(".oc-dropdown-submenu").getAttribute("role"), "menu");
  const share = m.querySelector(".oc-dropdown-sub > .oc-dropdown-item");
  assert.equal(share.getAttribute("aria-haspopup"), "menu");
  assert.equal(share.getAttribute("aria-expanded"), "false");
  assert.equal(doc.getElementById("t").getAttribute("aria-haspopup"), "menu");
  const nav = doc.getElementById("n");
  assert.equal(isAppMenu(nav), false);
  assert.equal(nav.hasAttribute("role"), false, "no role=menu forced on a navigation menu");
  assert.equal(nav.querySelector("a").hasAttribute("role"), false);
  nav.setAttribute("role", "menu");
  assert.equal(isAppMenu(nav), true, "an explicit role=menu inside nav still gets the keyboard");
  const off = doc.createElement("div");
  off.className = "oc-dropdown-menu";
  off.dataset.ocMenu = "off";
  doc.body.append(off);
  applyMenuRoles(off);
  assert.equal(off.hasAttribute("role"), false);
});

test("C6 menu.js: arrows go round and skip disabled items, Home/End, type-ahead, sub-menu in and out", async () => {
  const win = await dom(MENU);
  const { menuKeydown, menuItems, focusMenu } = await import("../src/menu.js?keys");
  const doc = win.document;
  const m = doc.getElementById("m");
  const items = menuItems(m);
  assert.deepEqual(items.map((b) => b.textContent), ["Edit", "Duplicate", "Share", "Archived"], "disabled item and sub-menu items left out");
  focusMenu(m);
  assert.equal(doc.activeElement.textContent, "Edit");
  const press = (k) => { const e = new win.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }); Object.defineProperty(e, "target", { value: doc.activeElement }); return [menuKeydown(e, m), e]; };
  press("ArrowDown");
  assert.equal(doc.activeElement.textContent, "Duplicate");
  press("ArrowUp"); press("ArrowUp");
  assert.equal(doc.activeElement.textContent, "Archived", "ArrowUp on the first item goes round to the last");
  press("ArrowDown");
  assert.equal(doc.activeElement.textContent, "Edit", "ArrowDown on the last item goes round to the first");
  press("End");
  assert.equal(doc.activeElement.textContent, "Archived");
  press("Home");
  assert.equal(doc.activeElement.textContent, "Edit");
  press("s");
  assert.equal(doc.activeElement.textContent, "Share", "a letter jumps to the next item that starts with it");
  const [used] = press("ArrowRight");
  assert.equal(used, true);
  assert.equal(doc.activeElement.textContent, "Copy link", "ArrowRight opens the sub-menu on its first item");
  assert.equal(m.querySelector(".oc-dropdown-sub > .oc-dropdown-item").getAttribute("aria-expanded"), "true");
  press("ArrowDown");
  assert.equal(doc.activeElement.textContent, "Email");
  press("ArrowDown");
  assert.equal(doc.activeElement.textContent, "Copy link", "arrows stay inside the sub-menu");
  press("ArrowLeft");
  assert.equal(doc.activeElement.textContent, "Share", "ArrowLeft goes back to the sub-menu item");
  assert.equal(m.querySelector(".oc-dropdown-sub > .oc-dropdown-item").getAttribute("aria-expanded"), "false");
  press("Enter");
  assert.equal(doc.activeElement.textContent, "Copy link", "Enter opens the sub-menu too");
  press("Escape");
  assert.equal(doc.activeElement.textContent, "Share", "Escape in a sub-menu goes back one level");
});

test("C6 menu.js: Escape and Tab close a toggle menu and focus the trigger; ArrowDown on the trigger opens it on the first item", async () => {
  const win = await dom(`<div class="oc-dropdown" data-oc-dropdown><button id="t" type="button" aria-expanded="false" aria-controls="tm">Options</button>
    <div class="oc-dropdown-menu" id="tm"><button class="oc-dropdown-item" type="button">Rename</button><button class="oc-dropdown-item" type="button">Delete</button></div></div>`);
  const { installMenus } = await import("../src/menu.js?toggle");
  const doc = win.document;
  installMenus(doc);
  const box = doc.querySelector(".oc-dropdown");
  const t = doc.getElementById("t");
  t.addEventListener("click", () => box.classList.toggle("is-open"));
  t.focus();
  key(win, t, "ArrowDown");
  await tick();
  assert.equal(box.classList.contains("is-open"), true);
  assert.equal(doc.activeElement.textContent, "Rename", "the first item has the focus after opening");
  assert.equal(t.getAttribute("aria-expanded"), "true");
  let asked = 0;
  doc.getElementById("tm").addEventListener("oc-menu-close", () => asked++);
  key(win, doc.activeElement, "Escape");
  assert.equal(asked, 1, "toggle mode asks to close with oc-menu-close");
  assert.equal(box.classList.contains("is-open"), false, "a Blade toggle menu ([data-oc-dropdown]) is closed");
  assert.equal(doc.activeElement, t, "the focus is back on the trigger");
  // Tab closes too
  box.classList.add("is-open");
  await tick();
  assert.equal(doc.activeElement.textContent, "Rename");
  key(win, doc.activeElement, "Tab");
  assert.equal(box.classList.contains("is-open"), false);
  assert.equal(doc.activeElement, t);
});

test("C6 menu.js: registered as a package export, a copy-js script and a site copy; the dropdown page loads it", async () => {
  const pkg = JSON.parse(await read("../package.json"));
  assert.equal(pkg.exports["./menu.js"], "./dist/menu.js");
  const copy = await read("../bin/lib/copy-js.mjs");
  assert.ok(copy.includes('"dist/menu.js", "oc-menu.js"'));
  const build = await readRepo("scripts/build-packages.mjs");
  assert.ok(build.includes('r("packages/ui/src/menu.js"), r("public/js/oc-menu.js")'));
  const page = await readRepo("apps/site/src/content/ui/components/dropdown.html");
  assert.ok(page.includes('src=\\"/js/oc-menu.js\\"'));
  assert.ok(page.includes('id="keyboard"'));
  await fs.access(path.resolve(here, "../src/menu.d.ts"));
});

test("C7 sidebar toggles and row actions: an Omnia tooltip instead of a native title", async () => {
  const files = [
    "packages/blocks/blocks/app-header.html", "packages/blocks/blocks/app-shell.html", "packages/blocks/blocks/data-table.html",
    "php-packages/omniaui-laravel/resources/views/components/block/app-header.blade.php",
    "php-packages/omniaui-laravel/resources/views/components/block/app-shell.blade.php",
    "php-packages/omniaui-laravel/resources/views/components/block/data-table.blade.php",
    "apps/site/src/content/ui/blocks/app-header.html", "apps/site/src/content/ui/blocks/app-shell.html",
    "apps/site/src/content/ui/components/sidebar.html", "apps/site/src/content/ui/blocks/product-list.html",
  ];
  for (const f of files) {
    const s = await readRepo(f);
    assert.doesNotMatch(s, /title="(Toggle sidebar|Edit|Open|Delete)"/, f);
  }
  assert.match(await readRepo("packages/blocks/blocks/app-header.html"), /class="[^"]*oc-tooltip oc-tooltip--bottom"[^>]*data-tooltip="Toggle sidebar"/);
  assert.match(await readRepo("packages/react/src/blocks/BlockAppHeader.tsx"), /data-tooltip=\{toggleLabel\}/);
  assert.match(await readRepo("packages/vue/src/blocks/OcBlockAppHeader.vue"), /:data-tooltip="toggleLabel"/);
  const comp = await read("../src/components.css");
  assert.match(comp, /\.oc-tooltip:is\(a\[href\], button, label, summary, \.oc-btn\) \{ cursor: pointer; \}/);
});
