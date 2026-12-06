// File: packages/react/test/v0180-anchors.test.tsx
// Map: Rating max as a class (3 to 10) or data -> Combobox portal placed by CSS anchor positioning (no style) or measured
//      (fallback) -> Popover opened with showPopover({ source }) (trigger, PopoverAnchor), no anchor name in a style

import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { Rating } from "../src/components/Rating";
import { Combobox } from "../src/components/Combobox";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "../src/components/Popover";

// jsdom has no popover API: a stand-in that records the source of every open.
const realMatches = Element.prototype.matches;
let sources: (Element | undefined)[] = [];
beforeEach(() => {
  sources = [];
  const el = HTMLElement.prototype as unknown as Record<string, unknown>;
  // like a browser, a toggle event follows every open and close (synchronous here)
  const toggled = (target: HTMLElement, newState: string) => target.dispatchEvent(Object.assign(new Event("toggle"), { newState }));
  el.showPopover = function (this: HTMLElement, o?: { source?: Element }) { sources.push(o?.source); this.dataset.testOpen = "1"; toggled(this, "open"); };
  el.hidePopover = function (this: HTMLElement) { delete this.dataset.testOpen; toggled(this, "closed"); };
  Element.prototype.matches = function (this: Element, sel: string) {
    if (sel === ":popover-open") return (this as HTMLElement).dataset?.testOpen === "1";
    return realMatches.call(this, sel);
  };
});
afterEach(() => {
  const el = HTMLElement.prototype as unknown as Record<string, unknown>;
  delete el.showPopover;
  delete el.hidePopover;
  Element.prototype.matches = realMatches;
  vi.unstubAllGlobals();
});
/** A browser with the whole anchor positioning set (or, with false, one without any). */
const anchors = (on: boolean) => vi.stubGlobal("CSS", { supports: () => on, escape: (v: string) => v });

describe("Rating: the number of stars (0.18.0)", () => {
  it("3 to 10 is a class, 5 needs nothing, another number stays data", () => {
    const { container } = render(<><Rating value={2} max={3} /><Rating value={4} /><Rating value={7.5} max={10} /><Rating value={9} max={12} /><Rating value={2} max={2.5} /></>);
    const [three, five, ten, twelve, odd] = [...container.querySelectorAll<HTMLElement>(".oc-rating")];
    expect(three.className).toBe("oc-rating oc-rating--max-3");
    expect(three.style.getPropertyValue("--oc-rating-max")).toBe("");
    expect(three.style.getPropertyValue("--oc-rating")).toBe("2");
    expect(five.className).toBe("oc-rating");
    expect(five.style.getPropertyValue("--oc-rating-max")).toBe("");
    expect(ten.classList.contains("oc-rating--max-10")).toBe(true);
    expect(twelve.className).toBe("oc-rating");
    expect(twelve.style.getPropertyValue("--oc-rating-max")).toBe("12");
    expect(odd.style.getPropertyValue("--oc-rating-max")).toBe("2.5");
    expect(three.getAttribute("aria-label")).toBe("2 out of 3");
  });
});

describe("Combobox portal and CSS anchor positioning (0.18.0)", () => {
  const options = [{ value: "1", label: "Customer 1" }, { value: "2", label: "Customer 2" }];
  it("with anchor positioning the list gets no style at all", () => {
    anchors(true);
    const { container } = render(<Combobox options={options} portal label="Customer" />);
    const input = container.querySelector("input")!;
    fireEvent.focus(input);
    fireEvent.click(input);
    const list = container.querySelector<HTMLElement>(".oc-combobox-list--portal")!;
    expect(list.dataset.testOpen).toBe("1");
    expect(list.getAttribute("style")).toBeNull();
    fireEvent.scroll(window);
    expect(list.getAttribute("style")).toBeNull();
  });
  it("without it the place is measured (fallback)", () => {
    anchors(false);
    const { container } = render(<Combobox options={options} portal label="Customer" />);
    const input = container.querySelector("input")!;
    fireEvent.focus(input);
    fireEvent.click(input);
    const list = container.querySelector<HTMLElement>(".oc-combobox-list--portal")!;
    expect(list.style.getPropertyValue("--oc-portal-top")).toMatch(/px$/);
  });
});

