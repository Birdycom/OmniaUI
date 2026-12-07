// File: packages/react/test/v0181-demo-cleanup.test.tsx
// Regression (0.18.1, demo clean-up): AttachmentList, CookieConsent, DocViewer, Prose, BlockHeroOrbit and BlockHeroCode show no
// demo content without props; BlockRouteSteps and BlockTypePicker show a neutral line without data and the search line only
// when data exists and the search hides it all.
import { fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AttachmentList, BlockHeroCode, BlockHeroOrbit, BlockRouteSteps, BlockTypePicker, CookieConsent, DocViewer, Prose } from "../src";

const DEMO_WORDS = /Project 1|Customer \d|Company \d|Brochure|Site visit|kitchen|Quote kitchen|Anonymous visit|Embedded videos/i;

describe("components without demo content", () => {
  afterEach(() => localStorage.clear());

  it("AttachmentList renders nothing without items; items and children fill it", () => {
    expect(render(<AttachmentList />).container.innerHTML).toBe("");
    expect(render(<AttachmentList as="div" stack />).container.innerHTML).toBe("");
    const own = render(<AttachmentList items={[{ name: "Plan 1.pdf", size: "1 MB", href: "/plan-1.pdf" }]} />).container;
    expect(own.querySelectorAll("ul.oc-attachment-list > li a.oc-attachment")).toHaveLength(1);
    expect(own.textContent).toContain("Plan 1.pdf");
    const kids = render(<AttachmentList as="div"><span className="mine">x</span></AttachmentList>).container;
    expect(kids.querySelector("div.oc-attachment-list .mine")).not.toBeNull();
  });

  it("CookieConsent: no demo categories, text or policy link; no Customize panel or Save choice without categories", () => {
    const bare = render(<CookieConsent manual />).container;
    expect(bare.textContent).not.toMatch(DEMO_WORDS);
    expect(bare.querySelector(".oc-cookie-consent__text")).toBeNull();
    expect(bare.querySelector("details")).toBeNull();
    expect(bare.querySelector('[data-oc-consent="selected"]')).toBeNull();
    expect(bare.querySelector('a[href^="#"]')).toBeNull();
    // bugscan 0.18.1: without categories "Accept all" and "Only necessary" stored the same choice; now one "OK" button
    // (only the necessary cookies) and no second button
    const buttons = bare.querySelectorAll(".oc-cookie-consent__actions button");
    expect(buttons).toHaveLength(1);
    expect(buttons[0].getAttribute("data-oc-consent")).toBe("necessary");
    expect(buttons[0].textContent).toBe("OK");
    expect(bare.querySelector('[data-oc-consent="all"]')).toBeNull();
    expect(render(<CookieConsent manual okLabel="Got it" />).container.querySelector('[data-oc-consent="necessary"]')?.textContent).toBe("Got it");
    expect(bare.querySelector(".oc-cookie-consent__title")?.textContent).toContain("We use cookies");
  });

  it("CookieConsent: policyHref gives a link paragraph, text replaces it, categories fill the panel", () => {
    const link = render(<CookieConsent manual policyHref="/cookies" />).container;
    expect(link.querySelector(".oc-cookie-consent__text a")?.getAttribute("href")).toBe("/cookies");
    expect(link.querySelector(".oc-cookie-consent__text a")?.textContent).toBe("Read the cookie policy");
    const own = render(<CookieConsent manual policyHref="/cookies" policyLabel="Cookies" text="Own text." categories={[{ name: "necessary", label: "Necessary", required: true }, { name: "stats", label: "Stats" }]} />).container;
    expect(own.querySelector(".oc-cookie-consent__text")?.textContent).toBe("Own text.");
    expect(own.querySelectorAll(".oc-cookie-consent__category")).toHaveLength(2);
    expect(own.querySelector('[data-oc-consent="selected"]')).not.toBeNull();
    fireEvent.click(own.querySelector('[data-oc-consent="all"]')!);
    expect(JSON.parse(localStorage.getItem("oc-consent")!)).toMatchObject({ necessary: true, stats: true });
  });

  it("DocViewer renders nothing without items (no grid, no dialogs)", () => {
    const bare = render(<DocViewer />).container;
    expect(bare.innerHTML).toBe("");
    const own = render(<DocViewer idPrefix="d" items={[{ label: "Plan 1", src: "/plan.pdf" }]} />).container;
    expect(own.querySelectorAll(".oc-doc-viewer")).toHaveLength(1);
    expect(own.querySelector("dialog#d-1")).not.toBeNull();
  });

  it("Prose keeps an empty wrapper without children and takes dangerouslySetInnerHTML", () => {
    const bare = render(<Prose />).container;
    expect(bare.innerHTML).toBe('<article class="oc-prose"></article>');
    const html = render(<Prose as="div" dangerouslySetInnerHTML={{ __html: "<p>From the CMS</p>" }} />).container;
    expect(html.innerHTML).toBe('<div class="oc-prose"><p>From the CMS</p></div>');
  });

  it("BlockHeroOrbit: no demo marks (the ring stays, empty); marks fill it", () => {
    const bare = render(<BlockHeroOrbit title="Hero" />).container;
    expect(bare.querySelector(".oc-block-orbit-ring")).not.toBeNull();
    expect(bare.querySelectorAll(".oc-block-orbit-mark")).toHaveLength(0);
    const own = render(<BlockHeroOrbit title="Hero" marks={[{ glyph: "A", accent: "green" }]} />).container;
    expect(own.querySelectorAll(".oc-block-orbit-mark")).toHaveLength(1);
  });

  it("BlockHeroCode: no demo tiles; tiles fill it", () => {
    const bare = render(<BlockHeroCode title="Hero" code="" />).container;
    expect(bare.querySelectorAll(".oc-icon-tile")).toHaveLength(0);
    const own = render(<BlockHeroCode title="Hero" code="" tiles={[{ glyph: "A", accent: "green", className: "oc-block-hero-tile--1" }]} />).container;
    expect(own.querySelector(".oc-icon-tile.oc-block-hero-tile--1")?.textContent).toBe("A");
  });
});

