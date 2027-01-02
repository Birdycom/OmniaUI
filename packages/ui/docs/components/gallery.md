# Gallery

Source: https://omniaui.eu/ui/components/gallery (version 0.19.11)

One large photo and thumbnails to switch, as on a product page. Every thumbnail is a label with a radio, so clicks, arrow keys and screen readers work without a script; `:has()` shows the photo at the same position (up to eight). [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/gallery.html`.

### Gallery

#### Gallery - gallery

HTML:

```html
<div class="oc-gallery oc-gallery--side oc-gallery--cap-34">
  <div class="oc-gallery__stage">
    <span class="oc-badge oc-badge--destructive oc-gallery__badge">-20%</span>
    <figure class="oc-gallery__slide"><img src="/img/shop/product-1-front.svg" alt="Product 1, front" width="800" height="600"></figure>
    <figure class="oc-gallery__slide"><img src="/img/shop/product-1-angle.svg" alt="Product 1, from the side" width="800" height="600" loading="lazy"></figure>
    <figure class="oc-gallery__slide"><img src="/img/shop/product-1-detail.svg" alt="Product 1, the shade from below" width="800" height="600" loading="lazy"></figure>
    <figure class="oc-gallery__slide"><img src="/img/shop/product-1-box.svg" alt="Product 1, in its box" width="800" height="600" loading="lazy"></figure>
  </div>
  <fieldset class="oc-gallery__thumbs">
    <legend>Photos of Product 1</legend>
    <label class="oc-gallery__thumb"><input type="radio" name="oc-gallery-demo" checked><img src="/img/shop/product-1-front.svg" alt="Front"></label>
    <label class="oc-gallery__thumb"><input type="radio" name="oc-gallery-demo"><img src="/img/shop/product-1-angle.svg" alt="Side"></label>
    <label class="oc-gallery__thumb"><input type="radio" name="oc-gallery-demo"><img src="/img/shop/product-1-detail.svg" alt="Shade from below"></label>
    <label class="oc-gallery__thumb"><input type="radio" name="oc-gallery-demo"><img src="/img/shop/product-1-box.svg" alt="In its box"></label>
  </fieldset>
</div>
```

React:

```tsx
import { Gallery } from "@birdycom/omniaui-react";

const images = [
  { src: "/img/shop/product-1-front.svg", alt: "Product 1, front", thumbAlt: "Front" },
  { src: "/img/shop/product-1-angle.svg", alt: "Product 1, from the side", thumbAlt: "Side" },
  { src: "/img/shop/product-1-detail.svg", alt: "Product 1, the shade from below", thumbAlt: "Shade from below" },
  { src: "/img/shop/product-1-box.svg", alt: "Product 1, in its box", thumbAlt: "In its box" },
];

export function Example() {
  return <Gallery images={images} label="Photos of Product 1" badge="-20%" side className="inline-size-cap-34" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcGallery } from '@birdycom/omniaui-vue'

const images = [
  { src: '/img/shop/product-1-front.svg', alt: 'Product 1, front', thumbAlt: 'Front' },
  { src: '/img/shop/product-1-angle.svg', alt: 'Product 1, from the side', thumbAlt: 'Side' },
  { src: '/img/shop/product-1-detail.svg', alt: 'Product 1, the shade from below', thumbAlt: 'Shade from below' },
  { src: '/img/shop/product-1-box.svg', alt: 'Product 1, in its box', thumbAlt: 'In its box' },
]
</script>

<template>
  <OcGallery :images="images" label="Photos of Product 1" badge="-20%" side class="oc-gallery--cap-34" />
</template>
```

Blade:

```blade
<x-oc::gallery
    label="Photos of Product 1"
    badge="-20%"
    side
    class="oc-gallery--cap-34"
    :images="[
        ['src' => '/img/shop/product-1-front.svg', 'alt' => 'Product 1, front', 'thumb_alt' => 'Front'],
        ['src' => '/img/shop/product-1-angle.svg', 'alt' => 'Product 1, from the side', 'thumb_alt' => 'Side'],
        ['src' => '/img/shop/product-1-detail.svg', 'alt' => 'Product 1, the shade from below', 'thumb_alt' => 'Shade from below'],
        ['src' => '/img/shop/product-1-box.svg', 'alt' => 'Product 1, in its box', 'thumb_alt' => 'In its box'],
    ]"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductGallery extends Component
{
    public array $images = [
        ['src' => '/img/shop/product-1-front.svg', 'alt' => 'Product 1, front', 'thumb_alt' => 'Front'],
        ['src' => '/img/shop/product-1-angle.svg', 'alt' => 'Product 1, from the side', 'thumb_alt' => 'Side'],
        ['src' => '/img/shop/product-1-detail.svg', 'alt' => 'Product 1, the shade from below', 'thumb_alt' => 'Shade from below'],
        ['src' => '/img/shop/product-1-box.svg', 'alt' => 'Product 1, in its box', 'thumb_alt' => 'In its box'],
    ];

    public function render()
    {
        return view('livewire.product-gallery');
    }
}

