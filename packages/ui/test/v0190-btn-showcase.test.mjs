// File: packages/ui/test/v0190-btn-showcase.test.mjs
// Map: gradient / glass / pill / accent presets (0.19.0) -> each variant has its own values (the gradient ends differ,
//      glass blurs, pill rounds, every accent preset its own colours) -> the docs demo shows each one in its own card,
//      glass on a photo, with all code tabs and no style attributes
// Why: on the button page the gradient looked like a flat fill (both ends capped at L 0.5 gave the same colour) and glass
// was a 4% surface without blur on a plain background, so it looked like an outline button.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, "../src", f), "utf8")).replace(/\r\n/g, "\n");
const readRepo = async (f) => (await fs.readFile(path.resolve(here, "../../..", f), "utf8")).replace(/\r\n/g, "\n");
const rule = (css, sel) => {
  const i = css.indexOf(`\n${sel} {`);
  assert.ok(i >= 0, `rule ${sel} not found`);
  return css.slice(css.indexOf("{", i) + 1, css.indexOf("}", i));
};
const decl = (body, prop) => {
  const m = new RegExp(`(?:^|[;\\s])${prop.replace(/[-]/g, "\\-")}:\\s*([^;]+);`).exec(body);
  return m ? m[1].trim() : null;
};

test("gradient: two different ends (the end 0.1 deeper and further towards --oc-accent-to), not one flat colour", async () => {
  const css = await read("showcase.css");
  const r = rule(css, ".oc-btn--gradient");
  const from = decl(r, "--oc-btn-gradient-from");
  const to = decl(r, "--oc-btn-gradient-to");
  assert.notEqual(from, to);
  assert.match(to, /calc\(min\(l, 0\.5\) - 0\.1\)/, "the end is deeper than the start");
  assert.match(to, /var\(--oc-accent-from\) 45%, var\(--oc-accent-to\)/, "and leans towards the second accent colour");
  assert.match(decl(r, "background"), /^linear-gradient\(135deg, var\(--oc-btn-gradient-from\), var\(--oc-btn-gradient-to\)\) border-box$/);
  assert.doesNotMatch(r, /box-shadow/, "no glow");
});

