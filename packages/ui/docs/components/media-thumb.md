# Media thumb

Source: https://omniaui.eu/ui/components/media-thumb (version 0.19.10)

A 16:9 video preview tile: the picture, a duration badge in the corner and a thin watch-progress bar on the bottom edge. The bar is a native `<progress>`. It is the building block of [Media card](./media-card.md), [Media row](./media-row.md) and [Stack card](./stack-card.md). [All components](../components.md).

## Examples

Plain HTML and CSS. Hover to see the gentle zoom (skipped with reduced motion).

A picture with a badge top left, the duration bottom right and a thin red bar for how much was watched.

#### Media thumb

HTML:

```html
<a class="oc-media-thumb inline-size-xs" href="#demo" aria-label="Morning light in the dunes, 12 minutes 4 seconds">
  <div class="oc-media-art oc-media-art--3"></div>
  <span class="oc-media-thumb__badge">New</span>
  <span class="oc-media-thumb__duration">12:04</span>
  <progress class="oc-media-thumb__progress" value="40" max="100" aria-label="Watched 40%">40%</progress>
</a>
```

React:

```tsx
import { MediaThumb } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <MediaThumb
      href="#demo"
      art={3}
      badge="New"
      duration="12:04"
      progress={40}
      aria-label="Morning light in the dunes, 12 minutes 4 seconds"
      className="inline-size-xs"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMediaThumb } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcMediaThumb
    href="#demo"
    :art="3"
    badge="New"
    duration="12:04"
    :progress="40"
    aria-label="Morning light in the dunes, 12 minutes 4 seconds"
    class="inline-size-xs"
  />
</template>
```

Blade:

```blade
<x-oc::media-thumb href="#demo" :art="3" badge="New" duration="12:04" :progress="40" aria-label="Morning light in the dunes, 12 minutes 4 seconds" class="inline-size-xs" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MediaThumb extends Component
{
    public function render()
    {
        return view('livewire.media-thumb');
    }
}

{{-- resources/views/livewire/media-thumb.blade.php --}}
<div>
    <x-oc::media-thumb href="#demo" :art="3" badge="New" duration="12:04" :progress="40" aria-label="Morning light in the dunes, 12 minutes 4 seconds" class="inline-size-xs" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-media-thumb inline-size-xs" href="#demo" aria-label="Morning light in the dunes, 12 minutes 4 seconds">
      <div class="oc-media-art oc-media-art--3"></div>
      <span class="oc-media-thumb__badge">New</span>
      <span class="oc-media-thumb__duration">12:04</span>
      <progress class="oc-media-thumb__progress" value="40" max="100" aria-label="Watched 40%">40%</progress>
    </a>
    """
}
```

### Live, watched and ratios

`__badge--live` is red; `.is-watched` dims the picture; `--square` and `--portrait` change the ratio for covers and short vertical clips.

#### Variants

HTML:

```html
<a class="oc-media-thumb inline-size-full" href="#states" aria-label="Live: city council"><div class="oc-media-art oc-media-art--5"></div><span class="oc-media-thumb__badge oc-media-thumb__badge--live">LIVE</span></a>
<a class="oc-media-thumb is-watched inline-size-full" href="#states" aria-label="Watched: bread at home, 8 minutes"><div class="oc-media-art oc-media-art--6"></div><span class="oc-media-thumb__duration">8:15</span><progress class="oc-media-thumb__progress" value="100" max="100" aria-label="Watched">100%</progress></a>
<a class="oc-media-thumb oc-media-thumb--square inline-size-9" href="#states" aria-label="Album cover"><div class="oc-media-art oc-media-art--2"></div><span class="oc-media-thumb__duration">42:10</span></a>
<a class="oc-media-thumb oc-media-thumb--portrait w-6.5" href="#states" aria-label="Short clip, 30 seconds"><div class="oc-media-art oc-media-art--4"></div><span class="oc-media-thumb__duration">0:30</span></a>
```

