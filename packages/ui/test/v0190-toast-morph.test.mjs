// File: packages/ui/test/v0190-toast-morph.test.mjs
// Map: Livewire dist + toast script (Livewire stack / Blade container / docs demo) -> jsdom page with a Livewire component
//      that holds an open dialog -> a real Livewire round trip morphs it -> the toast container must survive
// Regression (0.19.0 rescan, round 3): the toast container moves into the open modal dialog; a Livewire morph of that
// dialog removed it for good (the server HTML does not hold it; wire:ignore only skips updates), and a dialog that left the
// page took it along, so later toasts had nowhere to go.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const LIVEWIRE = path.join(ROOT, "php-packages/omniaui-livewire/vendor/livewire/livewire/dist/livewire.js");
const noLivewire = fs.existsSync(LIVEWIRE) ? false : "Livewire dist not installed (composer install in php-packages/omniaui-livewire)";

/** The inline script that holds `marker`. */
function scriptWith(source, marker) {
  for (const m of source.matchAll(/<script>([\s\S]*?)<\/script>/g)) if (m[1].includes(marker)) return m[1];
  throw new Error("script not found: " + marker);
}

const snapshot = (n) => JSON.stringify({
  data: { n },
  memo: { id: "c1", name: "edit-customer", path: "/", method: "GET", children: [], scripts: [], assets: [], errors: [], locale: "en" },
  checksum: "test",
});
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const DIALOG = `<dialog id="d" open><p>Edit Customer 1</p><button type="button">Save</button></dialog>`;

/**
 * jsdom page: a Livewire component with an open dialog, the toast container markup after it, the toast script and the real
 * Livewire dist (started). `serverHtml` is what the next request of the component renders. `dropMorphed`: the toast script
 * never hears the `morphed` hook (as after a morph that throws).
 */
