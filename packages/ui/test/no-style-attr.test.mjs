// File: packages/ui/test/no-style-attr.test.mjs
// Map: list of pages and snippets that are free of style attributes -> fail on any style attribute in them, in the
//      preview and in every code tab (HTML, React, Vue, Blade, Livewire), literal or escaped (&lt;div style="…"&gt;)
// 0.18.0: layout and colors come from OmniaCSS utilities or component / docs modifier classes, never from style="…",
// style={{…}} or :style. A <style> element (CSS in the example) is fine. Add a page here once it is cleaned up.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

export const STYLE_FREE = [
  "apps/site/src/content/ui/components/button.html",
  "packages/ui/snippets/button.html",
  "apps/site/src/content/ui/components/kbd.html",
  "apps/site/src/content/ui/components/breadcrumb.html",
  "apps/site/src/content/ui/blocks/module-header.html",
  "apps/site/src/content/ui/blocks/product-editor.html",
  "apps/site/src/content/ui/blocks/shop-checkout.html",
  "apps/site/src/content/ui/blocks/showcase.html",
  "apps/site/src/content/ui/blocks/spotlight-cards.html",
  "apps/site/src/content/ui/blocks/two-factor.html",
  "apps/site/src/content/ui/blocks/type-picker.html",
  "apps/site/src/content/ui/components/accordion-accent.html",
  "apps/site/src/content/ui/components/alpha-tabs.html",
  "apps/site/src/content/ui/components/avatar-picker.html",
  "apps/site/src/content/ui/components/back-link.html",
  "apps/site/src/content/ui/components/calendar.html",
  "apps/site/src/content/ui/components/callout.html",
  "apps/site/src/content/ui/components/carousel.html",
  "apps/site/src/content/ui/components/chip-filter.html",
  "apps/site/src/content/ui/components/code-plate.html",
  "apps/site/src/content/ui/components/collapsible.html",
  "apps/site/src/content/ui/components/command.html",
  "apps/site/src/content/ui/components/date-field.html",
  "apps/site/src/content/ui/components/date-picker.html",
  "apps/site/src/content/ui/components/definition-list.html",
  "apps/site/src/content/ui/components/dropdown.html",
  "apps/site/src/content/ui/components/dropdown-menu.html",
  "apps/site/src/content/ui/components/empty-state.html",
  "apps/site/src/content/ui/components/form-section.html",
  "apps/site/src/content/ui/components/greeting.html",
  "apps/site/src/content/ui/components/icon-list.html",
  "apps/site/src/content/ui/components/image-zoom.html",
  "apps/site/src/content/ui/components/language-select.html",
  "apps/site/src/content/ui/components/lightbox.html",
  "apps/site/src/content/ui/components/media-card.html",
  "apps/site/src/content/ui/components/media-row.html",
  "apps/site/src/content/ui/components/menu-static.html",
  "apps/site/src/content/ui/components/message.html",
  "apps/site/src/content/ui/components/modal.html",
  "apps/site/src/content/ui/components/name-card.html",
  "apps/site/src/content/ui/components/native-select.html",
  "apps/site/src/content/ui/components/network-graph.html",
  "apps/site/src/content/ui/components/page-header.html",
  "apps/site/src/content/ui/components/password-requirements.html",
  "apps/site/src/content/ui/components/resizable.html",
  "apps/site/src/content/ui/components/result.html",
  "apps/site/src/content/ui/components/severity-card.html",
  "apps/site/src/content/ui/components/shot-grid.html",
  "apps/site/src/content/ui/components/sortable-list.html",
  "apps/site/src/content/ui/components/stat-card.html",
  "apps/site/src/content/ui/components/step-list.html",
  "apps/site/src/content/ui/components/table-actions.html",
  "apps/site/src/content/ui/components/table-compact.html",
  "apps/site/src/content/ui/components/tabs.html",
  "apps/site/src/content/ui/components/theme-switch.html",
  "apps/site/src/content/ui/components/time-input.html",
  "apps/site/src/content/ui/components/titlebar.html",
  "apps/site/src/content/ui/components/toast.html",
  "apps/site/src/content/ui/components/upgrade-banner.html",
  "apps/site/src/content/ui/starter-kits.html",
];

// style="…", style='…', style={…} (JSX), :style="…" and v-bind:style="…" (Vue) as an attribute.
const STYLE_ATTR = /(?<=[\s"'])(?:v-bind:|:)?style\s*=\s*["'{]/g;

export function styleAttributes(file) {
  const src = fs.readFileSync(path.join(root, file), "utf8");
  return [...src.matchAll(STYLE_ATTR)].map((m) => {
    const line = src.slice(0, m.index).split("\n").length;
    return `${file}:${line} ${src.split("\n")[line - 1].trim().slice(0, 100)}`;
  });
}

test("the regex finds every form of a style attribute and skips the <style> element", () => {
  const forms = ['<div style="gap:1rem">', "&lt;div style=\"gap:1rem\"&gt;", "<div style={{ gap: \"1rem\" }}>", '<div :style="brand">', '<div v-bind:style="brand">', "<p class=\"m-0\" style='x'>"];
  for (const f of forms) assert.equal([...f.matchAll(STYLE_ATTR)].length, 1, f);
  for (const f of ["<style>.a { gap: 1rem; }</style>", "&lt;style&gt;", "the style of a button", "font-style: italic"]) assert.equal([...f.matchAll(STYLE_ATTR)].length, 0, f);
});

for (const file of STYLE_FREE) {
  test(`no style attribute in ${file}`, () => {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} is missing; update STYLE_FREE`);
    const hits = styleAttributes(file);
    assert.deepEqual(hits, [], `style attributes found (use OmniaCSS utilities or a modifier class):\n${hits.join("\n")}`);
  });
}
