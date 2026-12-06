// File: packages/ui/test/v0180-calendar-day-title.test.mjs
// Map: calendar.js summary formats -> "day" (weekday, day, month; capitalised) for the day title of a booking calendar
// Regression (0.18.0 bug scan): the title of the Blade booking calendar (Pro calendar-03) stayed "Pick a day" after a pick.
// The title is now a [data-oc-calendar-summary data-format="day"]; calendar.js writes the picked day into it.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const src = fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/calendar.js"), "utf8");

test("calendar.js knows the day format and capitalises it", () => {
  assert.match(src, /day: \{ weekday: "long", day: "numeric", month: "long" \}/);
  assert.match(src, /out\.dataset\.format === "day" \? text\.charAt\(0\)\.toUpperCase\(\) \+ text\.slice\(1\) : text/);
  // the format gives weekday + day + month without the year
  const text = new Intl.DateTimeFormat("nl", { weekday: "long", day: "numeric", month: "long" }).format(new Date(2026, 9, 16));
  assert.equal(text.charAt(0).toUpperCase() + text.slice(1), "Vrijdag 16 oktober");
});