describe("route-steps and type-picker: empty line", () => {
  const steps = [{ id: "s1", name: "Step 1" }, { id: "s2", name: "Step 2" }];
  const options = [{ value: "text", label: "Text" }, { value: "image", label: "Image" }];

  it("BlockRouteSteps: neutral line without steps, search line only when steps exist and nothing matches", () => {
    const bare = render(<BlockRouteSteps title="Steps" steps={[]} />).container;
    expect(bare.querySelector(".oc-block-route-steps-empty")?.textContent).toBe("No steps yet.");
    expect(bare.textContent).not.toContain("matches your search");
    const own = render(<BlockRouteSteps title="Steps" steps={[]} labels={{ none: "Add a first step." }} />).container;
    expect(own.querySelector(".oc-block-route-steps-empty")?.textContent).toBe("Add a first step.");

    const full = render(<BlockRouteSteps title="Steps" steps={steps} />).container;
    expect(full.querySelector(".oc-block-route-steps-empty")).toBeNull();
    fireEvent.change(full.querySelector(".oc-block-route-steps-search")!, { target: { value: "zzz" } });
    expect(full.querySelector(".oc-block-route-steps-empty")?.textContent).toBe("No step matches your search.");
  });

  it("BlockTypePicker: neutral line without options (pick and action), search line only on a search without matches", () => {
    for (const mode of ["pick", "action"] as const) {
      const bare = render(<BlockTypePicker options={[]} mode={mode} />).container;
      expect(bare.querySelector(".oc-block-type-picker-empty")?.textContent).toBe("No block types yet.");
      const own = render(<BlockTypePicker options={[]} mode={mode} noItemsText="Nothing to add." />).container;
      expect(own.querySelector(".oc-block-type-picker-empty")?.textContent).toBe("Nothing to add.");

      const full = render(<BlockTypePicker options={options} mode={mode} emptyText="No match." />).container;
      expect(full.querySelector(".oc-block-type-picker-empty")).toBeNull();
      fireEvent.change(full.querySelector(".oc-block-type-picker-search")!, { target: { value: "zzz" } });
      expect(full.querySelector(".oc-block-type-picker-empty")?.textContent).toBe("No match.");
    }
  });
});
