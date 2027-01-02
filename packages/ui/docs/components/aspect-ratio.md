# Aspect ratio

Source: https://omniaui.eu/ui/components/aspect-ratio (version 0.19.11)

A box that keeps a fixed ratio for images, video and embeds, with presets and a custom property. For a one-off use the `aspect-*` utilities; this component adds the clipping, background and fill behaviour. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/aspect-ratio.html`.

### As a React component

A 16 / 9 box at a width of 24rem: the height follows from the width. Drag the preview to the phone width and the box keeps its shape.

#### Aspect ratio

HTML:

```html
<div class="inline-size-cap-24">
  <div class="oc-aspect oc-aspect--center text-white-50 oc-aspect--teal"><span class="font-semibold">16 / 9</span></div>
</div>
```

React:

```tsx
import { AspectRatio } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="inline-size-cap-24">
      <AspectRatio center className="text-white-50 bg-teal-70"><span className="font-semibold">16 / 9</span></AspectRatio>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAspectRatio } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="inline-size-cap-24">
    <OcAspectRatio center class="text-white-50 bg-teal-70"><span class="font-semibold">16 / 9</span></OcAspectRatio>
  </div>
</template>
```

Blade:

```blade
<div class="inline-size-cap-24">
    <x-oc::aspect-ratio center class="text-white-50 bg-teal-70"><span class="font-semibold">16 / 9</span></x-oc::aspect-ratio>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AspectRatio extends Component
{
    public function render()
    {
        return view('livewire.aspect-ratio');
    }
}

