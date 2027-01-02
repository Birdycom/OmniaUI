# Media row

Source: https://omniaui.eu/ui/components/media-row (version 0.19.11)

A compact horizontal media item: a small [Media thumb](./media-thumb.md), a two-line title and meta text, with an optional menu. Use it for "up next" sidebars, search results and playlists. The numbered playlist variant counts with CSS and marks the current item. [All components](../components.md).

## Examples

An "up next" list. The title link covers the row; the ⋮ button opens its own popover menu.

A compact row for a side list: picture on the left, title and channel on the right. Click the three dots for the menu.

#### Up next

HTML:

```html
<ul class="oc-media-row-list max-inline-size-26" aria-label="Up next">
  <li class="oc-media-row">
    <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--3"></div><span class="oc-media-thumb__duration">6:05</span></div>
    <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#demo">Ten knots every sailor should know</a></h3><p class="oc-media-row__meta">Harbour TV · 98K views</p></div>
    <button type="button" class="oc-media-row__menu" popovertarget="oc-media-row-menu" aria-label="More actions">⋮</button>
  </li>
  <li class="oc-media-row">
    <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--5"></div><span class="oc-media-thumb__badge oc-media-thumb__badge--live">LIVE</span></div>
    <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#demo">Regatta day: the final race, live from the start line</a></h3><p class="oc-media-row__meta">Harbour TV · 1.4K watching</p></div>
    <button type="button" class="oc-media-row__menu" popovertarget="oc-media-row-menu" aria-label="More actions">⋮</button>
  </li>
</ul>
<div class="oc-dropdown-menu" id="oc-media-row-menu" popover="">
  <a class="oc-dropdown-item" href="#demo">Add to queue</a>
  <a class="oc-dropdown-item" href="#demo">Save to playlist</a>
</div>
```

React:

```tsx
import { DropdownItem, MediaRow, MediaRowList } from "@birdycom/omniaui-react";

const rows = [
  { title: "Ten knots every sailor should know", meta: "Harbour TV · 98K views", thumb: { art: 3, duration: "6:05" } },
  { title: "Regatta day: the final race, live from the start line", meta: "Harbour TV · 1.4K watching", thumb: { art: 5, live: true } },
];

export function Example() {
  return (
    <MediaRowList aria-label="Up next" className="max-inline-size-26">
      {rows.map((r) => (
        <MediaRow
          key={r.title}
          href="/watch"
          {...r}
          menu={
            <>
              <DropdownItem href="/queue">Add to queue</DropdownItem>
              <DropdownItem href="/playlists">Save to playlist</DropdownItem>
            </>
          }
        />
      ))}
    </MediaRowList>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDropdownItem, OcMediaRow } from '@birdycom/omniaui-vue'

const rows = [
  { title: 'Ten knots every sailor should know', meta: 'Harbour TV · 98K views', thumb: { art: 3, duration: '6:05' } },
  { title: 'Regatta day: the final race, live from the start line', meta: 'Harbour TV · 1.4K watching', thumb: { art: 5, live: true } },
]
</script>

<template>
  <ul class="oc-media-row-list max-inline-size-26" aria-label="Up next">
    <OcMediaRow v-for="r in rows" :key="r.title" href="/watch" :title="r.title" :meta="r.meta" :thumb="r.thumb">
      <template #menu>
        <OcDropdownItem href="/queue">Add to queue</OcDropdownItem>
        <OcDropdownItem href="/playlists">Save to playlist</OcDropdownItem>
      </template>
    </OcMediaRow>
  </ul>
</template>
```

Blade:

```blade
<ul class="oc-media-row-list max-inline-size-26" aria-label="Up next">
    <x-oc::media-row href="/watch" title="Ten knots every sailor should know" meta="Harbour TV · 98K views" :thumb="['art' => 3, 'duration' => '6:05']">
        <x-slot:menu>
            <a class="oc-dropdown-item" href="/queue">Add to queue</a>
            <a class="oc-dropdown-item" href="/playlists">Save to playlist</a>
        </x-slot:menu>
    </x-oc::media-row>
    <x-oc::media-row href="/watch" title="Regatta day: the final race, live from the start line" meta="Harbour TV · 1.4K watching" :thumb="['art' => 5, 'live' => true]">
        <x-slot:menu>
            <a class="oc-dropdown-item" href="/queue">Add to queue</a>
            <a class="oc-dropdown-item" href="/playlists">Save to playlist</a>
        </x-slot:menu>
    </x-oc::media-row>
</ul>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class UpNext extends Component
{
    public function render()
    {
        return view('livewire.up-next');
    }
}

{{-- resources/views/livewire/up-next.blade.php --}}
<ul class="oc-media-row-list max-inline-size-26" aria-label="Up next">
    <x-oc::media-row href="/watch" title="Ten knots every sailor should know" meta="Harbour TV · 98K views" :thumb="['art' => 3, 'duration' => '6:05']">
        <x-slot:menu>
            <a class="oc-dropdown-item" href="/queue">Add to queue</a>
            <a class="oc-dropdown-item" href="/playlists">Save to playlist</a>
        </x-slot:menu>
    </x-oc::media-row>
    <x-oc::media-row href="/watch" title="Regatta day: the final race, live from the start line" meta="Harbour TV · 1.4K watching" :thumb="['art' => 5, 'live' => true]">
        <x-slot:menu>
            <a class="oc-dropdown-item" href="/queue">Add to queue</a>
            <a class="oc-dropdown-item" href="/playlists">Save to playlist</a>
        </x-slot:menu>
    </x-oc::media-row>
</ul>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ul class="oc-media-row-list max-inline-size-26" aria-label="Up next">
      <li class="oc-media-row">
        <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--3"></div><span class="oc-media-thumb__duration">6:05</span></div>
        <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#demo">Ten knots every sailor should know</a></h3><p class="oc-media-row__meta">Harbour TV · 98K views</p></div>
        <button type="button" class="oc-media-row__menu" popovertarget="oc-media-row-menu" aria-label="More actions">⋮</button>
      </li>
      <li class="oc-media-row">
        <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--5"></div><span class="oc-media-thumb__badge oc-media-thumb__badge--live">LIVE</span></div>
        <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#demo">Regatta day: the final race, live from the start line</a></h3><p class="oc-media-row__meta">Harbour TV · 1.4K watching</p></div>
        <button type="button" class="oc-media-row__menu" popovertarget="oc-media-row-menu" aria-label="More actions">⋮</button>
      </li>
    </ul>
    <div class="oc-dropdown-menu" id="oc-media-row-menu" popover="">
      <a class="oc-dropdown-item" href="#demo">Add to queue</a>
      <a class="oc-dropdown-item" href="#demo">Save to playlist</a>
    </div>
    """
}
```

### Numbered playlist

`.oc-media-row-list--numbered` on an `<ol>` adds a number column from a CSS counter. `aria-current="true"` tints the row and swaps the number for a play mark.

#### Numbered playlist

HTML:

```html
<ol class="oc-media-row-list oc-media-row-list--numbered max-inline-size-26" aria-label="Playlist: Cabin build">
  <li class="oc-media-row">
    <div class="oc-media-thumb"><div class="oc-media-art"></div><span class="oc-media-thumb__duration">9:12</span><progress class="oc-media-thumb__progress" value="100" max="100" aria-label="Watched">100%</progress></div>
    <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#numbered">Part 1: clearing the site</a></h3><p class="oc-media-row__meta">North Studio</p></div>
  </li>
  <li class="oc-media-row" aria-current="true">
    <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--2"></div><span class="oc-media-thumb__duration">14:40</span><progress class="oc-media-thumb__progress" value="30" max="100" aria-label="Watched 30%">30%</progress></div>
    <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#numbered">Part 2: walls and windows</a></h3><p class="oc-media-row__meta">North Studio</p></div>
  </li>
  <li class="oc-media-row">
    <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--4"></div><span class="oc-media-thumb__duration">18:32</span></div>
    <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#numbered">Part 3: the roof goes on</a></h3><p class="oc-media-row__meta">North Studio</p></div>
  </li>
</ol>
```

