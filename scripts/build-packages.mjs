// File: scripts/build-packages.mjs
// Builds the CSS of the npm packages (packages/*/dist) and the site copies in public/css.
// Map: OmniaCSS theme tokens (vendor oc-theme.css) -> read sources -> append parts/*.css (alphabetical) -> ui dist + min -> blocks dist + min
//      (+ pro.json names) -> public/css (+ oc-blocks-pro.css from vendor/omniaui-pro)
// Run: "npm run build:packages" (part of "npm run build").
//
// New components/blocks only ADD files: their CSS goes in packages/ui/src/parts/<name>.css or
// packages/blocks/src/parts/<name>.css. Every part is appended after the main CSS, so no shared file changes.

import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { transform } from "lightningcss";
import { stripSourceMap } from "../packages/ui/bin/lib/copy-js.mjs";

const root = process.cwd();
const r = (...p) => path.join(root, ...p);

// Main component sources, in cascade order. code-block.css (syntax colors) is a separate site file.
const UI_MAIN = ["components.css", "showcase.css", "docs-ui.css", "components-extra.css"];

const read = (file) => fs.readFile(file, "utf8");

// Semantic theme tokens (--oc-background, --oc-primary, ...) are defined once in @birdycom/omniacss
// (tokens/semantic.json -> dist/oc-theme.css, the same source as its desktop export) and put in front of
// the components here. Refresh the vendored copy with "npm run sync:omniacss".
const THEME = "vendor/omniacss/dist/oc-theme.css";
// Built Pro CSS + Pro block names, copied in by "npm run sync:site" in ../omniaUI-pro (no Pro markup or wrappers).
const PRO = "vendor/omniaui-pro";

/** Contents of every <dir>/parts/*.css, alphabetical, each with a small marker comment. */
async function parts(srcDir) {
  const dir = path.join(srcDir, "parts");
  let files = [];
  try { files = (await fs.readdir(dir)).filter((f) => f.endsWith(".css")).sort(); } catch { return []; }
  return Promise.all(files.map(async (f) => `/* parts/${f} */\n${await read(path.join(dir, f))}`));
}

// Browsers for minifying. Without targets lightningcss folds animation-timeline into the animation shorthand,
// which Chrome rejects, so scroll-driven animations stop. Same list as the omniacss CLI (--minify).
const v = (major, minor = 0) => (major << 16) | (minor << 8);
const MINIFY_TARGETS = { chrome: v(123), edge: v(123), firefox: v(120), safari: v(17, 5), ios_saf: v(17, 5) };
// Minifying turns CSS escapes back into raw characters ("\002192" -> "→"). Served as text/css without a charset, a
// non-UTF-8 page then shows "â†’". So non-ASCII in `content` goes back to a 6-digit escape after minifying.
const escapeContent = (css) => css.replace(/(\bcontent\s*:)([^;}]*)/g, (m, prop, value) =>
  prop + value.replace(/[^\x00-\x7F]/gu, (ch) => "\\" + ch.codePointAt(0).toString(16).padStart(6, "0")))
  // 0.18.1: lightningcss minifies "border-image: none" to an empty "border-image:" (an invalid declaration, so the
  // reset of .oc-btn was lost in the .min.css); put the none back.
  .replace(/(\bborder-image\s*:)\s*(?=[;}])/g, "$1none");

// The palette (--color-*, 430 kB) is a file of @birdycom/omniacss that the build tools read. A page that links the .min.css
// files has no build, so each .min.css carries the palette tokens it uses itself (0.19.6: without them the theme had no colors).
// In a layer: palette tokens of the page itself always win.
const PALETTE = "vendor/omniacss/dist/oc-colors.css";
export function usedPalette(css, paletteCss) {
  const palette = new Map([...paletteCss.matchAll(/^\s*(--color-[\w-]+):\s*([^;]+);/gm)].map((m) => [m[1], m[2]]));
  const used = new Set();
  const add = (text) => { for (const [, name] of text.matchAll(/var\((--color-[\w-]+)/g)) if (palette.has(name) && !used.has(name)) { used.add(name); add(palette.get(name)); } };
  add(css);
  return used.size ? `@layer oc-palette {\n  :root, :host {\n${[...used].sort().map((n) => `    ${n}: ${palette.get(n)};`).join("\n")}\n  }\n}\n` : "";
}

/** Write a CSS file and a minified copy next to it (<name>.min.css) for CDN use (jsDelivr/unpkg). */
async function writeWithMin(file, css) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, css);
  const { code } = transform({ filename: file, code: Buffer.from(usedPalette(css, await read(r(PALETTE))) + css), minify: true, targets: MINIFY_TARGETS });
  await fs.writeFile(file.replace(/\.css$/, ".min.css"), escapeContent(code.toString()));
  console.log("[packages]", path.relative(root, file), `(${css.length} bytes, min ${code.length} bytes)`);
}