{{-- resources/views/livewire/aspect-ratio.blade.php --}}
<div class="inline-size-cap-24">
    <x-oc::aspect-ratio center class="text-white-50 bg-teal-70"><span class="font-semibold">16 / 9</span></x-oc::aspect-ratio>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="inline-size-cap-24">
      <div class="oc-aspect oc-aspect--center text-white-50 oc-aspect--teal"><span class="font-semibold">16 / 9</span></div>
    </div>
    """
}
```

### Presets and custom ratio

The four presets and a custom ratio, each box at the same width, so you can compare the shapes. Put an `img`, `video` or `iframe` inside and it fills the box.

#### Presets and custom ratio

HTML:

```html
<!-- Each box takes the width of its parent (here at most 14rem); the height follows from the ratio. The colors are only for the example. -->
<div class="oc-aspect oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--teal"><span class="font-semibold">16 / 9</span></div>
<div class="oc-aspect oc-aspect--wide oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--chocolate"><span class="font-semibold">21 / 9</span></div>
<div class="oc-aspect oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--5-2 oc-aspect--slateblue"><span class="font-semibold">5 / 2</span></div>
<div class="oc-aspect oc-aspect--photo oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--forestgreen"><span class="font-semibold">4 / 3</span></div>
<div class="oc-aspect oc-aspect--square oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--crimson"><span class="font-semibold">1 / 1</span></div>
<div class="oc-aspect oc-aspect--portrait oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--royalblue"><span class="font-semibold">3 / 4</span></div>
```

React:

```tsx
import { AspectRatio } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      {/* Each box takes the width of its parent; the height follows from the ratio. The colors are only for the example. */}
      <AspectRatio center className="text-white-50 bg-teal-70"><span className="font-semibold">16 / 9</span></AspectRatio>
      <AspectRatio ratio="wide" center className="text-white-50 bg-chocolate-80"><span className="font-semibold">21 / 9</span></AspectRatio>
      <AspectRatio ratio="5 / 2" center className="text-white-50 bg-slateblue-70" ><span className="font-semibold">5 / 2</span></AspectRatio>
      <AspectRatio ratio="photo" center className="text-white-50 bg-forestgreen-60"><span className="font-semibold">4 / 3</span></AspectRatio>
      <AspectRatio ratio="square" center className="text-white-50 bg-crimson-70" ><span className="font-semibold">1 / 1</span></AspectRatio>
      <AspectRatio ratio="portrait" center className="text-white-50 bg-royalblue-70" ><span className="font-semibold">3 / 4</span></AspectRatio>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAspectRatio } from '@birdycom/omniaui-vue'
</script>

<template>
  <!-- Each box takes the width of its parent; the height follows from the ratio. The colors are only for the example. -->
  <OcAspectRatio center class="text-white-50 bg-teal-70"><span class="font-semibold">16 / 9</span></OcAspectRatio>
  <OcAspectRatio ratio="wide" center class="text-white-50 bg-chocolate-80"><span class="font-semibold">21 / 9</span></OcAspectRatio>
  <OcAspectRatio ratio="5 / 2" center class="text-white-50 bg-slateblue-70"><span class="font-semibold">5 / 2</span></OcAspectRatio>
  <OcAspectRatio ratio="photo" center class="text-white-50 bg-forestgreen-60"><span class="font-semibold">4 / 3</span></OcAspectRatio>
  <OcAspectRatio ratio="square" center class="text-white-50 bg-crimson-70"><span class="font-semibold">1 / 1</span></OcAspectRatio>
  <OcAspectRatio ratio="portrait" center class="text-white-50 bg-royalblue-70"><span class="font-semibold">3 / 4</span></OcAspectRatio>
</template>
```

Blade:

```blade
{{-- Each box takes the width of its parent; the height follows from the ratio. The colors are only for the example. --}}
<x-oc::aspect-ratio center class="text-white-50 bg-teal-70"><span class="font-semibold">16 / 9</span></x-oc::aspect-ratio>
<x-oc::aspect-ratio ratio="wide" center class="text-white-50 bg-chocolate-80"><span class="font-semibold">21 / 9</span></x-oc::aspect-ratio>
<x-oc::aspect-ratio ratio="5 / 2" center class="text-white-50 bg-slateblue-70"><span class="font-semibold">5 / 2</span></x-oc::aspect-ratio>
<x-oc::aspect-ratio ratio="photo" center class="text-white-50 bg-forestgreen-60"><span class="font-semibold">4 / 3</span></x-oc::aspect-ratio>
<x-oc::aspect-ratio ratio="square" center class="text-white-50 bg-crimson-70"><span class="font-semibold">1 / 1</span></x-oc::aspect-ratio>
<x-oc::aspect-ratio ratio="portrait" center class="text-white-50 bg-royalblue-70"><span class="font-semibold">3 / 4</span></x-oc::aspect-ratio>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AspectRatioPresets extends Component
{
    public function render()
    {
        return view('livewire.aspect-ratio-presets');
    }
}

{{-- resources/views/livewire/aspect-ratio-presets.blade.php --}}
<div>
    <x-oc::aspect-ratio center class="text-white-50 bg-teal-70"><span class="font-semibold">16 / 9</span></x-oc::aspect-ratio>
    <x-oc::aspect-ratio ratio="wide" center class="text-white-50 bg-chocolate-80"><span class="font-semibold">21 / 9</span></x-oc::aspect-ratio>
    <x-oc::aspect-ratio ratio="5 / 2" center class="text-white-50 bg-slateblue-70"><span class="font-semibold">5 / 2</span></x-oc::aspect-ratio>
    <x-oc::aspect-ratio ratio="photo" center class="text-white-50 bg-forestgreen-60"><span class="font-semibold">4 / 3</span></x-oc::aspect-ratio>
    <x-oc::aspect-ratio ratio="square" center class="text-white-50 bg-crimson-70"><span class="font-semibold">1 / 1</span></x-oc::aspect-ratio>
    <x-oc::aspect-ratio ratio="portrait" center class="text-white-50 bg-royalblue-70"><span class="font-semibold">3 / 4</span></x-oc::aspect-ratio>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Each box takes the width of its parent (here at most 14rem); the height follows from the ratio. The colors are only for the example. -->
    <div class="oc-aspect oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--teal"><span class="font-semibold">16 / 9</span></div>
    <div class="oc-aspect oc-aspect--wide oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--chocolate"><span class="font-semibold">21 / 9</span></div>
    <div class="oc-aspect oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--5-2 oc-aspect--slateblue"><span class="font-semibold">5 / 2</span></div>
    <div class="oc-aspect oc-aspect--photo oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--forestgreen"><span class="font-semibold">4 / 3</span></div>
    <div class="oc-aspect oc-aspect--square oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--crimson"><span class="font-semibold">1 / 1</span></div>
    <div class="oc-aspect oc-aspect--portrait oc-aspect--center text-white-50 inline-size-cap-14 oc-aspect--royalblue"><span class="font-semibold">3 / 4</span></div>
    """
}
```

### Flush: no corners, no background

`.oc-aspect--flush` drops the rounded corners and the muted background: for a picture that runs edge to edge over the width of the page, or inside a card that already clips its corners. Wrappers: the `flush` prop.

#### Aspect ratio - flush

HTML:

```html
<div class="oc-aspect oc-aspect--wide oc-aspect--flush w-full">
  <img src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall">
