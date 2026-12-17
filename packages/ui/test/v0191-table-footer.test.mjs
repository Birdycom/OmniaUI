// File: packages/ui/test/v0191-table-footer.test.mjs
// 0.19.1: a standard table footer row (totals) follows the column alignment of the rows above it.
// - CSS: .oc-table tfoot th/td get the muted background, bold weight and a 2px top border.
// - Vue: OcTable (columns mode) renders a <tfoot v-if="footer"> with one cell per column key (data-numeric kept),
//   overridable via the footer-<key> slots.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

test("components.css styles the table footer row (0.19.1)", () => {
  const css = fs.readFileSync(path.join(ROOT, "packages/ui/src/components.css"), "utf8");
  assert.match(css, /\.oc-table tfoot td\s*\{[^}]*font-weight: 600;/);
  assert.match(css, /\.oc-table tfoot th,\s*\n\.oc-table tfoot td\s*\{[^}]*background: var\(--oc-muted\);[^}]*border-block-start-width: 2px;/);
  assert.match(css, /\.oc-table tfoot th\[scope="row"\]\s*\{ text-align: start; \}/);
});

test("OcTable.vue renders a footer row in columns mode (0.19.1)", () => {
  const vue = fs.readFileSync(path.join(ROOT, "packages/vue/src/components/OcTable.vue"), "utf8");
  assert.match(vue, /<tfoot v-if="footer">/);
  assert.match(vue, /footer\?: Record<string, any>/);
  assert.match(vue, /:data-numeric="col\.numeric \? '' : undefined"/);
  assert.match(vue, /:name="`footer-\$\{col\.key\}`"/);
});
