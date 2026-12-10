// File: packages/ui/test/v0190-events.test.mjs
// Map: emitOcEvent detail (reason, source, cancel()) -> cancelable vs. not -> frozen lists -> copy check
//      -> jsdom: back-link, menu, sidebar, tabs (reason/source/cancel() in the real scripts)
// Regression (0.19.0): every oc-* event of the scripts carries detail.reason, detail.source and detail.cancel().
// The first tests need no jsdom: Node's own EventTarget/CustomEvent are enough (the helper falls back to globalThis
// without ownerDocument); the tests at the bottom run the real scripts in a jsdom window.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { emitOcEvent, OC_EVENT_SOURCES, OC_EVENT_REASONS } from "../src/events.js";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

test("detail carries reason, source and the given keys; defaults are reason \"change\", source \"user\"", () => {
  const target = new EventTarget();
  let seen = null;
  target.addEventListener("oc-test", (e) => { seen = e; });
  const event = emitOcEvent(target, "oc-test", { foo: 42 });
  assert.equal(event, seen, "dispatchEvent result is the same event the listener saw");
  assert.equal(seen.detail.reason, "change");
  assert.equal(seen.detail.source, "user");
  assert.equal(seen.detail.foo, 42);
  assert.equal(typeof seen.detail.cancel, "function");
  assert.equal(seen.bubbles, true, "bubbles defaults to true");
});

test("an existing detail key wins over the option default", () => {
  const target = new EventTarget();
  let seen = null;
  target.addEventListener("oc-test", (e) => { seen = e; });
  emitOcEvent(target, "oc-test", { reason: "size" }, { reason: "invalid" });
  assert.equal(seen.detail.reason, "size");
});

test("cancel() on a cancelable event sets defaultPrevented", () => {
  const target = new EventTarget();
  target.addEventListener("oc-test", (e) => e.detail.cancel());
  const event = emitOcEvent(target, "oc-test", null, { cancelable: true });
  assert.equal(event.defaultPrevented, true);
});

test("cancel() on a non-cancelable event does nothing and warns once", () => {
  const target = new EventTarget();
  target.addEventListener("oc-test", (e) => e.detail.cancel());
  const realWarn = console.warn;
  let warns = 0;
  try {
    console.warn = () => { warns += 1; };
    const event = emitOcEvent(target, "oc-test", null, { cancelable: false });
    assert.equal(event.defaultPrevented, false);
    assert.equal(warns, 1, "console.warn called exactly once");
  } finally {
    console.warn = realWarn;
  }
});

test("OC_EVENT_SOURCES and OC_EVENT_REASONS are frozen lists without duplicates", () => {
  assert.deepEqual([...OC_EVENT_SOURCES], ["user", "api", "system", "agent"]);
  assert.equal(new Set(OC_EVENT_SOURCES).size, OC_EVENT_SOURCES.length, "duplicate in OC_EVENT_SOURCES");
  assert.equal(new Set(OC_EVENT_REASONS).size, OC_EVENT_REASONS.length, "duplicate in OC_EVENT_REASONS");
});

test("every script keeps the <oc-event> block identical to events.js", () => {
  const block = (source) => {
    const start = source.indexOf("// <oc-event>");
    const end = source.indexOf("// </oc-event>");
    assert.notEqual(start, -1, "start marker missing");
    assert.notEqual(end, -1, "end marker missing");
    return source.slice(start, end + "// </oc-event>".length).replace(/\r\n/g, "\n");
  };
  const reference = block(fs.readFileSync(path.join(SRC, "events.js"), "utf8"));
  for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith(".js") && f !== "events.js")) {
    const source = fs.readFileSync(path.join(SRC, file), "utf8");
    if (!source.includes("// <oc-event>")) continue;
    assert.equal(block(source), reference, `${file}: <oc-event> block differs from events.js`);
  }
});

/* ------------------------------------------------- jsdom: the real scripts (0.19.0) */

// A jsdom page like the one in v0170-desk.test.mjs; `entries` history entries decide whether going back stays on the site.
async function page({ entries = 2 } = {}) {
  const { JSDOM } = await import("jsdom");
  const html = `<a class="oc-back-link" href="/products" data-oc-back>Back</a>`;
  const dom = new JSDOM(`<!doctype html><html><body>${html}</body></html>`, { url: "https://example.test/products/1" });
  const { window } = dom;
  for (let i = 1; i < entries; i++) window.history.pushState({}, "", `/products/1?v=${i}`);
  let backs = 0;
  window.history.back = () => { backs++; };
  const link = window.document.querySelector("a");
  // jsdom cannot navigate: note whether the script stopped the click, then stop it anyway.
  let followed = true;
  window.addEventListener("click", (e) => { followed = !e.defaultPrevented; e.preventDefault(); });
  const click = () => {
    link.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true, button: 0 }));
    return followed;
  };
  return { window, doc: window.document, link, click, backs: () => backs };
}

