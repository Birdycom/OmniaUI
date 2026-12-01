// File: packages/react/test/v0180-combobox-edge.test.tsx
// Map: icon-only header Combobox, typing near the left edge of a phone -> fitTypingField sets data-typing-end without
//      CSS anchor support (regression: the field ran 106px outside a 360px screen)

import { describe, expect, it } from "vitest";
import { fitTypingField } from "../src/components/Combobox";

function field(left: number) {
  const root = document.createElement("div");
  root.setAttribute("data-typing", "");
  const input = document.createElement("input");
  input.getBoundingClientRect = () => ({ left, right: left + 192, top: 0, bottom: 36, width: 192, height: 36, x: left, y: 0, toJSON() {} }) as DOMRect;
  root.append(input);
  document.body.append(root);
  return { root, input };
}

describe("Combobox typing field at the screen edge", () => {
  it("flips towards the end without anchor support", () => {
    const win = Object.assign(Object.create(window), { CSS: { supports: () => false }, innerWidth: 360, getComputedStyle: window.getComputedStyle.bind(window) });
    const { root, input } = field(-106);
    expect(fitTypingField(root, input, win)).toBe(true);
    expect(root.hasAttribute("data-typing-end")).toBe(true);
    const ok = field(40);
    expect(fitTypingField(ok.root, ok.input, win)).toBe(false);
    expect(ok.root.hasAttribute("data-typing-end")).toBe(false);
  });

  it("leaves it to CSS with anchor support, and clears the flag when typing stops", () => {
    const win = Object.assign(Object.create(window), { CSS: { supports: () => true }, innerWidth: 360, getComputedStyle: window.getComputedStyle.bind(window) });
    const { root, input } = field(-106);
    expect(fitTypingField(root, input, win)).toBe(false);
    root.setAttribute("data-typing-end", "");
    root.removeAttribute("data-typing");
    fitTypingField(root, input, win);
    expect(root.hasAttribute("data-typing-end")).toBe(false);
  });
});
