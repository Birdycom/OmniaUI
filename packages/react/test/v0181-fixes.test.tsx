// File: packages/react/test/v0181-fixes.test.tsx
// Map: Command (input is the combobox, row ids, aria-activedescendant follows the arrows, the list scrolls the active row in
//      view) -> useDialog (a controlled parent that keeps open=true opens the dialog again after Escape / backdrop)
// Regression (0.18.1): Command had no ids on its rows and no aria-activedescendant (a screen reader never heard the active
// row) and arrow keys moved the active row out of the visible part of the list; a Modal with open={true} and an
// onOpenChange that kept it open stayed closed after Escape.
import { act, fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Command, CommandGroup, CommandItem, Modal } from "../src";

const GROUPS = [
  { label: "Invoices", items: [{ id: "new", label: "New invoice" }, { id: "list", label: "All invoices" }] },
  { label: "Customers", items: [{ id: "c1", label: "Customer 1" }, { id: "c2", label: "Customer 2", disabled: true }, { id: "c3", label: "Customer 3" }] },
];

describe("Command: ARIA 1.2 combobox", () => {
  it("the input is the combobox; it controls the list and points at the active row", () => {
    const { container } = render(<Command groups={GROUPS} />);
    const root = container.querySelector(".oc-command")!;
    const input = container.querySelector<HTMLInputElement>(".oc-command-input")!;
    const list = container.querySelector(".oc-command-list")!;
    expect(root).not.toHaveAttribute("role");
    expect(input).toHaveAttribute("role", "combobox");
    expect(input).toHaveAttribute("aria-expanded", "true");
    expect(input).toHaveAttribute("aria-autocomplete", "list");
    expect(input.getAttribute("aria-controls")).toBe(list.id);
    const rows = [...container.querySelectorAll(".oc-command-item")];
    expect(new Set(rows.map((r) => r.id)).size).toBe(5);
    rows.forEach((r) => expect(r.id).toMatch(/\S/));
    expect(input.getAttribute("aria-activedescendant")).toBe(rows[0].id);
    expect(rows[0]).toHaveAttribute("aria-selected", "true");
  });

  it("the arrow keys move aria-activedescendant (skipping disabled rows) and the list scrolls the row into view", () => {
    const { container } = render(<Command groups={GROUPS} />);
    const input = container.querySelector<HTMLInputElement>(".oc-command-input")!;
    const list = container.querySelector<HTMLUListElement>(".oc-command-list")!;
    const rows = [...container.querySelectorAll<HTMLElement>(".oc-command-item")];
    // a list of 100px showing rows of 40px: rows 3 and later are below the visible part
    list.getBoundingClientRect = () => ({ top: 0, bottom: 100, left: 0, right: 200, width: 200, height: 100, x: 0, y: 0, toJSON() {} }) as DOMRect;
    rows.forEach((r, i) => {
      r.getBoundingClientRect = () => {
        const top = i * 40 - list.scrollTop;
        return { top, bottom: top + 40, left: 0, right: 200, width: 200, height: 40, x: 0, y: top, toJSON() {} } as DOMRect;
      };
    });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(input.getAttribute("aria-activedescendant")).toBe(rows[2].id);
    expect(list.scrollTop).toBe(20); // row 3 (80-120) fully visible: 120 - 100
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(input.getAttribute("aria-activedescendant")).toBe(rows[4].id); // row 4 is disabled
    expect(list.scrollTop).toBe(100); // 200 - 100
    fireEvent.keyDown(input, { key: "ArrowDown" }); // wraps to the first row
    expect(input.getAttribute("aria-activedescendant")).toBe(rows[0].id);
    expect(list.scrollTop).toBe(0);
  });

  it("JSX rows get ids too; no active row when nothing matches", () => {
    const { container } = render(
      <Command>
        <CommandGroup label="Invoices"><CommandItem value="new">New invoice</CommandItem></CommandGroup>
      </Command>,
    );
    const input = container.querySelector<HTMLInputElement>(".oc-command-input")!;
    const row = container.querySelector(".oc-command-item")!;
    expect(row.id).toMatch(/\S/);
    expect(input.getAttribute("aria-activedescendant")).toBe(row.id);
    fireEvent.change(input, { target: { value: "zzz" } });
    expect(input).not.toHaveAttribute("aria-activedescendant");
  });
});

