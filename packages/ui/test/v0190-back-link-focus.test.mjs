// File: packages/ui/test/v0190-back-link-focus.test.mjs
// Map: back-link demo "event details": preview script = HTML tab script -> run in a stand-in document -> focus
// Regression (0.19.0 rescan): "Open Customer 2 again" hid itself on click, so the focus fell back to the page body.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SOURCE = fs.readFileSync(path.join(ROOT, "apps/site/src/content/ui/components/back-link.html"), "utf8");
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

const preview = [...SOURCE.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((s) => s.includes("customer-reopen"));
const code = [...SOURCE.matchAll(/&lt;script&gt;([\s\S]*?)&lt;\/script&gt;/g)].map((m) => decode(m[1])).find((s) => s.includes("customer-reopen"));

test("preview and HTML tab run the same script", () => {
  assert.ok(preview && code);
  assert.equal(code, preview);
});

test("after 'Open Customer 2 again' the focus goes back to the back link", () => {
  const els = {};
  for (const id of ["customer-card", "customer-reopen", "back-event-log", "back-to-list"]) {
    const listeners = {};
    els[id] = { id, hidden: false, focused: false, listeners, addEventListener(type, fn) { (listeners[type] ??= []).push(fn); }, focus() { this.focused = true; } };
  }
  vm.runInNewContext(preview, { document: { getElementById: (id) => els[id] ?? null } });
  for (const fn of els["back-to-list"].listeners["oc-back"]) fn({ detail: { reason: "back", source: "user", cancel() {} }, defaultPrevented: true });
  assert.equal(els["customer-reopen"].hidden, false);
  for (const fn of els["customer-reopen"].listeners.click) fn({});
  assert.equal(els["customer-reopen"].hidden, true);
  assert.equal(els["back-to-list"].focused, true);
});
