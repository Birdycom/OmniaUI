// File: packages/ui/test/v0181-round3-calendar.test.mjs
// Map: isIsoDate / isIsoMonth / safeLocale / dateFormat -> bindCalendar in jsdom with a bad page lang (no crash, English
//      summary) and lang nl_BE (Dutch summary) -> the inline date-picker script of the Blade view (bad lang, English label)
// Regression (0.18.1, third round): calendar.js and the date-picker script gave the page lang straight to Intl, so
// lang="de@calendar=hebrew" or "nl_BE" threw a RangeError and the summary or the trigger label stayed empty.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { dateFormat, isIsoDate, isIsoMonth, safeLocale } from "../src/calendar.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const BAD = ["", "xx_", "de@calendar=hebrew", "../../x", "x".repeat(300), "C", 42, {}];

test("isIsoDate / isIsoMonth only accept real dates", () => {
  for (const ok of ["2026-10-20", "2024-02-29", "0001-01-01"]) assert.equal(isIsoDate(ok), true, ok);
  for (const bad of ["", "abc", "2026-13-45", "2026-02-30", "2025-02-29", "2026-1-5", null, undefined, 20261020, ["2026-10-20"]]) assert.equal(isIsoDate(bad), false, String(bad));
  assert.equal(isIsoMonth("2026-10"), true);
  for (const bad of ["", "2026-13", "2026-00", "abc", "2026-10-01", null]) assert.equal(isIsoMonth(bad), false, String(bad));
});

test("safeLocale: nl_BE -> nl-BE, undefined stays, anything bad -> en", () => {
  assert.equal(safeLocale("nl_BE"), "nl-BE");
  assert.equal(safeLocale(undefined), undefined);
  assert.equal(safeLocale(null), undefined);
  for (const bad of BAD) assert.equal(safeLocale(bad), "en", JSON.stringify(bad));
  for (const bad of BAD) assert.equal(dateFormat(bad, { month: "long" }).format(new Date(2026, 9, 1, 12)), "October");
});

async function calendarPage(lang) {
  const { JSDOM } = await import("jsdom");
  const html = `<!doctype html><html lang="${lang}"><body><div class="oc-calendar" data-oc-calendar>
    <button class="oc-calendar-day" data-date="2026-10-16" aria-selected="true">16</button>
    <button class="oc-calendar-day" data-date="2026-10-17">17</button>
    <p data-oc-calendar-summary data-format="long"></p></div></body></html>`;
  const win = new JSDOM(html, { url: "https://example.test/" }).window;
  const keep = { document: globalThis.document, CustomEvent: globalThis.CustomEvent };
  globalThis.document = win.document;
  globalThis.CustomEvent = win.CustomEvent;
  try {
    const { bindCalendar } = await import("../src/calendar.js");
    bindCalendar(win.document.querySelector("[data-oc-calendar]"));
    return win.document.querySelector("[data-oc-calendar-summary]").textContent;
  } finally {
    globalThis.document = keep.document;
    globalThis.CustomEvent = keep.CustomEvent;
  }
}

test("bindCalendar: a bad page lang gives an English summary, nl_BE a Dutch one", async () => {
  for (const lang of ["de@calendar=hebrew", "../../x", "C", "x".repeat(300)]) assert.equal(await calendarPage(lang), "October 16, 2026", lang.slice(0, 20));
  assert.equal(await calendarPage("nl_BE"), "16 oktober 2026");
});

test("Blade date-picker script: a bad lang still writes the picked day on the trigger", async () => {
  const blade = fs.readFileSync(path.resolve(here, "../../../php-packages/omniaui-laravel/resources/views/components/date-picker.blade.php"), "utf8");
  const script = blade.match(/<script>([\s\S]*?)<\/script>/)[1];
  const { JSDOM } = await import("jsdom");
  for (const [lang, want] of [["de@calendar=hebrew", "October 16, 2026"], ["nl_BE", "16 oktober 2026"], ["C", "October 16, 2026"]]) {
    const win = new JSDOM(`<!doctype html><html><body><div lang="${lang}">
      <button class="oc-date-picker-trigger" popovertarget="p1" data-empty><span>Pick a date</span></button>
      <div class="oc-popover--calendar" id="p1"><div class="oc-calendar" id="cal"></div></div></div></body></html>`, { url: "https://example.test/", runScripts: "outside-only" }).window;
    win.eval(script);
    win.document.getElementById("cal").dispatchEvent(new win.CustomEvent("oc-calendar-change", { bubbles: true, detail: { mode: "single", date: "2026-10-16" } }));
    const trigger = win.document.querySelector(".oc-date-picker-trigger");
    assert.equal(trigger.querySelector("span").textContent, want, lang);
    assert.equal(trigger.hasAttribute("data-empty"), false);
  }
});
