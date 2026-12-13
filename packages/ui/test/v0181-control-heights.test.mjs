// File: packages/ui/test/v0181-control-heights.test.mjs
// Map: read the control-height tokens from components.css -> resolve calc()/var() in px -> outer height of each control
//      (line box + vertical padding + borders + wrapper padding) -> every control of one size is equally high
// Regression (0.18.1): a search field (34px) next to <Segmented size="sm"> (29px) in a list toolbar did not line up.
// The shared cause: each control had its own line height and padding (button 38, input 39, select 39, segmented 34/29,
// pill tabs 41, date field 40, quantity 36, data-table toolbar 2rem). Now one scale, --oc-control-{xs,sm,md,lg}, with the
// shared line box --oc-control-line, and every control derives its padding from it. No browser layout in node, so the
// test does the box arithmetic from the CSS source (1rem = 16px).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const css = read("components.css");
const REM = 16;

/** The declaration block of an exact selector (first match), as a map property -> value. */
function block(source, selector) {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = source.match(new RegExp(`(?:^|\\n|\\})\\s*${esc}\\s*\\{([^}]*)\\}`));
  assert.ok(m, `rule not found: ${selector}`);
  const out = {};
  for (const decl of m[1].replace(/\/\*[\s\S]*?\*\//g, "").split(";")) {
    const i = decl.indexOf(":");
    if (i > 0) out[decl.slice(0, i).trim()] = decl.slice(i + 1).trim();
  }
  return out;
}

const root = block(css, ":root");
const TOKENS = Object.fromEntries(Object.entries(root).filter(([k]) => k.startsWith("--oc-control-")));

/** px value of a length expression with rem/px, calc() and the control tokens. */
function px(expr, vars = {}) {
  let s = String(expr);
  for (let guard = 0; /var\(/.test(s) && guard < 20; guard++) {
    s = s.replace(/var\((--[\w-]+)(?:,\s*([^()]*))?\)/g, (_, name, fallback) => {
      const v = vars[name] ?? TOKENS[name] ?? fallback;
      assert.ok(v !== undefined, `unknown token ${name}`);
      return `(${v})`;
    });
  }
  s = s.replace(/calc\(/g, "(").replace(/(-?\d*\.?\d+)rem/g, (_, n) => `(${n}*${REM})`).replace(/(-?\d*\.?\d+)px/g, "($1)");
  assert.match(s, /^[\d\s.()+\-*/]+$/, `cannot evaluate ${expr}`);
  return Function(`"use strict"; return (${s});`)();
}
/** First and (optional) second value of a padding shorthand, split on top-level spaces. */
const padBlock = (shorthand) => {
  const parts = [];
  let depth = 0, cur = "";
  for (const ch of shorthand) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === " " && depth === 0) { if (cur) parts.push(cur); cur = ""; } else cur += ch;
  }
  if (cur) parts.push(cur);
  return parts[0];
};

test("the control scale lives in one place: four sizes and one line box in the components :root", () => {
  assert.deepEqual(Object.keys(TOKENS).sort(), ["--oc-control-lg", "--oc-control-line", "--oc-control-md", "--oc-control-sm", "--oc-control-xs"]);
  assert.equal(px("var(--oc-control-line)"), 20);
  assert.equal(px("var(--oc-control-sm)"), 34);
  assert.equal(px("var(--oc-control-md)"), 38);
});

// Outer height of each control, from its rules (border 1px; segmented 1px border + 3px padding; pill list 4px padding).
const btn = block(css, ".oc-btn");
const btnSm = block(css, ".oc-btn--sm");
const input = block(css, ".oc-input");
const inputLine = block(css, ".oc-input:where(:not(textarea))");
const inputSm = block(css, ".oc-input--sm:where(:not(textarea))");
const select = block(css, ".oc-select");
const selectSm = block(css, ".oc-select--sm");
const seg = block(css, ".oc-segmented");
const segItem = block(css, ".oc-segmented-item");
const segSm = block(css, ".oc-segmented--sm .oc-segmented-item");
const pill = block(css, ".oc-tab-list--pill");
const pillTrigger = block(css, ".oc-tab-list--pill .oc-tab-trigger");

const H = {
  "button md": px(btn["line-height"]) + 2 * px(padBlock(btn.padding)) + 2,
  "button sm": px(btn["line-height"]) + 2 * px(padBlock(btnSm.padding)) + 2,
  "icon button md": px(block(css, ".oc-btn--icon")["--oc-btn-square"]),
  "icon button sm": px(block(css, ".oc-btn--icon.oc-btn--sm")["--oc-btn-square"]),
  "input md": px(inputLine["line-height"]) + 2 * px(padBlock(input.padding.replace(/^var\(--oc-input-padding,\s*(.*)\)$/, "$1"))) + 2,
  "input sm": px(inputLine["line-height"]) + 2 * px(inputSm["padding-block"]) + 2,
  "select md": px(select["line-height"]) + 2 * px(padBlock(select.padding.replace(/^var\(--oc-input-padding,\s*(.*)\)$/, "$1"))) + 2,
  "select sm": px(select["line-height"]) + 2 * px(selectSm["padding-block"]) + 2,
  "segmented md": px(segItem["line-height"]) + 2 * px(padBlock(segItem.padding)) + 2 * px(seg.padding) + 2,
  "segmented sm": px(segItem["line-height"]) + 2 * px(padBlock(segSm.padding)) + 2 * px(seg.padding) + 2,
  "pill tabs": px(pillTrigger["line-height"]) + 2 * px(padBlock(pillTrigger.padding)) + 2 * px(pill.padding),
};

test("every small control is --oc-control-sm high (34px): button, icon button, input, select, segmented", () => {
  for (const name of ["button sm", "icon button sm", "input sm", "select sm", "segmented sm"]) {
    assert.equal(H[name], 34, `${name} is ${H[name]}px`);
  }
});

test("every default control is --oc-control-md high (38px): button, icon button, input, select, segmented, pill tabs", () => {
  for (const name of ["button md", "icon button md", "input md", "select md", "segmented md", "pill tabs"]) {
    assert.equal(H[name], 38, `${name} is ${H[name]}px`);
  }
});

test("the segmented control and the pill tabs derive their padding from the tokens (no fixed height)", () => {
  for (const [name, rule] of [["segmented", segItem], ["segmented sm", segSm], ["pill tabs", pillTrigger]]) {
    assert.match(rule.padding, /var\(--oc-control-(sm|md)\)/, `${name}: padding from the scale`);
    assert.equal(rule["block-size"], undefined, `${name}: no block-size`);
    assert.equal(rule.height, undefined, `${name}: no height`);
  }
  assert.equal(input["line-height"], "1.5", "a textarea keeps its roomier line height");
});

test("data-table toolbar, compact forms, date and quantity fields use the same scale", () => {
  const rich = read("parts/app-data-table-rich.css");
  const field = block(rich, ".oc-data-table :is(.oc-data-table-toolbar, .oc-data-table-filters, .oc-data-table-footer) :is(.oc-input, .oc-select)");
  assert.equal(px(field["line-height"]) + 2 * px(field["padding-block"]) + 2, 34, "toolbar search and filters");
  assert.equal(field["box-sizing"], "border-box");
  assert.equal(field["block-size"], undefined, "no fixed 2rem any more");
  assert.equal(px(block(rich, ".oc-data-table :is(.oc-data-table-toolbar, .oc-data-table-filters) .oc-btn--icon")["--oc-btn-square"]), 34);
  assert.equal(px(block(rich, ".oc-data-table-toolbar .oc-filter-pill")["min-block-size"]), 34);

  const dense = read("parts/forms-density.css");
  const dField = block(dense, ".oc-density-compact :is(.oc-input, .oc-select):where(:not(textarea))");
  assert.equal(px(dField["line-height"]) + 2 * px(dField["padding-block"]) + 2, 34, "compact field");
  const dBtn = block(dense, ".oc-density-compact .oc-btn:not(.oc-btn--icon, .oc-btn--plain, .oc-btn--inline)");
  assert.equal(px(btn["line-height"]) + 2 * px(dBtn["padding-block"]) + 2, 34, "compact button");
  assert.equal(px(block(dense, ".oc-density-compact .oc-btn--icon")["--oc-btn-square"]), 34, "compact icon button");
  assert.equal(px(block(dense, ".oc-density-compact .oc-date-field")["block-size"]), 34, "compact date field");

  const date = read("parts/forms-date-field.css");
  assert.equal(px(block(date, ".oc-date-field")["block-size"]), 38);
  assert.equal(block(date, ".oc-date-field")["box-sizing"], "border-box");
  assert.equal(px(block(date, ".oc-date-field--sm")["block-size"]), 34);
  const qty = read("parts/forms-quantity.css");
  assert.equal(px(block(qty, ".oc-quantity")["block-size"]), 38);
  assert.equal(block(qty, ".oc-quantity")["box-sizing"], "border-box");
  assert.equal(px(block(qty, ".oc-quantity--sm")["block-size"]), 34);
});

test("the icon button is border-box, so the square is the outer size with or without a reset", () => {
  assert.equal(block(css, ".oc-btn--icon")["box-sizing"], "border-box");
});

test("input and select derive their default padding from --oc-control-md (a re-themed scale moves them)", () => {
  assert.match(input.padding, /var\(--oc-control-md\)/, "input: default padding from the scale");
  assert.match(select.padding, /var\(--oc-control-md\)/, "select: default padding from the scale");
});
