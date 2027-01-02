# Screenshot grid

Source: https://omniaui.eu/ui/components/shot-grid (version 0.19.11)

Screenshots of an app in a grid: the whole image stays visible (`contain`, 16:10 on the card color, also for a screen in another ratio) with a caption under it, and a link or a button around the image opens the [lightbox](./lightbox.md). A `<picture>` with an animated WebP works the same. For the main shot a browser frame with a shadow in the accent color and a product mark on it. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/shot-grid.html`.

### Screenshots

Click a screenshot: it opens large in a [lightbox](./lightbox.md) (a `<dialog>` opened with `command="show-modal"`, no JavaScript). In the components this is the `lightbox` prop (0.17.0) on `ShotGrid` / `Shot`, `OcShotGrid` and `<x-oc::shot-grid>`. Esc or a click beside the image closes it.

#### Screenshot grid - screenshots

HTML:

```html
<div class="oc-shot-grid inline-size-full">
  <figure class="oc-shot">
    <button type="button" command="show-modal" commandfor="oc-shot-view-1" aria-label="Open the screenshot: Dashboard"><img src="/img/blocks/dashboard-01.jpg" alt="Dashboard" loading="lazy" width="640" height="400"></button>
    <figcaption>Dashboard with the figures of the day</figcaption>
  </figure>
  <figure class="oc-shot">
    <button type="button" command="show-modal" commandfor="oc-shot-view-2" aria-label="Open the screenshot: Customer list"><img src="/img/blocks/data-table.jpg" alt="Customer list" loading="lazy" width="640" height="400"></button>
    <figcaption>Customer list with filters</figcaption>
  </figure>
  <figure class="oc-shot">
    <button type="button" command="show-modal" commandfor="oc-shot-view-3" aria-label="Open the screenshot: Product page"><img src="/img/blocks/product-detail.jpg" alt="Product page" loading="lazy" width="640" height="400"></button>
    <figcaption>Product page with stock and documents</figcaption>
  </figure>
</div>
<dialog class="oc-lightbox" id="oc-shot-view-1" closedby="any" aria-label="Dashboard">
  <div class="oc-lightbox__bar"><h2 class="oc-lightbox__title">Dashboard with the figures of the day</h2><button type="button" class="oc-lightbox__close" command="close" commandfor="oc-shot-view-1" aria-label="Close">✕</button></div>
  <div class="oc-lightbox__track"><figure class="oc-lightbox__slide"><div class="oc-lightbox__media"><img src="/img/blocks/dashboard-01.jpg" alt="Dashboard" width="640" height="400"></div></figure></div>
</dialog>
<dialog class="oc-lightbox" id="oc-shot-view-2" closedby="any" aria-label="Customer list">
  <div class="oc-lightbox__bar"><h2 class="oc-lightbox__title">Customer list with filters</h2><button type="button" class="oc-lightbox__close" command="close" commandfor="oc-shot-view-2" aria-label="Close">✕</button></div>
  <div class="oc-lightbox__track"><figure class="oc-lightbox__slide"><div class="oc-lightbox__media"><img src="/img/blocks/data-table.jpg" alt="Customer list" width="640" height="400"></div></figure></div>
</dialog>
<dialog class="oc-lightbox" id="oc-shot-view-3" closedby="any" aria-label="Product page">
  <div class="oc-lightbox__bar"><h2 class="oc-lightbox__title">Product page with stock and documents</h2><button type="button" class="oc-lightbox__close" command="close" commandfor="oc-shot-view-3" aria-label="Close">✕</button></div>
  <div class="oc-lightbox__track"><figure class="oc-lightbox__slide"><div class="oc-lightbox__media"><img src="/img/blocks/product-detail.jpg" alt="Product page" width="640" height="400"></div></figure></div>
</dialog>
```

React:

```tsx
import { ShotGrid } from "@birdycom/omniaui-react";

const shots = [
  { src: "/img/blocks/dashboard-01.jpg", alt: "Dashboard", caption: "Dashboard with the figures of the day" },
  { src: "/img/blocks/data-table.jpg", alt: "Customer list", caption: "Customer list with filters" },
  { src: "/img/blocks/product-detail.jpg", alt: "Product page", caption: "Product page with stock and documents" },
];

export function Example() {
  // lightbox: every shot is a button that opens the image large (without it, a link to the file).
  return <ShotGrid lightbox items={shots} className="inline-size-full" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcShotGrid } from '@birdycom/omniaui-vue'

const shots = [
  { src: '/img/blocks/dashboard-01.jpg', alt: 'Dashboard', caption: 'Dashboard with the figures of the day' },
  { src: '/img/blocks/data-table.jpg', alt: 'Customer list', caption: 'Customer list with filters' },
  { src: '/img/blocks/product-detail.jpg', alt: 'Product page', caption: 'Product page with stock and documents' },
]
</script>

<template>
  <!-- lightbox: every shot is a button that opens the image large (without it, a link to the file). -->
  <OcShotGrid lightbox :items="shots" class="inline-size-full" />
