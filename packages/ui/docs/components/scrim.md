# Scrim

Source: https://omniaui.eu/ui/components/scrim (version 0.19.10)

A calm fade over a picture: from a color at one edge to transparent, so a caption or a title on top of the image stays readable. Put it as a child element in any positioned box with an image, or let the box draw it itself. Plain CSS, no JavaScript. [Hero media](./hero-media.md) uses the same tokens for its scrim. [All components](../components.md).

## Examples

Put `.oc-scrim` inside a positioned box (the utility `relative`) after the image, and give the text on top `.oc-scrim-content`.

### Caption on a photo

`.oc-scrim--dark` fades from near black at the bottom to transparent, so light text on it passes AA. `--oc-scrim-size` sets how far up the fade reaches.

#### Scrim - caption on a photo

HTML:

```html
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg max-inline-size-xl">
  <img src="/img/blocks/otp-split-photo.webp" alt="Stone surface with old carvings" class="inline-size-full block-size-full block object-cover">
  <span class="oc-scrim oc-scrim--dark oc-scrim--size-70" aria-hidden="true"></span>
  <figcaption class="oc-scrim-content absolute p-2 inset-be-0 oc-scrim-content--light"><strong>Room 4</strong><br>Carvings from the 19th century</figcaption>
</figure>
```

React:

```tsx
import { Scrim } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
      <img src="/img/room-4.webp" alt="Stone surface with old carvings" className="inline-size-full block-size-full block object-cover" />
      <Scrim dark size="70%" />
      <figcaption className="oc-scrim-content absolute p-2 inset-be-0 oc-scrim-content--light">
        <strong>Room 4</strong><br />Carvings from the 19th century
      </figcaption>
    </figure>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcScrim } from "@birdycom/omniaui-vue";
</script>

<template>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <img src="/img/room-4.webp" alt="Stone surface with old carvings" class="inline-size-full block-size-full block object-cover" />
    <OcScrim dark size="70%" />
    <figcaption class="oc-scrim-content absolute p-2 inset-be-0 oc-scrim-content--light">
      <strong>Room 4</strong><br />Carvings from the 19th century
    </figcaption>
  </figure>
</template>
```

Blade:

```blade
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <img src="/img/room-4.webp" alt="Stone surface with old carvings" class="inline-size-full block-size-full block object-cover">
    <x-oc::scrim dark size="70%" />
    <figcaption class="oc-scrim-content absolute p-2 inset-be-0 oc-scrim-content--light">
        <strong>Room 4</strong><br>Carvings from the 19th century
    </figcaption>
</figure>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RoomPhoto extends Component
{
    public string $room = 'Room 4';

    public string $caption = 'Carvings from the 19th century';

    public function render()
    {
        return view('livewire.room-photo');
    }
}

{{-- resources/views/livewire/room-photo.blade.php --}}
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <img src="/img/room-4.webp" alt="Stone surface with old carvings" class="inline-size-full block-size-full block object-cover">
    <x-oc::scrim dark size="70%" />
    <figcaption class="oc-scrim-content absolute p-2 inset-be-0 oc-scrim-content--light">
        <strong>{{ $room }}</strong><br>{{ $caption }}
    </figcaption>
</figure>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg max-inline-size-xl">
      <img src="/img/blocks/otp-split-photo.webp" alt="Stone surface with old carvings" class="inline-size-full block-size-full block object-cover">
      <span class="oc-scrim oc-scrim--dark oc-scrim--size-70" aria-hidden="true"></span>
      <figcaption class="oc-scrim-content absolute p-2 inset-be-0 oc-scrim-content--light"><strong>Room 4</strong><br>Carvings from the 19th century</figcaption>
    </figure>
    """
}
```

### Sides and the page background

Without `--dark` the scrim takes the page background, so a picture fades into the page (light and dark mode). `.oc-has-scrim` draws the scrim as `::after` on the box itself: no extra element. The side modifiers say where it is strongest: bottom (default), `--top`, `--start`, `--end`, or `--full` for one even layer.

#### Scrim - sides

HTML:

```html
<div class="grid gap-1 w-full md:grid-cols-2">
  <figure class="oc-has-scrim oc-scrim--top m-0 aspect-16 overflow-hidden rounded-lg">
    <img src="/img/blocks/otp-split-photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
    <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Top</strong></figcaption>
  </figure>
  <figure class="oc-has-scrim oc-scrim--start m-0 aspect-16 overflow-hidden rounded-lg">
    <img src="/img/blocks/otp-split-photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
    <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Start</strong></figcaption>
  </figure>
  <figure class="oc-has-scrim m-0 aspect-16 overflow-hidden rounded-lg oc-has-scrim--strength-1">
    <img src="/img/blocks/otp-split-photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
    <figcaption class="oc-scrim-content absolute p-1 inset-be-0"><strong>Bottom, strength 1</strong></figcaption>
  </figure>
  <figure class="oc-has-scrim oc-scrim--full m-0 aspect-16 overflow-hidden rounded-lg">
    <img src="/img/blocks/otp-split-photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
    <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Full</strong></figcaption>
  </figure>
</div>
```

React:

```tsx
import { Scrim } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="grid gap-1 w-full md:grid-cols-2">
      <figure className="relative m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/photo.webp" alt="" className="inline-size-full block-size-full block object-cover" />
        <Scrim side="top" />
        <figcaption className="oc-scrim-content absolute p-1 inset-bs-0" ><strong>Top</strong></figcaption>
      </figure>
      <figure className="relative m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/photo.webp" alt="" className="inline-size-full block-size-full block object-cover" />
        <Scrim side="start" />
        <figcaption className="oc-scrim-content absolute p-1 inset-bs-0" ><strong>Start</strong></figcaption>
      </figure>
      <figure className="relative m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/photo.webp" alt="" className="inline-size-full block-size-full block object-cover" />
        <Scrim strength={1} />
        <figcaption className="oc-scrim-content absolute p-1 inset-be-0" ><strong>Bottom, strength 1</strong></figcaption>
      </figure>
      <figure className="relative m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/photo.webp" alt="" className="inline-size-full block-size-full block object-cover" />
        <Scrim side="full" />
        <figcaption className="oc-scrim-content absolute p-1 inset-bs-0" ><strong>Full</strong></figcaption>
      </figure>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcScrim } from "@birdycom/omniaui-vue";

const sides: { side: "top" | "start" | "bottom" | "full"; label: string; strength?: number }[] = [
  { side: "top", label: "Top" },
  { side: "start", label: "Start" },
  { side: "bottom", label: "Bottom, strength 1", strength: 1 },
  { side: "full", label: "Full" },
];
</script>

<template>
  <div class="grid gap-1 w-full md:grid-cols-2">
    <figure v-for="s in sides" :key="s.side" class="relative m-0 aspect-16 overflow-hidden rounded-lg">
      <img src="/img/photo.webp" alt="" class="inline-size-full block-size-full block object-cover" />
      <OcScrim :side="s.side" :strength="s.strength" />
      <figcaption class="oc-scrim-content absolute p-1" :class="s.side === 'bottom' ? 'inset-be-0' : 'inset-bs-0'"><strong>{{ s.label }}</strong></figcaption>
    </figure>
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-1 w-full md:grid-cols-2">
    {{-- no extra element: the box draws the scrim as ::after --}}
    <figure class="oc-has-scrim oc-scrim--top m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
        <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Top</strong></figcaption>
    </figure>
    {{-- or as a component --}}
    <figure class="relative m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
        <x-oc::scrim side="start" />
        <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Start</strong></figcaption>
    </figure>
    <figure class="relative m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
        <x-oc::scrim :strength="1" />
        <figcaption class="oc-scrim-content absolute p-1 inset-be-0"><strong>Bottom, strength 1</strong></figcaption>
    </figure>
    <figure class="relative m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
        <x-oc::scrim side="full" />
        <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Full</strong></figcaption>
    </figure>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PhotoGrid extends Component
{
    /** @var array<int, array{side: string, label: string}> */
    public array $tiles = [
        ['side' => 'top', 'label' => 'Top'],
        ['side' => 'start', 'label' => 'Start'],
        ['side' => 'bottom', 'label' => 'Bottom'],
        ['side' => 'full', 'label' => 'Full'],
    ];

    public function render()
    {
        return view('livewire.photo-grid');
    }
}

{{-- resources/views/livewire/photo-grid.blade.php --}}
<div class="grid gap-1 w-full md:grid-cols-2">
    @foreach ($tiles as $tile)
        <figure class="relative m-0 aspect-16 overflow-hidden rounded-lg" wire:key="tile-{{ $tile['side'] }}">
            <img src="/img/photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
            <x-oc::scrim :side="$tile['side']" />
            <figcaption @class(['oc-scrim-content absolute p-1', 'inset-be-0' => $tile['side'] === 'bottom', 'inset-bs-0' => $tile['side'] !== 'bottom'])><strong>{{ $tile['label'] }}</strong></figcaption>
        </figure>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 w-full md:grid-cols-2">
      <figure class="oc-has-scrim oc-scrim--top m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/blocks/otp-split-photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
        <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Top</strong></figcaption>
      </figure>
      <figure class="oc-has-scrim oc-scrim--start m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/blocks/otp-split-photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
        <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Start</strong></figcaption>
      </figure>
      <figure class="oc-has-scrim m-0 aspect-16 overflow-hidden rounded-lg oc-has-scrim--strength-1">
        <img src="/img/blocks/otp-split-photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
        <figcaption class="oc-scrim-content absolute p-1 inset-be-0"><strong>Bottom, strength 1</strong></figcaption>
      </figure>
      <figure class="oc-has-scrim oc-scrim--full m-0 aspect-16 overflow-hidden rounded-lg">
        <img src="/img/blocks/otp-split-photo.webp" alt="" class="inline-size-full block-size-full block object-cover">
        <figcaption class="oc-scrim-content absolute p-1 inset-bs-0"><strong>Full</strong></figcaption>
      </figure>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-scrim.css`. The default color is the page background, so the scrim follows light and dark mode.

