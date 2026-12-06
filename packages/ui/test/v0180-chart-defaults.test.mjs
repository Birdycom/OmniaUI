// File: packages/ui/test/v0180-chart-defaults.test.mjs
// Map: chart-line CSS (spark hides axes + legend, x axis in the last column, no y axis = full width) -> pie without stops is empty
//   -> docs and snippets pass their own stops / props
// Regression 0.18.0: a sparkline with axes overflowed a narrow tile, and the pie helper drew sample slices when no stops were set.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");

test("chart-line: spark hides the axes and the legend and keeps one column", async () => {
  const css = await read("../src/parts/data-chart-line.css");
  assert.match(css, /\.oc-chart-line--spark \.oc-chart-line__body \{ grid-template-columns: minmax\(0, 1fr\); \}/);
  assert.match(css, /\.oc-chart-line--spark :is\(\.oc-chart-line__y, \.oc-chart-line__x, \.oc-chart-legend\) \{ display: none; \}/);
  // the x axis sits in the last grid column: no implicit extra column (overflow) when there is no y axis
  assert.match(css, /\.oc-chart-line__x \{\s*grid-column: -2 \/ -1;/);
  assert.doesNotMatch(css, /\.oc-chart-line__x \{\s*grid-column: 2;/);
  assert.match(css, /\.oc-chart-line__body:not\(:has\(> \.oc-chart-line__y\)\) \{ grid-template-columns: minmax\(0, 1fr\); \}/);
});

test("chart pie: no sample slices without stops", async () => {
  const css = await read("../src/components-extra.css");
  const rule = css.match(/\.oc-chart-pie \{[^}]*\}/)[0];
  assert.match(rule, /background: conic-gradient\(var\(--oc-pie-stops, var\(--oc-muted\) 0 100%\)\);/);
  assert.doesNotMatch(rule, /40%|65%|82%/);
});

test("docs and snippet pies set their own stops", async () => {
  for (const f of ["../snippets/chart.html", "../../../apps/site/src/content/ui/components/chart.html"]) {
    const html = await read(f);
    const pies = [...html.matchAll(/class(?:Name)?="oc-chart-pie[^"]*"([^>]*)/g)];
    assert.ok(pies.length > 0, f);
    for (const [, rest] of pies) assert.match(rest, /--oc-pie-stops/, `${f}: a pie without --oc-pie-stops`);
  }
});

test("chart-line docs code tabs no longer blank out demo defaults", async () => {
  const html = await read("../../../apps/site/src/content/ui/components/chart-line.html");
  assert.doesNotMatch(html, /^\s*(?:sub=""|:sub="null"|title=""|:title="null")$/m);
  assert.match(html, /xLabels=\{\["Jan", "Feb", "Mar", "Apr", "May", "Jun"\]\}/);
});
