// File: packages/ui/test/v0190-command-demo.test.mjs
// Map: the plain HTML script of the command demo "select and query details" in a stand-in document
// Regression (0.19.0 rescan): the demo promised a combobox (role, aria-controls) but arrow down + Enter did nothing,
// and with "No results found." the group label "Customers" stayed on screen.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SOURCE = fs.readFileSync(path.join(ROOT, "apps/site/src/content/ui/components/command.html"), "utf8");

function element({ id = "", text = "", attrs = {}, hidden = false } = {}) {
  const listeners = {};
  const attributes = { ...attrs };
  return {
    id, textContent: text, hidden, listeners,
    getAttribute: (name) => (name in attributes ? attributes[name] : null),
    setAttribute: (name, value) => { attributes[name] = String(value); },
    removeAttribute: (name) => { delete attributes[name]; },
    addEventListener(type, fn) { (listeners[type] ??= []).push(fn); },
    fire(type, event = {}) {
      const e = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...event };
      for (const fn of listeners[type] ?? []) fn(e);
      return e;
    },
  };
}

function demo() {
  const script = [...SOURCE.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((s) => s.includes('"oc-command-why"'));
  assert.ok(script, "demo script");
  const input = element({ attrs: { "aria-activedescendant": "oc-command-why-1" } });
  input.value = "";
  const items = [1, 2, 3].map((n) => element({ id: `oc-command-why-${n}`, text: `Customer ${n}`, attrs: { "aria-selected": String(n === 1) } }));
  const label = element({ text: "Customers" });
  const empty = element({ hidden: true });
  const log = element();
  const command = {
    querySelector: (sel) => ({ ".oc-command-input": input, ".oc-command-group-label": label, ".oc-command-empty": empty })[sel] ?? null,
    querySelectorAll: (sel) => (sel === ".oc-command-item" ? items : []),
  };
  vm.runInNewContext(script, { document: { getElementById: (id) => (id === "oc-command-why" ? command : id === "oc-command-why-log" ? log : null) } });
  return { input, items, label, empty, log };
}

test("the combobox in the markup points at its active row", () => {
  assert.match(SOURCE, /<input class="oc-command-input"[^>]*aria-controls="oc-command-why-list"[^>]*aria-activedescendant="oc-command-why-1"/);
});

test("arrow keys move the active row and Enter selects it", () => {
  const { input, items, log } = demo();
  assert.equal(input.fire("keydown", { key: "ArrowDown" }).defaultPrevented, true);
  assert.equal(input.getAttribute("aria-activedescendant"), "oc-command-why-2");
  assert.equal(items[1].getAttribute("aria-selected"), "true");
  assert.equal(items[0].getAttribute("aria-selected"), "false");
  input.fire("keydown", { key: "Enter" });
  assert.equal(log.textContent, 'select: "Customer 2", reason "select", source "user"');
  input.fire("keydown", { key: "ArrowUp" });
  input.fire("keydown", { key: "ArrowUp" });
  assert.equal(input.getAttribute("aria-activedescendant"), "oc-command-why-3", "wraps to the last row");
});

test("no results: the group label hides with the rows; a match makes the first row active", () => {
  const { input, label, empty } = demo();
  input.value = "zzz";
  input.fire("input");
  assert.equal(label.hidden, true);
  assert.equal(empty.hidden, false);
  assert.equal(input.getAttribute("aria-activedescendant"), null);
  input.value = "3";
  input.fire("input");
  assert.equal(label.hidden, false);
  assert.equal(empty.hidden, true);
  assert.equal(input.getAttribute("aria-activedescendant"), "oc-command-why-3");
});