describe("Command: accessible name and stable row ids (bugscan 0.18.1)", () => {
  it("label (and an aria-label on <Command>) names the input; the root div gets no aria-label; default Search commands", () => {
    const plain = render(<Command groups={GROUPS} />).container;
    expect(plain.querySelector(".oc-command-input")).toHaveAttribute("aria-label", "Search commands");
    const own = render(<Command groups={GROUPS} label="Find an invoice" />).container;
    expect(own.querySelector(".oc-command-input")).toHaveAttribute("aria-label", "Find an invoice");
    const aria = render(<Command groups={GROUPS} aria-label="Quick actions" />).container;
    expect(aria.querySelector(".oc-command")).not.toHaveAttribute("aria-label");
    expect(aria.querySelector(".oc-command-input")).toHaveAttribute("aria-label", "Quick actions");
    const by = render(<><h2 id="cmd-title">Actions</h2><Command groups={GROUPS} aria-labelledby="cmd-title" /></>).container;
    expect(by.querySelector(".oc-command")).not.toHaveAttribute("aria-labelledby");
    expect(by.querySelector(".oc-command-input")).toHaveAttribute("aria-labelledby", "cmd-title");
    expect(by.querySelector(".oc-command-input")).not.toHaveAttribute("aria-label");
  });

  it("an empty label falls back to Search commands (round 2)", () => {
    const empty = render(<Command groups={GROUPS} label="" />).container;
    expect(empty.querySelector(".oc-command-input")).toHaveAttribute("aria-label", "Search commands");
  });

  it("typing scrolls the active row into view even when the same row stays active (round 2)", () => {
    const { container } = render(<Command groups={GROUPS} />);
    const input = container.querySelector<HTMLInputElement>(".oc-command-input")!;
    const list = container.querySelector<HTMLUListElement>(".oc-command-list")!;
    list.getBoundingClientRect = () => ({ top: 0, bottom: 100, left: 0, right: 200, width: 200, height: 100, x: 0, y: 0, toJSON() {} }) as DOMRect;
    // every row sits at its place among the visible rows (40px each)
    const proto = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (!this.classList.contains("oc-command-item")) return proto.call(this);
      const shown = [...list.querySelectorAll<HTMLElement>(".oc-command-item:not([hidden])")];
      const top = shown.indexOf(this) * 40 - list.scrollTop;
      return { top, bottom: top + 40, left: 0, right: 200, width: 200, height: 40, x: 0, y: top, toJSON() {} } as DOMRect;
    };
    try {
      fireEvent.keyDown(input, { key: "ArrowDown" });
      fireEvent.keyDown(input, { key: "ArrowDown" });
      fireEvent.keyDown(input, { key: "ArrowDown" }); // Customer 3 (row 5 of 5, Customer 2 is disabled)
      expect(list.scrollTop).toBe(100);
      const active = input.getAttribute("aria-activedescendant");
      fireEvent.change(input, { target: { value: "customer 3" } }); // the only match: the same row stays active
      expect(input.getAttribute("aria-activedescendant")).toBe(active);
      expect(list.scrollTop).toBe(0); // it moved to the top of the list; the list follows it
    } finally {
      HTMLElement.prototype.getBoundingClientRect = proto;
    }
  });

  it("a row keeps its id when the list is filtered or rows are added before it", () => {
    const { container, rerender } = render(<Command groups={GROUPS} />);
    const idOf = (text: string) => [...container.querySelectorAll(".oc-command-item")].find((r) => r.textContent === text)!.id;
    const before = idOf("Customer 3");
    fireEvent.change(container.querySelector(".oc-command-input")!, { target: { value: "customer 3" } });
    expect(idOf("Customer 3")).toBe(before);
    rerender(<Command groups={[{ items: [{ id: "first", label: "First" }] }, ...GROUPS]} />);
    expect(idOf("Customer 3")).toBe(before);
  });
});

describe("useDialog: controlled open", () => {
  it("a parent that keeps open={true} opens the dialog again after a native close (Escape, backdrop)", () => {
    const onOpenChange = vi.fn();
    const { container } = render(<Modal open onOpenChange={onOpenChange}><p>Body</p></Modal>);
    const dialog = container.querySelector("dialog")!;
    expect(dialog.open).toBe(true);
    act(() => dialog.close()); // what Escape or a backdrop click does natively
    expect(onOpenChange).toHaveBeenCalledWith(false, { reason: "close", source: "api" });
    expect(dialog.open).toBe(true);
  });

  it("a parent that follows onOpenChange closes it, and can open it again", () => {
    function Parent() {
      const [open, setOpen] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>Open</button>
          <Modal open={open} onOpenChange={setOpen}><p>Body</p></Modal>
        </>
      );
    }
    const { container, getByText } = render(<Parent />);
    const dialog = container.querySelector("dialog")!;
    act(() => dialog.close());
    expect(dialog.open).toBe(false);
    fireEvent.click(getByText("Open"));
    expect(dialog.open).toBe(true);
  });

  it("uncontrolled: a native close stays closed", () => {
    const { container } = render(<Modal defaultOpen><p>Body</p></Modal>);
    const dialog = container.querySelector("dialog")!;
    expect(dialog.open).toBe(true);
    act(() => dialog.close());
    expect(dialog.open).toBe(false);
  });
});

describe("Command: a value with a tilde never meets a repeat (round 3)", () => {
  it("values x, x and x~2 get three different row ids and React keys", () => {
    const warn = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(<Command groups={[{ items: [{ id: "x", label: "One" }, { id: "x", label: "Two" }, { id: "x~2", label: "Three" }] }]} />);
    const ids = [...container.querySelectorAll(".oc-command-item")].map((r) => r.id.replace(/^.*-option-/, ""));
    expect(ids).toEqual(["x", "x--2", "x_7e_2"]);
    expect(warn.mock.calls.flat().join(" ")).not.toMatch(/same key/i);
    warn.mockRestore();
  });
});
