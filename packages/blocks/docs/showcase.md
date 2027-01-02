# Showcase (portfolio)

Source: https://omniaui.eu/ui/blocks/showcase (version 0.19.10)

Portfolio cards with a browser frame around the screenshot - for case studies and client work. Install with `npx omniaui add showcase`. [All blocks](./blocks.md).

## Example

Project cards in a browser frame with a type label, name, short text and a link; two cards per row from 20rem each.

### Showcase (portfolio)

#### Showcase (portfolio)

HTML:

```html
<section class="oc-section-pad">
  <div class="oc-container">
    <p class="oc-eyebrow">Work</p>
    <h2 class="oc-display oc-display--md">Websites made to measure. Different for every client.</h2>
    <div class="oc-card-grid oc-card-grid--min-20">
      <a class="oc-product-card oc-accent--green p-0 overflow-hidden" href="#">
        <span class="oc-browser-frame m-1"><span class="oc-browser-frame__bar"><i></i><i></i><i></i></span><img class="oc-browser-frame__body" src="/img/blocks/hero.jpg" alt="Project 1, home page" loading="lazy"></span>
        <span class="grid gap-0.5 p-1.5 pt-0">
          <span class="oc-pill oc-pill--accent justify-self-start">Website with CMS</span>
          <span class="oc-product-card__name">Project 1</span>
          <span class="oc-product-card__summary">Garden design and maintenance</span>
          <span class="oc-product-card__more">View the project</span>
        </span>
      </a>
      <a class="oc-product-card oc-accent--blue p-0 overflow-hidden" href="#">
        <span class="oc-browser-frame m-1"><span class="oc-browser-frame__bar"><i></i><i></i><i></i></span><img class="oc-browser-frame__body" src="/img/blocks/pricing.jpg" alt="Project 2, prices page" loading="lazy"></span>
        <span class="grid gap-0.5 p-1.5 pt-0">
          <span class="oc-pill oc-pill--accent justify-self-start">Custom website</span>
          <span class="oc-product-card__name">Project 2</span>
          <span class="oc-product-card__summary">Plumbing and central heating</span>
          <span class="oc-product-card__more">View the project</span>
        </span>
      </a>
    </div>
  </div>
</section>
```

React:

```tsx
<BlockShowcase
  eyebrow="Work"
  title="Websites made to measure. Different for every client."
  cardMin="20rem"
  projects={[
    { href: "/work/project-1", accent: "green", image: "/img/blocks/hero.jpg", imageAlt: "Project 1, home page", pill: "Website with CMS", name: "Project 1", summary: "Garden design and maintenance", more: "View the project" },
    { href: "/work/project-2", accent: "blue", image: "/img/blocks/pricing.jpg", imageAlt: "Project 2, prices page", pill: "Custom website", name: "Project 2", summary: "Plumbing and central heating", more: "View the project" },
  ]}
/>
```

Vue:

```vue
<OcBlockShowcase
  eyebrow="Work"
  title="Websites made to measure. Different for every client."
  :projects="[
    { href: '/work/project-1', accent: 'green', image: '/img/blocks/hero.jpg', imageAlt: 'Project 1, home page', pill: 'Website with CMS', name: 'Project 1', summary: 'Garden design and maintenance', more: 'View the project' },
    { href: '/work/project-2', accent: 'blue', image: '/img/blocks/pricing.jpg', imageAlt: 'Project 2, prices page', pill: 'Custom website', name: 'Project 2', summary: 'Plumbing and central heating', more: 'View the project' },
  ]"
/>
```

Blade:

```blade
<x-oc::block.showcase eyebrow="Work" title="Websites made to measure. Different for every client." card-min="20rem" :projects="[
    ['href' => '/work/project-1', 'accent' => 'green', 'image' => '/img/blocks/hero.jpg', 'imageAlt' => 'Project 1, home page', 'pill' => 'Website with CMS', 'name' => 'Project 1', 'summary' => 'Garden design and maintenance', 'more' => 'View the project'],
    ['href' => '/work/project-2', 'accent' => 'blue', 'image' => '/img/blocks/pricing.jpg', 'imageAlt' => 'Project 2, prices page', 'pill' => 'Custom website', 'name' => 'Project 2', 'summary' => 'Plumbing and central heating', 'more' => 'View the project'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Portfolio extends Component
{
    /** @var list<array<string, string>> */
    public array $projects = [
        ['href' => '/work/project-1', 'accent' => 'green', 'image' => '/img/blocks/hero.jpg', 'imageAlt' => 'Project 1, home page', 'pill' => 'Website with CMS', 'name' => 'Project 1', 'summary' => 'Garden design and maintenance', 'more' => 'View the project'],
        ['href' => '/work/project-2', 'accent' => 'blue', 'image' => '/img/blocks/pricing.jpg', 'imageAlt' => 'Project 2, prices page', 'pill' => 'Custom website', 'name' => 'Project 2', 'summary' => 'Plumbing and central heating', 'more' => 'View the project'],
    ];

    public function render()
    {
        return view('livewire.portfolio');
    }
}

{{-- resources/views/livewire/portfolio.blade.php --}}
<div>
    <x-oc::block.showcase eyebrow="Work" title="Websites made to measure. Different for every client." :projects="$projects" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-section-pad">
      <div class="oc-container">
        <p class="oc-eyebrow">Work</p>
        <h2 class="oc-display oc-display--md">Websites made to measure. Different for every client.</h2>
        <div class="oc-card-grid oc-card-grid--min-20">
          <a class="oc-product-card oc-accent--green p-0 overflow-hidden" href="#">
            <span class="oc-browser-frame m-1"><span class="oc-browser-frame__bar"><i></i><i></i><i></i></span><img class="oc-browser-frame__body" src="/img/blocks/hero.jpg" alt="Project 1, home page" loading="lazy"></span>
            <span class="grid gap-0.5 p-1.5 pt-0">
              <span class="oc-pill oc-pill--accent justify-self-start">Website with CMS</span>
              <span class="oc-product-card__name">Project 1</span>
              <span class="oc-product-card__summary">Garden design and maintenance</span>
              <span class="oc-product-card__more">View the project</span>
            </span>
          </a>
          <a class="oc-product-card oc-accent--blue p-0 overflow-hidden" href="#">
            <span class="oc-browser-frame m-1"><span class="oc-browser-frame__bar"><i></i><i></i><i></i></span><img class="oc-browser-frame__body" src="/img/blocks/pricing.jpg" alt="Project 2, prices page" loading="lazy"></span>
            <span class="grid gap-0.5 p-1.5 pt-0">
              <span class="oc-pill oc-pill--accent justify-self-start">Custom website</span>
              <span class="oc-product-card__name">Project 2</span>
              <span class="oc-product-card__summary">Plumbing and central heating</span>
              <span class="oc-product-card__more">View the project</span>
            </span>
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
npx omniaui add showcase
# React, Vue and Blade
npx omniaui add showcase -f react
npx omniaui add showcase -f vue
npx omniaui add showcase -f blade
```

## Reference

Styles live in `packages/ui/src/showcase.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-browser-frame` | Browser window frame: __bar (dots) + img or __body |
| `.oc-product-card` | Card (padding removed with .p-0) |
| `--oc-card-min` | Wider cards in .oc-card-grid |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockShowcase } from "@birdycom/omniaui-react";
<BlockShowcase />
<!-- Vue -->
import { OcBlockShowcase } from "@birdycom/omniaui-vue";
<OcBlockShowcase />
<!-- Laravel Blade -->
<x-oc::block.showcase />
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
| `packages/blocks/blocks/showcase.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockShowcase.tsx` / `packages/vue/src/blocks/OcBlockShowcase.vue` | Wrappers |
| `resources/views/components/block/showcase.blade.php` | Laravel: `<x-oc::block.showcase>` |
