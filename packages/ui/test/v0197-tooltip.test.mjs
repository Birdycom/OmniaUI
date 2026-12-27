// packages/ui/test/v0197-tooltip.test.mjs - a long tooltip text wraps (0.19.7)
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const css = fs.readFileSync(new URL("../src/components.css", import.meta.url), "utf8");

test("0.19.7: a plain tooltip wraps instead of running across the screen", () => {
  const m = css.match(/\.oc-tooltip::after,\s*.oc-tooltip > \.oc-tooltip__content\s*\{([^}]*)\}/);
  assert.ok(m, "the .oc-tooltip::after rule exists");
  const body = m[1];
  assert.match(body, /white-space:\s*normal/);
  assert.match(body, /inline-size:\s*max-content/);
  assert.match(body, /max-inline-size:\s*min\(20rem/);
  assert.doesNotMatch(body, /nowrap/);
});

test("0.19.7: the multiline rule keeps pre-line and no longer sets max-inline-size", () => {
  const m = css.match(/\.oc-tooltip--multiline::after,\s*.oc-tooltip > \.oc-tooltip__content\s*\{([^}]*)\}/);
  assert.ok(m, "the .oc-tooltip--multiline rule exists");
  const body = m[1];
  assert.match(body, /white-space:\s*pre-line/);
  assert.doesNotMatch(body, /max-inline-size/);
});

test("0.19.7: a side tooltip without room on both sides goes above or below its element", () => {
  const rules = css.match(/\.oc-tooltip--(?:left|right)(?:::after| > \.oc-tooltip__content) \{ position-area[^}]*\}/g) ?? [];
  assert.equal(rules.length, 4);
  for (const rule of rules) assert.match(rule, /position-try-fallbacks: flip-inline, flip-start, flip-start flip-block;/);
});

test("0.19.7: time and week fields have no extra block padding in Chrome", () => {
  const m = css.match(/\.oc-input::-webkit-calendar-picker-indicator \{([^}]*)\}/);
  assert.ok(m, "the .oc-input::-webkit-calendar-picker-indicator rule exists");
  assert.match(m[1], /padding-block:\s*0/);
});

test("0.19.7: the outline destructive button variant exists and is excluded from the default hover", () => {
  const m = css.match(/\.oc-btn--outline-destructive \{([^}]*)\}/);
  assert.ok(m, "the .oc-btn--outline-destructive rule exists");
  assert.match(m[1], /background:\s*transparent/);
  assert.match(css, /\.oc-btn:not\(:where\([^)]*\.oc-btn--outline-destructive/);
});
