// File: packages/ui/test/v0180-popover-settle.test.mjs
// Map: popover.js -> an open while the trigger moves waits and is done again with its source -> nothing waits when still
//      -> closing or removing data-oc-settling cancels -> source from event.source, popovertarget, commandfor -> React/Vue
//      panels left alone -> drift: same STILL list and whenSettled as combobox.js -> registered as export, copy-js, site copy
// 0.18.0 regression: a Blade popover (popovertarget) or a Livewire one (model, showPopover({ source })) opened while a
// sheet, drawer or dialog was still animating in trailed behind its trigger in Firefox (up to 550px off) and in a flip.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { installPopovers, popoverSource, settlePopover, whenSettled } from "../src/popover.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");
const tick = () => new Promise((r) => setTimeout(r, 40));
/** Waits until `ok()` is true; under 1s, so the give-up timer of whenSettled cannot make a test pass. */
const until = async (ok) => { for (const end = Date.now() + 800; !ok() && Date.now() < end;) await new Promise((r) => setTimeout(r, 10)); };

/** A stand-in Web Animation on `target` that animates `props`; end() finishes it. */
function animation(target, props = ["translate"]) {
  let resolve;
  const finished = new Promise((r) => { resolve = r; });
  const keyframe = Object.fromEntries([["offset", 0], ...props.map((p) => [p, "0"])]);
  const a = {
    effect: { target, pseudoElement: null, getComputedTiming: () => ({ endTime: 300 }), getKeyframes: () => [keyframe] },
    playState: "running", pending: false, timeline: null, finished,
  };
  a.end = () => { a.playState = "finished"; resolve(a); };
  return a;
}

const SHEET = `<dialog id="sheet" open><div class="oc-sheet-body">
  <button id="t" type="button" popovertarget="pp">Dimensions</button>
  <div class="oc-popover" id="pp" popover data-side="bottom"><p class="oc-popover-text">Customer 1</p></div>
</div></dialog>`;

/** A page with a popover in a sheet; the native popover is stood in for (beforetoggle cancelable on open, like browsers). */
function page(body = SHEET) {
  const { window } = new JSDOM(`<!doctype html><body>${body}</body>`, { pretendToBeVisual: true });
  const anims = [];
  window.document.getAnimations = () => anims.filter((a) => a.playState === "running");
  const fire = (el, state, source) => {
    const ev = new window.Event("beforetoggle", { cancelable: state === "open" });
    ev.newState = state;
    ev.oldState = state === "open" ? "closed" : "open";
    if (source !== undefined) ev.source = source;
    return el.dispatchEvent(ev);
  };
  // what the browser does for a click on popovertarget (Firefox: no event.source) or for showPopover({ source })
  const open = (el, source) => { if (!el.__open && fire(el, "open", source)) el.__open = true; };
  const close = (el) => { if (el.__open) { fire(el, "closed"); el.__open = false; } };
  window.HTMLElement.prototype.showPopover = function (opts) {
    this.calls = [...(this.calls ?? []), opts?.source ?? null];
    open(this, opts?.source ?? null);
  };
  window.HTMLElement.prototype.hidePopover = function () { close(this); };
  const doc = window.document;
  installPopovers(doc);
  return { window, document: doc, anims, open, close, fire, sheet: doc.getElementById("sheet"), trigger: doc.getElementById("t"), panel: doc.getElementById("pp") };
}

test("popover.js: opens at once when nothing around the trigger moves", () => {
  const { panel, trigger, open, anims, document } = page();
  anims.push(animation(document.getElementById("sheet"), ["opacity"]));
  open(panel, trigger);
  assert.equal(panel.__open, true);
  assert.equal(panel.hasAttribute("data-oc-settling"), false);
  assert.equal(panel.calls, undefined, "no second open");
});

test("popover.js: a click while the sheet slides in waits, then opens with the trigger as source", async () => {
  const { panel, trigger, sheet, open, anims } = page();
  for (const props of [["translate"], ["scale"], ["transform"]]) {
    const slide = animation(sheet, props);
    anims.push(slide);
    panel.calls = undefined;
    open(panel);
    assert.notEqual(panel.__open, true, `${props[0]}: not open while the sheet moves`);
    assert.equal(panel.hasAttribute("data-oc-settling"), true);
    slide.end();
    await until(() => panel.__open === true);
    assert.equal(panel.__open, true, `${props[0]}: open once the sheet has arrived`);
    assert.deepEqual(panel.calls, [trigger], "opened again with the trigger as source");
    assert.equal(panel.hasAttribute("data-oc-settling"), false);
    panel.hidePopover();
  }
});

test("popover.js: Livewire showPopover({ source }) waits as well; a second click meanwhile keeps one open", async () => {
  const { panel, trigger, sheet, open, anims } = page();
  const slide = animation(sheet);
  anims.push(slide);
  panel.showPopover({ source: trigger });
  open(panel);
  assert.notEqual(panel.__open, true);
  slide.end();
  await until(() => panel.__open === true);
  assert.equal(panel.__open, true);
  assert.deepEqual(panel.calls, [trigger, trigger]);
});

