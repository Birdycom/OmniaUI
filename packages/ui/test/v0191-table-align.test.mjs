// File: packages/ui/test/v0191-table-align.test.mjs
// Regression (0.19.1): ".oc-table th, .oc-table td { text-align: left }" had specificity (0,1,1) and beat
// .text-right / .text-center (0,1,0) on a th or td, so a right-aligned header stayed left over right-aligned cells.
// The default now lives in a zero-specificity rule (:where), so alignment utilities and data-numeric win.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const css = fs.readFileSync(path.join(ROOT, "packages/ui/src/components.css"), "utf8");

test("the .oc-table th/td rule carries no text-align (it would beat text-right / text-center)", () => {
  const block = css.match(/\.oc-table th,\r?\n\.oc-table td \{[^}]*\}/);
  assert.ok(block, "the .oc-table th, .oc-table td rule exists");
  assert.doesNotMatch(block[0], /text-align/);
});

test("the default alignment lives in a zero-specificity rule", () => {
  assert.match(css, /:where\(\.oc-table\) :where\(th, td\) \{ text-align: start; \}/);
});
