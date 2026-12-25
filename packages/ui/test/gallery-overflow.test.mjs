// File: packages/ui/test/gallery-overflow.test.mjs
// Gallery cards (components, blocks, starter kits) never push their text, badges or footer past the card edge.
// Without a browser: reads the card CSS of the generated gallery pages and checks the rules that keep everything inside.
// The real measurement in a browser (every page, 1760/1280/768/360, light and dark) is scripts/qa/measure-cards.mjs.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const CONTENT = "apps/site/src/content/ui";
const PAGES = ["components", "blocks"];

/** The gallery card CSS (public/css/oc-docs-shell.css, block "Gallery cards"), as { selector: declarations } (the last
 *  rule wins, as in the browser). Since 0.18.0 the pages carry no <style> of their own; the page must use the cards. */
function cardCss(page) {
  const src = fs.readFileSync(path.join(ROOT, CONTENT, `${page}.html`), "utf8");
  const meta = JSON.parse(src.match(/^<!--oc-page (.*?)-->/)?.[1] || "{}");
  assert.ok(!(meta.head || []).some((h) => /<style/i.test(h)), `${page}: no <style> in the page (the card CSS is shared)`);
  assert.match(src, /class="gx-card/, `${page}: uses the gallery cards`);
  const shell = fs.readFileSync(path.join(ROOT, "public/css/oc-docs-shell.css"), "utf8");
  const from = shell.indexOf("/* Gallery cards");
  assert.ok(from >= 0, "oc-docs-shell.css has the Gallery cards block");
  const css = shell.slice(from).replace(/\/\*[\s\S]*?\*\//g, "");
  const rules = new Map();
  for (const [, sel, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const decls = Object.fromEntries(body.split(";").map((d) => d.split(/:(.*)/s).map((x) => x.trim())).filter(([k, v]) => k && v));
    for (const s of sel.split(",").map((x) => x.trim().replace(/\s+/g, " "))) rules.set(s, { ...(rules.get(s) || {}), ...decls });
  }
  return { css, rules };
}

for (const page of PAGES) {
  test(`${page}: the card column is as wide as the card, never wider than its content`, () => {
    const { rules } = cardCss(page);
    const card = rules.get(".gx-card");
    assert.ok(card, `${page}: no .gx-card rule`);
    assert.equal(card.display, "grid");
    // An auto column grows to the longest footer or title row and pushes it past the edge (overflow: hidden cuts it off).
    assert.equal(card["grid-template-columns"], "minmax(0, 1fr)", `${page}: .gx-card needs grid-template-columns: minmax(0, 1fr)`);
    assert.match(card["overflow-wrap"] || "", /break-word|anywhere/, `${page}: long words in a card must break (overflow-wrap)`);
  });

  test(`${page}: title row and footer wrap instead of overflowing; the full add command stays readable`, () => {
    const { css, rules } = cardCss(page);
    assert.equal(rules.get(".gx-head")?.["flex-wrap"], "wrap", `${page}: .gx-head must wrap`);
    // Footer: a grid in two parts, the command left (wraps inside its column), the number of demos right and centred next
    // to it; anchored at the bottom of the card, so compact footers keep their hairline on one line and only a two-line
    // footer has its hairline higher (the other cards are not stretched to match it).
    const foot = rules.get(".gx-card small") || {};
    assert.equal(foot.display, "grid", `${page}: the footer is a grid`);
    assert.equal(foot["grid-template-columns"], "minmax(0, 1fr) auto", `${page}: footer columns minmax(0, 1fr) auto`);
    assert.equal(foot["align-items"], "center", `${page}: the number of demos is centred next to the command`);
    assert.equal(foot["align-self"], "end", `${page}: the footer sits at the bottom of its card`);
    assert.equal(rules.get(".gx-card small i")?.["min-inline-size"], "0", `${page}: the command may shrink inside its column`);
    // No cut-off text in a card: no ellipsis, and nowrap only on the short counters and badges (em).
    assert.doesNotMatch(css, /text-overflow:\s*ellipsis/, `${page}: no ellipsis in the card CSS (the full text must stay visible)`);
    for (const [sel, d] of rules) {
      if (d["white-space"] === "nowrap" && /\.gx-card/.test(sel)) assert.match(sel, /\bem$/, `${page}: white-space: nowrap on "${sel}" can push the card wider`);
    }
  });
}

test("components: every gallery footer is plain text (no tooltip copy of a cut-off command)", () => {
  const src = fs.readFileSync(path.join(ROOT, CONTENT, "components.html"), "utf8");
  assert.doesNotMatch(src, /<small class="oc-tooltip" data-tooltip="omniaui add/);
  assert.match(src, /<small><i>omniaui add data-table --kind component<\/i>/, "the long data-table command is in the footer in full");
});

test("starter-kits: every picture of the kit picker exists, and no old gallery cards are left", () => {
  const src = fs.readFileSync(path.join(ROOT, CONTENT, "starter-kits.html"), "utf8");
  const pictures = [...new Set(src.match(/img\/starter-kits\/[\w.-]+/g) || [])];
  assert.ok(pictures.length >= 14, `7 kits, light and dark (found ${pictures.length})`);
  for (const p of pictures) assert.ok(fs.existsSync(path.join(ROOT, "public", p)), `${p} exists`);
  assert.doesNotMatch(src, /class="gx-card/);
});
