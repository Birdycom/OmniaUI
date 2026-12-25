// File: apps/site/src/data/builders/controls1.mjs
// The "build your own" tool for the controls pages: toggle, segmented, link-arrow, link-row, breadcrumb.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  toggle: {
    html: `<label class="oc-toggle" data-b-target><input type="checkbox" checked> <span data-b-label>Bold</span></label>`,
    text: ["Text", "Bold"],
    groups: [
      ["Variant", { ...NONE, ...tones("oc-toggle", ["outline"]) }],
      ["Size", { ...NONE, ...tones("oc-toggle", ["sm", "lg"]) }],
    ],
  },

  segmented: {
    html: `<div class="oc-segmented" role="radiogroup" aria-label="Period" data-b-target>\n  <label class="oc-segmented-item"><input type="radio" name="b-period" value="month" checked> Month</label>\n  <label class="oc-segmented-item"><input type="radio" name="b-period" value="quarter"> Quarter</label>\n  <label class="oc-segmented-item"><input type="radio" name="b-period" value="year"> Year</label>\n</div>`,
    groups: [
      ["Width", { default: "", block: "oc-segmented--block" }],
      ["Size", { ...NONE, ...tones("oc-segmented", ["sm"]) }],
    ],
  },

  "link-arrow": {
    html: `<a class="oc-link-arrow" href="#more" data-b-target data-b-label>Read more</a>`,
    text: ["Text", "Read more"],
    groups: [
      ["Direction", { default: "", ...tones("oc-link-arrow", ["back", "external"]) }],
      ["Color", { ...NONE, ...tones("oc-link-arrow", ["accent", "muted"]) }],
      ["Size", { ...NONE, ...tones("oc-link-arrow", ["sm", "lg"]) }],
    ],
  },

  "link-row": {
    wide: true,
    html: `<ul class="oc-link-row" data-b-target>\n  <li><a href="#docs">Documentation</a></li>\n  <li><a href="#store">Store page</a></li>\n  <li><a href="#source">Source</a></li>\n</ul>`,
    groups: [
      ["Color", { ...NONE, accent: "oc-link-row--accent oc-accent--green", muted: "oc-link-row--muted" }],
      ["Size", { ...NONE, ...tones("oc-link-row", ["sm", "lg"]) }],
    ],
  },

  breadcrumb: {
    html: `<nav class="oc-breadcrumb" aria-label="Breadcrumb" data-b-target>\n  <a class="oc-breadcrumb-item" href="#home">Home</a>\n  <a class="oc-breadcrumb-item" href="#docs">Docs</a>\n  <span class="oc-breadcrumb-item" aria-current="page">Components</span>\n</nav>`,
    groups: [
      ["Separator", { default: "", ...tones("oc-breadcrumb", ["chevron"]) }],
    ],
  },
};
