# Fly in

Source: https://omniaui.eu/ui/components/fly-in (version 0.19.11)

Cards that fly in when they scroll into view: each card starts from the middle of its row, a little lower, smaller and tilted, and lands in its place. `fly.js` measures the row and marks the cards; without it, or with _reduce motion_, the cards simply stand in their place. The lift of a product card on hover uses `translate`, so it keeps working after the fly-in. [All components](../components.md).

## Examples

HTML and CSS, with a small script. The markup is also available as the snippet `packages/ui/snippets/fly-in.html`.

### Product cards

#### Fly in - product cards

HTML:

```html
<div class="oc-card-grid oc-card-grid--subgrid inline-size-full oc-card-grid--tracks-auto-auto-1fr-auto">
  <a class="oc-product-card oc-reveal--fly oc-accent--blue" href="#product-1">
    <h3 class="oc-product-card__name">Product 1</h3>
    <p class="oc-product-card__tagline">Plan every shift</p>
    <p class="oc-product-card__summary">Schedules and leave in one view.</p>
    <span class="oc-product-card__more">Read more</span>
  </a>
  <a class="oc-product-card oc-reveal--fly oc-accent--green" href="#product-2">
    <h3 class="oc-product-card__name">Product 2 <span class="oc-product-card__badge oc-pill oc-pill--accent">New</span></h3>
    <p class="oc-product-card__tagline">Quotes in minutes</p>
    <p class="oc-product-card__summary">From quote to invoice without typing twice.</p>
    <span class="oc-product-card__more">Read more</span>
  </a>
  <a class="oc-product-card oc-reveal--fly oc-accent--violet" href="#product-3">
    <h3 class="oc-product-card__name">Product 3</h3>
    <p class="oc-product-card__tagline">Your shop online</p>
    <p class="oc-product-card__summary">Products, stock and orders in one place.</p>
    <span class="oc-product-card__more">Read more</span>
  </a>
</div>
```

React:

```tsx
import { CardGrid, ProductCard } from "@birdycom/omniaui-react";

export function Example() {
  // fly: the card flies in from the middle of its row when it scrolls into view (fly.js runs inside the component).
  // subgrid: names, taglines, summaries and links line up in every card of a row.
  return (
    <CardGrid subgrid tracks="auto auto 1fr auto" className="inline-size-full">
      <ProductCard fly accent="blue" href="#product-1" name="Product 1" tagline="Plan every shift" more="Read more">
        Schedules and leave in one view.
      </ProductCard>
      <ProductCard fly accent="green" href="#product-2" name="Product 2" badge="New" tagline="Quotes in minutes" more="Read more">
        From quote to invoice without typing twice.
      </ProductCard>
      <ProductCard fly accent="violet" href="#product-3" name="Product 3" tagline="Your shop online" more="Read more">
        Products, stock and orders in one place.
      </ProductCard>
    </CardGrid>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCardGrid, OcProductCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- fly: the card flies in from the middle of its row when it scrolls into view (fly.js runs inside the component). -->
  <OcCardGrid subgrid tracks="auto auto 1fr auto" class="inline-size-full">
    <OcProductCard fly accent="blue" href="#product-1" name="Product 1" tagline="Plan every shift" more="Read more">
      Schedules and leave in one view.
    </OcProductCard>
    <OcProductCard fly accent="green" href="#product-2" name="Product 2" badge="New" tagline="Quotes in minutes" more="Read more">
      From quote to invoice without typing twice.
    </OcProductCard>
    <OcProductCard fly accent="violet" href="#product-3" name="Product 3" tagline="Your shop online" more="Read more">
      Products, stock and orders in one place.
    </OcProductCard>
  </OcCardGrid>
</template>
```

Blade:

```blade
{{-- fly: load fly.js (npx omniaui copy-js fly) and the cards fly in from the middle of their row. --}}
<x-oc::card.grid subgrid tracks="auto auto 1fr auto" class="inline-size-full">
  <x-oc::product-card fly accent="blue" href="#product-1" name="Product 1" tagline="Plan every shift" more="Read more">
    Schedules and leave in one view.
  </x-oc::product-card>
  <x-oc::product-card fly accent="green" href="#product-2" name="Product 2" badge="New" tagline="Quotes in minutes" more="Read more">
    From quote to invoice without typing twice.
  </x-oc::product-card>
  <x-oc::product-card fly accent="violet" href="#product-3" name="Product 3" tagline="Your shop online" more="Read more">
    Products, stock and orders in one place.
  </x-oc::product-card>
</x-oc::card.grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FlyInProductCards extends Component
{
    /** @var list<array{name: string, accent: string, tagline: string, summary: string, badge?: string}> */
    public array $products = [
        ['name' => 'Product 1', 'accent' => 'blue', 'tagline' => 'Plan every shift', 'summary' => 'Schedules and leave in one view.'],
        ['name' => 'Product 2', 'accent' => 'green', 'tagline' => 'Quotes in minutes', 'summary' => 'From quote to invoice without typing twice.', 'badge' => 'New'],
        ['name' => 'Product 3', 'accent' => 'violet', 'tagline' => 'Your shop online', 'summary' => 'Products, stock and orders in one place.'],
    ];

    public function render()
    {
        return view('livewire.fly-in-product-cards');
    }
}

{{-- resources/views/livewire/fly-in-product-cards.blade.php --}}
<x-oc::card.grid subgrid tracks="auto auto 1fr auto" class="inline-size-full">
    {{-- fly: load fly.js (npx omniaui copy-js fly) and the cards fly in from the middle of their row. --}}
    @foreach ($products as $product)
        <x-oc::product-card wire:key="product-{{ $loop->index }}" fly :accent="$product['accent']" href="#product-{{ $loop->iteration }}"
            :name="$product['name']" :badge="$product['badge'] ?? null" :tagline="$product['tagline']" :summary="$product['summary']" more="Read more" />
    @endforeach
</x-oc::card.grid>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--subgrid inline-size-full oc-card-grid--tracks-auto-auto-1fr-auto">
      <a class="oc-product-card oc-reveal--fly oc-accent--blue" href="#product-1">
        <h3 class="oc-product-card__name">Product 1</h3>
        <p class="oc-product-card__tagline">Plan every shift</p>
        <p class="oc-product-card__summary">Schedules and leave in one view.</p>
        <span class="oc-product-card__more">Read more</span>
      </a>
      <a class="oc-product-card oc-reveal--fly oc-accent--green" href="#product-2">
        <h3 class="oc-product-card__name">Product 2 <span class="oc-product-card__badge oc-pill oc-pill--accent">New</span></h3>
        <p class="oc-product-card__tagline">Quotes in minutes</p>
        <p class="oc-product-card__summary">From quote to invoice without typing twice.</p>
        <span class="oc-product-card__more">Read more</span>
      </a>
      <a class="oc-product-card oc-reveal--fly oc-accent--violet" href="#product-3">
        <h3 class="oc-product-card__name">Product 3</h3>
        <p class="oc-product-card__tagline">Your shop online</p>
        <p class="oc-product-card__summary">Products, stock and orders in one place.</p>
        <span class="oc-product-card__more">Read more</span>
      </a>
    </div>
    """
}
```

### Per column, both ways

`--oc-fly-step: 45px` starts each card 45px per column from the middle, `--oc-fly-stagger: 90ms` lands the row from left to right, and `data-oc-fly-repeat` lets the cards fly out again when they leave the view.

#### Fly in - per column, both ways

HTML:

```html
<div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--step-45 oc-fly--stagger-90" data-oc-fly-repeat="">
  <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Plan</h3><p class="oc-feature-card__text">Listen first.</p></article>
  <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Build</h3><p class="oc-feature-card__text">Short iterations.</p></article>
  <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Support</h3><p class="oc-feature-card__text">For years.</p></article>
</div>
```

React:

```tsx
import { FeatureCard } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div className="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--step-45 oc-fly--stagger-90" data-oc-fly-repeat="">
      <FeatureCard className="oc-reveal--fly" title="Plan">Listen first.</FeatureCard>
      <FeatureCard className="oc-reveal--fly" title="Build">Short iterations.</FeatureCard>
      <FeatureCard className="oc-reveal--fly" title="Support">For years.</FeatureCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFeatureCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--step-45 oc-fly--stagger-90" data-oc-fly-repeat>
    <OcFeatureCard class="oc-reveal--fly" title="Plan">Listen first.</OcFeatureCard>
    <OcFeatureCard class="oc-reveal--fly" title="Build">Short iterations.</OcFeatureCard>
    <OcFeatureCard class="oc-reveal--fly" title="Support">For years.</OcFeatureCard>
  </div>
</template>
```

Blade:

```blade
<div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--step-45 oc-fly--stagger-90" data-oc-fly-repeat>
    <x-oc::feature-card class="oc-reveal--fly" title="Plan">Listen first.</x-oc::feature-card>
    <x-oc::feature-card class="oc-reveal--fly" title="Build">Short iterations.</x-oc::feature-card>
    <x-oc::feature-card class="oc-reveal--fly" title="Support">For years.</x-oc::feature-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FlyInPerColumnBothWays extends Component
{
    public function render()
    {
        return view('livewire.fly-in-per-column-both-ways');
    }
}

{{-- resources/views/livewire/fly-in-per-column-both-ways.blade.php --}}
<div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--step-45 oc-fly--stagger-90" data-oc-fly-repeat>
    <x-oc::feature-card class="oc-reveal--fly" title="Plan">Listen first.</x-oc::feature-card>
    <x-oc::feature-card class="oc-reveal--fly" title="Build">Short iterations.</x-oc::feature-card>
    <x-oc::feature-card class="oc-reveal--fly" title="Support">For years.</x-oc::feature-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--step-45 oc-fly--stagger-90" data-oc-fly-repeat="">
      <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Plan</h3><p class="oc-feature-card__text">Listen first.</p></article>
      <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Build</h3><p class="oc-feature-card__text">Short iterations.</p></article>
      <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Support</h3><p class="oc-feature-card__text">For years.</p></article>
    </div>
    """
}
```

### Random timing, later trigger

`data-oc-fly-random="900"` lets every card come and go on its own, with a new random delay (up to 900ms) and start offset each time. `data-oc-fly-trigger="25"` waits until a card is a quarter into the view, and `--oc-fly-rise` / `--oc-fly-blur` give a softer landing.

#### Fly in - random timing

HTML:

```html
<div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--blur-8 oc-fly--rise-110" data-oc-fly-random="900" data-oc-fly-trigger="25" data-oc-fly-repeat="">
  <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Customer 1</h3><p class="oc-feature-card__text">Onboarded in a week.</p></article>
  <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Customer 2</h3><p class="oc-feature-card__text">Two teams, one planning.</p></article>
  <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Customer 3</h3><p class="oc-feature-card__text">Quotes in minutes.</p></article>
  <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Customer 4</h3><p class="oc-feature-card__text">Stock always right.</p></article>
</div>
```

React:

```tsx
import { FeatureCard } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div
      className="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--blur-8 oc-fly--rise-110"
      data-oc-fly-random="900"
      data-oc-fly-trigger="25"
      data-oc-fly-repeat=""
    >
      <FeatureCard className="oc-reveal--fly" title="Customer 1">Onboarded in a week.</FeatureCard>
      <FeatureCard className="oc-reveal--fly" title="Customer 2">Two teams, one planning.</FeatureCard>
      <FeatureCard className="oc-reveal--fly" title="Customer 3">Quotes in minutes.</FeatureCard>
      <FeatureCard className="oc-reveal--fly" title="Customer 4">Stock always right.</FeatureCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFeatureCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--blur-8 oc-fly--rise-110" data-oc-fly-random="900" data-oc-fly-trigger="25" data-oc-fly-repeat>
    <OcFeatureCard class="oc-reveal--fly" title="Customer 1">Onboarded in a week.</OcFeatureCard>
    <OcFeatureCard class="oc-reveal--fly" title="Customer 2">Two teams, one planning.</OcFeatureCard>
    <OcFeatureCard class="oc-reveal--fly" title="Customer 3">Quotes in minutes.</OcFeatureCard>
    <OcFeatureCard class="oc-reveal--fly" title="Customer 4">Stock always right.</OcFeatureCard>
  </div>
</template>
```

Blade:

```blade
<div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--blur-8 oc-fly--rise-110" data-oc-fly-random="900" data-oc-fly-trigger="25" data-oc-fly-repeat>
    <x-oc::feature-card class="oc-reveal--fly" title="Customer 1">Onboarded in a week.</x-oc::feature-card>
    <x-oc::feature-card class="oc-reveal--fly" title="Customer 2">Two teams, one planning.</x-oc::feature-card>
    <x-oc::feature-card class="oc-reveal--fly" title="Customer 3">Quotes in minutes.</x-oc::feature-card>
    <x-oc::feature-card class="oc-reveal--fly" title="Customer 4">Stock always right.</x-oc::feature-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FlyInRandomTiming extends Component
{
    public array $stories = [
        'Customer 1' => 'Onboarded in a week.',
        'Customer 2' => 'Two teams, one planning.',
        'Customer 3' => 'Quotes in minutes.',
        'Customer 4' => 'Stock always right.',
    ];

    public function render()
    {
        return view('livewire.fly-in-random-timing');
    }
}

{{-- resources/views/livewire/fly-in-random-timing.blade.php --}}
<div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--blur-8 oc-fly--rise-110" data-oc-fly-random="900" data-oc-fly-trigger="25" data-oc-fly-repeat>
    @foreach ($stories as $customer => $story)
        <x-oc::feature-card class="oc-reveal--fly" :title="$customer">{{ $story }}</x-oc::feature-card>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--fit inline-size-full oc-fly--blur-8 oc-fly--rise-110" data-oc-fly-random="900" data-oc-fly-trigger="25" data-oc-fly-repeat="">
      <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Customer 1</h3><p class="oc-feature-card__text">Onboarded in a week.</p></article>
      <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Customer 2</h3><p class="oc-feature-card__text">Two teams, one planning.</p></article>
      <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Customer 3</h3><p class="oc-feature-card__text">Quotes in minutes.</p></article>
      <article class="oc-feature-card oc-reveal--fly"><h3 class="oc-feature-card__title">Customer 4</h3><p class="oc-feature-card__text">Stock always right.</p></article>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-reveal--fly` | A card that flies in. Hidden only while `html.oc-fly-ready` is set (by `fly.js`) and the card is not yet `.is-visible`. |
