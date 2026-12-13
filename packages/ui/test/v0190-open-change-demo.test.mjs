// File: packages/ui/test/v0190-open-change-demo.test.mjs
// Map: the plain HTML script of the "open-change details" demos (modal, confirm dialog) in a stand-in document
// Regression (0.19.0 rescan): a press on the dialog itself (its edge) that left it open kept reason "backdrop", so the
// next Cancel reported "backdrop" instead of "close".
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const PAGES = { modal: "oc-modal-why", "confirm-dialog": "oc-confirm-dialog-why" };

/** The demo script of the page, run against a stand-in dialog; returns helpers to send events. */
function demo(page) {
  const source = fs.readFileSync(path.join(ROOT, `apps/site/src/content/ui/components/${page}.html`), "utf8");
  const id = PAGES[page];
  const script = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((s) => s.includes(`"${id}"`));
  assert.ok(script, `${page}: open-change script`);
  const listeners = {};
  const dialog = { open: true, addEventListener(type, fn) { (listeners[type] ??= []).push(fn); } };
  const log = { textContent: "" };
  const timers = [];
  vm.runInNewContext(script, {
    document: { getElementById: (name) => (name === id ? dialog : name === `${id}-log` ? log : null) },
    setTimeout: (fn) => timers.push(fn),
  });
  const fire = (type, event = {}) => { for (const fn of listeners[type] ?? []) fn({ target: dialog, ...event }); };
  const flush = () => { while (timers.length) timers.shift()(); };
  return { dialog, log, fire, flush };
}

for (const page of Object.keys(PAGES)) {
  test(`${page}: a press on the dialog that leaves it open does not make the next close a "backdrop"`, () => {
    const { dialog, log, fire, flush } = demo(page);
    fire("pointerdown");
    fire("pointerup");
    flush();
    // Cancel button: the dialog closes through its command.
    fire("pointerdown", { target: {} });
    dialog.open = false;
    fire("pointerup", { target: {} });
    fire("close");
    flush();
    assert.match(log.textContent, /reason "close"/);
  });

  test(`${page}: a real backdrop click and Escape keep their reasons`, () => {
    const { dialog, log, fire, flush } = demo(page);
    fire("pointerdown");
    dialog.open = false; // light dismiss
    fire("pointerup");
    fire("close");
    flush();
    assert.match(log.textContent, /reason "backdrop"/);
    dialog.open = true;
    fire("keydown", { key: "Escape" });
    dialog.open = false;
    fire("close");
    assert.match(log.textContent, /reason "escape"/);
  });
}
