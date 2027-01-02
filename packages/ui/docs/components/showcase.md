# Showcase components

Source: https://omniaui.eu/ui/components/showcase (version 0.19.11)

Building blocks for modern landing and company sites: gradient text, icon tiles, product cards with accent glow, code window, browser frame, stat strip, spotlight, steps, marquee, timeline, fact and tag lists, an animated backdrop and reveal-on-scroll. Every color is an Omnia palette token; give any element its own accent with `.oc-accent--green`, `--orange`, `--violet`, `--cyan`, `--red`, `--yellow` or `--blue`.

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Eyebrow, display title, gradient text, lead

#### Title stack

HTML:

```html
<div>
  <p class="oc-eyebrow">Software development · for small companies</p>
  <h2 class="oc-display oc-display--md">We build software that moves you <span class="oc-text-gradient">forward</span>.</h2>
  <p class="oc-lead">A lead paragraph in the muted color with a comfortable line length.</p>
  <p class="oc-display oc-display--md oc-accent--green"><span class="oc-text-accent">Accent gradient</span></p>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div>
      <p className="oc-eyebrow">Software development · for small companies</p>
      <h2 className="oc-display oc-display--md">We build software that moves you <span className="oc-text-gradient">forward</span>.</h2>
      <p className="oc-lead">A lead paragraph in the muted color with a comfortable line length.</p>
      <p className="oc-display oc-display--md oc-accent--green"><span className="oc-text-accent">Accent gradient</span></p>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div>
    <p class="oc-eyebrow">Software development · for small companies</p>
    <h2 class="oc-display oc-display--md">We build software that moves you <span class="oc-text-gradient">forward</span>.</h2>
    <p class="oc-lead">A lead paragraph in the muted color with a comfortable line length.</p>
    <p class="oc-display oc-display--md oc-accent--green"><span class="oc-text-accent">Accent gradient</span></p>
  </div>
</template>
```

Blade:

```blade
<div>
  <p class="oc-eyebrow">Software development · for small companies</p>
  <h2 class="oc-display oc-display--md">We build software that moves you <span class="oc-text-gradient">forward</span>.</h2>
  <p class="oc-lead">A lead paragraph in the muted color with a comfortable line length.</p>
  <p class="oc-display oc-display--md oc-accent--green"><span class="oc-text-accent">Accent gradient</span></p>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseTitleStack extends Component
{
    public function render()
    {
        return view('livewire.showcase-title-stack');
    }
}

{{-- resources/views/livewire/showcase-title-stack.blade.php --}}
<div>
  <p class="oc-eyebrow">Software development · for small companies</p>
  <h2 class="oc-display oc-display--md">We build software that moves you <span class="oc-text-gradient">forward</span>.</h2>
  <p class="oc-lead">A lead paragraph in the muted color with a comfortable line length.</p>
  <p class="oc-display oc-display--md oc-accent--green"><span class="oc-text-accent">Accent gradient</span></p>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div>
      <p class="oc-eyebrow">Software development · for small companies</p>
      <h2 class="oc-display oc-display--md">We build software that moves you <span class="oc-text-gradient">forward</span>.</h2>
      <p class="oc-lead">A lead paragraph in the muted color with a comfortable line length.</p>
      <p class="oc-display oc-display--md oc-accent--green"><span class="oc-text-accent">Accent gradient</span></p>
    </div>
    """
}
```

### A larger display title

`.oc-display--xl` is one step above `.oc-display` (up to 6rem on a wide screen, 3rem on a phone), for a home page hero.

#### Display - sizes

HTML:

```html
<div>
  <p class="oc-display oc-display--xl">Company 1</p>
  <p class="oc-display">Company 1</p>
  <p class="oc-display oc-display--md">Company 1</p>
</div>
```

### Icon tile & pills

`.oc-icon-tile` (sizes `--sm`, `--lg`, `--xl`, animation `--float`) holds an icon, emoji, SVG or logo image. `.oc-pill` is a small label; `.oc-pill--accent` + `.oc-status-dot` make a live badge. `.oc-status-dot--strong` pulses from the full accent with a wider ring; tune it with `--oc-status-dot-pulse-alpha` (default 0.6) and `--oc-status-dot-pulse-size` (default 8px). The pulse stops under reduced motion.

#### Icon tiles in every accent

HTML:

```html
<div class="flex flex-wrap gap-2 align-items-center">
  <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
  <span class="oc-icon-tile oc-accent--green" aria-hidden="true">◆</span>
  <span class="oc-icon-tile oc-icon-tile--lg oc-accent--orange" aria-hidden="true">⚒</span>
  <span class="oc-icon-tile oc-icon-tile--lg oc-accent--violet oc-icon-tile--float" aria-hidden="true">◉</span>
  <span class="oc-icon-tile oc-accent--red" aria-hidden="true">▶</span>
  <span class="oc-icon-tile oc-accent--yellow" aria-hidden="true">★</span>
  <span class="oc-icon-tile oc-accent--cyan" aria-hidden="true">▦</span>
  <span class="oc-pill">Own product</span>
  <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot"></span>Live</span>
  <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot oc-status-dot--strong"></span>Live (strong)</span>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="flex flex-wrap gap-2 align-items-center">
      <span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>{" "}
      <span className="oc-icon-tile oc-accent--green" aria-hidden="true">◆</span>{" "}
      <span className="oc-icon-tile oc-icon-tile--lg oc-accent--orange" aria-hidden="true">⚒</span>{" "}
      <span className="oc-icon-tile oc-icon-tile--lg oc-accent--violet oc-icon-tile--float" aria-hidden="true">◉</span>{" "}
      <span className="oc-icon-tile oc-accent--red" aria-hidden="true">▶</span>{" "}
      <span className="oc-icon-tile oc-accent--yellow" aria-hidden="true">★</span>{" "}
      <span className="oc-icon-tile oc-accent--cyan" aria-hidden="true">▦</span>{" "}
      <span className="oc-pill">Own product</span>{" "}
      <span className="oc-pill oc-pill--accent oc-accent--green"><span className="oc-status-dot" />Live</span>{" "}
      <span className="oc-pill oc-pill--accent oc-accent--green"><span className="oc-status-dot oc-status-dot--strong" />Live (strong)</span>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="flex flex-wrap gap-2 align-items-center">
    <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
    <span class="oc-icon-tile oc-accent--green" aria-hidden="true">◆</span>
    <span class="oc-icon-tile oc-icon-tile--lg oc-accent--orange" aria-hidden="true">⚒</span>
    <span class="oc-icon-tile oc-icon-tile--lg oc-accent--violet oc-icon-tile--float" aria-hidden="true">◉</span>
    <span class="oc-icon-tile oc-accent--red" aria-hidden="true">▶</span>
    <span class="oc-icon-tile oc-accent--yellow" aria-hidden="true">★</span>
    <span class="oc-icon-tile oc-accent--cyan" aria-hidden="true">▦</span>
    <span class="oc-pill">Own product</span>
    <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot"></span>Live</span>
    <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot oc-status-dot--strong"></span>Live (strong)</span>
  </div>
</template>
```

Blade:

```blade
<div class="flex flex-wrap gap-2 align-items-center">
  <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
  <span class="oc-icon-tile oc-accent--green" aria-hidden="true">◆</span>
  <span class="oc-icon-tile oc-icon-tile--lg oc-accent--orange" aria-hidden="true">⚒</span>
  <span class="oc-icon-tile oc-icon-tile--lg oc-accent--violet oc-icon-tile--float" aria-hidden="true">◉</span>
  <span class="oc-icon-tile oc-accent--red" aria-hidden="true">▶</span>
  <span class="oc-icon-tile oc-accent--yellow" aria-hidden="true">★</span>
  <span class="oc-icon-tile oc-accent--cyan" aria-hidden="true">▦</span>
  <span class="oc-pill">Own product</span>
  <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot"></span>Live</span>
  <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot oc-status-dot--strong"></span>Live (strong)</span>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseIconTilesInEveryAccent extends Component
{
    public function render()
    {
        return view('livewire.showcase-icon-tiles-in-every-accent');
    }
}

{{-- resources/views/livewire/showcase-icon-tiles-in-every-accent.blade.php --}}
<div class="flex flex-wrap gap-2 align-items-center">
  <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
  <span class="oc-icon-tile oc-accent--green" aria-hidden="true">◆</span>
  <span class="oc-icon-tile oc-icon-tile--lg oc-accent--orange" aria-hidden="true">⚒</span>
  <span class="oc-icon-tile oc-icon-tile--lg oc-accent--violet oc-icon-tile--float" aria-hidden="true">◉</span>
  <span class="oc-icon-tile oc-accent--red" aria-hidden="true">▶</span>
  <span class="oc-icon-tile oc-accent--yellow" aria-hidden="true">★</span>
  <span class="oc-icon-tile oc-accent--cyan" aria-hidden="true">▦</span>
  <span class="oc-pill">Own product</span>
  <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot"></span>Live</span>
  <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot oc-status-dot--strong"></span>Live (strong)</span>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-2 align-items-center">
      <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
      <span class="oc-icon-tile oc-accent--green" aria-hidden="true">◆</span>
      <span class="oc-icon-tile oc-icon-tile--lg oc-accent--orange" aria-hidden="true">⚒</span>
      <span class="oc-icon-tile oc-icon-tile--lg oc-accent--violet oc-icon-tile--float" aria-hidden="true">◉</span>
      <span class="oc-icon-tile oc-accent--red" aria-hidden="true">▶</span>
      <span class="oc-icon-tile oc-accent--yellow" aria-hidden="true">★</span>
      <span class="oc-icon-tile oc-accent--cyan" aria-hidden="true">▦</span>
      <span class="oc-pill">Own product</span>
      <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot"></span>Live</span>
      <span class="oc-pill oc-pill--accent oc-accent--green"><span class="oc-status-dot oc-status-dot--strong"></span>Live (strong)</span>
    </div>
    """
}
```

### Product card

Hover: the card lifts, the border takes the accent color and a soft glow fades in (an animated `@property`, no JavaScript).

#### Product cards

HTML:

```html
<div class="oc-card-grid w-full">
  <a class="oc-product-card oc-accent--green" href="#product-card">
    <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">◆</span><span class="oc-pill">Own product</span></div>
    <h3 class="oc-product-card__name">Product 1</h3>
    <p class="oc-product-card__tagline">Modular ERP for small businesses</p>
    <p class="oc-product-card__summary">CRM, sales, invoicing, bookkeeping and stock in one application.</p>
    <span class="oc-product-card__more">Discover</span>
  </a>
  <a class="oc-product-card oc-accent--violet" href="#product-card">
    <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">◉</span><span class="oc-pill">Framework</span></div>
    <h3 class="oc-product-card__name">OmniaCSS</h3>
    <p class="oc-product-card__tagline">Design system behind our apps</p>
    <p class="oc-product-card__summary">Utilities, components, blocks and 10,000+ icons.</p>
    <span class="oc-product-card__more">Discover</span>
  </a>
  <a class="oc-product-card oc-accent--orange" href="#product-card">
    <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">⚒</span><span class="oc-pill">Custom work</span></div>
    <h3 class="oc-product-card__name">Product 2</h3>
    <p class="oc-product-card__tagline">Platform for interior builders</p>
    <p class="oc-product-card__summary">Projects, quotes, stock, planning and HR in one app.</p>
    <span class="oc-product-card__more">Discover</span>
  </a>
</div>
```

React:

```tsx
import { ProductCard } from "@birdycom/omniaui-react";

const products = [
  { accent: "green", glyph: "◆", pill: "Own product", name: "Product 1", tagline: "Modular ERP for small businesses", summary: "CRM, sales, invoicing, bookkeeping and stock in one application." },
  { accent: "violet", glyph: "◉", pill: "Framework", name: "OmniaCSS", tagline: "Design system behind our apps", summary: "Utilities, components, blocks and 10,000+ icons." },
  { accent: "orange", glyph: "⚒", pill: "Custom work", name: "Product 2", tagline: "Platform for interior builders", summary: "Projects, quotes, stock, planning and HR in one app." },
];

export function Example() {
  return (
    <div className="oc-card-grid w-full">
      {products.map((p) => (
        <ProductCard key={p.name} href="#product-card" accent={p.accent} name={p.name} tagline={p.tagline} summary={p.summary} more="Discover"
          top={<><span className="oc-icon-tile" aria-hidden="true">{p.glyph}</span><span className="oc-pill">{p.pill}</span></>} />
      ))}
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProductCard } from '@birdycom/omniaui-vue'

const products = [
  { accent: 'green', glyph: '◆', pill: 'Own product', name: 'Product 1', tagline: 'Modular ERP for small businesses', summary: 'CRM, sales, invoicing, bookkeeping and stock in one application.' },
  { accent: 'violet', glyph: '◉', pill: 'Framework', name: 'OmniaCSS', tagline: 'Design system behind our apps', summary: 'Utilities, components, blocks and 10,000+ icons.' },
  { accent: 'orange', glyph: '⚒', pill: 'Custom work', name: 'Product 2', tagline: 'Platform for interior builders', summary: 'Projects, quotes, stock, planning and HR in one app.' },
]
</script>

<template>
  <div class="oc-card-grid w-full">
    <OcProductCard v-for="p in products" :key="p.name" href="#product-card" :accent="p.accent" :name="p.name" :tagline="p.tagline" :summary="p.summary" more="Discover">
      <template #top><span class="oc-icon-tile" aria-hidden="true">{{ p.glyph }}</span><span class="oc-pill">{{ p.pill }}</span></template>
    </OcProductCard>
  </div>
</template>
```

Blade:

```blade
@php($products = [
    ['accent' => 'green', 'glyph' => '◆', 'pill' => 'Own product', 'name' => 'Product 1', 'tagline' => 'Modular ERP for small businesses', 'summary' => 'CRM, sales, invoicing, bookkeeping and stock in one application.'],
    ['accent' => 'violet', 'glyph' => '◉', 'pill' => 'Framework', 'name' => 'OmniaCSS', 'tagline' => 'Design system behind our apps', 'summary' => 'Utilities, components, blocks and 10,000+ icons.'],
    ['accent' => 'orange', 'glyph' => '⚒', 'pill' => 'Custom work', 'name' => 'Product 2', 'tagline' => 'Platform for interior builders', 'summary' => 'Projects, quotes, stock, planning and HR in one app.'],
])
<div class="oc-card-grid w-full">
    @foreach ($products as $p)
        <x-oc::product-card href="#product-card" :accent="$p['accent']" :name="$p['name']" :tagline="$p['tagline']" :summary="$p['summary']" more="Discover">
            <x-slot:top><span class="oc-icon-tile" aria-hidden="true">{{ $p['glyph'] }}</span><span class="oc-pill">{{ $p['pill'] }}</span></x-slot:top>
        </x-oc::product-card>
    @endforeach
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseProductCards extends Component
{
    /** @var list<array<string, string>> */
    public array $products = [
        ['href' => '/products/product-1', 'accent' => 'green', 'glyph' => '◆', 'pill' => 'Own product', 'name' => 'Product 1', 'tagline' => 'Modular ERP for small businesses', 'summary' => 'CRM, sales, invoicing, bookkeeping and stock in one application.'],
        ['href' => '/products/omniacss', 'accent' => 'violet', 'glyph' => '◉', 'pill' => 'Framework', 'name' => 'OmniaCSS', 'tagline' => 'Design system behind our apps', 'summary' => 'Utilities, components, blocks and 10,000+ icons.'],
        ['href' => '/products/product-2', 'accent' => 'orange', 'glyph' => '⚒', 'pill' => 'Custom work', 'name' => 'Product 2', 'tagline' => 'Platform for interior builders', 'summary' => 'Projects, quotes, stock, planning and HR in one app.'],
    ];

    public function render()
    {
        return view('livewire.showcase-product-cards');
    }
}

{{-- resources/views/livewire/showcase-product-cards.blade.php --}}
<div class="oc-card-grid w-full">
    @foreach ($products as $p)
        <x-oc::product-card :href="$p['href']" :accent="$p['accent']" :name="$p['name']" :tagline="$p['tagline']" :summary="$p['summary']" more="Discover" wire:key="product-{{ $loop->index }}">
            <x-slot:top><span class="oc-icon-tile" aria-hidden="true">{{ $p['glyph'] }}</span><span class="oc-pill">{{ $p['pill'] }}</span></x-slot:top>
        </x-oc::product-card>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid w-full">
      <a class="oc-product-card oc-accent--green" href="#product-card">
        <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">◆</span><span class="oc-pill">Own product</span></div>
        <h3 class="oc-product-card__name">Product 1</h3>
        <p class="oc-product-card__tagline">Modular ERP for small businesses</p>
        <p class="oc-product-card__summary">CRM, sales, invoicing, bookkeeping and stock in one application.</p>
        <span class="oc-product-card__more">Discover</span>
      </a>
      <a class="oc-product-card oc-accent--violet" href="#product-card">
        <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">◉</span><span class="oc-pill">Framework</span></div>
        <h3 class="oc-product-card__name">OmniaCSS</h3>
        <p class="oc-product-card__tagline">Design system behind our apps</p>
        <p class="oc-product-card__summary">Utilities, components, blocks and 10,000+ icons.</p>
        <span class="oc-product-card__more">Discover</span>
      </a>
      <a class="oc-product-card oc-accent--orange" href="#product-card">
        <div class="oc-product-card__top"><span class="oc-icon-tile" aria-hidden="true">⚒</span><span class="oc-pill">Custom work</span></div>
        <h3 class="oc-product-card__name">Product 2</h3>
        <p class="oc-product-card__tagline">Platform for interior builders</p>
        <p class="oc-product-card__summary">Projects, quotes, stock, planning and HR in one app.</p>
        <span class="oc-product-card__more">Discover</span>
      </a>
    </div>
    """
}
```

### Code window & browser frame

#### Code window and browser frame

HTML:

```html
            <div class="oc-split w-full">
              <div class="oc-code-window">
                <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">projects.php</span></div>
<pre class="oc-code-window__body">return [
  'erp'    =&gt; Erp::class,
  'design' =&gt; OmniaCSS::class,
];</pre>
              </div>
              <div class="oc-browser-frame oc-accent--blue"><div class="oc-browser-frame__bar"><i></i><i></i><i></i></div><img class="oc-browser-frame__body" src="/img/blocks/dashboard-01.jpg" alt="Dashboard screenshot"></div>
            </div>
```

React:

```tsx
import { BrowserFrame, CodeWindow } from "@birdycom/omniaui-react";

const code = `return [
  'erp'    => Erp::class,
  'design' => OmniaCSS::class,
];`;

export function Example() {
  return (
    <div className="oc-split w-full">
      <CodeWindow title="projects.php" code={code} copy={false} />
      <BrowserFrame body src="/img/blocks/dashboard-01.jpg" alt="Dashboard screenshot" className="oc-accent--blue" />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBrowserFrame, OcCodeWindow } from '@birdycom/omniaui-vue'

const code = `return [
  'erp'    => Erp::class,
  'design' => OmniaCSS::class,
];`
</script>

<template>
  <div class="oc-split w-full">
    <OcCodeWindow title="projects.php" :code="code" :copy="false" />
    <OcBrowserFrame body src="/img/blocks/dashboard-01.jpg" alt="Dashboard screenshot" class="oc-accent--blue" />
  </div>
</template>
```

Blade:

```blade
@php
    $code = <<<'PHP'
    return [
      'erp'    => Erp::class,
      'design' => OmniaCSS::class,
    ];
    PHP;
@endphp
<div class="oc-split w-full">
    <x-oc::code-window title="projects.php" :code="$code" :copy="false" />
    <x-oc::browser-frame body src="/img/blocks/dashboard-01.jpg" alt="Dashboard screenshot" class="oc-accent--blue" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseCodeWindow extends Component
{
    public string $code = <<<'PHP'
        return [
          'erp'    => Erp::class,
          'design' => OmniaCSS::class,
        ];
        PHP;

    public function render()
    {
        return view('livewire.showcase-code-window');
    }
}

{{-- resources/views/livewire/showcase-code-window.blade.php --}}
<div class="oc-split w-full">
    {{-- the copy button copies $code --}}
    <x-oc::code-window title="projects.php" :code="$code" />
    <x-oc::browser-frame body src="/img/blocks/dashboard-01.jpg" alt="Dashboard screenshot" class="oc-accent--blue" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-split w-full">
                  <div class="oc-code-window">
                    <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">projects.php</span></div>
    <pre class="oc-code-window__body">return [
      'erp'    =&gt; Erp::class,
      'design' =&gt; OmniaCSS::class,
    ];</pre>
                  </div>
                  <div class="oc-browser-frame oc-accent--blue"><div class="oc-browser-frame__bar"><i></i><i></i><i></i></div><img class="oc-browser-frame__body" src="/img/blocks/dashboard-01.jpg" alt="Dashboard screenshot"></div>
                </div>
    """
}
```

### Stat strip (with counters)

Numbers count up with the CSS-only [counter](./counter.md) component when they scroll into view.

#### Stat strip

HTML:

```html
<div class="oc-stat-strip w-full">
  <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><span class="oc-counter oc-counter--on-view" style="--oc-counter-to: 25"></span></span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of IT experience</span></div>
  <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><span class="oc-counter oc-counter--on-view" style="--oc-counter-to: 8"></span></span><span class="oc-stat-strip__label">own products and apps</span></div>
  <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><span class="oc-counter oc-counter--on-view" style="--oc-counter-to: 4"></span></span><span class="oc-stat-strip__label">platforms: web, desktop, WordPress, npm</span></div>
  <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
</div>
```

React:

```tsx
import { Counter } from "@birdycom/omniaui-react";

const stats = [
  { to: 25, suffix: "+", label: "years of IT experience" },
  { to: 8, label: "own products and apps" },
  { to: 4, label: "platforms: web, desktop, WordPress, npm" },
];

export function Example() {
  // Counter counts up once the strip scrolls into view
  return (
    <div className="oc-stat-strip w-full">
      {stats.map((s) => (
        <div key={s.label} className="oc-stat-strip__item">
          <span className="oc-stat-strip__value"><Counter to={s.to} /></span>
          {s.suffix && <span className="oc-stat-strip__suffix oc-stat-strip__value">{s.suffix}</span>}
          <span className="oc-stat-strip__label">{s.label}</span>
        </div>
      ))}
      <div className="oc-stat-strip__item"><span className="oc-stat-strip__value">1</span><span className="oc-stat-strip__label">point of contact</span></div>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCounter } from "@birdycom/omniaui-vue";

const stats = [
  { to: 25, suffix: "+", label: "years of IT experience" },
  { to: 8, label: "own products and apps" },
  { to: 4, label: "platforms: web, desktop, WordPress, npm" },
];
</script>

<template>
  <!-- OcCounter counts up once the strip scrolls into view -->
  <div class="oc-stat-strip w-full">
    <div v-for="s in stats" :key="s.label" class="oc-stat-strip__item">
      <span class="oc-stat-strip__value"><OcCounter :to="s.to" /></span>
      <span v-if="s.suffix" class="oc-stat-strip__suffix oc-stat-strip__value">{{ s.suffix }}</span>
      <span class="oc-stat-strip__label">{{ s.label }}</span>
    </div>
    <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
  </div>
</template>
```

Blade:

```blade
<div class="oc-stat-strip w-full">
    <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><x-oc::counter :to="25" /></span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of IT experience</span></div>
    <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><x-oc::counter :to="8" /></span><span class="oc-stat-strip__label">own products and apps</span></div>
    <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><x-oc::counter :to="4" /></span><span class="oc-stat-strip__label">platforms: web, desktop, WordPress, npm</span></div>
    <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseStatStrip extends Component
{
    public function render()
    {
        return view('livewire.showcase-stat-strip');
    }
}

{{-- resources/views/livewire/showcase-stat-strip.blade.php --}}
<div>
    <div class="oc-stat-strip w-full">
        <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><x-oc::counter :to="25" /></span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of IT experience</span></div>
        <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><x-oc::counter :to="8" /></span><span class="oc-stat-strip__label">own products and apps</span></div>
        <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><x-oc::counter :to="4" /></span><span class="oc-stat-strip__label">platforms: web, desktop, WordPress, npm</span></div>
        <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-stat-strip w-full">
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><span class="oc-counter oc-counter--on-view" style="--oc-counter-to: 25"></span></span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of IT experience</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><span class="oc-counter oc-counter--on-view" style="--oc-counter-to: 8"></span></span><span class="oc-stat-strip__label">own products and apps</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value"><span class="oc-counter oc-counter--on-view" style="--oc-counter-to: 4"></span></span><span class="oc-stat-strip__label">platforms: web, desktop, WordPress, npm</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
    </div>
    """
}
```

### Key figures over the full width

An `.oc-band` runs over the full width of the page with a line above and below; the figures stay in the `.oc-container`. `.oc-stat-strip--plain` drops the strip's own lines and background. With four figures the strip shows two rows of two up to 960px.

#### Stat strip in a band

HTML:

```html
<section class="oc-band w-full" aria-label="Key figures">
  <div class="oc-container">
    <div class="oc-stat-strip oc-stat-strip--plain">
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">25</span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of experience</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">8</span><span class="oc-stat-strip__label">own products</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">4</span><span class="oc-stat-strip__label">platforms</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
    </div>
  </div>
</section>
```

React:

```tsx
export function Example() {
  return (
    <section className="oc-band w-full" aria-label="Key figures">
      <div className="oc-container">
        <div className="oc-stat-strip oc-stat-strip--plain">
          <div className="oc-stat-strip__item"><span className="oc-stat-strip__value">25</span><span className="oc-stat-strip__suffix oc-stat-strip__value">+</span><span className="oc-stat-strip__label">years of experience</span></div>
          <div className="oc-stat-strip__item"><span className="oc-stat-strip__value">8</span><span className="oc-stat-strip__label">own products</span></div>
          <div className="oc-stat-strip__item"><span className="oc-stat-strip__value">4</span><span className="oc-stat-strip__label">platforms</span></div>
          <div className="oc-stat-strip__item"><span className="oc-stat-strip__value">1</span><span className="oc-stat-strip__label">point of contact</span></div>
        </div>
      </div>
    </section>
  );
}
```

Vue:

```vue
<template>
  <section class="oc-band w-full" aria-label="Key figures">
    <div class="oc-container">
      <div class="oc-stat-strip oc-stat-strip--plain">
        <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">25</span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of experience</span></div>
        <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">8</span><span class="oc-stat-strip__label">own products</span></div>
        <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">4</span><span class="oc-stat-strip__label">platforms</span></div>
        <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
      </div>
    </div>
  </section>
</template>
```

Blade:

```blade
<section class="oc-band w-full" aria-label="Key figures">
  <div class="oc-container">
    <div class="oc-stat-strip oc-stat-strip--plain">
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">25</span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of experience</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">8</span><span class="oc-stat-strip__label">own products</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">4</span><span class="oc-stat-strip__label">platforms</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
    </div>
  </div>
</section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseStatStripInABand extends Component
{
    public function render()
    {
        return view('livewire.showcase-stat-strip-in-a-band');
    }
}

{{-- resources/views/livewire/showcase-stat-strip-in-a-band.blade.php --}}
<section class="oc-band w-full" aria-label="Key figures">
  <div class="oc-container">
    <div class="oc-stat-strip oc-stat-strip--plain">
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">25</span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of experience</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">8</span><span class="oc-stat-strip__label">own products</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">4</span><span class="oc-stat-strip__label">platforms</span></div>
      <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
    </div>
  </div>
</section>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-band w-full" aria-label="Key figures">
      <div class="oc-container">
        <div class="oc-stat-strip oc-stat-strip--plain">
          <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">25</span><span class="oc-stat-strip__suffix oc-stat-strip__value">+</span><span class="oc-stat-strip__label">years of experience</span></div>
          <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">8</span><span class="oc-stat-strip__label">own products</span></div>
          <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">4</span><span class="oc-stat-strip__label">platforms</span></div>
          <div class="oc-stat-strip__item"><span class="oc-stat-strip__value">1</span><span class="oc-stat-strip__label">point of contact</span></div>
        </div>
      </div>
    </section>
    """
}
```

### Steps, timeline, fact list, tag list, check list

#### Steps

HTML:

```html
<ol class="oc-steps w-full">
  <li><h3>Listen</h3><p>Your workflow first.</p></li>
  <li><h3>Design</h3><p>Screens and data model.</p></li>
  <li><h3>Build</h3><p>Short iterations.</p></li>
  <li><h3>Support</h3><p>For years.</p></li>
</ol>
```

React:

```tsx
export function Example() {
  return (
    <ol className="oc-steps w-full">
      <li><h3>Listen</h3><p>Your workflow first.</p></li>
      <li><h3>Design</h3><p>Screens and data model.</p></li>
      <li><h3>Build</h3><p>Short iterations.</p></li>
      <li><h3>Support</h3><p>For years.</p></li>
    </ol>
  );
}
```

Vue:

```vue
<template>
  <ol class="oc-steps w-full">
    <li><h3>Listen</h3><p>Your workflow first.</p></li>
    <li><h3>Design</h3><p>Screens and data model.</p></li>
    <li><h3>Build</h3><p>Short iterations.</p></li>
    <li><h3>Support</h3><p>For years.</p></li>
  </ol>
</template>
```

Blade:

```blade
<ol class="oc-steps w-full">
  <li><h3>Listen</h3><p>Your workflow first.</p></li>
  <li><h3>Design</h3><p>Screens and data model.</p></li>
  <li><h3>Build</h3><p>Short iterations.</p></li>
  <li><h3>Support</h3><p>For years.</p></li>
</ol>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseSteps extends Component
{
    public function render()
    {
        return view('livewire.showcase-steps');
    }
}

{{-- resources/views/livewire/showcase-steps.blade.php --}}
<ol class="oc-steps w-full">
  <li><h3>Listen</h3><p>Your workflow first.</p></li>
  <li><h3>Design</h3><p>Screens and data model.</p></li>
  <li><h3>Build</h3><p>Short iterations.</p></li>
  <li><h3>Support</h3><p>For years.</p></li>
</ol>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ol class="oc-steps w-full">
      <li><h3>Listen</h3><p>Your workflow first.</p></li>
      <li><h3>Design</h3><p>Screens and data model.</p></li>
      <li><h3>Build</h3><p>Short iterations.</p></li>
      <li><h3>Support</h3><p>For years.</p></li>
    </ol>
    """
}
```

#### Timeline, fact list, tag list and check list

HTML:

```html
<div class="oc-split w-full align-items-start">
  <ol class="oc-timeline">
    <li><strong>2001</strong><span>Company founded</span></li>
    <li><strong>2015</strong><span>First own ERP</span></li>
    <li><strong>2026</strong><span>OmniaCSS 0.4</span></li>
  </ol>
  <dl class="oc-fact-list">
    <div><dt>Platform</dt><dd>Web</dd></div>
    <div><dt>Language</dt><dd>PHP 8.4</dd></div>
    <div><dt>License</dt><dd>MIT</dd></div>
  </dl>
  <ul class="oc-tag-list oc-accent--violet"><li>PHP</li><li>MySQL</li><li>OmniaCSS</li></ul>
  <ul class="oc-check-list"><li>No JavaScript needed</li><li>Light and dark mode</li><li>Omnia colors only</li></ul>
</div>
```

React:

```tsx
import { Checklist, FactList, TagList, Timeline } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="oc-split w-full align-items-start">
      <Timeline compact items={[{ date: "2001", text: "Company founded" }, { date: "2015", text: "First own ERP" }, { date: "2026", text: "OmniaCSS 0.4" }]} />
      <FactList items={[{ label: "Platform", value: "Web" }, { label: "Language", value: "PHP 8.4" }, { label: "License", value: "MIT" }]} />
      <TagList className="oc-accent--violet" items={["PHP", "MySQL", "OmniaCSS"]} />
      <Checklist variant="check" items={["No JavaScript needed", "Light and dark mode", "Omnia colors only"]} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcChecklist, OcFactList, OcTagList, OcTimeline } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-split w-full align-items-start">
    <OcTimeline compact :items="[{ date: '2001', text: 'Company founded' }, { date: '2015', text: 'First own ERP' }, { date: '2026', text: 'OmniaCSS 0.4' }]" />
    <OcFactList :items="[{ label: 'Platform', value: 'Web' }, { label: 'Language', value: 'PHP 8.4' }, { label: 'License', value: 'MIT' }]" />
    <OcTagList class="oc-accent--violet" :items="['PHP', 'MySQL', 'OmniaCSS']" />
    <OcChecklist variant="check" :items="['No JavaScript needed', 'Light and dark mode', 'Omnia colors only']" />
  </div>
</template>
```

Blade:

```blade
<div class="oc-split w-full align-items-start">
    <x-oc::timeline compact :items="[['date' => '2001', 'text' => 'Company founded'], ['date' => '2015', 'text' => 'First own ERP'], ['date' => '2026', 'text' => 'OmniaCSS 0.4']]" />
    <x-oc::fact-list :items="['Platform' => 'Web', 'Language' => 'PHP 8.4', 'License' => 'MIT']" />
    <x-oc::tag-list class="oc-accent--violet" :items="['PHP', 'MySQL', 'OmniaCSS']" />
    <x-oc::checklist variant="check" :items="['No JavaScript needed', 'Light and dark mode', 'Omnia colors only']" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseTimelineFactListTagListAnd extends Component
{
    public function render()
    {
        return view('livewire.showcase-timeline-fact-list-tag-list-and');
    }
}

{{-- resources/views/livewire/showcase-timeline-fact-list-tag-list-and.blade.php --}}
<div>
    <div class="oc-split w-full align-items-start">
        <x-oc::timeline compact :items="[['date' => '2001', 'text' => 'Company founded'], ['date' => '2015', 'text' => 'First own ERP'], ['date' => '2026', 'text' => 'OmniaCSS 0.4']]" />
        <x-oc::fact-list :items="['Platform' => 'Web', 'Language' => 'PHP 8.4', 'License' => 'MIT']" />
        <x-oc::tag-list class="oc-accent--violet" :items="['PHP', 'MySQL', 'OmniaCSS']" />
        <x-oc::checklist variant="check" :items="['No JavaScript needed', 'Light and dark mode', 'Omnia colors only']" />
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-split w-full align-items-start">
      <ol class="oc-timeline">
        <li><strong>2001</strong><span>Company founded</span></li>
        <li><strong>2015</strong><span>First own ERP</span></li>
        <li><strong>2026</strong><span>OmniaCSS 0.4</span></li>
      </ol>
      <dl class="oc-fact-list">
        <div><dt>Platform</dt><dd>Web</dd></div>
        <div><dt>Language</dt><dd>PHP 8.4</dd></div>
        <div><dt>License</dt><dd>MIT</dd></div>
      </dl>
      <ul class="oc-tag-list oc-accent--violet"><li>PHP</li><li>MySQL</li><li>OmniaCSS</li></ul>
      <ul class="oc-check-list"><li>No JavaScript needed</li><li>Light and dark mode</li><li>Omnia colors only</li></ul>
    </div>
    """
}
```

#### Marquee (hover to pause)

HTML:

```html
<div class="oc-marquee w-full">
  <div class="oc-marquee__track">
    <span class="oc-marquee__item">anchor positioning</span><span class="oc-marquee__item">view transitions</span><span class="oc-marquee__item">light-dark()</span><span class="oc-marquee__item">@starting-style</span><span class="oc-marquee__item">popover</span>
    <span class="oc-marquee__item" aria-hidden="true">anchor positioning</span><span class="oc-marquee__item" aria-hidden="true">view transitions</span><span class="oc-marquee__item" aria-hidden="true">light-dark()</span><span class="oc-marquee__item" aria-hidden="true">@starting-style</span><span class="oc-marquee__item" aria-hidden="true">popover</span>
  </div>
</div>
```

React:

```tsx
import { Marquee } from "@birdycom/omniaui-react";

export function Example() {
  // the items are rendered twice (the copy is aria-hidden); hover or focus pauses it
  return <Marquee className="w-full" items={["anchor positioning", "view transitions", "light-dark()", "@starting-style", "popover"]} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMarquee } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- the items are rendered twice (the copy is aria-hidden); hover or focus pauses it -->
  <OcMarquee class="w-full" :items="['anchor positioning', 'view transitions', 'light-dark()', '@starting-style', 'popover']" />
</template>
```

Blade:

```blade
{{-- the items are rendered twice (the copy is aria-hidden); hover or focus pauses it --}}
<x-oc::marquee class="w-full" :items="['anchor positioning', 'view transitions', 'light-dark()', '@starting-style', 'popover']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseMarqueeHoverToPause extends Component
{
    public function render()
    {
        return view('livewire.showcase-marquee-hover-to-pause');
    }
}

{{-- resources/views/livewire/showcase-marquee-hover-to-pause.blade.php --}}
<div>
    {{-- the items are rendered twice (the copy is aria-hidden); hover or focus pauses it --}}
    <x-oc::marquee class="w-full" :items="['anchor positioning', 'view transitions', 'light-dark()', '@starting-style', 'popover']" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-marquee w-full">
      <div class="oc-marquee__track">
        <span class="oc-marquee__item">anchor positioning</span><span class="oc-marquee__item">view transitions</span><span class="oc-marquee__item">light-dark()</span><span class="oc-marquee__item">@starting-style</span><span class="oc-marquee__item">popover</span>
        <span class="oc-marquee__item" aria-hidden="true">anchor positioning</span><span class="oc-marquee__item" aria-hidden="true">view transitions</span><span class="oc-marquee__item" aria-hidden="true">light-dark()</span><span class="oc-marquee__item" aria-hidden="true">@starting-style</span><span class="oc-marquee__item" aria-hidden="true">popover</span>
      </div>
    </div>
    """
}
```

### Backdrop & reveal on scroll

`.oc-backdrop` paints slowly drifting color blobs and a fine grid behind the page (`.oc-backdrop--local` keeps it inside a section). `.oc-reveal` slides elements in as they enter the viewport using a scroll-driven animation; without support they are simply visible.

#### Backdrop inside a section

HTML:

```html
<div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
  <div class="oc-backdrop oc-backdrop--local" aria-hidden="true">
    <i class="oc-backdrop__blob"></i>
    <i class="oc-backdrop__grid"></i>
  </div>
  <p class="oc-eyebrow">Backdrop</p>
  <h3 class="oc-display oc-display--md m-0">Depth without images</h3>
</div>

<section class="oc-reveal">Slides in on scroll</section>
```

React:

```tsx
export function Example() {
  return (
    <>
      <div className="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
        <div className="oc-backdrop oc-backdrop--local" aria-hidden="true">
          <i className="oc-backdrop__blob" />
          <i className="oc-backdrop__grid" />
        </div>
        <p className="oc-eyebrow">Backdrop</p>
        <h3 className="oc-display oc-display--md m-0">Depth without images</h3>
      </div>

      <section className="oc-reveal">Slides in on scroll</section>
    </>
  );
}
```

Vue:

```vue
<template>
  <div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
    <div class="oc-backdrop oc-backdrop--local" aria-hidden="true">
      <i class="oc-backdrop__blob"></i>
      <i class="oc-backdrop__grid"></i>
    </div>
    <p class="oc-eyebrow">Backdrop</p>
    <h3 class="oc-display oc-display--md m-0">Depth without images</h3>
  </div>

  <section class="oc-reveal">Slides in on scroll</section>
</template>
```

Blade:

```blade
<div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
  <div class="oc-backdrop oc-backdrop--local" aria-hidden="true">
    <i class="oc-backdrop__blob"></i>
    <i class="oc-backdrop__grid"></i>
  </div>
  <p class="oc-eyebrow">Backdrop</p>
  <h3 class="oc-display oc-display--md m-0">Depth without images</h3>
</div>

<section class="oc-reveal">Slides in on scroll</section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseBackdropInsideASection extends Component
{
    public function render()
    {
        return view('livewire.showcase-backdrop-inside-a-section');
    }
}

{{-- resources/views/livewire/showcase-backdrop-inside-a-section.blade.php --}}
<div>
    <div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
        <div class="oc-backdrop oc-backdrop--local" aria-hidden="true">
            <i class="oc-backdrop__blob"></i>
            <i class="oc-backdrop__grid"></i>
        </div>
        <p class="oc-eyebrow">Backdrop</p>
        <h3 class="oc-display oc-display--md m-0">Depth without images</h3>
    </div>

    <section class="oc-reveal">Slides in on scroll</section>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
      <div class="oc-backdrop oc-backdrop--local" aria-hidden="true">
        <i class="oc-backdrop__blob"></i>
        <i class="oc-backdrop__grid"></i>
      </div>
      <p class="oc-eyebrow">Backdrop</p>
      <h3 class="oc-display oc-display--md m-0">Depth without images</h3>
    </div>

    <section class="oc-reveal">Slides in on scroll</section>
    """
}
```

### Split with a ratio

`.oc-split--lead` gives the text column more room, `--media` the image column. `.oc-split__media` centers an image or a large tile and puts it first on a phone, where an `.oc-icon-tile--xl` shrinks to 7rem. In an `.oc-panel` the split works the same.

#### Split with a picture

HTML:

```html
<div class="oc-panel w-full">
  <div class="oc-split oc-split--lead">
    <div>
      <p class="oc-eyebrow">Product 1</p>
      <h3 class="oc-display oc-display--md">Plan every shift in one view</h3>
      <p class="oc-lead">Schedules, leave and hours for the whole team.</p>
    </div>
    <div class="oc-split__media"><img src="/img/blocks/dashboard-01.jpg" alt="Planning overview with shifts per team" class="w-full rounded-md" width="640" height="400"></div>
  </div>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="oc-panel w-full">
      <div className="oc-split oc-split--lead">
        <div>
          <p className="oc-eyebrow">Product 1</p>
          <h3 className="oc-display oc-display--md">Plan every shift in one view</h3>
          <p className="oc-lead">Schedules, leave and hours for the whole team.</p>
        </div>
        <div className="oc-split__media"><img src="/img/blocks/dashboard-01.jpg" alt="Planning overview with shifts per team" className="w-full rounded-md" width="640" height="400" /></div>
      </div>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="oc-panel w-full">
    <div class="oc-split oc-split--lead">
      <div>
        <p class="oc-eyebrow">Product 1</p>
        <h3 class="oc-display oc-display--md">Plan every shift in one view</h3>
        <p class="oc-lead">Schedules, leave and hours for the whole team.</p>
      </div>
      <div class="oc-split__media"><img src="/img/blocks/dashboard-01.jpg" alt="Planning overview with shifts per team" class="w-full rounded-md" width="640" height="400"></div>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="oc-panel w-full">
  <div class="oc-split oc-split--lead">
    <div>
      <p class="oc-eyebrow">Product 1</p>
      <h3 class="oc-display oc-display--md">Plan every shift in one view</h3>
      <p class="oc-lead">Schedules, leave and hours for the whole team.</p>
    </div>
    <div class="oc-split__media"><img src="/img/blocks/dashboard-01.jpg" alt="Planning overview with shifts per team" class="w-full rounded-md" width="640" height="400"></div>
  </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseSplitWithAProductMark extends Component
{
    public function render()
    {
        return view('livewire.showcase-split-with-a-product-mark');
    }
}

{{-- resources/views/livewire/showcase-split-with-a-product-mark.blade.php --}}
<div class="oc-panel w-full">
  <div class="oc-split oc-split--lead">
    <div>
      <p class="oc-eyebrow">Product 1</p>
      <h3 class="oc-display oc-display--md">Plan every shift in one view</h3>
      <p class="oc-lead">Schedules, leave and hours for the whole team.</p>
    </div>
    <div class="oc-split__media"><img src="/img/blocks/dashboard-01.jpg" alt="Planning overview with shifts per team" class="w-full rounded-md" width="640" height="400"></div>
  </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-panel w-full">
      <div class="oc-split oc-split--lead">
        <div>
          <p class="oc-eyebrow">Product 1</p>
          <h3 class="oc-display oc-display--md">Plan every shift in one view</h3>
          <p class="oc-lead">Schedules, leave and hours for the whole team.</p>
        </div>
        <div class="oc-split__media"><img src="/img/blocks/dashboard-01.jpg" alt="Planning overview with shifts per team" class="w-full rounded-md" width="640" height="400"></div>
      </div>
    </div>
    """
}
```

### Split reversed

`.oc-split--reverse` puts the columns the other way round: the image on the start side, the text on the end side. The HTML keeps its order, so screen readers and the keyboard still meet the text first, and the `--lead` / `--media` ratio stays with its column. On a phone the split stacks as usual. Use it to alternate sections down a page.

#### Split reversed

HTML:

```html
<!-- Text first in the HTML; on a wide screen the image sits on the start side -->
<div class="oc-split oc-split--media oc-split--reverse w-full">
  <div>
    <p class="oc-eyebrow">Product 2</p>
    <h3 class="oc-display oc-display--md">Every order in one place</h3>
    <p class="oc-lead">Quotes, orders and invoices for Customer 1, side by side.</p>
  </div>
  <div class="oc-split__media"><img class="round-3 w-full h-auto" src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall"></div>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="oc-split oc-split--media oc-split--reverse">
      <div>
        <p className="oc-eyebrow">Product 2</p>
        <h3 className="oc-display oc-display--md">Every order in one place</h3>
        <p className="oc-lead">Quotes, orders and invoices for Customer 1, side by side.</p>
      </div>
      <div className="oc-split__media"><img className="round-3 w-full h-auto" src="/img/blocks/otp-split-photo.webp" width={1000} height={768} loading="lazy" alt="Names carved in a sandstone wall" /></div>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="oc-split oc-split--media oc-split--reverse">
    <div>
      <p class="oc-eyebrow">Product 2</p>
      <h3 class="oc-display oc-display--md">Every order in one place</h3>
      <p class="oc-lead">Quotes, orders and invoices for Customer 1, side by side.</p>
    </div>
    <div class="oc-split__media"><img class="round-3 w-full h-auto" src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall" /></div>
  </div>
</template>
```

Blade:

```blade
<div class="oc-split oc-split--media oc-split--reverse">
  <div>
    <p class="oc-eyebrow">Product 2</p>
    <h3 class="oc-display oc-display--md">Every order in one place</h3>
    <p class="oc-lead">Quotes, orders and invoices for Customer 1, side by side.</p>
  </div>
  <div class="oc-split__media"><img class="round-3 w-full h-auto" src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall"></div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseSplitReversed extends Component
{
    public function render()
    {
        return view('livewire.showcase-split-reversed');
    }
}

{{-- resources/views/livewire/showcase-split-reversed.blade.php --}}
<div class="oc-split oc-split--media oc-split--reverse">
  <div>
    <p class="oc-eyebrow">Product 2</p>
    <h3 class="oc-display oc-display--md">Every order in one place</h3>
    <p class="oc-lead">Quotes, orders and invoices for Customer 1, side by side.</p>
  </div>
  <div class="oc-split__media"><img class="round-3 w-full h-auto" src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall"></div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Text first in the HTML; on a wide screen the image sits on the start side -->
    <div class="oc-split oc-split--media oc-split--reverse w-full">
      <div>
        <p class="oc-eyebrow">Product 2</p>
        <h3 class="oc-display oc-display--md">Every order in one place</h3>
        <p class="oc-lead">Quotes, orders and invoices for Customer 1, side by side.</p>
      </div>
      <div class="oc-split__media"><img class="round-3 w-full h-auto" src="/img/blocks/otp-split-photo.webp" width="1000" height="768" loading="lazy" alt="Names carved in a sandstone wall"></div>
    </div>
    """
}
```

### Hand-written code in a window

Short classes for code you write yourself: `.oc-tok-k` (keyword), `-s` (string), `-c` (constant), `-f` (function), `-m` (muted). They take the syntax colors of the window, so they follow light and dark mode.

#### Code window with token classes

HTML:

```html
            <div class="oc-code-window inline-size-cap-30">
              <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">project.ts</span></div>
<pre class="oc-code-window__body"><span class="oc-tok-k">const</span> project = <span class="oc-tok-f">plan</span>({
  customer: <span class="oc-tok-s">"Customer 1"</span>,
  weeks: <span class="oc-tok-c">6</span>, <span class="oc-tok-m">// from idea to launch</span>
});</pre>
            </div>
```

React:

```tsx
import { CodeWindow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <CodeWindow title="project.ts" copy={false} className="inline-size-cap-30">
      <pre className="oc-code-window__body"><span className="oc-tok-k">const</span> project = <span className="oc-tok-f">plan</span>({"{"}{"\n"}  customer: <span className="oc-tok-s">"Customer 1"</span>,{"\n"}  weeks: <span className="oc-tok-c">6</span>, <span className="oc-tok-m">// from idea to launch</span>{"\n"}{"});"}</pre>
    </CodeWindow>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCodeWindow } from '@birdycom/omniaui-vue'
</script>

<template>
  <!-- the default slot replaces the body: hand-written tokens -->
  <OcCodeWindow title="project.ts" :copy="false" class="inline-size-cap-30">
<pre class="oc-code-window__body"><span class="oc-tok-k">const</span> project = <span class="oc-tok-f">plan</span>({
  customer: <span class="oc-tok-s">"Customer 1"</span>,
  weeks: <span class="oc-tok-c">6</span>, <span class="oc-tok-m">// from idea to launch</span>
});</pre>
  </OcCodeWindow>
</template>
```

