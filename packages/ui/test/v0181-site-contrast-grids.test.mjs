// File: packages/ui/test/v0181-site-contrast-grids.test.mjs
// Map: palette (vendored OmniaCSS oklch) -> contrast helpers (oklch -> sRGB with chroma reduction into gamut)
//      -> footer bottom bar 4.5:1 -> white on the gradient button 4.5:1 for every accent, light and dark
//      -> one shared text-wrap: pretty rule -> equal row heights in .oc-card-grid and .oc-shot-grid
// Regression (0.18.1, alignment and contrast check of a site on 0.18.0): footer small print 3.86-4.05:1, white on
// .oc-btn--gradient 2.34:1 (3.66:1 in the glow call to action), running text without pretty wrapping, card and shot grids
// with rows of different heights.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HERE, "../src");
const ROOT = path.resolve(HERE, "../../..");
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
const showcase = read("showcase.css");

// --- palette and colour math -------------------------------------------------------------------------------------
const palette = {};
for (const m of fs.readFileSync(path.join(ROOT, "vendor/omniacss/dist/oc-colors.css"), "utf8")
  .matchAll(/--color-([a-z]+-\d+):\s*oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+|none)(?:deg)?\)/g)) {
  palette[m[1]] ??= { l: m[2] / 100, c: +m[3], h: m[4] === "none" ? 0 : +m[4] };
}
const theme = fs.readFileSync(path.join(ROOT, "vendor/omniacss/dist/oc-theme.css"), "utf8");
/** Light and dark palette names of a theme token written as light-dark(var(--color-a), var(--color-b)). */
function themeToken(name) {
  const m = theme.match(new RegExp(`--oc-${name}: light-dark\\(var\\(--color-([a-z]+-\\d+)\\), var\\(--color-([a-z]+-\\d+)\\)\\)`));
  assert.ok(m, `theme token ${name}`);
  return { light: palette[m[1]], dark: palette[m[2]] };
}

const toLinear = ({ l, c, h }) => {
  const a = c * Math.cos((h * Math.PI) / 180), b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
};
/** In-gamut linear sRGB: chroma reduced until it fits (CSS gamut mapping keeps lightness and hue). */
function linearRgb(col) {
  let lo = 0, hi = col.c, rgb = toLinear(col);
  if (rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4)) return rgb.map((v) => Math.min(1, Math.max(0, v)));
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    const t = toLinear({ ...col, c: mid });
    if (t.every((v) => v >= 0 && v <= 1)) lo = mid; else hi = mid;
  }
  return toLinear({ ...col, c: lo }).map((v) => Math.min(1, Math.max(0, v)));
}
const lum = (rgb) => 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const WHITE = [1, 1, 1];
/** color-mix(in oklch, a p, b): lightness, chroma and hue (shorter arc). */
function mixOklch(a, b, p) {
  let dh = b.h - a.h;
  if (dh > 180) dh -= 360;
  if (dh < -180) dh += 360;
  return { l: a.l * p + b.l * (1 - p), c: a.c * p + b.c * (1 - p), h: a.h + dh * (1 - p) };
}
/** color-mix(in oklab, a p, b), as linear sRGB. */
function mixOklab(a, b, p) {
  const lab = (x) => [x.l, x.c * Math.cos((x.h * Math.PI) / 180), x.c * Math.sin((x.h * Math.PI) / 180)];
  const [A, B] = [lab(a), lab(b)];
  const m = A.map((v, i) => v * p + B[i] * (1 - p));
  return linearRgb({ l: m[0], c: Math.hypot(m[1], m[2]), h: (Math.atan2(m[2], m[1]) * 180) / Math.PI });
}
/** Linear sRGB of colour fg at alpha over bg (blended in sRGB gamma space, as browsers do). */
function over(fgCol, alpha, bgRgb) {
  const enc = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  const dec = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const f = linearRgb(fgCol);
  return f.map((v, i) => dec(enc(v) * alpha + enc(bgRgb[i]) * (1 - alpha)));
}

// --- 1. footer bottom bar -----------------------------------------------------------------------------------------
test("footer bottom bar: a muted-to-foreground mix (set on the footer), no opacity on the build number", () => {
  assert.match(showcase, /\.oc-site-footer \{ --oc-footer-bottom-ink: color-mix\(in oklab, var\(--oc-muted-foreground\) 60%, var\(--oc-foreground\)\); \}/);
  assert.match(showcase, /\.oc-site-footer__bottom \{[^}]*color: var\(--oc-footer-bottom-color, var\(--oc-footer-bottom-ink\)\);/);
  assert.doesNotMatch(showcase, /\.oc-site-footer__build \{[^}]*opacity/);
  assert.match(read("parts/site-header-variants.css"), /\.oc-site-footer--dark \.oc-site-footer__bottom \{ color: var\(--oc-footer-bottom-color, inherit\); \}/,
    "the dark band keeps its own light text");
});

