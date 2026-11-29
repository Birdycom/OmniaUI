// File: packages/ui/test/no-style-attr.test.mjs
// Map: list of pages and snippets that are free of style attributes -> fail on any style attribute in them, in the
//      preview and in every code tab (HTML, React, Vue, Blade, Livewire), literal or escaped (&lt;div style="…"&gt;)
// 0.18.0: layout and colors come from OmniaCSS utilities or component / docs modifier classes, never from style="…",
// style={{…}} or :style. A <style> element (CSS in the example) is fine. Add a page here once it is cleaned up.
// Allowed: a style attribute whose declarations are all data custom properties (DATA_PROPS in style-data.mjs, e.g.
// --x: 3, --oc-bar: 40%) and the e-mail markup in EMAIL_MARKUP (mail programs need inline styles).

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STYLE_ATTR, DATA_PROPS, EMAIL_MARKUP, isDataStyle, emailRanges, forbiddenStyles } from "./style-data.mjs";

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
  "apps/site/src/content/ui/blocks/about-timeline.html",
  "apps/site/src/content/ui/blocks/auth-split.html",
  "apps/site/src/content/ui/blocks/barcode-maker.html",
  "apps/site/src/content/ui/blocks/calendars.html",
  "apps/site/src/content/ui/blocks/chat-inbox.html",
  "apps/site/src/content/ui/blocks/cms-dashboard.html",
  "apps/site/src/content/ui/blocks/contact-grid.html",
  "apps/site/src/content/ui/blocks/content-blocks.html",
  "apps/site/src/content/ui/blocks/cta.html",
  "apps/site/src/content/ui/blocks/dashboard-stats.html",
  "apps/site/src/content/ui/blocks/device-mockups.html",
  "apps/site/src/content/ui/blocks/ecosystem-map.html",
  "apps/site/src/content/ui/blocks/event-scene.html",
  "apps/site/src/content/ui/blocks/faq.html",
  "apps/site/src/content/ui/blocks/features.html",
  "apps/site/src/content/ui/blocks/footer.html",
  "apps/site/src/content/ui/blocks/form-builder.html",
  "apps/site/src/content/ui/blocks/form-page.html",
  "apps/site/src/content/ui/blocks/glass-nav.html",
  "apps/site/src/content/ui/blocks/hub-launcher.html",
  "apps/site/src/content/ui/blocks/infinite-carousel.html",
  "apps/site/src/content/ui/blocks/login.html",
  "apps/site/src/content/ui/blocks/masonry-gallery.html",
  "apps/site/src/content/ui/blocks/media-manager.html",
  "apps/site/src/content/ui/blocks/otp.html",
  "apps/site/src/content/ui/blocks/password-reset.html",
  "apps/site/src/content/ui/blocks/portfolio-grid.html",
  "apps/site/src/content/ui/blocks/pricing-plans.html",
  "apps/site/src/content/ui/blocks/process.html",
  "apps/site/src/content/ui/blocks/product-detail.html",
  "apps/site/src/content/ui/blocks/product-grid.html",
  "apps/site/src/content/ui/blocks/product-picker.html",
  "apps/site/src/content/ui/blocks/route-steps.html",
  "apps/site/src/content/ui/blocks/services-tabs.html",
  "apps/site/src/content/ui/blocks/settings-page.html",
  "apps/site/src/content/ui/blocks/signup.html",
  "apps/site/src/content/ui/blocks/spotlight.html",
  "apps/site/src/content/ui/blocks/stats.html",
  "apps/site/src/content/ui/blocks/status-page.html",
  "apps/site/src/content/ui/blocks/step-view.html",
  "apps/site/src/content/ui/blocks/team-list.html",
  "apps/site/src/content/ui/blocks/watch-layout.html",
  "apps/site/src/content/ui/blocks/wizard-dialog.html",
  "apps/site/src/content/ui/components/accordion.html",
  "apps/site/src/content/ui/components/alert-dialog.html",
  "apps/site/src/content/ui/components/attachment.html",
  "apps/site/src/content/ui/components/busy-overlay.html",
  "apps/site/src/content/ui/components/checklist.html",
  "apps/site/src/content/ui/components/code-window.html",
  "apps/site/src/content/ui/components/color-select.html",
  "apps/site/src/content/ui/components/column-menu.html",
  "apps/site/src/content/ui/components/confirm-dialog.html",
  "apps/site/src/content/ui/components/context-menu.html",
  "apps/site/src/content/ui/components/cookie-consent.html",
  "apps/site/src/content/ui/components/demo-panel.html",
  "apps/site/src/content/ui/components/drawer.html",
  "apps/site/src/content/ui/components/dropzone.html",
  "apps/site/src/content/ui/components/expandable-table.html",
  "apps/site/src/content/ui/components/filter-counts.html",
  "apps/site/src/content/ui/components/marquee.html",
  "apps/site/src/content/ui/components/mega-menu.html",
  "apps/site/src/content/ui/components/menubar.html",
  "apps/site/src/content/ui/components/navmenu.html",
  "apps/site/src/content/ui/components/next-teaser.html",
  "apps/site/src/content/ui/components/pagination.html",
  "apps/site/src/content/ui/components/password-input.html",
  "apps/site/src/content/ui/components/project-card.html",
  "apps/site/src/content/ui/components/radio.html",
  "apps/site/src/content/ui/components/recovery-codes.html",
  "apps/site/src/content/ui/components/sample.html",
  "apps/site/src/content/ui/components/search.html",
  "apps/site/src/content/ui/components/section-header.html",
  "apps/site/src/content/ui/components/segmented.html",
  "apps/site/src/content/ui/components/site-footer.html",
  "apps/site/src/content/ui/components/sortable-row.html",
  "apps/site/src/content/ui/components/spec-list.html",
  "apps/site/src/content/ui/components/stack-list.html",
  "apps/site/src/content/ui/components/stepper.html",
  "apps/site/src/content/ui/components/table.html",
  "apps/site/src/content/ui/components/tag-input.html",
  "apps/site/src/content/ui/components/timeline.html",
  "apps/site/src/content/ui/components/toast-stack.html",
  "apps/site/src/content/ui/components/toc.html",
  "apps/site/src/content/ui/components/user.html",
  "apps/site/src/content/ui/frameworks-laravel.html",
  "apps/site/src/content/ui/frameworks-react.html",
  "apps/site/src/content/ui/frameworks-vue.html",
  "apps/site/src/content/ui/icons/catalog.html",
  "apps/site/src/content/ui/icons/catalog/category.html",
  "apps/site/src/content/ui/icons/settings.html",
  "apps/site/src/content/ui/pro.html",
  "apps/site/src/content/ui/security.html",
  "apps/site/src/content/ui/webicons.html",
  "apps/site/src/content/ui/blocks/app-header.html",
  "apps/site/src/content/ui/blocks/app-shell.html",
  "apps/site/src/content/ui/blocks/auth.html",
  "apps/site/src/content/ui/blocks/dashboard-01.html",
  "apps/site/src/content/ui/blocks/data-table.html",
  "apps/site/src/content/ui/blocks/hero.html",
  "apps/site/src/content/ui/blocks/onboarding-checklist.html",
  "apps/site/src/content/ui/blocks/pricing.html",
  "apps/site/src/content/ui/blocks/product-list.html",
  "apps/site/src/content/ui/blocks/profile-header.html",
  "apps/site/src/content/ui/blocks/quote-lines.html",
  "apps/site/src/content/ui/blocks/relations-list.html",
  "apps/site/src/content/ui/blocks/route-progress.html",
  "apps/site/src/content/ui/blocks/sidebars.html",
  "apps/site/src/content/ui/components/affix-input.html",
  "apps/site/src/content/ui/components/alert.html",
  "apps/site/src/content/ui/components/avatar.html",
  "apps/site/src/content/ui/components/barcode-input.html",
  "apps/site/src/content/ui/components/brand-mark.html",
  "apps/site/src/content/ui/components/button-group.html",
  "apps/site/src/content/ui/components/card.html",
  "apps/site/src/content/ui/components/chat-composer.html",
  "apps/site/src/content/ui/components/color-field.html",
  "apps/site/src/content/ui/components/combobox.html",
  "apps/site/src/content/ui/components/countdown.html",
  "apps/site/src/content/ui/components/decimal-input.html",
  "apps/site/src/content/ui/components/emoji-picker.html",
  "apps/site/src/content/ui/components/entity-card.html",
  "apps/site/src/content/ui/components/fact-list.html",
  "apps/site/src/content/ui/components/flip-card.html",
  "apps/site/src/content/ui/components/forms.html",
  "apps/site/src/content/ui/components/gallery.html",
  "apps/site/src/content/ui/components/graph.html",
  "apps/site/src/content/ui/components/group.html",
  "apps/site/src/content/ui/components/heading.html",
  "apps/site/src/content/ui/components/hero-media.html",
  "apps/site/src/content/ui/components/item.html",
  "apps/site/src/content/ui/components/label.html",
  "apps/site/src/content/ui/components/launcher-card.html",
  "apps/site/src/content/ui/components/link-arrow.html",
  "apps/site/src/content/ui/components/link-row.html",
  "apps/site/src/content/ui/components/list-toolbar.html",
  "apps/site/src/content/ui/components/logo.html",
  "apps/site/src/content/ui/components/media-thumb.html",
  "apps/site/src/content/ui/components/meter-row.html",
  "apps/site/src/content/ui/components/neon.html",
  "apps/site/src/content/ui/components/number-input.html",
  "apps/site/src/content/ui/components/page-sections.html",
  "apps/site/src/content/ui/components/panel.html",
  "apps/site/src/content/ui/components/particle-field.html",
  "apps/site/src/content/ui/components/phone-input.html",
  "apps/site/src/content/ui/components/popover.html",
  "apps/site/src/content/ui/components/price.html",
  "apps/site/src/content/ui/components/product-mark.html",
  "apps/site/src/content/ui/components/prose.html",
  "apps/site/src/content/ui/components/quantity.html",
  "apps/site/src/content/ui/components/rating.html",
  "apps/site/src/content/ui/components/reading.html",
  "apps/site/src/content/ui/components/rich-text.html",
  "apps/site/src/content/ui/components/section-block.html",
  "apps/site/src/content/ui/components/separator.html",
  "apps/site/src/content/ui/components/skeleton.html",
  "apps/site/src/content/ui/components/spinner.html",
  "apps/site/src/content/ui/components/stack-card.html",
  "apps/site/src/content/ui/components/stock.html",
  "apps/site/src/content/ui/components/terminal-log.html",
  "apps/site/src/content/ui/components/toggle.html",
  "apps/site/src/content/ui/components/toggle-field.html",
  "apps/site/src/content/ui/components/tooltip.html",
  "apps/site/src/content/ui/components/top-progress.html",
  "apps/site/src/content/ui/components/version-banner.html",
  "apps/site/src/content/ui/components/webicon.html",
];

