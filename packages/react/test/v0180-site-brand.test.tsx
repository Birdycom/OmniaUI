// File: packages/react/test/v0180-site-brand.test.tsx
// Regression (0.18.0 bug scan): BlockSiteHeader and BlockSiteFooter rendered an empty logo link (<a href="/"></a>, no
// accessible name) without brand. The link only renders with brand (or brandMark).
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlockSiteFooter, BlockSiteHeader } from "../src";

describe("site header and footer without brand", () => {
  it("no empty logo link", () => {
    expect(render(<BlockSiteHeader links={[]} />).container.querySelector(".oc-site-header__brand")).toBeNull();
    expect(render(<BlockSiteFooter about="About us" />).container.querySelector(".oc-site-header__brand")).toBeNull();
    expect(render(<BlockSiteFooter variant="center" about="About us" />).container.querySelector(".oc-site-header__brand")).toBeNull();
    expect(render(<BlockSiteHeader links={[]} />).container.querySelector('a[href="/"]')).toBeNull();
  });

  it("the link is there with a brand", () => {
    expect(render(<BlockSiteHeader links={[]} brand="Company 1" />).container.querySelector(".oc-site-header__brand")?.textContent).toBe("Company 1");
    expect(render(<BlockSiteFooter brand="Company 1" />).container.querySelector(".oc-site-header__brand")?.getAttribute("href")).toBe("/");
  });
});
