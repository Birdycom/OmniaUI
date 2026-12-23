// File: packages/ui/test/v0180-settle.test.mjs
// Map: whenSettled (which animations count, wait, cancel) -> combobox list waits for a sheet that slides in, the field
//      takes keys meanwhile -> fallback place: above the field when there is no room below, inside the viewport ->
//      CSS: every anchored panel also tries both flips at once, a popover hides while settling -> context menu measured
// 0.18.0 regressions: in Firefox a list opened while a sheet, drawer or dialog was still animating in stood up to 384px
// next to its field; the measured fallback list did not flip above the field; dropdown, hover card and emoji picker could
// fall off the bottom right corner; the context menu used a fixed 220px guess.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { bindCombobox, whenSettled } from "../src/combobox.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");
const tick = () => new Promise((r) => setTimeout(r, 30));
/** Waits until `ok()` is true; under 1s, so the give-up timer of whenSettled cannot make a test pass. */
const until = async (ok) => { for (const end = Date.now() + 800; !ok() && Date.now() < end;) await new Promise((r) => setTimeout(r, 10)); };

/** A stand-in Web Animation on `target` that animates `props`; end() finishes it. */
function animation(target, props = ["translate"], extra = {}) {
  let resolve;
  const finished = new Promise((r) => { resolve = r; });
  const keyframe = Object.fromEntries([["offset", 0], ["easing", "linear"], ["composite", "auto"], ...props.map((p) => [p, "0"])]);
  const a = {
    effect: { target, pseudoElement: null, getComputedTiming: () => ({ endTime: 300 }), getKeyframes: () => [keyframe] },
    playState: "running",
    pending: false,
    timeline: null,
    finished,
    ...extra,
  };
  a.end = () => { a.playState = "finished"; resolve(a); };
  return a;
}
function page(body) {
  const dom = new JSDOM(`<!doctype html><body>${body}</body>`, { pretendToBeVisual: true });
  const { window } = dom;
  const anims = [];
  window.document.getAnimations = () => anims.filter((a) => a.playState === "running");
  return { window, document: window.document, anims };
}

test("whenSettled: at once when nothing around the anchor moves", () => {
  const { document, anims } = page('<div id="sheet"><input id="f"></div><div id="other"></div>');
  const field = document.getElementById("f");
  // not a parent, only colours or opacity, a pseudo element, an endless one, a scroll-driven one: none of them count
  anims.push(animation(document.getElementById("other")));
  anims.push(animation(document.getElementById("sheet"), ["opacity", "backgroundColor", "boxShadow"]));
  anims.push(animation(document.getElementById("sheet"), ["rotate"], { effect: { target: document.getElementById("sheet"), pseudoElement: "::after", getComputedTiming: () => ({ endTime: 200 }), getKeyframes: () => [{ rotate: "0" }] } }));
  anims.push(animation(document.getElementById("sheet"), ["translate"], { effect: { target: document.getElementById("sheet"), pseudoElement: null, getComputedTiming: () => ({ endTime: Infinity }), getKeyframes: () => [{ translate: "0" }] } }));
  anims.push(animation(document.getElementById("sheet"), ["translate"], { timeline: {} }));
  let done = 0;
  whenSettled(field, () => done++);
  assert.equal(done, 1);
});

test("whenSettled: waits for a parent that slides or scales, then one frame; cancel stops it", async () => {
  const { document, anims } = page('<div id="sheet"><input id="f"></div>');
  const sheet = document.getElementById("sheet");
  const field = document.getElementById("f");
  for (const props of [["translate"], ["scale"], ["transform"], ["insetInlineStart"]]) {
    const slide = animation(sheet, props);
    anims.push(slide);
    let done = 0;
    whenSettled(field, () => done++);
    assert.equal(done, 0, props[0]);
    slide.end();
    await until(() => done === 1);
    assert.equal(done, 1, props[0]);
  }
  const slide = animation(sheet);
  anims.push(slide);
  let done = 0;
  const cancel = whenSettled(field, () => done++);
  cancel();
  slide.end();
  await tick();
  assert.equal(done, 0);
});

