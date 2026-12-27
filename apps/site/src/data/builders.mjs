// File: apps/site/src/data/builders.mjs
// The "build your own" tool at the top of a component page: one entry per page that has variants to choose from.
// Pages without an entry start with their facts and their first example.
//
//   html    the component; data-b-target gets the chosen classes, data-b-label gets the typed text
//   text    [label of the text field, first value], optional
//   groups  [name, { chip: value }]; value "" = nothing, "oc-btn--lg" = class, "[disabled]" = attribute; the first is chosen
//   wide    the component fills the stage (cards, alerts) instead of taking its own width
//   table   variants side by side: columns [title, value] and rows [value, use it for]
//
// Map: actions -> labels and status -> messages -> cards and surfaces -> text -> forms

import controls1 from "./builders/controls1.mjs";
import controls2 from "./builders/controls2.mjs";
import controls3 from "./builders/controls3.mjs";
import controls4 from "./builders/controls4.mjs";
import data1 from "./builders/data1.mjs";
import data2 from "./builders/data2.mjs";
import data3 from "./builders/data3.mjs";
import data4 from "./builders/data4.mjs";
import media1 from "./builders/media1.mjs";
import media2 from "./builders/media2.mjs";
import media3 from "./builders/media3.mjs";
import media4 from "./builders/media4.mjs";
import status1 from "./builders/status1.mjs";
import status2 from "./builders/status2.mjs";
import status3 from "./builders/status3.mjs";
import status4 from "./builders/status4.mjs";

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export const BUILDERS = {
  ...controls1,
  ...controls2,
  ...controls3,
  ...controls4,
  ...data1,
  ...data2,
  ...data3,
  ...data4,
  ...media1,
  ...media2,
  ...media3,
  ...media4,
  ...status1,
  ...status2,
  ...status3,
  ...status4,
  button: {
    html: `<button type="button" class="oc-btn" data-b-target data-b-label>Save changes</button>`,
    text: ["Label", "Save changes"],
    groups: [
      ["Variant", { ...NONE, ...tones("oc-btn", ["secondary", "outline", "outline-destructive", "soft", "ghost", "success", "destructive", "link"]) }],
      ["Size", { ...NONE, ...tones("oc-btn", ["xs", "sm", "lg"]) }],
      ["State", { ...NONE, loading: "[aria-busy=true]", disabled: "[disabled]" }],
    ],
    table: {
      text: "Save",
      columns: [["Default", ""], ["Small", "oc-btn--sm"], ["Loading", "[aria-busy=true]"], ["Disabled", "[disabled]"]],
      rows: [["", "Main action, one per view"], ["oc-btn--secondary", "Second action next to it"], ["oc-btn--outline", "Quiet: Cancel, Export"], ["oc-btn--soft", "Calm surface in lists"], ["oc-btn--ghost", "No frame until hovered"], ["oc-btn--link", "Looks like a link"], ["oc-btn--success", "Confirms: Save, Approve"], ["oc-btn--destructive", "Deletes for good"]],
    },
  },

  badge: {
    html: `<span class="oc-badge" data-b-target data-b-label>New</span>`,
    text: ["Label", "New"],
    groups: [["Variant", { ...NONE, ...tones("oc-badge", ["secondary", "outline", "success", "warning", "info", "destructive"]) }]],
  },
  "status-dot": {
    html: `<span class="oc-status-dot" data-b-target></span>`,
    groups: [["State", { ...NONE, ...tones("oc-status-dot", ["working", "waiting", "done", "error", "idle"]) }], ["Size", { ...NONE, ...tones("oc-status-dot", ["sm", "lg"]) }]],
  },
  avatar: {
    html: `<span class="oc-avatar" data-b-target data-b-label>C1</span>`,
    text: ["Initials", "C1"],
    groups: [["Size", { ...NONE, ...tones("oc-avatar", ["sm", "lg", "xl"]) }]],
  },
  spinner: {
    html: `<span class="oc-spinner" role="status" aria-label="Loading" data-b-target></span>`,
    groups: [["Color", { ...NONE, ...tones("oc-spinner", ["primary", "muted"]) }], ["Size", { ...NONE, ...tones("oc-spinner", ["sm", "lg", "xl"]) }]],
  },
  rating: {
    html: `<span class="oc-rating" role="img" aria-label="3.5 stars" style="--oc-rating: 3.5" data-b-target></span>`,
    groups: [["Stars", { "5": "", "4": "oc-rating--max-4", "6": "oc-rating--max-6", "10": "oc-rating--max-10" }], ["Size", { ...NONE, ...tones("oc-rating", ["sm", "lg"]) }]],
  },
  ribbon: {
    wide: true,
    html: `<div class="oc-card relative overflow-hidden">\n  <span class="oc-ribbon" data-b-target data-b-label>New</span>\n  <div class="oc-card-content pt-2 pb-2">Product 1</div>\n</div>`,
    text: ["Label", "New"],
    groups: [["Corner", { "top end": "", "top start": "oc-ribbon--top-start", "bottom start": "oc-ribbon--bottom-start", "bottom end": "oc-ribbon--bottom-end" }], ["Tone", { ...NONE, ...tones("oc-ribbon", ["success", "warning", "destructive", "muted"]) }], ["Size", { ...NONE, ...tones("oc-ribbon", ["sm", "lg"]) }]],
  },

  alert: {
    wide: true,
    html: `<div class="oc-alert" role="status" data-b-target>\n  <h4 class="oc-alert-title" data-b-label>Invoice 1 is sent</h4>\n  <p class="oc-alert-description">Customer 1 gets it by e-mail.</p>\n</div>`,
    text: ["Title", "Invoice 1 is sent"],
    groups: [["Variant", { ...NONE, ...tones("oc-alert", ["info", "success", "warning", "danger"]) }], ["Size", { ...NONE, inline: "oc-alert--inline" }]],
  },
  toast: {
    wide: true,
    html: `<div class="oc-toast" role="status" data-b-target>\n  <div class="oc-toast-body">\n    <p class="oc-toast-title" data-b-label>Changes saved</p>\n    <p class="oc-toast-description">Order 1 is up to date.</p>\n  </div>\n</div>`,
    text: ["Title", "Changes saved"],
    groups: [["Variant", { ...NONE, ...tones("oc-toast", ["success", "error", "warning", "info"]) }]],
  },
  tooltip: {
    html: `<button type="button" class="oc-btn oc-btn--outline oc-tooltip" data-tooltip="Save the draft" data-b-target>Hover or focus me</button>`,
    groups: [["Side", { top: "", ...tones("oc-tooltip", ["bottom", "left", "right"]) }]],
  },

  card: {
    wide: true,
    html: `<div class="oc-card" data-b-target>\n  <div class="oc-card-header">\n    <h3 class="oc-card-title" data-b-label>Order 1</h3>\n    <p class="oc-card-description">Customer 1</p>\n  </div>\n  <div class="oc-card-content">Packed on Monday.</div>\n</div>`,
    text: ["Title", "Order 1"],
    groups: [["Variant", { ...NONE, ...tones("oc-card", ["accent", "bare"]) }], ["Size", { ...NONE, sm: "oc-card--sm" }]],
  },
  panel: {
    wide: true,
    html: `<div class="oc-panel" data-b-target>\n  <h3 data-b-label>Start today</h3>\n  <p>No card needed.</p>\n</div>`,
    text: ["Title", "Start today"],
    groups: [["Light", { none: "", start: "oc-panel--glow", end: "oc-panel--glow oc-panel--glow-end", both: "oc-panel--glow-both" }]],
  },
  paper: {
    wide: true,
    html: `<div class="oc-paper oc-paper--sheet" data-b-target>\n  <p data-b-label>Note for Customer 1</p>\n  <p>Delivery on Monday.</p>\n</div>`,
    text: ["Text", "Note for Customer 1"],
    groups: [["Tone", { ...NONE, ...tones("oc-paper", ["bright", "ivory", "gray", "kraft", "papyrus"]) }], ["Print", { none: "", ...tones("oc-paper", ["lined", "grid", "dots", "mm"]) }], ["Edge", { straight: "", ...tones("oc-paper", ["torn", "zigzag", "fold", "stack"]) }]],
  },

  label: {
    html: `<label class="oc-label" for="b-label-field" data-b-target data-b-label>Name</label>`,
    text: ["Text", "Name"],
    groups: [["Variant", { ...NONE, ...tones("oc-label", ["required", "muted"]) }]],
  },
  price: {
    html: `<div class="oc-price" data-b-target>\n  <div class="oc-price__main"><span class="oc-price__amount">€ 149,00</span></div>\n  <span class="oc-price__note">excl. VAT</span>\n</div>`,
    groups: [["Size", { ...NONE, ...tones("oc-price", ["sm", "lg"]) }], ["Color", { ...NONE, sale: "oc-price--sale" }]],
  },
  progress: {
    wide: true,
    html: `<div class="oc-progress" role="progressbar" aria-label="Upload" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" data-b-target>\n  <div class="oc-progress-bar" style="--oc-progress-value: 60%"></div>\n</div>`,
    groups: [["Height", { ...NONE, ...tones("oc-progress", ["sm", "xs"]) }], ["Style", { plain: "", ...tones("oc-progress", ["striped", "glow"]) }]],
  },
  prose: {
    wide: true,
    html: `<div class="oc-prose" data-b-target>\n  <h3 data-b-label>Delivery</h3>\n  <p>Orders before noon leave the <strong>same day</strong>.</p>\n</div>`,
    text: ["Title", "Delivery"],
    groups: [["Size", { ...NONE, ...tones("oc-prose", ["sm", "lg", "compact"]) }]],
  },

  "otp-input": {
    wide: true,
    html: `<div class="oc-field">\n  <label class="oc-field-label" for="b-otp">Authentication code</label>\n  <input class="oc-otp" id="b-otp" type="text" inputmode="numeric" autocomplete="off" maxlength="6" value="123" style="--oc-otp-length: 6" data-b-target>\n</div>`,
    groups: [["Style", { ...NONE, tiles: "oc-otp--tiles" }], ["Size", { ...NONE, lg: "oc-otp--lg" }], ["State", { ...NONE, error: "[aria-invalid=true]" }]],
  },
};
