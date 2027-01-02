# Hero Block

Source: https://omniaui.eu/ui/blocks/hero (version 0.19.10)

Full-width hero sections for landing pages: centered or split layout. [All blocks](./blocks.md).

## Examples

Live block with the HTML that builds it (HTML tab). Colors come from the theme tokens, so it follows light and dark mode.

#### Hero - centered

HTML:

```html
<div class="oc-block-hero">
  <span class="oc-block-hero-badge">New: purchase orders</span>
  <h2>Quotes, invoices and stock in one app</h2>
  <p>Company 1 builds business software for small teams: one web application instead of five separate tools.</p>
  <div class="oc-block-hero-actions">
    <button class="oc-btn oc-btn--lg">Book a demo</button>
    <button class="oc-btn oc-btn--outline oc-btn--lg">See the modules</button>
  </div>
</div>
```

React:

```tsx
import { BlockHero, Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockHero
      headingLevel={2}
      badge="New: purchase orders"
      title="Quotes, invoices and stock in one app"
      description="Company 1 builds business software for small teams: one web application instead of five separate tools."
      actions={<>
        <Button size="lg">Book a demo</Button>
        <Button size="lg" variant="outline">See the modules</Button>
      </>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockHero, OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBlockHero
    :heading-level="2"
    badge="New: purchase orders"
    title="Quotes, invoices and stock in one app"
    text="Company 1 builds business software for small teams: one web application instead of five separate tools."
  >
    <template #actions>
      <OcButton size="lg">Book a demo</OcButton>
      <OcButton size="lg" variant="outline">See the modules</OcButton>
    </template>
  </OcBlockHero>
</template>
```

Blade:

```blade
<x-oc::block.hero heading-level="2" badge="New: purchase orders" title="Quotes, invoices and stock in one app"
    text="Company 1 builds business software for small teams: one web application instead of five separate tools.">
    <x-slot:actions>
        <x-oc::button size="lg" href="/demo">Book a demo</x-oc::button>
        <x-oc::button size="lg" variant="outline" href="/modules">See the modules</x-oc::button>
    </x-slot:actions>
</x-oc::block.hero>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeroCentered extends Component
{
    public function render()
    {
        return view('livewire.hero-centered');
    }
}

{{-- resources/views/livewire/hero-centered.blade.php --}}
<div>
    <x-oc::block.hero heading-level="2" badge="New: purchase orders" title="Quotes, invoices and stock in one app"
        text="Company 1 builds business software for small teams: one web application instead of five separate tools.">
        <x-slot:actions>
            <x-oc::button size="lg" href="/demo">Book a demo</x-oc::button>
            <x-oc::button size="lg" variant="outline" href="/modules">See the modules</x-oc::button>
        </x-slot:actions>
    </x-oc::block.hero>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-hero">
      <span class="oc-block-hero-badge">New: purchase orders</span>
      <h2>Quotes, invoices and stock in one app</h2>
      <p>Company 1 builds business software for small teams: one web application instead of five separate tools.</p>
      <div class="oc-block-hero-actions">
        <button class="oc-btn oc-btn--lg">Book a demo</button>
        <button class="oc-btn oc-btn--outline oc-btn--lg">See the modules</button>
      </div>
    </div>
    """
}
```

### Split

Text and buttons on the left, room for a screenshot of your product on the right.

#### Hero - split

HTML:

```html
<div class="oc-block-hero-split">
  <div>
    <h2>From quote to invoice without typing twice</h2>
    <p>A quote becomes an order, the order becomes an invoice and the stock follows. Your accountant gets the export.</p>
    <div class="oc-block-hero-actions oc-block-hero-actions--start">
      <button class="oc-btn">Book a demo</button>
      <button class="oc-btn oc-btn--ghost">How it works</button>
    </div>
  </div>
  <div class="oc-block-hero-visual"><img src="/img/blocks/dashboard-01.jpg" alt="Dashboard of Company 1" width="640" height="400"></div>
</div>
```

React:

```tsx
import { BlockHeroSplit, Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockHeroSplit
      headingLevel={2}
      title="From quote to invoice without typing twice"
      description="A quote becomes an order, the order becomes an invoice and the stock follows. Your accountant gets the export."
      actions={<>
        <Button>Book a demo</Button>
        <Button variant="ghost">How it works</Button>
      </>}
      visual={<img src="/img/dashboard.jpg" alt="Dashboard of Company 1" width={640} height={400} />}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockHeroSplit, OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBlockHeroSplit
    :heading-level="2"
    title="From quote to invoice without typing twice"
    text="A quote becomes an order, the order becomes an invoice and the stock follows. Your accountant gets the export."
  >
    <template #actions>
      <OcButton>Book a demo</OcButton>
      <OcButton variant="ghost">How it works</OcButton>
    </template>
    <template #visual><img src="/img/dashboard.jpg" alt="Dashboard of Company 1" width="640" height="400"></template>
  </OcBlockHeroSplit>
</template>
```

Blade:

