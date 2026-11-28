// File: packages/ui/test/v0180-fixa.test.mjs
// Map: regression tests of the 0.18.0 fix round (part A): sortable-list.js (Livewire morph, ghost in the top layer, Escape,
//      duplicate values) -> time picker -> block variants -> parse helpers -> charts -> rich text -> print -> small fixes

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");

async function dom(html) {
  const { JSDOM } = await import("jsdom");
  return new JSDOM(`<!doctype html><html><body>${html}</body></html>`, { url: "https://example.test/", pretendToBeVisual: true }).window;
}
const key = (win, el, k) => el.dispatchEvent(new win.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
const ITEM = (id) => `<li class="oc-sortable-item" data-id="${id}"><button type="button" class="oc-sortable-row-grip" aria-label="Move ${id}"></button><span class="oc-sortable-item__body">${id}</span></li>`;
const LIST = `<ol class="oc-sortable-list" data-oc-sortable data-oc-reorder-call="reorder">${["a", "b", "c"].map(ITEM).join("")}</ol>`;

test("A1 sortable-list.js: after a Livewire morph the grabbed state, aria-pressed and the focus come back; live region outside the morph", async () => {
  const win = await dom(`<div wire:id="c1">${LIST}</div>`);
  const hooks = {};
  const calls = [];
  win.Livewire = { hook: (name, fn) => { hooks[name] = fn; }, find: () => ({ call: (m, order) => calls.push([m, order]) }) };
  const { bindSortableList, sortableOrder } = await import("../src/sortable-list.js?a1");
  const doc = win.document;
  const list = doc.querySelector("ol");
  bindSortableList(list);
  assert.equal(typeof hooks.morphed, "function", "hooks into Livewire morphs");
  const grip = doc.querySelector('[data-id="a"] .oc-sortable-row-grip');
  grip.focus();
  key(win, grip, " ");
  key(win, grip, "ArrowDown");
  assert.deepEqual(calls.at(-1), ["reorder", ["b", "a", "c"]]);
  const live = doc.querySelector("[data-oc-sortable-live]");
  assert.ok(live && !doc.querySelector("[wire\\:id]").contains(live), "live region is not inside the Livewire component");
  // a morph: the server markup has no state classes / aria-pressed, the focus fell to the body
  list.querySelectorAll(".oc-sortable-item").forEach((li) => { li.className = "oc-sortable-item"; li.querySelector("button").removeAttribute("aria-pressed"); });
  grip.blur();
  assert.equal(doc.activeElement, doc.body);
  hooks.morphed({ el: list });
  await new Promise((r) => win.setTimeout(r, 0));
  assert.equal(grip.getAttribute("aria-pressed"), "true");
  assert.ok(grip.closest("li").classList.contains("oc-sortable-item--grabbed"));
  assert.equal(doc.querySelector('[data-id="b"] .oc-sortable-row-grip').getAttribute("aria-pressed"), "false");
  assert.equal(doc.activeElement, grip, "focus back on the grip");
  key(win, grip, "ArrowDown");
  assert.deepEqual(sortableOrder(list), ["b", "c", "a"]);
});

test("A2 sortable-list.js: the drag ghost goes into the top layer (popover=manual) when the engine has popovers", async () => {
  const win = await dom(`<dialog open>${LIST}</dialog>`);
  const shown = [];
  win.HTMLElement.prototype.showPopover = function () { shown.push(this); };
  win.HTMLElement.prototype.hidePopover = function () {};
  const { bindSortableList } = await import("../src/sortable-list.js?a2");
  const doc = win.document;
  bindSortableList(doc.querySelector("ol"));
  const P = win.PointerEvent ?? win.MouseEvent;
  const e = new P("pointerdown", { bubbles: true, cancelable: true, clientX: 5, clientY: 5, button: 0 });
  if (e.pointerId === undefined) Object.defineProperty(e, "pointerId", { value: 1 });
  doc.querySelector('[data-id="a"] .oc-sortable-row-grip').dispatchEvent(e);
  const ghost = doc.querySelector(".oc-drag-ghost");
  assert.equal(ghost.getAttribute("popover"), "manual");
  assert.deepEqual(shown, [ghost]);
  const css = await read("../src/parts/app-sortable-list.css");
  assert.match(css, /\.oc-drag-ghost \{[^}]*inset: auto;[^}]*overflow: visible;/);
});

