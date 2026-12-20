// File: packages/ui/test/select-custom-filled.test.mjs
// Map: .oc-form--filled .oc-select option (card background) -> must not cover .oc-select--custom option:hover / :focus-visible
// Why: both rules have specificity (0,2,1); the form rule won and a custom select showed no hover or focus in a filled form.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const css = fs.readFileSync(path.join(root, "packages/ui/src/parts/forms-form.css"), "utf8");

test("the filled form leaves the options of .oc-select--custom alone", () => {
  assert.match(css, /\.oc-form--filled \.oc-select:not\(\.oc-select--custom\) option\s*\{/);
  assert.doesNotMatch(css, /\.oc-form--filled \.oc-select option\s*\{/);
});