test("whenSettled: gives up after max ms (an animation that never ends)", async () => {
  const { document, anims } = page('<div id="sheet"><input id="f"></div>');
  anims.push(animation(document.getElementById("sheet")));
  let done = 0;
  whenSettled(document.getElementById("f"), () => done++, 20);
  assert.equal(done, 0);
  await until(() => done === 1);
  assert.equal(done, 1);
});

const combobox = `<div id="sheet"><div class="oc-combobox" data-oc-combobox data-oc-portal>
  <input class="oc-input oc-combobox-input" role="combobox" aria-controls="l" aria-expanded="false">
  <ul class="oc-combobox-list" id="l" role="listbox" aria-label="Customer">
    <li class="oc-combobox-option" role="option" data-value="1">Customer 1</li>
    <li class="oc-combobox-option" role="option" data-value="3">Customer 3</li>
  </ul>
</div></div>`;
function comboboxPage(supports) {
  const p = page(combobox);
  const { window } = p;
  window.HTMLElement.prototype.showPopover = function () { this.__open = true; };
  window.HTMLElement.prototype.hidePopover = function () { this.__open = false; };
  const matches = window.Element.prototype.matches;
  window.Element.prototype.matches = function (sel) { return sel === ":popover-open" ? !!this.__open : matches.call(this, sel); };
  window.CSS = { supports: () => supports, escape: (v) => v };
  const root = window.document.querySelector(".oc-combobox");
  return { ...p, root, input: root.querySelector("input"), list: root.querySelector(".oc-combobox-list") };
}

test("combobox.js: the list waits for a sheet that slides in; the field takes typing and Enter meanwhile", async () => {
  const { window, document, anims, root, input, list } = comboboxPage(true);
  const slide = animation(document.getElementById("sheet"));
  anims.push(slide);
  bindCombobox(root);
  let chosen = null;
  root.addEventListener("oc-combobox-change", (e) => { chosen = e.detail.value; });
  input.focus();
  input.click();
  assert.equal(input.getAttribute("aria-expanded"), "true");
  assert.equal(list.__open, undefined, "not shown while the sheet moves");
  input.value = "3";
  input.dispatchEvent(new window.Event("input", { bubbles: true }));
  assert.match(input.getAttribute("aria-activedescendant") ?? "", /^oc-combobox-option-/);
  slide.end();
  await tick();
  assert.equal(list.__open, true, "shown once the sheet has arrived");
  assert.equal(list.dataset.open, "");
  input.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  assert.equal(chosen, "3");
});

test("combobox.js: closing during the wait cancels the show", async () => {
  const { document, anims, root, input, list } = comboboxPage(true);
  const slide = animation(document.getElementById("sheet"));
  anims.push(slide);
  bindCombobox(root);
  input.focus();
  input.click();
  input.blur();
  slide.end();
  await tick();
  assert.notEqual(list.__open, true);
});

test("combobox.js fallback: the list is at least 12rem wide (as with CSS anchor positioning), at most the viewport minus 16px", () => {
  const { window, root, input, list } = comboboxPage(false);
  Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
  Object.defineProperty(window, "innerWidth", { value: 1024, configurable: true });
  root.getBoundingClientRect = () => ({ left: 20, right: 140, top: 100, bottom: 136, width: 120, height: 36, x: 20, y: 100 });
  bindCombobox(root);
  input.focus();
  input.click();
  assert.equal(list.style.getPropertyValue("--oc-portal-width"), "192px");
  // a phone narrower than 12rem + 16px: the viewport minus 16px
  Object.defineProperty(window, "innerWidth", { value: 180, configurable: true });
  window.dispatchEvent(new window.Event("resize"));
  assert.equal(list.style.getPropertyValue("--oc-portal-width"), "164px");
});

