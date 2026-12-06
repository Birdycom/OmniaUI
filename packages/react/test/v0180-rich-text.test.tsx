// File: packages/react/test/v0180-rich-text.test.tsx
// Map: RichText markup (toolbar, Webicons, tooltips, popover, hidden input) -> value sanitized (XSS) -> onChange from a toolbar command
//      -> controlled value not written during focus -> disabled / readOnly -> missing engine -> apiRef
import { act, fireEvent, render } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import Squire from "squire-rte";
import DOMPurify from "dompurify";
import { RichText } from "../src/components/RichText";
import type { RichTextApi } from "../src/components/RichText";

describe("RichText (0.18.0)", () => {
  it("renders the toolbar with Webicons, tooltips and a link popover, and binds the engine", () => {
    const { container } = render(<RichText engine={Squire} sanitize={DOMPurify} name="body" label="Mail text" placeholder="Write" defaultValue="<div>Dear {customer}</div>" />);
    const root = container.querySelector(".oc-rich-text")!;
    const bar = root.querySelector('.oc-rich-text__toolbar[role="toolbar"]')!;
    expect(bar.querySelectorAll(".oc-toggle-group")).toHaveLength(5);
    const bold = bar.querySelector('[data-oc-rt="bold"]')!;
    expect(bold.getAttribute("data-tooltip")).toBe("Bold (Ctrl+B)");
    expect(bold.hasAttribute("title")).toBe(false);
    expect(bold.querySelector('svg[data-webicon="mdi:format-bold"]')).not.toBeNull();
    const link = bar.querySelector('[data-oc-rt="link"]')!;
    const pop = root.querySelector(".oc-rich-text__link")!;
    expect(link.getAttribute("popovertarget")).toBe(pop.id);
    const content = root.querySelector(".oc-rich-text__content")!;
    expect(content.getAttribute("contenteditable")).toBe("true");
    expect(content.getAttribute("aria-label")).toBe("Mail text");
    expect(content.innerHTML).toBe("<div>Dear {customer}</div>");
    expect((root.querySelector('input[name="body"]') as HTMLInputElement).value).toBe("<div>Dear {customer}</div>");
  });

  it("sanitizes the value it gets (XSS) and reports changes through onChange", () => {
    const onChange = vi.fn();
    const api = createRef<RichTextApi | null>();
    const { container } = render(
      <RichText engine={Squire} sanitize={DOMPurify} apiRef={api} onChange={onChange}
        defaultValue={'<div onclick="alert(1)">Hi<img src=x onerror="alert(1)"><a href="javascript:alert(1)">x</a><script>alert(1)</script></div>'} />,
    );
    const content = container.querySelector(".oc-rich-text__content") as HTMLElement;
    expect(content.innerHTML).toBe("<div>Hix</div>");
    act(() => {
      content.focus();
      const range = document.createRange();
      range.selectNodeContents(content.querySelector("div")!);
      api.current!.engine.setSelection(range);
    });
    act(() => { fireEvent.click(container.querySelector('[data-oc-rt="italic"]')!); });
    expect(onChange).toHaveBeenLastCalledWith("<div><i>Hix</i></div>");
    expect(container.querySelector('[data-oc-rt="italic"]')!.getAttribute("aria-pressed")).toBe("true");
  });

  it("controlled: a new value is not written while the text has focus, but on blur", () => {
    let setOuter: (v: string) => void = () => {};
    function Host() {
      const [v, setV] = useState("<div>One</div>");
      setOuter = setV;
      return <RichText engine={Squire} sanitize={DOMPurify} value={v} onChange={setV} />;
    }
    const { container } = render(<Host />);
    const content = container.querySelector(".oc-rich-text__content") as HTMLElement;
    act(() => content.focus());
    act(() => setOuter("<div>Two</div>"));
    expect(content.innerHTML).toBe("<div>One</div>");
    act(() => content.blur());
    expect(content.innerHTML).toBe("<div>Two</div>");
  });

  it("disabled and readOnly lock the text and the toolbar; paper and invalid set classes", () => {
    const { container, rerender } = render(<RichText engine={Squire} sanitize={DOMPurify} disabled paper invalid />);
    const root = container.querySelector(".oc-rich-text")!;
    expect(root.className).toContain("oc-rich-text--paper");
    expect(root.className).toContain("oc-rich-text--error");
    expect(root.getAttribute("aria-invalid")).toBe("true");
    expect(root.querySelector(".oc-rich-text__content")!.getAttribute("contenteditable")).toBe("false");
    expect([...root.querySelectorAll("[data-oc-rt]")].every((b) => (b as HTMLButtonElement).disabled)).toBe(true);
    rerender(<RichText engine={Squire} sanitize={DOMPurify} readOnly />);
    expect(root.querySelector(".oc-rich-text__content")!.getAttribute("aria-readonly")).toBe("true");
  });

  it("without an engine nothing is editable and the notice says why", () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    // @ts-expect-error: engine is required
    const { container } = render(<RichText sanitize={DOMPurify} />);
    expect(container.querySelector("[contenteditable]")).toBeNull();
    expect(container.querySelector(".oc-rich-text__notice")!.textContent).toMatch(/squire-rte/);
    err.mockRestore();
  });
});
