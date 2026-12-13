// File: packages/ui/test/v0190-compat-hint.test.mjs
// Map: apps/site/src/lib/compat.mjs -> same code as the OmniaCSS docs copy -> every built table has the phone hint
// Regression (0.19.0 rescan, round 3): the browser-support tables on omniaui.eu missed the phone hint
// "Swipe the table sideways…" that omniacss.eu has, because the two compat.mjs copies had drifted apart.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const OURS = path.join(ROOT, "apps/site/src/lib/compat.mjs");
const THEIRS = path.resolve(ROOT, "../omniacss/apps/docs/src/lib/compat.mjs");
const HINT = '<p class="oc-compat__source md:hidden">Swipe the table sideways to see every browser.</p>';
// Only the "// File:" line differs between the two copies.
const body = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n").replace(/^\/\/ File: .*\n/, "");

test("compat.mjs renders the phone hint above every browser-support table", () => {
  const src = fs.readFileSync(OURS, "utf8");
  assert.ok(src.includes(HINT), "the hint markup is missing");
  assert.ok(/<div class="oc-compat">\$\{hint\}/.test(src), "the hint comes first in .oc-compat");
});

test("compat.mjs is the same code as ../omniacss/apps/docs/src/lib/compat.mjs (when that checkout exists)", (t) => {
  if (!fs.existsSync(THEIRS)) return t.skip("no omniacss checkout next to this one");
  assert.equal(body(OURS), body(THEIRS));
});

test("every built page with a browser-support table shows the hint (after a build)", (t) => {
  const dir = path.join(ROOT, "public/ui");
  if (!fs.existsSync(dir)) return t.skip("no build yet");
  const missing = [];
  let tables = 0;
  (function walk(d) {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) { walk(p); continue; }
      if (!f.name.endsWith(".html")) continue;
      const html = fs.readFileSync(p, "utf8");
      const count = (html.match(/<table class="oc-compat__table">/g) || []).length;
      tables += count;
      if (count && (html.match(/Swipe the table sideways to see every browser\./g) || []).length !== count) missing.push(path.relative(ROOT, p));
    }
  })(dir);
  assert.deepEqual(missing.slice(0, 5), [], `${missing.length} pages miss the hint`);
  assert.ok(tables > 0, "the build holds browser-support tables");
});
