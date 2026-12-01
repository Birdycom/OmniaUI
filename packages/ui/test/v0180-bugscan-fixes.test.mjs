// File: packages/ui/test/v0180-bugscan-fixes.test.mjs
// Map: faults found by the local bug scan of 0.18.0 -> slider focus ring not clipped by the input box -> color field demo
//      does not push an empty value into <input type="color"> (console warning) -> display titles break as grid items

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");

test("slider: room for the thumb's focus ring inside the input, layout kept with a negative margin", async () => {
  const css = await read("../src/components-extra.css");
  const base = css.slice(css.indexOf(".oc-slider {"), css.indexOf("}", css.indexOf(".oc-slider {")));
  assert.match(base, /block-size: calc\(var\(--oc-slider-thumb\) \+ 8px\);/);
  assert.match(base, /margin: -4px 0;/);
  assert.match(css, /\.oc-slider--vertical \{[^}]*block-size: calc\(var\(--oc-slider-thumb\) \+ 8px\);[^}]*margin: 0 -4px;/);
  // The ring (a page-colored gap and a solid ring, 4px in all) still fits in that room; see v0180-focus-visible.test.mjs.
  assert.match(css, /\.oc-slider:focus-visible::-webkit-slider-thumb \{ box-shadow: 0 0 0 2px var\(--oc-background\), 0 0 0 4px var\(--oc-ring\); \}/);
});

test("color field demo: an empty text value is not copied into the color input", async () => {
  const html = await read("../../../apps/site/src/content/ui/components/color-field.html");
  assert.ok(!html.includes('onchange="if (this.checkValidity()) this.previousElementSibling.value'), "empty value still copied");
  assert.ok(html.includes("if (this.value && this.checkValidity()) this.previousElementSibling.value = this.value"));
});

test("site footer: two shrinkable columns on narrow footers and long link words break (no overflow at 360px)", async () => {
  const css = await read("../src/showcase.css");
  assert.match(css, /@container \(max-width: 54rem\) \{\s*\.oc-site-footer__grid \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \}/);
  assert.match(css, /@container \(max-width: 30rem\) \{\s*\.oc-site-footer__grid \{ gap: 1\.5rem; \}/);
  assert.match(css, /\.oc-site-footer :is\(\.oc-site-footer__list, \.oc-site-footer__about\) a \{ overflow-wrap: anywhere; \}/);
});
