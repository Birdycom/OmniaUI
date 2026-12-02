// File: packages/ui/test/v0180-btn-color-classes.test.mjs
// Map: source (guards, (0,0,2) defaults, hover guard, module colour) -> browser: no colour class = as before ->
//      element rules never fill an .oc-btn -> bg/text/border classes win at rest -> hover/focus classes win ->
//      no hover class = utility fill kept on hover -> look-alike classes (text-sm, border-2) change nothing ->
//      module colour (guarded, filled in) -> variants keep their own look
// Colour classes on an .oc-btn win since 0.18.0 (bg-*, hover:bg-*, text-*, border-*), whatever the load order.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, "../src", f), "utf8")).replace(/\r\n/g, "\n");

test("btn colour classes: source: guarded (0,1,0) colours, (0,0,2) defaults, no colour in the base rule", async () => {
  const css = await read("components.css");
  const base = css.slice(css.indexOf("\n.oc-btn {"), css.indexOf("\n}", css.indexOf("\n.oc-btn {")));
  assert.doesNotMatch(base, /\bbackground:|\bcolor:|border-color:|border: /);
  assert.match(base, /border-width: 1px;\n\s+border-style: solid;/);
  assert.match(css, /\.oc-btn:not\(:where\(\[class\*="bg-"\]\)\) \{ background: var\(--oc-primary\); \}/);
  assert.match(css, /\.oc-btn:not\(:where\(\[class\*="text-"\]\)\) \{ color: var\(--oc-primary-foreground\); \}/);
  assert.match(css, /\.oc-btn:not\(:where\(\[class\*="border-"\]\)\) \{ border-color: transparent; \}/);
  assert.match(css, /:where\(\.oc-btn\):not\(x-oc-btn\):not\(y-oc-btn\) \{\n\s+background: var\(--oc-primary\);\n\s+color: var\(--oc-primary-foreground\);\n\s+border-color: transparent;/);
  // the hover mix steps aside for a bg-* class
  assert.match(css, /\.oc-btn--soft-info,\n\s+\[class\*="bg-"\]\n\)\):hover \{/);
  const mod = await read("parts/app-module-color.css");
  assert.match(mod, /\[class\*="bg-"\]\n\)\) \{\n\s+background: var\(--oc-module, var\(--oc-primary\)\);/);
  assert.match(mod, /\[class\*="text-"\]\n\)\) \{\n\s+color: var\(--oc-module-fg, var\(--oc-primary-foreground\)\);/);
  assert.match(mod, /\)\)\):not\(x-oc-btn\):not\(y-oc-btn\) \{/);
});

// ---------- browser: real cascade in Chrome (skipped when Playwright is not installed) ----------
const PW = process.env.PLAYWRIGHT_PATH || "D:/webdev/questpost/node_modules/playwright/index.mjs";
const havePw = existsSync(PW);

// Utilities as OmniaCSS writes them, loaded BEFORE the components (as on every site): (0,1,0), states (0,2,0).
const UTIL = `
.bg-green-60 { background-color: rgb(0, 128, 0); }
.hover\\:bg-green-95:hover { background-color: rgb(0, 64, 0); }
.focus\\:bg-green-95:focus { background-color: rgb(0, 64, 0); }
.text-white { color: rgb(255, 255, 255); }
.hover\\:text-yellow:hover { color: rgb(255, 255, 0); }
.border-red-50 { border-color: rgb(200, 0, 0); }
.text-sm { font-size: 0.875rem; }
.border-2 { border-width: 2px; }`;
const TOKENS = `:root { color-scheme: light; --oc-primary: rgb(10, 20, 200); --oc-primary-foreground: rgb(250, 250, 250);
  --oc-foreground: rgb(20, 20, 20); --oc-secondary: rgb(230, 230, 230); --oc-secondary-foreground: rgb(30, 30, 30);
  --oc-border: rgb(210, 210, 210); --oc-accent: rgb(240, 240, 240); --oc-accent-foreground: rgb(20, 20, 20);
  --oc-ring: rgb(0, 0, 0); --oc-radius: 6px; --oc-transition-fast: 0s; }
[data-module="test"] { --oc-module: rgb(0, 150, 100); --oc-module-fg: rgb(1, 2, 3); }
* { transition: none !important; }`;
// Element rules (a reset or a site sheet) loaded AFTER the components.
const ELEMENT = `button, a { background: rgb(255, 0, 0); color: rgb(255, 255, 0); border-color: rgb(0, 0, 255); }`;

const BODY = `
<button id="plain" class="oc-btn">Plain</button>
<a id="link-el" class="oc-btn" href="#x">Link element</a>
<button id="util" class="oc-btn bg-green-60 hover:bg-green-95 text-white">Utility + hover</button>
<button id="util-nohover" class="oc-btn bg-green-60 text-white">Utility, no hover class</button>
<button id="hover-only" class="oc-btn hover:bg-green-95 hover:text-yellow">Hover class only</button>
<button id="focus" class="oc-btn focus:bg-green-95">Focus class</button>
<button id="border" class="oc-btn border-red-50">Border colour</button>
<button id="lookalike" class="oc-btn text-sm border-2">Look-alike classes</button>
<button id="default" class="oc-btn oc-btn--default bg-green-60">Default variant</button>
<button id="secondary" class="oc-btn oc-btn--secondary">Secondary</button>
<div data-module="test">
  <button id="mod" class="oc-btn">Module</button>
  <button id="mod-sm" class="oc-btn text-sm">Module text-sm</button>
  <button id="mod-util" class="oc-btn bg-green-60 text-white">Module + utility</button>
</div>`;

