// File: packages/ui/test/v0181-round6.test.mjs
// Map: buttons on the control scale (padding from the tokens; a changed scale moves every size) -> segmented icon in the
//      line box -> data-table block toolbar (blocks package) and Pro shop toolbar select on the scale -> nav-overflow More
//      menu without href="#" -> minified CSS keeps border-image: none (build step)
// Regression (0.18.1, sixth round): the button padding was fixed while the comment promised the scale; an icon in a
// segmented item could make it taller; the free data-table block toolbar and the Pro shop select had fixed 2rem / 2.25rem;
// a span entry (Blade, no safe href) became href="#" in the More menu; components.min.css had "border-image:;".
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HERE, "../src");
const ROOT = path.resolve(HERE, "../../..");
const read = (f) => fs.readFileSync(f, "utf8");
const css = read(path.join(SRC, "components.css"));

/** Declarations of an exact selector (first match). */
function block(source, selector) {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = source.match(new RegExp(`(?:^|\\n|\\})\\s*${esc}\\s*\\{([^}]*)\\}`));
  assert.ok(m, `rule not found: ${selector}`);
  const out = {};
  for (const decl of m[1].replace(/\/\*[\s\S]*?\*\//g, "").split(";")) {
    const i = decl.indexOf(":");
    if (i > 0) out[decl.slice(0, i).trim()] = decl.slice(i + 1).trim();
  }
  return out;
}
/** px of a length with rem/px, calc() and var() from the given token map. */
function px(expr, tokens) {
  let s = String(expr);
  for (let g = 0; /var\(/.test(s) && g < 20; g++) {
    s = s.replace(/var\((--[\w-]+)(?:,\s*([^()]*(?:\([^()]*\))*[^()]*))?\)/g, (_, n, fb) => `(${tokens[n] ?? fb})`);
  }
  s = s.replace(/calc\(/g, "(").replace(/(\d*\.?\d+)rem/g, "($1*16)").replace(/(\d*\.?\d+)px/g, "($1)");
  assert.match(s, /^[\d\s.()+\-*/]+$/, `cannot evaluate ${expr}`);
  return Function(`"use strict"; return (${s});`)();
}
const firstOf = (shorthand) => {
  let depth = 0, cur = "";
  for (const ch of shorthand) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === " " && depth === 0) return cur;
    cur += ch;
  }
  return cur;
};
const root = block(css, ":root");
const TOKENS = Object.fromEntries(Object.entries(root).filter(([k]) => k.startsWith("--oc-control-")));

test("buttons take their padding from the control scale: xs 30, sm 34, md 38, lg 42", () => {
  const btn = block(css, ".oc-btn");
  assert.equal(btn["line-height"], "var(--oc-control-line)");
  const h = (pad, t = TOKENS) => px(btn["line-height"], t) + 2 * px(firstOf(pad), t) + 2;
  assert.equal(h(btn.padding), 38);
  assert.equal(h(block(css, ".oc-btn--xs").padding), 30);
  assert.equal(h(block(css, ".oc-btn--sm").padding), 34);
  assert.equal(h(block(css, ".oc-btn--lg").padding.replace(/^var\(--oc-btn-lg-padding,\s*(.*)\)$/, "$1")), 42);
  for (const sel of [".oc-btn", ".oc-btn--xs", ".oc-btn--sm", ".oc-btn--lg"]) {
    assert.match(block(css, sel).padding, /var\(--oc-control-(xs|sm|md|lg)\)/, `${sel} padding from the scale`);
  }
  // A theme that changes the scale moves the buttons along: --oc-control-sm 2.25rem, line 1.5rem.
  const theme = { ...TOKENS, "--oc-control-sm": "2.25rem", "--oc-control-line": "1.5rem" };
  assert.equal(h(block(css, ".oc-btn--sm").padding, theme), 36);
  const input = block(css, ".oc-input--sm:where(:not(textarea))");
  assert.equal(px("var(--oc-control-line)", theme) + 2 * px(input["padding-block"], theme) + 2, 36, "the small input follows too");
});

test("an icon in a segmented item stays inside the shared line box (no taller control)", () => {
  const icon = block(css, ".oc-segmented-item > iconify-icon");
  assert.equal(icon["vertical-align"], "top");
  assert.equal(icon["block-size"], "var(--oc-control-line)");
  const svg = block(css, ".oc-segmented-item > svg");
  assert.equal(svg["vertical-align"], "top");
  assert.match(svg["margin-block-start"], /var\(--oc-control-line\)/);
});

test("data-table block toolbar (blocks package): search and filter pills 34px like the Columns button (.oc-btn--sm)", () => {
  const look = read(path.join(ROOT, "packages/blocks/src/parts/app-data-table-look.css"));
  const field = block(look, ".oc-block-datatable .oc-table-toolbar :is(.oc-input, .oc-select)");
  assert.equal(field["block-size"], undefined, "no fixed 2rem");
  assert.equal(px(field["line-height"], TOKENS) + 2 * px(field["padding-block"], TOKENS) + 2, 34);
  const pill = block(look, ".oc-block-datatable .oc-filter-pill");
  assert.equal(pill["block-size"], undefined);
  assert.equal(px(pill["min-block-size"], TOKENS), 34);
});

test("Pro shop toolbar: the sort select has no fixed height (scale md, 38px like the segmented view switch)", () => {
  const file = path.resolve(ROOT, "../omniaUI-pro/packages/pro/src/parts/app-shop-front.css");
  if (!fs.existsSync(file)) return; // the Pro repo sits next to this one in development only
  const rule = block(read(file), ".oc-block-shop-toolbar .oc-select");
  assert.equal(rule["block-size"], undefined);
  assert.equal(rule.height, undefined);
});

test("nav-overflow.js: an entry without a link becomes a button in the More menu, never href=\"#\"", async () => {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM(`<!doctype html><html><body><nav data-oc-nav-overflow data-more-label="More"><ul class="oc-navmenu">
    <li><a class="oc-navmenu-link" href="/a">Item 1</a></li>
    <li><span class="oc-navmenu-link" aria-current="page">Item 2</span></li>
    <li><span class="oc-navmenu-link">Item 3</span></li>
    <li><a class="oc-navmenu-link" href="/d">Item 4</a></li></ul></nav></body></html>`, { url: "https://example.test/" });
  const { window } = dom;
  window.ResizeObserver = class { observe() {} disconnect() {} };
  Object.defineProperty(window.HTMLElement.prototype, "offsetWidth", { configurable: true, get() { return this.hasAttribute("data-oc-nav-more") ? 60 : this.tagName === "LI" ? 80 : 0; } });
  Object.defineProperty(window.HTMLElement.prototype, "clientWidth", { configurable: true, get() { return this.hasAttribute("data-oc-nav-overflow") ? 150 : 0; } });
  const { bindNavOverflow } = await import("../src/nav-overflow.js");
  bindNavOverflow(window.document.querySelector("nav"));
  const menu = window.document.querySelector("[data-oc-nav-more] .oc-dropdown-menu");
  const items = [...menu.children].map((el) => [el.tagName, el.textContent, el.getAttribute("href"), el.getAttribute("type")]);
  assert.deepEqual(items, [["BUTTON", "Item 2", null, "button"], ["BUTTON", "Item 3", null, "button"], ["A", "Item 4", "/d", null]]);
  assert.ok(!menu.innerHTML.includes('href="#"'));
  assert.equal(menu.querySelector("button").getAttribute("aria-current"), "page");
});

test("minify step keeps border-image: none (lightningcss writes an empty border-image:)", async () => {
  const build = read(path.join(ROOT, "scripts/build-packages.mjs"));
  const m = build.match(/const escapeContent = [\s\S]*?;\r?\n/);
  assert.ok(m, "escapeContent in build-packages.mjs");
  const escapeContent = Function(`${m[0]} return escapeContent;`)();
  const { transform } = await import("lightningcss");
  const raw = transform({ filename: "x.css", code: Buffer.from(".oc-btn{border-width:1px;border-style:solid;border-image:none}"), minify: true }).code.toString();
  const out = escapeContent(raw);
  assert.doesNotMatch(out, /border-image:[;}]/);
  assert.match(out, /border-image:none/);
  const min = path.join(ROOT, "packages/ui/dist/components.min.css");
  if (fs.existsSync(min)) assert.doesNotMatch(read(min), /border-image:[;}]/, "the built components.min.css");
});

test("icon-only combobox: a selection in the hidden label stays invisible; combobox.js no longer calls select()", () => {
  const cat = read(path.join(SRC, "parts/forms-combobox-catalog.css"));
  assert.match(cat, /\.oc-combobox--icon-only:not\(\[data-typing\]\) > \.oc-combobox-input::selection \{ background: transparent; color: transparent; \}/);
  const js = read(path.join(SRC, "combobox.js"));
  assert.doesNotMatch(js, /input\.select\(\)/, "no visible selection over the icon (Blade and plain HTML use this script)");
});
