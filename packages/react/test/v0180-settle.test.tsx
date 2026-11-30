// File: packages/react/test/v0180-settle.test.tsx
// Map: stand-ins (popover API, Web Animations) -> Combobox list waits for a Sheet that slides in, field works meanwhile
//      -> Combobox fallback above the field / inside the viewport -> Popover hidden while its anchor moves (data-oc-settling)
//      -> Popover fallback 4px from its anchor (the stylesheet margin no longer counts twice) -> ContextMenu measured
// 0.18.0 regressions: a list or popover opened during the slide-in of a Sheet stood next to its anchor in Firefox; the
// fallback popover stood 8px instead of 4px from its anchor; the fallback list did not flip above the field.

import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Combobox } from "../src/components/Combobox";
import { ContextMenu } from "../src/components/ContextMenu";
import { Popover, PopoverContent, PopoverTrigger } from "../src/components/Popover";
import { whenSettled } from "../src/settle";

type Anim = { effect: unknown; playState: string; pending: boolean; timeline: unknown; finished: Promise<unknown>; end: () => void };
let anims: Anim[] = [];
function slide(target: Element, props = ["translate"]): Anim {
  let resolve!: (v: unknown) => void;
  const finished = new Promise((r) => { resolve = r; });
  const keyframe = Object.fromEntries([["offset", 0], ...props.map((p) => [p, "0"])]);
  const a: Anim = {
    effect: { target, pseudoElement: null, getComputedTiming: () => ({ endTime: 300 }), getKeyframes: () => [keyframe] },
    playState: "running",
    pending: false,
    timeline: null,
    finished,
    end: () => { a.playState = "finished"; resolve(a); },
  };
  anims.push(a);
  return a;
}

const realMatches = Element.prototype.matches;
const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
const restore: (() => void)[] = [];
beforeEach(() => {
  anims = [];
  (document as unknown as { getAnimations: () => Anim[] }).getAnimations = () => anims.filter((a) => a.playState === "running");
  // like a browser: beforetoggle before, toggle after every open and close
  // (beforetoggle of an open can be turned down with preventDefault, as in a browser)
  const fire = (target: HTMLElement, type: string, newState: string) => target.dispatchEvent(Object.assign(new Event(type, { cancelable: type === "beforetoggle" && newState === "open" }), { newState }));
  proto.showPopover = function (this: HTMLElement) { if (this.dataset.testOpen === "1") return; if (!fire(this, "beforetoggle", "open")) return; this.dataset.testOpen = "1"; fire(this, "toggle", "open"); };
  proto.hidePopover = function (this: HTMLElement) { fire(this, "beforetoggle", "closed"); delete this.dataset.testOpen; fire(this, "toggle", "closed"); };
  Element.prototype.matches = function (this: Element, sel: string) {
    if (sel === ":popover-open") return (this as HTMLElement).dataset?.testOpen === "1";
    return realMatches.call(this, sel);
  };
});
afterEach(() => {
  delete (document as unknown as { getAnimations?: unknown }).getAnimations;
  delete proto.showPopover;
  delete proto.hidePopover;
  Element.prototype.matches = realMatches;
  restore.splice(0).forEach((f) => f());
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
const anchors = (on: boolean) => vi.stubGlobal("CSS", { supports: () => on, escape: (v: string) => v });
/** Every element of `cls` gets this size (jsdom has no layout). */
function size(cls: string, prop: "offsetWidth" | "offsetHeight", value: number) {
  const before = Object.getOwnPropertyDescriptor(HTMLElement.prototype, prop);
  Object.defineProperty(HTMLElement.prototype, prop, { configurable: true, get(this: HTMLElement) { return this.classList?.contains(cls) ? value : 0; } });
  restore.push(() => { if (before) Object.defineProperty(HTMLElement.prototype, prop, before); });
}
function rect(cls: string, r: { left: number; top: number; width: number; height: number }) {
  const full = { ...r, right: r.left + r.width, bottom: r.top + r.height, x: r.left, y: r.top, toJSON: () => ({}) };
  const real = HTMLElement.prototype.getBoundingClientRect;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    return this.classList.contains(cls) ? (full as DOMRect) : real.call(this);
  });
}
const options = [{ value: "1", label: "Customer 1" }, { value: "3", label: "Customer 3" }];

