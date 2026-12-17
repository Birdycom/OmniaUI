// File: packages/ui/test/v0191-numeric-date.test.mjs
// Map: numericDateFormat (calendar.js) -> the numeric date picker trigger (React / Vue / Blade)
// 0.19.1: the DatePicker prop `numeric` shows the date as day/month/year (31/12/2026), whatever the browser language.
// Rules: "nl" becomes "nl-BE" (31/12/2026, not 31-12-2026), "en" becomes "en-GB" (31/12/2026); a locale with a region
// ("en-US") is used as it is (12/31/2026, that is intended); a missing or bad locale falls back to "en-GB".
import { test } from "node:test";
import assert from "node:assert/strict";
import { numericDateFormat } from "../src/calendar.js";

const date = new Date("2026-12-31T12:00:00");

test("numericDateFormat: a bare language is day-first (31/12/2026)", () => {
  assert.equal(numericDateFormat("nl").format(date), "31/12/2026");
  assert.equal(numericDateFormat("en").format(date), "31/12/2026");
});

test("numericDateFormat: a locale with a region stays as it is (en-US is month-first)", () => {
  assert.equal(numericDateFormat("en-US").format(date), "12/31/2026");
});

test("numericDateFormat: a missing locale falls back to en-GB (31/12/2026)", () => {
  assert.equal(numericDateFormat(undefined).format(date), "31/12/2026");
});

test("numericDateFormat: a bad locale does not throw and still shows the year", () => {
  assert.equal(typeof numericDateFormat("xx_").format(date), "string");
  assert.match(numericDateFormat("xx_").format(date), /2026/);
});
