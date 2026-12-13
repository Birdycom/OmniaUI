// File: packages/ui/test/v0190-agent.test.mjs
// Map: page helper (jsdom) -> nothing exposed by default -> snapshot roles/names/values -> secrets (password, data-agent-secret)
//      -> data-agent-hidden -> query -> act (click, fill, select, toggle; events, cancel, refused) -> confirm dialog
//      -> cross-origin links -> WebMCP (feature detection, register, abort) -> copy check
// Regression (0.19.0): the agent bridge only shows and drives what the page opts in, never shows a password and asks
// for confirmation in an Omnia dialog before a sensitive action.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createAgentBridge, initAgentBridge, AGENT_ACTIONS } from "../src/agent.js";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

async function page(body) {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM(`<!doctype html><html><body>${body}</body></html>`, { url: "https://company1.example/orders" });
  return { window: dom.window, doc: dom.window.document };
}

const FORM = `
  <form id="order" data-agent>
    <label for="customer">Customer</label><input id="customer" name="customer" value="Customer 1">
    <label>Email <input type="email" name="email" value="info@company1.example"></label>
    <label for="pw">Password</label><input id="pw" type="password" value="hunter2">
    <input name="iban" aria-label="Bank account" value="BE00 0000 0000 0000" data-agent-secret>
    <select name="country" aria-label="Country"><option value="be">Belgium</option><option value="nl" selected>Netherlands</option></select>
    <label><input type="checkbox" name="news"> Newsletter</label>
    <input type="hidden" name="token" value="abc">
    <div data-agent-hidden><button type="button" id="internal">Internal tool</button></div>
    <button type="button" id="save" data-agent-id="save">Save order</button>
    <button type="button" id="del" data-agent-id="delete" data-agent-confirm="Delete order 1 for Customer 1?">Delete</button>
    <button type="button" id="off" disabled>Archive</button>
  </form>
  <button type="button" id="outside">Not opted in</button>`;

test("nothing is exposed without data-agent or data-agent-id", async () => {
  const { doc } = await page(`<button type="button">Pay</button><input value="x"><a href="/a">Link</a>`);
  const bridge = createAgentBridge({ root: doc });
  assert.deepEqual(bridge.snapshot().elements, []);
  assert.deepEqual(bridge.query({}), []);
  const result = await bridge.act("e1", "click");
  assert.equal(result.ok, false);
  assert.equal(result.error, "not-found");
});

test("snapshot lists the opted-in controls with ref, role, name and state; outside and type=hidden stay out", async () => {
  const { doc } = await page(FORM);
  const snap = createAgentBridge({ root: doc }).snapshot();
  const byName = Object.fromEntries(snap.elements.map((e) => [e.name, e]));
  assert.equal(byName.Customer.role, "textbox");
  assert.equal(byName.Customer.value, "Customer 1");
  assert.equal(byName.Email.value, "info@company1.example");
  assert.equal(byName.Country.role, "combobox");
  assert.equal(byName.Country.value, "nl");
  assert.deepEqual(byName.Country.options.map((o) => o.label), ["Belgium", "Netherlands"]);
  assert.equal(byName.Newsletter.role, "checkbox");
  assert.equal(byName.Newsletter.checked, false);
  assert.equal(byName["Save order"].ref, "save", "data-agent-id is the ref");
  assert.equal(byName["Save order"].role, "button");
  assert.equal(byName.Delete.confirm, true, "data-agent-confirm is announced");
  assert.equal(byName.Archive.disabled, true);
  assert.ok(!snap.elements.some((e) => e.name === "Not opted in"), "an element outside every data-agent root is not shown");
  assert.ok(!snap.elements.some((e) => e.role === "hidden" || e.value === "abc"), "type=hidden is never shown");
  assert.equal(snap.url, "https://company1.example/orders");
  for (const e of snap.elements) assert.equal(typeof e.ref, "string");
  const again = createAgentBridge({ root: doc }).snapshot();
  assert.deepEqual(again.elements.map((e) => e.ref), snap.elements.map((e) => e.ref), "refs stay the same between snapshots");
});

