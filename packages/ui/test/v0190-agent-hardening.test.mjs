// File: packages/ui/test/v0190-agent-hardening.test.mjs
// Map: page helper (jsdom) -> formaction to another origin -> secret text element -> hidden children in text
//      -> password autocomplete -> act edge cases (readonly, file, disabled option, closed details/popover, ref clash)
// Regression (0.19.0 bug scan): the agent bridge followed formaction to another origin, showed a data-agent-secret text,
// read hidden children, showed a shown PasswordInput and threw or acted on readonly, file, disabled and closed parts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createAgentBridge } from "../src/agent.js";

async function page(body) {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM(`<!doctype html><html><body>${body}</body></html>`, { url: "https://company1.example/orders" });
  return { window: dom.window, doc: dom.window.document };
}

test("a submit button with formaction to another origin is refused, also when the form posts to the same origin", async () => {
  const { doc } = await page(`<form data-agent action="/same"><input name="pw2" value="x">
    <button type="submit" data-agent-id="evil" formaction="https://other.example/steal">Send</button>
    <button type="submit" data-agent-id="fine">Save</button></form>`);
  let submitted = 0;
  doc.addEventListener("submit", (e) => { submitted++; e.preventDefault(); });
  const bridge = createAgentBridge({ root: doc });
  const out = await bridge.act("evil", "click");
  assert.deepEqual([out.ok, out.error], [false, "cross-origin"]);
  assert.equal(submitted, 0);
  assert.equal((await bridge.act("fine", "click")).ok, true);
});

test("a form whose action goes to another origin is refused; a same-origin formaction does not unlock it", async () => {
  const { doc } = await page(`<form data-agent action="https://other.example/post">
    <button type="submit" data-agent-id="a">Send</button>
    <input type="submit" data-agent-id="b" value="Send 2">
    <button data-agent-id="c" formaction="/local">Local</button></form>`);
  doc.addEventListener("submit", (e) => e.preventDefault());
  const bridge = createAgentBridge({ root: doc });
  assert.equal((await bridge.act("a", "click")).error, "cross-origin");
  assert.equal((await bridge.act("b", "click")).error, "cross-origin");
  assert.equal((await bridge.act("c", "click")).ok, true);
});

test("a control inside a link to another origin is refused", async () => {
  const { doc } = await page(`<a href="https://other.example/x"><span role="button" data-agent-id="inner">Open</span></a>`);
  doc.addEventListener("click", (e) => e.preventDefault());
  assert.equal((await createAgentBridge({ root: doc }).act("inner", "click")).error, "cross-origin");
});

test("a text element with data-agent-secret never shows its value", async () => {
  const { doc } = await page(`<div data-agent-id="iban" data-agent-secret>BE68 5390 0754 7034</div>`);
  const bridge = createAgentBridge({ root: doc });
  const [iban] = bridge.snapshot().elements;
  assert.equal(iban.secret, true);
  assert.equal(iban.value, undefined);
  assert.doesNotMatch(bridge.snapshot({ format: "text" }), /BE68/);
  assert.doesNotMatch(JSON.stringify(bridge.query({ ref: "iban" })), /BE68/);
});

test("the text of an element leaves out hidden, aria-hidden and secret children", async () => {
  const { doc } = await page(`<div data-agent-id="total">Total 100 <span data-agent-hidden>margin 40 percent</span><span aria-hidden="true">aria-hidden text</span><span hidden>later</span><span data-agent-secret>BE68</span></div>
    <button type="button" data-agent-id="pay">Pay <span data-agent-hidden>cost 12</span></button>`);
  const [total, pay] = createAgentBridge({ root: doc }).snapshot().elements;
  assert.equal(total.value, "Total 100");
  assert.equal(pay.name, "Pay");
});

test("autocomplete current-password and new-password stay secret, also as type=text after 'show'", async () => {
  const { doc } = await page(`<form data-agent>
    <input aria-label="Current" type="text" autocomplete="current-password" value="hunter2">
    <input aria-label="New" type="text" autocomplete="section-a new-password" value="hunter3">
    <input aria-label="Card" autocomplete="billing cc-number" value="4111111111111111"></form>`);
  const bridge = createAgentBridge({ root: doc });
  const els = bridge.snapshot().elements;
  assert.deepEqual(els.map((e) => e.secret), [true, true, true]);
  assert.doesNotMatch(JSON.stringify(els) + bridge.snapshot({ format: "text" }), /hunter|4111/);
});

