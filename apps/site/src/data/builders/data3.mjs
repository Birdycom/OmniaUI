// File: apps/site/src/data/builders/data3.mjs
// The "build your own" tool for collapsible, checklist, stack-list, stack-card, page-header.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "collapsible": {
    wide: true,
    html: `<details class="oc-collapsible" open data-b-target>
  <summary><span class="oc-collapsible-title">General information</span></summary>
  <div class="oc-collapsible-content"><p>Company 1, customer since 2021.</p></div>
</details>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-collapsible", ["plain", "hint"]) }],
      ["Density", { ...NONE, ...tones("oc-collapsible", ["dense"]) }],
    ],
  },

  "checklist": {
    wide: true,
    html: `<ul class="oc-checklist" aria-label="Password requirements" data-b-target>
  <li class="oc-checklist-item is-done">At least 12 characters</li>
  <li class="oc-checklist-item is-done">One uppercase letter</li>
  <li class="oc-checklist-item">One number</li>
</ul>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-checklist", ["card"]) }],
    ],
  },

  "stack-list": {
    html: `<ul class="oc-stack-list oc-accent--violet" aria-label="Tech stack" data-b-target>
  <li class="oc-stack-list__item">PHP 8.4</li>
  <li class="oc-stack-list__item">MySQL</li>
  <li class="oc-stack-list__item">Vue 3</li>
</ul>`,
    groups: [
      ["Tone", { ...NONE, ...tones("oc-stack-list", ["neutral"]) }],
      ["Size", { ...NONE, ...tones("oc-stack-list", ["sm"]) }],
    ],
  },

  "stack-card": {
    wide: true,
    html: `<article class="oc-stack-card max-inline-size-xs" data-b-target>
  <div class="oc-stack-card__deck">
    <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--4"></div></div>
    <span class="oc-stack-card__count">12 videos</span>
  </div>
  <div>
    <h3 class="oc-stack-card__title"><a href="#demo">Cabin build, start to finish</a></h3>
    <p class="oc-stack-card__meta">Company 1 · Updated yesterday</p>
  </div>
</article>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-stack-card", ["panel"]) }],
    ],
  },

  "page-header": {
    wide: true,
    html: `<header class="oc-page-header w-full" data-b-target>
  <div class="oc-page-header-main">
    <div class="oc-page-header-text"><h2 class="oc-page-header-title" data-b-label>Invoices</h2><p class="oc-page-header-subtitle">128 invoices, 3 overdue.</p></div>
    <div class="oc-page-header-actions"><button class="oc-btn oc-btn--sm" type="button">New invoice</button></div>
  </div>
</header>`,
    text: ["Title", "Invoices"],
    groups: [
      ["Line", { ...NONE, ...tones("oc-page-header", ["bordered"]) }],
      ["Size", { ...NONE, ...tones("oc-page-header", ["sm"]) }],
    ],
  },
};