React:

```tsx
import { MediaThumb } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <MediaThumb href="#states" art={5} badge="LIVE" live aria-label="Live: city council" className="inline-size-full" />
      <MediaThumb href="#states" art={6} duration="8:15" progress={100} watched aria-label="Watched: bread at home, 8 minutes" className="inline-size-full" />
      <MediaThumb href="#states" art={2} ratio="square" duration="42:10" aria-label="Album cover" className="inline-size-9" />
      <MediaThumb href="#states" art={4} ratio="portrait" duration="0:30" aria-label="Short clip, 30 seconds" className="w-6.5" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMediaThumb } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcMediaThumb href="#states" :art="5" badge="LIVE" live aria-label="Live: city council" class="inline-size-full" />
  <OcMediaThumb href="#states" :art="6" duration="8:15" :progress="100" watched aria-label="Watched: bread at home, 8 minutes" class="inline-size-full" />
  <OcMediaThumb href="#states" :art="2" ratio="square" duration="42:10" aria-label="Album cover" class="inline-size-9" />
  <OcMediaThumb href="#states" :art="4" ratio="portrait" duration="0:30" aria-label="Short clip, 30 seconds" class="w-6.5" />
</template>
```

Blade:

```blade
<x-oc::media-thumb href="#states" :art="5" badge="LIVE" live aria-label="Live: city council" class="inline-size-full" />
<x-oc::media-thumb href="#states" :art="6" duration="8:15" :progress="100" watched aria-label="Watched: bread at home, 8 minutes" class="inline-size-full" />
<x-oc::media-thumb href="#states" :art="2" ratio="square" duration="42:10" aria-label="Album cover" class="inline-size-9" />
<x-oc::media-thumb href="#states" :art="4" ratio="portrait" duration="0:30" aria-label="Short clip, 30 seconds" class="w-6.5" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MediaThumbVariants extends Component
{
    public function render()
    {
        return view('livewire.media-thumb-variants');
    }
}

{{-- resources/views/livewire/media-thumb-variants.blade.php --}}
<div>
    <x-oc::media-thumb href="#states" :art="5" badge="LIVE" live aria-label="Live: city council" class="inline-size-full" />
    <x-oc::media-thumb href="#states" :art="6" duration="8:15" :progress="100" watched aria-label="Watched: bread at home, 8 minutes" class="inline-size-full" />
    <x-oc::media-thumb href="#states" :art="2" ratio="square" duration="42:10" aria-label="Album cover" class="inline-size-9" />
    <x-oc::media-thumb href="#states" :art="4" ratio="portrait" duration="0:30" aria-label="Short clip, 30 seconds" class="w-6.5" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-media-thumb inline-size-full" href="#states" aria-label="Live: city council"><div class="oc-media-art oc-media-art--5"></div><span class="oc-media-thumb__badge oc-media-thumb__badge--live">LIVE</span></a>
    <a class="oc-media-thumb is-watched inline-size-full" href="#states" aria-label="Watched: bread at home, 8 minutes"><div class="oc-media-art oc-media-art--6"></div><span class="oc-media-thumb__duration">8:15</span><progress class="oc-media-thumb__progress" value="100" max="100" aria-label="Watched">100%</progress></a>
    <a class="oc-media-thumb oc-media-thumb--square inline-size-9" href="#states" aria-label="Album cover"><div class="oc-media-art oc-media-art--2"></div><span class="oc-media-thumb__duration">42:10</span></a>
    <a class="oc-media-thumb oc-media-thumb--portrait w-6.5" href="#states" aria-label="Short clip, 30 seconds"><div class="oc-media-art oc-media-art--4"></div><span class="oc-media-thumb__duration">0:30</span></a>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-thumb.css`.

