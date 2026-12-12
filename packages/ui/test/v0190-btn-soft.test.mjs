// File: packages/ui/test/v0190-btn-soft.test.mjs
// Map: .oc-btn--soft (0.19.0) -> calm vertical gradient from colour tokens through light-dark() (colour stops as the base,
//      light-dark() of two gradients behind @supports) -> colour: tone class, data-module, --oc-btn-tone, own ends ->
//      hover / pressed steps, no glow -> kept out of the primary hover and module rules -> docs demos (badge, all code
//      tabs, only data variables in style) -> size cards: buttons start on one line

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, "../src", f), "utf8")).replace(/\r\n/g, "\n");
const readRepo = async (f) => (await fs.readFile(path.resolve(here, "../../..", f), "utf8")).replace(/\r\n/g, "\n");
/** The declarations of the first rule whose selector is exactly `sel` (at the start of a line, any indent). */
const rule = (css, sel, from = 0) => {
  const m = new RegExp(`\\n\\s*${sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{`).exec(css.slice(from));
  assert.ok(m, `rule ${sel} not found`);
  const i = from + m.index;
  return css.slice(css.indexOf("{", i) + 1, css.indexOf("}", i));
};
const has = (text, s) => assert.ok(text.includes(s), s);
const demoOf = (html, title) => {
  const i = html.indexOf(`<oc-demo title="${title}">`);
  assert.ok(i >= 0, title);
  return html.slice(i, html.indexOf("</oc-demo>", i));
};

