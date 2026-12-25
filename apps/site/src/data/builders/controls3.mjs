// File: apps/site/src/data/builders/controls3.mjs
// The "build your own" tool for date-field, copy-field, toggle-field, radio, tabs.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "date-field": {
    wide: true,
    html: `<div class="oc-field">\n  <label class="oc-field-label" for="b-date">Delivery date</label>\n  <div class="oc-date-field" data-b-target>\n    <span class="oc-date-field__icon"><iconify-icon icon="mdi:calendar-blank-outline" aria-hidden="true"></iconify-icon></span>\n    <input class="oc-date-field__input" id="b-date" type="date" value="2026-11-12">\n    <output class="oc-date-field__week" for="b-date"></output>\n  </div>\n</div>`,
    groups: [["Size", { ...NONE, ...tones("oc-date-field", ["sm"]) }]],
  },

  "copy-field": {
    wide: true,
    html: `<div class="oc-copy-field" data-b-target>\n  <input class="oc-copy-field-value" type="text" readonly value="JBSWY3DPEHPK3PXP" aria-label="Setup key">\n  <button class="oc-copy-field-button" type="button">Copy</button>\n</div>`,
    groups: [["Style", { ...NONE, display: "oc-copy-field--display", "display lg": "oc-copy-field--display oc-copy-field--lg" }], ["Width", { ...NONE, block: "oc-copy-field--block" }]],
  },

  "toggle-field": {
    wide: true,
    html: `<label class="oc-toggle-field" data-b-target>\n  <span class="oc-toggle-field-text">\n    <span class="oc-toggle-field-label">Email notifications</span>\n    <span class="oc-toggle-field-description" id="b-toggle-desc">Get a message when a receipt is processed.</span>\n  </span>\n  <span class="oc-switch"><input type="checkbox" role="switch" name="notify_email" checked aria-describedby="b-toggle-desc"><span class="oc-switch-track"></span></span>\n</label>`,
    groups: [["Style", { ...NONE, card: "oc-toggle-field--card" }], ["Order", { ...NONE, start: "oc-toggle-field--start", reverse: "oc-toggle-field--reverse" }]],
  },

  radio: {
    wide: true,
    html: `<div class="oc-radio-group" data-b-target>\n  <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="b-radio" value="month" checked><span>Monthly<small>Billed every month, cancel anytime.</small></span></label>\n  <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="b-radio" value="year"><span>Yearly<small>Two months free.</small></span></label>\n</div>`,
    groups: [["Direction", { ...NONE, row: "oc-radio-group--row" }]],
  },

  tabs: {
    wide: true,
    html: `<div class="oc-tabset">\n  <div class="oc-tab-list" role="tablist" data-b-target>\n    <label class="oc-tab-trigger"><input type="radio" name="b-tabs" checked> Account</label>\n    <label class="oc-tab-trigger"><input type="radio" name="b-tabs"> Password</label>\n    <label class="oc-tab-trigger"><input type="radio" name="b-tabs"> E-mail</label>\n  </div>\n  <div class="oc-tab-panel">Make changes to your account here.</div>\n  <div class="oc-tab-panel">Change your password here.</div>\n  <div class="oc-tab-panel">Choose which e-mails you receive.</div>\n</div>`,
    groups: [["Style", { ...NONE, pill: "oc-tab-list--pill" }]],
  },
};