Blade:

```blade
{{-- the slot replaces the body: hand-written tokens --}}
<x-oc::code-window title="project.ts" :copy="false" class="inline-size-cap-30">
<pre class="oc-code-window__body"><span class="oc-tok-k">const</span> project = <span class="oc-tok-f">plan</span>({
  customer: <span class="oc-tok-s">"Customer 1"</span>,
  weeks: <span class="oc-tok-c">6</span>, <span class="oc-tok-m">// from idea to launch</span>
});</pre>
</x-oc::code-window>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseCodeTokens extends Component
{
    public string $customer = 'Customer 1';

    public int $weeks = 6;

    public function render()
    {
        return view('livewire.showcase-code-tokens');
    }
}

{{-- resources/views/livewire/showcase-code-tokens.blade.php --}}
<div>
    <x-oc::code-window title="project.ts" :copy="false" class="inline-size-cap-30">
<pre class="oc-code-window__body"><span class="oc-tok-k">const</span> project = <span class="oc-tok-f">plan</span>({
  customer: <span class="oc-tok-s">"{{ $customer }}"</span>,
  weeks: <span class="oc-tok-c">{{ $weeks }}</span>, <span class="oc-tok-m">// from idea to launch</span>
});</pre>
    </x-oc::code-window>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-code-window inline-size-cap-30">
                  <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">project.ts</span></div>
    <pre class="oc-code-window__body"><span class="oc-tok-k">const</span> project = <span class="oc-tok-f">plan</span>({
      customer: <span class="oc-tok-s">"Customer 1"</span>,
      weeks: <span class="oc-tok-c">6</span>, <span class="oc-tok-m">// from idea to launch</span>
    });</pre>
                </div>
    """
}
```

### Backdrop in your own colors

A theme sets the blobs and the grid with tokens: `--oc-backdrop-1`, `-2`, `-3`, `--oc-backdrop-3-opacity` and `--oc-backdrop-grid`, on `:root` or on the backdrop itself.

#### Backdrop with theme colors

HTML:

```html
<div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
  <div class="oc-backdrop oc-backdrop--local oc-backdrop--vivid" aria-hidden="true"><i class="oc-backdrop__blob"></i><i class="oc-backdrop__grid"></i></div>
  <p class="oc-eyebrow">Your colors</p>
  <h3 class="oc-display oc-display--md m-0">Same depth, own palette</h3>
</div>
```

React:

```tsx
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div className="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
      <div className="oc-backdrop oc-backdrop--local oc-backdrop--vivid" aria-hidden="true"><i className="oc-backdrop__blob" /><i className="oc-backdrop__grid" /></div>
      <p className="oc-eyebrow">Your colors</p>
      <h3 className="oc-display oc-display--md m-0">Same depth, own palette</h3>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
    <div class="oc-backdrop oc-backdrop--local oc-backdrop--vivid" aria-hidden="true"><i class="oc-backdrop__blob"></i><i class="oc-backdrop__grid"></i></div>
    <p class="oc-eyebrow">Your colors</p>
    <h3 class="oc-display oc-display--md m-0">Same depth, own palette</h3>
  </div>
</template>
```

Blade:

```blade
<div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
  <div class="oc-backdrop oc-backdrop--local oc-backdrop--vivid" aria-hidden="true"><i class="oc-backdrop__blob"></i><i class="oc-backdrop__grid"></i></div>
  <p class="oc-eyebrow">Your colors</p>
  <h3 class="oc-display oc-display--md m-0">Same depth, own palette</h3>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowcaseBackdropWithThemeColors extends Component
{
    public function render()
    {
        return view('livewire.showcase-backdrop-with-theme-colors');
    }
}

{{-- resources/views/livewire/showcase-backdrop-with-theme-colors.blade.php --}}
<div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
  <div class="oc-backdrop oc-backdrop--local oc-backdrop--vivid" aria-hidden="true"><i class="oc-backdrop__blob"></i><i class="oc-backdrop__grid"></i></div>
  <p class="oc-eyebrow">Your colors</p>
  <h3 class="oc-display oc-display--md m-0">Same depth, own palette</h3>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="relative w-full overflow-hidden p-4 round-3 isolate min-block-size-14">
      <div class="oc-backdrop oc-backdrop--local oc-backdrop--vivid" aria-hidden="true"><i class="oc-backdrop__blob"></i><i class="oc-backdrop__grid"></i></div>
      <p class="oc-eyebrow">Your colors</p>
      <h3 class="oc-display oc-display--md m-0">Same depth, own palette</h3>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/showcase.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-accent--{blue,cyan,green,orange,red,violet,yellow}` | Sets --oc-accent-from / --oc-accent-to (Omnia tokens) for the element and its children |
| `.oc-eyebrow` · `.oc-display` · `.oc-lead` | Label, large clamp() title, intro text |
| `.oc-text-gradient` · `.oc-text-accent` | Brand gradient / accent gradient text |
| `.oc-btn--gradient` · `.oc-btn--glass` · `.oc-btn--pill` | Showcase buttons |
| `.oc-icon-tile` (--sm, --lg, --xl, --float) | Accent tile for icons and logos |
| `.oc-product-card` · `.oc-card-grid` | Card with hover lift + glow, responsive grid |
| `.oc-code-window` · `.oc-browser-frame` | Editor and browser frames |
| `.oc-stat-strip` · `.oc-spotlight` | Number strip, flagship panel |
| `.oc-steps` · `.oc-timeline` · `.oc-marquee` | Process, history, scrolling row |
| `.oc-fact-list` · `.oc-tag-list` · `.oc-check-list` · `.oc-pill` | Lists and labels |
| `.oc-site-header` · `.oc-site-footer` | Site chrome (see the blocks) |
| `.oc-backdrop` · `.oc-reveal` · `.oc-container` · `.oc-section-pad` · `.oc-split` | Page background, scroll reveal, layout helpers |
| `.oc-split--lead` · `--media` · `--oc-split-cols` · `.oc-split__media` | Split with the text column wider (1.25 : 1) or the image column wider (1 : 1.15), one column up to 960px; your own ratio in `--oc-split-cols`; the media column comes first on a phone |
| `.oc-tok-k` · `-s` · `-c` · `-f` · `-m` | Keyword, string, constant, function and muted text in a hand-written `.oc-code-window` (the window syntax colors) |
| `--oc-spotlight-cols` · `--oc-spotlight-module-bg` | Columns of the spotlight and the background of its module items |
| `--oc-backdrop-1` · `-2` · `-3` · `--oc-backdrop-3-opacity` · `--oc-backdrop-grid` | Colors of the backdrop blobs and grid lines |
| `.oc-band` · `.oc-stat-strip--plain` | Full-width band (`--oc-band-bg`) and a strip without its own lines, to put in it |
| `.oc-split--top · --oc-split-cols-wide` | Columns aligned at the top; your own ratio that only applies above 960px (the split still stacks on a phone). |
| `--oc-spotlight-cols` | Ratio of the spotlight above 960px; on a smaller screen it stacks. |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@property`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@property) | ✓ 85 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 71 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 14.0 | ✓ 60 |
| [`counter()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/counter) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9.2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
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
