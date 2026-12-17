// File: packages/ui/test/v0191-combobox-columns.test.mjs
// Map: components-extra.css (.oc-combobox--columns) -> React / Vue / Blade wrapper class
// 0.19.1: combobox options in two columns: the label (a code, e.g. an account number) on a fixed width on the left,
// the description on the right. The modifier .oc-combobox--columns goes on the wrapper (div.oc-combobox);
// --oc-combobox-code-width sets the width of the first column (default 5rem).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("components-extra.css: .oc-combobox--columns lays the option text out in two columns", () => {
  const css = read("packages/ui/src/components-extra.css");
  const block = css.match(/\.oc-combobox--columns \.oc-combobox-option-text \{[^}]*\}/);
  assert.ok(block, "no .oc-combobox--columns .oc-combobox-option-text rule");
  assert.match(block[0], /grid-template-columns:\s*var\(--oc-combobox-code-width,\s*5rem\)\s+minmax\(0,\s*1fr\);/);
  assert.match(css, /\.oc-combobox--columns \.oc-combobox-option-label \{[^}]*tabular-nums/);
  assert.match(css, /\.oc-combobox--columns \.oc-combobox-option-description \{[^}]*overflow-wrap:\s*anywhere/);
});

test("React, Vue and Blade put oc-combobox--columns on the wrapper", () => {
  assert.match(read("packages/react/src/components/Combobox.tsx"), /columns && "oc-combobox--columns"/);
  assert.match(read("packages/vue/src/components/OcCombobox.vue"), /columns && 'oc-combobox--columns'/);
  assert.match(read("php-packages/omniaui-laravel/resources/views/components/combobox.blade.php"), /'oc-combobox--columns' => \$columns/);
});
