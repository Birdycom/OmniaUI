# Skeleton

Source: https://omniaui.eu/ui/components/skeleton (version 0.19.11)

Grey placeholder shapes with a soft shimmer, shown while the real content loads, so the page does not jump. Mark the loading area with `aria-busy="true"`. The shimmer stops for people who prefer reduced motion. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/skeleton.html`.

#### Skeleton

HTML:

```html
<div aria-busy="true" aria-label="Loading" class="gap-0.8 flex inline-size-cap-28 align-items-flex-start">
  <div class="oc-skeleton oc-skeleton--circle"></div>
  <div class="flex-1">
    <div class="oc-skeleton oc-skeleton--title"></div>
    <div class="oc-skeleton oc-skeleton--text"></div>
    <div class="oc-skeleton oc-skeleton--text oc-skeleton--w-80"></div>
  </div>
</div>
```

React:

```tsx
import { Skeleton } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div aria-busy="true" aria-label="Loading" className="gap-0.8 flex inline-size-cap-28 align-items-flex-start">
      <Skeleton variant="circle" />
      <div className="flex-1">
        <Skeleton variant="title" />
        <Skeleton variant="text" />
        <Skeleton variant="text" className="w-perc-4/5" />
      </div>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSkeleton } from "@birdycom/omniaui-vue";
</script>

<template>
  <div aria-busy="true" aria-label="Loading" class="gap-0.8 flex inline-size-cap-28 align-items-flex-start">
    <OcSkeleton variant="circle" />
    <div class="flex-1">
      <OcSkeleton variant="title" />
      <OcSkeleton />
      <OcSkeleton class="w-perc-4/5" />
    </div>
  </div>
</template>
```

Blade:

```blade
<div aria-busy="true" aria-label="Loading" class="gap-0.8 flex inline-size-cap-28 align-items-flex-start">
    <x-oc::skeleton shape="circle" />
    <div class="flex-1">
        <x-oc::skeleton shape="title" />
        <x-oc::skeleton />
        <x-oc::skeleton class="w-perc-4/5" />
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Skeleton extends Component
{
    public function render()
    {
        return view('livewire.skeleton');
    }
}

{{-- resources/views/livewire/skeleton.blade.php --}}
<div>
    <div aria-busy="true" aria-label="Loading" class="gap-0.8 flex inline-size-cap-28 align-items-flex-start">
        <x-oc::skeleton shape="circle" />
        <div class="flex-1">
            <x-oc::skeleton shape="title" />
            <x-oc::skeleton />
            <x-oc::skeleton class="w-perc-4/5" />
        </div>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div aria-busy="true" aria-label="Loading" class="gap-0.8 flex inline-size-cap-28 align-items-flex-start">
      <div class="oc-skeleton oc-skeleton--circle"></div>
      <div class="flex-1">
        <div class="oc-skeleton oc-skeleton--title"></div>
        <div class="oc-skeleton oc-skeleton--text"></div>
        <div class="oc-skeleton oc-skeleton--text oc-skeleton--w-80"></div>
      </div>
    </div>
    """
}
```

### A card while it loads

`--rect` for an image area, combined with title and text lines.

#### Skeleton - card

HTML:

```html
<div class="oc-card oc-card--p-1 inline-size-cap-18" aria-busy="true" aria-label="Loading">
  <div class="oc-skeleton oc-skeleton--rect"></div>
  <div class="oc-skeleton oc-skeleton--title mt-0.7"></div>
  <div class="oc-skeleton oc-skeleton--text"></div>
  <div class="oc-skeleton oc-skeleton--text w-perc-3/5"></div>
</div>
```

React:

```tsx
import { Card, CardContent, Skeleton } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Card aria-busy="true" aria-label="Loading" className="inline-size-cap-18">
      <CardContent>
        <Skeleton variant="rect" />
        <Skeleton variant="title" className="mt-0.7" />
        <Skeleton variant="text" />
        <Skeleton variant="text" className="w-perc-3/5" />
      </CardContent>
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard, OcSkeleton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcCard aria-busy="true" aria-label="Loading" class="inline-size-cap-18">
    <OcSkeleton variant="rect" />
    <OcSkeleton variant="title" class="mt-0.7" />
    <OcSkeleton />
    <OcSkeleton class="w-perc-3/5" />
  </OcCard>
</template>
```

Blade:

```blade
<x-oc::card aria-busy="true" aria-label="Loading" class="inline-size-cap-18">
    <x-oc::skeleton shape="rect" />
    <x-oc::skeleton shape="title" class="mt-0.7" />
    <x-oc::skeleton />
    <x-oc::skeleton class="w-perc-3/5" />
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SkeletonCard extends Component
{
    public function render()
    {
        return view('livewire.skeleton-card');
    }
}

{{-- resources/views/livewire/skeleton-card.blade.php --}}
<div>
    <x-oc::card aria-busy="true" aria-label="Loading" class="inline-size-cap-18">
        <x-oc::skeleton shape="rect" />
        <x-oc::skeleton shape="title" class="mt-0.7" />
        <x-oc::skeleton />
        <x-oc::skeleton class="w-perc-3/5" />
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card oc-card--p-1 inline-size-cap-18" aria-busy="true" aria-label="Loading">
      <div class="oc-skeleton oc-skeleton--rect"></div>
      <div class="oc-skeleton oc-skeleton--title mt-0.7"></div>
      <div class="oc-skeleton oc-skeleton--text"></div>
      <div class="oc-skeleton oc-skeleton--text w-perc-3/5"></div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-skeleton` | A placeholder with a shimmer. Modifiers: `--circle` (avatar), `--title`, `--text` (one line), `--rect` (image or block). |
| `aria-busy="true"` | On the loading container; remove it when the content is there. |
| `prefers-reduced-motion` | The shimmer is switched off for people who prefer less motion. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<Skeleton variant="circle" />
<!-- Vue -->
<OcSkeleton variant="title" />
<!-- Laravel Blade -->
<x-oc::skeleton shape="text" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/skeleton.json` (also in the npm package).

### React

#### `<Skeleton>`

`<div class="oc-skeleton oc-skeleton--{variant}">`

| Prop | Type | Description |
| --- | --- | --- |
| `variant` | `"circle" \| "title" \| "text" \| "rect"` |  |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcSkeleton>`

Loading skeleton. Classes: .oc-skeleton--circle/rect/text/title

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'title' \| 'circle' \| 'rect'` | `'text'` |  |

### Blade

#### `<x-oc::skeleton>`

| Prop | Default |
| --- | --- |
| `shape` | `'text'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@keyframes`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes) | ✓ 43 (earlier ◐ -webkit- 1) | ✓ 12 | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`animation`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation) | ✓ 43 (earlier ◐ -webkit- 3) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.2) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`@media prefers-reduced-motion`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) | ✓ 74 | ✓ 79 | ✓ 63 | ✓ 10.1 | ✓ 62 | ✓ 74 | ✓ 64 | ✓ 10.3 | ✓ 11.0 | ✓ 53 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: aria-busy](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/skeleton.html` | Copy-paste markup |
| `packages/react/src/components/Skeleton.tsx` / `packages/vue/src/components/OcSkeleton.vue` | Wrappers |
| `resources/views/components/skeleton.blade.php` | Laravel: `<x-oc::skeleton>` |

### Related pages

[Busy overlay](./busy-overlay.md) · [Top progress](./top-progress.md) · [Card](./card.md)