export { DATA_PROPS, EMAIL_MARKUP } from "./style-data.mjs";

/** Style attributes of a page that are not allowed (data-only custom properties and the e-mail markup are). */
export function styleAttributes(file) {
  return forbiddenStyles(file, fs.readFileSync(path.join(root, file), "utf8"));
}

test("the regex finds every form of a style attribute and skips the <style> element", () => {
  const forms = ['<div style="gap:1rem">', "&lt;div style=\"gap:1rem\"&gt;", "<div style={{ gap: \"1rem\" }}>", '<div :style="brand">', '<div v-bind:style="brand">', "<p class=\"m-0\" style='x'>"];
  for (const f of forms) assert.equal([...f.matchAll(STYLE_ATTR)].length, 1, f);
  for (const f of ["<style>.a { gap: 1rem; }</style>", "&lt;style&gt;", "the style of a button", "font-style: italic"]) assert.equal([...f.matchAll(STYLE_ATTR)].length, 0, f);
});

test("only data custom properties may stay, in every syntax; layout custom properties and plain CSS may not", () => {
  const allowed = ['<i style="--x: 3; --y: 40%">', '<i style="--oc-bar:40%">', "&lt;i style=\"--oc-rating: 4.5\"&gt;", '<i style={{ "--oc-bar": "40%" }}>',
    "<i style={{ '--x': i, '--y': `${v}%` }}>", "<i :style=\"{ '--oc-meter': pct + '%' }\">", '<i style="--oc-bar: {{ $pct }}%">'];
  const denied = ['<i style="--eg-min: 15rem">', '<i style="--oc-card-gap: 1rem">', '<i style="--x: 3; gap: 1rem">', '<i style={{ gap: "1rem" }}>',
    '<i style={{ "--x": 1, ...rest }}>', "<i style={styles}>", '<i :style="brand">', "<i :style=\"{ '--x': 1, color: c }\">", '<i style="">'];
  for (const f of allowed) assert.equal(isDataStyle(f, f.search(STYLE_ATTR)), true, f);
  for (const f of denied) assert.equal(isDataStyle(f, f.search(STYLE_ATTR)), false, f);
  assert.ok(!DATA_PROPS.has("--eg-min") && !DATA_PROPS.has("--oc-card-gap"), "layout properties are not data");
});

test("the e-mail markup keeps its inline styles, nothing else is exempt", () => {
  const file = EMAIL_MARKUP[0].file;
  const src = fs.readFileSync(path.join(root, file), "utf8");
  const ranges = emailRanges(file, src);
  assert.equal(ranges.length, EMAIL_MARKUP[0].count);
  for (const [a, b] of ranges) assert.match(src.slice(a, b), /style="[^"]*font-family/, "an e-mail fragment with inline styles");
  assert.deepEqual(emailRanges("apps/site/src/content/ui/components/button.html", "&lt;table style=\"border-collapse: collapse\"&gt;x&lt;/table&gt;"), [], "only in its own file");
});

for (const file of STYLE_FREE) {
  test(`no style attribute in ${file}`, () => {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} is missing; update STYLE_FREE`);
    const hits = styleAttributes(file);
    assert.deepEqual(hits, [], `style attributes found (use OmniaCSS utilities or a modifier class; only data custom properties may stay):\n${hits.join("\n")}`);
  });
}