// File: apps/site/src/data/builders/media3.mjs
// The "build your own" tool for glass, scrim, watermark, item, marquee.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "glass": {
    wide: true,
    html: `<div class="w-full grid place-items-center p-2 rounded-lg oc-demo-bg--dusk">
  <div class="oc-glass p-1 w-full" data-b-target><strong>Widget</strong><br>Three tasks for today</div>
</div>`,
    groups: [
      ["Material", { ...NONE, ...tones("oc-glass", ["liquid", "clear", "frost", "strong", "flat"]) }],
    ],
  },

  "scrim": {
    wide: true,
    html: `<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
  <img src="/img/blocks/otp-split-photo.webp" alt="Stone surface with old carvings" class="inline-size-full block-size-full block object-cover">
  <span class="oc-scrim" aria-hidden="true" data-b-target></span>
</figure>`,
    groups: [
      ["Side", { ...NONE, ...tones("oc-scrim", ["top", "start", "end", "full"]) }],
      ["Tone", { ...NONE, ...tones("oc-scrim", ["dark"]) }],
    ],
  },

  "watermark": {
    wide: true,
    html: `<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
  <span class="oc-media-art oc-media-art--3" role="img" aria-label="Kitchen, design"></span>
  <span class="oc-watermark" aria-hidden="true" data-b-target><span data-b-label>Concept</span></span>
</figure>`,
    text: ["Text", "Concept"],
    groups: [
      ["Place", { ...NONE, ...tones("oc-watermark", ["tile", "corner", "corner-top"]) }],
      ["Color", { ...NONE, ...tones("oc-watermark", ["light", "primary", "destructive"]) }],
      ["Style", { ...NONE, ...tones("oc-watermark", ["straight"]) }],
    ],
  },

  "item": {
    wide: true,
    html: `<div class="oc-item" data-b-target>
  <div class="oc-item-content">
    <p class="oc-item-title">Two-factor authentication</p>
    <p class="oc-item-description">Verify sign-ins with an app.</p>
  </div>
  <div class="oc-item-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Enable</button></div>
</div>`,
    groups: [
      ["Variant", { ...NONE, ...tones("oc-item", ["outline", "muted"]) }],
      ["Size", { ...NONE, ...tones("oc-item", ["sm"]) }],
    ],
  },

  "marquee": {
    wide: true,
    html: `<div class="oc-marquee" aria-label="Technologies" data-b-target>
  <div class="oc-marquee__track">
    <span class="oc-marquee__item">HTML</span><span class="oc-marquee__item">CSS</span><span class="oc-marquee__item">PHP</span><span class="oc-marquee__item">MySQL</span><span class="oc-marquee__item">TypeScript</span><span class="oc-marquee__item">Node.js</span>
    <span class="oc-marquee__item" aria-hidden="true">HTML</span><span class="oc-marquee__item" aria-hidden="true">CSS</span><span class="oc-marquee__item" aria-hidden="true">PHP</span><span class="oc-marquee__item" aria-hidden="true">MySQL</span><span class="oc-marquee__item" aria-hidden="true">TypeScript</span><span class="oc-marquee__item" aria-hidden="true">Node.js</span>
  </div>
</div>`,
    groups: [
      ["Direction", { ...NONE, ...tones("oc-marquee", ["reverse"]) }],
      ["Speed", { ...NONE, ...tones("oc-marquee", ["slow", "fast"]) }],
      ["Edge", { ...NONE, ...tones("oc-marquee", ["no-fade"]) }],
    ],
  },
};