| Class / attribute | Description |
| --- | --- |
| `.oc-media-thumb` | 16 / 9 box (link or div); the img / video fills it |
| `.oc-media-thumb--square / --portrait` | 1 / 1 or 9 / 16 |
| `.oc-media-thumb__badge` | Top-left label; `--live` is red |
| `.oc-media-thumb__duration` | Bottom-right duration |
| `progress.oc-media-thumb__progress` | Watch progress (`value` / `max`) |
| `.is-watched` | Dims the picture |
| `.oc-media-art(--2 … --6)` | Placeholder artwork used in these demos |

### Accessibility

- When the thumb is a link, give it an`aria-label`with the title and duration ("Morning light, 12 minutes"), or put a visible title next to it.
- The`<progress>`keeps its meaning for screen readers; label it ("Watched 40%").
- Badges are white on a dark label, so they stay readable on any picture.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { MediaThumb } from "@birdycom/omniaui-react";
<MediaThumb />
<!-- Vue -->
import { OcMediaThumb } from "@birdycom/omniaui-vue";
<OcMediaThumb />
<!-- Laravel Blade -->
<x-oc::media-thumb />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/media-thumb.json` (also in the npm package).

### React

#### `<MediaThumb>`

`.oc-media-thumb`: 16:9 video thumbnail.

| Prop | Type | Description |
| --- | --- | --- |
| `src` | `string` | Picture URL. Empty = placeholder art (`.oc-media-art`, pick a variant with `art`). |
| `alt` | `string` |  |
| `art` | `number` | Placeholder art variant 1-6 (only without `src`). |
| `href` | `string` | Renders an <a> when set. |
| `duration` | `ReactNode` | "12:04" in the bottom-right corner. |
| `badge` | `ReactNode` | Top-left label ("New", "LIVE"). |
| `live` | `boolean` |  |
| `progress` | `number` | Watched part, 0-100. Shows the progress bar when set. |
| `watched` | `boolean` |  |
| `ratio` | `"video" \| "square" \| "portrait"` |  |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcMediaThumb>`

16:9 video thumbnail (same markup as snippets/media-thumb.html). href renders an <a>. Props: src, alt, art (placeholder variant 1-6), duration, badge, live, progress (0-100), watched, ratio (video|square|portrait). Default slot: extra overlay content. Classes: .oc-media-thumb(--square/--portrait, .is-watched), __badge(--live), __duration, __progress

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — |  |
| `alt` | `string` | `''` |  |
| `art` | `number` | — |  |
| `href` | `string` | — |  |
| `duration` | `string` | — |  |
| `badge` | `string` | — |  |
| `live` | `boolean` | — |  |
| `progress` | `number` | — |  |
| `watched` | `boolean` | — |  |
| `ratio` | `'video' \| 'square' \| 'portrait'` | `'video'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::media-thumb>`

| Prop | Default |
| --- | --- |
| `src` | `null` |
| `alt` | `''` |
| `art` | `null` |
| `href` | `null` |
| `duration` | `null` |
| `badge` | `null` |
| `live` | `false` |
| `progress` | `null` |
| `watched` | `false` |
| `ratio` | `'video'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |
| [`progress`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/progress) | ✓ 6 | ✓ 12 | ✓ 6 | ✓ 6 | ✓ 11 | ✓ 18 | ✓ 6 | ✓ 8 | ✓ 1.0 | ✓ 11 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |

Notes:

- progress, Firefox: Before Firefox 14, the <progress> element was incorrectly classified as a form element, and therefore had a form attribute.
- progress, Firefox Android: Before Firefox for Android 14, the <progress> element was incorrectly classified as a form element, and therefore had a form attribute.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: <progress>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/progress), [MDN: aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-thumb.css` · `media-art.css` | Styles and placeholder art |
| `packages/ui/snippets/media-thumb.html` | Markup |
| `packages/react/src/components/MediaThumb.tsx` · `packages/vue/src/components/OcMediaThumb.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/media-thumb.blade.php` | `<x-oc::media-thumb>` |
