// File: apps/site/src/data/builders/status1.mjs
// The "build your own" tool for the status pages: skeleton, stat-card, severity-card, stock, mode-badge.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  skeleton: {
    html: `<div class="oc-skeleton" data-b-target></div>`,
    groups: [
      ["Shape", { ...NONE, ...tones("oc-skeleton", ["text", "title", "circle", "rect"]) }],
    ],
  },

  "stat-card": {
    wide: true,
    html: `<div class="oc-stat-card" data-b-target>\n  <div class="oc-stat-card-body"><span class="oc-stat-card-value">12</span><span class="oc-stat-card-label">Open invoices</span></div>\n</div>`,
    groups: [
      ["Tone", { ...NONE, ...tones("oc-stat-card", ["accent", "success", "warning"]) }],
      ["Edge", { none: "", stripe: "oc-stat-card--stripe" }],
    ],
  },

  "severity-card": {
    wide: true,
    html: `<details class="oc-severity-card" data-b-target><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Public profile photo</span></span><span class="oc-severity-card-level">Low</span></summary><div class="oc-severity-card-body"><p>Visible on two sites.</p></div></details>`,
    groups: [
      ["Level", { ...NONE, ...tones("oc-severity-card", ["calm", "low", "medium", "high", "critical"]) }],
      ["Density", { none: "", compact: "oc-severity-card--compact" }],
    ],
  },

  stock: {
    html: `<span class="oc-stock" data-b-target><span><span class="oc-stock__count">24</span> in stock</span> <span class="oc-stock__note">· delivered in 1–2 days</span></span>`,
    groups: [
      ["Style", { none: "", badge: "oc-stock--badge" }],
    ],
  },

  "mode-badge": {
    html: `<span class="oc-mode-badge" data-mode="test" data-b-target data-b-label>Test</span>`,
    text: ["Text", "Test"],
    groups: [
      ["Size", { none: "", ...tones("oc-mode-badge", ["sm", "lg"]) }],
    ],
  },
};