test("A31 sortable-list.js: Escape cancels a pointer drag (nothing moves, ghost gone, announced)", async () => {
  const win = await dom(LIST);
  const { bindSortableList, sortableOrder } = await import("../src/sortable-list.js?a31");
  const doc = win.document;
  const list = doc.querySelector("ol");
  [...list.children].forEach((li, i) => { li.getBoundingClientRect = () => ({ top: i * 40, bottom: i * 40 + 40, left: 0, right: 200, width: 200, height: 40 }); });
  bindSortableList(list);
  const P = win.PointerEvent ?? win.MouseEvent;
  const ev = (type, y) => { const e = new P(type, { bubbles: true, cancelable: true, clientX: 5, clientY: y, button: 0 }); if (e.pointerId === undefined) Object.defineProperty(e, "pointerId", { value: 1 }); return e; };
  doc.querySelector('[data-id="a"] .oc-sortable-row-grip').dispatchEvent(ev("pointerdown", 20));
  list.dispatchEvent(ev("pointermove", 110));
  key(win, doc.body, "Escape");
  assert.equal(doc.querySelector(".oc-drag-ghost"), null);
  assert.equal(list.querySelector(".oc-dropline"), null);
  list.dispatchEvent(ev("pointerup", 110));
  assert.deepEqual(sortableOrder(list), ["a", "b", "c"]);
  assert.match(doc.querySelector("[data-oc-sortable-live]").textContent, /^Move cancelled/);
});

test("A8 sortable-list.js: sortableKeys makes repeated values unique and keeps the keys of a move; data-value in the order", async () => {
  const { sortableKeys, moveEntry, sortableOrder } = await import("../src/sortable-list.js");
  const items = ["x", "y", "x", "x"];
  const keys = sortableKeys(items, (v) => v);
  assert.deepEqual(keys, ["x", "y", "x~2", "x~3"]);
  const next = moveEntry(items, 0, 3);
  assert.deepEqual(sortableKeys(next, (v) => v, { items: next.slice(), keys: moveEntry(keys, 0, 3) }), ["y", "x~2", "x~3", "x"]);
  const win = await dom(`<ul><li class="oc-sortable-item" data-id="x">x</li><li class="oc-sortable-item" data-id="x~2" data-value="x">x</li></ul>`);
  assert.deepEqual(sortableOrder(win.document.querySelector("ul")), ["x", "x"]);
});

test("A3 form-extras.js time picker: arrow keys fill the field and keep the panel open; a click, Enter or Space closes it", async () => {
  const win = await dom(`<div class="oc-time-picker"><input class="oc-time-input" value=""><div popover="auto">
    <label><input type="radio" name="s" value="09:00">09:00</label><label><input type="radio" name="s" value="09:30">09:30</label></div></div>`);
  let hidden = 0;
  const panel = win.document.querySelector("[popover]");
  panel.matches = (sel) => (sel === ":popover-open" ? true : win.Element.prototype.matches.call(panel, sel));
  panel.hidePopover = () => { hidden++; };
  const { bindTimePicker } = await import("../src/form-extras.js");
  bindTimePicker(win.document.querySelector(".oc-time-picker"));
  const [a, b] = panel.querySelectorAll("input");
  const input = win.document.querySelector(".oc-time-input");
  // arrow key: the browser checks the radio, fires change and a click without pointer
  b.checked = true;
  b.dispatchEvent(new win.Event("change", { bubbles: true }));
  b.dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
  assert.equal(input.value, "09:30");
  assert.equal(hidden, 0, "stays open on an arrow key");
  key(win, a, "Enter");
  assert.equal(input.value, "09:00");
  assert.equal(hidden, 1);
  key(win, b, " ");
  assert.equal(input.value, "09:30");
  assert.equal(hidden, 2);
  panel.dispatchEvent(new win.Event("pointerdown", { bubbles: true }));
  a.click();
  assert.equal(input.value, "09:00");
  assert.equal(hidden, 3, "a pointer click closes");
});

