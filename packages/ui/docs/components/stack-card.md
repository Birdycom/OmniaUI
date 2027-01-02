# Stack card

Source: https://omniaui.eu/ui/components/stack-card (version 0.19.11)

A cover for a collection (playlist, course, album) drawn as a small pile of cards, with a count badge. The two layers behind the cover are pseudo-elements, so the markup stays one [Media thumb](./media-thumb.md) plus a badge. On hover the layers fan out a little. [All components](../components.md).

## Examples

Plain HTML and CSS. Hover the card to fan the deck.

#### Stack card

HTML:

```html
<article class="oc-stack-card max-inline-size-xs">
  <div class="oc-stack-card__deck">
    <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--4"></div></div>
    <span class="oc-stack-card__count"><span aria-hidden="true">☰</span> 12 videos</span>
  </div>
  <div>
    <h3 class="oc-stack-card__title"><a href="#demo">Cabin build, start to finish</a></h3>
    <p class="oc-stack-card__meta">North Studio · Updated yesterday</p>
  </div>
</article>
```

React:

```tsx
import { StackCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <StackCard
      className="max-inline-size-xs"
      href="/playlists/cabin-build"
      title="Cabin build, start to finish"
      meta="North Studio · Updated yesterday"
      count={<><span aria-hidden="true">☰</span> 12 videos</>}
      thumb={{ art: 4 }}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStackCard } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcStackCard class="max-inline-size-xs" href="/playlists/cabin-build" title="Cabin build, start to finish" meta="North Studio · Updated yesterday" :thumb="{ art: 4 }">
    <template #count><span aria-hidden="true">☰</span> 12 videos</template>
  </OcStackCard>
</template>
```

Blade:

```blade
<x-oc::stack-card class="max-inline-size-xs" href="/playlists/cabin-build" title="Cabin build, start to finish" meta="North Studio · Updated yesterday" :thumb="['art' => 4]">
    <x-slot:count><span aria-hidden="true">☰</span> 12 videos</x-slot:count>
</x-oc::stack-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PlaylistCard extends Component
{
    public function render()
    {
        return view('livewire.playlist-card');
    }
}

{{-- resources/views/livewire/playlist-card.blade.php --}}
<div>
    <x-oc::stack-card class="max-inline-size-xs" href="/playlists/cabin-build" title="Cabin build, start to finish" meta="North Studio · Updated yesterday" :thumb="['art' => 4]">
        <x-slot:count><span aria-hidden="true">☰</span> 12 videos</x-slot:count>
    </x-oc::stack-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-stack-card max-inline-size-xs">
      <div class="oc-stack-card__deck">
        <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--4"></div></div>
        <span class="oc-stack-card__count"><span aria-hidden="true">☰</span> 12 videos</span>
      </div>
      <div>
        <h3 class="oc-stack-card__title"><a href="#demo">Cabin build, start to finish</a></h3>
        <p class="oc-stack-card__meta">North Studio · Updated yesterday</p>
      </div>
    </article>
    """
}
```

### Side panel count

`.oc-stack-card--panel` turns the badge into a blurred side panel, a common look for course and playlist grids.

#### Panel variant

HTML:

```html
<div class="gap-1.5 grid inline-size-full grid-cols-fill-52">
  <article class="oc-stack-card oc-stack-card--panel">
    <div class="oc-stack-card__deck">
      <div class="oc-media-thumb"><div class="oc-media-art"></div></div>
      <span class="oc-stack-card__count"><strong>8</strong> lessons</span>
    </div>
    <div><h3 class="oc-stack-card__title"><a href="#panel">Watercolour basics</a></h3><p class="oc-stack-card__meta">Course · 2 h 10 min</p></div>
  </article>
  <article class="oc-stack-card oc-stack-card--panel">
    <div class="oc-stack-card__deck">
      <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--3"></div></div>
      <span class="oc-stack-card__count"><strong>24</strong> videos</span>
    </div>
    <div><h3 class="oc-stack-card__title"><a href="#panel">Street food of the coast</a></h3><p class="oc-stack-card__meta">Playlist · Private</p></div>
  </article>
</div>
```

React:

```tsx
import { StackCard } from "@birdycom/omniaui-react";

const items = [
  { href: "/courses/watercolour", title: "Watercolour basics", meta: "Course · 2 h 10 min", count: 8, unit: "lessons", thumb: {  } },
  { href: "/playlists/street-food", title: "Street food of the coast", meta: "Playlist · Private", count: 24, unit: "videos", thumb: { art: 3 } },
];

export function Example() {
  return (
    <div className="gap-1.5 grid inline-size-full grid-cols-fill-52">
      {items.map((it) => (
        <StackCard key={it.href} panel href={it.href} title={it.title} meta={it.meta} count={<><strong>{it.count}</strong> {it.unit}</>} thumb={it.thumb} />
      ))}
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStackCard } from '@birdycom/omniaui-vue'

const items = [
  { href: '/courses/watercolour', title: 'Watercolour basics', meta: 'Course · 2 h 10 min', count: 8, unit: 'lessons', thumb: {  } },
  { href: '/playlists/street-food', title: 'Street food of the coast', meta: 'Playlist · Private', count: 24, unit: 'videos', thumb: { art: 3 } },
]
</script>

<template>
  <div class="gap-1.5 grid inline-size-full grid-cols-fill-52">
    <OcStackCard v-for="it in items" :key="it.href" panel :href="it.href" :title="it.title" :meta="it.meta" :thumb="it.thumb">
      <template #count><strong>{{ it.count }}</strong> {{ it.unit }}</template>
    </OcStackCard>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1.5 grid inline-size-full grid-cols-fill-52">
    <x-oc::stack-card panel href="/courses/watercolour" title="Watercolour basics" meta="Course · 2 h 10 min" :thumb="[]">
        <x-slot:count><strong>8</strong> lessons</x-slot:count>
    </x-oc::stack-card>
    <x-oc::stack-card panel href="/playlists/street-food" title="Street food of the coast" meta="Playlist · Private" :thumb="['art' => 3]">
        <x-slot:count><strong>24</strong> videos</x-slot:count>
    </x-oc::stack-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CourseCards extends Component
{
    public function render()
    {
        return view('livewire.course-cards');
    }
}

{{-- resources/views/livewire/course-cards.blade.php --}}
<div class="gap-1.5 grid inline-size-full grid-cols-fill-52">
    <x-oc::stack-card panel href="/courses/watercolour" title="Watercolour basics" meta="Course · 2 h 10 min" :thumb="[]">
        <x-slot:count><strong>8</strong> lessons</x-slot:count>
    </x-oc::stack-card>
    <x-oc::stack-card panel href="/playlists/street-food" title="Street food of the coast" meta="Playlist · Private" :thumb="['art' => 3]">
        <x-slot:count><strong>24</strong> videos</x-slot:count>
    </x-oc::stack-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.5 grid inline-size-full grid-cols-fill-52">
      <article class="oc-stack-card oc-stack-card--panel">
        <div class="oc-stack-card__deck">
          <div class="oc-media-thumb"><div class="oc-media-art"></div></div>
          <span class="oc-stack-card__count"><strong>8</strong> lessons</span>
        </div>
        <div><h3 class="oc-stack-card__title"><a href="#panel">Watercolour basics</a></h3><p class="oc-stack-card__meta">Course · 2 h 10 min</p></div>
      </article>
      <article class="oc-stack-card oc-stack-card--panel">
        <div class="oc-stack-card__deck">
          <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--3"></div></div>
          <span class="oc-stack-card__count"><strong>24</strong> videos</span>
        </div>
        <div><h3 class="oc-stack-card__title"><a href="#panel">Street food of the coast</a></h3><p class="oc-stack-card__meta">Playlist · Private</p></div>
      </article>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-stack-card.css`. The layer colors are mixed from theme tokens with `color-mix()`.

| Class | Description |
| --- | --- |
| `.oc-stack-card` | Card; `--panel` for the side panel count |
| `.oc-stack-card__deck` | Cover + two layers (`::before` / `::after`) |
| `.oc-stack-card__count` | Count badge ("12 videos") |
| `.oc-stack-card__title > a` | Title; the link covers the card |
| `.oc-stack-card__meta` | Owner, date, privacy |

### Accessibility

- The layers are pseudo-elements, so screen readers only meet the cover, the count text and the title link.
- Write the count as words ("12 videos"); a decorative icon gets`aria-hidden="true"`.
- The fan-out animation only runs under`prefers-reduced-motion: no-preference`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { StackCard } from "@birdycom/omniaui-react";
<StackCard />
<!-- Vue -->
import { OcStackCard } from "@birdycom/omniaui-vue";
<OcStackCard />
<!-- Laravel Blade -->
<x-oc::stack-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/stack-card.json` (also in the npm package).

### React

#### `<StackCard>`

`article.oc-stack-card`: cover with two layers behind it and a count badge.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `href` _required_ | `string` | Link of the title; it covers the whole card. |
| `meta` | `ReactNode` |  |
| `count` | `ReactNode` | Badge text, e.g. "12 videos". |
| `panel` | `boolean` | Show the count as a side panel (`--panel`). |
| `thumb` | `MediaThumbProps` | Props for the cover (MediaThumb). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcStackCard>`

Stacked deck card for playlists / courses (same markup as snippets/stack-card.html). Props: title, href (link covers the card), meta, count ("12 videos"), panel (side panel count), thumb (props for OcMediaThumb). Slots: count (replaces the count text), meta. Classes: .oc-stack-card(--panel), __deck, __count, __title, __meta

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `href` _required_ | `string` | — |  |
| `meta` | `string` | — |  |
| `count` | `string` | — |  |
| `panel` | `boolean` | — |  |
| `thumb` | `Record<string, unknown>` | — |  |

| Slot |
| --- |
| `count` |
| `meta` |

### Blade

#### `<x-oc::stack-card>`

| Prop | Default |
| --- | --- |
| `title` | — |
| `href` | `null` |
| `meta` | `null` |
| `count` | `null` |
| `panel` | `false` |
| `thumb` | `[]` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`translate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |

Notes:

- backdrop-filter, Firefox: Before Firefox 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
- backdrop-filter, Firefox Android: Before Firefox for Android 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: color-mix()](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix), [MDN: ::before](https://developer.mozilla.org/en-US/docs/Web/CSS/::before).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-stack-card.css` | Styles |
| `packages/ui/snippets/stack-card.html` | Markup |
| `packages/react/src/components/StackCard.tsx` · `packages/vue/src/components/OcStackCard.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/stack-card.blade.php` | `<x-oc::stack-card>` |
