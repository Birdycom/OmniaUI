// File: apps/site/src/data/builders/media2.mjs
// The "build your own" tool for media-card, media-thumb, price-card, flip-card, live-frame.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "media-card": {
    wide: true,
    html: `<article class="oc-media-card max-inline-size-xs" data-b-target>
  <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--2"></div><span class="oc-media-thumb__duration">18:32</span></div>
  <div class="oc-media-card__body">
    <span class="oc-media-card__avatar" aria-hidden="true">C1</span>
    <div class="oc-media-card__text">
      <h3 class="oc-media-card__title"><a href="#demo">Building a cabin by the lake</a></h3>
      <p class="oc-media-card__meta">Company 1 · 24K views</p>
    </div>
  </div>
</article>`,
    groups: [
      ["Density", { ...NONE, ...tones("oc-media-card", ["compact"]) }],
    ],
  },

  "media-thumb": {
    html: `<a class="oc-media-thumb inline-size-15" href="#demo" aria-label="Morning light in the dunes, 12 minutes 4 seconds" data-b-target>
  <div class="oc-media-art oc-media-art--3"></div>
  <span class="oc-media-thumb__badge">New</span>
  <span class="oc-media-thumb__duration">12:04</span>
</a>`,
    groups: [
      ["Ratio", { ...NONE, ...tones("oc-media-thumb", ["square", "portrait"]) }],
    ],
  },

  "price-card": {
    wide: true,
    html: `<article class="oc-price-card" data-b-target>
  <div class="oc-price-card__head"><h3 class="oc-price-card__name">Studio</h3></div>
  <p class="oc-price-card__desc">For a small team.</p>
  <p class="oc-price-card__price"><span class="oc-price-card__amount">&euro;9</span><span class="oc-price-card__period">/month</span></p>
  <a class="oc-btn oc-price-card__cta" href="#studio">Choose Studio</a>
</article>`,
    groups: [
      ["Emphasis", { ...NONE, ...tones("oc-price-card", ["featured"]) }],
    ],
  },

  "flip-card": {
    html: `<div class="oc-flip-card inline-size-15" data-b-target>
  <input type="checkbox" class="oc-flip-card__toggle" id="b-flip">
  <div class="oc-flip-card__inner">
    <div class="oc-flip-card__face oc-flip-card__face--front"><h3 class="oc-flip-card__title">la mariposa</h3><label class="oc-flip-card__flip" for="b-flip">Show answer</label></div>
    <div class="oc-flip-card__face oc-flip-card__face--back"><h3 class="oc-flip-card__title">the butterfly</h3><label class="oc-flip-card__flip" for="b-flip">Back</label></div>
  </div>
</div>`,
    groups: [
      ["Trigger", { ...NONE, ...tones("oc-flip-card", ["hover"]) }],
      ["Axis", { ...NONE, ...tones("oc-flip-card", ["vertical"]) }],
    ],
  },

  "live-frame": {
    wide: true,
    html: `<div class="oc-browser-frame">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">company1.example</span></div>
  <div class="oc-browser-frame__view oc-live-frame" data-b-target>
    <iframe src="/samples/company-1.html" aria-label="Company 1 home page" loading="lazy" scrolling="no"></iframe>
  </div>
</div>`,
    groups: [
      ["Device", { ...NONE, ...tones("oc-live-frame", ["phone", "laptop", "tv"]) }],
    ],
  },
};
