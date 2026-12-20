// File: packages/react/test/v0192-combobox.test.tsx
// Map: Combobox onSearchOpen / onSearchClose -> onCommitTypedText (typed text taken over on leaving the field)
//      -> a choice keeps the focus in the field
import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Combobox } from "../src/components/Combobox";
import { Command } from "../src/components/Command";

const options = [{ value: "a", label: "Option 1" }, { value: "b", label: "Option 2" }];

describe("Combobox 0.19.2", () => {
  it("keeps the command results list out of the tab order too", () => {
    const { container } = render(<Command groups={[{ label: "A", items: [{ id: "open", label: "Open" }] }]} />);
    expect(container.querySelector("[role=listbox]")!.getAttribute("tabindex")).toBe("-1");
  });

  it("keeps the list out of the tab order (a scrollable list is a Tab stop, also when closed)", () => {
    const { container } = render(<Combobox options={options} />);
    expect(container.querySelector("[role=listbox]")!.getAttribute("tabindex")).toBe("-1");
  });

  it("reports the list opening and closing, not on the first render", () => {
    const onSearchOpen = vi.fn();
    const onSearchClose = vi.fn();
    const { container } = render(<Combobox options={options} onSearchOpen={onSearchOpen} onSearchClose={onSearchClose} />);
    expect(onSearchOpen).not.toHaveBeenCalled();
    expect(onSearchClose).not.toHaveBeenCalled();
    const input = container.querySelector("input")!;
    fireEvent.click(input);
    expect(onSearchOpen).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(input, { key: "Escape" });
    expect(onSearchClose).toHaveBeenCalledTimes(1);
  });

  it("hands over typed text on leaving the field", () => {
    const onCommitTypedText = vi.fn();
    const { container } = render(<Combobox options={options} onCommitTypedText={onCommitTypedText} />);
    const input = container.querySelector("input")!;
    fireEvent.change(input, { target: { value: "  Something else " } });
    fireEvent.blur(input);
    expect(onCommitTypedText).toHaveBeenCalledWith("Something else");
  });

  it("does not hand over anything when nothing was typed, or after a choice", () => {
    const onCommitTypedText = vi.fn();
    const { container } = render(<Combobox options={options} onCommitTypedText={onCommitTypedText} />);
    const input = container.querySelector("input")!;
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(onCommitTypedText).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "Option 2" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.blur(input);
    expect(onCommitTypedText).not.toHaveBeenCalled();
  });

  it("puts the focus back in the field after a choice that moved it to the page", () => {
    const { container } = render(<Combobox options={options} />);
    const input = container.querySelector("input")!;
    input.focus();
    fireEvent.change(input, { target: { value: "Option" } });
    const row = container.querySelector<HTMLElement>(".oc-combobox-option")!;
    row.tabIndex = -1;
    act(() => row.focus());
    expect(document.activeElement).toBe(row);
    fireEvent.click(row);
    expect(document.activeElement).toBe(input);
  });
});
