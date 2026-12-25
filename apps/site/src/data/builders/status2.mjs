// File: apps/site/src/data/builders/status2.mjs
// The "build your own" tool for brand-mark, product-mark, tint-card, upgrade-banner, version-banner.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "brand-mark": {
    html: `<a class="oc-brand-mark" tabindex="0" aria-label="Company 1, home" data-b-target>
  <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="var(--oc-brand-1)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
  <span class="oc-brand-mark__text">
    <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
    <span class="oc-brand-mark__tagline">Software &amp; IT</span>
  </span>
</a>`,
    groups: [
      ["Size", { ...NONE, ...tones("oc-brand-mark", ["sm", "lg"]) }],
    ],
  },

  "product-mark": {
    html: `<span class="oc-product-mark oc-accent--violet" aria-hidden="true" data-b-target>&#9673;</span>`,
    groups: [
      ["Size", { ...NONE, ...tones("oc-product-mark", ["sm", "lg", "xl"]) }],
      ["Style", { ...NONE, ...tones("oc-product-mark", ["soft", "glow"]) }],
    ],
  },

  "tint-card": {
    wide: true,
    html: `<a class="oc-tint-card" href="#starter" data-b-target>
  <div class="oc-tint-card__head"><h3 class="oc-tint-card__title">Starter</h3></div>
  <p class="oc-tint-card__text">Customers, invoices and a simple stock list.</p>
  <p class="oc-tint-card__meta">6 modules · From € 9 a month</p>
</a>`,
    groups: [
      ["Tone", { ...NONE, ...tones("oc-tint-card", ["success", "warning", "destructive", "info", "muted", "purple", "teal"]) }],
      ["Size", { ...NONE, ...tones("oc-tint-card", ["lg"]) }],
    ],
  },

  "upgrade-banner": {
    wide: true,
    html: `<aside class="oc-upgrade-banner w-full" aria-label="Plan limits" data-b-target>
  <div class="oc-upgrade-banner-body">
    <p class="oc-upgrade-banner-title">You are on the free plan <span class="oc-upgrade-banner-plan">Free</span></p>
    <p class="oc-upgrade-banner-text">Free accounts keep up to 5 projects.</p>
  </div>
  <div class="oc-upgrade-banner-actions"><button class="oc-btn oc-btn--sm" type="button">Upgrade</button></div>
</aside>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-upgrade-banner", ["premium"]) }],
      ["Density", { ...NONE, ...tones("oc-upgrade-banner", ["compact"]) }],
    ],
  },

  "version-banner": {
    wide: true,
    html: `<div class="oc-version-banner" role="status" data-b-target>
  <span class="oc-version-banner-dot" aria-hidden="true"></span>
  <span class="oc-version-banner-text">New version (v2.0) available</span>
  <span class="oc-version-banner-short">New version</span>
  <a class="oc-version-banner-action" href="">Reload</a>
</div>`,
    groups: [
      ["Tone", { ...NONE, ...tones("oc-version-banner", ["info", "success"]) }],
    ],
  },
};
