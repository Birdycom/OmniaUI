// File: packages/react/test/v0181-round5-rating.test.tsx
// Map: Rating with NaN, Infinity, -Infinity, 1e20 and a bad max -> --oc-rating and the label stay finite numbers
// Regression (0.18.1, fifth round): <Rating value={NaN} /> wrote --oc-rating: NaN and "NaN out of 5"; a max of Infinity
// gave "Infinity" stars. Same rule as the Blade rating (Money::rating) and OcRating in Vue: 0 stars, max 5.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Rating } from "../src/components/Rating";

const star = (props: { value: number; max?: number }) => {
  const el = render(<Rating {...props} />).container.querySelector(".oc-rating") as HTMLElement;
  return { score: el.style.getPropertyValue("--oc-rating"), label: el.getAttribute("aria-label") ?? "" };
};

describe("Rating with bad numbers", () => {
  it("NaN, Infinity and -Infinity are 0 stars", () => {
    for (const bad of [NaN, Infinity, -Infinity, "4" as unknown as number]) {
      const r = star({ value: bad });
      expect(r.score, String(bad)).toBe("0");
      expect(r.label, String(bad)).toBe("0 out of 5");
    }
  });
  it("1e20 is the maximum, a normal score stays", () => {
    expect(star({ value: 1e20 }).score).toBe("5");
    expect(star({ value: 4.5 }).label).toBe("4.5 out of 5");
  });
  it("a max that is no finite number of 1 or more is 5", () => {
    for (const max of [NaN, Infinity, -Infinity, 0, -3]) {
      const r = star({ value: 3, max });
      expect(r.label, String(max)).toBe("3 out of 5");
      expect(r.label).not.toMatch(/NaN|Infinity/);
    }
  });
});
