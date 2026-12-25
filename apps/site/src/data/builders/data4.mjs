// File: apps/site/src/data/builders/data4.mjs
// The "build your own" tool for list-toolbar, tree, form-section, titlebar, scroll-area.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "list-toolbar": {
    wide: true,
    html: `<div class="oc-list-toolbar w-full" role="toolbar" aria-label="Invoices" data-b-target>
  <div class="oc-list-toolbar-search"><input class="oc-input" type="search" placeholder="Search invoices" aria-label="Search invoices"></div>
  <span class="oc-list-toolbar-spacer"></span>
  <div class="oc-list-toolbar-actions"><button class="oc-btn oc-btn--sm" type="button">New invoice</button></div>
</div>`,
    groups: [
      ["Line", { ...NONE, ...tones("oc-list-toolbar", ["bordered"]) }],
    ],
  },

  "tree": {
    wide: true,
    html: `<div class="oc-tree" aria-label="Categories" data-b-target>
  <ul class="oc-tree-list">
    <li><details class="oc-tree-node" open>
      <summary class="oc-tree-row"><span class="oc-tree-label">Furniture</span></summary>
      <ul class="oc-tree-list"><li><div class="oc-tree-row"><span class="oc-tree-label">Tables</span><span class="oc-tree-count">12</span><span class="oc-tree-actions"><button class="oc-table-actions-icon" type="button" aria-label="Rename Tables">✎</button></span></div></li><li><div class="oc-tree-row"><span class="oc-tree-label">Chairs</span><span class="oc-tree-count">8</span><span class="oc-tree-actions"><button class="oc-table-actions-icon" type="button" aria-label="Rename Chairs">✎</button></span></div></li></ul>
    </details></li>
    <li><div class="oc-tree-row"><span class="oc-tree-label">Lighting</span><span class="oc-tree-count">5</span><span class="oc-tree-actions"><button class="oc-table-actions-icon" type="button" aria-label="Rename Lighting">✎</button></span></div></li>
  </ul>
</div>`,
    groups: [
      ["Actions", { ...NONE, ...tones("oc-tree", ["quiet"]) }],
    ],
  },

  "form-section": {
    wide: true,
    html: `<details class="oc-form-section" open data-b-target>
  <summary class="oc-form-section__summary"><span class="oc-form-section__heading"><span class="oc-form-section__title">Delivery</span><span class="oc-form-section__hint">Address and date</span></span><span class="oc-form-section__status"><span class="oc-badge oc-badge--secondary">Planned</span></span></summary>
  <div class="oc-form-section__body">
    <div class="oc-field"><label class="oc-field-label" for="b-street">Street</label><input class="oc-input" id="b-street" type="text" value="Main street 1"></div>
  </div>
</details>`,
    groups: [
      ["Density", { ...NONE, ...tones("oc-form-section", ["dense"]) }],
    ],
  },

  "titlebar": {
    wide: true,
    html: `<div class="oc-card p-0 overflow-hidden w-full">
  <header class="oc-titlebar" data-b-target><div class="oc-titlebar__main"><span class="oc-titlebar__title" data-b-label>Settings</span></div><div class="oc-titlebar__actions"><button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"/></svg></button></div></header>
  <div class="p-1">Content</div>
</div>`,
    text: ["Title", "Settings"],
    groups: [
      ["Line", { ...NONE, ...tones("oc-titlebar", ["bordered"]) }],
      ["Size", { ...NONE, ...tones("oc-titlebar", ["sm"]) }],
    ],
  },

  "scroll-area": {
    wide: true,
    html: `<div class="oc-scroll-area oc-scroll-area--max-11 w-full" tabindex="0" role="region" aria-label="Activity" data-b-target>
  <p>Order 1 shipped</p>
  <p>Invoice 2 paid</p>
  <p>Customer 1 added</p>
  <p>Quote 3 sent</p>
  <p>Order 4 packed</p>
  <p>Invoice 5 overdue</p>
  <p>Customer 2 updated</p>
</div>`,
    groups: [
      ["Edge", { ...NONE, ...tones("oc-scroll-area", ["shadows", "bare"]) }],
    ],
  },
};