test("A4 CSS: copy field --block, --display and the otp --block / --fit parents have a content width (no collapse in a td or fit-content box)", async () => {
  const copy = await read("../src/parts/forms-copy-field-extras.css");
  assert.match(copy, /\.oc-copy-field\.oc-copy-field--block \{[^}]*container-type: inline-size;[^}]*contain-intrinsic-inline-size: var\(--oc-copy-field-block-size, 18rem\);/);
  const otp = await read("../src/parts/forms-otp-variants.css");
  assert.match(otp, /:where\(\*:has\(> \.oc-otp--block\)\) \{ container-type: inline-size; contain-intrinsic-inline-size:/);
  const comp = await read("../src/components.css");
  assert.match(comp, /:where\(\*:has\(> \.oc-otp--fit\)\) \{ container-type: inline-size; contain-intrinsic-inline-size:/);
  assert.match(comp, /\.oc-copy-field--display \{ container-type: inline-size; contain-intrinsic-inline-size:/);
});

test("A6 form-extras.js phone: dial code and trunk 0 go, Backspace on a space removes a digit, caret kept, another country is picked", async () => {
  const { phoneNationalDigits, phoneEdit, phoneDialOf, bindPhoneInput } = await import("../src/form-extras.js");
  assert.equal(phoneNationalDigits("0470 12 34 56", "+32"), "470123456");
  assert.equal(phoneNationalDigits("+32 470 12 34 56", "+32"), "470123456");
  assert.equal(phoneNationalDigits("0032 470 12 34 56", "+32"), "470123456");
  assert.equal(phoneNationalDigits("06 1234 5678", "+39"), "0612345678");
  assert.equal(phoneDialOf("+31 6 12 34 56 78", ["+32", "+31"]), "+31");
  assert.equal(phoneDialOf("0470", ["+32"]), null);
  // "470 12| 34 56" -> Backspace removes the space: the digit in front goes instead
  assert.deepEqual(phoneEdit("470 1234 56", 6, "470123456", "deleteContentBackward", "+32"), { digits: "47013456", caretDigits: 4 });
  const win = await dom(`<div class="oc-phone-input"><select class="oc-phone-input-dial"><option value="+32">BE</option><option value="+31">NL</option></select><input class="oc-phone-input-number" value=""></div>`);
  const root = win.document.querySelector(".oc-phone-input");
  bindPhoneInput(root);
  const input = root.querySelector("input");
  const type = (value, inputType = "insertFromPaste", caret = value.length) => {
    input.focus();
    input.value = value;
    input.setSelectionRange(caret, caret);
    input.dispatchEvent(new win.InputEvent("input", { bubbles: true, inputType }));
  };
  type("+32 470 12 34 56");
  assert.equal(input.value, "470 12 34 56");
  type("0470123456");
  assert.equal(input.value, "470 12 34 56");
  type("470 1234 56", "deleteContentBackward", 6);
  assert.equal(input.value, "470 13 45 6");
  assert.equal(input.selectionStart, 5);
  type("+31 6 12 34 56 78");
  assert.equal(root.querySelector("select").value, "+31");
  assert.equal(input.value, "6 12 34 56 78");
});

test("A13 / A11 CSS: the split bar does not clip (segment tooltips), parts shrink for the gaps; gaps in a chart line hide dot and row", async () => {
  const css = await read("../src/parts/data-progress-split.css");
  assert.match(css, /\.oc-progress--split \{[^}]*overflow: visible;[^}]*contain: none;/);
  assert.match(css, /\.oc-progress-segment \{[^}]*flex: 0 1 auto;/);
  const chart = await read("../src/parts/data-chart-line.css");
  assert.match(chart, /\.oc-chart-line__dot\[hidden\], \.oc-chart-line__row\[hidden\] \{ display: none; \}/);
});

test("A33 CSS: a click in the free margin of a floating sheet reaches the backdrop", async () => {
  const css = await read("../src/parts/app-sheet-options.css");
  assert.match(css, /dialog\.oc-sheet--floating \{ pointer-events: none; \}\ndialog\.oc-sheet--floating > \* \{ pointer-events: auto; \}/);
});

test("A35 QR keeps spaces at the start and the end of its text", async () => {
  const { encodeBarcode, encodeQr } = await import("../src/barcode.js");
  const r = encodeBarcode("  CUSTOMER-1 ", "QR");
  assert.equal(r.text, "  CUSTOMER-1 ");
  assert.deepEqual(r.qr.matrix, encodeQr("  CUSTOMER-1 ").matrix);
  assert.notDeepEqual(r.qr.matrix, encodeQr("CUSTOMER-1").matrix);
  assert.throws(() => encodeBarcode("   ", "QR"), /empty/);
});

test("A42 form-extras.js one-time code: a numeric code (pattern [0-9]*) keeps digits only", async () => {
  const win = await dom('<input class="oc-otp" pattern="[0-9]*" maxlength="6">');
  const { bindOtp } = await import("../src/form-extras.js");
  globalThis.document ??= win.document;
  globalThis.requestAnimationFrame ??= (f) => setTimeout(f, 0);
  const input = win.document.querySelector("input");
  bindOtp(input);
  input.value = "12ab34";
  input.dispatchEvent(new win.Event("input", { bubbles: true }));
  assert.equal(input.value, "1234");
});

test("A28 copied vendor scripts lose their sourceMappingURL comment (the .map is not copied)", async () => {
  const { stripSourceMap } = await import("../bin/lib/copy-js.mjs");
  assert.equal(stripSourceMap("var a=1;\n//# sourceMappingURL=squire.js.map\n"), "var a=1;\n");
  assert.equal(stripSourceMap("var a=1;"), "var a=1;");
  const build = await read("../../../scripts/build-packages.mjs");
  assert.match(build, /stripSourceMap\(await fs\.readFile\(r\(from\), "utf8"\)\)/);
});

test("A29 / A27 snippet and docs: rich text loads the files copy-js writes; the webicons page counts the built-in set", async () => {
  const snip = await read("../snippets/rich-text.html");
  assert.match(snip, /<script src="\/js\/oc-purify\.js"><\/script> <script src="\/js\/oc-squire\.js"><\/script>/);
  assert.doesNotMatch(snip, /\/js\/vendor\//);
  const icons = JSON.parse(await read("../bin/lib/webicons-builtin.json"));
  const count = Object.keys(icons.icons ?? icons).length;
  const page = await read("../../../apps/site/src/content/ui/components/webicon.html");
  assert.match(page, new RegExp(`A set of ${count} icons`));
});

test("A25 / A30 docs: the paper limit for media-query-only dark tokens is written down; the rich text dialog demo focuses the editor", async () => {
  const paper = await read("../src/parts/site-paper.css");
  assert.match(paper, /Limit \(0\.18\.0\): an app that switches its tokens only in @media \(prefers-color-scheme: dark\)/);
  const page = await read("../../../apps/site/src/content/ui/components/paper.html");
  assert.match(page, /only in <code>@media \(prefers-color-scheme: dark\)<\/code>/);
  const rt = await read("../../../apps/site/src/content/ui/components/rich-text.html");
  assert.match(rt, /id="rt-reply-content" aria-label="Reply" autofocus/);
});