test(".oc-btn--soft: neutral token gradient through light-dark() colour stops, readable label, thin edge, no glow", async () => {
  const css = await read("components.css");
  const r = rule(css, ".oc-btn--soft");
  // without a tone the chains fall back to the neutral tokens: white-2 -> mistblue-20 (light), black-40 -> black-20 (dark)
  has(r, "--oc-btn-soft-lf: var(--oc-btn-soft-from, var(--oc-btn-soft-tint-lf, var(--color-white-2)));");
  has(r, "--oc-btn-soft-lt: var(--oc-btn-soft-to, var(--oc-btn-soft-tint-lt, var(--color-mistblue-20)));");
  // a near-black own colour must not darken the deep end so far that the pressed label drops under 4.5:1
  has(r, "--oc-btn-soft-tint-lt: oklch(from color-mix(in oklab, var(--oc-btn-tone) 24%, var(--color-white-2)) max(l, 0.85) c h);");
  has(r, "--oc-btn-soft-df: var(--oc-btn-soft-from, var(--oc-btn-soft-tint-df, var(--color-black-40)));");
  has(r, "--oc-btn-soft-dt: var(--oc-btn-soft-to, var(--oc-btn-soft-tint-dt, var(--color-black-20)));");
  has(r, "--oc-btn-soft-fg: var(--oc-btn-soft-ink, var(--oc-btn-soft-tint-ink, light-dark(var(--color-black-40), var(--color-white-2))));");
  has(r, "color-mix(in oklab, light-dark(var(--oc-btn-soft-lf), var(--oc-btn-soft-df)), var(--oc-btn-soft-fg) var(--oc-btn-soft-shade)),");
  assert.match(r, /background: linear-gradient\(/);
  assert.match(r, /\) border-box;/);
  has(r, "color: var(--oc-btn-soft-fg);");
  assert.doesNotMatch(r, /box-shadow|filter|#[0-9a-f]{3,6}\b/i, "calm and flat: no glow, no raw colours");
});

test(".oc-btn--soft: one variable colours it (--oc-btn-tone without fallback: unset, the neutral tokens win)", async () => {
  const css = await read("components.css");
  const r = rule(css, ".oc-btn--soft");
  for (const n of ["lf", "df", "dt"]) {
    assert.match(r, new RegExp(`--oc-btn-soft-tint-${n}: color-mix\\(in oklab, var\\(--oc-btn-tone\\) \\d+%, var\\(--color-(white-2|black-\\d+)\\)\\);`), n);
  }
  // the deep light end: the tone mix, clamped to L 0.85 or more (asserted in full in the first test)
  assert.match(r, /--oc-btn-soft-tint-lt: oklch\(from color-mix\(in oklab, var\(--oc-btn-tone\) \d+%, var\(--color-white-2\)\) max\(l, 0\.85\) c h\);/);
  // label: never lighter than L 0.38 in light mode, never darker than L 0.9 in dark mode (4.5:1 on its own gradient)
  has(r, "--oc-btn-soft-tint-ink: light-dark(oklch(from var(--oc-btn-tone) min(l, 0.38) min(c, 0.11) h), oklch(from var(--oc-btn-tone) max(l, 0.9) min(c, 0.05) h));");
  assert.doesNotMatch(r, /var\(--oc-btn-tone,/, "no fallback on --oc-btn-tone");
  // a tone class next to --soft only gives its colour: the tinted row-action look steps aside
  has(css, '.oc-btn[class*="oc-btn--soft-"]:not(:where(.oc-btn--soft)) {');
  has(css, '.oc-btn[class*="oc-btn--soft-"]:not(:where(.oc-btn--soft)):hover:not(:disabled, [disabled], [aria-disabled="true"]) {');
  const mod = await read("parts/app-module-color.css");
  has(mod, '.oc-btn--soft:where([data-module]):not(:where([class*="oc-btn--soft-"])) { --oc-btn-tone: var(--oc-module, var(--oc-primary)); }');
});

test(".oc-btn--soft: light-dark() with images only behind @supports, so older browsers keep the colour-stop gradient", async () => {
  const css = await read("components.css");
  const at = css.indexOf("@supports (background-image: light-dark(linear-gradient(white, white), linear-gradient(black, black))) {\n  .oc-btn--soft {");
  assert.ok(at > 0, "@supports block for light-dark() images");
  const inner = rule(css, ".oc-btn--soft", at);
  assert.match(inner, /background-image: light-dark\(\s*linear-gradient\(color-mix\(in oklab, var\(--oc-btn-soft-lf\)/);
  // before it (the base rule, comments left out) no light-dark() of images: a var() in it would wipe out the fallback
  const before = css.slice(css.indexOf("/* Soft (0.19.0)"), at).replace(/\/\*[\s\S]*?\*\//g, "");
  assert.doesNotMatch(before, /light-dark\(\s*linear-gradient/);
});

test(".oc-btn--soft: hover and pressed mix the ends towards the label; opacity stays 1", async () => {
  const css = await read("components.css");
  has(css, '.oc-btn--soft:hover,\n.oc-btn--soft[aria-expanded="true"] { --oc-btn-soft-shade: 8%; }\n.oc-btn--soft:is(:hover, [aria-expanded="true"]):not(:disabled, [disabled], [aria-disabled="true"]) { opacity: 1; }');
  has(css, '.oc-btn--soft:active,\n.oc-btn--soft[aria-pressed="true"] { --oc-btn-soft-shade: 14%; }');
});

test(".oc-btn--soft stays out of the primary hover fill and the module colour rules", async () => {
  const css = await read("components.css");
  const hoverList = css.slice(css.indexOf(".oc-btn:not(:where(\n  .oc-btn--secondary"), css.indexOf(")):hover {"));
  assert.ok(hoverList.includes(".oc-btn--soft, .oc-btn--soft-primary"), "primary hover rule skips --soft");
  const mod = await read("parts/app-module-color.css");
  assert.equal(mod.split(".oc-btn--soft, .oc-btn--soft-primary").length - 1, 3, "all three module rules skip --soft");
});

test("Button page: soft gradient demos with the v0.19.0 badge on the heading and every code tab", async () => {
  const html = await readRepo("apps/site/src/content/ui/components/button.html");
  assert.match(html, /<h3 class="oc-section-content__title mt-2" id="soft-gradient">Soft gradient <span class="oc-badge-version">v0\.19\.0<\/span><\/h3>/);
  const demo = demoOf(html, "Button - soft gradient");
  for (const lang of ["html", "tsx", "vue", "blade", "livewire"]) has(demo, `<oc-code lang="${lang}">`);
  const preview = demo.slice(0, demo.indexOf("<oc-code"));
  assert.equal(preview.split('class="oc-btn oc-btn--soft').length - 1, 16, "8 buttons per scheme in the preview");
  assert.ok(preview.includes("scheme-light") && preview.includes("scheme-dark"));
  for (const s of ["oc-btn--xs", "oc-btn--sm", "oc-btn--lg", "oc-btn--icon", 'aria-busy="true"', "disabled"]) has(preview, s);
  assert.doesNotMatch(demo, /\sstyle="/, "no style attributes");
  has(html, "<tr><td><code>.oc-btn--soft</code></td>");

  const colours = demoOf(html, "Button - soft gradient colours");
  for (const lang of ["html", "tsx", "vue", "blade", "livewire"]) has(colours, `<oc-code lang="${lang}">`);
  const cp = colours.slice(0, colours.indexOf("<oc-code"));
  for (const t of ["primary", "success", "warning", "destructive", "info"]) {
    assert.equal(cp.split(`oc-btn--soft oc-btn--soft-${t}"`).length - 1, ["success", "destructive"].includes(t) ? 6 : 4, `${t}: text and icon rows (plus disabled / loading), both schemes`);
    assert.equal(cp.split(`oc-btn--soft oc-btn--soft-${t} oc-btn--icon"`).length - 1, 2, `${t}: icon only, both schemes`);
  }
  // every colour has an icon-before/after button and an icon-only button with an aria-label, in both schemes
  const buttons = [...cp.matchAll(/<button [^>]*>.*?<\/button>/g)].map((m) => m[0]);
  assert.equal(buttons.length, 2 * (8 * 3 + 4), "per scheme: 8 text, 8 with an icon, 8 icon only, 4 loading/disabled");
  for (const b of buttons.filter((b) => b.includes("oc-btn--icon"))) {
    assert.match(b, /aria-label="[^"]+"/, b);
    assert.match(b, />\s*<iconify-icon icon="mdi:[\w-]+" aria-hidden="true"><\/iconify-icon><\/button>$/, b);
  }
  assert.ok(buttons.some((b) => /><iconify-icon icon="mdi:[\w-]+" aria-hidden="true"><\/iconify-icon>[A-Z]/.test(b)), "icon before");
  assert.ok(buttons.some((b) => /[a-z]<iconify-icon icon="mdi:[\w-]+" aria-hidden="true"><\/iconify-icon><\/button>/.test(b)), "icon after");
  assert.ok(buttons.some((b) => /aria-busy="true" disabled><iconify-icon/.test(b)), "loading with an icon");
  assert.doesNotMatch(cp, /lucide|heroicon|fa-/i, "only Omnia webicons");
  assert.equal(cp.split('data-module="').length - 1, 2 * 7, "module colours per scheme: teal 4x, purple 3x");
  for (const t of ['tone="primary"', 'module="teal"', "--oc-btn-tone: var(--color-coral-60)"]) has(colours, t);
  // the code tabs carry the same icons as the preview
  for (const n of ["mdi:content-save-outline", "mdi:delete-outline", "mdi:open-in-new", "mdi:heart-outline", "mdi:information-outline"]) {
    for (const lang of ["html", "tsx", "vue", "blade", "livewire"]) {
      const tab = colours.slice(colours.indexOf(`<oc-code lang="${lang}">`)).split("</oc-code>")[0];
      assert.ok(tab.includes(n), `${lang}: ${n}`);
    }
  }
  // only data variables in style attributes
  for (const m of colours.matchAll(/style="([^"]*)"/g)) assert.match(m[1], /^--[\w-]+: [^;]+$/, m[1]);
});

test("Button page, sizes: the buttons in the size cards start on one line (top-aligned, no fixed stage height)", async () => {
  const html = await readRepo("apps/site/src/content/ui/components/button.html");
  const start = html.indexOf('<oc-demo title="Button - sizes">');
  const preview = html.slice(start, html.indexOf("<oc-code", start));
  const stages = preview.match(/<div class="oc-eg__stage[^"]*"/g) ?? [];
  assert.equal(stages.length, 5);
  for (const s of stages) {
    assert.ok(s.includes("align-items-start"), `top-aligned: ${s}`);
    assert.doesNotMatch(s, /align-items-center|oc-eg__stage--h-/, `centred or fixed height puts buttons of other heights on other tops: ${s}`);
  }
});
