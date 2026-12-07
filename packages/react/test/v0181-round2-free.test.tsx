// File: packages/react/test/v0181-round2-free.test.tsx
// Map: CookieConsent policyHref (safeHref: six javascript: spellings -> no paragraph, no script URL; a safe href links)
//      -> BlockRouteSteps without steps (no crash, empty list with "No steps yet.")
// Regression (0.18.1, second round): CookieConsent wrote policyHref straight into the link (a javascript: link ran on a
// click) and BlockRouteSteps crashed (steps.filter of undefined) without a steps prop.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlockRouteSteps, CookieConsent } from "../src";

const BAD = ["javascript:alert(1)", " JaVaScRiPt:alert(1)", "\tjavascript:x", "&#106;avascript:x", "&#106avascript:x", "java\nscript:x"];

describe("CookieConsent policyHref", () => {
  it("a script URL in any spelling gives no link and no paragraph", () => {
    for (const bad of BAD) {
      const { container, unmount } = render(<CookieConsent policyHref={bad} manual />);
      expect(container.innerHTML, JSON.stringify(bad)).not.toMatch(/java\s*script|avascript/i);
      expect(container.querySelector(".oc-cookie-consent__text")).toBeNull();
      unmount();
    }
  });
  it("a safe href links", () => {
    const { container } = render(<CookieConsent policyHref="/cookies" manual />);
    expect(container.querySelector('.oc-cookie-consent__text a[href="/cookies"]')).not.toBeNull();
  });
});

describe("BlockRouteSteps without steps", () => {
  it("renders an empty list with \"No steps yet.\" (also with null)", () => {
    for (const steps of [undefined, null]) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { container, unmount } = render(<BlockRouteSteps title="Route 1" {...({ steps } as any)} />);
      expect(container.querySelectorAll(".oc-block-route-steps-item")).toHaveLength(0);
      expect(container.querySelector(".oc-block-route-steps-empty")?.textContent).toBe("No steps yet.");
      unmount();
    }
  });
});

// 0.18.1 round 2: the free safeHref follows the same rule as Href::safe and the Pro helper
import { safeHref as freeSafeHref } from "../src/utils";
describe("safeHref (free React): same rule as Href::safe", () => {
  it("refuses entity spellings without a semicolon, a short hex and a value escaped once already", () => {
    for (const bad of ["javascript:x", " JaVaScRiPt:x", "\tjavascript:x", "&#106;avascript:x", "&#106avascript:x", "&#x6Aavascript:x", "&#0000106avascript:x", "&amp;#106;avascript:x", "java\nscript:x", "vbscript:x", "data:text/html,x"]) {
      expect(freeSafeHref(bad), bad).toBeUndefined();
    }
    for (const ok of ["/a", "https://example.test/", "#id", "mailto:info@company1.example", "tel:+3200000000", "?q=1"]) {
      expect(freeSafeHref(ok)).toBe(ok);
    }
  });
});
