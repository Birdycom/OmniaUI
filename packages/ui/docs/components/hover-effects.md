# Hover effects

Source: https://omniaui.eu/ui/components/hover-effects (version 0.19.11)

One class on any card (`.oc-card`, feature, link, product, price, project …) chooses its hover effect. All effects share one smooth curve, and a lifted card keeps its hover area, so it does not bounce at the bottom edge. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/hover-effects.html`.

### Four effects

#### Hover effects - four effects

HTML:

```html
<article class="oc-feature-card oc-hover-lift"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--blue" aria-hidden="true"><iconify-icon icon="mdi:arrow-up-bold-outline"></iconify-icon></span><h3 class="oc-feature-card__title">Lift</h3><p class="oc-feature-card__text">For cards that are links: they come up to meet the pointer.</p></article>

<article class="oc-feature-card oc-hover-grow"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true"><iconify-icon icon="mdi:arrow-expand"></iconify-icon></span><h3 class="oc-feature-card__title">Grow</h3><p class="oc-feature-card__text">For tiles in a tight grid, where there is no room to move up.</p></article>

<article class="oc-feature-card oc-hover-glow oc-accent--violet"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true"><iconify-icon icon="mdi:white-balance-sunny"></iconify-icon></span><h3 class="oc-feature-card__title">Glow</h3><p class="oc-feature-card__text">For a calm page: no movement, only light.</p></article>