| `--oc-fly-x` | Start offset from the middle of the row; `fly.js` sets it per card. |
| `.is-visible` | Added by `fly.js` when the card comes into view; the card flies to its place. |
| `.oc-product-card__badge` | A small New label after the name of a product card (with `.oc-pill`). |
| `initFly(scope)` | Exported from `@birdycom/omniaui/fly.js`; returns a function that stops watching. |
| `--oc-fly-step` | Start offset per column from the middle of the row (e.g. 45px) instead of the full distance. |
| `--oc-fly-stagger` | Delay per column (e.g. 90ms): fly.js sets `--oc-fly-delay` on each card. |
| `data-oc-fly-repeat` | On the grid or a card: fly out again when leaving the view, in both scroll directions. |
| `data-oc-fly-random` | On the grid or a card: every card comes and goes on its own, with a new random delay and start offset each time, instead of row by row. The value is the longest delay in ms (default 700). |
| `data-oc-fly-trigger` | How far a card must scroll into view before it flies in: % of the view from the bottom (default 10; 25 = you scroll a bit further first). |
| `--oc-fly-duration / --oc-fly-fade / --oc-fly-ease` | Timing of the movement (0.9s), of the fade (0.6s) and the easing curve. |
| `--oc-fly-rise / --oc-fly-blur` | Start lower (70px) and blurred (0px): e.g. 110px and 8px for a softer landing. |

Scroll the page to see the cards fly in again after a reload. The cards of one grid start from the middle of that grid.

Script: `npx omniaui copy-js fly` puts `oc-fly.js` in `public/js`; load it with `<script type="module" src="/js/oc-fly.js"></script>`.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/fly-in.json` (also in the npm package).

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

#### `<ProductCard>`

`.oc-product-card`: product or service card with a hover lift and an accent glow; optional fly-in.

| Prop | Type | Description |
| --- | --- | --- |
| `name` _required_ | `ReactNode` |  |
| `href` | `string` | The card is a link (<a>); without it an <article>. |
| `tagline` | `ReactNode` | Short line in the accent color under the name. |
| `summary` | `ReactNode` | Muted text; children are used when this is left out. |
| `more` | `ReactNode` | "Read more" line with an arrow at the bottom; leave out for none. |
| `badge` | `ReactNode` | A small label after the name ("New"), `.oc-product-card__badge.oc-pill.oc-pill--accent`. |
| `accent` | `string` | Accent preset (blue, green, violet …): `oc-accent--{accent}`. |
| `top` | `ReactNode` | Row above the name (`__top`): a product mark, a tile or a status pill. |
| `headingLevel` | `2 \| 3 \| 4` | Heading level of the name (default 3). |
| `fly` | `boolean` | Fly in from the middle of its row when it scrolls into view (`.oc-reveal--fly`, started with fly.js). |
| `flyX` | `string` | Own start offset of the fly-in ("-120px"); fly.js sets one per card when left out. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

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

#### `<OcProductCard>`

Product or service card with a hover lift and an accent glow (the product cards of snippets/fly-in.html). Props: name, href (a link; else an article), tagline, summary (or the default slot), more, badge ("New"), accent, headingLevel, fly (.oc-reveal--fly, started with fly.js), flyX (own --oc-fly-x). Slot: top (row above the name).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` _required_ | `string` | — |  |
| `href` | `string` | — |  |
| `tagline` | `string` | — |  |
| `summary` | `string` | — |  |
| `more` | `string` | — |  |
| `badge` | `string` | — |  |
| `accent` | `string` | — |  |
| `headingLevel` | `2 \| 3 \| 4` | `3` |  |
| `fly` | `boolean` | — |  |
| `flyX` | `string` | — |  |

| Slot |
| --- |
| `top` |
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
| `packages/ui/snippets/fly-in.html` | Copy-paste markup |