describe("Popover opens from its trigger or PopoverAnchor (0.18.0)", () => {
  function Controlled({ withAnchor = false }: { withAnchor?: boolean }) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOpen((v) => !v)}>Outside</button>
        <Popover open={open} onOpenChange={setOpen}>
          {withAnchor && <PopoverAnchor>Row 1</PopoverAnchor>}
          <PopoverTrigger>Details</PopoverTrigger>
          <PopoverContent side="right" sideOffset={8} matchTriggerWidth>Body</PopoverContent>
        </Popover>
      </>
    );
  }

  it("a controlled open passes the trigger as source; CSS places it, no style but the offset", () => {
    anchors(true);
    render(<Controlled />);
    fireEvent.click(screen.getByText("Outside"));
    const trigger = screen.getByRole("button", { name: "Details" });
    const panel = document.querySelector<HTMLElement>(".oc-popover")!;
    expect(panel.dataset.testOpen).toBe("1");
    expect(sources).toEqual([trigger]);
    expect(panel.style.getPropertyValue("--oc-popover-offset")).toBe("8px");
    expect(panel.style.top).toBe("");
    expect(panel.style.width).toBe("");
    expect(panel.getAttribute("style")).not.toMatch(/anchor/);
  });

  it("with a PopoverAnchor the trigger opens from the anchor and closes again", () => {
    anchors(true);
    render(<Controlled withAnchor />);
    const trigger = screen.getByRole("button", { name: "Details" });
    const anchor = document.querySelector<HTMLElement>("[data-oc-popover-anchor]")!;
    expect(anchor.getAttribute("style")).toBeNull();
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    fireEvent(trigger, click);
    // the native popovertarget toggle is cancelled; the panel opens from the anchor
    expect(click.defaultPrevented).toBe(true);
    const panel = document.querySelector<HTMLElement>(".oc-popover")!;
    expect(panel.dataset.testOpen).toBe("1");
    expect(sources).toEqual([anchor]);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(trigger);
    expect(panel.dataset.testOpen).toBeUndefined();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("without a PopoverAnchor the click opens from the trigger (source), also after an open without one", () => {
    anchors(true);
    render(<Controlled />);
    const trigger = screen.getByRole("button", { name: "Details" });
    const panel = document.querySelector<HTMLElement>(".oc-popover")!;
    // code of your own opened it without a source once (Firefox kept such a panel unanchored on the next native click)
    panel.showPopover();
    panel.hidePopover();
    sources = [];
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    fireEvent(trigger, click);
    expect(click.defaultPrevented).toBe(true);
    expect(trigger.getAttribute("popovertarget")).toBe(panel.id);
    expect(panel.dataset.testOpen).toBe("1");
    expect(sources).toEqual([trigger]);
    fireEvent.click(trigger);
    expect(panel.dataset.testOpen).toBeUndefined();
  });

  it("a browser that ignores the source (or has no anchor positioning) gets the measured place", () => {
    anchors(false);
    (HTMLElement.prototype as unknown as Record<string, unknown>).showPopover = function (this: HTMLElement) { sources.push(undefined); this.dataset.testOpen = "1"; };
    render(<Controlled />);
    fireEvent.click(screen.getByText("Outside"));
    const panel = document.querySelector<HTMLElement>(".oc-popover")!;
    expect(panel.style.top).toMatch(/px$/);
    expect(panel.style.left).toMatch(/px$/);
    expect(panel.style.width).toMatch(/px$/);
  });

  it("an asChild trigger without a ref of its own is still found as the source", () => {
    anchors(true);
    render(
      <Popover defaultOpen>
        <PopoverTrigger asChild><button type="button" className="oc-btn">Own</button></PopoverTrigger>
        <PopoverContent>Body</PopoverContent>
      </Popover>,
    );
    expect(sources).toEqual([screen.getByRole("button", { name: "Own" })]);
  });
});
