# Feature card

Source: https://omniaui.eu/ui/components/feature-card (version 0.19.11)

The cards a company site uses everywhere: a service or a feature with an icon tile, a title and a short text and a quiet hover, and a card that is a whole link (an agent, a tool, a document) with a _more_ line that moves on hover. Put them in an `.oc-card-grid`; `--oc-card-min` sets how wide a column must be. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/feature-card.html`.

### Services

#### Feature card - services

HTML:

```html
<div class="oc-card-grid inline-size-full oc-card-grid--min-15.5">
  <article class="oc-feature-card">
    <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><iconify-icon icon="mdi:application-outline"></iconify-icon></span>
    <h3 class="oc-feature-card__title">Business apps</h3>
    <p class="oc-feature-card__text">Software built around how your company works.</p>
  </article>
  <article class="oc-feature-card">
    <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><iconify-icon icon="mdi:web"></iconify-icon></span>
    <h3 class="oc-feature-card__title">Websites</h3>
    <p class="oc-feature-card__text">Fast sites you can edit yourself.</p>
  </article>
  <article class="oc-feature-card">
    <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><iconify-icon icon="mdi:laptop"></iconify-icon></span>
    <h3 class="oc-feature-card__title">Hardware</h3>
    <p class="oc-feature-card__text">Computers, screens and networks, installed on site.</p>
  </article>
  <article class="oc-feature-card">
    <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><iconify-icon icon="mdi:headset"></iconify-icon></span>
    <h3 class="oc-feature-card__title">Support</h3>
    <p class="oc-feature-card__text">One point of contact for every question.</p>
  </article>
</div>
```

React:

```tsx
import type { CSSProperties } from "react";

<div className="oc-card-grid inline-size-full oc-card-grid--min-15.5">
  <FeatureCard icon="mdi:application-outline" title="Business apps">Software built around how your company works.</FeatureCard>
  <FeatureCard icon="mdi:web" title="Websites">Fast sites you can edit yourself.</FeatureCard>
  <FeatureCard icon="mdi:laptop" title="Hardware">Computers, screens and networks, installed on site.</FeatureCard>
  <FeatureCard icon="mdi:headset" title="Support">One point of contact for every question.</FeatureCard>
</div>
```

Vue:

```vue
<div class="oc-card-grid inline-size-full oc-card-grid--min-15.5">
  <OcFeatureCard icon="mdi:application-outline" title="Business apps">Software built around how your company works.</OcFeatureCard>
  <OcFeatureCard icon="mdi:web" title="Websites">Fast sites you can edit yourself.</OcFeatureCard>
  <OcFeatureCard icon="mdi:laptop" title="Hardware">Computers, screens and networks, installed on site.</OcFeatureCard>
  <OcFeatureCard icon="mdi:headset" title="Support">One point of contact for every question.</OcFeatureCard>
</div>
```

Blade:

```blade
<div class="oc-card-grid inline-size-full oc-card-grid--min-15.5">
    <x-oc::feature-card icon="mdi:application-outline" title="Business apps">Software built around how your company works.</x-oc::feature-card>
    <x-oc::feature-card icon="mdi:web" title="Websites">Fast sites you can edit yourself.</x-oc::feature-card>
    <x-oc::feature-card icon="mdi:laptop" title="Hardware">Computers, screens and networks, installed on site.</x-oc::feature-card>
    <x-oc::feature-card icon="mdi:headset" title="Support">One point of contact for every question.</x-oc::feature-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Services extends Component
{
    /** @var list<array{icon: string, title: string, text: string}> */
    public array $services = [
        ['icon' => 'mdi:application-outline', 'title' => 'Business apps', 'text' => 'Software built around how your company works.'],
        ['icon' => 'mdi:web', 'title' => 'Websites', 'text' => 'Fast sites you can edit yourself.'],
        ['icon' => 'mdi:laptop', 'title' => 'Hardware', 'text' => 'Computers, screens and networks, installed on site.'],
        ['icon' => 'mdi:headset', 'title' => 'Support', 'text' => 'One point of contact for every question.'],
    ];

    public function render()
    {
        return view('livewire.services');
    }
}

