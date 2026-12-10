// File: packages/ui/test/v0190-fixes.test.mjs
// Map: card, shot and block grids (auto rows in one column) -> relative colours keep their hue (oklab, not oklch)
// Regressions (0.19.0):
// - .oc-card-grid / .oc-shot-grid / .oc-block-grid with grid-auto-rows: 1fr made every card on a phone (one column) as
//   high as the tallest card of the whole grid.
// - oklch(from <near-neutral sRGB colour> l c h / a): the browser makes the hue "none" (0deg) but keeps the chroma, so a
//   warm off-white background gave a pink header (.oc-site-header) and pink glass. oklab(from … l a b / a) has no hue.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HERE, "../src");
const ROOT = path.resolve(HERE, "../../..");
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");

/** Every .css file below a folder. */
function cssFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...cssFiles(p));
    else if (e.name.endsWith(".css")) out.push(p);
  }
  return out;
}

test("card grid: one column (a phone) gets auto rows, two or more columns keep 1fr", () => {
  const css = read("showcase.css");
  assert.match(css, /\n\.oc-card-grid \{[^}]*grid-auto-rows: 1fr;/);
  assert.match(css, /@media \(width < 37\.5rem\) \{ \.oc-card-grid:not\(\[class\*="oc-card-grid--min-"\], \.oc-card-grid--wide, \.oc-card-grid--subgrid, \.oc-card-grid--bands\) \{ grid-auto-rows: auto; \} \}/);
  // every narrowest-card modifier switches to auto rows below the width where two of its cards fit (2 x min + gap + padding)
  for (const [min, bp] of [[12, 27.5], [13, 29.5], [14, 31.5], [15, 33.5], [16, 35.5], [18, 39.5], [20, 43.5]]) {
    assert.ok(css.includes(`@media (width < ${bp}rem) { .oc-card-grid--min-${min}:not(.oc-card-grid--subgrid, .oc-card-grid--bands) { grid-auto-rows: auto; } }`), `--min-${min}`);
    assert.ok(bp >= 2 * min + 1.25 + 2, `--min-${min} breakpoint ${bp} too narrow`);
  }
  assert.match(css, /@media \(width < 67\.5rem\) \{ \.oc-card-grid--wide:not/);
});

test("card grid in a narrow container on a wide screen (sidebar): auto rows once only one card fits", () => {
  const css = read("showcase.css");
  // The viewport rules above never see a narrow sidebar on a wide screen; inside a query container the width of that
  // container decides: below two cards and the gap there is one column.
  assert.ok(css.includes('@container (width < 35.25rem) { .oc-card-grid:not([class*="oc-card-grid--min-"], .oc-card-grid--wide, .oc-card-grid--subgrid, .oc-card-grid--bands) { grid-auto-rows: auto; } }'));
  for (const min of [12, 13, 14, 15, 16, 18, 20]) {
    const bp = 2 * min + 1.25;
    assert.ok(css.includes(`@container (width < ${bp}rem) { .oc-card-grid--min-${min}:not(.oc-card-grid--subgrid, .oc-card-grid--bands) { grid-auto-rows: auto; } }`), `--min-${min}`);
  }
  assert.ok(css.includes("@container (width < 65.5rem) { .oc-card-grid--wide:not(.oc-card-grid--subgrid, .oc-card-grid--bands) { grid-auto-rows: auto; } }"));
});

test("wide card grid in a narrow container on a wide screen: no forced three columns (rescan 0.19.0)", () => {
  const css = read("showcase.css").replace(/\r\n/g, "\n");
  // From 1280px the screen forces three columns; inside a container narrower than two wide cards and the gap (65.5rem)
  // the columns follow the container again (auto-fill, or auto-fit with --fit). The container rule must come later.
  const media = css.indexOf("@media (min-width: 1280px) { .oc-card-grid--wide { grid-template-columns: repeat(3, minmax(0, 1fr)); } }");
  const block = css.match(/@container \(width < 65\.5rem\) \{\n([^@]*?)\n\}/);
  assert.ok(media > -1, "the 1280px rule stays for grids without a container");
  assert.ok(block, "a @container (width < 65.5rem) block for the columns");
  assert.ok(block.index > media, "after the 1280px rule");
  assert.match(block[1], /\.oc-card-grid--wide:not\(\.oc-card-grid--fit\) \{ grid-template-columns: repeat\(auto-fill, minmax\(min\(100%, var\(--oc-card-min, 17rem\)\), 1fr\)\); \}/);
  assert.match(block[1], /\.oc-card-grid--wide\.oc-card-grid--fit \{ grid-template-columns: repeat\(auto-fit, minmax\(min\(100%, var\(--oc-card-min, 17rem\)\), 1fr\)\); \}/);
});

test("shot grid and block grid: auto rows in one column", () => {
  assert.match(read("parts/site-cards.css"), /\.oc-shot-grid \{[^}]*grid-auto-rows: 1fr;[^}]*\}\s*\/\*[^*]*\*\/\s*@media \(width < 39\.5rem\) \{ \.oc-shot-grid \{ grid-auto-rows: auto; \} \}/);
  assert.match(read("components.css"), /\.oc-block-grid \{[^}]*grid-auto-rows: 1fr;[^}]*\}\s*\/\*[^*]*\*\/\s*@media \(width < 30\.5rem\) \{ \.oc-block-grid \{ grid-auto-rows: auto; \} \}/);
});

