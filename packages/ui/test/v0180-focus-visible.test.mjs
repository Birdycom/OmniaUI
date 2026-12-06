// File: packages/ui/test/v0180-focus-visible.test.mjs
// Two focus styles that could not be seen (bug scan 0.18.0):
// - the slider thumb (also the upright .oc-slider--vertical) had a half-transparent halo that vanished on a tinted panel;
// - an answer field in the content-blocks editor only changed the row border, which the "right answer" green overrides.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

test("slider: the focus ring on the thumb is solid (ring color), not a faded halo", () => {
  const css = read("packages/ui/src/components-extra.css");
  for (const pseudo of ["::-webkit-slider-thumb", "::-moz-range-thumb"]) {
    const m = css.match(new RegExp(`\\.oc-slider:focus-visible${pseudo}\\s*\\{([^}]*)\\}`));
    assert.ok(m, `focus rule for ${pseudo}`);
    assert.match(m[1], /0 0 0 4px var\(--oc-ring\)/, `${pseudo}: a solid 4px ring in the ring color`);
    assert.doesNotMatch(m[1], /\/\s*0\.\d+\)/, `${pseudo}: no half-transparent ring`);
  }
  // The room around the thumb (8px) holds the full 4px ring, also on the upright slider.
  assert.match(css, /\.oc-slider--vertical\s*\{[^}]*block-size:\s*calc\(var\(--oc-slider-thumb\) \+ 8px\)/);
});

test("content blocks: focus in an answer field draws a ring that the right-answer style does not override", () => {
  const css = read("packages/blocks/src/parts/app-content-blocks.css");
  const focus = css.match(/\.oc-block-content-blocks-answer:has\(> \.oc-input:focus-visible\)\s*\{([^}]*)\}/);
  assert.ok(focus, "a focus rule on the answer row");
  assert.match(focus[1], /outline:[^;]*var\(--oc-ring\)/, "the ring is an outline in the ring color");
  const checked = [...css.matchAll(/\.oc-block-content-blocks-answer:has\([^)]*input:checked\)\s*\{([^}]*)\}/g)].map((m) => m[1]).join(";");
  assert.doesNotMatch(checked, /outline/, "the right-answer style leaves the outline to the focus");
});
