// File: packages/ui/test/v0190-btn-disabled-expanded.test.mjs
// Map: every .oc-btn--* rule that sets opacity: 1 on hover / [aria-expanded="true"] (soft, plain, glass, gradient, neon)
//      -> the opacity: 1 lives in a separate rule guarded by :not(:disabled, [disabled], [aria-disabled="true"])
// Why: a disabled button with aria-expanded="true" lost its dimming: the later hover/expanded rules with the same
// specificity set opacity: 1 and overrode .oc-btn:disabled { opacity: var(--oc-btn-disabled-opacity, 0.5) }.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, "../src", f), "utf8")).replace(/\r\n/g, "\n");

// flat rules only (no @media headers): selector list + { body }
const flatRules = (css) => [...css.matchAll(/^([^@{}\n][^{}]*?)\s*\{([^{}]*)\}/gm)].map((m) => ({ sel: m[1].trim(), body: m[2].trim() }));
const GUARD = ":not(:disabled, [disabled], [aria-disabled=\"true\"])";

test("every .oc-btn--* rule that sets opacity: 1 is guarded against disabled buttons", async () => {
  for (const f of ["components.css", "showcase.css", "parts/media-glass-liquid.css", "parts/site-neon.css"]) {
    const css = await read(f);
    for (const { sel, body } of flatRules(css)) {
      if (!sel.includes(".oc-btn--") || !/(?:^|[;\s])opacity:\s*1(?:;|\s*$)/.test(body)) continue;
      assert.ok(sel.includes(GUARD), `${f}: ${sel} sets opacity: 1 but has no ${GUARD}`);
    }
  }
});

test("soft and glass: the look stays on hover / aria-expanded, opacity: 1 only when not disabled", async () => {
  const css = await read("components.css");
  assert.ok(css.includes(`.oc-btn--soft:hover,\n.oc-btn--soft[aria-expanded="true"] { --oc-btn-soft-shade: 8%; }\n.oc-btn--soft:is(:hover, [aria-expanded="true"])${GUARD} { opacity: 1; }`));
  const liquid = await read("parts/media-glass-liquid.css");
  assert.ok(liquid.includes(`.oc-btn--glass:hover,\n.oc-btn--glass[aria-expanded="true"] { --oc-liquid-tint: var(--oc-liquid-tint-hover); }\n.oc-btn--glass:is(:hover, [aria-expanded="true"])${GUARD} { opacity: 1; }`));
});

test("the disabled dimming itself is untouched", async () => {
  const css = await read("components.css");
  assert.ok(css.includes(`.oc-btn:disabled,\n.oc-btn[disabled],\n.oc-btn[aria-disabled="true"] {\n  opacity: var(--oc-btn-disabled-opacity, 0.5);`));
});
