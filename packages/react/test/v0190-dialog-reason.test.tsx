// File: packages/react/test/v0190-dialog-reason.test.tsx
// Map: Modal (close button, Escape, backdrop, close from code) -> compound Dialog (trigger, DialogClose) -> one-argument handler
//      -> Command (onSelect, onQueryChange)
// 0.19.0: onOpenChange(open, details) gets a second argument { reason, source } (same words as the oc-* events).
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Command, Dialog, DialogClose, DialogContent, DialogTrigger, Modal, ModalClose } from "../src";

const openModal = () => {
  const onOpenChange = vi.fn();
  const { container } = render(
    <Modal defaultOpen onOpenChange={onOpenChange} title="Edit" footer={<ModalClose>Cancel</ModalClose>}>
      <p>Body</p>
    </Modal>,
  );
  return { onOpenChange, dialog: container.querySelector("dialog") as HTMLDialogElement };
};

describe("0.19.0 dialog open/close reason", () => {
  it("a close button reports close by the user", () => {
    const { onOpenChange } = openModal();
    fireEvent.click(screen.getByRole("button", { name: "Cancel", hidden: true }));
    expect(onOpenChange).toHaveBeenCalledWith(false, { reason: "close", source: "user" });
  });

  it("Escape reports escape by the user", () => {
    const { onOpenChange, dialog } = openModal();
    fireEvent.keyDown(dialog, { key: "Escape" });
    act(() => dialog.close());
    expect(onOpenChange).toHaveBeenCalledWith(false, { reason: "escape", source: "user" });
  });

  it("a backdrop click reports backdrop by the user", () => {
    const { onOpenChange, dialog } = openModal();
    fireEvent.pointerDown(dialog);
    fireEvent.click(dialog);
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false, { reason: "backdrop", source: "user" });
  });

  it("dialog.close() from code reports close by the api", () => {
    const { onOpenChange, dialog } = openModal();
    act(() => dialog.close());
    expect(onOpenChange).toHaveBeenCalledWith(false, { reason: "close", source: "api" });
  });

  it("compound Dialog: the trigger opens and DialogClose closes, both by the user", () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog onOpenChange={onOpenChange}>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogClose>Done</DialogClose>
        </DialogContent>
      </Dialog>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(onOpenChange).toHaveBeenLastCalledWith(true, { reason: "open", source: "user" });
    fireEvent.click(screen.getByRole("button", { name: "Done", hidden: true }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false, { reason: "close", source: "user" });
  });

  it("a handler with one argument keeps working", () => {
    const seen: boolean[] = [];
    const handler = (open: boolean) => seen.push(open);
    render(<Modal defaultOpen onOpenChange={handler} footer={<ModalClose>Cancel</ModalClose>} />);
    fireEvent.click(screen.getByRole("button", { name: "Cancel", hidden: true }));
    expect(seen).toEqual([false]);
  });
});

describe("0.19.0 Command reason", () => {
  it("onSelect and onQueryChange get { reason, source }", () => {
    const onSelect = vi.fn();
    const onQueryChange = vi.fn();
    render(<Command groups={[{ items: [{ id: "new", label: "New invoice" }] }]} onSelect={onSelect} onQueryChange={onQueryChange} />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "new" } });
    expect(onQueryChange).toHaveBeenLastCalledWith("new", { reason: "input", source: "user" });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith({ id: "new", label: "New invoice" }, { reason: "select", source: "user" });
    fireEvent.change(input, { target: { value: "" } });
    expect(onQueryChange).toHaveBeenLastCalledWith("", { reason: "clear", source: "user" });
  });
});
