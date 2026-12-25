// File: apps/site/src/data/builders/status3.mjs
// The "build your own" tool for top-progress, timeline, stepper, step-list, result.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "top-progress": {
    wide: true,
    html: `<progress class="oc-top-progress oc-top-progress--static" value="40" max="100" aria-label="Uploading, 40 percent" data-b-target></progress>`,
    groups: [
      ["Color", { ...NONE, ...tones("oc-top-progress", ["success", "warning", "danger", "brand"]) }],
      ["Height", { ...NONE, ...tones("oc-top-progress", ["lg"]) }],
    ],
  },

  "timeline": {
    wide: true,
    html: `<ol class="oc-timeline" data-b-target>
  <li class="oc-timeline__item"><span class="oc-timeline__date">v1.0</span><p class="oc-timeline__text">Public release.</p></li>
  <li class="oc-timeline__item"><span class="oc-timeline__date">v1.4</span><p class="oc-timeline__text">Dark mode and exports.</p></li>
  <li class="oc-timeline__item oc-timeline__item--current"><span class="oc-timeline__date">v2.0</span><p class="oc-timeline__text">New editor, in beta.</p></li>
</ol>`,
    groups: [
      ["Size", { ...NONE, ...tones("oc-timeline", ["lg"]) }],
      ["Color", { ...NONE, ...tones("oc-timeline", ["accent"]) }],
    ],
  },

  "stepper": {
    wide: true,
    html: `<ol class="oc-stepper" aria-label="Setup steps" data-b-target>
  <li><button class="oc-stepper-item oc-stepper-item--done" type="button"><span><span class="oc-stepper-label">Company</span><span class="oc-stepper-meta">1/3</span></span></button></li>
  <li><button class="oc-stepper-item oc-stepper-item--active" type="button" aria-current="step"><span><span class="oc-stepper-label">Invoicing</span><span class="oc-stepper-meta">2/3</span></span></button></li>
  <li><button class="oc-stepper-item" type="button"><span><span class="oc-stepper-label">Team</span><span class="oc-stepper-meta">3/3</span></span></button></li>
</ol>`,
    groups: [
      ["Direction", { ...NONE, ...tones("oc-stepper", ["horizontal"]) }],
    ],
  },

  "step-list": {
    wide: true,
    html: `<ol class="oc-step-list" data-b-target>
  <li>Sign in to your account.</li>
  <li>Open <strong>Settings</strong> and choose <strong>Privacy</strong>.</li>
  <li>Confirm the e-mail you receive.</li>
</ol>`,
    groups: [
      ["Size", { ...NONE, ...tones("oc-step-list", ["sm"]) }],
    ],
  },

  "result": {
    wide: true,
    html: `<div class="oc-result" role="status" data-b-target>
  <span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true"><iconify-icon icon="mdi:check"></iconify-icon></span>
  <h2 class="oc-result__title">Thank you, your message was sent</h2>
  <p class="oc-result__text">You will get a confirmation by e-mail.</p>
  <div class="oc-result__actions"><button class="oc-btn oc-btn--outline" type="button">Send another message</button></div>
</div>`,
    groups: [
      ["Align", { ...NONE, ...tones("oc-result", ["center"]) }],
    ],
  },
};