describe("whenSettled (0.18.0)", () => {
  it("runs at once without moving animations, waits for a parent that slides, and can be cancelled", async () => {
    document.body.innerHTML = '<div id="sheet"><input id="f"></div>';
    const field = document.getElementById("f")!;
    const done = vi.fn();
    slide(document.getElementById("sheet")!, ["opacity"]);
    whenSettled(field, done);
    expect(done).toHaveBeenCalledTimes(1);
    const a = slide(document.getElementById("sheet")!, ["translate"]);
    whenSettled(field, done);
    expect(done).toHaveBeenCalledTimes(1);
    a.end();
    await vi.waitFor(() => expect(done).toHaveBeenCalledTimes(2));
    const b = slide(document.getElementById("sheet")!, ["scale"]);
    whenSettled(field, done)();
    b.end();
    await new Promise((r) => setTimeout(r, 40));
    expect(done).toHaveBeenCalledTimes(2);
  });
});

describe("Combobox list while a Sheet slides in (0.18.0)", () => {
  it("is shown once the sheet has arrived; typing and Enter work meanwhile", async () => {
    anchors(true);
    const onChange = vi.fn();
    const { container } = render(<div className="sheet"><Combobox options={options} portal label="Customer" onChange={onChange} /></div>);
    const a = slide(container.querySelector(".sheet")!);
    const input = container.querySelector("input")!;
    fireEvent.focus(input);
    fireEvent.click(input);
    const list = container.querySelector<HTMLElement>(".oc-combobox-list--portal")!;
    expect(input.getAttribute("aria-expanded")).toBe("true");
    expect(list.dataset.testOpen).toBeUndefined();
    expect(list.dataset.open).toBe("false");
    fireEvent.change(input, { target: { value: "3" } });
    await act(async () => { a.end(); await new Promise((r) => setTimeout(r, 40)); });
    expect(list.dataset.testOpen).toBe("1");
    expect(list.dataset.open).toBe("");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("3");
  });

  it("fallback: the list is at least 12rem wide, like CSS anchor positioning", () => {
    anchors(false);
    rect("oc-combobox", { left: 20, top: 100, width: 120, height: 36 });
    const { container } = render(<Combobox options={options} portal label="Customer" />);
    const input = container.querySelector("input")!;
    fireEvent.focus(input);
    fireEvent.click(input);
    const list = container.querySelector<HTMLElement>(".oc-combobox-list--portal")!;
    expect(list.style.getPropertyValue("--oc-portal-width")).toBe("192px");
  });

  it("fallback: above the field when there is no room below, and inside the viewport", () => {
    anchors(false);
    rect("oc-combobox", { left: 900, top: 700, width: 200, height: 36 });
    size("oc-combobox-list", "offsetHeight", 160);
    const { container } = render(<Combobox options={options} portal label="Customer" />);
    const input = container.querySelector("input")!;
    fireEvent.focus(input);
    fireEvent.click(input);
    const list = container.querySelector<HTMLElement>(".oc-combobox-list--portal")!;
    expect(list.style.getPropertyValue("--oc-portal-top")).toBe(`${700 - 4 - 160}px`);
    expect(list.style.getPropertyValue("--oc-portal-left")).toBe(`${window.innerWidth - 200 - 8}px`);
    expect(list.style.getPropertyValue("--oc-portal-width")).toBe("200px");
  });
});