```blade
<x-oc::block.hero-split heading-level="2" title="From quote to invoice without typing twice"
    text="A quote becomes an order, the order becomes an invoice and the stock follows. Your accountant gets the export.">
    <x-slot:actions>
        <x-oc::button href="/demo">Book a demo</x-oc::button>
        <x-oc::button variant="ghost" href="/how-it-works">How it works</x-oc::button>
    </x-slot:actions>
    <x-slot:visual><img src="/img/dashboard.jpg" alt="Dashboard of Company 1" width="640" height="400"></x-slot:visual>
</x-oc::block.hero-split>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeroSplit extends Component
{
    public function render()
    {
        return view('livewire.hero-split');
    }
}

{{-- resources/views/livewire/hero-split.blade.php --}}
<div>
    <x-oc::block.hero-split heading-level="2" title="From quote to invoice without typing twice"
        text="A quote becomes an order, the order becomes an invoice and the stock follows. Your accountant gets the export.">
        <x-slot:actions>
            <x-oc::button href="/demo">Book a demo</x-oc::button>
            <x-oc::button variant="ghost" href="/how-it-works">How it works</x-oc::button>
        </x-slot:actions>
        <x-slot:visual><img src="/img/dashboard.jpg" alt="Dashboard of Company 1" width="640" height="400"></x-slot:visual>
    </x-oc::block.hero-split>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-hero-split">
      <div>
        <h2>From quote to invoice without typing twice</h2>
        <p>A quote becomes an order, the order becomes an invoice and the stock follows. Your accountant gets the export.</p>
        <div class="oc-block-hero-actions oc-block-hero-actions--start">
          <button class="oc-btn">Book a demo</button>
          <button class="oc-btn oc-btn--ghost">How it works</button>
        </div>
      </div>
      <div class="oc-block-hero-visual"><img src="/img/blocks/dashboard-01.jpg" alt="Dashboard of Company 1" width="640" height="400"></div>
    </div>
    """
}
```

### Page hero

The page header at the top of an inner page: eyebrow, title, one line of text and buttons (the `.oc-hero` of these docs). Add it with `npx omniaui add page-hero`.

#### Hero - page hero

HTML:

```html
<section class="oc-hero">
  <span class="oc-hero-eyebrow">Services</span>
  <h1 class="oc-hero-title">Kitchens made to measure</h1>
  <p class="oc-hero-text">Company 1 draws, builds and installs your kitchen, with one contact person from the first visit to the last screw.</p>
  <div class="oc-hero-actions">
    <a class="oc-btn" href="#contact">Plan a visit</a>
    <a class="oc-btn oc-btn--outline" href="#projects">See projects</a>
  </div>
</section>
```

React:

```tsx
import { BlockPageHero, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockPageHero
      eyebrow="Services"
      title="Kitchens made to measure"
      description="Company 1 draws, builds and installs your kitchen, with one contact person from the first visit to the last screw."
      actions={<>
        <ButtonLink href="#contact">Plan a visit</ButtonLink>
        <ButtonLink href="#projects" variant="outline">See projects</ButtonLink>
      </>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockPageHero, OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBlockPageHero
    eyebrow="Services"
    title="Kitchens made to measure"
    text="Company 1 draws, builds and installs your kitchen, with one contact person from the first visit to the last screw."
  >
    <template #actions>
      <OcButton href="#contact">Plan a visit</OcButton>
      <OcButton href="#projects" variant="outline">See projects</OcButton>
    </template>
  </OcBlockPageHero>
</template>
```

Blade:

```blade
<x-oc::block.page-hero>
    <x-slot:eyebrow>Services</x-slot:eyebrow>
    <x-slot:title>Kitchens made to measure</x-slot:title>
    <x-slot:text>Company 1 draws, builds and installs your kitchen, with one contact person from the first visit to the last screw.</x-slot:text>
    <x-slot:actions>
        <x-oc::button href="#contact">Plan a visit</x-oc::button>
        <x-oc::button href="#projects" variant="outline">See projects</x-oc::button>
    </x-slot:actions>
</x-oc::block.page-hero>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PageHero extends Component
{
    public function render()
    {
        return view('livewire.page-hero');
    }
}

{{-- resources/views/livewire/page-hero.blade.php --}}
<div>
    <x-oc::block.page-hero>
        <x-slot:eyebrow>Services</x-slot:eyebrow>
        <x-slot:title>Kitchens made to measure</x-slot:title>
        <x-slot:text>Company 1 draws, builds and installs your kitchen, with one contact person from the first visit to the last screw.</x-slot:text>
        <x-slot:actions>
            <x-oc::button href="#contact">Plan a visit</x-oc::button>
            <x-oc::button href="#projects" variant="outline">See projects</x-oc::button>
        </x-slot:actions>
    </x-oc::block.page-hero>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-hero">
      <span class="oc-hero-eyebrow">Services</span>
      <h1 class="oc-hero-title">Kitchens made to measure</h1>
      <p class="oc-hero-text">Company 1 draws, builds and installs your kitchen, with one contact person from the first visit to the last screw.</p>
      <div class="oc-hero-actions">
        <a class="oc-btn" href="#contact">Plan a visit</a>
        <a class="oc-btn oc-btn--outline" href="#projects">See projects</a>
      </div>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add hero
# React, Vue and Blade
npx omniaui add hero -f react
npx omniaui add hero -f vue
npx omniaui add hero -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-block-hero` | Centered hero wrapper |
| `.oc-block-hero-badge` | Pill badge above headline |
| `.oc-block-hero-actions` | Flex row for CTA buttons |
| `.oc-block-hero-split` | Two-column grid hero |
| `.oc-block-hero-visual` | Image/visual placeholder in split layout |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockHero } from "@birdycom/omniaui-react";
<BlockHero />
<!-- Vue -->
import { OcBlockHero } from "@birdycom/omniaui-vue";
<OcBlockHero />
<!-- Laravel Blade -->
<x-oc::block.hero />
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
| `packages/blocks/blocks/hero-code.html` | Copy-paste markup |
| `packages/blocks/blocks/hero-orbit.html` | Copy-paste markup |
| `packages/blocks/blocks/hero-split.html` | Copy-paste markup |
| `packages/blocks/blocks/hero.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockHero.tsx` / `packages/vue/src/blocks/OcBlockHero.vue` | Wrappers |
| `resources/views/components/block/hero.blade.php` | Laravel: `<x-oc::block.hero>` |
