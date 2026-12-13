// File: apps/site/src/lib/api-section.mjs
// 0.19.0: builds the "API reference" section of a component page from packages/ui/api/<name>.json.
// Pro components only get their name and description, never an API table or code.
// Map: apps/site/src/lib/transform.mjs inserts the section on component pages.

import fs from "node:fs";
import path from "node:path";

// Escape HTML, then turn `x` in descriptions into <code>x</code>; leftover backticks are removed.
const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const text = (value) => esc(value).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/`/g, "");

const isEmpty = (value) => value === undefined || value === null || value === "";

// First header cell always gets class="w-perc-1/4" so the first column is equally wide in every table. The table sits
// in .oc-expandable-table (same wrapper as the source footer): in the docs it scrolls sideways on a phone instead of
// widening the page.
const table = (headers, rows) =>
  `<div class="oc-expandable-table"><table class="oc-table-ref"><thead><tr>${headers
    .map((h, i) => `<th${i === 0 ? ' class="w-perc-1/4"' : ""}>${h}</th>`)
    .join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;

const nameCell = (name, required) =>
  `<td><code>${esc(name)}</code>${required ? ' <em>required</em>' : ""}</td>`;

const typeCell = (type) => `<td>${isEmpty(type) ? "—" : `<code>${esc(type)}</code>`}</td>`;

const defaultCell = (value) => `<td>${isEmpty(value) ? "—" : `<code>${esc(value)}</code>`}</td>`;

const propRow = (p) => `<tr>${nameCell(p.name, p.required)}${typeCell(p.type)}<td>${text(p.description)}</td></tr>`;

const vuePropRow = (p) =>
  `<tr>${nameCell(p.name, p.required)}${typeCell(p.type)}${defaultCell(p.default)}<td>${text(p.description)}</td></tr>`;

const modelRow = (m) =>
  `<tr><td><code>${m.name === "modelValue" ? "v-model" : `v-model:${esc(m.name)}`}</code></td>${typeCell(m.type)}${defaultCell(m.default)}</tr>`;

const emitRow = (e) =>
  `<tr><td><code>${esc(e.name)}</code></td><td>${e.args ? esc(e.args) : "—"}</td></tr>`;

const slotRow = (slot) => `<tr><td><code>${esc(slot)}</code></td></tr>`;

const eventRow = (e) => `<tr><td><code>${esc(e.name)}</code></td><td>${text(e.module)}</td></tr>`;

const componentBlock = (c) => {
  let out = `<h4 class="oc-section-content__title"><code>&lt;${esc(c.component)}&gt;</code></h4>`;
  if (c.description) out += `<p class="oc-section-content__desc wrap-anywhere">${text(c.description)}</p>`;
  if (c.props && c.props.length) out += table(["Prop", "Type", "Description"], c.props.map(propRow));
  if (c.inherits && c.inherits.length)
    // wrap-anywhere (also on the descriptions): a long type (Omit<AnchorHTMLAttributes<HTMLElement>, "title">) or a value
    // list (primary|success|warning) breaks instead of widening the page on a phone
    out += `<p class="oc-section-content__desc wrap-anywhere">Also accepts the attributes of <code>${esc(c.inherits.join(", "))}</code>.</p>`;
  return out;
};

const vueBlock = (c) => {
  let out = `<h4 class="oc-section-content__title"><code>&lt;${esc(c.component)}&gt;</code></h4>`;
  if (c.description) out += `<p class="oc-section-content__desc wrap-anywhere">${text(c.description)}</p>`;
  if (c.props && c.props.length) out += table(["Prop", "Type", "Default", "Description"], c.props.map(vuePropRow));
  if (c.models && c.models.length) out += table(["v-model", "Type", "Default"], c.models.map(modelRow));
  if (c.emits && c.emits.length) out += table(["Event", "Arguments"], c.emits.map(emitRow));
  if (c.slots && c.slots.length) out += table(["Slot"], c.slots.map(slotRow));
  return out;
};

// HTML of the API section for a free component; "" when there is no api file.
export function apiSection(name, repo) {
  const file = path.join(repo, "packages", "ui", "api", `${name}.json`);
  if (!fs.existsSync(file)) return "";
  const api = JSON.parse(fs.readFileSync(file, "utf8"));
  const react = api.react ?? [];
  const vue = api.vue ?? [];
  const blade = api.blade;
  const events = api.events ?? [];
  let content = "";
  if (react.length) {
    content += `<h3 class="oc-section-content__title" id="api-react">React</h3>`;
    content += react.map(componentBlock).join("");
  }
  if (vue.length) {
    content += `<h3 class="oc-section-content__title" id="api-vue">Vue</h3>`;
    content += vue.map(vueBlock).join("");
  }
  if (blade) {
    content += `<h3 class="oc-section-content__title" id="api-blade">Blade</h3>`;
    // Same h4 title as the React and Vue components and the Blade parts below, so every tag lines up as a title.
    content += `<h4 class="oc-section-content__title"><code>&lt;${esc(blade.tag)}&gt;</code></h4>`;
    if (blade.props && blade.props.length)
      content += table(["Prop", "Default"], blade.props.map((p) => `<tr>${nameCell(p.name, false)}${defaultCell(p.default)}</tr>`));
    for (const part of blade.parts ?? []) {
      content += `<h4 class="oc-section-content__title"><code>&lt;${esc(part.tag)}&gt;</code></h4>`;
      if (part.props && part.props.length)
        content += table(["Prop", "Default"], part.props.map((p) => `<tr>${nameCell(p.name, false)}${defaultCell(p.default)}</tr>`));
    }
  }
  if (events.length) {
    content += `<h3 class="oc-section-content__title" id="api-events">Events</h3>`;
    content += `<p class="oc-section-content__desc">DOM events (CustomEvent) the component fires; listen with <code>addEventListener</code>.</p>`;
    content += table(["Event", "Module"], events.map(eventRow));
  }
  return `<section class="oc-docs-section" id="api"><div class="oc-section-header"><h2 class="oc-section-header__title">API reference</h2><p class="oc-section-header__desc">Props, events and slots of the wrappers, generated from <code>packages/ui/api/${esc(name)}.json</code> (also in the npm package).</p></div><div class="oc-section-content">${content}</div></section>`;
}

// HTML of the API section for a Pro component: name and description only, never an API or code.
export function proApiSection(name, repo) {
  const file = path.join(repo, "packages", "ui", "api.json");
  if (!fs.existsSync(file)) return "";
  const index = JSON.parse(fs.readFileSync(file, "utf8"));
  const entry = (index.pro ?? []).find((p) => p.name === name);
  if (!entry) return "";
  return `<section class="oc-docs-section" id="api"><div class="oc-section-header"><h2 class="oc-section-header__title">API reference</h2><p class="oc-section-header__desc">Name and description only: this component is part of OmniaUI Pro.</p></div><div class="oc-section-content"><p class="oc-section-content__desc"><strong>${esc(entry.name)}</strong>: ${text(entry.description)}</p><p class="oc-section-content__desc">The props, events and code of this Pro component ship with OmniaUI Pro.</p></div></section>`;
}
