// File: packages/ui/test/v0191-block-grid-rows.test.mjs
// Regression (0.19.1): pricing and features grids forced every row to the height of the tallest card (grid-auto-rows: 1fr),
// also with one column, where stacked cards then got empty space. With one column the rows follow their own card.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const css = fs.readFileSync(path.join(ROOT, "packages/blocks/src/blocks.css"), "utf8");

test("pricing grid: auto rows in one column, and the block is a size container", () => {
  assert.match(css, /\.oc-block-pricing \{\s*container-type: inline-size;/);
  assert.match(css, /@container \(width < 27\.25rem\) \{ \.oc-block-pricing-grid \{ grid-auto-rows: auto; \} \}/);
});

test("features grid: auto rows in one column", () => {
  assert.match(css, /@container \(width < 21\.25rem\) \{ \.oc-block-features-grid \{ grid-auto-rows: auto; \} \}/);
});
