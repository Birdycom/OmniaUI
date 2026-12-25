// File: packages/ui/test/v0196-cdn-colors.test.mjs | Map: the .min.css files (CDN, no build) -> every --color-* they use is defined in them
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { usedPalette } from "../../../scripts/build-packages.mjs";

for (const file of ["packages/ui/dist/components.min.css", "packages/blocks/dist/blocks.min.css"]) {
  test(`0.19.6: ${file} defines every palette color it uses`, () => {
    const css = fs.readFileSync(new URL(`../../../${file}`, import.meta.url), "utf8");
    const defined = new Set([...css.matchAll(/(--color-[\w-]+)\s*:/g)].map((m) => m[1]));
    const missing = [...new Set([...css.matchAll(/var\((--color-[\w-]+)\s*\)/g)].map((m) => m[1]))].filter((n) => !defined.has(n));
    assert.deepEqual(missing, []);
  });
}

test("0.19.6: only used colors, and the colors those use", () => {
  const out = usedPalette("a{color:var(--color-a-10)}", "  --color-a-10: color-mix(in oklch, var(--color-b-1), white);\n  --color-b-1: red;\n  --color-c-1: blue;\n");
  assert.match(out, /--color-a-10/); assert.match(out, /--color-b-1: red/); assert.doesNotMatch(out, /--color-c-1/);
  assert.equal(usedPalette("a{color:red}", "  --color-a-10: red;\n"), "");
});
