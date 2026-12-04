// File: packages/ui/test/v0180-app-shell.test.mjs
// Regression (0.18.0, app shell block): (3) the hidden checkbox no longer has a fixed "Collapse sidebar" name: toggleLabel
// in every layer, default "Toggle sidebar" (also right on a phone, where it opens the sidebar); (4) its keyboard focus
// shows on the header button (CSS); (6) below 48rem a link in the open sidebar and Escape close it: app-shell.js, and
// Blade / Livewire carry the very same code inline.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const core = (src) => src.split("// <oc-app-shell-core>")[1].split("// </oc-app-shell-core>")[0].split("\n").map((l) => l.trim()).filter(Boolean).join("\n");

const LAYERS = {
  html: "packages/blocks/blocks/app-shell.html",
  react: "packages/react/src/blocks/BlockAppShell.tsx",
  vue: "packages/vue/src/blocks/OcBlockAppShell.vue",
  blade: "php-packages/omniaui-laravel/resources/views/components/block/app-shell.blade.php",
  site: "apps/site/src/content/ui/blocks/app-shell.html",
};

test("no layer names the toggle checkbox 'Collapse sidebar' any more", () => {
  for (const [layer, file] of Object.entries(LAYERS)) assert.doesNotMatch(read(file), /Collapse sidebar/, layer);
});

test("toggleLabel is a prop in React, Vue and Blade (default Toggle sidebar) and names the checkbox", () => {
  assert.match(read(LAYERS.react), /toggleLabel = "Toggle sidebar"/);
  assert.match(read(LAYERS.react), /aria-label=\{toggleLabel\}/);
  assert.match(read(LAYERS.vue), /toggleLabel: 'Toggle sidebar'/);
  assert.match(read(LAYERS.vue), /:aria-label="toggleLabel"/);
  const blade = read(LAYERS.blade);
  assert.match(blade, /'toggleLabel' => 'Toggle sidebar'/);
  assert.match(blade, /aria-label="\{\{ \$toggleLabel \}\}"/);
  assert.match(read("php-packages/omniaui-laravel/resources/views/components/block/app-header.blade.php"), /'toggleLabel' => 'Toggle sidebar'/);
  assert.match(read(LAYERS.html), /class="oc-block-shell-toggle"[^>]*aria-label="Toggle sidebar"/);
});

test("keyboard focus on the hidden checkbox shows on the header button (ring + tooltip)", () => {
  const css = read("packages/blocks/src/blocks.css").replace(/\/\*[\s\S]*?\*\//g, "");
  assert.match(css, /\.oc-block-shell:has\(> \.oc-block-shell-toggle:focus-visible\) :is\(\.oc-block-appbar > label\[for\], \.oc-block-shell-menu-button\)\s*\{[^}]*outline:\s*2px solid var\(--oc-ring\)/);
  assert.match(css, /\.oc-block-shell:has\(> \.oc-block-shell-toggle:focus-visible\) \.oc-block-appbar > label\.oc-tooltip\[for\]::after\s*\{[^}]*opacity:\s*1/);
});

test("Blade carries the same close code as app-shell.js, once per page, in its own scope", () => {
  const js = read("packages/ui/src/app-shell.js");
  const blade = read(LAYERS.blade);
  assert.equal(core(blade), core(js));
  assert.match(blade, /@once\s*<script>\s*\(\(\) => \{[\s\S]*ocShellListen\(\);\s*\}\)\(\);\s*<\/script>\s*@endonce/);
});

test("React and Vue start the close handling; the site page and copy-js ship the script", () => {
  assert.match(read(LAYERS.react), /useEffect\(\(\) => \{ initAppShells\(\); \}, \[\]\)/);
  assert.match(read(LAYERS.vue), /onMounted\(\(\) => initAppShells\(\)\)/);
  assert.match(read(LAYERS.site), /<script type="module" src="\/js\/oc-app-shell\.js"><\/script>/);
  assert.match(read("packages/ui/bin/lib/copy-js.mjs"), /"dist\/app-shell\.js", "oc-app-shell\.js"/);
  assert.match(read("packages/ui/package.json"), /"\.\/app-shell\.js": "\.\/dist\/app-shell\.js"/);
});

test("the shell links and Escape only close an overlay (small screen or narrow shell), never the folded rail", () => {
  const js = read("packages/ui/src/app-shell.js");
  assert.match(js, /\(max-width: 47\.99rem\)/);
  assert.match(js, /OC_SHELL_NARROW_REM = 44/);
  assert.match(js, /\.oc-block-shell > \.oc-sidebar a\[href\]/);
  assert.match(js, /event\.key !== "Escape"/);
  assert.match(js, /new Event\("change", \{ bubbles: true \}\)/, "a v-model / wire:model hears the close");
});
