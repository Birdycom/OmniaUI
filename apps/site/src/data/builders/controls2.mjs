// File: apps/site/src/data/builders/controls2.mjs
// The "build your own" tool for five form controls: alpha-tabs, chip-filter, quantity, number-input, phone-input.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "alpha-tabs": {
    html: `<nav class="oc-alpha-tabs" aria-label="Filter by letter" data-b-target>
  <a class="oc-alpha-tabs-item oc-alpha-tabs-item--all" tabindex="0">All</a>
  <a class="oc-alpha-tabs-item" tabindex="0">A</a>
  <a class="oc-alpha-tabs-item" tabindex="0" aria-current="true">B</a>
  <a class="oc-alpha-tabs-item" tabindex="0">C</a>
  <a class="oc-alpha-tabs-item" tabindex="0" aria-disabled="true">D</a>
  <a class="oc-alpha-tabs-item" tabindex="0">E</a>
</nav>`,
    groups: [
      ["Style", { ...NONE, plain: "oc-alpha-tabs--plain" }],
      ["Size", { ...NONE, sm: "oc-alpha-tabs--sm" }],
    ],
  },

  "chip-filter": {
    html: `<div class="oc-chip-filter" role="radiogroup" aria-label="Scan mode" data-b-target>
  <label class="oc-chip-filter-item"><input type="radio" name="mode" value="quick" checked> Quick</label>
  <label class="oc-chip-filter-item"><input type="radio" name="mode" value="full"> Full scan</label>
  <label class="oc-chip-filter-item"><input type="radio" name="mode" value="deep"> Deep scan</label>
</div>`,
    groups: [
      ["Overflow", { ...NONE, scroll: "oc-chip-filter--scroll" }],
      ["Size", { ...NONE, sm: "oc-chip-filter--sm" }],
    ],
  },

  quantity: {
    html: `<div class="oc-quantity" data-b-target>
  <button class="oc-quantity__step" type="button" data-oc-step="-1" aria-label="Decrease quantity">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13H5v-2h14z"/></svg>
  </button>
  <input class="oc-quantity__input" id="b-qty" type="number" inputmode="numeric" name="quantity" value="1" min="1" max="10" step="1" aria-label="Quantity">
  <button class="oc-quantity__step" type="button" data-oc-step="1" aria-label="Increase quantity">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg>
  </button>
</div>`,
    groups: [
      ["Size", { ...NONE, sm: "oc-quantity--sm" }],
    ],
  },

  "number-input": {
    html: `<div class="oc-number-input" data-b-target>
  <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
  <input class="oc-number-input-field" type="number" name="quantity" value="2" min="0" max="99" step="1" aria-label="Quantity">
  <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
</div>`,
    groups: [
      ["Size", { ...NONE, sm: "oc-number-input--sm" }],
      ["Width", { ...NONE, block: "oc-number-input--block" }],
      ["State", { ...NONE, error: "oc-number-input--error" }],
    ],
  },

  "phone-input": {
    html: `<div class="oc-field max-inline-size-22">
  <label class="oc-field-label" for="b-phone">Mobile number</label>
  <div class="oc-phone-input" data-b-target>
    <select class="oc-phone-input-dial" name="phone_dial" aria-label="Country code">
      <option value="+32" selected>BE +32</option>
      <option value="+31">NL +31</option>
      <option value="+33">FR +33</option>
      <option value="+49">DE +49</option>
    </select>
    <input class="oc-phone-input-number" id="b-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="470 12 34 56" pattern="[0-9 ]{8,14}">
  </div>
  <p class="oc-field-description">Digits only; spaces are fine.</p>
</div>`,
    groups: [
      ["Size", { ...NONE, sm: "oc-phone-input--sm" }],
      ["State", { ...NONE, error: "oc-phone-input--error" }],
    ],
  },
};
