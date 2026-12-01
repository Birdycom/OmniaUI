// File: packages/ui/test/v0180-progress-width.test.mjs
// Map: components.css progress value rules -> a width utility on .oc-progress-bar (w-perc-4/5) must win over the
//      --oc-progress-value fallback (regression: an 80 % bar showed 100 % on the docs functions page).

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const css = (await fs.readFile(path.resolve(here, "../src/components.css"), "utf8")).replace(/\r\n/g, "\n");

test("progress value and marker rules have zero specificity, so width utilities on the bar win", () => {
  assert.ok(css.includes(":where(.oc-progress-bar) { width: var(--oc-progress-value, auto); }"));
  assert.ok(css.includes(":where(.oc-progress-marker) { inset-inline-start: var(--oc-progress-at, auto); }"));
  // No plain class rule may set the bar width again (it would beat .w-perc-* when loaded after the utilities).
  for (const m of css.matchAll(/(^|\n)([^{}\n]*)\{([^}]*)\}/g)) {
    const sel = m[2].trim();
    if (/(^|,\s*)\.oc-progress-bar\s*$/.test(sel)) assert.doesNotMatch(m[3], /(^|;|\s)(inline-size|width)\s*:/, `width on ${sel}`);
  }
});
