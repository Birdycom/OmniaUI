// File: apps/site/src/data/builders/status4.mjs
// The "build your own" tool for empty-state, countdown, reading, message, attachment.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "empty-state": {
    wide: true,
    html: `<div class="oc-empty" data-b-target>
  <span class="oc-empty-icon" aria-hidden="true">+</span>
  <h3 class="oc-empty-title">No contacts yet</h3>
  <p class="oc-empty-text">Add your first contact to start.</p>
  <div class="oc-empty-actions"><button class="oc-btn" type="button">New contact</button></div>
</div>`,
    groups: [
      ["State", { ...NONE, ...tones("oc-empty", ["locked"]) }],
    ],
  },

  "countdown": {
    html: `<div class="oc-countdown" role="timer" aria-label="Until the finish" data-oc-countdown data-oc-countdown-seconds="1800" data-oc-countdown-total="3600" data-b-target>
  <span class="oc-countdown-label">Until the finish</span>
  <b class="oc-countdown-time">30:00</b>
</div>`,
    groups: [
      ["Style", { ...NONE, ...tones("oc-countdown", ["pill", "display", "bar"]) }],
    ],
  },

  "reading": {
    html: `<span class="oc-reading" data-b-target data-b-label>57 °C</span>`,
    text: ["Reading", "57 °C"],
    groups: [
      ["Level", { ...NONE, ...tones("oc-reading", ["cool", "warm", "hot"]) }],
    ],
  },

  "message": {
    wide: true,
    html: `<div class="oc-message-list" role="log" aria-label="Conversation with Customer 1">
  <article class="oc-message" aria-label="Customer 1, 09:12" data-b-target>
    <span class="oc-avatar oc-message__avatar">C1</span>
    <div class="oc-message__bubble">
      <p class="oc-message__sender">Customer 1</p>
      <div class="oc-message__text"><p>The supplier sent two samples for Project 1.</p></div>
      <p class="oc-message__meta"><time datetime="2026-10-14T09:12">09:12</time></p>
    </div>
  </article>
</div>`,
    groups: [
      ["Side", { ...NONE, ...tones("oc-message", ["out"]) }],
    ],
  },

  "attachment": {
    html: `<div class="oc-attachment" data-b-target>
  <span class="oc-attachment__icon" aria-hidden="true">FILE</span>
  <span class="oc-attachment__body"><span class="oc-attachment__name">Project 1 files</span><span class="oc-attachment__size">3.4 MB</span></span>
  <button type="button" class="oc-attachment__remove" aria-label="Remove Project 1 files">✕</button>
</div>`,
    groups: [
      ["Type", { ...NONE, ...tones("oc-attachment", ["pdf", "doc", "sheet", "zip", "image"]) }],
      ["State", { ...NONE, ...tones("oc-attachment", ["uploading", "error"]) }],
    ],
  },
};