</template>
```

Blade:

```blade
@php
    $shots = [
    ['src' => '/img/blocks/dashboard-01.jpg', 'alt' => 'Dashboard', 'caption' => 'Dashboard with the figures of the day'],
    ['src' => '/img/blocks/data-table.jpg', 'alt' => 'Customer list', 'caption' => 'Customer list with filters'],
    ['src' => '/img/blocks/product-detail.jpg', 'alt' => 'Product page', 'caption' => 'Product page with stock and documents'],
];
@endphp

{{-- lightbox: every shot is a button that opens the image large with command="show-modal" (without it, a link to the file). --}}
<x-oc::shot-grid lightbox lightbox-id="oc-shot-view" :items="$shots" class="inline-size-full" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Screenshots extends Component
{
    public array $shots = [
        ['src' => '/img/blocks/dashboard-01.jpg', 'alt' => 'Dashboard', 'caption' => 'Dashboard with the figures of the day'],
        ['src' => '/img/blocks/data-table.jpg', 'alt' => 'Customer list', 'caption' => 'Customer list with filters'],
        ['src' => '/img/blocks/product-detail.jpg', 'alt' => 'Product page', 'caption' => 'Product page with stock and documents'],
    ];

    public function render()
    {
        return view('livewire.screenshots');
    }
}