describe("Popover while its anchor moves, and the fallback offset (0.18.0)", () => {
  it("does not open (closed, data-oc-settling) until the sheet has arrived, then opens from its trigger", async () => {
    anchors(true);
    const onOpenChange = vi.fn();
    render(<div className="sheet"><Popover onOpenChange={onOpenChange}><PopoverTrigger>Details</PopoverTrigger><PopoverContent>Body</PopoverContent></Popover></div>);
    const a = slide(document.querySelector(".sheet")!);
    fireEvent.click(screen.getByRole("button", { name: "Details" }));
    const panel = document.querySelector<HTMLElement>(".oc-popover")!;
    expect(panel.dataset.testOpen).toBeUndefined();
    expect(panel.hasAttribute("data-oc-settling")).toBe(true);
    // another click while it waits: it keeps waiting, still closed
    fireEvent.click(screen.getByRole("button", { name: "Details" }));
    expect(panel.dataset.testOpen).toBeUndefined();
    await act(async () => { a.end(); await new Promise((r) => setTimeout(r, 40)); });
    expect(panel.hasAttribute("data-oc-settling")).toBe(false);
    expect(panel.dataset.testOpen).toBe("1");
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
  });

  it("a wait ends without opening when the sheet is gone", async () => {
    anchors(true);
    const { unmount } = render(<div className="sheet"><Popover><PopoverTrigger>Details</PopoverTrigger><PopoverContent>Body</PopoverContent></Popover></div>);
    const a = slide(document.querySelector(".sheet")!);
    fireEvent.click(screen.getByRole("button", { name: "Details" }));
    const panel = document.querySelector<HTMLElement>(".oc-popover")!;
    unmount();
    await act(async () => { a.end(); await new Promise((r) => setTimeout(r, 40)); });
    expect(panel.dataset.testOpen).toBeUndefined();
    expect(panel.hasAttribute("data-oc-settling")).toBe(false);
  });

  it("opens visible at once when nothing moves", () => {
    anchors(true);
    render(<Popover><PopoverTrigger>Details</PopoverTrigger><PopoverContent>Body</PopoverContent></Popover>);
    fireEvent.click(screen.getByRole("button", { name: "Details" }));
    expect(document.querySelector(".oc-popover")!.hasAttribute("data-oc-settling")).toBe(false);
  });

  it("fallback: 4px from the anchor on every side, also with sideOffset (the margin no longer counts twice)", () => {
    anchors(false);
    const style = document.createElement("style");
    // the stylesheet margin of the open side (jsdom does not resolve var(), so the values are written out)
    style.textContent = `.oc-popover[data-side="bottom"] { margin-top: 4px; }
      .oc-popover[data-side="right"] { margin-left: 4px; }
      .oc-popover.off-12[data-side="bottom"] { margin-top: 12px; }`;
    document.head.append(style);
    restore.push(() => style.remove());
    rect("oc-btn", { left: 100, top: 100, width: 80, height: 30 });
    size("oc-popover", "offsetWidth", 200);
    size("oc-popover", "offsetHeight", 120);
    for (const [side, offset, cls, top, left] of [["bottom", undefined, "", 130 + 4 - 4, 100], ["right", undefined, "", 100, 180 + 4 - 4], ["bottom", 12, "off-12", 130 + 12 - 12, 100]] as const) {
      const { unmount } = render(
        <Popover defaultOpen>
          <PopoverTrigger>Details</PopoverTrigger>
          <PopoverContent side={side} sideOffset={offset} className={cls}>Body</PopoverContent>
        </Popover>,
      );
      const panel = document.querySelector<HTMLElement>(".oc-popover")!;
      // the box itself lands at top + margin: 4px (or the sideOffset) from the anchor
      expect([side, panel.style.top, panel.style.left]).toEqual([side, `${top}px`, `${left}px`]);
      unmount();
    }
  });
});

describe("ContextMenu stays inside the screen (0.18.0)", () => {
  it("opens left of / above the pointer near the right and bottom edge, measured once open", () => {
    size("oc-context-menu", "offsetWidth", 220);
    size("oc-context-menu", "offsetHeight", 300);
    const { container } = render(<ContextMenu items={[{ label: "Reload" }]}>Right-click here</ContextMenu>);
    const area = container.querySelector(".oc-context-area")!;
    const menu = document.querySelector<HTMLElement>(".oc-context-menu")!;
    fireEvent.contextMenu(area, { clientX: window.innerWidth - 50, clientY: window.innerHeight - 40 });
    expect(menu.style.getPropertyValue("--oc-context-x")).toBe(`${window.innerWidth - 50 - 220}px`);
    expect(menu.style.getPropertyValue("--oc-context-y")).toBe(`${window.innerHeight - 40 - 300}px`);
    fireEvent.contextMenu(area, { clientX: 100, clientY: 80 });
    expect(menu.style.getPropertyValue("--oc-context-x")).toBe("100px");
    expect(menu.style.getPropertyValue("--oc-context-y")).toBe("80px");
  });
});