async function livewirePage(body, script, { dropMorphed = false } = {}) {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM(
    `<!doctype html><html><body><div wire:id="c1" wire:snapshot="${attr(snapshot(1))}" wire:effects="{}">${DIALOG}</div>${body}</body></html>`,
    { url: "https://company1.example/", runScripts: "outside-only", pretendToBeVisual: true },
  );
  const win = dom.window;
  const doc = win.document;
  for (const key of ["Response", "Headers", "TextEncoder", "TextDecoder", "ReadableStream", "AbortController"]) if (!win[key]) win[key] = globalThis[key];
  // jsdom has no popover API and no :modal / :popover-open: stand-ins (an open dialog counts as modal here).
  win.HTMLElement.prototype.showPopover = function () { this.dataset.shown = ""; };
  win.HTMLElement.prototype.hidePopover = function () { delete this.dataset.shown; };
  const matches = win.Element.prototype.matches;
  win.Element.prototype.matches = function (sel) { return sel === ":popover-open" ? this.dataset.shown !== undefined : matches.call(this, sel); };
  const qsa = doc.querySelectorAll.bind(doc);
  doc.querySelectorAll = (sel) => qsa(sel === "dialog:modal" ? "dialog[open]" : sel);
  // jsdom has no dialog.close() either (Livewire calls it when the server drops `open`).
  if (!win.HTMLDialogElement.prototype.close) win.HTMLDialogElement.prototype.close = function () { this.removeAttribute("open"); };
  const page = { win, doc, serverHtml: "" };
  win.fetch = async () => new win.Response(
    JSON.stringify({ components: [{ snapshot: snapshot(2), effects: { html: page.serverHtml } }], assets: [] }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
  win.livewireScriptConfig = { csrf: "test", uri: "/livewire/update", progressBar: false, nonce: "" };
  win.eval(script);
  win.eval(fs.readFileSync(LIVEWIRE, "utf8"));
  if (dropMorphed) {
    const hook = win.Livewire.hook;
    win.Livewire.hook = (name, callback) => (name === "morphed" ? () => {} : hook(name, callback));
  }
  win.Livewire.start();
  page.flush = () => new Promise((resolve) => setTimeout(resolve, 20));
  page.refresh = async (html) => { page.serverHtml = html; await win.Livewire.find("c1").$refresh(); await page.flush(); };
  page.container = () => doc.querySelector(".oc-toast-container");
  await page.flush();
  return page;
}

const LAYERS = [
  {
    name: "Livewire <x-oc::toast-stack>",
    script: () => scriptWith(read("php-packages/omniaui-livewire/resources/views/components/toast-stack.blade.php"), "data-oc-toast-stack"),
    body: `<div wire:ignore class="oc-toast-container" popover="manual" data-oc-toast-stack data-timeout="0"></div>`,
    toast: (win, title) => win.dispatchEvent(new win.CustomEvent("oc-toast", { detail: { type: "success", title, timeout: 0 } })),
  },
  {
    name: "Blade <x-oc::toast.container popover>",
    script: () => scriptWith(read("php-packages/omniaui-laravel/resources/views/components/toast/container.blade.php"), "data-oc-toast-layer"),
    body: `<div class="oc-toast-container" popover="manual" data-oc-toast-layer></div>`,
    toast: (win, title) => {
      const toast = win.document.createElement("div");
      toast.className = "oc-toast";
      toast.textContent = title;
      win.document.querySelector(".oc-toast-container").append(toast);
    },
  },
  {
    name: "docs demo 'Above an open dialog'",
    script: () => scriptWith(read("apps/site/src/content/ui/components/toast.html"), "ocDemoToastTop"),
    body: "",
    toast: (win, title) => win.ocDemoToastTop("success", title),
    noHook: true,
  },
];

for (const layer of LAYERS) {
  if (!layer.noHook) {
    test(`${layer.name}: a Livewire morph of the open dialog keeps the container in it`, { skip: noLivewire }, async () => {
      const page = await livewirePage(layer.body, layer.script());
      layer.toast(page.win, "Customer 1 saved");
      await page.flush();
      assert.equal(page.container().closest("dialog")?.id, "d");
      await page.refresh(`<div wire:id="c1"><dialog id="d" open><p>Edit Customer 1 (saved)</p><button type="button">Save</button></dialog></div>`);
      assert.match(page.doc.getElementById("d").textContent, /\(saved\)/, "the morph ran");
      const box = page.container();
      assert.ok(box, "the container is still in the page");
      assert.equal(box.closest("dialog")?.id, "d");
      assert.match(box.textContent, /Customer 1 saved/);
      layer.toast(page.win, "Second toast");
      await page.flush();
      assert.match(page.container().textContent, /Second toast/);
    });
  }

  if (!layer.noHook) {
    // Regression (0.19.0 rescan, round 4): Livewire compares the children of the dialog in order, so the container (last child)
    // took the place of what the server added at the end: a validation message never showed, or the container was morphed
    // into that element and left the dialog with the toast gone.
    const ADDED = {
      "one element": [`<p class="err">Name is required</p>`, [".err"]],
      "two elements": [`<p class="err">Name is required</p><p class="hint">Customer 1 stays a draft</p>`, [".err", ".hint"]],
    };
    for (const [label, [extra, selectors]] of Object.entries(ADDED)) {
      test(`${layer.name}: a morph that adds ${label} at the end of the open dialog keeps them and the container`, { skip: noLivewire }, async () => {
        const page = await livewirePage(layer.body, layer.script());
        layer.toast(page.win, "Customer 1 saved");
        await page.flush();
        assert.equal(page.container().closest("dialog")?.id, "d");
        await page.refresh(`<div wire:id="c1"><dialog id="d" open><p>Edit Customer 1</p><button type="button">Save</button>${extra}</dialog></div>`);
        const dialog = page.doc.getElementById("d");
        for (const selector of selectors) assert.ok(dialog.querySelector(selector), `the server element ${selector} is in the dialog`);
        assert.equal(page.doc.querySelectorAll(".oc-toast-container").length, 1);
        const box = page.container();
        assert.equal(box.closest("dialog")?.id, "d", "the container is back in the dialog");
        assert.ok(box.hasAttribute("popover"), "the container is still the container");
        assert.match(box.textContent, /Customer 1 saved/);
        layer.toast(page.win, "Second toast");
        await page.flush();
        assert.match(page.container().textContent, /Second toast/);
      });
    }

    test(`${layer.name}: a morph that closes the dialog gives the container back with its toast`, { skip: noLivewire }, async () => {
      const page = await livewirePage(layer.body, layer.script());
      layer.toast(page.win, "Customer 1 saved");
      await page.flush();
      await page.refresh(`<div wire:id="c1"><dialog id="d"><p>Edit Customer 1</p><button type="button">Save</button></dialog></div>`);
      assert.equal(page.doc.getElementById("d").hasAttribute("open"), false, "the morph closed the dialog");
      assert.equal(page.doc.querySelectorAll(".oc-toast-container").length, 1);
      assert.equal(page.container().closest("dialog"), null);
      assert.match(page.container().textContent, /Customer 1 saved/);
    });

    test(`${layer.name}: a morph that never reports 'morphed' (it failed) still lets the container back into the open dialog`, { skip: noLivewire }, async () => {
      const page = await livewirePage(layer.body, layer.script(), { dropMorphed: true });
      layer.toast(page.win, "Customer 1 saved");
      await page.flush();
      await page.refresh(`<div wire:id="c1"><dialog id="d" open><p>Edit Customer 1</p><button type="button">Save</button><p class="err">Name is required</p></dialog></div>`);
      assert.ok(page.doc.querySelector("#d .err"), "the morph ran");
      assert.equal(page.container().closest("dialog")?.id, "d");
      assert.match(page.container().textContent, /Customer 1 saved/);
    });
  }

  test(`${layer.name}: a dialog that leaves the page gives the container back`, { skip: noLivewire }, async () => {
    const page = await livewirePage(layer.body, layer.script());
    layer.toast(page.win, "Customer 1 saved");
    await page.flush();
    assert.equal(page.container().closest("dialog")?.id, "d");
    await page.refresh(`<div wire:id="c1"><p>Customer 1</p></div>`);
    assert.equal(page.doc.getElementById("d"), null, "the morph removed the dialog");
    const box = page.container();
    assert.ok(box, "the container is back in the page");
    assert.equal(box.closest("dialog"), null);
    assert.match(box.textContent, /Customer 1 saved/);
    layer.toast(page.win, "Second toast");
    await page.flush();
    assert.match(page.container().textContent, /Second toast/);
    assert.equal(page.doc.querySelectorAll(".oc-toast-container").length, 1);
  });
}
