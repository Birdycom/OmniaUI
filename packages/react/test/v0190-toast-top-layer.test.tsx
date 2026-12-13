// File: packages/react/test/v0190-toast-top-layer.test.tsx
// Map: ToastProvider -> container on popover="manual" -> showPopover when a toast arrives (above an open modal dialog)

import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ToastContainer, ToastProvider, useToast } from "../src";

// jsdom has no popover API: small stand-ins, removed again after each test.
const realShow = HTMLElement.prototype.showPopover;
const realHide = HTMLElement.prototype.hidePopover;
beforeEach(() => {
  (HTMLElement.prototype as unknown as Record<string, unknown>).showPopover = vi.fn();
  (HTMLElement.prototype as unknown as Record<string, unknown>).hidePopover = vi.fn();
});
afterEach(() => {
  const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
  if (realShow) proto.showPopover = realShow; else delete proto.showPopover;
  if (realHide) proto.hidePopover = realHide; else delete proto.hidePopover;
});

describe("Toast container in the top layer (0.19.0)", () => {
  it("shows the popover container when a toast arrives", () => {
    function Trigger() {
      const { toast } = useToast();
      return <button onClick={() => toast({ title: "Saved", variant: "success" })}>fire</button>;
    }
    const { container } = render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    const box = container.ownerDocument.querySelector<HTMLElement>(".oc-toast-container")!;
    expect(box).toHaveAttribute("popover", "manual");
    expect(box.textContent).toBe("");

    fireEvent.click(screen.getByText("fire"));
    expect(box.querySelector(".oc-toast--success")?.textContent).toContain("Saved");
    expect(HTMLElement.prototype.showPopover).toHaveBeenCalled();
  });

  it("moves the container into an open modal dialog (else it is inert) and back when the dialog closes", () => {
    const dialog = document.createElement("dialog");
    document.body.append(dialog);
    const realQsa = document.querySelectorAll.bind(document);
    let modalOpen = true;
    const qsa = vi.spyOn(document, "querySelectorAll").mockImplementation(((sel: string) =>
      sel === "dialog:modal" ? (modalOpen ? [dialog] : []) : realQsa(sel)) as typeof document.querySelectorAll);
    function Trigger() {
      const { toast } = useToast();
      return <button onClick={() => toast({ title: "Saved", variant: "success" })}>fire</button>;
    }
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByText("fire"));
    const box = dialog.querySelector<HTMLElement>(".oc-toast-container");
    expect(box).not.toBeNull();
    expect(box!.textContent).toContain("Saved");
    expect(HTMLElement.prototype.showPopover).toHaveBeenCalled();

    modalOpen = false;
    act(() => { dialog.dispatchEvent(new Event("close")); });
    expect(dialog.querySelector(".oc-toast-container")).toBeNull();
    expect(document.querySelector(".oc-toast-container")?.textContent).toContain("Saved");
    qsa.mockRestore();
    dialog.remove();
  });

  it("leaves a static container without a popover attribute", () => {
    const { container } = render(<ToastContainer static />);
    const box = container.querySelector<HTMLElement>(".oc-toast-container")!;
    expect(box).toHaveClass("oc-toast-container--static");
    expect(box).not.toHaveAttribute("popover");
  });

  // Rescan 0.19.0: the dialog on top is the one opened last, not the last one in the page; a dialog that opens while a
  // toast is showing takes the container along.
  describe("nested modal dialogs", () => {
    function setup() {
      const first = document.createElement("dialog");
      const second = document.createElement("dialog");
      document.body.append(first, second);
      const realQsa = document.querySelectorAll.bind(document);
      const qsa = vi.spyOn(document, "querySelectorAll").mockImplementation(((sel: string) =>
        realQsa(sel === "dialog:modal" ? "dialog[open]" : sel)) as typeof document.querySelectorAll);
      function Trigger() {
        const { toast } = useToast();
        return <button onClick={() => toast({ title: "Saved", variant: "success", duration: 0 })}>fire</button>;
      }
      render(<ToastProvider><Trigger /></ToastProvider>);
      const done = () => { qsa.mockRestore(); first.remove(); second.remove(); };
      return { first, second, done };
    }
    const flush = () => act(async () => { await Promise.resolve(); });

    it("moves into the dialog opened last, also when it comes earlier in the page", async () => {
      const { first, second, done } = setup();
      second.setAttribute("open", "");
      await flush();
      first.setAttribute("open", "");
      await flush();
      fireEvent.click(screen.getByText("fire"));
      await flush();
      expect(first.querySelector(".oc-toast-container")?.textContent).toContain("Saved");
      expect(second.querySelector(".oc-toast-container")).toBeNull();
      first.removeAttribute("open");
      await flush();
      expect(second.querySelector(".oc-toast-container")?.textContent).toContain("Saved");
      second.removeAttribute("open");
      await flush();
      expect(document.querySelector("dialog .oc-toast-container")).toBeNull();
      expect(document.querySelector(".oc-toast-container")?.textContent).toContain("Saved");
      done();
    });

    it("a dialog that opens after the toast takes the container along", async () => {
      const { first, done } = setup();
      fireEvent.click(screen.getByText("fire"));
      await flush();
      expect(document.querySelector("dialog .oc-toast-container")).toBeNull();
      first.setAttribute("open", "");
      await flush();
      expect(first.querySelector(".oc-toast-container")?.textContent).toContain("Saved");
      done();
    });
  });
});
