// File: packages/react/test/v0190-toast-top-layer.test.tsx
// Map: ToastProvider -> container on popover="manual" -> showPopover when a toast arrives (above an open modal dialog)

import { fireEvent, render, screen } from "@testing-library/react";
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

  it("leaves a static container without a popover attribute", () => {
    const { container } = render(<ToastContainer static />);
    const box = container.querySelector<HTMLElement>(".oc-toast-container")!;
    expect(box).toHaveClass("oc-toast-container--static");
    expect(box).not.toHaveAttribute("popover");
  });
});
