# Product grid

Source: https://omniaui.eu/ui/blocks/product-grid (version 0.19.11)

Grid of product cards. Every card can have its own accent color (.oc-accent--green, --orange, --violet, --cyan, ...): icon tile, tagline and hover border follow it. On hover the card lifts a few pixels after a short delay (0.3s ease, 0.08s), without a glow. Install with `npx omniaui add product-grid`. [All blocks](./blocks.md).

## Example

Product cards with an icon, a type label, a one-line pitch and a link. Cards in one row keep the same height.

### Product grid

#### Product grid

HTML:

```html
<section class="oc-section-pad">
  <div class="oc-container">
    <p class="oc-eyebrow">Software</p>
    <h2 class="oc-display oc-display--md">Products, custom work and tools. All our own work.</h2>
    <div class="oc-card-grid oc-card-grid--subgrid">
      <a class="oc-product-card oc-accent--green" href="#">
        <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">&#9670;</span><span class="oc-pill">Own product</span></div>
        <h3 class="oc-product-card__name">Product 1</h3>
        <p class="oc-product-card__tagline">Modular ERP for small businesses</p>
        <p class="oc-product-card__summary">CRM, sales, invoicing, bookkeeping and stock in one web application.</p>
        <span class="oc-product-card__more">Discover Product 1</span>
      </a>
      <a class="oc-product-card oc-accent--orange" href="#">
        <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">&#9874;</span><span class="oc-pill">Custom work</span></div>
        <h3 class="oc-product-card__name">Product 2</h3>
        <p class="oc-product-card__tagline">Custom platform for interior builders</p>
        <p class="oc-product-card__summary">Work orders, projects, quotes, stock, planning and HR in one app.</p>
        <span class="oc-product-card__more">Discover Product 2</span>
      </a>
      <a class="oc-product-card oc-accent--violet" href="#">
        <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">&#9673;</span><span class="oc-pill">Framework</span></div>
        <h3 class="oc-product-card__name">OmniaCSS</h3>
        <p class="oc-product-card__tagline">The design system behind our apps</p>
        <p class="oc-product-card__summary">Utility-first CSS with ready components, blocks and more than 10,000 icons.</p>
        <span class="oc-product-card__more">Discover OmniaCSS</span>
      </a>
      <a class="oc-product-card oc-accent--cyan" href="#">
        <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">&#9638;</span><span class="oc-pill">Tool</span></div>
        <h3 class="oc-product-card__name">Product 3</h3>
        <p class="oc-product-card__tagline">Never lose your tabs again</p>
        <p class="oc-product-card__summary">A Windows tool that brings back browser windows with all their tabs.</p>
        <span class="oc-product-card__more">Discover Product 3</span>
      </a>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockProductGrid, type Product } from "@birdycom/omniaui-react";

const products: Product[] = [
  { href: "#", accent: "green", icon: "◆", pill: "Own product", name: "Product 1", tagline: "Modular ERP for small businesses", summary: "CRM, sales, invoicing, bookkeeping and stock in one web application.", more: "Discover Product 1" },
  { href: "#", accent: "orange", icon: "⚒", pill: "Custom work", name: "Product 2", tagline: "Custom platform for interior builders", summary: "Work orders, projects, quotes, stock, planning and HR in one app.", more: "Discover Product 2" },
  { href: "#", accent: "violet", icon: "◉", pill: "Framework", name: "OmniaCSS", tagline: "The design system behind our apps", summary: "Utility-first CSS with ready components, blocks and more than 10,000 icons.", more: "Discover OmniaCSS" },
  { href: "#", accent: "cyan", icon: "▦", pill: "Tool", name: "Product 3", tagline: "Never lose your tabs again", summary: "A Windows tool that brings back browser windows with all their tabs.", more: "Discover Product 3" },
];

export function Example() {
  return <BlockProductGrid eyebrow="Software" title="Products, custom work and tools. All our own work." products={products} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockProductGrid } from "@birdycom/omniaui-vue";

const products = [
  { href: "#", accent: "green", icon: "◆", pill: "Own product", name: "Product 1", tagline: "Modular ERP for small businesses", summary: "CRM, sales, invoicing, bookkeeping and stock in one web application.", more: "Discover Product 1" },
  { href: "#", accent: "orange", icon: "⚒", pill: "Custom work", name: "Product 2", tagline: "Custom platform for interior builders", summary: "Work orders, projects, quotes, stock, planning and HR in one app.", more: "Discover Product 2" },
  { href: "#", accent: "violet", icon: "◉", pill: "Framework", name: "OmniaCSS", tagline: "The design system behind our apps", summary: "Utility-first CSS with ready components, blocks and more than 10,000 icons.", more: "Discover OmniaCSS" },
  { href: "#", accent: "cyan", icon: "▦", pill: "Tool", name: "Product 3", tagline: "Never lose your tabs again", summary: "A Windows tool that brings back browser windows with all their tabs.", more: "Discover Product 3" },
];
</script>

<template>
  <OcBlockProductGrid eyebrow="Software" title="Products, custom work and tools. All our own work." :products="products" />
</template>
```

