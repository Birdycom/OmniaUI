// File: packages/ui/test/v0181-href-parity.test.mjs
// Map: shared href cases (fixtures/href-cases.json) -> safeRowHref of data-table.js -> a row click with a script link
// 0.18.1: the row link of the data table (data-oc-href) follows the same rule as Href::safe (Blade) and safeHref (React,
// Vue, Pro). The same fixture is read by the PHPUnit, React, Vue and Pro tests, so the four layers cannot drift apart.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { safeRowHref } from "../src/data-table.js";

const cases = JSON.parse(readFileSync(new URL("./fixtures/href-cases.json", import.meta.url), "utf8")).cases;

test("safeRowHref follows the shared href cases", () => {
  assert.ok(cases.length >= 30);
  for (const { value, safe } of cases) assert.equal(safeRowHref(value), safe, JSON.stringify(value));
});

test("safeRowHref: no value, or not text, is no link", () => {
  for (const value of [undefined, null, false, true, {}, [], NaN, Infinity, -Infinity]) assert.equal(safeRowHref(value), null);
});

// 0.18.1 (fourth round): values that are no text (true, arrays, objects) follow the shared list too.
test("safeRowHref follows the shared non-text cases", () => {
  const others = JSON.parse(readFileSync(new URL("./fixtures/href-cases.json", import.meta.url), "utf8")).others;
  assert.ok(others.length >= 10);
  for (const { value, safe } of others) assert.equal(safeRowHref(value), safe, JSON.stringify(value));
});

test("the row click only navigates through safeRowHref", () => {
  const src = readFileSync(new URL("../src/data-table.js", import.meta.url), "utf8");
  assert.match(src, /const href = safeRowHref\(row\.dataset\.ocHref\);\s*if \(!href\) return;/);
  assert.doesNotMatch(src, /location\.href = row\.dataset/);
  assert.doesNotMatch(src, /window\.open\(row\.dataset/);
});
