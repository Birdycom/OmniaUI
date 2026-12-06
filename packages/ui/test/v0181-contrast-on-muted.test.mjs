// File: packages/ui/test/v0181-contrast-on-muted.test.mjs
// Map: the shared token --oc-on-muted-foreground (one :where() rule) -> every part with muted text on a muted surface uses it
//      -> the mix reaches 4.5:1 on --oc-muted in a neutral theme (light and dark)
// Regression (0.18.1): input addons, avatars, table headers, kbd, button-group text, data-table tab counts, severity tags,
// stat-card trends, the avatar-picker preview and the top-bar strip had --oc-muted-foreground on --oc-muted: 4.35:1 in a
// neutral theme (muted #f5f5f5, muted-foreground #737373), below WCAG AA.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const PARTS = {
  ".oc-input-addon": "components.css",
  ".oc-avatar": "components.css",
  ".oc-table th": "components.css",
  ".oc-kbd": "components-extra.css",
  ".oc-btn-group-text": "components-extra.css",
  ".oc-data-table-tab-count": "parts/app-data-table-rich.css",
  ".oc-severity-card-tag": "parts/app-severity-card.css",
  ".oc-stat-card-trend": "parts/app-stat-card.css",
  ".oc-avatar-picker__preview": "parts/forms-avatar-picker.css",
  ".oc-topbar-strip": "parts/nav-topbar-variants.css",
};
const rule = (css, sel) => {
  const at = css.search(new RegExp(`(^|\\n)${sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{`));
  assert.ok(at >= 0, `rule ${sel} missing`);
  return css.slice(at, css.indexOf("}", at));
};

test("one shared token, set on the element itself (a local theme still counts)", () => {
  const css = read("components.css");
  const m = css.match(/:where\(([^)]*)\) \{\s*--oc-on-muted-foreground: color-mix\(in oklab, var\(--oc-muted-foreground\) 70%, var\(--oc-foreground\)\);\s*\}/);
  assert.ok(m, "the :where() rule with the token");
  const listed = m[1].split(",").map((s) => s.trim());
  assert.deepEqual(listed.sort(), Object.keys(PARTS).sort());
  assert.doesNotMatch(css, /:root[^{]*\{[^}]*--oc-on-muted-foreground/, "not on :root (would ignore local themes)");
});

test("every muted-on-muted part uses the token and keeps its muted background", () => {
  for (const [sel, file] of Object.entries(PARTS)) {
    const body = rule(read(file), sel);
    assert.match(body, /color: var\(--oc-on-muted-foreground\);/, sel);
    assert.match(body, /background: var\(--oc-muted\);/, sel);
  }
});

test("the mix reaches 4.5:1 on --oc-muted in a neutral theme (light and dark); the plain muted text did not", () => {
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const ratio = (a, b) => { const [x, y] = [lin(a), lin(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  // Greys only: an oklab mix of two greys stays grey, so the oklab L (cube root of the linear value) is enough.
  const oklabMix = (a, b, wa) => {
    const l = Math.cbrt(lin(a)) * wa + Math.cbrt(lin(b)) * (1 - wa);
    const y = l ** 3;
    return 255 * (y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055);
  };
  assert.ok(ratio(0x73, 0xf5) < 4.5, "the old light colour failed");
  assert.ok(ratio(oklabMix(0x73, 0x0a, 0.7), 0xf5) >= 4.5, "light: muted #f5f5f5, muted-fg #737373, fg #0a0a0a");
  assert.ok(ratio(oklabMix(0xa3, 0xfa, 0.7), 0x26) >= 4.5, "dark: muted #262626, muted-fg #a3a3a3, fg #fafafa");
});
