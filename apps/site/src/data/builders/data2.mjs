// File: apps/site/src/data/builders/data2.mjs
// The "build your own" tool for icon-list, heading, separator, greeting, accordion.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "icon-list": {
    wide: true,
    html: `<ul class="oc-icon-list" data-b-target>
  <li><iconify-icon icon="mdi:shield-lock-outline" aria-hidden="true"></iconify-icon>Internal tools behind a login</li>
  <li><iconify-icon icon="mdi:database-sync-outline" aria-hidden="true"></iconify-icon>Links between existing systems</li>
  <li><iconify-icon icon="mdi:file-document-outline" aria-hidden="true"></iconify-icon>Reports and exports</li>
</ul>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-icon-list", ["points"]) }],
    ],
  },

  "heading": {
    wide: true,
    html: `<div class="oc-heading" data-b-target>
  <h2 class="oc-heading-title" data-b-label>Profile</h2>
  <p class="oc-heading-description">Update your name and e-mail address.</p>
</div>`,
    text: ["Title", "Profile"],
    groups: [
      ["Size", { ...NONE, ...tones("oc-heading", ["sm"]) }],
      ["Space", { ...NONE, ...tones("oc-heading", ["flush"]) }],
    ],
  },

  "separator": {
    wide: true,
    html: `<div class="inline-size-full">
  <p class="m-var-0">Order details</p>
  <hr class="oc-separator" data-b-target>
  <p class="m-var-0">Payment</p>
</div>`,
    groups: [
      ["Weight", { ...NONE, ...tones("oc-separator", ["strong"]) }],
    ],
  },

  "greeting": {
    wide: true,
    html: `<header class="oc-greeting w-full" data-b-target>
  <span class="oc-greeting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2"/></svg></span>
  <div class="oc-greeting-body">
    <p class="oc-greeting-eyebrow">Dashboard</p>
    <h2 class="oc-greeting-title">Welcome back, <span class="oc-greeting-name">Customer 1</span></h2>
  </div>
</header>`,
    groups: [
      ["Time", { ...NONE, ...tones("oc-greeting", ["morning", "evening"]) }],
      ["Size", { ...NONE, ...tones("oc-greeting", ["lg"]) }],
    ],
  },

  "accordion": {
    wide: true,
    html: `<div class="oc-accordion" data-b-target>
  <details class="oc-accordion-item" name="b-accordion" open><summary class="oc-accordion-trigger">General</summary><div class="oc-accordion-content"><p>Language, time zone and date format.</p></div></details>
  <details class="oc-accordion-item" name="b-accordion"><summary class="oc-accordion-trigger">Privacy</summary><div class="oc-accordion-content"><p>Who can see your profile.</p></div></details>
  <details class="oc-accordion-item" name="b-accordion"><summary class="oc-accordion-trigger">Billing</summary><div class="oc-accordion-content"><p>Invoices and payment method.</p></div></details>
</div>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-accordion", ["flush"]) }],
      ["Tone", { ...NONE, accent: "oc-accordion--accent", success: "oc-accordion--accent oc-accordion--success", warning: "oc-accordion--accent oc-accordion--warning", danger: "oc-accordion--accent oc-accordion--danger" }],
    ],
  },
};
