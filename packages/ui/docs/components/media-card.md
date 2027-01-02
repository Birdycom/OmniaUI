# Media card

Source: https://omniaui.eu/ui/components/media-card (version 0.19.11)

A feed card for a video: a [Media thumb](./media-thumb.md), the channel avatar, a two-line title, meta text and an overflow menu. The title link covers the whole card, so the card is one big click target; the menu opens a [Dropdown](./dropdown.md) with the popover attribute. [All components](../components.md).

## Examples

Plain HTML and CSS. Click the ⋮ button for the menu.

### Media card

A video card: picture with duration and progress, then the title, the channel and a menu. Click the three dots for the menu.

#### Media card

HTML:

```html
<article class="oc-media-card max-inline-size-xs">
  <div class="oc-media-thumb">
    <div class="oc-media-art oc-media-art--2"></div>
    <span class="oc-media-thumb__duration">18:32</span>
    <progress class="oc-media-thumb__progress" value="65" max="100" aria-label="Watched 65%">65%</progress>
  </div>
  <div class="oc-media-card__body">
    <span class="oc-media-card__avatar" aria-hidden="true">NS</span>
    <div class="oc-media-card__text">
      <h3 class="oc-media-card__title"><a href="#demo">Building a cabin by the lake, part 3: the roof goes on</a></h3>
      <p class="oc-media-card__meta"><a href="#demo">North Studio</a> · 24K views · 3 days ago</p>
    </div>
    <button type="button" class="oc-media-card__menu" popovertarget="oc-media-card-menu" aria-label="More actions">⋮</button>
  </div>
  <div class="oc-dropdown-menu" id="oc-media-card-menu" popover="">
    <a class="oc-dropdown-item" href="#demo">Save to playlist</a>
    <a class="oc-dropdown-item" href="#demo">Share</a>
    <div class="oc-dropdown-separator"></div>
    <a class="oc-dropdown-item" href="#demo">Not interested</a>
  </div>
</article>
```

React:

```tsx
import { DropdownItem, DropdownSeparator, MediaCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <MediaCard
      className="max-inline-size-xs"
      href="#demo"
      title="Building a cabin by the lake, part 3: the roof goes on"
      meta={<><a href="#demo">North Studio</a> · 24K views · 3 days ago</>}
      avatar="NS"
      thumb={{ art: 2, duration: "18:32", progress: 65 }}
      menu={
        <>
          <DropdownItem href="#demo">Save to playlist</DropdownItem>
          <DropdownItem href="#demo">Share</DropdownItem>
          <DropdownSeparator />
          <DropdownItem href="#demo">Not interested</DropdownItem>
        </>
      }
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDropdownItem, OcDropdownSeparator, OcMediaCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcMediaCard
    class="max-inline-size-xs"
    href="#demo"
    title="Building a cabin by the lake, part 3: the roof goes on"
    avatar="NS"
    :thumb="{ art: 2, duration: '18:32', progress: 65 }"
  >
    <template #meta><a href="#demo">North Studio</a> · 24K views · 3 days ago</template>
    <template #menu>
      <OcDropdownItem href="#demo">Save to playlist</OcDropdownItem>
      <OcDropdownItem href="#demo">Share</OcDropdownItem>
      <OcDropdownSeparator />
      <OcDropdownItem href="#demo">Not interested</OcDropdownItem>
    </template>
  </OcMediaCard>
</template>
```

Blade:

```blade
{{-- Slot meta: a channel link · views · date (the link stays clickable above the card link) --}}
<x-oc::media-card class="max-inline-size-xs" id="oc-media-card" href="#demo"
    title="Building a cabin by the lake, part 3: the roof goes on"
    avatar="NS"
    :thumb="['art' => 2, 'duration' => '18:32', 'progress' => 65]">
    <x-slot:meta><a href="#demo">North Studio</a> · 24K views · 3 days ago</x-slot:meta>
    <x-slot:menu>
        <x-oc::dropdown.item href="#demo">Save to playlist</x-oc::dropdown.item>
        <x-oc::dropdown.item href="#demo">Share</x-oc::dropdown.item>
        <x-oc::dropdown.separator />
        <x-oc::dropdown.item href="#demo">Not interested</x-oc::dropdown.item>
    </x-slot:menu>
</x-oc::media-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MediaCard extends Component
{
    public string $channel = 'North Studio';

    public bool $saved = false;

    public function save(): void
    {
        $this->saved = true;
    }

    public function render()
    {
        return view('livewire.media-card');
    }
}

{{-- resources/views/livewire/media-card.blade.php --}}
<div>
    <x-oc::media-card class="max-inline-size-xs" id="oc-media-card" href="#demo"
        title="Building a cabin by the lake, part 3: the roof goes on"
        avatar="NS"
        :thumb="['art' => 2, 'duration' => '18:32', 'progress' => 65]">
        <x-slot:meta><a href="#demo">{{ $channel }}</a> · 24K views · 3 days ago</x-slot:meta>
        <x-slot:menu>
            <x-oc::dropdown.item wire:click="save">{{ $saved ? 'Saved to playlist' : 'Save to playlist' }}</x-oc::dropdown.item>
            <x-oc::dropdown.item href="#demo">Share</x-oc::dropdown.item>
            <x-oc::dropdown.separator />
            <x-oc::dropdown.item href="#demo">Not interested</x-oc::dropdown.item>
        </x-slot:menu>
    </x-oc::media-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-media-card max-inline-size-xs">
      <div class="oc-media-thumb">
        <div class="oc-media-art oc-media-art--2"></div>
        <span class="oc-media-thumb__duration">18:32</span>
        <progress class="oc-media-thumb__progress" value="65" max="100" aria-label="Watched 65%">65%</progress>
      </div>
      <div class="oc-media-card__body">
        <span class="oc-media-card__avatar" aria-hidden="true">NS</span>
        <div class="oc-media-card__text">
          <h3 class="oc-media-card__title"><a href="#demo">Building a cabin by the lake, part 3: the roof goes on</a></h3>
          <p class="oc-media-card__meta"><a href="#demo">North Studio</a> · 24K views · 3 days ago</p>
        </div>
        <button type="button" class="oc-media-card__menu" popovertarget="oc-media-card-menu" aria-label="More actions">⋮</button>
      </div>
      <div class="oc-dropdown-menu" id="oc-media-card-menu" popover="">
        <a class="oc-dropdown-item" href="#demo">Save to playlist</a>
        <a class="oc-dropdown-item" href="#demo">Share</a>
        <div class="oc-dropdown-separator"></div>
        <a class="oc-dropdown-item" href="#demo">Not interested</a>
      </div>
    </article>
    """
}
```

### Compact grid

`--compact` for dense grids. Leave out the avatar on a channel page; the body switches to two columns by itself (`:has()`).

#### Compact grid

HTML:

```html
<div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-12">
  <article class="oc-media-card oc-media-card--compact">
    <div class="oc-media-thumb"><div class="oc-media-art"></div><span class="oc-media-thumb__duration">4:51</span></div>
    <div class="oc-media-card__body"><div class="oc-media-card__text"><h3 class="oc-media-card__title"><a href="#grid">Sourdough in 5 steps</a></h3><p class="oc-media-card__meta">1.2K views · 1 week ago</p></div></div>
  </article>
  <article class="oc-media-card oc-media-card--compact">
    <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--3"></div><span class="oc-media-thumb__badge oc-media-thumb__badge--live">LIVE</span></div>
    <div class="oc-media-card__body"><div class="oc-media-card__text"><h3 class="oc-media-card__title"><a href="#grid">Bakery Q&amp;A, live from the kitchen</a></h3><p class="oc-media-card__meta">310 watching</p></div></div>
  </article>
  <article class="oc-media-card oc-media-card--compact">
    <div class="oc-media-thumb is-watched"><div class="oc-media-art oc-media-art--6"></div><span class="oc-media-thumb__duration">11:20</span><progress class="oc-media-thumb__progress" value="100" max="100" aria-label="Watched">100%</progress></div>
    <div class="oc-media-card__body"><div class="oc-media-card__text"><h3 class="oc-media-card__title"><a href="#grid">Rye, spelt and the perfect crust</a></h3><p class="oc-media-card__meta">8.4K views · 1 month ago</p></div></div>
  </article>
</div>
```