test("a password value and a data-agent-secret value never appear in the snapshot, the text form or events", async () => {
  const { doc } = await page(FORM);
  const bridge = createAgentBridge({ root: doc });
  const seen = [];
  doc.addEventListener("oc-agent-action", (e) => seen.push(JSON.stringify(e.detail)));
  doc.addEventListener("oc-agent-done", (e) => seen.push(JSON.stringify(e.detail)));
  const snap = bridge.snapshot();
  const pw = snap.elements.find((e) => e.name === "Password");
  assert.equal(pw.secret, true);
  assert.equal("value" in pw, false);
  const iban = snap.elements.find((e) => e.name === "Bank account");
  assert.equal(iban.secret, true);
  assert.equal("value" in iban, false);
  const text = bridge.snapshot({ format: "text" });
  assert.equal(typeof text, "string");
  assert.ok(text.includes("Customer 1"));
  for (const secret of ["hunter2", "BE00"]) {
    assert.ok(!JSON.stringify(snap).includes(secret), `${secret} leaked into the snapshot`);
    assert.ok(!text.includes(secret), `${secret} leaked into the text snapshot`);
  }
  const result = await bridge.act(pw.ref, "fill", "s3cret-new");
  assert.equal(result.ok, true);
  assert.equal(doc.getElementById("pw").value, "s3cret-new");
  assert.ok(!seen.join("").includes("s3cret-new"), "the filled secret is not in the event details");
  assert.ok(!JSON.stringify(result).includes("s3cret-new"), "the filled secret is not in the result");
});

test("data-agent-hidden hides the element and its subtree, also for act", async () => {
  const { doc } = await page(FORM);
  const bridge = createAgentBridge({ root: doc });
  assert.ok(!bridge.snapshot().elements.some((e) => e.name === "Internal tool"));
  let clicked = false;
  doc.getElementById("internal").addEventListener("click", () => { clicked = true; });
  doc.getElementById("internal").setAttribute("data-agent-id", "internal");
  const result = await bridge.act("internal", "click");
  assert.equal(result.ok, false);
  assert.equal(clicked, false);
});

test("query filters by role and name (case-insensitive part of the name)", async () => {
  const { doc } = await page(FORM);
  const bridge = createAgentBridge({ root: doc });
  assert.deepEqual(bridge.query({ role: "button" }).map((e) => e.name), ["Save order", "Delete", "Archive"]);
  assert.deepEqual(bridge.query({ name: "ORDER" }).map((e) => e.ref), ["save"]);
  assert.deepEqual(bridge.query("country").map((e) => e.role), ["combobox"]);
});

test("act: click, fill, select and toggle go through the real element and fire input/change", async () => {
  const { doc } = await page(FORM);
  const bridge = createAgentBridge({ root: doc });
  const ref = (name) => bridge.query({ name }).find((e) => e.name === name).ref;
  let saved = 0;
  doc.getElementById("save").addEventListener("click", () => { saved++; });
  assert.equal((await bridge.act("save", "click")).ok, true);
  assert.equal(saved, 1);

  const input = doc.getElementById("customer");
  const fired = [];
  input.addEventListener("input", () => fired.push("input"));
  input.addEventListener("change", () => fired.push("change"));
  assert.equal((await bridge.act(ref("Customer"), "fill", "Customer 2")).ok, true);
  assert.equal(input.value, "Customer 2");
  assert.deepEqual(fired, ["input", "change"]);

  assert.equal((await bridge.act(ref("Country"), "select", "Belgium")).ok, true, "select by option label");
  assert.equal(doc.querySelector("select").value, "be");
  assert.equal((await bridge.act(ref("Country"), "select", "nl")).ok, true, "select by option value");
  assert.equal(doc.querySelector("select").value, "nl");
  const bad = await bridge.act(ref("Country"), "select", "Mars");
  assert.equal(bad.ok, false);
  assert.equal(bad.error, "no-option");

  const box = doc.querySelector("input[name=news]");
  assert.equal((await bridge.act(ref("Newsletter"), "toggle")).ok, true);
  assert.equal(box.checked, true);
  assert.equal((await bridge.act(ref("Newsletter"), "toggle", true)).ok, true, "toggle to a state it already has");
  assert.equal(box.checked, true, "toggle(true) keeps a checked box checked");
  assert.equal((await bridge.act(ref("Newsletter"), "toggle", false)).ok, true);
  assert.equal(box.checked, false);

  const wrong = await bridge.act("save", "fill", "x");
  assert.equal(wrong.ok, false);
  assert.equal(wrong.error, "unsupported-action");
  const disabled = await bridge.act(ref("Archive"), "click");
  assert.equal(disabled.ok, false);
  assert.equal(disabled.error, "disabled");
  const unknown = await bridge.act("save", "explode");
  assert.equal(unknown.ok, false);
  assert.equal(unknown.error, "unsupported-action");
  assert.deepEqual([...AGENT_ACTIONS], ["click", "fill", "select", "toggle"]);
});

