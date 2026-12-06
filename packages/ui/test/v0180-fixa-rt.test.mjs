// File: packages/ui/test/v0180-fixa-rt.test.mjs
// Map: regression tests of the 0.18.0 fix round (part A) for rich-text.js with the real engine: the same snippet twice
//      (A18), data: images above maxImageSize in a value (A22), a relative upload URL (A23), spaces in a link (A24),
//      a dropped pdf (A32), print rules (A16)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import createDOMPurify from "dompurify";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");

// One window for the whole file: the engine reads the DOM globals (document, Node, ...) when it runs.
const win = new JSDOM("<!doctype html><html><body></body></html>", { url: "https://example.test/", pretendToBeVisual: true }).window;
for (const key of ["window", "document", "Node", "Element", "HTMLElement", "Text", "Range", "DocumentFragment", "NodeFilter", "MutationObserver",
  "CustomEvent", "Event", "KeyboardEvent", "getSelection", "navigator", "DOMParser", "HTMLImageElement", "HTMLDivElement", "FileReader", "InputEvent", "ClipboardEvent", "Selection", "MouseEvent", "FocusEvent", "HTMLBRElement", "Comment", "DOMRect"]) {
  if (win[key] !== undefined) Object.defineProperty(globalThis, key, { value: key === "getSelection" ? win.getSelection.bind(win) : win[key], configurable: true, writable: true });
}
// and every DOM interface (HTMLLIElement, Selection, ...) the engine checks with instanceof
for (const key of Object.getOwnPropertyNames(win)) {
  if (/^[A-Z]/.test(key) && typeof win[key] === "function" && !(key in globalThis)) Object.defineProperty(globalThis, key, { value: win[key], configurable: true, writable: true });
}
const DOMPurify = createDOMPurify(win);
const RT = await import("../src/rich-text.js");
const { default: Squire } = await import("squire-rte");

const clean = (html) => RT.sanitizeRichText(html, { sanitize: DOMPurify, doc: win.document });
const mount = (html = "") => {
  const host = win.document.createElement("div");
  host.innerHTML = html || '<div class="oc-rich-text" data-oc-rich-text></div>';
  win.document.body.append(host);
  return host.firstElementChild;
};

const SNIPPET = `<div class="oc-rich-text" data-oc-rich-text>
  <div class="oc-rich-text__content" aria-label="Message"></div>
  <div class="oc-popover oc-rich-text__link" id="message-link" popover>
    <label class="oc-field-label" for="message-link-url">Link address</label>
    <input class="oc-input" id="message-link-url" type="text" aria-describedby="message-link-error">
    <p class="oc-field-error oc-rich-text__link-error" id="message-link-error"></p>
  </div>
</div>`;

test("A18 the same snippet twice: the second editor gets its own ids and its link button opens its own popover", () => {
  const a = mount(SNIPPET);
  const b = mount(SNIPPET);
  RT.bindRichText(a, { engine: Squire, sanitize: DOMPurify });
  RT.bindRichText(b, { engine: Squire, sanitize: DOMPurify });
  const popA = a.querySelector(".oc-rich-text__link");
  const popB = b.querySelector(".oc-rich-text__link");
  assert.equal(popA.id, "message-link");
  assert.notEqual(popB.id, "message-link");
  assert.equal(b.querySelector('[data-oc-rt="link"]').getAttribute("popovertarget"), popB.id);
  assert.equal(a.querySelector('[data-oc-rt="link"]').getAttribute("popovertarget"), "message-link");
  const inputB = popB.querySelector("input");
  assert.equal(popB.querySelector("label").getAttribute("for"), inputB.id);
  assert.equal(inputB.getAttribute("aria-describedby"), popB.querySelector("p").id);
  assert.equal(win.document.querySelectorAll(`#${inputB.id}`).length, 1);
});

test("A22 a data: image above maxImageSize in the value is left out with a notice", () => {
  const root = mount();
  const notices = [];
  const big = "data:image/png;base64," + "A".repeat(4000);
  const api = RT.bindRichText(root, { engine: Squire, sanitize: DOMPurify, maxImageSize: 1024, value: `<div>Hi<img src="${big}"></div>`, onNotice: (n) => notices.push(n) });
  assert.doesNotMatch(api.getHTML(), /<img/);
  assert.ok(notices.some((n) => /larger than 1 KB/.test(n.message)), JSON.stringify(notices));
  const small = RT.sanitizeRichText('<img src="data:image/png;base64,AAAA">', { sanitize: DOMPurify, doc: win.document, maxImageSize: 1024 });
  assert.match(small.html, /<img/);
  assert.equal(small.largeImages, 0);
});

test("A24 safeHref keeps spaces inside an address as %20; control characters still go", () => {
  assert.equal(RT.safeHref("https://company1.example/files/price list.pdf"), "https://company1.example/files/price%20list.pdf");
  assert.equal(RT.safeHref("  https://company1.example/a  "), "https://company1.example/a");
  assert.equal(RT.safeHref("java\tscript:alert(1)"), null);
  assert.equal(RT.safeHref(" javascript:alert(1)"), null);
});

test("A23 / A32 an upload that answers with a relative URL is resolved; a dropped pdf gets a notice", async () => {
  const root = mount();
  const notices = [];
  const api = RT.bindRichText(root, { engine: Squire, sanitize: DOMPurify, onImageUpload: async () => ({ url: "/storage/logo.png" }), onNotice: (n) => notices.push(n) });
  const content = root.querySelector(".oc-rich-text__content");
  const drop = (file) => {
    const e = new win.Event("drop", { bubbles: true, cancelable: true });
    Object.defineProperty(e, "dataTransfer", { value: { files: [file], types: ["Files"], items: [] } });
    content.dispatchEvent(e);
  };
  drop(new win.File(["%PDF"], "offer.pdf", { type: "application/pdf" }));
  await new Promise((r) => setTimeout(r, 10));
  assert.ok(notices.some((n) => n.type === "error" && /PNG, JPEG, GIF and WebP/.test(n.message)), "a notice for the pdf");
  drop(new win.File(["x"], "logo.png", { type: "image/png" }));
  await new Promise((r) => setTimeout(r, 20));
  assert.match(api.getHTML(), /<img[^>]+src="https:\/\/example\.test\/storage\/logo\.png"/);
});

test("A16 print: no toolbar, no frame on the editor; the paper sheet prints white without shadow", async () => {
  const css = await read("../src/parts/forms-rich-text.css");
  assert.match(css, /@media print \{\n  \.oc-rich-text__toolbar \{ display: none; \}/);
  const paper = await read("../src/parts/site-paper.css");
  assert.match(paper, /@media print \{\n  \.oc-paper \{ --oc-paper-color: var\(--color-white-50\); --oc-paper-grain: none; \}\n  \.oc-paper--sheet, \.oc-paper-lift > \.oc-paper--sheet \{ box-shadow: none; \}/);
});
