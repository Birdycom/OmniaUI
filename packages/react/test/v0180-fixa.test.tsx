// File: packages/react/test/v0180-fixa.test.tsx
// Map: regression tests of the 0.18.0 fix round (part A): SortableList (ordered switch, duplicate values) -> TimeInput slots
//      (arrows keep the panel open) -> DecimalInput (integer paste, strict parse) -> PhoneInput (trunk 0, dial paste, caret)
//      -> SaveStatus / Command / SplitBar / Tabs / Progress / ChartLine / small fixes
import { act, fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { SortableList } from "../src/components/SortableList";
import { TimeInput } from "../src/components/TimeInput";
import { DecimalInput, parseDecimal } from "../src/components/DecimalInput";
import { PhoneInput } from "../src/components/PhoneInput";

const ids = (root: ParentNode) => [...root.querySelectorAll("li.oc-sortable-item")].map((li) => li.getAttribute("data-id"));

describe("A7/A8 SortableList", () => {
  it("A7 keeps working after `ordered` switches ul <-> ol", () => {
    function Demo() {
      const [items, setItems] = useState(["a", "b", "c"]);
      const [ordered, setOrdered] = useState(false);
      return (
        <>
          <button type="button" data-t="switch" onClick={() => setOrdered((o) => !o)}>switch</button>
          <SortableList ordered={ordered} arrows items={items} onReorder={setItems} />
        </>
      );
    }
    const { container } = render(<Demo />);
    act(() => { (container.querySelector('[data-t="switch"]') as HTMLButtonElement).click(); });
    expect(container.querySelector("ol.oc-sortable-list")).not.toBeNull();
    act(() => { (container.querySelector('[data-id="c"] [data-oc-move="up"]') as HTMLButtonElement).click(); });
    expect(ids(container)).toEqual(["a", "c", "b"]);
    act(() => { (container.querySelector('[data-t="switch"]') as HTMLButtonElement).click(); });
    act(() => { (container.querySelector('[data-id="a"] [data-oc-move="down"]') as HTMLButtonElement).click(); });
    expect(ids(container)).toEqual(["c", "a", "b"]);
  });

  it("A8 the same value twice: unique keys, no key warning, the moved row moves", () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const seen: string[][] = [];
    function Demo() {
      const [items, setItems] = useState(["x", "y", "x"]);
      return <SortableList items={items} onReorder={(next) => { seen.push(next); setItems(next); }} />;
    }
    const { container } = render(<Demo />);
    expect(container.querySelectorAll("li")).toHaveLength(3);
    expect(ids(container)).toEqual(["x", "y", "x~2"]);
    const grip = container.querySelector<HTMLButtonElement>('[data-id="x"] .oc-sortable-row-grip')!;
    grip.focus();
    act(() => { fireEvent.keyDown(grip, { key: " " }); });
    act(() => { fireEvent.keyDown(grip, { key: "ArrowDown" }); });
    act(() => { fireEvent.keyDown(grip, { key: "ArrowDown" }); });
    expect(seen.at(-1)).toEqual(["y", "x", "x"]);
    expect(container.querySelectorAll("li")).toHaveLength(3);
    // the grabbed row (key "x") went to the end
    expect(ids(container)).toEqual(["y", "x~2", "x"]);
    expect(err.mock.calls.some((c) => String(c[0]).includes("same key"))).toBe(false);
    err.mockRestore();
  });
});

describe("A3 TimeInput slots popover", () => {
  it("an arrow-key change fills the field but keeps the panel open; Enter picks and closes", () => {
    const onChange = vi.fn();
    const { container } = render(<TimeInput slotsPopover slots={["09:00", "09:30"]} onChange={onChange} />);
    const panel = container.querySelector<HTMLElement>("[popover]")!;
    const hide = vi.fn();
    Object.assign(panel, { hidePopover: hide, matches: (s: string) => s === ":popover-open" });
    const [a, b] = container.querySelectorAll<HTMLInputElement>('input[type="radio"]');
    act(() => { fireEvent.click(b); }); // keyboard arrow: change + click without pointerdown
    expect(onChange).toHaveBeenLastCalledWith("09:30");
    expect(hide).not.toHaveBeenCalled();
    act(() => { fireEvent.keyDown(a, { key: "Enter" }); });
    expect(onChange).toHaveBeenLastCalledWith("09:00");
    expect(hide).toHaveBeenCalledTimes(1);
    act(() => { fireEvent.pointerDown(b); fireEvent.click(b); });
    expect(hide).toHaveBeenCalledTimes(2);
  });
});