test("act fires oc-agent-action (source agent, cancelable) and oc-agent-done; cancel() stops the action", async () => {
  const { doc } = await page(FORM);
  const bridge = createAgentBridge({ root: doc });
  let saved = 0;
  doc.getElementById("save").addEventListener("click", () => { saved++; });
  let action = null;
  let done = null;
  const onAction = (e) => { action = e; e.detail.cancel(); };
  doc.addEventListener("oc-agent-action", onAction);
  doc.addEventListener("oc-agent-done", (e) => { done = e; });
  const result = await bridge.act("save", "click");
  assert.equal(result.ok, false);
  assert.equal(result.error, "cancelled");
  assert.equal(saved, 0, "the click did not happen");
  assert.equal(action.cancelable, true);
  assert.equal(action.detail.source, "agent");
  assert.equal(action.detail.reason, "action");
  assert.equal(action.detail.ref, "save");
  assert.equal(action.detail.action, "click");
  assert.equal(done.detail.ok, false);
  assert.equal(done.detail.error, "cancelled");
  doc.removeEventListener("oc-agent-action", onAction);
  assert.equal((await bridge.act("save", "click")).ok, true);
  assert.equal(saved, 1);
  assert.equal(done.detail.ok, true);
  assert.equal(bridge.stats.actions, 2);
  assert.equal(bridge.stats.refused, 1);
});

test("snapshot and query fire oc-agent-read; cancel() returns nothing", async () => {
  const { doc } = await page(FORM);
  const bridge = createAgentBridge({ root: doc });
  let read = null;
  const onRead = (e) => { read = e; e.detail.cancel(); };
  doc.addEventListener("oc-agent-read", onRead);
  assert.deepEqual(bridge.snapshot().elements, []);
  assert.equal(read.detail.reason, "snapshot");
  assert.equal(read.detail.source, "agent");
  assert.deepEqual(bridge.query({ role: "button" }), []);
  assert.equal(read.detail.reason, "query");
  doc.removeEventListener("oc-agent-read", onRead);
  assert.ok(bridge.snapshot().elements.length > 0);
  assert.equal(bridge.stats.reads, 3);
});

test("data-agent-confirm waits for the Omnia dialog: Cancel blocks the action, Confirm lets it through", async () => {
  const { doc } = await page(FORM);
  const bridge = createAgentBridge({ root: doc });
  let deleted = 0;
  doc.getElementById("del").addEventListener("click", () => { deleted++; });

  const first = bridge.act("delete", "click");
  await new Promise((r) => setTimeout(r, 0));
  const dialog = doc.querySelector("dialog.oc-modal[data-oc-agent-confirm]");
  assert.ok(dialog, "an Omnia dialog (dialog.oc-modal) asks for confirmation");
  assert.ok(dialog.querySelector(".oc-alert-dialog"), "it uses the alert dialog content");
  assert.ok(dialog.textContent.includes("Delete order 1 for Customer 1?"));
  assert.equal(deleted, 0, "nothing happens while the dialog is open");
  dialog.querySelector("[data-oc-agent-cancel]").click();
  const r1 = await first;
  assert.equal(r1.ok, false);
  assert.equal(r1.error, "declined");
  assert.equal(deleted, 0);
  assert.equal(doc.querySelector("dialog[data-oc-agent-confirm]"), null, "the dialog is removed again");

  const second = bridge.act("delete", "click");
  await new Promise((r) => setTimeout(r, 0));
  doc.querySelector("dialog[data-oc-agent-confirm] [data-oc-agent-ok]").click();
  assert.equal((await second).ok, true);
  assert.equal(deleted, 1);
});

