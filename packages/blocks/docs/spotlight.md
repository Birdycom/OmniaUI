# Spotlight

Source: https://omniaui.eu/ui/blocks/spotlight (version 0.19.10)

Large highlighted panel for a flagship product: accent badge with a pulsing dot, big title with icon tile, copy, call-to-action and a module list. Install with `npx omniaui add spotlight`. [All blocks](./blocks.md).

## Example

One product in the spotlight: a label, its name, a pitch, a button and its modules as small tiles.

#### Spotlight

HTML:

```html
<section class="oc-section-pad">
  <div class="oc-container">
    <div class="oc-spotlight oc-accent--green">
      <div>
        <span class="oc-pill oc-pill--accent"><span class="oc-status-dot"></span>Our flagship</span>
        <h2 class="oc-spotlight__title"><span class="oc-icon-tile oc-icon-tile--lg" aria-hidden="true">&#9670;</span>Product 1</h2>
        <p class="oc-spotlight__tagline">The modular ERP for small businesses</p>
        <p class="oc-lead">One web application for CRM, sales, invoicing, bookkeeping and stock - built from integrated modules, so your data never lives on separate islands again.</p>
        <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#">Discover Product 1 &rarr;</a>
      </div>
      <ul class="oc-spotlight__modules">
        <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9787;</span>CRM &amp; contacts</li>
        <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#8364;</span>Sales &amp; invoicing</li>
        <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9636;</span>Finance</li>
        <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9635;</span>Stock &amp; catalogue</li>
        <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9776;</span>Powerful lists</li>
        <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9737;</span>Secure by design</li>
      </ul>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockSpotlight, ButtonLink } from "@birdycom/omniaui-react";

const modules = [
  { icon: "☻", label: "CRM & contacts" },
  { icon: "€", label: "Sales & invoicing" },
  { icon: "▤", label: "Finance" },
  { icon: "▣", label: "Stock & catalogue" },
  { icon: "☰", label: "Powerful lists" },
  { icon: "☉", label: "Secure by design" },
];

export function Example() {
  return (
    <BlockSpotlight
      accent="green"
      badge="Our flagship"
      icon="◆"
      title="Product 1"
      tagline="The modular ERP for small businesses"
      lead="One web application for CRM, sales, invoicing, bookkeeping and stock - built from integrated modules, so your data never lives on separate islands again."
      action={<ButtonLink variant="gradient" size="lg" href="#">Discover Product 1 →</ButtonLink>}
      modules={modules}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSpotlight } from '@birdycom/omniaui-vue'

const modules = [
  { icon: '☻', label: 'CRM & contacts' },
  { icon: '€', label: 'Sales & invoicing' },
  { icon: '▤', label: 'Finance' },
  { icon: '▣', label: 'Stock & catalogue' },
  { icon: '☰', label: 'Powerful lists' },
  { icon: '☉', label: 'Secure by design' },
]
</script>

<template>
  <OcBlockSpotlight
    accent="green"
    badge="Our flagship"
    icon="◆"
    title="Product 1"
    tagline="The modular ERP for small businesses"
    lead="One web application for CRM, sales, invoicing, bookkeeping and stock - built from integrated modules, so your data never lives on separate islands again."
    cta-label="Discover Product 1 →"
    cta-href="#"
    :modules="modules"
  />
</template>
```

Blade:

```blade
@php
    $modules = [
        '☻' => 'CRM & contacts',
        '€' => 'Sales & invoicing',
        '▤' => 'Finance',
        '▣' => 'Stock & catalogue',
        '☰' => 'Powerful lists',
        '☉' => 'Secure by design',
    ];
@endphp

<x-oc::block.spotlight>
    <div class="oc-container">
        <div class="oc-spotlight oc-accent--green">
            <div>
                <span class="oc-pill oc-pill--accent"><span class="oc-status-dot"></span>Our flagship</span>
                <h2 class="oc-spotlight__title"><span class="oc-icon-tile oc-icon-tile--lg" aria-hidden="true">&#9670;</span>Product 1</h2>
                <p class="oc-spotlight__tagline">The modular ERP for small businesses</p>
                <p class="oc-lead">One web application for CRM, sales, invoicing, bookkeeping and stock - built from integrated modules, so your data never lives on separate islands again.</p>
                <x-oc::button variant="gradient" size="lg" href="#">Discover Product 1 &rarr;</x-oc::button>
            </div>
            <ul class="oc-spotlight__modules">
                @foreach ($modules as $icon => $label)
                    <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">{{ $icon }}</span>{{ $label }}</li>
                @endforeach
            </ul>
        </div>
    </div>
</x-oc::block.spotlight>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Spotlight extends Component
{
    public array $modules = [
        '☻' => 'CRM & contacts',
        '€' => 'Sales & invoicing',
        '▤' => 'Finance',
        '▣' => 'Stock & catalogue',
        '☰' => 'Powerful lists',
        '☉' => 'Secure by design',
    ];

    public function render()
    {
        return view('livewire.spotlight');
    }
}

{{-- resources/views/livewire/spotlight.blade.php --}}
<div>
    <x-oc::block.spotlight>
        <div class="oc-container">
            <div class="oc-spotlight oc-accent--green">
                <div>
                    <span class="oc-pill oc-pill--accent"><span class="oc-status-dot"></span>Our flagship</span>
                    <h2 class="oc-spotlight__title"><span class="oc-icon-tile oc-icon-tile--lg" aria-hidden="true">&#9670;</span>Product 1</h2>
                    <p class="oc-spotlight__tagline">The modular ERP for small businesses</p>
                    <p class="oc-lead">One web application for CRM, sales, invoicing, bookkeeping and stock - built from integrated modules, so your data never lives on separate islands again.</p>
                    <x-oc::button variant="gradient" size="lg" href="#">Discover Product 1 &rarr;</x-oc::button>
                </div>
                <ul class="oc-spotlight__modules">
                    @foreach ($modules as $icon => $label)
                        <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">{{ $icon }}</span>{{ $label }}</li>
                    @endforeach
                </ul>
            </div>
        </div>
    </x-oc::block.spotlight>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-section-pad">
      <div class="oc-container">
        <div class="oc-spotlight oc-accent--green">
          <div>
            <span class="oc-pill oc-pill--accent"><span class="oc-status-dot"></span>Our flagship</span>
            <h2 class="oc-spotlight__title"><span class="oc-icon-tile oc-icon-tile--lg" aria-hidden="true">&#9670;</span>Product 1</h2>
            <p class="oc-spotlight__tagline">The modular ERP for small businesses</p>
            <p class="oc-lead">One web application for CRM, sales, invoicing, bookkeeping and stock - built from integrated modules, so your data never lives on separate islands again.</p>
            <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#">Discover Product 1 &rarr;</a>
          </div>
          <ul class="oc-spotlight__modules">
            <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9787;</span>CRM &amp; contacts</li>
            <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#8364;</span>Sales &amp; invoicing</li>
            <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9636;</span>Finance</li>
            <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9635;</span>Stock &amp; catalogue</li>
            <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9776;</span>Powerful lists</li>
            <li><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9737;</span>Secure by design</li>
          </ul>
        </div>
      </div>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add spotlight
# React, Vue and Blade
npx omniaui add spotlight -f react
npx omniaui add spotlight -f vue
npx omniaui add spotlight -f blade
```

## Reference

Styles live in `packages/ui/src/showcase.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-spotlight` | Two-column panel with accent glows |
| `.oc-spotlight__title / __tagline` | Title row and tagline |
| `.oc-spotlight__modules` | Module list (auto-fit grid) |
| `.oc-pill--accent + .oc-status-dot` | Badge with pulsing dot |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockSpotlight } from "@birdycom/omniaui-react";
<BlockSpotlight />
<!-- Vue -->
import { OcBlockSpotlight } from "@birdycom/omniaui-vue";
<OcBlockSpotlight />
<!-- Laravel Blade -->
<x-oc::block.spotlight />
```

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
| `packages/blocks/src/blocks.css` | Styles |
| `packages/blocks/blocks/spotlight.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockSpotlight.tsx` / `packages/vue/src/blocks/OcBlockSpotlight.vue` | Wrappers |
| `resources/views/components/block/spotlight.blade.php` | Laravel: `<x-oc::block.spotlight>` |