React:

```tsx
import { CardGrid, MediaCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <CardGrid subgrid min="12rem" className="w-full">
      <MediaCard compact href="#grid" title="Sourdough in 5 steps" meta="1.2K views · 1 week ago" thumb={{ duration: "4:51" }} />
      <MediaCard compact href="#grid" title="Bakery Q&A, live from the kitchen" meta="310 watching" thumb={{ art: 3, badge: "LIVE", live: true }} />
      <MediaCard compact href="#grid" title="Rye, spelt and the perfect crust" meta="8.4K views · 1 month ago" thumb={{ art: 6, duration: "11:20", progress: 100, watched: true }} />
    </CardGrid>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMediaCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-12">
    <OcMediaCard compact href="#grid" title="Sourdough in 5 steps" meta="1.2K views · 1 week ago" :thumb="{ duration: '4:51' }" />
    <OcMediaCard compact href="#grid" title="Bakery Q&A, live from the kitchen" meta="310 watching" :thumb="{ art: 3, badge: 'LIVE', live: true }" />
    <OcMediaCard compact href="#grid" title="Rye, spelt and the perfect crust" meta="8.4K views · 1 month ago" :thumb="{ art: 6, duration: '11:20', progress: 100, watched: true }" />
  </div>
</template>
```

Blade:

```blade
<div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-12">
    <x-oc::media-card compact href="#grid" title="Sourdough in 5 steps" meta="1.2K views · 1 week ago" :thumb="['duration' => '4:51']" />
    <x-oc::media-card compact href="#grid" title="Bakery Q&A, live from the kitchen" meta="310 watching" :thumb="['art' => 3, 'badge' => 'LIVE', 'live' => true]" />
    <x-oc::media-card compact href="#grid" title="Rye, spelt and the perfect crust" meta="8.4K views · 1 month ago" :thumb="['art' => 6, 'duration' => '11:20', 'progress' => 100, 'watched' => true]" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MediaCardCompactGrid extends Component
{
    public array $videos = [
        ['title' => 'Sourdough in 5 steps', 'meta' => '1.2K views · 1 week ago', 'thumb' => ['duration' => '4:51']],
        ['title' => 'Bakery Q&A, live from the kitchen', 'meta' => '310 watching', 'thumb' => ['art' => 3, 'badge' => 'LIVE', 'live' => true]],
        ['title' => 'Rye, spelt and the perfect crust', 'meta' => '8.4K views · 1 month ago', 'thumb' => ['art' => 6, 'duration' => '11:20', 'progress' => 100, 'watched' => true]],
    ];

    public function render()
    {
        return view('livewire.media-card-compact-grid');
    }
}

{{-- resources/views/livewire/media-card-compact-grid.blade.php --}}
<div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-12">
    @foreach ($videos as $video)
        <x-oc::media-card compact href="#grid" :title="$video['title']" :meta="$video['meta']" :thumb="$video['thumb']" />
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-12">
      <article class="oc-media-card oc-media-card--compact">
        <div class="oc-media-thumb"><div class="oc-media-art"></div><span class="oc-media-thumb__duration">4:51</span></div>
        <div class="oc-media-card__body"><div class="oc-media-card__text"><h3 class="oc-media-card__title"><a href="#grid">Sourdough in 5 steps</a></h3><p class="oc-media-card__meta">1.2K views · 1 week ago</p></div></div>
      </article>
      <article class="oc-media-card oc-media-card--compact">
        <div class="oc-media-thumb"><div class="oc-media-art oc-media-art--3"></div><span class="oc-media-thumb__badge oc-media-thumb__badge--live">LIVE</span></div>
        <div class="oc-media-card__body"><div class="oc-media-card__text"><h3 class="oc-media-card__title"><a href="#grid">Bakery Q&amp;A, live from the kitchen</a></h3><p class="oc-media-card__meta">310 watching</p></div></div>
      </article>
      <article class="oc-media-card oc-media-card--compact">
        <div class="oc-media-thumb is-watched"><div class="oc-media-art oc-media-art--6"></div><span class="oc-media-thumb__duration">11:20</span><progress class="oc-media-thumb__progress" value="100" max="100" aria-label="Watched">100%</progress></div>
        <div class="oc-media-card__body"><div class="oc-media-card__text"><h3 class="oc-media-card__title"><a href="#grid">Rye, spelt and the perfect crust</a></h3><p class="oc-media-card__meta">8.4K views · 1 month ago</p></div></div>
      </article>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-card.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class | Description |
| --- | --- |
| `.oc-media-card` | Card; `--compact` |
| `.oc-media-card__body` | Avatar \| text \| menu row |
| `.oc-media-card__avatar` | Round avatar (img or initials) |
| `.oc-media-card__title > a` | Two-line title; the link covers the card |
| `.oc-media-card__meta` | Channel · views · date (links stay clickable) |
| `.oc-media-card__menu` | ⋮ button, opens a popover menu |

### Accessibility and keyboard

- One link per card (the title): screen readers hear the title once, not a separate "thumbnail" link. The focus ring is drawn around the whole card.
- The avatar is decorative (`aria-hidden`) when the channel name is in the meta line.
- The menu button needs an`aria-label`("More actions").Esccloses the popover menu.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { MediaCard } from "@birdycom/omniaui-react";
<MediaCard />
<!-- Vue -->
import { OcMediaCard } from "@birdycom/omniaui-vue";
<OcMediaCard />
<!-- Laravel Blade -->
<x-oc::media-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/media-card.json` (also in the npm package).

