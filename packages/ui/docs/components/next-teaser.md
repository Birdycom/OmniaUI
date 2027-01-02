# Next teaser

Source: https://omniaui.eu/ui/components/next-teaser (version 0.19.10)

A large link card at the end of a product or project page that points to the next one. A small label, the name with its product mark and a tagline with a moving arrow. [All components](../components.md).

## Examples

Snippet: `packages/ui/snippets/next-teaser.html`. The mark is the [product mark](./product-mark.md) component.

A large link card to the next page, with a label, a name and one line of text. Hover it: the arrow moves.

#### Next product

HTML:

```html
<a class="oc-next-teaser oc-accent--violet w-full" href="#next">
  <span class="oc-next-teaser__label">Next product</span>
  <span class="oc-next-teaser__name"><span class="oc-product-mark oc-product-mark--sm oc-accent--violet" aria-hidden="true">◉</span>Product 1</span>
  <span class="oc-next-teaser__tagline">The design system behind our apps</span>
</a>
```

React:

```tsx
import { NextTeaser, ProductMark } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <NextTeaser
      className="oc-accent--violet"
      href="/products/product-1"
      label="Next product"
      mark={<ProductMark size="sm" accent="violet">◉</ProductMark>}
      name="Product 1"
      tagline="The design system behind our apps"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcNextTeaser, OcProductMark } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcNextTeaser class="oc-accent--violet" href="/products/product-1" label="Next product" name="Product 1" tagline="The design system behind our apps">
    <template #mark><OcProductMark size="sm" accent="violet">◉</OcProductMark></template>
  </OcNextTeaser>
</template>
```

Blade:

```blade
<x-oc::next-teaser class="oc-accent--violet" href="/products/product-1" name="Product 1" tagline="The design system behind our apps">
    <x-slot:mark><x-oc::product-mark size="sm" accent="violet">&#9673;</x-oc::product-mark></x-slot:mark>
</x-oc::next-teaser>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class NextProduct extends Component
{
    public function render()
    {
        return view('livewire.next-product');
    }
}

{{-- resources/views/livewire/next-product.blade.php --}}
<div>
    <x-oc::next-teaser class="oc-accent--violet" href="/products/product-1" name="Product 1" tagline="The design system behind our apps">
        <x-slot:mark><x-oc::product-mark size="sm" accent="violet">&#9673;</x-oc::product-mark></x-slot:mark>
    </x-oc::next-teaser>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-next-teaser oc-accent--violet w-full" href="#next">
      <span class="oc-next-teaser__label">Next product</span>
      <span class="oc-next-teaser__name"><span class="oc-product-mark oc-product-mark--sm oc-accent--violet" aria-hidden="true">◉</span>Product 1</span>
      <span class="oc-next-teaser__tagline">The design system behind our apps</span>
    </a>
    """
}
```

A pair at the end of a case study: the previous project on the left, the next one on the right.

#### Previous and next pair

HTML:

```html
<nav class="oc-split w-full" aria-label="More projects">
  <a class="oc-next-teaser oc-next-teaser--prev oc-accent--green" href="#prev">
    <span class="oc-next-teaser__label">Previous project</span>
    <span class="oc-next-teaser__name">Customer 1</span>
    <span class="oc-next-teaser__tagline">Website and web shop</span>
  </a>
  <a class="oc-next-teaser oc-accent--orange" href="#next2">
    <span class="oc-next-teaser__label">Next project</span>
    <span class="oc-next-teaser__name">Customer 2</span>
    <span class="oc-next-teaser__tagline">Desktop planning tool</span>
  </a>
</nav>
```

React:

```tsx
import { NextTeaser } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <nav className="oc-split w-full" aria-label="More projects">
      <NextTeaser prev className="oc-accent--green" href="/work/customer-1" label="Previous project" name="Customer 1" tagline="Website and web shop" />
      <NextTeaser className="oc-accent--orange" href="/work/customer-2" label="Next project" name="Customer 2" tagline="Desktop planning tool" />
    </nav>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcNextTeaser } from '@birdycom/omniaui-vue'
</script>

<template>
  <nav class="oc-split w-full" aria-label="More projects">
    <OcNextTeaser prev class="oc-accent--green" href="/work/customer-1" label="Previous project" name="Customer 1" tagline="Website and web shop" />
    <OcNextTeaser class="oc-accent--orange" href="/work/customer-2" label="Next project" name="Customer 2" tagline="Desktop planning tool" />
  </nav>
</template>
```