test("combobox.js fallback: above the field when there is no room below, and inside the viewport", () => {
  const { window, root, input, list } = comboboxPage(false);
  Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
  Object.defineProperty(window, "innerWidth", { value: 1024, configurable: true });
  root.getBoundingClientRect = () => ({ left: 900, right: 1100, top: 700, bottom: 736, width: 200, height: 36, x: 900, y: 700 });
  Object.defineProperty(list, "offsetHeight", { get: () => 160, configurable: true });
  bindCombobox(root);
  input.focus();
  input.click();
  assert.equal(list.__open, true);
  assert.equal(list.style.getPropertyValue("--oc-portal-top"), `${700 - 4 - 160}px`);
  // does not fit from the start of the field: aligned with its end, and 8px inside the viewport
  assert.equal(list.style.getPropertyValue("--oc-portal-left"), `${1024 - 200 - 8}px`);
  assert.equal(list.style.getPropertyValue("--oc-portal-width"), "200px");
  // room below: under the field, 4px down
  root.getBoundingClientRect = () => ({ left: 20, right: 220, top: 100, bottom: 136, width: 200, height: 36, x: 20, y: 100 });
  window.dispatchEvent(new window.Event("resize"));
  assert.equal(list.style.getPropertyValue("--oc-portal-top"), "140px");
  assert.equal(list.style.getPropertyValue("--oc-portal-left"), "20px");
});

test("CSS: dropdown, compound dropdown sides, hover card and emoji picker also try both flips at once", async () => {
  const base = await read("../src/components.css");
  assert.match(base, /\.oc-dropdown-menu\[popover\] \{[^}]*position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;/);
  const parts = await read("../src/parts/app-compound-overlays.css");
  for (const side of ["bottom", "top", "right", "left"]) {
    assert.match(parts, new RegExp(`\\.oc-dropdown-menu\\[popover\\]\\[data-side="${side}"\\] \\{[^}]*flip-block flip-inline; \\}`), side);
  }
  assert.doesNotMatch(parts, /position-try-fallbacks: flip-(block|inline), flip-(inline|block); \}/);
  assert.match(await read("../src/components-extra.css"), /\.oc-hover-card-content:popover-open \{ position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline; \}/);
  assert.match(await read("../src/parts/media-emoji-picker.css"), /\.oc-emoji-picker\[popover\] \{[^}]*position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;/);
  // a popover that opens while its anchor still moves stays invisible until it has arrived
  assert.match(parts, /\.oc-popover\[popover\]\[data-oc-settling\]:popover-open \{ opacity: 0; pointer-events: none; \}/);
});

test("context menu: measured once open, no fixed 220px guess (snippet, docs demo, Blade, React, Vue)", async () => {
  const files = ["../snippets/context-menu.html", "../../../apps/site/src/content/ui/components/context-menu.html",
    "../../../php-packages/omniaui-laravel/resources/views/components/context-menu.blade.php",
    "../../react/src/components/ContextMenu.tsx", "../../vue/src/components/OcContextMenu.vue"];
  for (const f of files) {
    const src = await read(f);
    assert.doesNotMatch(src, /- 220/, f);
    assert.match(src, /offsetWidth/, f);
    assert.match(src, /offsetHeight/, f);
    assert.match(src, /Math\.max\(8, x - w\)/, f);
    assert.match(src, /Math\.max\(8, y - h\)/, f);
  }
});

test("context menu snippet script: left of / above the pointer near the right and bottom edge", async () => {
  const html = await read("../snippets/context-menu.html");
  const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true });
  const { window } = dom;
  const menu = window.document.getElementById("oc-ctx-menu");
  menu.showPopover = () => {};
  Object.defineProperty(menu, "offsetWidth", { get: () => 220 });
  Object.defineProperty(menu, "offsetHeight", { get: () => 300 });
  Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
  Object.defineProperty(window, "innerHeight", { value: 700, configurable: true });
  const area = window.document.getElementById("oc-ctx-area");
  area.dispatchEvent(new window.MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 950, clientY: 650 }));
  assert.equal(menu.style.getPropertyValue("--oc-context-x"), `${950 - 220}px`);
  assert.equal(menu.style.getPropertyValue("--oc-context-y"), `${650 - 300}px`);
  area.dispatchEvent(new window.MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 100, clientY: 80 }));
  assert.equal(menu.style.getPropertyValue("--oc-context-x"), "100px");
  assert.equal(menu.style.getPropertyValue("--oc-context-y"), "80px");
});
