# Image zoom

Source: https://omniaui.eu/ui/components/image-zoom (version 0.19.10)

A fixed-ratio window around a large image. Pick a zoom level and pan by scrolling, dragging on touch or with the arrow keys. The levels are radio buttons read with `:has()`; the image simply gets wider than its window, so the browser's own scrolling does the panning. No JavaScript. [All components](../components.md).

## Examples

Choose 200% or 300% and scroll inside the window to read the small print.

#### Zoom levels

HTML:

```html
<div class="oc-image-zoom max-inline-size-xl">
  <div class="oc-image-zoom__toolbar" role="radiogroup" aria-label="Zoom level">
    <span class="oc-image-zoom__label">Zoom</span>
    <label class="oc-image-zoom__level"><input type="radio" name="oc-zoom-demo" value="1" checked>100%</label>
    <label class="oc-image-zoom__level"><input type="radio" name="oc-zoom-demo" value="1.5">150%</label>
    <label class="oc-image-zoom__level"><input type="radio" name="oc-zoom-demo" value="2">200%</label>
    <label class="oc-image-zoom__level"><input type="radio" name="oc-zoom-demo" value="3">300%</label>
  </div>
  <div class="oc-image-zoom__viewport" tabindex="0" role="region" aria-label="Harbour map, scroll to pan">
    <div class="oc-image-zoom__canvas">
      <div class="oc-media-art oc-media-art--2">
        <svg viewBox="0 0 160 90" role="img" aria-label="Harbour map" class="inline-size-full block text-foreground block-size-full">
          <path d="M0 15H160M0 30H160M0 45H160M0 60H160M0 75H160M20 0V90M40 0V90M60 0V90M80 0V90M100 0V90M120 0V90M140 0V90" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width=".3" />
          <path d="M10 70C40 50 60 80 90 55S140 30 150 20" fill="none" stroke="currentColor" stroke-width="1.2" />
          <circle cx="90" cy="55" r="3" fill="currentColor" />
          <text x="94" y="67" font-size="5" fill="currentColor">Harbour</text>
          <text x="12" y="76" font-size="2" fill="currentColor">Small print: zoom in to read this line.</text>
        </svg>
      </div>
    </div>
  </div>
</div>
```

React:

```tsx
import { ImageZoom } from "@birdycom/omniaui-react";

const map = (
  <div className="oc-media-art oc-media-art--2">
    <svg viewBox="0 0 160 90" role="img" aria-label="Harbour map" className="inline-size-full block text-foreground block-size-full">
      <path d="M0 15H160M0 30H160M0 45H160M0 60H160M0 75H160M20 0V90M40 0V90M60 0V90M80 0V90M100 0V90M120 0V90M140 0V90" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".3" />
      <path d="M10 70C40 50 60 80 90 55S140 30 150 20" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="90" cy="55" r="3" fill="currentColor" />
      <text x="94" y="67" fontSize="5" fill="currentColor">Harbour</text>
      <text x="12" y="76" fontSize="2" fill="currentColor">Small print: zoom in to read this line.</text>
    </svg>
  </div>
);

export function Example() {
  // levels defaults to [1, 1.5, 2, 3]; media replaces the <img>
  return <ImageZoom alt="Harbour map" media={map} className="max-inline-size-xl" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcImageZoom } from "@birdycom/omniaui-vue";

const zoom = ref(1);
</script>

<template>
  <!-- levels defaults to [1, 1.5, 2, 3]; the default slot replaces the <img> -->
  <OcImageZoom v-model:zoom="zoom" alt="Harbour map" class="max-inline-size-xl">
    <div class="oc-media-art oc-media-art--2">
      <svg viewBox="0 0 160 90" role="img" aria-label="Harbour map" class="inline-size-full block text-foreground block-size-full">
        <path d="M0 15H160M0 30H160M0 45H160M0 60H160M0 75H160M20 0V90M40 0V90M60 0V90M80 0V90M100 0V90M120 0V90M140 0V90" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width=".3" />
        <path d="M10 70C40 50 60 80 90 55S140 30 150 20" fill="none" stroke="currentColor" stroke-width="1.2" />
        <circle cx="90" cy="55" r="3" fill="currentColor" />
        <text x="94" y="67" font-size="5" fill="currentColor">Harbour</text>
        <text x="12" y="76" font-size="2" fill="currentColor">Small print: zoom in to read this line.</text>
      </svg>
    </div>
  </OcImageZoom>
</template>
```

Blade:

```blade
{{-- levels defaults to [1, 1.5, 2, 3]; the slot replaces the <img> --}}
<x-oc::image-zoom alt="Harbour map" name="oc-zoom-demo" class="max-inline-size-xl">
    <div class="oc-media-art oc-media-art--2">
        <svg viewBox="0 0 160 90" role="img" aria-label="Harbour map" class="inline-size-full block text-foreground block-size-full">
            <path d="M0 15H160M0 30H160M0 45H160M0 60H160M0 75H160M20 0V90M40 0V90M60 0V90M80 0V90M100 0V90M120 0V90M140 0V90" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width=".3" />
            <path d="M10 70C40 50 60 80 90 55S140 30 150 20" fill="none" stroke="currentColor" stroke-width="1.2" />
            <circle cx="90" cy="55" r="3" fill="currentColor" />
            <text x="94" y="67" font-size="5" fill="currentColor">Harbour</text>
            <text x="12" y="76" font-size="2" fill="currentColor">Small print: zoom in to read this line.</text>
        </svg>
    </div>
</x-oc::image-zoom>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ImageZoomZoomLevels extends Component
{
    public function render()
    {
        return view('livewire.image-zoom-zoom-levels');
    }
}

{{-- resources/views/livewire/image-zoom-zoom-levels.blade.php --}}
<div>
    {{-- levels defaults to [1, 1.5, 2, 3]; the slot replaces the <img> --}}
    <x-oc::image-zoom alt="Harbour map" name="oc-zoom-demo" class="max-inline-size-xl">
        <div class="oc-media-art oc-media-art--2">
            <svg viewBox="0 0 160 90" role="img" aria-label="Harbour map" class="inline-size-full block text-foreground block-size-full">
                <path d="M0 15H160M0 30H160M0 45H160M0 60H160M0 75H160M20 0V90M40 0V90M60 0V90M80 0V90M100 0V90M120 0V90M140 0V90" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width=".3" />
                <path d="M10 70C40 50 60 80 90 55S140 30 150 20" fill="none" stroke="currentColor" stroke-width="1.2" />
                <circle cx="90" cy="55" r="3" fill="currentColor" />
                <text x="94" y="67" font-size="5" fill="currentColor">Harbour</text>
                <text x="12" y="76" font-size="2" fill="currentColor">Small print: zoom in to read this line.</text>
            </svg>
        </div>
    </x-oc::image-zoom>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-image-zoom max-inline-size-xl">
      <div class="oc-image-zoom__toolbar" role="radiogroup" aria-label="Zoom level">
        <span class="oc-image-zoom__label">Zoom</span>
        <label class="oc-image-zoom__level"><input type="radio" name="oc-zoom-demo" value="1" checked>100%</label>
        <label class="oc-image-zoom__level"><input type="radio" name="oc-zoom-demo" value="1.5">150%</label>
        <label class="oc-image-zoom__level"><input type="radio" name="oc-zoom-demo" value="2">200%</label>
        <label class="oc-image-zoom__level"><input type="radio" name="oc-zoom-demo" value="3">300%</label>
      </div>
      <div class="oc-image-zoom__viewport" tabindex="0" role="region" aria-label="Harbour map, scroll to pan">
        <div class="oc-image-zoom__canvas">
          <div class="oc-media-art oc-media-art--2">
            <svg viewBox="0 0 160 90" role="img" aria-label="Harbour map" class="inline-size-full block text-foreground block-size-full">
              <path d="M0 15H160M0 30H160M0 45H160M0 60H160M0 75H160M20 0V90M40 0V90M60 0V90M80 0V90M100 0V90M120 0V90M140 0V90" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width=".3" />
              <path d="M10 70C40 50 60 80 90 55S140 30 150 20" fill="none" stroke="currentColor" stroke-width="1.2" />
              <circle cx="90" cy="55" r="3" fill="currentColor" />
              <text x="94" y="67" font-size="5" fill="currentColor">Harbour</text>
              <text x="12" y="76" font-size="2" fill="currentColor">Small print: zoom in to read this line.</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
    """
}
```

### Fixed level, square window

Without a toolbar: `.oc-image-zoom--200` (or `--150`, `--250`, `--300`, `--400`) sets the level, `--square` the window ratio. Useful for a "detail" crop next to the full image. Scroll inside the square (or Tab to it and use the arrow keys) to move over the photo.

#### Fixed level

HTML:

```html
<div class="oc-image-zoom oc-image-zoom--200 oc-image-zoom--square max-inline-size-16">
  <div class="oc-image-zoom__viewport" tabindex="0" role="region" aria-label="Photo detail, scroll to pan">
    <div class="oc-image-zoom__canvas"><img src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs on a temple wall, detail" class="inline-size-full block block-size-full object-cover" loading="lazy"></div>
  </div>
</div>
```

React:

```tsx
import { ImageZoom } from "@birdycom/omniaui-react";

export function Example() {
  // levels={[]}: no toolbar, the picture stays at the starting level
  return (
    <ImageZoom
      src="/img/blocks/auth-split-photo.webp"
      alt="Hieroglyphs on a temple wall, detail"
      levels={[]}
      defaultZoom={2}
      ratio="square"
      className="max-inline-size-16"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcImageZoom } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- :levels="[]": no toolbar, the picture stays at the starting level -->
  <OcImageZoom
    src="/img/blocks/auth-split-photo.webp"
    alt="Hieroglyphs on a temple wall, detail"
    :levels="[]"
    :zoom="2"
    ratio="square"
    class="max-inline-size-16"
  />
</template>
```

Blade:

```blade
{{-- :levels="[]": no toolbar, the picture stays at the starting level --}}
<x-oc::image-zoom src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs on a temple wall, detail" :levels="[]" :zoom="2" ratio="square" class="max-inline-size-16" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ImageZoomFixedLevel extends Component
{
    public function render()
    {
        return view('livewire.image-zoom-fixed-level');
    }
}

{{-- resources/views/livewire/image-zoom-fixed-level.blade.php --}}
<div>
    {{-- :levels="[]": no toolbar, the picture stays at the starting level --}}
    <x-oc::image-zoom src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs on a temple wall, detail" :levels="[]" :zoom="2" ratio="square" class="max-inline-size-16" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-image-zoom oc-image-zoom--200 oc-image-zoom--square max-inline-size-16">
      <div class="oc-image-zoom__viewport" tabindex="0" role="region" aria-label="Photo detail, scroll to pan">
        <div class="oc-image-zoom__canvas"><img src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs on a temple wall, detail" class="inline-size-full block block-size-full object-cover" loading="lazy"></div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-image-zoom.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-image-zoom` | Root; holds `--oc-zoom` and `--oc-image-zoom-ratio` |
| `.oc-image-zoom--150 / --200 / --250 / --300 / --400` | Fixed zoom level |
| `.oc-image-zoom--square / --photo` | 1 / 1 or 4 / 3 window |
| `.oc-image-zoom__toolbar / __label` | Row of level chips |
| `label.oc-image-zoom__level > input[type=radio]` | Level chip; `value` = 1, 1.5, 2, 3 or 4 |
| `.oc-image-zoom__viewport` | Scrolling window (pan) |
| `.oc-image-zoom__canvas` | Grows with the zoom; holds the image |

### How it works

- **Viewport**keeps a ratio (`--oc-image-zoom-ratio`, default 16 / 9) and has`overflow: auto`.
- **Canvas**has the same ratio and`inline-size: calc(100% * var(--oc-zoom))`. At 2× it is twice as wide and twice as high, so the viewport scrolls in both directions.
- **Levels**:`.oc-image-zoom:has(input[value="2"]:checked)`sets`--oc-zoom: 2`. Supported radio values: 1, 1.5, 2, 3, 4.
- Using real size instead of`transform: scale()`means the scroll area is always correct and the image stays sharp (the browser picks the pixels at the new size).

### Accessibility and keyboard

- The toolbar is a`role="radiogroup"`of real radio buttons:Tabinto it,←/→change the level.
- The viewport has`tabindex="0"`,`role="region"`and a label, so the arrow keys pan it.
- Keep`alt`text on the image. The size change only animates under`prefers-reduced-motion: no-preference`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ImageZoom } from "@birdycom/omniaui-react";
<ImageZoom />
<!-- Vue -->
import { OcImageZoom } from "@birdycom/omniaui-vue";
<OcImageZoom />
<!-- Laravel Blade -->
<x-oc::image-zoom />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/image-zoom.json` (also in the npm package).

### React

#### `<ImageZoom>`

`.oc-image-zoom`: zoom by making the canvas wider than the viewport; pan by scrolling.

| Prop | Type | Description |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` |  |
| `levels` | `number[]` | Zoom levels for the toolbar. Empty array = no toolbar. Default [1, 1.5, 2, 3]. |
| `defaultZoom` | `number` | Starting level. Default 1. |
| `ratio` | `"square" \| "photo" \| string` | Window ratio: "square", "photo" or a CSS ratio such as "21 / 9". Default 16 / 9. |
| `media` | `ReactNode` | Replaces the <img> inside the canvas (svg, video, placeholder art). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcImageZoom>`

Zoom / pan viewport (same markup as snippets/image-zoom.html). v-model:zoom = current level (default 1). levels: toolbar values (default [1, 1.5, 2, 3]; [] = no toolbar). ratio: square | photo | CSS ratio. Default slot replaces the <img>. Classes: .oc-image-zoom(--square/--photo), __toolbar, __label, __level, __viewport, __canvas

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — |  |
| `alt` | `string` | `''` |  |
| `levels` | `number[]` | `() => [1, 1.5, 2, 3]` |  |
| `ratio` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:zoom` | `number` | `1` |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::image-zoom>`

| Prop | Default |
| --- | --- |
| `src` | `null` |
| `alt` | `''` |
| `levels` | `[1, 1.5, 2, 3]` |
| `zoom` | `1` |
| `ratio` | `null` |
| `name` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`overscroll-behavior`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior) | ✓ 144 | ✓ 18 | ✓ 150 | ◐ 16 | ✓ 128 | ✓ 144 | ✓ 150 | ◐ 16 | ✓ 31.0 | ✓ 95 |
| [`scrollbar-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width) | ✓ 121 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 107 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 25.0 | ✓ 81 |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |

Notes:

- overscroll-behavior, Safari: partial implementation; The property has no effect on scroll containers that have no scrollable overflow.
- overscroll-behavior, Safari iOS: partial implementation; The property has no effect on scroll containers that have no scrollable overflow.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/:has), [MDN: overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-image-zoom.css` | Styles |
| `packages/ui/snippets/image-zoom.html` | Markup |
| `packages/react/src/components/ImageZoom.tsx` · `packages/vue/src/components/OcImageZoom.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/image-zoom.blade.php` | `<x-oc::image-zoom>` |
