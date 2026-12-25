// File: apps/site/src/data/builders/controls4.mjs
// The "build your own" tool for slider, password-requirements, and filter-counts.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  slider: {
    html: `<div class="oc-field max-inline-size-xs">\n  <label class="oc-field-label" for="b-slider-volume">Volume</label>\n  <input class="oc-slider" id="b-slider-volume" type="range" min="0" max="100" value="40" style="--oc-slider-progress: 40%" data-b-target>\n</div>`,
    groups: [["Direction", { horizontal: "", ...tones("oc-slider", ["vertical"]) }]],
  },

  "password-requirements": {
    html: `<div class="oc-field max-inline-size-xs">\n  <label class="oc-field-label" for="b-password-rules">New password</label>\n  <input class="oc-input" id="b-password-rules" type="password" autocomplete="new-password" aria-describedby="b-password-rules-list" value="Secret1">\n  <ul class="oc-password-requirements" id="b-password-rules-list" aria-live="polite" data-oc-password-for="b-password-rules" data-b-target>\n    <li class="oc-password-requirement" data-min="8">At least 8 characters</li>\n    <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[A-Z]">One uppercase letter</li>\n    <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[0-9]">One number</li>\n    <li class="oc-password-requirement" data-pattern="[^A-Za-z0-9]">One symbol</li>\n  </ul>\n</div>`,
    groups: [["Layout", { default: "", inline: "oc-password-requirements--inline" }]],
  },

  "filter-counts": {
    wide: true,
    html: `<fieldset class="oc-filter-counts" aria-label="Show invoices" data-b-target>\n  <label class="oc-filter-counts-item"><input type="radio" name="inv" value="open" checked><span class="oc-filter-counts-value">12</span><span class="oc-filter-counts-label">Open</span></label>\n  <label class="oc-filter-counts-item oc-filter-counts-item--success"><input type="radio" name="inv" value="paid"><span class="oc-filter-counts-value">87</span><span class="oc-filter-counts-label">Paid</span></label>\n  <label class="oc-filter-counts-item oc-filter-counts-item--destructive"><input type="radio" name="inv" value="late"><span class="oc-filter-counts-value">3</span><span class="oc-filter-counts-label">Overdue</span></label>\n  <label class="oc-filter-counts-item oc-filter-counts-item--muted"><input type="radio" name="inv" value="draft" disabled><span class="oc-filter-counts-value">0</span><span class="oc-filter-counts-label">Draft</span></label>\n</fieldset>`,
    groups: [["Density", { default: "", compact: "oc-filter-counts--compact" }]],
  },
};
