// File: packages/ui/test/v0180-stat-chart-edges.test.mjs
// Regression (0.18.0): (10) a big amount in a StatCard ("€ 1.234.568.098,33" in a 226px tile) ran 3px past the tile:
// the body is now a size container and the value gets a smaller font in a narrow tile, with an ellipsis as the last
// resort. (11) the first and last hover column of a line chart reached half a column past the chart card (23px with
// weekly buckets) and caught the pointer over the chart next to it: they are now half as wide and end at the plot edge.
// The browser measurement (226 / 180 / 300px tiles; columns 0px outside the plot, dot on the edge) is in the report.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const strip = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const stat = strip("packages/ui/src/parts/app-stat-card.css");
const chart = strip("packages/ui/src/parts/data-chart-line.css");

test("stat card: the body is a size container and the value shrinks, then ends in an ellipsis", () => {
  assert.match(stat, /\.oc-stat-card-body \{[^}]*container: oc-stat-card \/ inline-size[^}]*\}/);
  assert.match(stat, /\.oc-stat-card-body \{[^}]*min-inline-size: 0[^}]*\}/);
  assert.match(stat, /\.oc-stat-card-value \{[^}]*overflow: hidden[^}]*text-overflow: ellipsis[^}]*white-space: nowrap[^}]*\}/);
  const steps = [...stat.matchAll(/@container oc-stat-card \(max-width: ([\d.]+)rem\) \{ \.oc-stat-card-value \{ font-size: ([\d.]+)rem; \} \}/g)].map((m) => [+m[1], +m[2]]);
  assert.ok(steps.length >= 2, "at least two smaller steps");
  for (const [, size] of steps) assert.ok(size < 1.5 && size >= 0.9, `step ${size}rem stays readable`);
});

test("line chart: the first and last hover column end at the plot edge, their point on that edge", () => {
  assert.match(chart, /\.oc-chart-line__col:first-child \{ --oc-chart-line-anchor: 0%; inline-size: calc\(50% \/ \(var\(--n\) - 1\)\); translate: 0 0; \}/);
  assert.match(chart, /\.oc-chart-line__col:last-child \{ --oc-chart-line-anchor: 100%; inline-size: calc\(50% \/ \(var\(--n\) - 1\)\); translate: -100% 0; \}/);
  assert.match(chart, /\.oc-chart-line__col:only-child \{[^}]*inline-size: 100%[^}]*\}/, "one point: no division by zero");
  // cursor line, dots and tooltip all sit on the anchor
  assert.equal((chart.match(/inset-inline-start: var\(--oc-chart-line-anchor, 50%\)/g) || []).length, 3);
  assert.doesNotMatch(chart, /\.oc-chart-line__(dot|tip|col::before) \{[^}]*inset-inline-start: 50%/);
});