Blade:

```blade
<nav class="oc-split w-full" aria-label="More projects">
    <x-oc::next-teaser prev class="oc-accent--green" href="/work/customer-1" label="Previous project" name="Customer 1" tagline="Website and web shop" />
    <x-oc::next-teaser class="oc-accent--orange" href="/work/customer-2" label="Next project" name="Customer 2" tagline="Desktop planning tool" />
</nav>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectPager extends Component
{
    public function render()
    {
        return view('livewire.project-pager');
    }
}

{{-- resources/views/livewire/project-pager.blade.php --}}
<nav class="oc-split w-full" aria-label="More projects">
    <x-oc::next-teaser prev class="oc-accent--green" href="/work/customer-1" label="Previous project" name="Customer 1" tagline="Website and web shop" />
    <x-oc::next-teaser class="oc-accent--orange" href="/work/customer-2" label="Next project" name="Customer 2" tagline="Desktop planning tool" />
</nav>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-split w-full" aria-label="More projects">
      <a class="oc-next-teaser oc-next-teaser--prev oc-accent--green" href="#prev">
        <span class="oc-next-teaser__label">Previous project</span>
        <span class="oc-next-teaser__name">Customer 1</span>
        <span class="oc-next-teaser__tagline">Website and web shop</span>
      </a>
      <a class="oc-next-teaser oc-accent--orange" href="#next2">
        <span class="oc-next-teaser__label">Next project</span>
        <span class="oc-next-teaser__name">Customer 2</span>
        <span class="oc-next-teaser__tagline">Desktop planning tool</span>
      </a>
    </nav>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-next-teaser.css`. Slots: label, mark, name, tagline.

| Class / attribute | Description |
| --- | --- |
| `.oc-next-teaser` | The card (an `a`) with hover lift |
| `--prev` | "Previous" link: the arrow points left and comes before the tagline |
| `.oc-next-teaser__label` | Small uppercase label |
| `.oc-next-teaser__name` | Name; may start with an `.oc-product-mark` |
| `.oc-next-teaser__tagline` | Short line with the moving arrow |
| `.oc-accent--*` | Accent for glow, arrow and hover border |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { NextTeaser } from "@birdycom/omniaui-react";
<NextTeaser />
<!-- Vue -->
import { OcNextTeaser } from "@birdycom/omniaui-vue";
<OcNextTeaser />
<!-- Laravel Blade -->
<x-oc::next-teaser />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/next-teaser.json` (also in the npm package).

### React

#### `<NextTeaser>`

`<a class="oc-next-teaser">`: "Next product" teaser card.

| Prop | Type | Description |
| --- | --- | --- |
| `label` | `ReactNode` | Small uppercase label (default "Next product"). |
| `name` _required_ | `ReactNode` |  |
| `tagline` | `ReactNode` |  |
| `mark` | `ReactNode` | Element before the name, usually a <ProductMark size="sm" />. |
| `prev` | `boolean` | "Previous" link: arrow left. |

Also accepts the attributes of `AnchorHTMLAttributes<HTMLAnchorElement>`.

### Vue

#### `<OcNextTeaser>`

"Next product" teaser card. Slots: mark (e.g. an OcProductMark size="sm"), name, tagline. Classes: .oc-next-teaser (--prev), __label, __name, __tagline

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` _required_ | `string` | — |  |
| `label` | `string` | `'Next product'` |  |
| `name` | `string` | — |  |
| `tagline` | `string` | — |  |
| `prev` | `boolean` | — |  |

| Slot |
| --- |
| `mark` |
| `name` |
| `tagline` |

### Blade

#### `<x-oc::next-teaser>`

| Prop | Default |
| --- | --- |
| `href` | `null` |
| `label` | `'Next product'` |
| `name` | `null` |
| `tagline` | `null` |
| `prev` | `false` |
| `mark` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- display: grid, Samsung Internet: Samsung Browser added this earlier than the corresponding Chrome version would indicate.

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
| `packages/ui/src/parts/site-next-teaser.css` | Styles |
| `packages/ui/snippets/next-teaser.html` | Copy-paste markup |
| `packages/react/src/components/NextTeaser.tsx` / `packages/vue/src/components/OcNextTeaser.vue` | Wrappers |
| `resources/views/components/next-teaser.blade.php` | Laravel: `<x-oc::next-teaser>` |