Blade:

```blade
<x-oc::block.product-grid eyebrow="Software" title="Products, custom work and tools. All our own work." :products="[
    ['href' => '#', 'accent' => 'green', 'icon' => '◆', 'pill' => 'Own product', 'name' => 'Product 1', 'tagline' => 'Modular ERP for small businesses', 'summary' => 'CRM, sales, invoicing, bookkeeping and stock in one web application.', 'more' => 'Discover Product 1'],
    ['href' => '#', 'accent' => 'orange', 'icon' => '⚒', 'pill' => 'Custom work', 'name' => 'Product 2', 'tagline' => 'Custom platform for interior builders', 'summary' => 'Work orders, projects, quotes, stock, planning and HR in one app.', 'more' => 'Discover Product 2'],
    ['href' => '#', 'accent' => 'violet', 'icon' => '◉', 'pill' => 'Framework', 'name' => 'OmniaCSS', 'tagline' => 'The design system behind our apps', 'summary' => 'Utility-first CSS with ready components, blocks and more than 10,000 icons.', 'more' => 'Discover OmniaCSS'],
    ['href' => '#', 'accent' => 'cyan', 'icon' => '▦', 'pill' => 'Tool', 'name' => 'Product 3', 'tagline' => 'Never lose your tabs again', 'summary' => 'A Windows tool that brings back browser windows with all their tabs.', 'more' => 'Discover Product 3'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductGrid extends Component
{
    /** @var list<array<string, string>> */
    public array $products = [
        ['href' => '/products/product-1', 'accent' => 'green', 'icon' => '◆', 'pill' => 'Own product', 'name' => 'Product 1', 'tagline' => 'Modular ERP for small businesses', 'summary' => 'CRM, sales, invoicing, bookkeeping and stock in one web application.', 'more' => 'Discover Product 1'],
        ['href' => '/products/product-2', 'accent' => 'orange', 'icon' => '⚒', 'pill' => 'Custom work', 'name' => 'Product 2', 'tagline' => 'Custom platform for interior builders', 'summary' => 'Work orders, projects, quotes, stock, planning and HR in one app.', 'more' => 'Discover Product 2'],
        ['href' => '/products/omniacss', 'accent' => 'violet', 'icon' => '◉', 'pill' => 'Framework', 'name' => 'OmniaCSS', 'tagline' => 'The design system behind our apps', 'summary' => 'Utility-first CSS with ready components, blocks and more than 10,000 icons.', 'more' => 'Discover OmniaCSS'],
        ['href' => '/products/product-3', 'accent' => 'cyan', 'icon' => '▦', 'pill' => 'Tool', 'name' => 'Product 3', 'tagline' => 'Never lose your tabs again', 'summary' => 'A Windows tool that brings back browser windows with all their tabs.', 'more' => 'Discover Product 3'],
    ];

    public function render()
    {
        return view('livewire.product-grid');
    }
}

{{-- resources/views/livewire/product-grid.blade.php --}}
<div>
    <x-oc::block.product-grid eyebrow="Software" title="Products, custom work and tools. All our own work." :products="$products" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-section-pad">
      <div class="oc-container">
        <p class="oc-eyebrow">Software</p>
        <h2 class="oc-display oc-display--md">Products, custom work and tools. All our own work.</h2>
        <div class="oc-card-grid oc-card-grid--subgrid">
          <a class="oc-product-card oc-accent--green" href="#">
            <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">&#9670;</span><span class="oc-pill">Own product</span></div>
            <h3 class="oc-product-card__name">Product 1</h3>
            <p class="oc-product-card__tagline">Modular ERP for small businesses</p>
            <p class="oc-product-card__summary">CRM, sales, invoicing, bookkeeping and stock in one web application.</p>
            <span class="oc-product-card__more">Discover Product 1</span>
          </a>
          <a class="oc-product-card oc-accent--orange" href="#">
            <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">&#9874;</span><span class="oc-pill">Custom work</span></div>
            <h3 class="oc-product-card__name">Product 2</h3>
            <p class="oc-product-card__tagline">Custom platform for interior builders</p>
            <p class="oc-product-card__summary">Work orders, projects, quotes, stock, planning and HR in one app.</p>
            <span class="oc-product-card__more">Discover Product 2</span>
          </a>
          <a class="oc-product-card oc-accent--violet" href="#">
            <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">&#9673;</span><span class="oc-pill">Framework</span></div>
            <h3 class="oc-product-card__name">OmniaCSS</h3>
            <p class="oc-product-card__tagline">The design system behind our apps</p>
            <p class="oc-product-card__summary">Utility-first CSS with ready components, blocks and more than 10,000 icons.</p>
            <span class="oc-product-card__more">Discover OmniaCSS</span>
          </a>
          <a class="oc-product-card oc-accent--cyan" href="#">
            <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">&#9638;</span><span class="oc-pill">Tool</span></div>
            <h3 class="oc-product-card__name">Product 3</h3>
            <p class="oc-product-card__tagline">Never lose your tabs again</p>
            <p class="oc-product-card__summary">A Windows tool that brings back browser windows with all their tabs.</p>
            <span class="oc-product-card__more">Discover Product 3</span>
          </a>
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
npx omniaui add product-grid
# React, Vue and Blade
npx omniaui add product-grid -f react
npx omniaui add product-grid -f vue
npx omniaui add product-grid -f blade
```

