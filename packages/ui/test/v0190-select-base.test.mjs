// File: packages/ui/test/v0190-select-base.test.mjs
// Map: read components.css + components-extra.css -> the @supports (appearance: base-select) block -> the pair selector
// Regression (0.19.0 bug scan): <select class="oc-select appearance-base-select"> stayed a classic select, because
// .oc-select { appearance: none } (one class, loaded after the utilities) beat .appearance-base-select (one class).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const extra = fs.readFileSync(path.join(SRC, "components-extra.css"), "utf8");
const main = fs.readFileSync(path.join(SRC, "components.css"), "utf8");

/** The body of the first @supports block with this condition (braces counted). */
function supportsBlock(css, condition) {
  const start = css.indexOf(`@supports ${condition}`);
  assert.ok(start >= 0, `no @supports ${condition}`);
  let depth = 0;
  for (let i = css.indexOf("{", start); i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}" && --depth === 0) return css.slice(start, i + 1);
  }
  throw new Error("unclosed @supports");
}

/** Rules (selector list + body) of a block, without comments. */
function rules(block) {
  const out = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  for (const m of block.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(re)) out.push({ selectors: m[1].split(",").map((s) => s.trim()), body: m[2] });
  return out;
}

test(".oc-select still sets appearance: none with one class (the classic control everywhere)", () => {
  assert.match(main, /\.oc-select \{[^}]*appearance: none;/);
});

test(".oc-select.appearance-base-select gets appearance: base-select with two classes, so it beats .oc-select", () => {
  const block = rules(supportsBlock(extra, "(appearance: base-select)"));
  const base = block.find((r) => r.selectors.includes(".oc-select.appearance-base-select") && /appearance:\s*base-select/.test(r.body));
  assert.ok(base, "no .oc-select.appearance-base-select { appearance: base-select } inside @supports (appearance: base-select)");
  const row = block.find((r) => r.selectors.includes(".oc-select.appearance-base-select") && /display:\s*flex/.test(r.body));
  assert.ok(row && /background-image:\s*none/.test(row.body), "the pair drops the drawn chevron and keeps the one-row layout");
  assert.ok(block.some((r) => r.selectors.includes(".oc-select.appearance-base-select::picker-icon")), "the picker icon sits at the end");
});