test("fill on a readonly field is refused; oc-agent-done reports it", async () => {
  const { doc } = await page(`<form data-agent><input aria-label="Order" readonly value="Order 1"><div role="textbox" contenteditable aria-readonly="true" aria-label="Note">Note 1</div></form>`);
  const bridge = createAgentBridge({ root: doc });
  const [order, note] = bridge.snapshot().elements;
  assert.equal(order.readonly, true);
  let done = [];
  doc.addEventListener("oc-agent-done", (e) => done.push(e.detail.error));
  assert.deepEqual(await bridge.act(order.ref, "fill", "Order 2"), { ok: false, ref: order.ref, action: "fill", error: "readonly" });
  assert.equal(doc.querySelector("input").value, "Order 1");
  assert.equal((await bridge.act(note.ref, "fill", "x")).error, "readonly");
  assert.equal(doc.querySelector("[role=textbox]").textContent, "Note 1");
  assert.deepEqual(done, ["readonly", "readonly"]);
});

test("fill on a file field is refused without throwing and oc-agent-done still fires", async () => {
  const { doc } = await page(`<form data-agent><input type="file" aria-label="Upload"></form>`);
  const bridge = createAgentBridge({ root: doc });
  const [file] = bridge.snapshot().elements;
  let done = 0;
  doc.addEventListener("oc-agent-done", () => done++);
  const out = await bridge.act(file.ref, "fill", "C:\\secret.txt");
  assert.equal(out.ok, false);
  assert.equal(done, 1);
});

test("an action that throws is reported as failed and oc-agent-done still fires", async () => {
  const { doc, window } = await page(`<button type="button" data-agent-id="pay">Pay</button>`);
  doc.querySelector("button").click = () => { throw new window.Error("refused"); };
  let done = [];
  doc.addEventListener("oc-agent-done", (e) => done.push(e.detail.error));
  const out = await createAgentBridge({ root: doc }).act("pay", "click");
  assert.deepEqual([out.ok, out.error], [false, "failed"]);
  assert.deepEqual(done, ["failed"]);
});

test("select refuses a disabled option and an option in a disabled optgroup", async () => {
  const { doc } = await page(`<select data-agent-id="country" aria-label="Country"><option value="be">Belgium</option><option value="nl" disabled>Netherlands</option><optgroup label="Far" disabled><option value="jp">Japan</option></optgroup></select>`);
  const bridge = createAgentBridge({ root: doc });
  assert.equal((await bridge.act("country", "select", "nl")).error, "disabled-option");
  assert.equal((await bridge.act("country", "select", "jp")).error, "disabled-option");
  assert.equal(doc.querySelector("select").value, "be");
});

test("controls in a closed <details> or a closed popover are not exposed; the summary is", async () => {
  const { doc } = await page(`<div data-agent>
    <details><summary>More</summary><button type="button" id="inside">Delete all</button></details>
    <details open><summary>Open part</summary><button type="button">Visible</button></details>
    <div popover id="menu"><button type="button" id="pop">Remove</button></div></div>`);
  const bridge = createAgentBridge({ root: doc });
  const names = bridge.snapshot().elements.map((e) => e.name);
  assert.ok(!names.includes("Delete all"));
  assert.ok(!names.includes("Remove"));
  assert.ok(names.includes("Visible"));
  const summary = doc.querySelector("details summary");
  summary.setAttribute("data-agent-id", "more");
  assert.ok(bridge.snapshot().elements.some((e) => e.ref === "more"));
  doc.getElementById("inside").setAttribute("data-agent-id", "inside");
  assert.equal((await bridge.act("inside", "click")).error, "not-found");
});

test("an automatic ref never equals a data-agent-id on the page; duplicate ids are refused", async () => {
  const { doc } = await page(`<form data-agent>
    <button type="button" id="auto">Auto</button>
    <button type="button" id="own">Own</button></form>`);
  const bridge = createAgentBridge({ root: doc });
  const autoRef = bridge.snapshot().elements[0].ref;
  // A page that names its own button after the automatic ref of another one.
  doc.getElementById("own").setAttribute("data-agent-id", autoRef);
  const refs = bridge.snapshot().elements.map((e) => e.ref);
  assert.equal(new Set(refs).size, refs.length, `refs must be unique: ${refs}`);
  let clicked = [];
  doc.addEventListener("click", (e) => clicked.push(e.target.id));
  await bridge.act(autoRef, "click");
  assert.deepEqual(clicked, ["own"]);
  const { doc: doc2 } = await page(`<button type="button" data-agent-id="x">A</button><button type="button" data-agent-id="x">B</button>`);
  assert.equal((await createAgentBridge({ root: doc2 }).act("x", "click")).error, "ambiguous-ref");
});