### React

#### `<MediaCard>`

`article.oc-media-card`.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `href` _required_ | `string` | Link of the title; it covers the whole card. |
| `meta` | `ReactNode` | "Channel · 24K views · 3 days ago". |
| `avatar` | `ReactNode` | Initials, an <img>, or any node. Leave out for no avatar. |
| `thumb` | `MediaThumbProps` | Props for the MediaThumb on top (src, duration, progress, …). |
| `menu` | `ReactNode` | Items of the ⋮ menu (`.oc-dropdown-item` elements). No menu button when empty. |
| `compact` | `boolean` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcMediaCard>`

Video feed card (same markup as snippets/media-card.html). Props: title, href (title link covers the card), meta, avatar (initials), thumb (props for OcMediaThumb), compact. Slots: avatar (replaces initials), meta, menu (dropdown items; shows the ⋮ button). Classes: .oc-media-card(--compact), __body, __avatar, __text, __title, __meta, __menu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `href` _required_ | `string` | — |  |
| `meta` | `string` | — |  |
| `avatar` | `string` | — |  |
| `thumb` | `Record<string, unknown>` | — |  |
| `compact` | `boolean` | — |  |

| Slot |
| --- |
| `avatar` |
| `meta` |
| `menu` |

### Blade

#### `<x-oc::media-card>`

| Prop | Default |
| --- | --- |
| `title` | — |
| `href` | `null` |
| `meta` | `null` |
| `avatar` | `null` |
| `thumb` | `[]` |
| `compact` | `false` |
| `id` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`line-clamp`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-clamp) | ◐ 6 | ◐ 79 | ◐ 68 | ◐ 5 | ◐ 15 | ◐ 18 | ◐ 68 | ◐ 4.2 | ◐ 1.0 | ◐ 14 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |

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
- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: line-clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/line-clamp), [MDN: popover](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/popover).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-card.css` | Styles |
| `packages/ui/snippets/media-card.html` | Markup |
| `packages/react/src/components/MediaCard.tsx` · `packages/vue/src/components/OcMediaCard.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/media-card.blade.php` | `<x-oc::media-card>` |