{{-- resources/views/livewire/product-gallery.blade.php --}}
<div>
    {{-- CSS only (radios + :has): no round trip when the visitor picks a photo --}}
    <x-oc::gallery :images="$images" label="Photos of Product 1" badge="-20%" side class="oc-gallery--cap-34" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-gallery oc-gallery--side oc-gallery--cap-34">
      <div class="oc-gallery__stage">
        <span class="oc-badge oc-badge--destructive oc-gallery__badge">-20%</span>
        <figure class="oc-gallery__slide"><img src="/img/shop/product-1-front.svg" alt="Product 1, front" width="800" height="600"></figure>
        <figure class="oc-gallery__slide"><img src="/img/shop/product-1-angle.svg" alt="Product 1, from the side" width="800" height="600" loading="lazy"></figure>
        <figure class="oc-gallery__slide"><img src="/img/shop/product-1-detail.svg" alt="Product 1, the shade from below" width="800" height="600" loading="lazy"></figure>
        <figure class="oc-gallery__slide"><img src="/img/shop/product-1-box.svg" alt="Product 1, in its box" width="800" height="600" loading="lazy"></figure>
      </div>
      <fieldset class="oc-gallery__thumbs">
        <legend>Photos of Product 1</legend>
        <label class="oc-gallery__thumb"><input type="radio" name="oc-gallery-demo" checked><img src="/img/shop/product-1-front.svg" alt="Front"></label>
        <label class="oc-gallery__thumb"><input type="radio" name="oc-gallery-demo"><img src="/img/shop/product-1-angle.svg" alt="Side"></label>
        <label class="oc-gallery__thumb"><input type="radio" name="oc-gallery-demo"><img src="/img/shop/product-1-detail.svg" alt="Shade from below"></label>
        <label class="oc-gallery__thumb"><input type="radio" name="oc-gallery-demo"><img src="/img/shop/product-1-box.svg" alt="In its box"></label>
      </fieldset>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-gallery` | The gallery (a container): `__stage` with one `figure.oc-gallery__slide` per photo, then `__thumbs`. |
| `fieldset.oc-gallery__thumbs` | The thumbnails: one `label.oc-gallery__thumb` per photo with a radio (same `name`) and an image with alt text. The first photo shows when none is checked. |
| `.oc-gallery__badge` | A badge on the photo ("-20%", "New"). |
| `.oc-gallery--side` | Thumbnails in a column on the left once the gallery is 32rem wide or more. |
| `--oc-gallery-ratio / --oc-gallery-fit / --oc-gallery-thumb` | Photo ratio (default 4 / 3), `contain` or `cover`, thumbnail size (4rem). |

Use your own images; give each thumbnail a short alt text, it is the name of the radio.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Gallery } from "@birdycom/omniaui-react";
<Gallery />
<!-- Vue -->
import { OcGallery } from "@birdycom/omniaui-vue";
<OcGallery />
<!-- Laravel Blade -->
<x-oc::gallery />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/gallery.json` (also in the npm package).

### React

#### `<Gallery>`

Product photos with thumbnails (`.oc-gallery`), CSS only (radios + :has, up to 8).

| Prop | Type | Description |
| --- | --- | --- |
| `images` _required_ | `GalleryImage[]` |  |
| `label` | `string` | Name of the photos (thumbnail group legend). |
| `badge` | `ReactNode` |  |
| `side` | `boolean` |  |
| `name` | `string` | Radio name; default generated. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcGallery>`

Product photos with thumbnails (same markup as snippets/gallery.html), CSS only: radios and :has().

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` _required_ | `GalleryImage[]` | — |  |
| `label` | `string` | `'Photos'` |  |
| `badge` | `string` | — |  |
| `side` | `boolean` | — |  |
| `name` | `string` | — |  |

### Blade

#### `<x-oc::gallery>`

| Prop | Default |
| --- | --- |
| `images` | `[]` |
| `label` | `'Photos'` |
| `badge` | `null` |
| `side` | `false` |
| `name` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-gallery.css` | Styles |
| `packages/ui/snippets/gallery.html` | Copy-paste markup |
| `packages/react/src/components/Gallery.tsx` / `packages/vue/src/components/OcGallery.vue` | Wrappers |
| `resources/views/components/gallery.blade.php` | Laravel: `<x-oc::gallery>` |