| Class / token | Description |
| --- | --- |
| `.oc-scrim` | The layer: a child of a positioned box with an image; click-through, `aria-hidden` |
| `.oc-has-scrim` | The same scrim as `::after` on the box itself (it becomes `position: relative`) |
| `--top / --start / --end` | Where the scrim is strongest (default: bottom). Start and end follow the text direction |
| `--full` | One even layer over the whole picture |
| `--dark` | Near black instead of the page background, for light text |
| `.oc-scrim-content` | Text above the scrim (`z-index: 2`, relative unless a position utility says otherwise) |
| `--oc-scrim-color` | Scrim color (default `var(--oc-background)`) |
| `--oc-scrim-strength` | Opacity at the strongest edge, 0 to 1 (default 0.85). Hero media reads it too |
| `--oc-scrim-size` | How far the fade reaches (default 60%). Hero media reads it too, as a length past the text |

The scrim is decorative (`aria-hidden`). Check the contrast of the text on it: with light text use `--dark` and raise `--oc-scrim-strength` on bright photos.

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<figure className="relative"><img src="…" alt="…" /><Scrim side="bottom" dark strength={0.9} size="60%" /></figure>
<!-- Vue -->
<figure class="relative"><img src="…" alt="…" /><OcScrim side="start" /></figure>
<!-- Blade -->
<figure class="relative"><img src="…" alt="…"><x-oc::scrim side="top" dark /></figure>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/scrim.json` (also in the npm package).

### React

#### `<Scrim>`

`<span class="oc-scrim">`: a calm fade over a picture so text on it stays readable. Put it inside a positioned element (`className="relative"`) after the image; text on top gets `className="oc-scrim-content"`. Decorative: aria-hidden.

| Prop | Type | Description |
| --- | --- | --- |
| `side` | `ScrimSide` | Edge where the scrim is strongest (default bottom); `full` is one even layer. |
| `dark` | `boolean` | Near-black scrim for light text (`.oc-scrim--dark`). Default: the page background. |
| `strength` | `number` | Opacity at the edge, 0 to 1 (`--oc-scrim-strength`, default 0.85). |
| `size` | `string` | How far the fade reaches, e.g. "60%" or "12rem" (`--oc-scrim-size`). |
| `color` | `string` | Own scrim color (`--oc-scrim-color`). |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcScrim>`

A calm fade over a picture so text on it stays readable. Put it inside a positioned element (class="relative") after the image; text on top gets class="oc-scrim-content". Decorative: aria-hidden. Classes: .oc-scrim + --top/--start/--end/--full, --dark. Tokens: --oc-scrim-color, --oc-scrim-strength, --oc-scrim-size

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `'bottom' \| 'top' \| 'start' \| 'end' \| 'full'` | `'bottom'` |  |
| `dark` | `boolean` | `false` |  |
| `strength` | `number` | — |  |
| `size` | `string` | — |  |
| `color` | `string` | — |  |

### Blade

#### `<x-oc::scrim>`

| Prop | Default |
| --- | --- |
| `side` | `'bottom'` |
| `dark` | `false` |
| `strength` | `null` |
| `size` | `null` |
| `color` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`z-index`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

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
| `packages/ui/src/parts/media-scrim.css` | Styles |
| `packages/ui/snippets/scrim.html` | Copy-paste markup |
| `packages/react/src/components/Scrim.tsx` / `packages/vue/src/components/OcScrim.vue` | Wrappers |
| `resources/views/components/scrim.blade.php` | Laravel: `<x-oc::scrim>` |