{{-- resources/views/livewire/services.blade.php --}}
<div class="oc-card-grid inline-size-full oc-card-grid--min-15.5">
    @foreach ($services as $service)
        <x-oc::feature-card :icon="$service['icon']" :title="$service['title']">{{ $service['text'] }}</x-oc::feature-card>
    @endforeach
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:application-outline mdi:headset mdi:laptop mdi:web --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid inline-size-full oc-card-grid--min-15.5">
      <article class="oc-feature-card">
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">${my_app.icons.webicon("mdi:application-outline")}</span>
        <h3 class="oc-feature-card__title">Business apps</h3>
        <p class="oc-feature-card__text">Software built around how your company works.</p>
      </article>
      <article class="oc-feature-card">
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">${my_app.icons.webicon("mdi:web")}</span>
        <h3 class="oc-feature-card__title">Websites</h3>
        <p class="oc-feature-card__text">Fast sites you can edit yourself.</p>
      </article>
      <article class="oc-feature-card">
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">${my_app.icons.webicon("mdi:laptop")}</span>
        <h3 class="oc-feature-card__title">Hardware</h3>
        <p class="oc-feature-card__text">Computers, screens and networks, installed on site.</p>
      </article>
      <article class="oc-feature-card">
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">${my_app.icons.webicon("mdi:headset")}</span>
        <h3 class="oc-feature-card__title">Support</h3>
        <p class="oc-feature-card__text">One point of contact for every question.</p>
      </article>
    </div>
    """
}
```

### Link cards

#### Feature card - link cards

HTML:

```html
<div class="oc-card-grid inline-size-full oc-card-grid--min-16">
  <a class="oc-link-card oc-accent--violet" href="#agent-1">
    <span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true"><iconify-icon icon="mdi:robot-outline"></iconify-icon></span>
    <span class="oc-link-card__title">Agent 1</span>
    <span class="oc-link-card__text">Answers questions about your own documents.</span>
    <span class="oc-link-card__more">Read more</span>
  </a>
  <a class="oc-link-card oc-accent--violet" href="#agent-2">
    <span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true"><iconify-icon icon="mdi:file-search-outline"></iconify-icon></span>
    <span class="oc-link-card__title">Agent 2</span>
    <span class="oc-link-card__text">Reads incoming invoices and fills in the booking.</span>
    <span class="oc-link-card__more">Read more</span>
  </a>
</div>
```

React:

```tsx
import type { CSSProperties } from "react";

<div className="oc-card-grid inline-size-full oc-card-grid--min-16">
  <LinkCard href="#agent-1" accent="violet" icon="mdi:robot-outline" title="Agent 1" more="Read more">Answers questions about your own documents.</LinkCard>
  <LinkCard href="#agent-2" accent="violet" icon="mdi:file-search-outline" title="Agent 2" more="Read more">Reads incoming invoices and fills in the booking.</LinkCard>
</div>
```

Vue:

```vue
<div class="oc-card-grid inline-size-full oc-card-grid--min-16">
  <OcLinkCard href="#agent-1" accent="violet" icon="mdi:robot-outline" title="Agent 1" more="Read more">Answers questions about your own documents.</OcLinkCard>
  <OcLinkCard href="#agent-2" accent="violet" icon="mdi:file-search-outline" title="Agent 2" more="Read more">Reads incoming invoices and fills in the booking.</OcLinkCard>
</div>
```

Blade:

```blade
<div class="oc-card-grid inline-size-full oc-card-grid--min-16">
    <x-oc::link-card href="#agent-1" accent="violet" icon="mdi:robot-outline" title="Agent 1" more="Read more">Answers questions about your own documents.</x-oc::link-card>
    <x-oc::link-card href="#agent-2" accent="violet" icon="mdi:file-search-outline" title="Agent 2" more="Read more">Reads incoming invoices and fills in the booking.</x-oc::link-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AgentLinks extends Component
{
    /** @var list<array{href: string, icon: string, title: string, text: string}> */
    public array $agents = [
        ['href' => '#agent-1', 'icon' => 'mdi:robot-outline', 'title' => 'Agent 1', 'text' => 'Answers questions about your own documents.'],
        ['href' => '#agent-2', 'icon' => 'mdi:file-search-outline', 'title' => 'Agent 2', 'text' => 'Reads incoming invoices and fills in the booking.'],
    ];

    public function render()
    {
        return view('livewire.agent-links');
    }
}

{{-- resources/views/livewire/agent-links.blade.php --}}
<div class="oc-card-grid inline-size-full oc-card-grid--min-16">
    @foreach ($agents as $agent)
        <x-oc::link-card :href="$agent['href']" accent="violet" :icon="$agent['icon']" :title="$agent['title']" more="Read more">{{ $agent['text'] }}</x-oc::link-card>
    @endforeach
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:file-search-outline mdi:robot-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid inline-size-full oc-card-grid--min-16">
      <a class="oc-link-card oc-accent--violet" href="#agent-1">
        <span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true">${my_app.icons.webicon("mdi:robot-outline")}</span>
        <span class="oc-link-card__title">Agent 1</span>
        <span class="oc-link-card__text">Answers questions about your own documents.</span>
        <span class="oc-link-card__more">Read more</span>
      </a>
      <a class="oc-link-card oc-accent--violet" href="#agent-2">
        <span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true">${my_app.icons.webicon("mdi:file-search-outline")}</span>
        <span class="oc-link-card__title">Agent 2</span>
        <span class="oc-link-card__text">Reads incoming invoices and fills in the booking.</span>
        <span class="oc-link-card__more">Read more</span>
      </a>
    </div>
    """
}
```

### Brand chips

#### Feature card - brand chips

HTML:

```html
<div class="gap-1 grid">
  <ul class="oc-tag-list oc-tag-list--neutral oc-tag-list--lg" aria-label="Brands we work with">
    <li>Brand 1</li><li>Brand 2</li><li>Brand 3</li><li>Brand 4</li><li>Brand 5</li>
  </ul>
  <p class="oc-note oc-note--flush">Other brands on request.</p>