test("popover.js: closing or removing data-oc-settling (Livewire model off) cancels the open; a closed sheet too", async () => {
  const { panel, sheet, open, fire, anims } = page();
  let slide = animation(sheet);
  anims.push(slide);
  open(panel);
  fire(panel, "closed");
  slide.end();
  await tick();
  assert.notEqual(panel.__open, true, "closed during the wait");
  assert.equal(panel.hasAttribute("data-oc-settling"), false);

  slide = animation(sheet);
  anims.push(slide);
  open(panel);
  panel.removeAttribute("data-oc-settling");
  slide.end();
  await tick();
  assert.notEqual(panel.__open, true, "model turned off during the wait");

  slide = animation(sheet);
  anims.push(slide);
  open(panel);
  const trigger = sheet.querySelector("#t");
  trigger.checkVisibility = () => false;
  slide.end();
  await tick();
  assert.notEqual(panel.__open, true, "the sheet closed: nothing to open");
});

test("popover.js: gives up waiting after 1s and opens anyway (an animation that never ends)", async () => {
  const { panel, sheet, open, anims } = page();
  anims.push(animation(sheet));
  open(panel);
  assert.notEqual(panel.__open, true);
  await new Promise((r) => setTimeout(r, 1100));
  assert.equal(panel.__open, true);
});

test("popoverSource: event.source first, else popovertarget, else commandfor", () => {
  const { document, panel, trigger } = page(`${SHEET}<button id="c" commandfor="cp" command="toggle-popover">More</button><div class="oc-popover" id="cp" popover></div><div class="oc-popover" popover></div>`);
  const other = document.getElementById("c");
  assert.equal(popoverSource(panel, { source: other }), other);
  assert.equal(popoverSource(panel, {}), trigger);
  assert.equal(popoverSource(document.getElementById("cp"), {}), other);
  assert.equal(popoverSource(document.querySelector(".oc-popover:not([id])"), {}), null);
});

test("popover.js: a panel without a source and a React/Vue panel that marks itself are left alone", async () => {
  const { document, anims, open, sheet } = page(`${SHEET}<div class="oc-popover" id="lone" popover></div>`);
  const slide = animation(sheet);
  anims.push(slide);
  const lone = document.getElementById("lone");
  open(lone);
  assert.equal(lone.__open, true, "no trigger: opens at once");

  // the wrappers set data-oc-settling in their own beforetoggle listener and let the panel open (hidden by CSS)
  const react = document.getElementById("pp");
  react.addEventListener("beforetoggle", (e) => { if (e.newState === "open") react.setAttribute("data-oc-settling", ""); });
  open(react);
  assert.equal(react.__open, true, "not turned down");
  assert.equal(react.calls, undefined);
  slide.end();
  await tick();
  assert.equal(react.calls, undefined, "not opened a second time");
});

test("popover.js: an open another listener turned down is not waited for; installs once per document", () => {
  const { panel, sheet, anims, open, document } = page();
  anims.push(animation(sheet));
  panel.addEventListener("beforetoggle", (e) => e.preventDefault());
  open(panel);
  assert.equal(panel.hasAttribute("data-oc-settling"), false);
  assert.equal(installPopovers(document), document);
  assert.equal(settlePopover(panel, { newState: "closed" }), false);
});

test("popover.js: whenSettled at once without movement, after the slide plus a frame otherwise", async () => {
  const { document, anims } = page();
  let done = 0;
  whenSettled(document.getElementById("t"), () => done++);
  assert.equal(done, 1);
  const slide = animation(document.getElementById("sheet"));
  anims.push(slide);
  whenSettled(document.getElementById("t"), () => done++);
  assert.equal(done, 1);
  slide.end();
  await until(() => done === 2);
  assert.equal(done, 2);
});

/** The code of `moves` and `whenSettled` without comments, from one file. */
const settleCode = (src) => {
  const from = src.indexOf("function moves(");
  const to = src.indexOf("return () => { over = true; win.clearTimeout(timer); };", from);
  assert.ok(from > 0 && to > from, "moves / whenSettled found");
  return src.slice(from, to).split("\n").map((l) => l.trim()).filter((l) => l && !/^(\/\/|\/\*\*|\*)/.test(l)).join("\n");
};

test("drift: popover.js keeps the same STILL list and whenSettled as combobox.js", async () => {
  const pop = await read("../src/popover.js");
  const combo = await read("../src/combobox.js");
  const still = (src) => src.match(/^const STILL = .*$/m)?.[0];
  assert.ok(still(pop));
  assert.equal(still(pop), still(combo));
  assert.equal(settleCode(pop), settleCode(combo));
});

test("popover.js: registered as a package export, a copy-js script and a site copy; the popover page loads it", async () => {
  const pkg = JSON.parse(await read("../package.json"));
  assert.equal(pkg.exports["./popover.js"], "./dist/popover.js");
  assert.ok((await read("../bin/lib/copy-js.mjs")).includes('"dist/popover.js", "oc-popover.js"'));
  assert.ok((await read("../../../scripts/build-packages.mjs")).includes('r("packages/ui/src/popover.js"), r("public/js/oc-popover.js")'));
  const docs = await read("../../../apps/site/src/content/ui/components/popover.html");
  assert.ok(docs.includes('src=\\"/js/oc-popover.js\\"'));
  assert.match(docs, /id="in-sheet">[^<]*<span class="oc-badge-version">v0\.18\.0<\/span>/);
  assert.match(await read("../src/popover.d.ts"), /export function installPopovers/);
  // the script writes no style
  assert.doesNotMatch(await read("../src/popover.js"), /\.style\b|setProperty\(/);
});