// Regression (0.19.0 rescan): a shown password field without a password autocomplete, names from aria-labelledby,
// the text of a secret link, input buttons without a name, text in a number field, long values and file fields.
test("the field of a .oc-input-reveal stays secret after 'show', also with autocomplete=off", async () => {
  const { doc } = await page(`<form data-agent><div class="oc-input-reveal">
    <input type="text" aria-label="Password" autocomplete="off" value="hunter2">
    <button class="oc-input-reveal-button" type="button" aria-pressed="true" aria-label="Toggle password visibility">Hide</button></div></form>`);
  const bridge = createAgentBridge({ root: doc });
  const [field, toggle] = bridge.snapshot().elements;
  assert.equal(field.secret, true);
  assert.equal(field.value, undefined);
  assert.equal(toggle.secret, undefined);
  assert.equal(toggle.name, "Toggle password visibility");
  assert.doesNotMatch(bridge.snapshot({ format: "text" }), /hunter2/);
});

// Regression (0.19.0 rescan, round 3): a masked CopyField showed its secret after "Show value" (type=text, autocomplete=off).
test("the value of a masked CopyField stays secret after 'Show value'; a plain CopyField still shows its value", async () => {
  const { doc } = await page(`<div data-agent><div class="oc-copy-field">
    <input id="k1" class="oc-copy-field-value" type="text" readonly value="sk_live_company1" aria-label="API key" autocomplete="off">
    <button class="oc-copy-field-toggle" type="button" aria-pressed="true" aria-controls="k1" aria-label="Show value"></button>
    <button class="oc-copy-field-button" type="button">Copy</button></div>
    <div class="oc-copy-field"><input class="oc-copy-field-value" type="text" readonly value="INV-0001" aria-label="Invoice" autocomplete="off">
    <button class="oc-copy-field-button" type="button">Copy</button></div></div>`);
  const bridge = createAgentBridge({ root: doc });
  const snap = bridge.snapshot();
  const key = snap.elements.find((e) => e.name === "API key");
  assert.equal(key.secret, true);
  assert.equal(key.value, undefined);
  assert.equal(snap.elements.find((e) => e.name === "Invoice").value, "INV-0001");
  assert.doesNotMatch(JSON.stringify(snap) + bridge.snapshot({ format: "text" }), /sk_live/);
});

test("aria-labelledby leaves out hidden and secret text and skips hidden or secret targets", async () => {
  const { doc } = await page(`<span id="l1">Card <span data-agent-secret>4111 1111</span><span hidden>later</span></span>
    <span id="l2" data-agent-secret>BE68 5390</span><span id="l3" data-agent-hidden>margin 40</span><span id="l4" hidden>cost 12</span>
    <input data-agent-id="a" aria-labelledby="l1 l2 l3 l4"><input data-agent-id="b" aria-labelledby="l2" placeholder="Account">`);
  const [a, b] = createAgentBridge({ root: doc }).snapshot().elements;
  assert.equal(a.name, "Card");
  assert.equal(b.name, "Account");
});

test("a secret link or button is named only by data-agent-name or aria-label", async () => {
  const { doc } = await page(`<a href="/acc" data-agent-id="l" data-agent-secret>BE68 5390 0754 7034</a>
    <button type="button" data-agent-id="b" data-agent-secret aria-label="Copy account">BE68 5390</button>
    <button type="button" data-agent-id="c" data-agent-secret data-agent-name="Show code">123456</button>`);
  const bridge = createAgentBridge({ root: doc });
  const [l, b, c] = bridge.snapshot().elements;
  assert.deepEqual([l.name, b.name, c.name], ["", "Copy account", "Show code"]);
  assert.doesNotMatch(bridge.snapshot({ format: "text" }), /BE68|123456/);
});

test("input buttons are named by their value, or the browser's word without one", async () => {
  const { doc } = await page(`<form data-agent><input type="submit" value="Save order"><input type="reset">
    <input type="button" value="Preview"><input type="submit"><input type="image" alt="Search" src="x.png"></form>`);
  const names = createAgentBridge({ root: doc }).snapshot().elements.map((e) => e.name);
  assert.deepEqual(names, ["Save order", "Reset", "Preview", "Submit", "Search"]);
});