</div>
```

React:

```tsx
import { TagList } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-1 grid">
      <TagList neutral size="lg" aria-label="Brands we work with" items={["Brand 1", "Brand 2", "Brand 3", "Brand 4", "Brand 5"]} />
      <p className="oc-note oc-note--flush">Other brands on request.</p>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTagList } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-1 grid">
    <OcTagList neutral size="lg" aria-label="Brands we work with" :items="['Brand 1', 'Brand 2', 'Brand 3', 'Brand 4', 'Brand 5']" />
    <p class="oc-note oc-note--flush">Other brands on request.</p>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid">
    <x-oc::tag-list neutral size="lg" aria-label="Brands we work with" :items="['Brand 1', 'Brand 2', 'Brand 3', 'Brand 4', 'Brand 5']" />
    <p class="oc-note oc-note--flush">Other brands on request.</p>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrandChips extends Component
{
    /** @var list<string> */
    public array $brands = ['Brand 1', 'Brand 2', 'Brand 3', 'Brand 4', 'Brand 5'];

    public function render()
    {
        return view('livewire.brand-chips');
    }
}

{{-- resources/views/livewire/brand-chips.blade.php --}}
<div class="gap-1 grid">
    <x-oc::tag-list neutral size="lg" aria-label="Brands we work with" :items="$brands" />
    <p class="oc-note oc-note--flush">Other brands on request.</p>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid">
      <ul class="oc-tag-list oc-tag-list--neutral oc-tag-list--lg" aria-label="Brands we work with">
        <li>Brand 1</li><li>Brand 2</li><li>Brand 3</li><li>Brand 4</li><li>Brand 5</li>
      </ul>
      <p class="oc-note oc-note--flush">Other brands on request.</p>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-feature-card` | Card: tile, title, text; surface background, the border turns strong on hover. |
| `.oc-feature-card__title / __text` | Title (display font, 1.2rem) and muted text. |
| `.oc-link-card` | A card that is an `<a>`: `__title`, `__text`, `__more` (arrow moves on hover); the border takes the accent color on hover (`.oc-accent--violet` …). |
| `.oc-card-grid` | Auto-fill grid; `--oc-card-min` is the minimum column width (17rem), `--oc-card-gap` the gap. |
| `.oc-card-grid--wide` | Wide cards (projects): from 32rem, three in a row from 1280px. |
| `.oc-tag-list--neutral / --lg` | Chips without the accent color / larger chips in the display font (a strip of brand names). |
| `.oc-card-grid--scroll` | On a phone (below 40rem) the cards form one row that scrolls sideways with scroll snap, instead of a long stack. `--oc-card-scroll-width` (80%) is the width of a card. |
| `.oc-card-grid--fit` | The cards stretch over the full width when there are fewer than fit in a row (auto-fit). |
| `--oc-link-card-hover` | Hover color of a link card on its own, so the tile keeps its color (instead of an accent preset on the card). |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { FeatureCard } from "@birdycom/omniaui-react";
<FeatureCard />
<!-- Vue -->
import { OcFeatureCard } from "@birdycom/omniaui-vue";
<OcFeatureCard />
<!-- Laravel Blade -->
<x-oc::feature-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/feature-card.json` (also in the npm package).

