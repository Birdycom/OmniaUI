# Product mark

Source: https://omniaui.eu/ui/components/product-mark (version 0.19.10)

An app-icon tile for a product logo, glyph or SVG, filled with the accent gradient. Browsers that support `corner-shape: squircle` draw a real squircle; others show a rounded square. [All components](../components.md).

## Examples

Pick an accent with an `.oc-accent--*` preset. Snippet: `packages/ui/snippets/product-mark.html`.

Four sizes of the same tile. The glyph scales with it, and the corners stay a squircle in browsers that support `corner-shape`.

#### Sizes: sm, default, lg, xl

HTML:

```html
<span class="oc-product-mark oc-product-mark--sm oc-accent--green" aria-hidden="true">&#9670;</span>
<span class="oc-product-mark oc-accent--violet" aria-hidden="true">&#9673;</span>
<span class="oc-product-mark oc-product-mark--lg oc-accent--orange" aria-hidden="true">&#9650;</span>
<span class="oc-product-mark oc-product-mark--xl oc-accent--cyan" aria-hidden="true">&#9733;</span>
```

React:

```tsx
import { ProductMark } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <ProductMark size="sm" accent="green">&#9670;</ProductMark>
      <ProductMark accent="violet">&#9673;</ProductMark>
      <ProductMark size="lg" accent="orange">&#9650;</ProductMark>
      <ProductMark size="xl" accent="cyan">&#9733;</ProductMark>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProductMark } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcProductMark size="sm" accent="green">&#9670;</OcProductMark>
  <OcProductMark accent="violet">&#9673;</OcProductMark>
  <OcProductMark size="lg" accent="orange">&#9650;</OcProductMark>
  <OcProductMark size="xl" accent="cyan">&#9733;</OcProductMark>
</template>
```

Blade:

```blade
<x-oc::product-mark size="sm" accent="green">&#9670;</x-oc::product-mark>
<x-oc::product-mark accent="violet">&#9673;</x-oc::product-mark>
<x-oc::product-mark size="lg" accent="orange">&#9650;</x-oc::product-mark>
<x-oc::product-mark size="xl" accent="cyan">&#9733;</x-oc::product-mark>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductMarkSizesSmDefaultLgXl extends Component
{
    public function render()
    {
        return view('livewire.product-mark-sizes-sm-default-lg-xl');
    }
}

{{-- resources/views/livewire/product-mark-sizes-sm-default-lg-xl.blade.php --}}
<div class="flex flex-wrap align-items-center gap-2">
    <x-oc::product-mark size="sm" accent="green">&#9670;</x-oc::product-mark>
    <x-oc::product-mark accent="violet">&#9673;</x-oc::product-mark>
    <x-oc::product-mark size="lg" accent="orange">&#9650;</x-oc::product-mark>
    <x-oc::product-mark size="xl" accent="cyan">&#9733;</x-oc::product-mark>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-product-mark oc-product-mark--sm oc-accent--green" aria-hidden="true">&#9670;</span>
    <span class="oc-product-mark oc-accent--violet" aria-hidden="true">&#9673;</span>
    <span class="oc-product-mark oc-product-mark--lg oc-accent--orange" aria-hidden="true">&#9650;</span>
    <span class="oc-product-mark oc-product-mark--xl oc-accent--cyan" aria-hidden="true">&#9733;</span>
    """
}
```

Two quieter or louder styles, and a mark with your own SVG inside.

#### Soft, glow and inline SVG

HTML:

```html
<span class="oc-product-mark oc-product-mark--lg oc-product-mark--soft oc-accent--blue" aria-hidden="true">&#9993;</span>
<span class="oc-product-mark oc-product-mark--lg oc-product-mark--soft oc-accent--red" aria-hidden="true">&#9829;</span>
<span class="oc-product-mark oc-product-mark--lg oc-product-mark--glow oc-accent--yellow" aria-hidden="true">&#9728;</span>
<span class="oc-product-mark oc-product-mark--lg oc-accent--violet" aria-hidden="true"><svg data-icon="mdi:console-line" viewBox="0 0 24 24" fill="currentColor"><path d="M13 19v-3h8v3zm-4.5-6L2.47 7h4.24l4.96 4.95c.58.59.58 1.55 0 2.12L6.74 19H2.5z"/></svg></span>
```

React:

```tsx
import { ProductMark, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <ProductMark size="lg" soft accent="blue">&#9993;</ProductMark>
      <ProductMark size="lg" soft accent="red">&#9829;</ProductMark>
      <ProductMark size="lg" glow accent="yellow">&#9728;</ProductMark>
      <ProductMark size="lg" accent="violet"><Webicon name="mdi:console-line" /></ProductMark>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProductMark, OcWebicon } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcProductMark size="lg" soft accent="blue">&#9993;</OcProductMark>
  <OcProductMark size="lg" soft accent="red">&#9829;</OcProductMark>
  <OcProductMark size="lg" glow accent="yellow">&#9728;</OcProductMark>
  <OcProductMark size="lg" accent="violet"><OcWebicon name="mdi:console-line" /></OcProductMark>
</template>
```

