// File: packages/ui/test/v0180-paper-scope.test.mjs
// Map: paper is a light color scope on a dark page -> the light values match the light column of the OmniaCSS theme
//      (vendor oc-theme.css) -> the component tokens :root derives are set again -> light pages and the paper theme stay as they were

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(p, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const css = read("../src/parts/site-paper.css");
const theme = read("../../../vendor/omniacss/dist/oc-theme.css");

const SCOPE_SELECTOR = ':where([data-theme="dark"], .dark, .oc-theme-docs) .oc-paper,\n:where(:root:has(.oc-theme-switch input[value="dark"]:checked:not(.oc-theme-scope *))) .oc-paper,\n:where(.oc-theme-scope:has(.oc-theme-switch input[value="dark"]:checked)) .oc-paper {';
const scope = () => {
  const at = css.indexOf(SCOPE_SELECTOR);
  assert.ok(at > 0, "the dark-page scope rule exists");
  const body = css.slice(at + SCOPE_SELECTOR.length, css.indexOf("\n}", at));
  return Object.fromEntries([...body.matchAll(/^\s*(--[\w-]+): (.+);$/gm)].map((m) => [m[1], m[2]]));
};

test("paper sets the light theme tokens itself on a dark page (.dark, data-theme, theme switch)", () => {
  const s = scope();
  for (const t of ["background", "foreground", "muted", "muted-foreground", "card", "popover", "primary", "primary-foreground", "border", "input", "ring", "destructive", "success", "warning", "info"]) {
    assert.ok(s[`--oc-${t}`], `--oc-${t}`);
  }
  // the ink of the paper is the body text; the accent can be set per sheet
  assert.equal(s["--oc-foreground"], "var(--oc-paper-ink)");
  assert.equal(s["--oc-primary"], "var(--oc-paper-primary, var(--color-vividblue-95))");
  // no light-dark() and no hex: one fixed light value per token
  for (const [k, v] of Object.entries(s)) assert.doesNotMatch(v, /light-dark\(|#[0-9a-f]{3,8}\b/i, k);
});

test("the light values are the light column of the OmniaCSS theme tokens", () => {
  const s = scope();
  const light = {};
  for (const m of theme.matchAll(/^\s*(--oc-[\w-]+): light-dark\((var\(--color-[\w-]+\)|ok(?:lch\(from var\(--color-[\w-]+\) l c h|lab\(from var\(--color-[\w-]+\) l a b) \/ [\d.]+\)),/gm)) light[m[1]] = m[2];
  let compared = 0;
  for (const [k, v] of Object.entries(s)) {
    if (["--oc-foreground", "--oc-primary", "--oc-primary-foreground"].includes(k) || !light[k]) continue;
    // 0.19.0: oklch(from x l c h / a) and oklab(from x l a b / a) are the same colour (the theme may still be on oklch)
    const same = (s) => s.replace(/oklch\((from var\([^)]*\)) l c h /, "oklab($1 l a b ");
    assert.equal(same(v), same(light[k]), k);
    compared++;
  }
  assert.ok(compared >= 15, `compared ${compared} tokens`);
});

test("component tokens that :root derives from the theme are set again on the paper", () => {
  const s = scope();
  const semantic = new Set(Object.keys(s).filter((k) => theme.includes(`  ${k}: `)));
  const files = ["components.css", "components-extra.css", ...fs.readdirSync(new URL("../src/parts/", import.meta.url)).filter((f) => f.endsWith(".css") && !f.startsWith("media-glass")).map((f) => `parts/${f}`)];
  const derived = [];
  for (const f of files) {
    const src = read(`../src/${f}`).replace(/\/\*[\s\S]*?\*\//g, "");
    for (const m of src.matchAll(/(?:^|\})\s*:root\s*\{([^}]*)\}/g)) {
      for (const d of m[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
        if (!semantic.has(d[1]) && [...d[2].matchAll(/var\((--oc-[\w-]+)/g)].some((r) => semantic.has(r[1]))) derived.push(d[1]);
      }
    }
  }
  assert.ok(derived.length >= 20, `found ${derived.length}`);
  for (const k of derived) assert.ok(s[k], `${k} is derived on :root, so the paper sets it again`);
});

test("a light page and the paper theme are not changed by the scope", () => {
  // the scope only matches below a dark marker; .oc-paper itself keeps color-scheme: light and its own ink
  assert.doesNotMatch(css, /^\.oc-paper \{[^}]*--oc-foreground:/m);
  // .oc-paper-theme comes after the scope (same specificity), so its off-white page and card tokens win
  assert.ok(css.indexOf(".oc-paper-theme {") > css.indexOf(SCOPE_SELECTOR));
  assert.doesNotMatch(css.split("/* Paper theme")[0], /light-dark\(/);
});
