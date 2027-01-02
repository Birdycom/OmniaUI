# Portfolio grid

Source: https://omniaui.eu/ui/blocks/portfolio-grid (version 0.19.10)

A "Our work" section: heading, short lead, a link to all projects and a responsive grid of [project cards](https://omniaui.eu/ui/components/project-card). Install with `npx omniaui add portfolio-grid`. [All blocks](./blocks.md).

## Examples

Three project cards with a browser frame, type, name and a link. The cards share the row from 14rem each; `--two` makes them wider.

### Portfolio grid

#### Portfolio grid

HTML:

```html
<section class="oc-block-portfolio oc-section-pad" aria-labelledby="oc-portfolio-title">
  <div class="oc-container">
    <div class="oc-block-portfolio-head">
      <div>
        <p class="oc-eyebrow">Our work</p>
        <h2 class="oc-display oc-display--md" id="oc-portfolio-title">Selected projects</h2>
        <p class="oc-block-portfolio-lead">Websites and apps we designed, built and still maintain.</p>
      </div>
      <a class="oc-link-arrow" href="#projects">All projects</a>
    </div>
    <div class="oc-block-portfolio-grid">
      <a class="oc-project-card oc-accent--green" href="#p1">
        <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/shop-catalog.jpg" alt="Customer 1, screenshot" loading="lazy"></span>
        <span class="oc-project-card__body"><span class="oc-project-card__type">Website</span><span class="oc-project-card__name">Customer 1</span><span class="oc-project-card__meta">Food &amp; retail · Antwerp</span><span class="oc-project-card__more">View project</span></span>
      </a>
      <a class="oc-project-card oc-accent--violet" href="#p2">
        <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/cms-dashboard.jpg" alt="Customer 2, screenshot" loading="lazy"></span>
        <span class="oc-project-card__body"><span class="oc-project-card__type">Web app</span><span class="oc-project-card__name">Customer 2</span><span class="oc-project-card__meta">Interior design · Ghent</span><span class="oc-project-card__more">View project</span></span>
      </a>
      <a class="oc-project-card oc-accent--orange" href="#p3">
        <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/barcode-maker.jpg" alt="Customer 3, screenshot" loading="lazy"></span>
        <span class="oc-project-card__body"><span class="oc-project-card__type">Desktop tool</span><span class="oc-project-card__name">Customer 3</span><span class="oc-project-card__meta">Transport · Rotterdam</span><span class="oc-project-card__more">View project</span></span>
      </a>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockPortfolioGrid, LinkArrow } from "@birdycom/omniaui-react";

const projects = [
  { href: "#p1", name: "Customer 1", type: "Website", meta: "Food & retail · Antwerp", accent: "green", image: "/img/blocks/shop-catalog.jpg", imageAlt: "Customer 1, screenshot" },
  { href: "#p2", name: "Customer 2", type: "Web app", meta: "Interior design · Ghent", accent: "violet", image: "/img/blocks/cms-dashboard.jpg", imageAlt: "Customer 2, screenshot" },
  { href: "#p3", name: "Customer 3", type: "Desktop tool", meta: "Transport · Rotterdam", accent: "orange", image: "/img/blocks/barcode-maker.jpg", imageAlt: "Customer 3, screenshot" },
];

export function Example() {
  return (
    <BlockPortfolioGrid
      eyebrow="Our work"
      title="Selected projects"
      lead="Websites and apps we designed, built and still maintain."
      link={<LinkArrow href="#projects">All projects</LinkArrow>}
      projects={projects}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockPortfolioGrid, OcLinkArrow } from '@birdycom/omniaui-vue'

const projects = [
  { href: '#p1', name: 'Customer 1', type: 'Website', meta: 'Food & retail · Antwerp', accent: 'green', image: '/img/blocks/shop-catalog.jpg', imageAlt: 'Customer 1, screenshot' },
  { href: '#p2', name: 'Customer 2', type: 'Web app', meta: 'Interior design · Ghent', accent: 'violet', image: '/img/blocks/cms-dashboard.jpg', imageAlt: 'Customer 2, screenshot' },
  { href: '#p3', name: 'Customer 3', type: 'Desktop tool', meta: 'Transport · Rotterdam', accent: 'orange', image: '/img/blocks/barcode-maker.jpg', imageAlt: 'Customer 3, screenshot' },
]
</script>

<template>
  <OcBlockPortfolioGrid eyebrow="Our work" title="Selected projects" lead="Websites and apps we designed, built and still maintain." :projects="projects">
    <template #link><OcLinkArrow href="#projects">All projects</OcLinkArrow></template>
  </OcBlockPortfolioGrid>
</template>
```

Blade:

```blade
<x-oc::block.portfolio-grid eyebrow="Our work" title="Selected projects" lead="Websites and apps we designed, built and still maintain."
    link="All projects" link-href="#projects" :projects="[
        ['href' => '#p1', 'name' => 'Customer 1', 'type' => 'Website', 'meta' => 'Food & retail · Antwerp', 'accent' => 'green', 'image' => '/img/blocks/shop-catalog.jpg', 'imageAlt' => 'Customer 1, screenshot'],
        ['href' => '#p2', 'name' => 'Customer 2', 'type' => 'Web app', 'meta' => 'Interior design · Ghent', 'accent' => 'violet', 'image' => '/img/blocks/cms-dashboard.jpg', 'imageAlt' => 'Customer 2, screenshot'],
        ['href' => '#p3', 'name' => 'Customer 3', 'type' => 'Desktop tool', 'meta' => 'Transport · Rotterdam', 'accent' => 'orange', 'image' => '/img/blocks/barcode-maker.jpg', 'imageAlt' => 'Customer 3, screenshot'],
    ]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PortfolioGridSelected extends Component
{
    /** @var list<array<string, string>> */
    public array $projects = [
        ['href' => '/work/customer-1', 'name' => 'Customer 1', 'type' => 'Website', 'meta' => 'Food & retail · Antwerp', 'accent' => 'green', 'image' => '/img/blocks/shop-catalog.jpg', 'imageAlt' => 'Customer 1, screenshot'],
        ['href' => '/work/customer-2', 'name' => 'Customer 2', 'type' => 'Web app', 'meta' => 'Interior design · Ghent', 'accent' => 'violet', 'image' => '/img/blocks/cms-dashboard.jpg', 'imageAlt' => 'Customer 2, screenshot'],
        ['href' => '/work/customer-3', 'name' => 'Customer 3', 'type' => 'Desktop tool', 'meta' => 'Transport · Rotterdam', 'accent' => 'orange', 'image' => '/img/blocks/barcode-maker.jpg', 'imageAlt' => 'Customer 3, screenshot'],
    ];

    public function render()
    {
        return view('livewire.portfolio-grid-selected');
    }
}

{{-- resources/views/livewire/portfolio-grid-selected.blade.php --}}
<div>
    <x-oc::block.portfolio-grid eyebrow="Our work" title="Selected projects" lead="Websites and apps we designed, built and still maintain."
        link="All projects" link-href="/work" :projects="$projects" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-portfolio oc-section-pad" aria-labelledby="oc-portfolio-title">
      <div class="oc-container">
        <div class="oc-block-portfolio-head">
          <div>
            <p class="oc-eyebrow">Our work</p>
            <h2 class="oc-display oc-display--md" id="oc-portfolio-title">Selected projects</h2>
            <p class="oc-block-portfolio-lead">Websites and apps we designed, built and still maintain.</p>
          </div>
          <a class="oc-link-arrow" href="#projects">All projects</a>
        </div>
        <div class="oc-block-portfolio-grid">
          <a class="oc-project-card oc-accent--green" href="#p1">
            <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/shop-catalog.jpg" alt="Customer 1, screenshot" loading="lazy"></span>
            <span class="oc-project-card__body"><span class="oc-project-card__type">Website</span><span class="oc-project-card__name">Customer 1</span><span class="oc-project-card__meta">Food &amp; retail · Antwerp</span><span class="oc-project-card__more">View project</span></span>
          </a>
          <a class="oc-project-card oc-accent--violet" href="#p2">
            <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/cms-dashboard.jpg" alt="Customer 2, screenshot" loading="lazy"></span>
            <span class="oc-project-card__body"><span class="oc-project-card__type">Web app</span><span class="oc-project-card__name">Customer 2</span><span class="oc-project-card__meta">Interior design · Ghent</span><span class="oc-project-card__more">View project</span></span>
          </a>
          <a class="oc-project-card oc-accent--orange" href="#p3">
            <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/barcode-maker.jpg" alt="Customer 3, screenshot" loading="lazy"></span>
            <span class="oc-project-card__body"><span class="oc-project-card__type">Desktop tool</span><span class="oc-project-card__name">Customer 3</span><span class="oc-project-card__meta">Transport · Rotterdam</span><span class="oc-project-card__more">View project</span></span>
          </a>
        </div>
      </div>
    </section>
    """
}
```

`--two`: bigger cards, two per row, for a few important projects.

#### Two wide cards

HTML:

```html
<section class="oc-block-portfolio oc-block-portfolio--two oc-section-pad" aria-labelledby="oc-portfolio-two-title">
  <div class="oc-container">
    <div class="oc-block-portfolio-head">
      <h2 class="oc-display oc-display--md" id="oc-portfolio-two-title">Case studies</h2>
      <a class="oc-link-arrow oc-link-arrow--muted" href="#cases">All cases</a>
    </div>
    <div class="oc-block-portfolio-grid">
      <a class="oc-project-card oc-accent--cyan" href="#c1">
        <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/dashboard-01.jpg" alt="Customer 4, screenshot" loading="lazy"></span>
        <span class="oc-project-card__body"><span class="oc-project-card__type">Platform</span><span class="oc-project-card__name">Customer 4</span><span class="oc-project-card__meta">Healthcare · 14 locations</span><span class="oc-project-card__more">Read the case</span></span>
      </a>
      <a class="oc-project-card oc-accent--red" href="#c2">
        <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/chat-inbox.jpg" alt="Customer 5, screenshot" loading="lazy"></span>
        <span class="oc-project-card__body"><span class="oc-project-card__type">Mobile + web</span><span class="oc-project-card__name">Customer 5</span><span class="oc-project-card__meta">Events · Brussels</span><span class="oc-project-card__more">Read the case</span></span>
      </a>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockPortfolioGrid, LinkArrow } from "@birdycom/omniaui-react";

const projects = [
  { href: "#c1", name: "Customer 4", type: "Platform", meta: "Healthcare · 14 locations", accent: "cyan", image: "/img/blocks/dashboard-01.jpg", imageAlt: "Customer 4, screenshot", more: "Read the case" },
  { href: "#c2", name: "Customer 5", type: "Mobile + web", meta: "Events · Brussels", accent: "red", image: "/img/blocks/chat-inbox.jpg", imageAlt: "Customer 5, screenshot", more: "Read the case" },
];

export function Example() {
  return (
    <BlockPortfolioGrid
      two
      title="Case studies"
      link={<LinkArrow href="#cases" tone="muted">All cases</LinkArrow>}
      projects={projects}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockPortfolioGrid, OcLinkArrow } from '@birdycom/omniaui-vue'

const projects = [
  { href: '#c1', name: 'Customer 4', type: 'Platform', meta: 'Healthcare · 14 locations', accent: 'cyan', image: '/img/blocks/dashboard-01.jpg', imageAlt: 'Customer 4, screenshot', more: 'Read the case' },
  { href: '#c2', name: 'Customer 5', type: 'Mobile + web', meta: 'Events · Brussels', accent: 'red', image: '/img/blocks/chat-inbox.jpg', imageAlt: 'Customer 5, screenshot', more: 'Read the case' },
]
</script>

<template>
  <OcBlockPortfolioGrid two title="Case studies" :projects="projects">
    <template #link><OcLinkArrow href="#cases" tone="muted">All cases</OcLinkArrow></template>
  </OcBlockPortfolioGrid>
</template>
```

Blade:

```blade
<x-oc::block.portfolio-grid two :eyebrow="false" title="Case studies" :lead="false" link="All cases" link-href="#cases" link-tone="muted"
    title-id="oc-portfolio-two-title" :projects="[
        ['href' => '#c1', 'name' => 'Customer 4', 'type' => 'Platform', 'meta' => 'Healthcare · 14 locations', 'accent' => 'cyan', 'image' => '/img/blocks/dashboard-01.jpg', 'imageAlt' => 'Customer 4, screenshot', 'more' => 'Read the case'],
        ['href' => '#c2', 'name' => 'Customer 5', 'type' => 'Mobile + web', 'meta' => 'Events · Brussels', 'accent' => 'red', 'image' => '/img/blocks/chat-inbox.jpg', 'imageAlt' => 'Customer 5, screenshot', 'more' => 'Read the case'],
    ]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PortfolioGridTwo extends Component
{
    /** @var list<array<string, string>> */
    public array $cases = [
        ['href' => '/cases/customer-4', 'name' => 'Customer 4', 'type' => 'Platform', 'meta' => 'Healthcare · 14 locations', 'accent' => 'cyan', 'image' => '/img/blocks/dashboard-01.jpg', 'imageAlt' => 'Customer 4, screenshot', 'more' => 'Read the case'],
        ['href' => '/cases/customer-5', 'name' => 'Customer 5', 'type' => 'Mobile + web', 'meta' => 'Events · Brussels', 'accent' => 'red', 'image' => '/img/blocks/chat-inbox.jpg', 'imageAlt' => 'Customer 5, screenshot', 'more' => 'Read the case'],
    ];

    public function render()
    {
        return view('livewire.portfolio-grid-two');
    }
}

{{-- resources/views/livewire/portfolio-grid-two.blade.php --}}
<div>
    <x-oc::block.portfolio-grid two :eyebrow="false" title="Case studies" :lead="false" link="All cases" link-href="/cases" link-tone="muted"
        title-id="oc-portfolio-two-title" :projects="$cases" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-portfolio oc-block-portfolio--two oc-section-pad" aria-labelledby="oc-portfolio-two-title">
      <div class="oc-container">
        <div class="oc-block-portfolio-head">
          <h2 class="oc-display oc-display--md" id="oc-portfolio-two-title">Case studies</h2>
          <a class="oc-link-arrow oc-link-arrow--muted" href="#cases">All cases</a>
        </div>
        <div class="oc-block-portfolio-grid">
          <a class="oc-project-card oc-accent--cyan" href="#c1">
            <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/dashboard-01.jpg" alt="Customer 4, screenshot" loading="lazy"></span>
            <span class="oc-project-card__body"><span class="oc-project-card__type">Platform</span><span class="oc-project-card__name">Customer 4</span><span class="oc-project-card__meta">Healthcare · 14 locations</span><span class="oc-project-card__more">Read the case</span></span>
          </a>
          <a class="oc-project-card oc-accent--red" href="#c2">
            <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><img class="oc-project-card__shot" src="/img/blocks/chat-inbox.jpg" alt="Customer 5, screenshot" loading="lazy"></span>
            <span class="oc-project-card__body"><span class="oc-project-card__type">Mobile + web</span><span class="oc-project-card__name">Customer 5</span><span class="oc-project-card__meta">Events · Brussels</span><span class="oc-project-card__more">Read the case</span></span>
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
npx omniaui add portfolio-grid
# React, Vue and Blade
npx omniaui add portfolio-grid -f react
npx omniaui add portfolio-grid -f vue
npx omniaui add portfolio-grid -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/site-portfolio-grid.css`; the cards come from the project card component.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-portfolio` | Section. Modifier `--two`: wider cards (from 20rem) |
| `.oc-block-portfolio-head` | Title block left, link right; wraps on small screens |
| `.oc-block-portfolio-lead` | Short intro below the title |
| `.oc-block-portfolio-grid` | Auto-fill grid; `--oc-portfolio-min` sets the card width |
| `.oc-project-card` | One project (component) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockPortfolioGrid } from "@birdycom/omniaui-react";
<BlockPortfolioGrid />
<!-- Vue -->
import { OcBlockPortfolioGrid } from "@birdycom/omniaui-vue";
<OcBlockPortfolioGrid />
<!-- Laravel Blade -->
<x-oc::block.portfolio-grid />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- display: flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.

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
| `packages/blocks/src/parts/site-portfolio-grid.css` | Styles |
| `packages/blocks/blocks/portfolio-grid.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockPortfolioGrid.tsx` / `packages/vue/src/blocks/OcBlockPortfolioGrid.vue` | Wrappers |
| `resources/views/components/block/portfolio-grid.blade.php` | Laravel: `<x-oc::block.portfolio-grid>` |
