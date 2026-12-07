// File: packages/react/test/v0181-round4-numbers.test.tsx
// Map: formatPrice / Price with the text "NaN" / "Infinity", numeric text "4.95", NaN, Infinity, -Infinity, 1e20
// Regression (0.18.1, fourth round): a text price "NaN" showed "NaN" and a numeric text "4.95" stayed unformatted, while
// Blade formats both as an amount (Money::isNumberLike). Other text ("On request") still shows as it is.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Price, formatPrice, isNumberLike } from "../src/components/Price";

describe("formatPrice with text and huge numbers", () => {
  it("the text NaN / Infinity formats as 0", () => {
    for (const bad of ["NaN", "nan", " Infinity ", "-Infinity", "INF", "-INF"]) {
      const text = formatPrice(bad);
      expect(text, bad).not.toMatch(/NaN|Infinity|INF|∞|-|−/i);
      expect(text, bad).toContain("0,00");
    }
  });
  it("numeric text formats like a number (as Blade)", () => {
    expect(formatPrice("4.95")).toBe(formatPrice(4.95));
    expect(formatPrice(" 4.95 ")).toContain("4,95");
    expect(formatPrice("1e20")).toBe(formatPrice(1e20));
    expect(formatPrice(1e20)).not.toMatch(/NaN|∞|e\+/i);
  });
  it("other text shows as it is", () => {
    expect(formatPrice("On request")).toBe("On request");
    expect(formatPrice("0x10")).toBe("0x10");
    expect(isNumberLike("On request")).toBe(false);
    expect(isNumberLike("NaN")).toBe(true);
    expect(isNumberLike("4.95")).toBe(true);
    expect(isNumberLike(null)).toBe(false);
  });
});

describe("Price with bad values", () => {
  it("never renders NaN or Infinity", () => {
    for (const bad of [NaN, Infinity, -Infinity, "NaN", "Infinity", "-Infinity"]) {
      const { container, unmount } = render(<Price amount={bad} old={bad} />);
      expect(container.textContent, String(bad)).not.toMatch(/NaN|Infinity|∞/);
      expect(container.querySelector(".oc-price__amount")?.textContent).toContain("0,00");
      unmount();
    }
    const { container } = render(<Price amount="4.95" />);
    expect(container.querySelector(".oc-price__amount")?.textContent).toContain("4,95");
  });
});