## Reference

Styles live in `packages/ui/src/showcase.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-card-grid` | Responsive grid (min width via --oc-card-min) |
| `.oc-card-grid--subgrid` | v0.18.0: the cards share the rows of the grid, so names, taglines, summaries and links start on one line in every card of a row |
| `.oc-product-card` | Card with a soft hover lift (0.3s ease after 0.08s; `--oc-hover-duration`, `--oc-hover-ease`, `--oc-hover-delay`) and an accent border; no glow |
| `.oc-product-card__top / __name / __tagline / __summary / __more` | Card parts |
| `.oc-icon-tile` | Rounded accent tile for an icon or logo |
| `.oc-pill` | Small rounded label |
| `.oc-accent--*` | Accent color presets from the Omnia palette |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockProductGrid } from "@birdycom/omniaui-react";
<BlockProductGrid />
<!-- Vue -->
import { OcBlockProductGrid } from "@birdycom/omniaui-vue";
<OcBlockProductGrid />
<!-- Laravel Blade -->
<x-oc::block.product-grid />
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
| `packages/blocks/blocks/product-grid.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockProductGrid.tsx` / `packages/vue/src/blocks/OcBlockProductGrid.vue` | Wrappers |
| `resources/views/components/block/product-grid.blade.php` | Laravel: `<x-oc::block.product-grid>` |
