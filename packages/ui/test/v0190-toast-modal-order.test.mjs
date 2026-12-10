// File: packages/ui/test/v0190-toast-modal-order.test.mjs
// Map: script from Blade container / Livewire stack / docs demo -> jsdom page with two dialogs -> opening order decides the host
// Regression (0.19.0 rescan): the toast container went into the last modal dialog in the page instead of the one opened
// last, and a dialog that opened while a toast was showing did not take the container along (its buttons were inert).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** jsdom page: the container markup, two dialogs (first, second in page order), the script; popover API stand-ins. */
async function modalOrderPage(body, script) {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM(`<!doctype html><html><body>${body}<dialog id="first"></dialog><dialog id="second"></dialog></body></html>`, {
    url: "https://company1.example/", runScripts: "outside-only",
  });
  const win = dom.window;
  const doc = win.document;
  // jsdom has no popover API and no :modal / :popover-open: stand-ins (an open dialog counts as modal here).
  win.HTMLElement.prototype.showPopover = function () { this.dataset.shown = ""; };
  win.HTMLElement.prototype.hidePopover = function () { delete this.dataset.shown; };
  const matches = win.Element.prototype.matches;
  win.Element.prototype.matches = function (sel) { return sel === ":popover-open" ? this.dataset.shown !== undefined : matches.call(this, sel); };
  const qsa = doc.querySelectorAll.bind(doc);
  doc.querySelectorAll = (sel) => qsa(sel === "dialog:modal" ? "dialog[open]" : sel);
  win.eval(script);
  const flush = () => new Promise((resolve) => setTimeout(resolve, 0));
  return {
    win,
    first: doc.getElementById("first"),
    second: doc.getElementById("second"),
    flush,
    host: () => doc.querySelector(".oc-toast-container").closest("dialog"),
  };
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

/** The inline script that holds `marker`. */
function scriptWith(source, marker) {
  for (const m of source.matchAll(/<script>([\s\S]*?)<\/script>/g)) if (m[1].includes(marker)) return m[1];
  throw new Error("script not found: " + marker);
}

const LAYERS = [
  {
    name: "Blade <x-oc::toast.container popover>",
    script: () => scriptWith(read("php-packages/omniaui-laravel/resources/views/components/toast/container.blade.php"), "data-oc-toast-layer"),
    body: `<div class="oc-toast-container" popover="manual" data-oc-toast-layer></div>`,
    toast: (win) => {
      const toast = win.document.createElement("div");
      toast.className = "oc-toast";
      toast.textContent = "Saved";
      win.document.querySelector("[data-oc-toast-layer]").append(toast);
    },
  },
  {
    name: "Livewire <x-oc::toast-stack>",
    script: () => scriptWith(read("php-packages/omniaui-livewire/resources/views/components/toast-stack.blade.php"), "data-oc-toast-stack"),
    body: `<div class="oc-toast-container" popover="manual" data-oc-toast-stack data-timeout="0"></div>`,
    toast: (win) => win.dispatchEvent(new win.CustomEvent("oc-toast", { detail: { type: "success", title: "Saved", timeout: 0 } })),
  },
  {
    name: "docs demo 'Above an open dialog'",
    script: () => scriptWith(read("apps/site/src/content/ui/components/toast.html"), "ocDemoToastTop"),
    body: "",
    toast: (win) => win.ocDemoToastTop("success", "Saved"),
  },
];

for (const layer of LAYERS) {
  test(`${layer.name}: the container goes into the dialog opened last, also when it comes earlier in the page`, async () => {
    const { win, first, second, flush, host } = await modalOrderPage(layer.body, layer.script());
    second.setAttribute("open", "");
    await flush();
    first.setAttribute("open", "");
    await flush();
    layer.toast(win);
    await flush();
    assert.equal(host(), first);
    first.removeAttribute("open");
    await flush();
    assert.equal(host(), second);
    second.removeAttribute("open");
    await flush();
    assert.equal(host(), null);
    assert.match(win.document.querySelector(".oc-toast-container").textContent, /Saved/);
  });

  test(`${layer.name}: a dialog that opens after the toast takes the container along`, async () => {
    const { win, first, flush, host } = await modalOrderPage(layer.body, layer.script());
    layer.toast(win);
    await flush();
    assert.equal(host(), null);
    first.setAttribute("open", "");
    await flush();
    assert.equal(host(), first);
  });
}