Blade:

```blade
<x-oc::product-mark size="lg" soft accent="blue">&#9993;</x-oc::product-mark>
<x-oc::product-mark size="lg" soft accent="red">&#9829;</x-oc::product-mark>
<x-oc::product-mark size="lg" glow accent="yellow">&#9728;</x-oc::product-mark>
<x-oc::product-mark size="lg" accent="violet"><x-oc::webicon name="mdi:console-line" /></x-oc::product-mark>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductMarkSoftGlowAndInlineSvg extends Component
{
    public function render()
    {
        return view('livewire.product-mark-soft-glow-and-inline-svg');
    }
}

{{-- resources/views/livewire/product-mark-soft-glow-and-inline-svg.blade.php --}}
<div class="flex flex-wrap align-items-center gap-2">
    <x-oc::product-mark size="lg" soft accent="blue">&#9993;</x-oc::product-mark>
    <x-oc::product-mark size="lg" soft accent="red">&#9829;</x-oc::product-mark>
    <x-oc::product-mark size="lg" glow accent="yellow">&#9728;</x-oc::product-mark>
    <x-oc::product-mark size="lg" accent="violet"><x-oc::webicon name="mdi:console-line" /></x-oc::product-mark>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-product-mark oc-product-mark--lg oc-product-mark--soft oc-accent--blue" aria-hidden="true">&#9993;</span>
    <span class="oc-product-mark oc-product-mark--lg oc-product-mark--soft oc-accent--red" aria-hidden="true">&#9829;</span>
    <span class="oc-product-mark oc-product-mark--lg oc-product-mark--glow oc-accent--yellow" aria-hidden="true">&#9728;</span>
    <span class="oc-product-mark oc-product-mark--lg oc-accent--violet" aria-hidden="true"><svg data-icon="mdi:console-line" viewBox="0 0 24 24" fill="currentColor"><path d="M13 19v-3h8v3zm-4.5-6L2.47 7h4.24l4.96 4.95c.58.59.58 1.55 0 2.12L6.74 19H2.5z"/></svg></span>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-product-mark.css`. Decorative marks get `aria-hidden="true"`; a logo image gets a real `alt` when it is the only label.

| Class / attribute | Description |
| --- | --- |
| `.oc-product-mark` | The tile (3rem). Squircle with `corner-shape`, rounded square fallback |
| `--sm / --lg / --xl` | 2.25rem / 4rem / fluid 6–10rem with a glow |
| `--soft` | Tinted background with an accent glyph |
| `--glow / --cover` | Extra glow / full-bleed `img` |
| `--oc-mark-size` | Custom size |
| `.oc-accent--*` | Accent gradient (green, violet, orange, cyan, red, yellow, blue) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ProductMark } from "@birdycom/omniaui-react";
<ProductMark />
<!-- Vue -->
import { OcProductMark } from "@birdycom/omniaui-vue";
<OcProductMark />
<!-- Laravel Blade -->
<x-oc::product-mark />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/product-mark.json` (also in the npm package).

### React

#### `<ProductMark>`

`<span class="oc-product-mark">`: squircle app-icon tile. Decorative by default (aria-hidden).

| Prop | Type | Description |
| --- | --- | --- |
| `size` | `ProductMarkSize` |  |
| `accent` | `ProductMarkAccent` | Accent preset (adds .oc-accent--{accent}). |
| `soft` | `boolean` | Tinted background with an accent glyph. |
| `glow` | `boolean` |  |
| `cover` | `boolean` | Full-bleed image inside. |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcProductMark>`

Squircle app-icon tile in the accent gradient. Slot: glyph, <img alt=""> or SVG. Decorative (aria-hidden). Classes: .oc-product-mark (--sm, --lg, --xl, --soft, --glow, --cover) + .oc-accent--*

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'default' \| 'lg' \| 'xl'` | `'default'` |  |
| `accent` | `'blue' \| 'cyan' \| 'green' \| 'orange' \| 'red' \| 'violet' \| 'yellow'` | — |  |
| `soft` | `boolean` | — |  |
| `glow` | `boolean` | — |  |
| `cover` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::product-mark>`

| Prop | Default |
| --- | --- |
| `size` | `'default'` |
| `accent` | `null` |
| `soft` | `false` |
| `glow` | `false` |
| `cover` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`corner-shape`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape) | ✓ 139 | ✓ 139 | ◷ Preview | ◷ Preview | ✓ 123 | ✓ 139 | ✕ | ✕ | ✓ 30.0 | ✓ 91 |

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
| `packages/ui/src/parts/site-product-mark.css` | Styles |
| `packages/ui/snippets/product-mark.html` | Copy-paste markup |
| `packages/react/src/components/ProductMark.tsx` / `packages/vue/src/components/OcProductMark.vue` | Wrappers |
| `resources/views/components/product-mark.blade.php` | Laravel: `<x-oc::product-mark>` |
