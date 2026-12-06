// File: packages/ui/test/v0180-anchors.test.mjs
// Map: barcode without --oc-barcode-ratio (the viewBox gives the shape) -> rating max classes (3 to 10, no typed attr())
//      -> combobox list placed by CSS anchor positioning (same feature set in CSS, combobox.js, React and Vue; no style
//      in browsers that have it, the measured place in the others) -> popover without anchor names in a style (React,
//      Vue, Blade Livewire model opens with a source) -> Blade rating

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { barsToSvg, encodeBarcode } from "../src/barcode.js";
import { anchoredList, bindCombobox } from "../src/combobox.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");
/** The declarations of an anchor test, in the order written: "anchor-scope: --a", ... */
const FEATURES = ["anchor-scope: --a", "position-area: block-end", "position-try-fallbacks: flip-block", "width: anchor-size(width)"];

test("barcode: the bars carry no style and no ratio; the viewBox keeps the shape", async () => {
  const svg = barsToSvg(encodeBarcode("4006381333931").bits, "Barcode 4006381333931");
  assert.match(svg, /^<svg class="oc-barcode__bars" viewBox="0 0 \d+ 50" preserveAspectRatio="none"/);
  assert.doesNotMatch(svg, /style=|--oc-barcode-ratio/);
  const css = await read("../src/components.css");
  assert.doesNotMatch(css, /--oc-barcode-ratio/);
  assert.doesNotMatch(css, /\.oc-barcode__bars\s*\{[^}]*aspect-ratio/);
});

