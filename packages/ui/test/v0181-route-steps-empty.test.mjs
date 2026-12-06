// File: packages/ui/test/v0181-route-steps-empty.test.mjs
// Map: route-steps snippet (the same script as the Blade block) in jsdom -> remove every step -> "No steps yet." ->
//      add a step with your own script -> the empty line hides again and later shows the search text, not "No steps yet."
// Regression (0.18.1 bugscan): after "all removed" the empty line kept "No steps yet." for steps added later on the client.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const snippet = (await fs.readFile(path.resolve(here, "../../blocks/blocks/route-steps.html"), "utf8")).replace(/\r\n/g, "\n");

async function page() {
  const { JSDOM } = await import("jsdom");
  const win = new JSDOM(`<!doctype html><html><body>${snippet}</body></html>`, { url: "https://example.test/", runScripts: "dangerously" }).window;
  return win;
}

const tick = (win) => new Promise((r) => win.setTimeout(r, 0));

test("route-steps: the empty line follows rows that your own script adds after everything was removed", async () => {
  const win = await page();
  const doc = win.document;
  const root = doc.querySelector(".oc-block-route-steps");
  const list = root.querySelector(".oc-block-route-steps-list");
  const empty = root.querySelector(".oc-block-route-steps-empty");
  assert.equal(empty.dataset.emptyText, "No step matches your search.");
  const template = list.children[0].cloneNode(true);
  // remove every step with its own menu button
  while (list.children.length) list.children[0].querySelector('[data-action="remove"]').click();
  await tick(win);
  assert.equal(empty.hidden, false);
  assert.equal(empty.textContent, "No steps yet.");
  // your own script adds a step
  list.append(template);
  await tick(win);
  assert.equal(empty.hidden, true, "the empty line hides once there is a step again");
  // a search without a match shows the search text, not "No steps yet."
  const search = root.querySelector(".oc-block-route-steps-search");
  search.value = "zzz-no-match";
  search.dispatchEvent(new win.Event("input", { bubbles: true }));
  assert.equal(empty.hidden, false);
  assert.equal(empty.textContent, "No step matches your search.");
  win.close();
});
