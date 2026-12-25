// File: apps/site/src/data/builders/media4.mjs
// The "build your own" tool for media components: aspect-ratio, logo, gallery, next-teaser.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "aspect-ratio": {
    html: `<div class="inline-size-cap-24">\n  <div class="oc-aspect" data-b-target><span class="font-semibold">16 / 9</span></div>\n</div>`,
    groups: [["Ratio", { ...NONE, ...tones("oc-aspect", ["square", "photo", "portrait", "wide"]) }]],
  },

  logo: {
    html: `<div class="grid gap-1 w-full justify-items-center grid-cols-fit-40">\n  <span class="oc-logo oc-logo--h-2 oc-logo--w-10" data-b-target data-plate="auto"><img src="/img/samples/logo-company-1.svg" alt="Company 1"></span>\n</div>`,
    groups: [["Frame", { ...NONE, ...tones("oc-logo", ["box"]) }]],
  },

  gallery: {
    wide: true,
    html: `<div class="oc-gallery" data-b-target>\n  <div class="oc-gallery__stage">\n    <figure class="oc-gallery__slide"><img src="/img/shop/product-1-front.svg" alt="Product 1, front" width="800" height="600"></figure>\n    <figure class="oc-gallery__slide"><img src="/img/shop/product-1-angle.svg" alt="Product 1, from the side" width="800" height="600" loading="lazy"></figure>\n  </div>\n  <fieldset class="oc-gallery__thumbs">\n    <legend>Photos of Product 1</legend>\n    <label class="oc-gallery__thumb"><input type="radio" name="b-gallery-demo" checked><img src="/img/shop/product-1-front.svg" alt="Front"></label>\n    <label class="oc-gallery__thumb"><input type="radio" name="b-gallery-demo"><img src="/img/shop/product-1-angle.svg" alt="Side"></label>\n  </fieldset>\n</div>`,
    groups: [["Layout", { ...NONE, ...tones("oc-gallery", ["side"]) }]],
  },

  "next-teaser": {
    html: `<a class="oc-next-teaser" data-b-target href="#next">\n  <span class="oc-next-teaser__label">Next product</span>\n  <span class="oc-next-teaser__name"><span class="oc-product-mark oc-product-mark--sm" aria-hidden="true">&#9673;</span>Product 1</span>\n  <span class="oc-next-teaser__tagline">The design system behind our apps</span>\n</a>`,
    groups: [["Direction", { ...NONE, ...tones("oc-next-teaser", ["prev"]) }]],
  },
};
