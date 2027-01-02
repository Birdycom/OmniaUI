# Hero with code window

Source: https://omniaui.eu/ui/blocks/hero-code (version 0.19.10)

Landing hero: eyebrow, display title with a gradient word, lead text, gradient and glass buttons, and a code window surrounded by floating icon tiles. Install with `npx omniaui add hero-code`. [All blocks](./blocks.md).

## Example

A hero with eyebrow, a title with one colored word, two buttons and a code window with small marks floating around it.

### Hero with code window

#### Hero with code window

HTML:

```html
<section class="oc-section-pad">
  <div class="oc-container oc-split">
    <div>
      <p class="oc-eyebrow">Software development &middot; for small companies</p>
      <h2 class="oc-display">One app for quotes, orders and <span class="oc-text-gradient">invoices</span>.</h2>
      <p class="oc-lead">From a modular ERP to a custom app for a single customer: we design, build and maintain web applications, desktop tools and plugins.</p>
      <div class="flex flex-wrap gap-1 mt-2">
        <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#software">View our software &rarr;</a>
        <a class="oc-btn oc-btn--glass oc-btn--lg" href="#contact">Discuss your project</a>
      </div>
    </div>
    <div class="relative p-2">
      <span class="oc-icon-tile oc-icon-tile--float oc-accent--green absolute oc-block-hero-tile--1" aria-hidden="true">&#9670;</span>
      <span class="oc-icon-tile oc-icon-tile--float oc-accent--violet absolute oc-block-hero-tile--2" aria-hidden="true">&#9673;</span>
      <span class="oc-icon-tile oc-icon-tile--float oc-accent--orange absolute oc-block-hero-tile--3" aria-hidden="true">&#9650;</span>
      <div class="oc-code-window oc-code-window--dark">
        <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">projects.php</span></div>
<pre class="oc-code-window__body">return [
  'erp'    => Erp::class,
  'design' => OmniaCSS::class,
  'next'   => YourProject::class,
];</pre>
      </div>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockHeroCode, ButtonLink } from "@birdycom/omniaui-react";

const code = `return [
  'erp'    => Erp::class,
  'design' => OmniaCSS::class,
  'next'   => YourProject::class,
];`;

export function Example() {
  return (
    <BlockHeroCode headingLevel={2}
      eyebrow="Software development · for small companies"
      title={<>One app for quotes, orders and <span className="oc-text-gradient">invoices</span>.</>}
      lead="From a modular ERP to a custom app for a single customer: we design, build and maintain web applications, desktop tools and plugins."
      actions={<>
        <ButtonLink variant="gradient" size="lg" href="#software">View our software →</ButtonLink>
        <ButtonLink variant="glass" size="lg" href="#contact">Discuss your project</ButtonLink>
      </>}
      codeTitle="projects.php"
      code={code}
      tiles={[
        { glyph: "◆", accent: "green", className: "oc-block-hero-tile--1" },
        { glyph: "◉", accent: "violet", className: "oc-block-hero-tile--2" },
        { glyph: "▲", accent: "orange", className: "oc-block-hero-tile--3" },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockHeroCode, OcButton } from "@birdycom/omniaui-vue";

const code = `return [
  'erp'    => Erp::class,
  'design' => OmniaCSS::class,
  'next'   => YourProject::class,
];`;
const tiles = [
  { glyph: "◆", accent: "green", class: "oc-block-hero-tile--1" },
  { glyph: "◉", accent: "violet", class: "oc-block-hero-tile--2" },
  { glyph: "▲", accent: "orange", class: "oc-block-hero-tile--3" },
];
</script>

<template>
  <OcBlockHeroCode :heading-level="2"
    eyebrow="Software development · for small companies"
    title="One app for quotes, orders and"
    highlight="invoices"
    title-end="."
    lead="From a modular ERP to a custom app for a single customer: we design, build and maintain web applications, desktop tools and plugins."
    code-title="projects.php"
    :code="code"
    :tiles="tiles"
  >
    <template #actions>
      <OcButton variant="gradient" size="lg" href="#software">View our software →</OcButton>
      <OcButton variant="glass" size="lg" href="#contact">Discuss your project</OcButton>
    </template>
  </OcBlockHeroCode>
</template>
```

Blade:

```blade
@php
    $code = <<<'PHP'
    return [
      'erp'    => Erp::class,
      'design' => OmniaCSS::class,
      'next'   => YourProject::class,
    ];
    PHP;
@endphp
<x-oc::block.hero-code heading-level="2" eyebrow="Software development · for small companies"
    lead="From a modular ERP to a custom app for a single customer: we design, build and maintain web applications, desktop tools and plugins."
    code-title="projects.php" :code="$code"
    :tiles="[
        ['glyph' => '◆', 'accent' => 'green', 'class' => 'oc-block-hero-tile--1'],
        ['glyph' => '◉', 'accent' => 'violet', 'class' => 'oc-block-hero-tile--2'],
        ['glyph' => '▲', 'accent' => 'orange', 'class' => 'oc-block-hero-tile--3'],
    ]">
    <x-slot:title>One app for quotes, orders and <span class="oc-text-gradient">invoices</span>.</x-slot:title>
    <x-slot:actions>
        <x-oc::button variant="gradient" size="lg" href="#software">View our software →</x-oc::button>
        <x-oc::button variant="glass" size="lg" href="#contact">Discuss your project</x-oc::button>
    </x-slot:actions>
</x-oc::block.hero-code>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeroCodeHeroWithCodeWindow extends Component
{
    public string $code = <<<'PHP'
        return [
          'erp'    => Erp::class,
          'design' => OmniaCSS::class,
          'next'   => YourProject::class,
        ];
        PHP;

    public function render()
    {
        return view('livewire.hero-code-hero-with-code-window');
    }
}

{{-- resources/views/livewire/hero-code-hero-with-code-window.blade.php --}}
<div>
    <x-oc::block.hero-code heading-level="2" eyebrow="Software development · for small companies"
        lead="From a modular ERP to a custom app for a single customer: we design, build and maintain web applications, desktop tools and plugins."
        code-title="projects.php" :code="$code"
        :tiles="[
            ['glyph' => '◆', 'accent' => 'green', 'class' => 'oc-block-hero-tile--1'],
            ['glyph' => '◉', 'accent' => 'violet', 'class' => 'oc-block-hero-tile--2'],
            ['glyph' => '▲', 'accent' => 'orange', 'class' => 'oc-block-hero-tile--3'],
        ]">
        <x-slot:title>One app for quotes, orders and <span class="oc-text-gradient">invoices</span>.</x-slot:title>
        <x-slot:actions>
            <x-oc::button variant="gradient" size="lg" href="#software">View our software →</x-oc::button>
            <x-oc::button variant="glass" size="lg" href="#contact">Discuss your project</x-oc::button>
        </x-slot:actions>
    </x-oc::block.hero-code>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-section-pad">
      <div class="oc-container oc-split">
        <div>
          <p class="oc-eyebrow">Software development &middot; for small companies</p>
          <h2 class="oc-display">One app for quotes, orders and <span class="oc-text-gradient">invoices</span>.</h2>
          <p class="oc-lead">From a modular ERP to a custom app for a single customer: we design, build and maintain web applications, desktop tools and plugins.</p>
          <div class="flex flex-wrap gap-1 mt-2">
            <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#software">View our software &rarr;</a>
            <a class="oc-btn oc-btn--glass oc-btn--lg" href="#contact">Discuss your project</a>
          </div>
        </div>
        <div class="relative p-2">
          <span class="oc-icon-tile oc-icon-tile--float oc-accent--green absolute oc-block-hero-tile--1" aria-hidden="true">&#9670;</span>
          <span class="oc-icon-tile oc-icon-tile--float oc-accent--violet absolute oc-block-hero-tile--2" aria-hidden="true">&#9673;</span>
          <span class="oc-icon-tile oc-icon-tile--float oc-accent--orange absolute oc-block-hero-tile--3" aria-hidden="true">&#9650;</span>
          <div class="oc-code-window oc-code-window--dark">
            <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">projects.php</span></div>
    <pre class="oc-code-window__body">return [
      'erp'    => Erp::class,
      'design' => OmniaCSS::class,
      'next'   => YourProject::class,
    ];</pre>
          </div>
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
npx omniaui add hero-code
# React, Vue and Blade
npx omniaui add hero-code -f react
npx omniaui add hero-code -f vue
npx omniaui add hero-code -f blade
```

## Reference

Styles live in `packages/ui/src/showcase.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-eyebrow` | Small uppercase label |
| `.oc-display` | Large responsive title (clamp) |
| `.oc-text-gradient` | Brand gradient text |
| `.oc-lead` | Intro paragraph |
| `.oc-code-window` | Editor frame: __bar, __title, __body |
| `.oc-icon-tile--float` | Floating icon tile animation |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockHeroCode } from "@birdycom/omniaui-react";
<BlockHeroCode />
<!-- Vue -->
import { OcBlockHeroCode } from "@birdycom/omniaui-vue";
<OcBlockHeroCode />
<!-- Laravel Blade -->
<x-oc::block.hero-code />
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
| `packages/react/src/blocks/BlockHeroCode.tsx` / `packages/vue/src/blocks/OcBlockHeroCode.vue` | Wrappers |
| `resources/views/components/block/hero-code.blade.php` | Laravel: `<x-oc::block.hero-code>` |