describe("A5/A14 DecimalInput", () => {
  it("integer: a pasted 12,50 is 12, not 1250", () => {
    const onValue = vi.fn();
    const { container } = render(<DecimalInput integer locale="nl-BE" onValueChange={onValue} />);
    const input = container.querySelector("input")!;
    fireEvent.change(input, { target: { value: "12,50" } });
    expect(onValue).toHaveBeenLastCalledWith(12);
    expect(input.value).toBe("12");
  });
  it("parseDecimal reads only plain numbers", () => {
    expect(parseDecimal("0x10")).toBeNull();
    expect(parseDecimal("1e3")).toBeNull();
    expect(parseDecimal("Infinity")).toBeNull();
    expect(parseDecimal("-1.234,5")).toBe(-1234.5);
    expect(parseDecimal(",5")).toBe(0.5);
  });
});

describe("A6 PhoneInput", () => {
  it("drops the trunk 0 and a pasted dial code; another listed country is picked", () => {
    const onChange = vi.fn();
    const onDial = vi.fn();
    const { container } = render(<PhoneInput onChange={onChange} onDialChange={onDial} />);
    const input = container.querySelector<HTMLInputElement>(".oc-phone-input-number")!;
    fireEvent.change(input, { target: { value: "0470 12 34 56" } });
    expect(onChange).toHaveBeenLastCalledWith("+32470123456");
    fireEvent.change(input, { target: { value: "+32 470 12 34 57" } });
    expect(onChange).toHaveBeenLastCalledWith("+32470123457");
    fireEvent.change(input, { target: { value: "+31 6 12 34 56 78" } });
    expect(onChange).toHaveBeenLastCalledWith("+31612345678");
    expect(onDial).toHaveBeenLastCalledWith("+31");
  });
  it("Backspace on a group space removes the digit in front and keeps the caret there", () => {
    function Demo() {
      const [v, setV] = useState("+32470123456");
      return <PhoneInput value={v} onChange={setV} />;
    }
    const { container } = render(<Demo />);
    const input = container.querySelector<HTMLInputElement>(".oc-phone-input-number")!;
    expect(input.value).toBe("470 12 34 56");
    input.focus();
    // "470 12| 34 56": Backspace removed the space after "12"
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, "470 1234 56");
    input.setSelectionRange(6, 6);
    act(() => { input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "deleteContentBackward" })); });
    expect(input.value).toBe("470 13 45 6");
    expect(input.selectionStart).toBe(5);
  });
});

import { SaveStatus } from "../src/components/StatusDot";
import { Command } from "../src/components/Command";
import { Progress, SplitBar, splitPercents } from "../src/components/Progress";
import { Tabs } from "../src/components/Tabs";
import { ChartLine, chartLinePath, chartLineScale } from "../src/components/ChartLine";
import { Combobox } from "../src/components/Combobox";
import { ModeBadge } from "../src/components/ModeBadge";
import { Popover, PopoverContent, PopoverTrigger } from "../src/components/Popover";

describe("A9 / A13 SaveStatus", () => {
  it("an unreadable savedAt shows no time instead of throwing; compact uses an Omnia tooltip", () => {
    expect(() => render(<SaveStatus state="saved" savedAt="later" />)).not.toThrow();
    const { container } = render(<SaveStatus state="saved" savedAt={Number.NaN} />);
    expect(container.querySelector(".oc-status__meta")).toBeNull();
    const c = render(<SaveStatus state="saved" compact />).container.querySelector("p")!;
    expect(c.className).toContain("oc-tooltip");
    expect(c.getAttribute("data-tooltip")).toBe("Saved");
    expect(c.hasAttribute("title")).toBe(false);
  });
});

describe("A10 Command", () => {
  it("two rows with the same label get their own key; only one is active", () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(<Command groups={[{ label: "A", items: [{ id: "open", label: "Open" }] }, { label: "B", items: [{ id: "open", label: "Open" }] }]} />);
    expect(container.querySelectorAll(".oc-command-item")).toHaveLength(2);
    expect(container.querySelectorAll('[aria-selected="true"]')).toHaveLength(1);
    expect(err.mock.calls.some((c) => String(c[0]).includes("same key"))).toBe(false);
    err.mockRestore();
  });
});