React:

```tsx
import { MediaRow, MediaRowList } from "@birdycom/omniaui-react";

const parts = [
  { title: "Part 1: clearing the site", meta: "North Studio", thumb: { duration: "9:12", watched: true } },
  { title: "Part 2: walls and windows", meta: "North Studio", current: true, thumb: { art: 2, duration: "14:40", progress: 30 } },
  { title: "Part 3: the roof goes on", meta: "North Studio", thumb: { art: 4, duration: "18:32" } },
];

export function Example() {
  return (
    <MediaRowList numbered aria-label="Playlist: Cabin build" className="max-inline-size-26">
      {parts.map((p) => <MediaRow key={p.title} href="/watch" {...p} />)}
    </MediaRowList>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMediaRow } from '@birdycom/omniaui-vue'

const parts = [
  { title: 'Part 1: clearing the site', meta: 'North Studio', current: false, thumb: { duration: '9:12', watched: true } },
  { title: 'Part 2: walls and windows', meta: 'North Studio', current: true, thumb: { art: 2, duration: '14:40', progress: 30 } },
  { title: 'Part 3: the roof goes on', meta: 'North Studio', current: false, thumb: { art: 4, duration: '18:32' } },
]
</script>

<template>
  <ol class="oc-media-row-list oc-media-row-list--numbered max-inline-size-26" aria-label="Playlist: Cabin build">
    <OcMediaRow v-for="p in parts" :key="p.title" href="/watch" :title="p.title" :meta="p.meta" :current="p.current" :thumb="p.thumb" />
  </ol>
</template>
```

Blade:

```blade
<ol class="oc-media-row-list oc-media-row-list--numbered max-inline-size-26" aria-label="Playlist: Cabin build">
    <x-oc::media-row href="/watch" title="Part 1: clearing the site" meta="North Studio" :thumb="['duration' => '9:12', 'watched' => true]" />
    <x-oc::media-row href="/watch" title="Part 2: walls and windows" meta="North Studio" current :thumb="['art' => 2, 'duration' => '14:40', 'progress' => 30]" />
    <x-oc::media-row href="/watch" title="Part 3: the roof goes on" meta="North Studio" :thumb="['art' => 4, 'duration' => '18:32']" />
</ol>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Playlist extends Component
{
    public array $parts = [
        ['title' => 'Part 1: clearing the site', 'meta' => 'North Studio', 'current' => false, 'thumb' => ['duration' => '9:12', 'watched' => true]],
        ['title' => 'Part 2: walls and windows', 'meta' => 'North Studio', 'current' => true, 'thumb' => ['art' => 2, 'duration' => '14:40', 'progress' => 30]],
        ['title' => 'Part 3: the roof goes on', 'meta' => 'North Studio', 'current' => false, 'thumb' => ['art' => 4, 'duration' => '18:32']],
    ];

    public function render()
    {
        return view('livewire.playlist');
    }
}

{{-- resources/views/livewire/playlist.blade.php --}}
<ol class="oc-media-row-list oc-media-row-list--numbered max-inline-size-26" aria-label="Playlist: Cabin build">
    @foreach ($parts as $part)
        <x-oc::media-row href="/watch" :title="$part['title']" :meta="$part['meta']" :current="$part['current']" :thumb="$part['thumb']" />
    @endforeach
</ol>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ol class="oc-media-row-list oc-media-row-list--numbered max-inline-size-26" aria-label="Playlist: Cabin build">
      <li class="oc-media-row">
        <div class="oc-media-thumb"><div class="oc-media-art"></div><span class="oc-media-thumb__duration">9:12</span><progress class="oc-media-thumb__progress" value="100" max="100" aria-label="Watched">100%</progress></div>
        <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#numbered">Part 1: clearing the site</a></h3><p class="oc-media-row__meta">North Studio</p></div>
      </li>
      <li class="oc-media-row" aria-current="true">
        <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--2"></div><span class="oc-media-thumb__duration">14:40</span><progress class="oc-media-thumb__progress" value="30" max="100" aria-label="Watched 30%">30%</progress></div>
        <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#numbered">Part 2: walls and windows</a></h3><p class="oc-media-row__meta">North Studio</p></div>
      </li>
      <li class="oc-media-row">
        <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--4"></div><span class="oc-media-thumb__duration">18:32</span></div>
        <div class="oc-media-row__text"><h3 class="oc-media-row__title"><a href="#numbered">Part 3: the roof goes on</a></h3><p class="oc-media-row__meta">North Studio</p></div>
      </li>
    </ol>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-row.css`.