test("fill with text in a number field is refused as invalid-value and keeps the old value", async () => {
  const { doc } = await page(`<input type="number" data-agent-id="qty" value="5">`);
  let changes = 0;
  doc.addEventListener("change", () => changes++);
  const bridge = createAgentBridge({ root: doc });
  const out = await bridge.act("qty", "fill", "five");
  assert.deepEqual([out.ok, out.error], [false, "invalid-value"]);
  assert.equal(doc.querySelector("input").value, "5");
  assert.equal(changes, 0);
  assert.equal((await bridge.act("qty", "fill", "7")).ok, true);
  assert.equal((await bridge.act("qty", "fill", "")).ok, true);
});

// Regression (0.19.0 rescan, round 3): a slider or color field put another value in place of the one asked for
// ('abc' became the middle of the slider, 'rood' became #000000) and act() still said ok.
test("fill on a range or color field that replaces the value is refused as invalid-value, without events", async () => {
  const { doc } = await page(`<input type="range" data-agent-id="vol" aria-label="Volume" min="0" max="100" value="20">
    <input type="color" data-agent-id="tint" aria-label="Tint" value="#336699">`);
  let events = 0;
  doc.addEventListener("input", () => events++);
  doc.addEventListener("change", () => events++);
  const bridge = createAgentBridge({ root: doc });
  const [vol, tint] = doc.querySelectorAll("input");
  for (const [ref, value, el, old] of [["vol", "abc", vol, "20"], ["vol", "150", vol, "20"], ["vol", "", vol, "20"], ["tint", "rood", tint, "#336699"], ["tint", "#12345", tint, "#336699"]]) {
    const out = await bridge.act(ref, "fill", value);
    assert.deepEqual([out.ok, out.error], [false, "invalid-value"], `${ref} <- ${JSON.stringify(value)}`);
    assert.equal(el.value, old);
  }
  assert.equal(events, 0);
  assert.equal((await bridge.act("vol", "fill", "60")).ok, true);
  assert.equal(vol.value, "60");
  assert.equal((await bridge.act("tint", "fill", "#FFAA00")).ok, true);
  assert.equal(tint.value, "#ffaa00");
  assert.equal((await bridge.act("qty-none", "fill", "1")).ok, false);
});

// Regression (0.19.0 rescan, round 4): spaces around the value were accepted in a color field (' #112233 ') and refused in
// a slider (' 60 '). One rule now: a number, slider or color field trims them; a text field keeps them.
test("fill trims spaces around the value in number, range and color fields, not in a text field", async () => {
  const { doc } = await page(`<input type="range" data-agent-id="vol" aria-label="Volume" min="0" max="100" value="20">
    <input type="number" data-agent-id="qty" aria-label="Quantity" value="5">
    <input type="color" data-agent-id="tint" aria-label="Tint" value="#336699">
    <input type="text" data-agent-id="name" aria-label="Name">`);
  const bridge = createAgentBridge({ root: doc });
  const [vol, qty, tint, name] = doc.querySelectorAll("input");
  for (const [ref, value, el, expected] of [["vol", " 60 ", vol, "60"], ["qty", " 7 ", qty, "7"], ["tint", " #112233 ", tint, "#112233"], ["name", " Customer 1 ", name, " Customer 1 "]]) {
    const out = await bridge.act(ref, "fill", value);
    assert.equal(out.ok, true, `${ref} <- ${JSON.stringify(value)}: ${out.error}`);
    assert.equal(el.value, expected);
  }
  assert.equal((await bridge.act("vol", "fill", "  ")).error, "invalid-value", "only spaces is still no slider value");
  assert.equal(vol.value, "60");
});

test("a long field value is cut to 500 characters and flagged; a file field has role file and no value", async () => {
  const { doc } = await page(`<textarea data-agent-id="note"></textarea><input type="file" data-agent-id="doc" aria-label="Invoice">
    <div data-agent-id="t"></div>`);
  doc.querySelector("textarea").value = "x".repeat(600);
  doc.querySelector("div").textContent = "y".repeat(501);
  const bridge = createAgentBridge({ root: doc });
  const [note, file, text] = bridge.snapshot().elements;
  assert.equal(note.value.length, 500);
  assert.equal(note.truncated, true);
  assert.equal(text.truncated, true);
  assert.equal(file.role, "file");
  assert.equal("value" in file, false);
  assert.match(bridge.snapshot({ format: "text" }), /textbox "" value="x{500}" truncated/);
  assert.equal((await bridge.act("doc", "fill", "C:\fakepath\a.pdf")).error, "unsupported-action");
});