test("one glass: the glass button, the liquid sheet, the bar and the glass header share one set of rules and tokens", async () => {
  const liquid = await read("parts/media-glass-liquid.css");
  // the tokens exist once, on :root
  const root = rule(liquid, ":root");
  for (const t of ["--oc-liquid-tint", "--oc-liquid-tint-hover", "--oc-liquid-edge", "--oc-liquid-blur", "--oc-liquid-boost", "--oc-liquid-filter", "--oc-liquid-shadow", "--oc-liquid-inner", "--oc-liquid-rim"]) {
    assert.ok(decl(root, t), t);
    assert.equal(liquid.split(`\n  ${t}:`).length - 1, 1, `${t} defined once`);
  }
  // the glass builds its filter where it is drawn, so --oc-liquid-blur on one sheet (--clear, --frost) or a parent counts;
  // the whole filter on :root is for other readers (OmniaCSS .glass)
  assert.equal(decl(root, "--oc-liquid-filter"), "blur(var(--oc-liquid-blur)) var(--oc-liquid-boost)");
  assert.equal(decl(root, "--oc-liquid-boost"), "saturate(1.9) brightness(1.1) contrast(1.05)");
  assert.doesNotMatch(liquid, /backdrop-filter: var\(--oc-liquid-filter\)/, "a filter that resolved on :root would ignore a blur per sheet");
  // the button sits in the same selector lists as the sheet and the bar: base, glass layer and rim
  const sel = (tail) => new RegExp(`\\.oc-glass--liquid${tail},\\n\\.oc-glass-bar${tail},\\n\\.oc-site-header--glass \\.oc-site-header__inner${tail},\\n\\.oc-btn--glass(:not\\(\\[aria-busy="true"\\]\\))?${tail} \\{`);
  assert.match(liquid, sel(""));
  assert.match(liquid, sel("::after"));
  assert.match(liquid, sel("::before"));
  const layer = liquid.slice(liquid.indexOf(".oc-btn--glass::after {"));
  for (const d of ["background: var(--oc-liquid-tint);", "box-shadow: var(--oc-liquid-inner);", "backdrop-filter: blur(var(--oc-liquid-blur)) var(--oc-liquid-boost);"]) assert.ok(layer.slice(0, layer.indexOf("}")).includes(d), d);
  // no second glass recipe for the button anywhere else
  for (const f of ["components.css", "showcase.css", "components-extra.css"]) {
    const css = await read(f);
    assert.doesNotMatch(css, /\.oc-btn--glass[^{,]*\{[^}]*(backdrop-filter|background)/, `${f}: no own glass for the button`);
  }
  // with glass-lens.js (Chromium) the button bends its backdrop like the sheet and the bar
  const { LENS_SELECTOR } = await import("../src/glass-lens.js");
  assert.match(LENS_SELECTOR, /\.oc-glass, \.oc-glass-bar, \.oc-btn--glass,/);
  assert.match(await read("parts/media-glass.css"), /:is\(\.oc-glass, \.oc-glass-bar, \.oc-btn--glass\)\[data-oc-lens\]::after \{/);
  // hover only swaps the tint token; opacity: 1 only for a button that is not disabled
  assert.match(liquid, /\.oc-btn--glass:hover,\n\.oc-btn--glass\[aria-expanded="true"\] \{ --oc-liquid-tint: var\(--oc-liquid-tint-hover\); \}\n\.oc-btn--glass:is\(:hover, \[aria-expanded="true"\]\):not\(:disabled, \[disabled\], \[aria-disabled="true"\]\) \{ opacity: 1; \}/);
});

test("glass edge: a contrast line outside the rim, so the glass button shows its edge on a plain page", async () => {
  const liquid = await read("parts/media-glass-liquid.css");
  // the line is one token pair on :root, mixed where the glass is drawn
  const root = rule(liquid, ":root");
  for (const t of ["--oc-liquid-line-strength", "--oc-liquid-line"]) {
    assert.ok(decl(root, t), t);
    assert.equal(liquid.split(`\n  ${t}:`).length - 1, 1, `${t} defined once`);
  }
  assert.equal(decl(root, "--oc-liquid-line"), "light-dark(oklch(0% 0 0deg), oklch(100% 0 0deg))");
  assert.ok(!decl(root, "--oc-liquid-line").includes("var(--oc-foreground)"), "no foreground var in the line token");
  // enough contrast against the page
  assert.ok(parseFloat(decl(root, "--oc-liquid-line-strength")) >= 45, "the line is at least 45%");
  // the shared rule draws it as a 1px ring outside the border, not under the white specular rim
  const i = liquid.indexOf("\n.oc-btn--glass {");
  assert.ok(i >= 0, "shared rule found");
  assert.ok(liquid.slice(i, liquid.indexOf("}", i)).includes("box-shadow: 0 0 0 1px color-mix(in oklab, var(--oc-liquid-line) var(--oc-liquid-line-strength), transparent), var(--oc-liquid-shadow);"));
});

test("pill rounds the ends; every accent preset has its own pair of colours", async () => {
  const css = await read("showcase.css");
  assert.equal(decl(rule(css, ".oc-btn--pill"), "border-radius"), "999px");
  const presets = [...css.matchAll(/^\.oc-accent--(\w+) \{ --oc-accent-from: ([^;]+); --oc-accent-to: ([^;]+); \}$/gm)];
  assert.ok(presets.length >= 7, "seven accent presets");
  const pairs = new Set(presets.map((m) => `${m[2]}|${m[3]}`));
  assert.equal(pairs.size, presets.length, "no two presets share their colours");
  for (const m of presets) assert.notEqual(m[2], m[3], `${m[1]}: two ends`);
});

test("button page: gradient, accents, glass on a photo and pill each in their own card, with every code tab", async () => {
  const html = await readRepo("apps/site/src/content/ui/components/button.html");
  const i = html.indexOf('<oc-demo title="Button - showcase">');
  const demo = html.slice(i, html.indexOf("</oc-demo>", i));
  const preview = demo.slice(0, demo.indexOf("<oc-code"));
  const names = [...preview.matchAll(/<code class="oc-eg__name">([^<]+)<\/code>/g)].map((m) => m[1]);
  assert.deepEqual(names, [".oc-btn--gradient", ".oc-accent--*", ".oc-btn--glass", ".oc-btn--pill"]);
  // gradient next to the flat default, three accents, glass over an image, pills
  assert.match(preview, /<button type="button" class="oc-btn">Default<\/button>\s*<a class="oc-btn oc-btn--gradient"/);
  for (const a of ["green", "orange", "violet"]) assert.ok(preview.includes(`oc-btn--gradient oc-accent--${a}`), a);
  const glass = preview.slice(preview.indexOf(".oc-btn--glass</code>"), preview.indexOf(".oc-btn--pill</code>"));
  assert.match(glass, /<img class="absolute inset-0 w-full h-full object-cover" src="\/img\/blocks\/auth-split-photo\.webp" alt="" aria-hidden="true">/);
  assert.equal(glass.split('class="oc-btn oc-btn--glass').length - 1, 2);
  for (const lang of ["html", "tsx", "vue", "blade", "livewire"]) {
    const tab = demo.slice(demo.indexOf(`<oc-code lang="${lang}">`));
    assert.ok(demo.includes(`<oc-code lang="${lang}">`), lang);
    for (const s of ["oc-accent--violet", "auth-split-photo.webp", "glass"]) assert.ok(tab.slice(0, tab.indexOf("</oc-code>")).includes(s), `${lang}: ${s}`);
  }
  assert.doesNotMatch(demo, /\sstyle="/);
});