| Class / attribute | Description |
| --- | --- |
| `.oc-media-row-list` | List wrapper; `--numbered` adds the counter column |
| `.oc-media-row` | Thumb \| text \| menu row |
| `.oc-media-row__title > a` | Two-line title; the link covers the row |
| `.oc-media-row__meta` | Channel, views |
| `.oc-media-row__menu` | Optional ⋮ button |
| `aria-current="true"` | Current item |

### Accessibility

- Use a real list (`<ul>`/`<ol>`) with an`aria-label`; screen readers announce "list, 3 items".
- `aria-current="true"`tells assistive tech which item plays now; the play mark has the alternative text "Now playing".
- One link per row (the title). The menu button needs an`aria-label`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { MediaRow } from "@birdycom/omniaui-react";
<MediaRow />
<!-- Vue -->
import { OcMediaRow } from "@birdycom/omniaui-vue";
<OcMediaRow />
<!-- Laravel Blade -->
<x-oc::media-row />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/media-row.json` (also in the npm package).

### React

#### `<MediaRow>`

`li.oc-media-row`: thumb | title + meta | menu.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `href` _required_ | `string` |  |
| `meta` | `ReactNode` |  |
| `thumb` | `MediaThumbProps` |  |
| `current` | `boolean` | Now playing (`aria-current="true"`). |
| `menu` | `ReactNode` | Items of the ⋮ menu. No menu button when empty. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLLIElement>, "title">`.

### Vue

#### `<OcMediaRow>`

Compact media row (same markup as snippets/media-row.html). Put rows in <ul class="oc-media-row-list"> or <ol class="oc-media-row-list oc-media-row-list--numbered"> (numbered playlist). Props: title, href (link covers the row), meta, thumb (props for OcMediaThumb), current (aria-current). Slots: meta, menu (dropdown items; shows the ⋮ button). Classes: .oc-media-row, __text, __title, __meta, __menu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `href` _required_ | `string` | — |  |
| `meta` | `string` | — |  |
| `thumb` | `Record<string, unknown>` | — |  |
| `current` | `boolean` | — |  |

| Slot |
| --- |
| `meta` |
| `menu` |

### Blade

#### `<x-oc::media-row>`

| Prop | Default |
| --- | --- |
| `title` | — |
| `href` | `null` |
| `meta` | `null` |
| `thumb` | `[]` |
| `current` | `false` |
| `id` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`counter-increment`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-increment) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9.2 | ✓ 18 | ✓ 25 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`line-clamp`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-clamp) | ◐ 6 | ◐ 79 | ◐ 68 | ◐ 5 | ◐ 15 | ◐ 18 | ◐ 68 | ◐ 4.2 | ◐ 1.0 | ◐ 14 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |

Notes:

- line-clamp, Chrome: with -webkit- prefix
- line-clamp, Edge: with -webkit- prefix
- line-clamp, Firefox: with -webkit- prefix
- line-clamp, Safari: with -webkit- prefix
- line-clamp, Opera: with -webkit- prefix
- line-clamp, Chrome Android: with -webkit- prefix
- line-clamp, Firefox Android: with -webkit- prefix
- line-clamp, Safari iOS: with -webkit- prefix
- line-clamp, Samsung Internet: with -webkit- prefix
- line-clamp, Opera Android: with -webkit- prefix

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: Using CSS counters](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_counter_styles/Using_CSS_counters).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-row.css` | Styles |
| `packages/ui/snippets/media-row.html` | Markup |
| `packages/react/src/components/MediaRow.tsx` · `packages/vue/src/components/OcMediaRow.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/media-row.blade.php` | `<x-oc::media-row>` |