### React

#### `<FeatureCard>`

Service or feature card (`.oc-feature-card`): tile, title, text (children).

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `icon` | `ReactNode` | Icon in the tile: a webicon name ("mdi:rocket-launch-outline", drawn as inline SVG), an <Icon> or any node. |
| `accent` | `string` | Accent preset of the tile (green, violet …). |
| `headingLevel` | `2 \| 3 \| 4` | Heading level of the title (default 3). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

#### `<LinkCard>`

A card that is a whole link (`.oc-link-card`): tile, title, text (children), more.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `icon` | `ReactNode` |  |
| `accent` | `string` | Accent preset: the tile and the hover border (violet …). |
| `more` | `ReactNode` | The "more" line with an arrow. |

Also accepts the attributes of `Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "title">`.

#### `<TagList>`

`ul.oc-tag-list`: a wrapping row of rounded chips (tech stack, brands, skills).

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `ReactNode[]` | One chip per entry; or pass your own <li> elements as children. |
| `neutral` | `boolean` | Chips without the accent color (`--neutral`). |
| `size` | `"md" \| "lg"` | Larger chips in the display font (`--lg`), e.g. a strip of brand names. |

Also accepts the attributes of `HTMLAttributes<HTMLUListElement>`.

### Vue

#### `<OcFeatureCard>`

Service or feature card (snippets/feature-card.html). icon = webicon name; slots: default (text), icon.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `icon` | `string` | — |  |
| `accent` | `string` | — |  |
| `headingLevel` | `2 \| 3 \| 4` | `3` |  |

| Slot |
| --- |
| `icon` |
| `default` |

#### `<OcLinkCard>`

A card that is a whole link (snippets/feature-card.html). icon = webicon name; slots: default (text), icon.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `href` _required_ | `string` | — |  |
| `icon` | `string` | — |  |
| `accent` | `string` | — |  |
| `more` | `string` | — |  |

| Slot |
| --- |
| `icon` |
| `default` |

#### `<OcTagList>`

Wrapping row of rounded chips (tech stack, brands). Props: items, neutral, size (md|lg). Classes: .oc-tag-list(--neutral/--lg)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | `() => []` |  |
| `neutral` | `boolean` | — |  |
| `size` | `'md' \| 'lg'` | `'md'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::feature-card>`

| Prop | Default |
| --- | --- |
| `title` | `''` |
| `icon` | `null` |
| `accent` | `null` |
| `level` | `3` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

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
| `packages/ui/snippets/feature-card.html` | Copy-paste markup |
| `packages/react/src/components/FeatureCard.tsx` / `packages/vue/src/components/OcFeatureCard.vue` | Wrappers |
| `resources/views/components/feature-card.blade.php` | Laravel: `<x-oc::feature-card>` |
