// File: packages/react/test/v0181-round3-price.test.tsx
// Map: formatPrice / Price with NaN, Infinity, -0.004, a bad locale or currency -> no "NaN", no "∞", no minus, no crash
// Regression (0.18.1, third round): Price showed "€ NaN" for NaN, "€ ∞" for Infinity and "-€ 0,00" for -0.004, and threw a
// RangeError for a locale or currency Intl does not accept ("nl_BE", "xx_", "nope").
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Price, formatPrice } from "../src";

describe("formatPrice", () => {
  it("NaN and Infinity format as 0, -0.004 without a minus sign", () => {
    for (const bad of [NaN, Infinity, -Infinity, -0.004, -0]) {
      const text = formatPrice(bad);
      expect(text, String(bad)).not.toMatch(/NaN|∞|-|−/);
      expect(text).toContain("0,00");
    }
  });
  it("a bad locale or currency falls back to en / EUR; nl_BE works as nl-BE", () => {
    expect(formatPrice(12.5, "EUR", "nl_BE")).toBe(formatPrice(12.5, "EUR", "nl-BE"));
    for (const locale of ["xx_", "de@calendar=hebrew", "../../x", "x".repeat(300), "C", ""]) expect(formatPrice(12.5, "EUR", locale)).toBe("€12.50");
    for (const currency of ["nope", "", "E"]) expect(formatPrice(12.5, currency, "nl-BE")).toContain("12,50");
    expect(formatPrice("On request")).toBe("On request");
  });
});

describe("Price", () => {
  it("renders NaN, Infinity and -0.004 without NaN, ∞ or a minus sign", () => {
    for (const bad of [NaN, Infinity, -0.004]) {
      const { container, unmount } = render(<Price amount={bad} old={bad} />);
      expect(container.textContent).not.toMatch(/NaN|∞|-|−/);
      unmount();
    }
    const { container } = render(<Price amount={12} locale="xx_" currency="nope" />);
    expect(container.querySelector(".oc-price__amount")?.textContent).toBe("€12.00");
  });
});