test("footer bottom bar reaches 4.5:1 on the darkest end of the footer gradient (light and dark, default and neutral theme)", () => {
  const muted = themeToken("muted-foreground"), fg = themeToken("foreground"), bg = themeToken("background");
  // Bottom of the footer: --oc-surface-strong over the page background (stormblue-50 at 8% light, white at 7% dark).
  const lightBg = over(palette["stormblue-50"], 0.08, linearRgb(bg.light));
  const darkBg = over(palette["white-50"], 0.07, linearRgb(bg.dark));
  assert.ok(ratio(mixOklab(muted.light, fg.light, 0.6), lightBg) >= 4.5, "light");
  assert.ok(ratio(mixOklab(muted.dark, fg.dark, 0.6), darkBg) >= 4.5, "dark");
  // A neutral grey theme where plain muted text fails: #737373 on #ececec (the gradient end), foreground #0a0a0a.
  const grey = (v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  const g = (v) => [grey(v), grey(v), grey(v)];
  const okGrey = (v) => ({ l: Math.cbrt(grey(v)), c: 0, h: 0 });
  assert.ok(ratio(g(0x73), g(0xec)) < 4.5, "plain muted text fails");
  assert.ok(ratio(mixOklab(okGrey(0x73), okGrey(0x0a), 0.6), g(0xec)) >= 4.5, "the mix passes");
});

// --- 2. gradient button -------------------------------------------------------------------------------------------
test("gradient button: start capped at lightness 0.5, end 0.1 deeper; white text 4.5:1 on every accent in light and dark", () => {
  // 0.19.0: oklab (same colour, no hue to lose on a near-neutral accent)
  assert.match(showcase, /--oc-btn-gradient-from: oklab\(from var\(--oc-accent-from\) min\(l, 0\.5\) a b\);/);
  // 0.19.0: the end 0.1 deeper and further towards --oc-accent-to, so the shift shows (both at 0.5 looked flat)
  assert.match(showcase, /--oc-btn-gradient-to: oklab\(from color-mix\(in oklch, var\(--oc-accent-from\) 45%, var\(--oc-accent-to\)\) calc\(min\(l, 0\.5\) - 0\.1\) a b\);/);
  const cap = (col) => ({ ...col, l: Math.min(col.l, 0.5) });
  const accents = { brand: { from: themeToken("brand-1"), to: themeToken("brand-2") } };
  for (const m of showcase.matchAll(/\.oc-accent--(\w+) \{ --oc-accent-from: light-dark\(var\(--color-([a-z]+-\d+)\), var\(--color-([a-z]+-\d+)\)\); --oc-accent-to: light-dark\(var\(--color-([a-z]+-\d+)\), var\(--color-([a-z]+-\d+)\)\); \}/g)) {
    accents[m[1]] = { from: { light: palette[m[2]], dark: palette[m[3]] }, to: { light: palette[m[4]], dark: palette[m[5]] } };
  }
  assert.ok(Object.keys(accents).length >= 8, "brand + the seven accent scopes");
  let worstOld = Infinity;
  for (const [name, a] of Object.entries(accents)) {
    for (const mode of ["light", "dark"]) {
      const from = cap(a.from[mode]);
      const mixed = mixOklch(a.from[mode], a.to[mode], 0.45);
      const to = { ...mixed, l: Math.min(mixed.l, 0.5) - 0.1 };
      assert.ok(from.l - to.l >= 0.05, `${name} ${mode}: the two ends differ (${from.l.toFixed(2)} / ${to.l.toFixed(2)})`);
      assert.ok(ratio(WHITE, linearRgb(from)) >= 4.5, `${name} ${mode}: start ${ratio(WHITE, linearRgb(from)).toFixed(2)}`);
      assert.ok(ratio(WHITE, linearRgb(to)) >= 4.5, `${name} ${mode}: end ${ratio(WHITE, linearRgb(to)).toFixed(2)}`);
      worstOld = Math.min(worstOld, ratio(WHITE, linearRgb(a.from[mode])));
    }
  }
  assert.ok(worstOld < 4.5, "without the cap at least one accent failed");
  // A light brand colour of a site's own (a light cyan, L 0.8) is capped too.
  assert.ok(ratio(WHITE, linearRgb(cap({ l: 0.8, c: 0.12, h: 200 }))) >= 4.5);
});

// --- 3. text-wrap: pretty -----------------------------------------------------------------------------------------
test("running text in cards, steps and the footer: one shared text-wrap: pretty rule without specificity", () => {
  const m = showcase.match(/:where\(([^)]*(?:\([^)]*\)[^)]*)*)\) \{ text-wrap: pretty; \}/);
  assert.ok(m, "the shared :where() rule");
  const list = m[1].split(",").map((s) => s.trim());
  for (const sel of [".oc-product-card__summary", ".oc-feature-card__text", ".oc-link-card__text", ".oc-steps p", ".oc-site-footer__about p"]) {
    assert.ok(list.includes(sel), sel);
  }
});

// --- 4. equal rows ------------------------------------------------------------------------------------------------
test("card grid and shot grid: every row as high as the tallest (grid-auto-rows: 1fr), no fixed heights", () => {
  assert.match(showcase, /\n\.oc-card-grid \{[^}]*grid-auto-rows: 1fr;/);
  assert.doesNotMatch(showcase.match(/\n\.oc-card-grid \{[^}]*\}/)[0], /(?:^|[\s;{])(?:block-size|height):/);
  const cards = read("parts/site-cards.css");
  assert.match(cards, /\.oc-shot-grid \{[^}]*grid-auto-rows: 1fr;/);
  assert.doesNotMatch(cards.match(/\.oc-shot-grid \{[^}]*\}/)[0], /(?:^|[\s;{])(?:block-size|height):/);
});

test("subgrid and band grids keep their own rows (the parts of a card share rows of different heights)", () => {
  // --subgrid comes after the base rule with the same specificity and sets its own tracks.
  assert.ok(showcase.indexOf(".oc-card-grid--subgrid { --_oc-card-rows: 1;") > showcase.indexOf("\n.oc-card-grid { display: grid;"));
  assert.match(showcase, /\.oc-card-grid--subgrid \{[^}]*grid-auto-rows: var\(--oc-card-tracks, auto\);/);
  assert.match(read("parts/app-mode-badge.css"), /\.oc-card-grid\.oc-card-grid--bands \{ grid-auto-rows: auto; \}/);
});
