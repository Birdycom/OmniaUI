// File: packages/react/test/v0181-round7-plain-text.test.tsx
// Map: Price discount / note / alt and Stock note with NaN, Infinity, -Infinity, 1e20 and true -> nothing or a capped number
// Regression (0.18.1): the same input crashed the Blade stock and price; React showed "NaN", "Infinity" and "1e+20".
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Price } from "../src/components/Price";
import { Stock } from "../src/components/Stock";
import { plainText } from "../src/utils";

const BAD = [NaN, Infinity, -Infinity, 1e20, true];
const DIRTY = /NaN|Infinity|e\+\d|true/;

describe("plain text props that may be numbers", () => {
  it("plainText", () => {
    expect(plainText(NaN)).toBeNull();
    expect(plainText(1e20)).toBe("999999");
    expect(plainText(-20)).toBe("-20");
    expect(plainText("-20%")).toBe("-20%");
  });
  it.each(BAD)("Price and Stock with %s", (bad) => {
    const { container } = render(<><Price amount={10} discount={bad as never} note={bad as never} alt={bad as never} /><Stock level="low" note={bad as never}>In stock</Stock></>);
    expect(container.innerHTML).not.toMatch(DIRTY);
    if (bad !== 1e20) {
      expect(container.querySelector(".oc-badge")).toBeNull();
      expect(container.querySelector(".oc-stock__note")).toBeNull();
    } else {
      expect(container.querySelector(".oc-stock__note")?.textContent).toContain("999999");
    }
  });
});