test("rating: the number of stars as classes 3 to 10, after the base rule; no typed attr()", async () => {
  const css = await read("../src/parts/forms-rating.css");
  for (let n = 3; n <= 10; n++) assert.match(css, new RegExp(`\\.oc-rating--max-${n} \\{ --oc-rating-max: ${n}; \\}`));
  assert.ok(css.indexOf(".oc-rating--max-3") > css.indexOf("--oc-rating-max: 5;"), "the classes come after the default");
  assert.doesNotMatch(css, /attr\(/);
  assert.doesNotMatch(css, /[^\x00-\x7f]/);
});

test("rating Blade: a class for 3 to 10, data for any other number, nothing for 5", async () => {
  const blade = await read("../../../php-packages/omniaui-laravel/resources/views/components/rating.blade.php");
  assert.match(blade, /'oc-rating--max-'\.\$stars => \$maxClass/);
  assert.match(blade, /\$maxClass = \$stars !== 5 && \$stars >= 3 && \$stars <= 10;/);
  assert.match(blade, /@if \(\$stars !== 5 && ! \$maxClass\); --oc-rating-max: \{\{ \$stars \}\}@endif/);
});

test("combobox CSS: anchor positioning under one @supports with the same set the scripts test", async () => {
  const css = await read("../src/parts/forms-combobox-catalog.css");
  const m = css.match(/@supports ([^{]+)\{\n  \.oc-combobox \{ anchor-scope: --oc-combobox; \}\n  \.oc-combobox \.oc-combobox-input \{ anchor-name: --oc-combobox; \}\n  \.oc-combobox-list\.oc-combobox-list--portal\[popover\] \{([^}]*)\}\n\}/);
  assert.ok(m, "the anchored block");
  assert.deepEqual(m[1].trim().split(" and ").map((x) => x.slice(1, -1)), FEATURES);
  for (const d of ["position-anchor: --oc-combobox;", "position-area: block-end span-inline-end;", "position-try-fallbacks: flip-inline, flip-block, flip-block flip-inline;",
    "inline-size: max(anchor-size(width), 12rem);", "max-inline-size: calc(100vw - 16px);", "margin-block-start: 4px;", "inset: auto;"]) {
    assert.ok(m[2].includes(d), d);
  }
  // after the measured place, so it wins in browsers that have it
  assert.ok(css.indexOf("@supports (anchor-scope") > css.indexOf("width: var(--oc-portal-width, auto)"));
  assert.doesNotMatch(css, /[^\x00-\x7f]/);
  // the same list in the scripts (combobox.js, React, Vue)
  const list = JSON.stringify(FEATURES).replace(/"/g, "");
  for (const f of ["../src/combobox.js", "../../react/src/components/Combobox.tsx", "../../vue/src/components/OcCombobox.vue"]) {
    const src = (await read(f)).replace(/["']/g, "");
    assert.ok(src.includes(list.replace(/,/g, ", ")), `${f} tests ${list}`);
  }
});

test("combobox.js anchoredList: only true with the whole set", () => {
  assert.equal(anchoredList({ CSS: { supports: () => true } }), true);
  assert.equal(anchoredList({ CSS: { supports: (d) => d !== "anchor-scope: --a" } }), false);
  assert.equal(anchoredList({ CSS: { supports: (d) => !d.startsWith("width") } }), false);
  assert.equal(anchoredList({}), false);
});

const combobox = `<div class="oc-combobox" data-oc-combobox data-oc-portal>
  <input class="oc-input oc-combobox-input" role="combobox" aria-controls="l" aria-expanded="false">
  <ul class="oc-combobox-list" id="l" role="listbox" aria-label="Customer">
    <li class="oc-combobox-option" role="option" data-value="1">Customer 1</li>
  </ul>
</div><button id="out">out</button>`;
function open(supports) {
  const dom = new JSDOM(`<!doctype html><body>${combobox}</body>`, { pretendToBeVisual: true });
  const { window } = dom;
  window.HTMLElement.prototype.showPopover = function () { this.__open = true; };
  window.HTMLElement.prototype.hidePopover = function () { this.__open = false; };
  const matches = window.Element.prototype.matches;
  window.Element.prototype.matches = function (sel) { return sel === ":popover-open" ? !!this.__open : matches.call(this, sel); };
  window.CSS = { supports: () => supports, escape: (v) => v };
  const root = window.document.querySelector(".oc-combobox");
  bindCombobox(root);
  window.document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Tab" }));
  root.querySelector("input").focus();
  window.dispatchEvent(new window.Event("scroll"));
  return root.querySelector(".oc-combobox-list");
}

test("combobox.js: with anchor positioning the open list carries no style (CSS places it)", () => {
  const list = open(true);
  assert.equal(list.__open, true);
  assert.equal(list.getAttribute("style"), null);
});

test("combobox.js: without it the place is measured, as data only (fallback)", () => {
  const list = open(false);
  assert.equal(list.__open, true);
  // 0.18.0: the class makes it fixed; the script only sets the place as custom properties
  assert.equal(list.style.position, "");
  assert.equal(list.style.top, "");
  assert.match(list.style.getPropertyValue("--oc-portal-top"), /px$/);
  assert.match(list.style.getPropertyValue("--oc-portal-left"), /px$/);
  assert.match(list.style.getPropertyValue("--oc-portal-width"), /px$/);
});

test("popover: no anchor name in a style in React and Vue; the open passes a source", async () => {
  const files = ["../../react/src/components/Popover.tsx", "../../vue/src/components/OcPopoverContent.vue", "../../vue/src/components/OcPopoverAnchor.vue", "../../vue/src/components/OcPopover.vue"];
  for (const f of files) {
    const src = await read(f);
    assert.doesNotMatch(src, /anchorName:|positionAnchor/, f);
  }
  assert.match(await read("../../react/src/components/Popover.tsx"), /get source\(\) \{ taken = true; return source; \}/);
  assert.match(await read("../../vue/src/components/OcPopoverContent.vue"), /get source\(\) \{ taken = true; return source \}/);
  const blade = await read("../../../php-packages/omniaui-laravel/resources/views/components/popover/content.blade.php");
  assert.match(blade, /showPopover\(\{ source: t \}\)/);
  assert.doesNotMatch(blade, /\|\| \$el\.showPopover\(\)\)/);
});

test("popover CSS: a panel in a corner also tries both flips at once", async () => {
  const base = await read("../src/components.css");
  const block = base.slice(base.indexOf("POPOVER — free-form"));
  assert.match(block, /\n\.oc-popover\[popover\] \{[^}]*position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;/);
  const parts = await read("../src/parts/app-compound-overlays.css");
  for (const side of ["bottom", "top", "right", "left"]) {
    assert.match(parts, new RegExp(`\\.oc-popover\\[popover\\]\\[data-side="${side}"\\] \\{[^}]*flip-block flip-inline; \\}`), side);
  }
});