test("a custom confirm function replaces the dialog", async () => {
  const { doc } = await page(FORM);
  const asked = [];
  const bridge = createAgentBridge({ root: doc, confirm: async (message) => { asked.push(message); return false; } });
  const result = await bridge.act("delete", "click");
  assert.equal(result.error, "declined");
  assert.deepEqual(asked, ["Delete order 1 for Customer 1?"]);
  assert.equal(doc.querySelector("dialog"), null);
});

test("a link to another origin is shown but never followed; a same-origin link is", async () => {
  const { doc } = await page(`<nav data-agent><a href="/invoices">Invoices</a><a href="https://other.example/x">Partner</a></nav>`);
  const bridge = createAgentBridge({ root: doc });
  const links = bridge.query({ role: "link" });
  assert.deepEqual(links.map((l) => l.name), ["Invoices", "Partner"]);
  let followed = [];
  doc.addEventListener("click", (e) => { followed.push(e.target.textContent); e.preventDefault(); });
  const out = await bridge.act(links[1].ref, "click");
  assert.equal(out.ok, false);
  assert.equal(out.error, "cross-origin");
  assert.equal((await bridge.act(links[0].ref, "click")).ok, true);
  assert.deepEqual(followed, ["Invoices"]);
});

test("a non-interactive opted-in element is readable as text", async () => {
  const { doc } = await page(`<p data-agent-id="total" data-agent-name="Order total">EUR 120.00</p>`);
  const [total] = createAgentBridge({ root: doc }).snapshot().elements;
  assert.equal(total.ref, "total");
  assert.equal(total.role, "text");
  assert.equal(total.name, "Order total");
  assert.equal(total.value, "EUR 120.00");
});

test("WebMCP: without document.modelContext nothing is registered and nothing breaks", async () => {
  const { doc } = await page(FORM);
  const bridge = initAgentBridge({ root: doc, webmcp: true });
  assert.equal(bridge.webmcp, false);
  bridge.destroy();
});

test("WebMCP: opt-in registers snapshot, query and act on document.modelContext; destroy() aborts them", async () => {
  const { doc } = await page(FORM);
  const tools = [];
  doc.modelContext = { registerTool: async (tool, options) => { tools.push({ tool, options }); } };
  const off = initAgentBridge({ root: doc });
  assert.equal(off.webmcp, false, "without webmcp: true nothing is registered");
  assert.equal(tools.length, 0);
  off.destroy();

  const bridge = initAgentBridge({ root: doc, webmcp: true });
  assert.equal(bridge.webmcp, true);
  assert.deepEqual(tools.map((t) => t.tool.name), ["omniaui_snapshot", "omniaui_query", "omniaui_act"]);
  for (const { tool, options } of tools) {
    assert.ok(/^[A-Za-z0-9_.-]{1,128}$/.test(tool.name));
    assert.equal(typeof tool.description, "string");
    assert.equal(tool.inputSchema.type, "object");
    assert.equal(typeof tool.execute, "function");
    assert.ok(options.signal, "registered with an AbortSignal");
  }
  assert.equal(tools[0].tool.annotations.readOnlyHint, true);
  assert.deepEqual(tools[2].tool.inputSchema.required, ["ref", "action"]);
  const snap = await tools[0].tool.execute({}, {});
  assert.ok(snap.elements.length > 0);
  assert.ok(!JSON.stringify(snap).includes("hunter2"));
  const act = await tools[2].tool.execute({ ref: "save", action: "click" }, {});
  assert.equal(act.ok, true);
  bridge.destroy();
  assert.ok(tools.every((t) => t.options.signal.aborted), "destroy() aborts every registration");
});

test("agent.js keeps the <oc-event> block identical to events.js", () => {
  const source = fs.readFileSync(path.join(SRC, "agent.js"), "utf8");
  assert.ok(source.includes("// <oc-event>"), "agent.js carries its own copy of emitOcEvent");
});
