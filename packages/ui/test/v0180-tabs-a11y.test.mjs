// File: packages/ui/test/v0180-tabs-a11y.test.mjs
// Map: pill tabs: inactive text colour (also the radio .oc-tabset variant) -> contrast of that colour on the track in a
//      neutral theme -> hover and active stay the foreground
// Regression (0.18.0): in a neutral theme (muted #f5f5f5, muted-foreground #737373) the inactive pill-tab text had a contrast
// of 4.35:1 on the muted track (WCAG AA needs 4.5:1). The pill triggers now mix a step of the foreground into the text.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const css = fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/components.css"), "utf8");
const rule = (sel) => {
  const at = css.indexOf(`\n${sel} {`);
  assert.ok(at >= 0, `rule ${sel} missing`);
  return css.slice(at, css.indexOf("}", at));
};

test("inactive pill tabs mix the foreground into the muted text; hover and active stay the foreground", () => {
  assert.match(rule(".oc-tab-list--pill .oc-tab-trigger"), /color: color-mix\(in oklab, var\(--oc-muted-foreground\) 70%, var\(--oc-foreground\)\);/);
  assert.match(rule(".oc-tab-list--pill .oc-tab-trigger:hover"), /color: var\(--oc-foreground\)/);
  // the radio .oc-tabset variant uses the same .oc-tab-list--pill .oc-tab-trigger rule; its checked tab stays the foreground
  assert.match(rule(".oc-tabset .oc-tab-trigger:has(input:checked)"), /color: var\(--oc-foreground\)/);
});

test("segmented items (every size) use the same mix; the checked item and hover stay the foreground", () => {
  // Regression (0.18.0): .oc-segmented--sm .oc-segmented-item had 4.35:1 on the muted track in a neutral theme.
  const item = rule(".oc-segmented-item");
  assert.match(item, /color: color-mix\(in oklab, var\(--oc-muted-foreground\) 70%, var\(--oc-foreground\)\);/);
  assert.doesNotMatch(rule(".oc-segmented--sm .oc-segmented-item"), /color:/, "the small size inherits the colour");
  assert.match(rule(".oc-segmented-item:has(input:checked)"), /color: var\(--oc-foreground\)/);
  assert.match(css, /\.oc-segmented-item:hover \{ color: var\(--oc-foreground\); \}/);
});

test("the mix reaches 4.5:1 on the track in a neutral theme (light and dark)", () => {
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const lum = (g) => lin(g);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  // Grey values only (neutral theme): an oklab mix of two greys stays grey, so the oklab L of a grey is enough.
  // Light: muted #f5f5f5, muted-fg #737373, fg #0a0a0a. Dark: muted #262626, muted-fg #a3a3a3, fg #fafafa.
  const oklabMix = (a, b, wa) => {
    const L = (g) => Math.cbrt(lin(g));
    const l = L(a) * wa + L(b) * (1 - wa);
    const y = l ** 3;
    return 255 * (y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055);
  };
  assert.ok(ratio(0x73, 0xf5) < 4.5, "the old colour failed");
  assert.ok(ratio(oklabMix(0x73, 0x0a, 0.7), 0xf5) >= 4.5, "light");
  assert.ok(ratio(oklabMix(0xa3, 0xfa, 0.7), 0x26) >= 4.5, "dark");
});
