// File: packages/react/test/v0181-round3-calendar.test.tsx
// Map: Calendar / DatePicker with value "" and locale nl_BE (works as nl-BE) -> bad locales (no crash, English) -> bad
//      dates (value, today, month, min, max, range ignored)
// Regression (0.18.1, third round): the React calendar passed locale and dates straight to Intl and monthGrid, so
// locale "nl_BE" or "de@calendar=hebrew" threw a RangeError and month "abc" drew a grid of NaN days.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Calendar, DatePicker } from "../src";

const BAD_LOCALES = ["", "xx_", "de@calendar=hebrew", "../../x", "x".repeat(300), "C"];
const BAD_DATES = ["", "abc", "2026-13-45", "2026-02-30", "2026-1-5"];

describe("Calendar: value \"\" and locale nl_BE", () => {
  it("nl_BE works as nl-BE and an empty value is no pick", () => {
    const { container } = render(<Calendar value="" month="2026-10" today="2026-10-14" locale="nl_BE" />);
    expect(container.querySelector(".oc-calendar-title")?.textContent).toBe("oktober 2026");
    expect(container.querySelector('[aria-selected="true"]')).toBeNull();
    expect(container.querySelector(".oc-calendar-day--today")?.getAttribute("data-date")).toBe("2026-10-14");
  });
  it("a bad locale falls back to English without a crash", () => {
    for (const locale of BAD_LOCALES) {
      const { container, unmount } = render(<Calendar month="2026-10" locale={locale} />);
      expect(container.querySelector(".oc-calendar-title")?.textContent, JSON.stringify(locale.slice(0, 20))).toBe("October 2026");
      unmount();
    }
  });
});

describe("Calendar: bad dates are ignored", () => {
  it("value, today, month, min, max and range that are no real date give a normal month and no NaN", () => {
    for (const bad of BAD_DATES) {
      const { container, unmount } = render(<Calendar value={bad} today={bad} month={bad} min={bad} max={bad} />);
      expect(container.innerHTML, bad).not.toMatch(/NaN|Invalid/);
      expect(container.querySelectorAll("button.oc-calendar-day")).toHaveLength(42);
      expect(container.querySelector('[aria-selected="true"]')).toBeNull();
      expect(container.querySelector("button.oc-calendar-day:disabled")).toBeNull();
      expect(container.querySelector(".oc-calendar-day--today")).not.toBeNull();
      unmount();
      const r = render(<Calendar mode="range" range={{ start: bad, end: "2026-10-20" }} month="2026-10" />);
      expect(r.container.querySelector('[aria-selected="true"]')).toBeNull();
      expect(r.container.querySelector(".oc-calendar-day--range-middle")).toBeNull();
      r.unmount();
    }
  });
});

describe("DatePicker: value \"\" and bad locales", () => {
  it("value \"\" shows the placeholder, nl_BE writes Dutch", () => {
    const empty = render(<DatePicker value="" locale="nl_BE" name="date" />);
    expect(empty.container.querySelector(".oc-date-picker-trigger")?.textContent).toContain("Pick a date");
    expect(empty.container.querySelector(".oc-date-picker-trigger")?.hasAttribute("data-empty")).toBe(true);
    expect((empty.container.querySelector('input[name="date"]') as HTMLInputElement).value).toBe("");
    empty.unmount();
    const nl = render(<DatePicker value="2026-10-16" locale="nl_BE" />);
    expect(nl.container.querySelector(".oc-date-picker-trigger")?.textContent).toContain("16 oktober 2026");
    nl.unmount();
  });
  it("a bad locale or bad value never throws", () => {
    for (const locale of BAD_LOCALES) {
      const { container, unmount } = render(<DatePicker value="2026-10-16" locale={locale} />);
      expect(container.querySelector(".oc-date-picker-trigger")?.textContent).toContain("October 16, 2026");
      unmount();
    }
    for (const bad of BAD_DATES) {
      const { container, unmount } = render(<DatePicker value={bad} />);
      expect(container.innerHTML).not.toMatch(/NaN|Invalid/);
      unmount();
    }
  });
});