describe("A11 / A13 SplitBar", () => {
  it("parts above max are measured against their sum; a negative part counts as 0; tooltips, no title", () => {
    expect(splitPercents([{ value: 8 }, { value: 4 }], 10)).toEqual([66.67, 33.33]);
    expect(splitPercents([{ value: -3 }, { value: 6 }])).toEqual([0, 100]);
    const { container } = render(<SplitBar legend segments={[{ value: -3, label: "Late" }, { value: 6, label: "Done" }]} />);
    const seg = container.querySelector(".oc-progress-segment")!;
    expect(seg.getAttribute("data-tooltip")).toBe("Late: 0");
    expect(seg.hasAttribute("title")).toBe(false);
    expect(container.querySelector(".oc-progress--split")!.getAttribute("aria-label")).toBe("Late 0, Done 6");
    expect(container.querySelector(".oc-progress-legend li")!.textContent).toBe("Late 0");
  });
});

describe("A12 Tabs radio mode", () => {
  it("choosing a tab reveals it in a scrolling list", () => {
    const { container } = render(<Tabs tabs={[{ value: "a", label: "A", content: "1" }, { value: "b", label: "B", content: "2" }]} />);
    const list = container.querySelector(".oc-tab-list") as HTMLElement;
    Object.defineProperties(list, { scrollWidth: { value: 600 }, clientWidth: { value: 100 }, offsetLeft: { value: 0 } });
    const labels = container.querySelectorAll("label");
    Object.defineProperties(labels[1], { offsetLeft: { value: 400 }, offsetWidth: { value: 80 } });
    const scrollTo = vi.fn();
    (list as unknown as { scrollTo: typeof scrollTo }).scrollTo = scrollTo;
    fireEvent.click(labels[1].querySelector("input")!);
    expect(scrollTo).toHaveBeenCalled();
  });
});

describe("A19 / A20 / A48 ChartLine", () => {
  it("a shorter series or null leaves a gap: no undefined, no NaN, the line stops", () => {
    const { container } = render(<ChartLine labels={["Jan", "Feb", "Mar"]} series={[{ name: "A", values: [1, 2, 3] }, { name: "B", values: [2, null] }]} />);
    const cols = container.querySelectorAll(".oc-chart-line__col");
    expect(cols[2].getAttribute("aria-label")).toBe("Mar: A 3");
    expect(container.innerHTML).not.toMatch(/undefined|null|NaN/);
    const dots = cols[2].querySelectorAll(".oc-chart-line__dot");
    expect(dots[1].hasAttribute("hidden")).toBe(true);
    expect(chartLinePath([1, null, 3], 4, 0, 3)).toMatch(/^M0 75 M100 25$/);
  });
  it("y axis without floating point noise; negative values inside the plot", () => {
    const { container } = render(<ChartLine series={[{ name: "A", values: [0.1, 0.2, 0.3] }]} />);
    expect(container.querySelector(".oc-chart-line__y")!.textContent).not.toMatch(/0000000/);
    expect(chartLineScale([-3, 5], 4)).toEqual({ top: 5, bottom: -5 }); // 4 rows of 2.5
    const neg = render(<ChartLine series={[{ name: "A", values: [-3, 5] }]} />).container;
    const ys = [...neg.querySelectorAll<HTMLElement>(".oc-chart-line__dot")].map((d) => parseFloat(d.style.getPropertyValue("--y")));
    expect(ys.every((y) => y >= 0 && y <= 100)).toBe(true);
  });
});

describe("A26 Combobox", () => {
  it("1 and \"1\" are two rows with their own key and id", () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(<Combobox options={[{ value: 1, label: "One (number)" }, { value: "1", label: "One (text)" }]} />);
    fireEvent.focus(container.querySelector(".oc-combobox-input")!);
    const ids = [...container.querySelectorAll(".oc-combobox-option")].map((o) => o.id);
    expect(new Set(ids).size).toBe(2);
    expect(err.mock.calls.some((c) => String(c[0]).includes("same key"))).toBe(false);
    err.mockRestore();
  });
});

describe("A34 ModeBadge", () => {
  it("an unknown mode shows its own name, not Test", () => {
    expect(render(<ModeBadge mode={"demo" as "test"} />).container.textContent).toBe("demo");
    expect(render(<ModeBadge mode="test" />).container.textContent).toBe("Test");
  });
});

describe("A43 PopoverContent id", () => {
  it("an id of your own on the panel: the trigger points to it", () => {
    const { container } = render(<Popover><PopoverTrigger>Open</PopoverTrigger><PopoverContent id="team-info">Team 1</PopoverContent></Popover>);
    const btn = container.querySelector("button")!;
    expect(container.querySelector(".oc-popover")!.id).toBe("team-info");
    expect(btn.getAttribute("popovertarget")).toBe("team-info");
    expect(btn.getAttribute("aria-controls")).toBe("team-info");
  });
});
