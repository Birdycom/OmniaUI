// File: apps/site/src/data/builders/media1.mjs
// The "build your own" tool for browser-frame, code-window, code-plate, entity-card, project-card.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "browser-frame": {
    wide: true,
    html: `<div class="oc-browser-frame" data-b-target>
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">company1.example</span></div>
  <img class="oc-browser-frame__body" src="/img/blocks/dashboard-01.jpg" alt="Dashboard with the figures of the day">
</div>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-browser-frame", ["minimal", "dark"]) }],
      ["Effect", { ...NONE, ...tones("oc-browser-frame", ["glow", "tilt"]) }],
    ],
  },

  "code-window": {
    wide: true,
    html: `<div class="oc-code-window" data-b-target>
  <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">config.json</span></div>
  <pre class="p-1 m-0"><code>{ "name": "Project 1" }</code></pre>
</div>`,
    groups: [
      ["Theme", { ...NONE, ...tones("oc-code-window", ["dark"]) }],
    ],
  },

  "code-plate": {
    html: `<figure class="oc-code-plate inline-size-11" data-mode="live" data-b-target>
  <img src="/img/samples/qr-company-1-live.svg" alt="QR code for Company 1" width="176" height="176">
  <figcaption class="oc-code-plate__caption">Live</figcaption>
</figure>`,
    groups: [
      ["Size", { ...NONE, ...tones("oc-code-plate", ["sm"]) }],
    ],
  },

  "entity-card": {
    wide: true,
    html: `<article class="oc-entity-card" data-b-target>
  <div class="oc-entity-card__grid">
    <div class="oc-entity-card__frame"><span class="oc-entity-card__glyph" aria-hidden="true">☥</span></div>
    <div class="oc-entity-card__body">
      <p class="oc-entity-card__eyebrow">Symbol · Ancient Egypt</p>
      <h3 class="oc-entity-card__title">Ankh</h3>
      <p class="oc-entity-card__description">The sign of life.</p>
      <dl class="oc-entity-card__facts"><dt>Code</dt><dd>S34</dd><dt>Period</dt><dd>Early Dynastic onwards</dd></dl>
    </div>
  </div>
</article>`,
    groups: [
      ["Size", { ...NONE, ...tones("oc-entity-card", ["sm"]) }],
    ],
  },

  "project-card": {
    html: `<a class="oc-project-card oc-accent--green" href="#project" data-b-target>
  <span class="oc-project-card__frame">
    <span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="oc-project-card__shot" role="img" aria-label="Customer 1 website, screenshot"></span>
  </span>
  <span class="oc-project-card__body">
    <span class="oc-project-card__type">Website</span>
    <span class="oc-project-card__name">Customer 1</span>
    <span class="oc-project-card__more">View project</span>
  </span>
</a>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-project-card", ["flat", "glow"]) }],
    ],
  },
};