async function withPage(fn) {
  const { chromium } = await import(pathToFileURL(PW).href);
  const browser = await chromium.launch({ channel: "chrome", headless: true }).catch(() => chromium.launch({ headless: true }));
  try {
    const page = await browser.newPage();
    const ui = (await read("components.css")) + "\n" + (await read("parts/app-module-color.css"));
    await page.setContent(`<!doctype html><html><head><style>${TOKENS}</style><style>${UTIL}</style><style>${ui}</style>
      <style id="element"></style></head><body>${BODY}</body></html>`);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
    const { root } = await cdp.send("DOM.getDocument");
    const style = async (id, pseudo = []) => {
      const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: `#${id}` });
      await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: pseudo });
      // colours read back through a canvas, so oklab() from color-mix() compares as rgb()
      const s = await page.$eval(`#${id}`, (e) => {
        const x = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
        const rgb = (v) => {
          x.clearRect(0, 0, 1, 1); x.fillStyle = v; x.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = x.getImageData(0, 0, 1, 1).data;
          return a === 0 ? "rgba(0, 0, 0, 0)" : `rgb(${r}, ${g}, ${b})`;
        };
        const c = getComputedStyle(e);
        return { bg: rgb(c.backgroundColor), fg: rgb(c.color), border: rgb(c.borderTopColor), bw: c.borderTopWidth };
      });
      await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: [] });
      return s;
    };
    await fn({ page, style, setElementRules: (css) => page.$eval("#element", (e, c) => { e.textContent = c; }, css) });
  } finally { await browser.close(); }
}

const PRIMARY = { bg: "rgb(10, 20, 200)", fg: "rgb(250, 250, 250)", border: "rgba(0, 0, 0, 0)" };

test("btn colour classes: browser: no colour class looks as before, element rules never fill it", { skip: !havePw && "Playwright not found" }, async () => {
  await withPage(async ({ style, setElementRules }) => {
    for (const rules of ["", ELEMENT]) {
      await setElementRules(rules);
      for (const id of ["plain", "link-el", "lookalike"]) {
        const s = await style(id);
        assert.equal(s.bg, PRIMARY.bg, `${id} fill (${rules ? "with" : "without"} element rules)`);
        assert.equal(s.fg, PRIMARY.fg, `${id} label`);
        assert.equal(s.border, PRIMARY.border, `${id} border`);
      }
      assert.equal((await style("lookalike")).bw, "1px", "border width stays the button's own, as before");
      // module colour, also with a look-alike class
      for (const id of ["mod", "mod-sm"]) {
        const s = await style(id);
        assert.equal(s.bg, "rgb(0, 150, 100)", `${id} module fill`);
        assert.equal(s.fg, "rgb(1, 2, 3)", `${id} module label`);
      }
      // hover keeps the primary fill (default --oc-btn-hover-mix 100%)
      assert.equal((await style("plain", ["hover"])).bg, PRIMARY.bg);
      // variants keep their own look
      assert.equal((await style("secondary")).bg, "rgb(230, 230, 230)");
    }
  });
});

test("btn colour classes: browser: bg/text/border classes win at rest, on hover and on focus", { skip: !havePw && "Playwright not found" }, async () => {
  await withPage(async ({ style, setElementRules }) => {
    for (const rules of ["", ELEMENT]) {
      await setElementRules(rules);
      let s = await style("util");
      assert.equal(s.bg, "rgb(0, 128, 0)"); assert.equal(s.fg, "rgb(255, 255, 255)");
      assert.equal((await style("util", ["hover"])).bg, "rgb(0, 64, 0)", "hover:bg-* wins on hover");
      assert.equal((await style("util-nohover", ["hover"])).bg, "rgb(0, 128, 0)", "no hover class: keeps the utility fill");
      s = await style("hover-only");
      assert.equal(s.bg, PRIMARY.bg, "hover-only: primary at rest");
      assert.equal(s.fg, PRIMARY.fg);
      s = await style("hover-only", ["hover"]);
      assert.equal(s.bg, "rgb(0, 64, 0)"); assert.equal(s.fg, "rgb(255, 255, 0)");
      assert.equal((await style("focus", ["focus"])).bg, "rgb(0, 64, 0)", "focus:bg-* wins on focus");
      assert.equal((await style("border")).border, "rgb(200, 0, 0)", "border colour class wins");
      assert.equal((await style("default")).bg, "rgb(0, 128, 0)", "also on --default");
      s = await style("mod-util");
      assert.equal(s.bg, "rgb(0, 128, 0)"); assert.equal(s.fg, "rgb(255, 255, 255)");
    }
  });
});