test("relative colours with the same chroma and hue use oklab (no lost hue on a near-neutral colour)", () => {
  const dirs = ["packages/ui/src", "packages/blocks/src"].map((d) => path.join(ROOT, d));
  const pro = path.resolve(ROOT, "../omniaUI-pro/packages/pro/src");
  if (fs.existsSync(pro)) dirs.push(pro);
  const bad = [];
  for (const f of dirs.flatMap(cssFiles)) {
    const css = fs.readFileSync(f, "utf8");
    for (const m of css.matchAll(/oklch\(from var\([^;]*?\) (?:l|min\([^)]*\)|max\([^)]*\)) c h[\s)/]/g)) bad.push(`${path.relative(ROOT, f)}: ${m[0]}`);
  }
  assert.deepEqual(bad, []);
  // the site header and the glass sheet in particular
  assert.match(read("showcase.css"), /background-color: oklab\(from var\(--oc-background\) l a b \/ calc\(0\.72 \* var\(--oc-header-glass\)\)\);/);
  assert.match(read("parts/media-glass.css"), /--oc-glass-sheet: light-dark\(oklch\(100% 0 0deg \/ 0\.5\), oklab\(from var\(--oc-background\) l a b \/ 0\.6\)\);/);
});

test("ChartLine: the tooltip stays inside the plot and the pointed column lies above the next columns", () => {
  const css = read("parts/data-chart-line.css");
  assert.match(css, /\.oc-chart-line__plot \{ container-type: inline-size; \}/);
  assert.match(css, /\.oc-chart-line__tip \{ min-inline-size: min\(8\.5rem, 100cqi\); max-inline-size: 100cqi; \}/);
  assert.match(css, /\.oc-chart-line__row \{ flex-wrap: wrap; \}/);
  assert.match(css, /\.oc-chart-line__col:is\(:hover, :focus-visible\) \{ z-index: 1; \}/);
  // the slide (first point left-aligned, last right-aligned) is unchanged, so a tip no wider than the plot never leaves it
  assert.match(css, /translate: calc\(var\(--x\) \/ \(var\(--n\) - 1\) \* -100%\) 0;/);
});

test("combobox.js: an icon-only trigger starts a new search after a choice with Enter", async () => {
  const { JSDOM } = await import("jsdom");
  const { bindCombobox } = await import("../src/combobox.js");
  const dom = new JSDOM(`<!doctype html><body><div class="oc-combobox oc-combobox--header oc-combobox--icon-only" data-oc-combobox>
    <span class="oc-combobox-icon"></span><input class="oc-input oc-combobox-input" role="combobox" aria-controls="l">
    <ul class="oc-combobox-list" id="l" role="listbox">
      <li class="oc-combobox-option" role="option" data-value="nl">Nederlands</li>
      <li class="oc-combobox-option" role="option" data-value="en">English</li>
    </ul></div></body>`, { pretendToBeVisual: true });
  const win = dom.window;
  const root = win.document.querySelector(".oc-combobox");
  bindCombobox(root);
  const input = root.querySelector("input");
  const type = (text) => { input.value += text; input.dispatchEvent(new win.Event("input", { bubbles: true })); };
  const key = (k) => input.dispatchEvent(new win.KeyboardEvent("keydown", { key: k, bubbles: true }));
  input.focus();
  type("eng");
  key("Enter");
  assert.equal(input.value, "English");
  assert.equal(root.hasAttribute("data-typing"), false);
  // the focus stays: the next key replaces the hidden label
  type("n");
  assert.equal(input.value, "n");
  assert.equal(root.hasAttribute("data-typing"), true);
});

test("spark tooltip stays inside the plot (a card clips above it)", () => {
  const css = read("parts/data-chart-line.css");
  // the spark tooltip is centred on the plot (inset-block-start: 50%, translate -50%), not above it
  assert.match(css, /\.oc-chart-line--spark \.oc-chart-line__tip \{[^}]*inset-block-start: 50%;/);
  assert.doesNotMatch(css, /\.oc-chart-line--spark \.oc-chart-line__tip \{[^}]*inset-block-end: calc\(100%/);
  assert.match(css, /\.oc-chart-line--spark \.oc-chart-line__tip \{[^}]*translate: calc\(var\(--x\) \/ \(var\(--n\) - 1\) \* -100%\) -50%;/);
  // label and value stay on one line
  assert.match(css, /\.oc-chart-line--spark \.oc-chart-line__row \{ flex-wrap: nowrap; \}/);
});