test("back-link: e.detail.cancel() on oc-back replaces history.back(); the click is prevented", async () => {
  const { bindBackLink } = await import("../src/back-link.js");
  const { link, click, backs } = await page({ entries: 2 });
  let seen = null;
  link.addEventListener("oc-back", (e) => { seen = e.detail; e.detail.cancel(); });
  bindBackLink(link);
  assert.equal(click(), false, "the click was prevented");
  assert.equal(backs(), 0, "history.back() was not called");
  assert.equal(seen.reason, "back");
  assert.equal(seen.source, "user");
});

test("menu: e.detail.cancel() on oc-menu-close keeps .is-open; without a listener the menu closes", async () => {
  const { closeMenuEl } = await import("../src/menu.js");
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM(`<!doctype html><html><body>
    <div class="oc-dropdown is-open" data-oc-dropdown>
      <button type="button" aria-expanded="true">Menu</button>
      <ul class="oc-dropdown-menu" role="menu"><li class="oc-dropdown-item" role="menuitem">Customer 1</li></ul>
    </div>
  </body></html>`, { url: "https://example.test/" });
  const menu = dom.window.document.querySelector(".oc-dropdown-menu");
  const box = menu.closest(".oc-dropdown");
  const trigger = box.querySelector(":scope > button");
  let seen = null;
  let cancelClose = true;
  const onCancel = (e) => { seen = e.detail; if (cancelClose) e.detail.cancel(); };
  menu.addEventListener("oc-menu-close", onCancel);
  closeMenuEl(menu, { focusTrigger: false });
  assert.ok(box.classList.contains("is-open"), "is-open stays because the event was cancelled");
  assert.equal(trigger.getAttribute("aria-expanded"), "true", "the trigger stays expanded");
  assert.equal(seen.reason, "close");
  assert.equal(seen.source, "user");
  // Without a cancelling listener the toggle-mode menu closes as before.
  cancelClose = false;
  closeMenuEl(menu, { focusTrigger: false });
  assert.ok(!box.classList.contains("is-open"), "is-open is gone without a cancelling listener");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
});

test("sidebar: the trigger fires reason \"toggle\" / source \"user\", setCollapsed() fires source \"api\"", async () => {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM(`<!doctype html><html><body>
    <div class="oc-sidebar-provider" data-oc-sidebar-provider data-oc-persist="v0190">
      <aside class="oc-sidebar"></aside>
      <main class="oc-sidebar-inset"><button type="button" data-oc-sidebar-trigger>Menu</button></main>
    </div>
  </body></html>`, { url: "https://example.test/" });
  const { window } = dom;
  // Desktop: matchMedia never matches (like the v0170 tests mock it).
  window.matchMedia = (query) => ({ media: query, matches: false, addEventListener: () => {}, removeEventListener: () => {} });
  for (const key of ["window", "document", "CustomEvent", "Event", "HTMLElement", "localStorage"]) {
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: window[key] ?? globalThis[key] });
  }
  const sidebar = await import("../src/sidebar.js");
  const root = window.document.querySelector("[data-oc-sidebar-provider]");
  const trigger = root.querySelector("[data-oc-sidebar-trigger]");
  const events = [];
  root.addEventListener("oc-sidebar-change", (e) => events.push(e.detail));
  const ctl = sidebar.bindSidebarProvider(root);
  assert.equal(root.dataset.state, "expanded");
  trigger.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(root.dataset.state, "collapsed");
  assert.equal(events.length, 1);
  assert.equal(events[0].reason, "toggle");
  assert.equal(events[0].source, "user");
  assert.equal(events[0].collapsed, true);
  // The opposite value through the controller: source "api".
  ctl.setCollapsed(false);
  assert.equal(events.length, 2);
  assert.equal(events[1].source, "api");
  assert.equal(events[1].collapsed, false);
});

test("tabs: a non-cancelable oc-tabs-change warns once on cancel() but the clicked tab stays selected", async () => {
  const { bindTabs } = await import("../src/tabs.js");
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM(`<!doctype html><html><body>
    <div class="oc-tab-list" data-oc-tabs role="tablist">
      <button role="tab" aria-selected="true" aria-controls="p1">Overview</button>
      <button role="tab" aria-selected="false" aria-controls="p2">Customers</button>
    </div>
    <div id="p1" class="oc-tab-panel is-active">Panel 1</div>
    <div id="p2" class="oc-tab-panel">Panel 2</div>
  </body></html>`, { url: "https://example.test/" });
  const { window } = dom;
  const list = window.document.querySelector("[data-oc-tabs]");
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  bindTabs(list);
  let seen = null;
  list.addEventListener("oc-tabs-change", (e) => { seen = e.detail; e.detail.cancel(); });
  const realWarn = console.warn;
  let warns = 0;
  try {
    console.warn = () => { warns += 1; };
    tabs[1].dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
  } finally {
    console.warn = realWarn;
  }
  assert.equal(warns, 1, "console.warn called exactly once");
  assert.equal(seen.reason, "select");
  assert.equal(seen.source, "user");
  assert.equal(seen.index, 1);
  assert.equal(tabs[1].getAttribute("aria-selected"), "true", "the clicked tab is selected anyway");
  assert.equal(tabs[0].getAttribute("aria-selected"), "false");
  assert.ok(window.document.getElementById("p2").classList.contains("is-active"));
});
