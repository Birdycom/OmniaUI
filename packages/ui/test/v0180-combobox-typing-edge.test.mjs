// File: packages/ui/test/v0180-combobox-typing-edge.test.mjs
// Map: icon-only header combobox, typing field near the left edge of a phone (regression: 106px outside the screen at
//      360px) -> CSS: anchored + flip-inline, [data-typing-end] flip -> combobox.js fitTypingField fallback

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const css = (await fs.readFile(path.resolve(here, "../src/parts/forms-combobox-catalog.css"), "utf8")).replace(/\r\n/g, "\n");

async function dom(html) {
  const { JSDOM } = await import("jsdom");
  return new JSDOM(`<!doctype html><html><body>${html}</body></html>`, { url: "https://example.test/" }).window;
}

test("CSS: the typing field is anchored to its trigger and flips towards the end; [data-typing-end] flips without anchors", () => {
  assert.match(css, /@supports \(anchor-scope: all\) and \(position-try-fallbacks: flip-inline\) \{[\s\S]*?anchor-scope: --oc-combobox-typing;[\s\S]*?position-area: center span-inline-start;\s*position-try-fallbacks: flip-inline;/);
  assert.match(css, /\[data-typing\]\[data-typing-end\] > \.oc-combobox-input,[^{]*\{\s*inset-inline-end: auto;\s*inset-inline-start: 0;/);
});

const field = '<div class="oc-combobox oc-combobox--icon-only" data-typing><input class="oc-combobox-input"></div>';

test("fitTypingField: without anchor support it flips a field that would start left of the screen", async () => {
  const win = await dom(field);
  const { fitTypingField } = await import("../src/combobox.js");
  const root = win.document.querySelector(".oc-combobox");
  const input = root.querySelector("input");
  win.CSS = { supports: () => false };
  input.getBoundingClientRect = () => ({ left: -106, right: 86 });
  assert.equal(fitTypingField(root, input, win), true);
  assert.ok(root.hasAttribute("data-typing-end"));
  input.getBoundingClientRect = () => ({ left: 40, right: 232 });
  assert.equal(fitTypingField(root, input, win), false);
  assert.ok(!root.hasAttribute("data-typing-end"));
});

test("fitTypingField: with anchor support CSS does it (nothing set); not typing clears the flag", async () => {
  const win = await dom(field);
  const { fitTypingField } = await import("../src/combobox.js");
  const root = win.document.querySelector(".oc-combobox");
  const input = root.querySelector("input");
  win.CSS = { supports: () => true };
  input.getBoundingClientRect = () => ({ left: -106, right: 86 });
  assert.equal(fitTypingField(root, input, win), false);
  assert.ok(!root.hasAttribute("data-typing-end"));
  root.setAttribute("data-typing-end", "");
  root.removeAttribute("data-typing");
  fitTypingField(root, input, win);
  assert.ok(!root.hasAttribute("data-typing-end"));
});
