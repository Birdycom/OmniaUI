// File: packages/ui/test/v0190-api-section.test.mjs
// 0.19.0: the "API reference" section of a component page (apps/site/src/lib/api-section.mjs), built from
// packages/ui/api/<name>.json: React and Vue props (type, required, default, description), Vue v-model, emits and slots,
// Blade @props, DOM events. Pro components only get their name and description, never an API or code.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { apiSection, proApiSection } from "../../../apps/site/src/lib/api-section.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const index = JSON.parse(fs.readFileSync(path.join(root, "packages/ui/api.json"), "utf8"));

test("button: React, Vue and Blade tables with type, required, default and description", () => {
  const html = apiSection("button", root);
  assert.match(html, /^<section class="oc-docs-section" id="api">/);
  assert.match(html, /<h2 class="oc-section-header__title">API reference<\/h2>/);
  for (const id of ["api-react", "api-vue", "api-blade"]) assert.match(html, new RegExp(`<h3 class="oc-section-content__title" id="${id}">`));
  assert.ok(!/id="api-events"/.test(html), "button has no DOM events, so no Events heading");
  assert.match(html, /<table class="oc-table-ref">/);
  assert.match(html, /<td><code>variant<\/code><\/td><td><code>ButtonVariant<\/code><\/td>/, "React prop row: name, type");
  assert.match(html, /<code>&#39;default&#39;<\/code>|<code>'default'<\/code>/, "Vue default shown");
  assert.match(html, /&lt;x-oc::button&gt;/, "Blade tag shown");
  assert.match(html, /<code>as<\/code>/);
  // Backticks in descriptions become <code>, and HTML in descriptions is escaped.
  assert.ok(!html.includes("`"), "no raw backticks left");
  assert.ok(!/<button class=/.test(html), "markup inside descriptions is escaped");
  assert.ok(!html.includes('style="'), "no style attributes");
});

test("required props are marked, inherited attributes and v-model are listed", () => {
  const all = index.components.map((c) => apiSection(c.name, root)).join("\n");
  assert.match(all, /<\/code> <em>required<\/em><\/td>/, "a required prop is marked (plain text, so the Markdown twin keeps it)");
  assert.match(apiSection("calendar", root), /HTMLAttributes&lt;HTMLDivElement&gt;/, "React inherits are listed");
  assert.match(apiSection("calendar", root), /v-model:range|v-model/, "Vue models are listed");
  assert.match(apiSection("calendar", root), /id="api-events"[\s\S]*<code>oc-calendar-change<\/code>/, "DOM events are listed");
});

test("Vue emits with arguments and slots", () => {
  const withEmits = index.components.find((c) => JSON.parse(fs.readFileSync(path.join(root, "packages/ui", c.file), "utf8")).vue?.some((v) => v.emits.some((e) => e.args)));
  assert.ok(withEmits, "some component emits with arguments");
  const html = apiSection(withEmits.name, root);
  assert.match(html, /<th[^>]*>Event<\/th>/);
  assert.match(html, /<th[^>]*>Slot<\/th>|<code>default<\/code>/);
});

test("every free component renders, unknown or Pro names give an empty string", () => {
  for (const c of index.components) assert.ok(apiSection(c.name, root).includes('id="api"'), c.name);
  assert.equal(apiSection("does-not-exist", root), "");
  for (const p of index.pro) assert.equal(apiSection(p.name, root), "", `${p.name}: no free API for Pro`);
});

test("Pro: only name and description, no props, types or code", () => {
  for (const p of index.pro) {
    const html = proApiSection(p.name, root);
    assert.match(html, /id="api"/);
    assert.ok(html.includes(p.name), p.name);
    assert.ok(!/<table|<pre|<th|oc-code|Prop</.test(html), `${p.name}: no API table or code`);
  }
  assert.equal(proApiSection("button", root), "", "a free component is not in the Pro list");
});

test("the site adds the section on component pages (transform.mjs)", () => {
  const src = fs.readFileSync(path.join(root, "apps/site/src/lib/transform.mjs"), "utf8");
  assert.match(src, /import \{ apiSection, proApiSection \} from "\.\/api-section\.mjs";/);
  assert.match(src, /proApiSection\(/);
  assert.match(src, /apiSection\(/);
});

test("Blade parts: the views in the component folder get their own heading and props (toast.container popover)", () => {
  const html = apiSection("toast", root);
  assert.match(html, /<h4 class="oc-section-content__title"><code>&lt;x-oc::toast\.container&gt;<\/code><\/h4>/);
  const part = html.slice(html.indexOf("x-oc::toast.container"));
  assert.match(part, /<code>popover<\/code>/, "the popover prop of the container is listed");
  assert.ok(!/x-oc::badge\./.test(apiSection("badge", root)), "no folder, no parts");
});

test("two-column ref tables (Blade prop / default) share one first-column width on a phone", () => {
  const css = fs.readFileSync(path.join(root, "packages/ui/src/components.css"), "utf8");
  assert.match(css, /@media \(max-width: 40rem\) \{\s*\.oc-table-ref th:first-child:nth-last-child\(2\) \{ width: 50%; \}/);
  const blade = apiSection("toast", root).split('id="api-blade"')[1];
  assert.match(blade, /<thead><tr><th class="w-perc-1\/4">Prop<\/th><th>Default<\/th><\/tr><\/thead>/, "Blade tables have exactly two columns");
});

test("Blade: the main tag gets the same h4 title as its parts and the React and Vue components", () => {
  for (const name of ["toast", "badge"]) {
    const blade = apiSection(name, root).split('id="api-blade"')[1].split('id="api-events"')[0];
    assert.match(blade, new RegExp(`^>Blade</h3><h4 class="oc-section-content__title"><code>&lt;x-oc::${name}&gt;</code></h4>`), name);
    assert.ok(!/<p class="oc-section-content__desc"><code>&lt;x-oc::/.test(blade), `${name}: no tag as a plain paragraph`);
  }
});