{{-- resources/views/livewire/screenshots.blade.php --}}
<div>
    <x-oc::shot-grid lightbox lightbox-id="oc-shot-view" :items="$shots" class="inline-size-full" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-shot-grid inline-size-full">
      <figure class="oc-shot">
        <button type="button" command="show-modal" commandfor="oc-shot-view-1" aria-label="Open the screenshot: Dashboard"><img src="/img/blocks/dashboard-01.jpg" alt="Dashboard" loading="lazy" width="640" height="400"></button>
        <figcaption>Dashboard with the figures of the day</figcaption>
      </figure>
      <figure class="oc-shot">
        <button type="button" command="show-modal" commandfor="oc-shot-view-2" aria-label="Open the screenshot: Customer list"><img src="/img/blocks/data-table.jpg" alt="Customer list" loading="lazy" width="640" height="400"></button>
        <figcaption>Customer list with filters</figcaption>
      </figure>
      <figure class="oc-shot">
        <button type="button" command="show-modal" commandfor="oc-shot-view-3" aria-label="Open the screenshot: Product page"><img src="/img/blocks/product-detail.jpg" alt="Product page" loading="lazy" width="640" height="400"></button>
        <figcaption>Product page with stock and documents</figcaption>
      </figure>
    </div>
    <dialog class="oc-lightbox" id="oc-shot-view-1" closedby="any" aria-label="Dashboard">
      <div class="oc-lightbox__bar"><h2 class="oc-lightbox__title">Dashboard with the figures of the day</h2><button type="button" class="oc-lightbox__close" command="close" commandfor="oc-shot-view-1" aria-label="Close">✕</button></div>
      <div class="oc-lightbox__track"><figure class="oc-lightbox__slide"><div class="oc-lightbox__media"><img src="/img/blocks/dashboard-01.jpg" alt="Dashboard" width="640" height="400"></div></figure></div>
    </dialog>
    <dialog class="oc-lightbox" id="oc-shot-view-2" closedby="any" aria-label="Customer list">
      <div class="oc-lightbox__bar"><h2 class="oc-lightbox__title">Customer list with filters</h2><button type="button" class="oc-lightbox__close" command="close" commandfor="oc-shot-view-2" aria-label="Close">✕</button></div>
      <div class="oc-lightbox__track"><figure class="oc-lightbox__slide"><div class="oc-lightbox__media"><img src="/img/blocks/data-table.jpg" alt="Customer list" width="640" height="400"></div></figure></div>
    </dialog>
    <dialog class="oc-lightbox" id="oc-shot-view-3" closedby="any" aria-label="Product page">
      <div class="oc-lightbox__bar"><h2 class="oc-lightbox__title">Product page with stock and documents</h2><button type="button" class="oc-lightbox__close" command="close" commandfor="oc-shot-view-3" aria-label="Close">✕</button></div>
      <div class="oc-lightbox__track"><figure class="oc-lightbox__slide"><div class="oc-lightbox__media"><img src="/img/blocks/product-detail.jpg" alt="Product page" width="640" height="400"></div></figure></div>
    </dialog>
    """
}
```

### Browser frame with a product mark

The frame has a neutral shadow. Add `.oc-browser-frame--glow` for a shadow in the accent color and a small zoom on hover.

#### Screenshot grid - browser frame with a product mark

HTML:

```html
<div class="oc-browser-frame oc-accent--green inline-size-cap-34">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i></div>
  <img class="oc-browser-frame__body" src="/img/blocks/dashboard-01.jpg" alt="Dashboard of Product 1" width="640" height="400">
  <span class="oc-browser-frame__mark oc-icon-tile oc-icon-tile--lg oc-accent--green" aria-hidden="true"><iconify-icon icon="mdi:chart-box-outline"></iconify-icon></span>
</div>
```

React:

```tsx
import { BrowserFrame } from "@birdycom/omniaui-react";

export function Example() {
  // mark: a webicon name in a large icon tile on the bottom end corner; markAccent colors the tile.
  return (
    <BrowserFrame
      className="oc-accent--green inline-size-cap-34"
      src="/img/blocks/dashboard-01.jpg"
      alt="Dashboard of Product 1"
      mark="mdi:chart-box-outline"
      markAccent="green"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBrowserFrame } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- mark: a webicon name in a large icon tile on the bottom end corner; mark-accent colors the tile. -->
  <OcBrowserFrame
    class="oc-accent--green inline-size-cap-34"
    src="/img/blocks/dashboard-01.jpg"
    alt="Dashboard of Product 1"
    mark="mdi:chart-box-outline"
    mark-accent="green"
  />
</template>
```

Blade:

```blade
{{-- mark: a webicon name in a large icon tile on the bottom end corner; mark-accent colors the tile. --}}
<x-oc::browser-frame class="oc-accent--green inline-size-cap-34" src="/img/blocks/dashboard-01.jpg" alt="Dashboard of Product 1"
    mark="mdi:chart-box-outline" mark-accent="green" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShotGridScreenshotGridBrowserFrameWithA extends Component
{
    public string $product = 'Product 1';

    public function render()
    {
        return view('livewire.shot-grid-screenshot-grid-browser-frame-with-a');
    }
}

{{-- resources/views/livewire/shot-grid-screenshot-grid-browser-frame-with-a.blade.php --}}
<div>
    {{-- mark: a webicon name in a large icon tile on the bottom end corner; mark-accent colors the tile. --}}
    <x-oc::browser-frame class="oc-accent--green inline-size-cap-34" src="/img/blocks/dashboard-01.jpg" :alt="'Dashboard of '.$product"
        mark="mdi:chart-box-outline" mark-accent="green" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:chart-box-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-browser-frame oc-accent--green inline-size-cap-34">
      <div class="oc-browser-frame__bar"><i></i><i></i><i></i></div>
      <img class="oc-browser-frame__body" src="/img/blocks/dashboard-01.jpg" alt="Dashboard of Product 1" width="640" height="400">
      <span class="oc-browser-frame__mark oc-icon-tile oc-icon-tile--lg oc-accent--green" aria-hidden="true">${my_app.icons.webicon("mdi:chart-box-outline")}</span>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-shot-grid` | Auto-fit grid; `--oc-shot-min` is the minimum column width (18rem). |
| `.oc-shot` | Figure: image (or picture) with `object-fit: contain`, `--oc-shot-ratio` (16 / 10), caption under it; a link or button around the image shows a zoom cursor. |
| `.oc-browser-frame--glow` | Option on `.oc-browser-frame`: the shadow takes `--oc-accent-from` and the screenshot zooms in a little on hover. |
| `.oc-browser-frame__mark` | A product mark or tile on the bottom end corner of the frame. |

To open the images in the [lightbox](./lightbox.md), put a `<button command="show-modal" commandfor="…">` around the image instead of the link (no JavaScript); a plain link opens the image itself.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ShotGrid } from "@birdycom/omniaui-react";
<ShotGrid />
<!-- Vue -->
import { OcShotGrid } from "@birdycom/omniaui-vue";
<OcShotGrid />
<!-- Laravel Blade -->
<x-oc::shot-grid />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/shot-grid.json` (also in the npm package).

### React

#### `<ShotGrid>`

`.oc-shot-grid`: an auto-fit grid of screenshots with captions.

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `ShotItem[]` |  |
| `min` | `string` | Minimum column width (--oc-shot-min, default 18rem). |
| `ratio` | `string` | Image ratio of every shot (--oc-shot-ratio, default 16 / 10). |
| `lightbox` | `boolean` | Every shot of `items` opens in a Lightbox (0.17.0). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcShotGrid>`

Auto-fit grid of screenshots with captions (snippets/shot-grid.html). items: { src, alt, caption?, href? (default the image; false = no link), width?, height? }[]. Props: min (--oc-shot-min), ratio (--oc-shot-ratio), lightbox (0.17.0: every image is a button that opens it large in an OcLightbox in the grid, after the figures). Slot: extra figure.oc-shot elements.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `ShotItem[]` | `() => []` |  |
| `min` | `string` | — |  |
| `ratio` | `string` | — |  |
| `lightbox` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::shot-grid>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `min` | `null` |
| `ratio` | `null` |
| `lightbox` | `false` |
| `lightboxId` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/shot-grid.html` | Copy-paste markup |
| `packages/react/src/components/ShotGrid.tsx` / `packages/vue/src/components/OcShotGrid.vue` | Wrappers |
| `resources/views/components/shot-grid.blade.php` | Laravel: `<x-oc::shot-grid>` |
