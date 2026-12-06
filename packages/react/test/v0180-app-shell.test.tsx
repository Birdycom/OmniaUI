// File: packages/react/test/v0180-app-shell.test.tsx
// Regression (0.18.0): BlockAppShell names its checkbox with toggleLabel (default "Toggle sidebar"), and below 48rem a
// link in the open sidebar or Escape closes it (focus back on the checkbox); a wide shell (icon rail) is not touched.
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BlockAppShell } from "../src";

function setScreen(small: boolean, width: number) {
  window.matchMedia = vi.fn().mockImplementation((q: string) => ({ matches: small && q.includes("max-width"), media: q, addEventListener() {}, removeEventListener() {} })) as never;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ width, height: 600, top: 0, left: 0, right: width, bottom: 600, x: 0, y: 0, toJSON() {} } as DOMRect);
}
afterEach(() => vi.restoreAllMocks());

const shell = (props = {}) => render(
  <BlockAppShell toggleId="t1" sidebar={<aside className="oc-sidebar"><a href="#contacts">Contacts</a><button type="button">Fold</button></aside>} {...props}>
    <p>Page</p>
  </BlockAppShell>,
);

describe("BlockAppShell 0.18.0", () => {
  it("names the checkbox Toggle sidebar by default and takes toggleLabel", () => {
    const { unmount } = shell();
    expect(screen.getByRole("checkbox", { name: "Toggle sidebar" })).toBeInTheDocument();
    unmount();
    shell({ toggleLabel: "Menu" });
    expect(screen.getByRole("checkbox", { name: "Menu" })).toBeInTheDocument();
  });

  it("small screen: a link in the open sidebar closes it, a button does not", () => {
    setScreen(true, 360);
    shell();
    const box = screen.getByRole("checkbox") as HTMLInputElement;
    fireEvent.click(box);
    expect(box.checked).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Fold" }));
    expect(box.checked).toBe(true);
    fireEvent.click(screen.getByRole("link", { name: "Contacts" }));
    expect(box.checked).toBe(false);
  });

  it("small screen: Escape closes it and puts the focus back on the toggle", () => {
    setScreen(true, 360);
    shell();
    const box = screen.getByRole("checkbox") as HTMLInputElement;
    fireEvent.click(box);
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(box.checked).toBe(false);
    expect(document.activeElement).toBe(box);
  });

  it("wide shell: the checked checkbox (icon rail) stays after a link or Escape", () => {
    setScreen(false, 1280);
    shell();
    const box = screen.getByRole("checkbox") as HTMLInputElement;
    fireEvent.click(box);
    fireEvent.click(screen.getByRole("link", { name: "Contacts" }));
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(box.checked).toBe(true);
  });
});