</div>
```

React:

```tsx
import { AspectRatio } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <AspectRatio ratio="wide" flush>
      <img src="/img/blocks/otp-split-photo.webp" width={1000} height={768} loading="lazy" alt="Names carved in a sandstone wall" />
    </AspectRatio>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAspectRatio } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcAspectRatio ratio="wide" flush>
    <img src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall" />
  </OcAspectRatio>
</template>
```

Blade:

```blade
<x-oc::aspect-ratio ratio="wide" flush>
    <img src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall">
</x-oc::aspect-ratio>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AspectRatioFlush extends Component
{
    public function render()
    {
        return view('livewire.aspect-ratio-flush');
    }
}

{{-- resources/views/livewire/aspect-ratio-flush.blade.php --}}
<div>
    <x-oc::aspect-ratio ratio="wide" flush>
        <img src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall">
    </x-oc::aspect-ratio>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-aspect oc-aspect--wide oc-aspect--flush w-full">
      <img src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall">
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-aspect` | 16 / 9 box, rounded, clipped |
| `.oc-aspect--square / --photo / --portrait / --wide` | 1/1, 4/3, 3/4, 21/9 |
| `.oc-aspect--center` | Center a text child |
| `.oc-aspect--flush` | No rounded corners, no background (wrappers: `flush`) |
| `--oc-aspect` | Custom ratio |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `aspect-ratio` | Reserves space before the media loads (no layout shift) |
| `object-fit` | Media covers the box |

### Anatomy

- **Box**`aspect-ratio: var(--oc-aspect)`on a block that takes the width of its container (set`inline-size`or let it fill).
- **Content**a direct`img`,`video`,`iframe`,`svg`or`picture`fills the box with`object-fit: cover`.

### Accessibility and keyboard

### Accessibility

- The ratio box is presentational; keep`alt`text on images and`title`on iframes.

### Keyboard

- Not interactive.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { AspectRatio } from "@birdycom/omniaui-react";
<AspectRatio />
<!-- Vue -->
import { OcAspectRatio } from "@birdycom/omniaui-vue";
<OcAspectRatio />
<!-- Laravel Blade -->
<x-oc::aspect-ratio />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/aspect-ratio.json` (also in the npm package).

### React

#### `<AspectRatio>`

Aspect-ratio box (`.oc-aspect`, `--square/--photo/--portrait/--wide/--center/--flush`, a custom ratio via `--oc-aspect`).

| Prop | Type | Description |
| --- | --- | --- |
| `ratio` | `AspectRatioPreset \| number \| string` | A preset, a number (1.5) or a CSS ratio ("5 / 2"); default 16 / 9. |
| `center` | `boolean` | Center the content (`oc-aspect--center`). |
| `flush` | `boolean` | No rounded corners and no background (`oc-aspect--flush`), for a picture edge to edge. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcAspectRatio>`

Aspect-ratio box. `ratio` is a preset (square | photo | portrait | wide), a number (1.5) or a CSS ratio ("5 / 2"); default 16 / 9. `center` centers the content, `flush` drops the radius and background. Classes: .oc-aspect(--square/--photo/--portrait/--wide/--center/--flush), --oc-aspect

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `'square' \| 'photo' \| 'portrait' \| 'wide' \| number \| string` | — |  |
| `center` | `boolean` | — |  |
| `flush` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::aspect-ratio>`

| Prop | Default |
| --- | --- |
| `ratio` | `null` |
| `center` | `false` |
| `flush` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |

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
| `packages/ui/snippets/aspect-ratio.html` | Copy-paste markup |
| `packages/react/src/components/AspectRatio.tsx` / `packages/vue/src/components/OcAspectRatio.vue` | Wrappers |
| `resources/views/components/aspect-ratio.blade.php` | Laravel: `<x-oc::aspect-ratio>` |