<article class="oc-feature-card oc-hover-none"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--cyan" aria-hidden="true"><iconify-icon icon="mdi:pause-circle-outline"></iconify-icon></span><h3 class="oc-feature-card__title">None</h3><p class="oc-feature-card__text">For cards that only show information.</p></article>
```

React:

```tsx
import { FeatureCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <FeatureCard className="oc-hover-lift" icon="mdi:arrow-up-bold-outline" accent="blue" title="Lift">For cards that are links: they come up to meet the pointer.</FeatureCard>
      <FeatureCard className="oc-hover-grow" icon="mdi:arrow-expand" accent="green" title="Grow">For tiles in a tight grid, where there is no room to move up.</FeatureCard>
      <FeatureCard className="oc-hover-glow oc-accent--violet" icon="mdi:white-balance-sunny" accent="violet" title="Glow">For a calm page: no movement, only light.</FeatureCard>
      <FeatureCard className="oc-hover-none" icon="mdi:pause-circle-outline" accent="cyan" title="None">For cards that only show information.</FeatureCard>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFeatureCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcFeatureCard class="oc-hover-lift" icon="mdi:arrow-up-bold-outline" accent="blue" title="Lift">For cards that are links: they come up to meet the pointer.</OcFeatureCard>
  <OcFeatureCard class="oc-hover-grow" icon="mdi:arrow-expand" accent="green" title="Grow">For tiles in a tight grid, where there is no room to move up.</OcFeatureCard>
  <OcFeatureCard class="oc-hover-glow oc-accent--violet" icon="mdi:white-balance-sunny" accent="violet" title="Glow">For a calm page: no movement, only light.</OcFeatureCard>
  <OcFeatureCard class="oc-hover-none" icon="mdi:pause-circle-outline" accent="cyan" title="None">For cards that only show information.</OcFeatureCard>
</template>
```

Blade:

```blade
<x-oc::feature-card class="oc-hover-lift" icon="mdi:arrow-up-bold-outline" accent="blue" title="Lift">For cards that are links: they come up to meet the pointer.</x-oc::feature-card>

<x-oc::feature-card class="oc-hover-grow" icon="mdi:arrow-expand" accent="green" title="Grow">For tiles in a tight grid, where there is no room to move up.</x-oc::feature-card>

<x-oc::feature-card class="oc-hover-glow oc-accent--violet" icon="mdi:white-balance-sunny" accent="violet" title="Glow">For a calm page: no movement, only light.</x-oc::feature-card>

<x-oc::feature-card class="oc-hover-none" icon="mdi:pause-circle-outline" accent="cyan" title="None">For cards that only show information.</x-oc::feature-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HoverEffectsFourEffects extends Component
{
    public function render()
    {
        return view('livewire.hover-effects-four-effects');
    }
}

{{-- resources/views/livewire/hover-effects-four-effects.blade.php --}}
<div class="oc-card-grid inline-size-full">
    <x-oc::feature-card class="oc-hover-lift" icon="mdi:arrow-up-bold-outline" accent="blue" title="Lift">For cards that are links: they come up to meet the pointer.</x-oc::feature-card>
    <x-oc::feature-card class="oc-hover-grow" icon="mdi:arrow-expand" accent="green" title="Grow">For tiles in a tight grid, where there is no room to move up.</x-oc::feature-card>
    <x-oc::feature-card class="oc-hover-glow oc-accent--violet" icon="mdi:white-balance-sunny" accent="violet" title="Glow">For a calm page: no movement, only light.</x-oc::feature-card>
    <x-oc::feature-card class="oc-hover-none" icon="mdi:pause-circle-outline" accent="cyan" title="None">For cards that only show information.</x-oc::feature-card>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:arrow-expand mdi:arrow-up-bold-outline mdi:pause-circle-outline mdi:white-balance-sunny --out icons.blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-feature-card oc-hover-lift"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--blue" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-up-bold-outline")}</span><h3 class="oc-feature-card__title">Lift</h3><p class="oc-feature-card__text">For cards that are links: they come up to meet the pointer.</p></article>

    <article class="oc-feature-card oc-hover-grow"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-expand")}</span><h3 class="oc-feature-card__title">Grow</h3><p class="oc-feature-card__text">For tiles in a tight grid, where there is no room to move up.</p></article>

    <article class="oc-feature-card oc-hover-glow oc-accent--violet"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true">${my_app.icons.webicon("mdi:white-balance-sunny")}</span><h3 class="oc-feature-card__title">Glow</h3><p class="oc-feature-card__text">For a calm page: no movement, only light.</p></article>

    <article class="oc-feature-card oc-hover-none"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--cyan" aria-hidden="true">${my_app.icons.webicon("mdi:pause-circle-outline")}</span><h3 class="oc-feature-card__title">None</h3><p class="oc-feature-card__text">For cards that only show information.</p></article>
    """
}
```

### Your own distance and speed

#### Hover effects - your own distance and speed

HTML:

```html
<div class="oc-card-grid inline-size-full oc-hover--lift-10 oc-hover--duration-0.7">
  <article class="oc-feature-card oc-hover-lift"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--blue" aria-hidden="true"><iconify-icon icon="mdi:tune-variant"></iconify-icon></span><h3 class="oc-feature-card__title">Slow and high</h3><p class="oc-feature-card__text"><code>--oc-hover-lift: 10px</code> and <code>--oc-hover-duration: 0.7s</code> on the grid.</p></article>
  <article class="oc-feature-card oc-hover-lift"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true"><iconify-icon icon="mdi:view-grid-outline"></iconify-icon></span><h3 class="oc-feature-card__title">Same grid</h3><p class="oc-feature-card__text">Every card in the grid follows the tokens.</p></article>
</div>
```

React:

```tsx
import { FeatureCard } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div className="oc-card-grid inline-size-full oc-hover--lift-10 oc-hover--duration-0.7">
      <FeatureCard className="oc-hover-lift" icon="mdi:tune-variant" accent="blue" title="Slow and high"><code>{"--oc-hover-lift: 10px"}</code> and <code>{"--oc-hover-duration: 0.7s"}</code> on the grid.</FeatureCard>
      <FeatureCard className="oc-hover-lift" icon="mdi:view-grid-outline" accent="green" title="Same grid">Every card in the grid follows the tokens.</FeatureCard>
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
  <div class="oc-card-grid inline-size-full oc-hover--lift-10 oc-hover--duration-0.7">
    <OcFeatureCard class="oc-hover-lift" icon="mdi:tune-variant" accent="blue" title="Slow and high"><code>--oc-hover-lift: 10px</code> and <code>--oc-hover-duration: 0.7s</code> on the grid.</OcFeatureCard>
    <OcFeatureCard class="oc-hover-lift" icon="mdi:view-grid-outline" accent="green" title="Same grid">Every card in the grid follows the tokens.</OcFeatureCard>
  </div>
</template>
```

Blade:

```blade
<div class="oc-card-grid inline-size-full oc-hover--lift-10 oc-hover--duration-0.7">
    <x-oc::feature-card class="oc-hover-lift" icon="mdi:tune-variant" accent="blue" title="Slow and high"><code>--oc-hover-lift: 10px</code> and <code>--oc-hover-duration: 0.7s</code> on the grid.</x-oc::feature-card>
    <x-oc::feature-card class="oc-hover-lift" icon="mdi:view-grid-outline" accent="green" title="Same grid">Every card in the grid follows the tokens.</x-oc::feature-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HoverEffectsYourOwnDistanceAndSpeed extends Component
{
    public function render()
    {
        return view('livewire.hover-effects-your-own-distance-and-speed');
    }
}

{{-- resources/views/livewire/hover-effects-your-own-distance-and-speed.blade.php --}}
<div class="oc-card-grid inline-size-full oc-hover--lift-10 oc-hover--duration-0.7">
    <x-oc::feature-card class="oc-hover-lift" icon="mdi:tune-variant" accent="blue" title="Slow and high"><code>--oc-hover-lift: 10px</code> and <code>--oc-hover-duration: 0.7s</code> on the grid.</x-oc::feature-card>
    <x-oc::feature-card class="oc-hover-lift" icon="mdi:view-grid-outline" accent="green" title="Same grid">Every card in the grid follows the tokens.</x-oc::feature-card>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:tune-variant mdi:view-grid-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid inline-size-full oc-hover--lift-10 oc-hover--duration-0.7">
      <article class="oc-feature-card oc-hover-lift"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--blue" aria-hidden="true">${my_app.icons.webicon("mdi:tune-variant")}</span><h3 class="oc-feature-card__title">Slow and high</h3><p class="oc-feature-card__text"><code>--oc-hover-lift: 10px</code> and <code>--oc-hover-duration: 0.7s</code> on the grid.</p></article>
      <article class="oc-feature-card oc-hover-lift"><span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true">${my_app.icons.webicon("mdi:view-grid-outline")}</span><h3 class="oc-feature-card__title">Same grid</h3><p class="oc-feature-card__text">Every card in the grid follows the tokens.</p></article>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-hover-lift` | Moves up (`--oc-hover-lift`, 6px) with a soft shadow. The product card does this by default. |
| `.oc-hover-grow` | Grows a little in place (`--oc-hover-scale`, 1.02). |
| `.oc-hover-glow` | Stays in place, with a ring and glow in the accent color (`--oc-accent-from`, e.g. with `.oc-accent--violet`). |
| `.oc-hover-none` | No movement; also turns off the default lift of a product or price card. |
| `--oc-hover-duration / --oc-hover-ease` | Speed (0.45s) and curve (`cubic-bezier(0.22, 1, 0.36, 1)`, a soft ease-out) of every effect. |

React, Vue and Blade: put the class on the card component (`className="oc-hover-grow"`, `class="oc-hover-grow"`). With _reduce motion_ on, the cards do not move; the glow still shows.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/hover-effects.json` (also in the npm package).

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
| `packages/ui/snippets/hover-effects.html` | Copy-paste markup |
