// File: packages/ui/test/v0190-link-tabs.test.mjs
// Map: link tabs (a.oc-tab-trigger[aria-current="page"]) look like a selected tab in the line, pill and vertical list
// Regression (0.19.0): a tab list of real links (<a class="oc-tab-trigger" href>) without JavaScript. The current page
// is marked with aria-current="page"; it must get the same look as [aria-selected="true"] in all three list variants,
// and the link must not be underlined or coloured like a link.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const css = read("components.css");
const js = read("tabs.js");

/** True when `selector` appears in a selector list (before a `{`) in the CSS source. */
function inSelectorList(source, selector) {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|\\n|,)\\s*${esc}\\s*(,|\\n|\\{|\\s*\\{)`).test(source);
}

test("line list: [aria-current=\"page\"] is a selected tab", () => {
  assert.ok(inSelectorList(css, '.oc-tab-trigger[aria-current="page"]'));
});

test("pill list: [aria-current=\"page\"] is a selected tab", () => {
  assert.ok(inSelectorList(css, '.oc-tab-list--pill .oc-tab-trigger[aria-current="page"]'));
});

test("vertical list: [aria-current=\"page\"] is a selected tab", () => {
  assert.ok(inSelectorList(css, '.oc-tab-list--vertical .oc-tab-trigger[aria-current="page"]'));
});

test("a.oc-tab-trigger has no underline and the muted text colour of a tab", () => {
  const m = css.match(/(?:^|\n)\s*a\.oc-tab-trigger\s*\{([^}]*)\}/);
  assert.ok(m, "rule not found: a.oc-tab-trigger");
  const decls = m[1].replace(/\/\*[\s\S]*?\*\//g, "").split(";").map((d) => d.trim()).filter(Boolean);
  assert.ok(decls.includes("text-decoration: none"), `text-decoration: none missing in: ${decls.join("; ")}`);
  assert.ok(decls.includes("color: var(--oc-muted-foreground)"), `muted colour missing in: ${decls.join("; ")}`);
});

test("tabs.js scrolls the current link tab into view", () => {
  assert.ok(js.includes('a[aria-current="page"]'), "tabs.js does not look for a[aria-current=\"page\"]");
});
