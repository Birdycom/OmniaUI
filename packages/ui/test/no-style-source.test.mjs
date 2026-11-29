// File: packages/ui/test/no-style-source.test.mjs
// Map: the code customers get (React, Vue, Blade, Livewire, scripts, snippets, blocks) -> fail on any inline style that
//      sets a fixed look or layout (style-source.mjs) -> unit checks of the rule itself
// 0.18.0: a component sets its look with classes. Data custom properties, sizes from a prop, the style a customer
// passes in and a position measured by a script may stay (style-data.mjs, style-source.mjs). OmniaUI Pro runs the
// same check on its own packages (packages/pro/test/no-style-source.test.mjs there).

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sourceStyleProblems, sourceFiles } from "./style-source.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

/** Folders with the code customers get. */
export const CUSTOMER_CODE = [
  "packages/react/src",
  "packages/vue/src",
  "packages/ui/src",
  "packages/ui/snippets",
  "packages/blocks/blocks",
  "packages/blocks/src",
  "php-packages/omniaui-laravel/resources",
  "php-packages/omniaui-laravel/src",
  "php-packages/omniaui-livewire/resources",
  "php-packages/omniaui-livewire/src",
];

const check = (file, src) => sourceStyleProblems(file, src);

test("customer code has no fixed inline style (React, Vue, Blade, Livewire, scripts, snippets, blocks)", () => {
  const files = sourceFiles(root, CUSTOMER_CODE);
  assert.ok(files.length > 300, `only ${files.length} files found; check CUSTOMER_CODE`);
  const hits = files.flatMap((f) => check(path.relative(root, f).replaceAll("\\", "/"), fs.readFileSync(f, "utf8")));
  assert.deepEqual(hits, [], `fixed inline styles found (use a class or modifier; only data custom properties, prop sizes and the customer's own style may stay):\n${hits.join("\n")}`);
});

test("JSX: fixed values fail; data, prop sizes, the customer's style and conditions of those pass", () => {
  const bad = [
    'const A = () => <div style={{ marginBlockStart: "1.25rem" }} />;',
    'const A = () => <div style={{ display: "flex", gap: "0.375rem" }} />;',
    'const A = ({ pct }) => <div style={{ width: `${pct}%` }} />;',
    'const A = ({ c }) => <i style={{ background: c }} />;',
    'const flush = { padding: 0 }; const A = () => <div style={flush} />;',
    'const A = () => <div style={{ "--oc-card-min": "15rem" }} />;',
    'const A = ({ p }) => <div style={p ? { background: p } : undefined} />;',
    'const A = ({ open }) => <ul {...{ style: { position: "fixed" } }} />;',
    'const A = () => { const [place, setPlace] = useState({}); setPlace({ position: "fixed", top: 1 }); return <ul style={place} />; };',
    'const A = () => <Part bodyStyle={{ overflow: "auto" }} />;',
    // 0.18.0: no anchor name in a style any more (the popover opens with showPopover({ source }))
    'const A = ({ name }) => <div style={{ anchorName: name }} />;',
    'const A = ({ name }) => <div style={{ positionAnchor: name }} />;',
  ];
  const good = [
    'const A = ({ pct }) => <div style={{ "--oc-progress-value": `${pct}%` } as CSSProperties} />;',
    'const A = ({ style }) => <div style={style} />;',
    'const A = ({ min, style }) => <div style={min ? ({ "--oc-card-min": min, ...style } as CSSProperties) : style} />;',
    'const A = ({ bodyStyle }) => <div style={bodyStyle} />;',
    'const A = ({ tile }) => <span style={tile.style} />;',
    'const A = () => { const [place, setPlace] = useState({}); setPlace({ "--oc-portal-top": "4px" }); return <ul style={place} />; };',
    'const n = new Intl.NumberFormat("en", { style: "currency", currency: "EUR" });',
  ];
  for (const s of bad) assert.notDeepEqual(check("x.tsx", s), [], s);
  for (const s of good) assert.deepEqual(check("x.tsx", s), [], s);
});

test("Vue: :style and style follow the script; fixed values fail", () => {
  const vue = (tpl, script = "") => `<script setup lang="ts">${script}</script>\n<template>${tpl}</template>`;
  assert.notDeepEqual(check("x.vue", vue('<div style="margin: 0"></div>')), []);
  assert.notDeepEqual(check("x.vue", vue('<div :style="{ width: `${p}%` }"></div>')), []);
  assert.notDeepEqual(check("x.vue", vue('<div :style="s"></div>', "const s = computed(() => ({ padding: \"0\" }))")), []);
  assert.notDeepEqual(check("x.vue", vue('<div :main-style="{ overflow: \'auto\' }"></div>')), []);
  assert.notDeepEqual(check("x.vue", vue('<ul v-bind="a"></ul>', "const place = ref({}); place.value = { position: 'fixed' }; const a = computed(() => ({ style: place.value }))")), []);
  assert.deepEqual(check("x.vue", vue(`<div :style="{ '--oc-progress-value': \`\${p}%\` }"></div>`)), []);
  assert.deepEqual(check("x.vue", vue('<div :style="s"></div>', "const s = computed(() => { const o: Record<string, string> = { '--oc-counter-to': '1' }; if (x) o['--oc-counter-suffix'] = 'x'; return o })")), []);
  assert.deepEqual(check("x.vue", vue('<div :style="bodyStyle"></div>')), [], "a style prop of the component");
});

test("Blade and scripts: fixed values fail; data, the passed style and measured positions pass", () => {
  assert.notDeepEqual(check("x.blade.php", '<div style="margin-block-start:1.25rem"></div>'), []);
  assert.notDeepEqual(check("x.blade.php", '<div style="width: {{ $p }}%"></div>'), []);
  assert.notDeepEqual(check("x.blade.php", '<th @if($s) style="{{ $s }}" @endif>'), [], "a style built in @php cannot be read");
  assert.deepEqual(check("x.blade.php", '<div style="--oc-progress-value: {{ $p }}%"></div>'), []);
  assert.deepEqual(check("x.blade.php", '<th @if($w) style="@if($w)--oc-col-width: {{ $w }};@endif" @endif>'), []);
  assert.deepEqual(check("x.blade.php", '<span @if ($b) style="{{ $bodyStyle }}" @endif>'), []);
  assert.notDeepEqual(check("x.js", 'el.style.cssText = "position:fixed;inline-size:0";'), []);
  assert.notDeepEqual(check("x.js", 'el.style.display = "none";'), []);
  assert.notDeepEqual(check("x.js", "const s = `<svg style=\"aspect-ratio:1/1\"></svg>`;"), []);
  assert.deepEqual(check("x.js", "el.style.top = `${y}px`; el.style.width = \"\"; el.style.setProperty(\"--oc-color-field-bg\", c);"), []);
  assert.notDeepEqual(check("x.blade.php", "<script>sample.style.background = 'red';</script>"), []);
});