async function main() {
  // @birdycom/omniaui — components (+ parts) and the Code-block colors.
  const uiSrc = r("packages/ui/src");
  const theme = await read(r(THEME)).catch(() => { throw new Error(`${THEME} is missing: run "npm run sync:omniacss" (needs ../omniacss built).`); });
  const uiMain = [theme, ...(await Promise.all(UI_MAIN.map((f) => read(path.join(uiSrc, f)))))];
  const uiParts = await parts(uiSrc);
  const codeBlock = await read(path.join(uiSrc, "code-block.css"));
  await fs.rm(r("packages/ui/dist"), { recursive: true, force: true });
  // Plain copies of the sources (e.g. "@birdycom/omniaui/showcase.css" style imports keep working).
  await fs.cp(uiSrc, r("packages/ui/dist"), { recursive: true });
  await fs.writeFile(r("packages/ui/dist/oc-theme.css"), theme);
  // components.css in dist = everything incl. parts and the Code-block, so one import gives all.
  await writeWithMin(r("packages/ui/dist/components.css"), [...uiMain, ...uiParts, codeBlock].join("\n"));

  // @birdycom/omniaui-blocks — block CSS (+ parts). HTML snippets in packages/blocks/blocks are published as-is.
  const blocksSrc = r("packages/blocks/src");
  const blocksCss = [await read(path.join(blocksSrc, "blocks.css")), ...(await parts(blocksSrc))].join("\n");
  await fs.rm(r("packages/blocks/dist"), { recursive: true, force: true });
  await fs.cp(blocksSrc, r("packages/blocks/dist"), { recursive: true });
  await writeWithMin(r("packages/blocks/dist/blocks.css"), blocksCss);
  // Names of the OmniaUI Pro blocks (no markup): the omniaui CLI uses them for a hint, the site for its Pro badges.
  const proManifest = JSON.parse(await read(r(PRO, "manifest.json")).catch(() => '{"items":[]}'));
  await fs.writeFile(r("packages/blocks/pro.json"), JSON.stringify(proManifest, null, 2) + "\n");

  // Site copies (same sources). The site loads the Code-block colors as a separate file.
  await fs.writeFile(r("public/css/oc-components.css"), [...uiMain, ...uiParts].join("\n"));
  await fs.writeFile(r("public/css/oc-code-syntax.css"), codeBlock);
  await fs.writeFile(r("public/css/oc-blocks.css"), blocksCss);
  // Pro block styles, so the site can show the Pro blocks as live previews (their code stays in the Pro repo).
  const proCss = await read(r(PRO, "pro.css")).catch(() => { console.warn(`[packages] ${PRO}/pro.css missing: Pro previews stay unstyled (run "npm run sync:site" in ../omniaUI-pro).`); return ""; });
  await fs.writeFile(r("public/css/oc-blocks-pro.css"), proCss);
  // List-table behaviour. The docs page loads /js/oc-data-table.js (the name turns auto-start on).
  await fs.mkdir(r("public/js"), { recursive: true });
  await fs.copyFile(r("packages/ui/src/data-table.js"), r("public/js/oc-data-table.js"));
  // Looping carousel (.oc-carousel--loop): the docs page loads /js/oc-carousel.js (the name turns auto-start on).
  await fs.copyFile(r("packages/ui/src/carousel.js"), r("public/js/oc-carousel.js"));
  // Barcode SVGs (.oc-barcode) and the date field, name card and avatar picker helpers: same auto-start by name.
  await fs.copyFile(r("packages/ui/src/barcode.js"), r("public/js/oc-barcode.js"));
  await fs.copyFile(r("packages/ui/src/form-extras.js"), r("public/js/oc-form-extras.js"));
  await fs.copyFile(r("packages/ui/src/lazy.js"), r("public/js/oc-lazy.js"));
  // Back link with a fallback (.oc-back-link[data-oc-back]): history.back() within the site, else its href.
  await fs.copyFile(r("packages/ui/src/back-link.js"), r("public/js/oc-back-link.js"));
  await fs.copyFile(r("packages/ui/src/contact-form.js"), r("public/js/oc-contact-form.js"));
  await fs.copyFile(r("packages/ui/src/fly.js"), r("public/js/oc-fly.js"));
  await fs.copyFile(r("packages/ui/src/particles.js"), r("public/js/oc-particles.js"));
  await fs.copyFile(r("packages/ui/src/toc.js"), r("public/js/oc-toc.js"));
  await fs.copyFile(r("packages/ui/src/theme.js"), r("public/js/oc-theme.js"));
  await fs.copyFile(r("packages/ui/src/language-select.js"), r("public/js/oc-language-select.js"));
  await fs.copyFile(r("packages/ui/src/combobox.js"), r("public/js/oc-combobox.js"));
  await fs.copyFile(r("packages/ui/src/calendar.js"), r("public/js/oc-calendar.js"));
  await fs.copyFile(r("packages/ui/src/countdown.js"), r("public/js/oc-countdown.js"));
  // Glass lens (.oc-glass, .oc-glass-bar): the displacement filter per sheet size, Chromium only.
  await fs.copyFile(r("packages/ui/src/glass-lens.js"), r("public/js/oc-glass-lens.js"));
  await fs.copyFile(r("packages/ui/src/logo.js"), r("public/js/oc-logo.js"));
  await fs.copyFile(r("packages/ui/src/tabs.js"), r("public/js/oc-tabs.js"));
  // 0.17.0: input masks/validation (data-oc-mask), app header "More" overflow (data-oc-nav-overflow), sidebar provider.
  await fs.copyFile(r("packages/ui/src/input-mask.js"), r("public/js/oc-input-mask.js"));
  await fs.copyFile(r("packages/ui/src/nav-overflow.js"), r("public/js/oc-nav-overflow.js"));
  await fs.copyFile(r("packages/ui/src/sidebar.js"), r("public/js/oc-sidebar.js"));
  // 0.18.0: app shell block: a link in the overlay sidebar or Escape closes it.
  await fs.copyFile(r("packages/ui/src/app-shell.js"), r("public/js/oc-app-shell.js"));
  // 0.18.0: sortable list (pointer drag + keyboard, [data-oc-sortable]).
  await fs.copyFile(r("packages/ui/src/sortable-list.js"), r("public/js/oc-sortable-list.js"));
  // 0.18.0: dropdown menu keyboard (WAI-ARIA menu button pattern on .oc-dropdown-menu).
  await fs.copyFile(r("packages/ui/src/menu.js"), r("public/js/oc-menu.js"));
  // 0.18.0: a popover (popovertarget, Livewire model) opened while a sheet or dialog still moves in waits until it stands still.
  await fs.copyFile(r("packages/ui/src/popover.js"), r("public/js/oc-popover.js"));
  // 0.18.0: rich text editor ([data-oc-rich-text]). Its engine (squire-rte, MIT) and sanitizer (DOMPurify) are optional peers an app
  // installs itself; the docs demo loads local copies from the root devDependencies (no CDN).
  await fs.copyFile(r("packages/ui/src/rich-text.js"), r("public/js/oc-rich-text.js"));
  // 0.19.0: agent bridge (data-agent opt-in, snapshot/query/act, optional WebMCP tools); the docs page ui/agents.html loads it.
  await fs.copyFile(r("packages/ui/src/agent.js"), r("public/js/oc-agent.js"));
  await fs.mkdir(r("public/js/vendor"), { recursive: true });
  // 0.18.0: without their .map files, so without the sourceMappingURL comment (no 404 in the devtools)
  for (const [from, to] of [["node_modules/squire-rte/dist/squire.js", "public/js/vendor/squire.js"], ["node_modules/dompurify/dist/purify.min.js", "public/js/vendor/purify.min.js"]]) {
    await fs.writeFile(r(to), stripSourceMap(await fs.readFile(r(from), "utf8")));
  }
  console.log(`[packages] public/css: oc-components.css (${uiParts.length} parts), oc-code-syntax.css, oc-blocks.css`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main().catch((err) => {
  console.error(err);
  process.exit(1);
});
