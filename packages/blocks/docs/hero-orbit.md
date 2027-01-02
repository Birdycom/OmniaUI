# Hero with orbit

Source: https://omniaui.eu/ui/blocks/hero-orbit (version 0.19.10)

A variant of the [hero with code window](./hero-code.md): the product marks slowly orbit around the window on a dashed ring, and stay upright while they turn. With reduced motion they stand still. Install with `npx omniaui add hero-orbit`. [All blocks](./blocks.md).

## Examples

Place each mark with `style="--oc-orbit-angle: 60deg"`. The ring radius follows the width of the visual (container units).

#### Hero with orbit

HTML:

```html
<section class="oc-block-orbit oc-section-pad">
  <div class="oc-container oc-split">
    <div>
      <p class="oc-eyebrow">Software studio · since 2012</p>
      <h2 class="oc-display oc-display--md">One team for all your <span class="oc-text-gradient">software</span>.</h2>
      <p class="oc-lead">Business apps, websites and desktop tools. We design, build and maintain them, and stay your single point of contact.</p>
      <div class="flex flex-wrap gap-1 mt-2">
        <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#products">See our products →</a>
        <a class="oc-btn oc-btn--glass oc-btn--lg" href="#contact">Start a project</a>
      </div>
    </div>
    <div class="oc-block-orbit-visual">
      <div class="oc-block-orbit-ring" aria-hidden="true">
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 0deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--green">◆</span></span>
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 60deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--violet">◉</span></span>
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 120deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--orange">▲</span></span>
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 180deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--cyan">★</span></span>
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 240deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--red">♥</span></span>
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 300deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--yellow">☀</span></span>
      </div>
      <div class="oc-code-window oc-block-orbit-center">
        <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">products.php</span></div>
<pre class="oc-code-window__body">return [
  'erp'    =&gt; Product 1::class,
  'shop'   =&gt; Product 2::class,
  'design' =&gt; Product 3::class,
  'next'   =&gt; YourProject::class,
];</pre>
      </div>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockHeroOrbit, ButtonLink } from "@birdycom/omniaui-react";

const code = `return [
  'erp'    => Product 1::class,
  'shop'   => Product 2::class,
  'design' => Product 3::class,
  'next'   => YourProject::class,
];`;

export function Example() {
  return (
    <BlockHeroOrbit
      headingLevel={2}
      eyebrow="Software studio · since 2012"
      title={<>One team for all your <span className="oc-text-gradient">software</span>.</>}
      lead="Business apps, websites and desktop tools. We design, build and maintain them, and stay your single point of contact."
      actions={
        <>
          <ButtonLink variant="gradient" size="lg" href="#products">See our products →</ButtonLink>
          <ButtonLink variant="glass" size="lg" href="#contact">Start a project</ButtonLink>
        </>
      }
      marks={[
        { glyph: "◆", accent: "green" },
        { glyph: "◉", accent: "violet" },
        { glyph: "▲", accent: "orange" },
        { glyph: "★", accent: "cyan" },
        { glyph: "♥", accent: "red" },
        { glyph: "☀", accent: "yellow" },
      ]}
      codeTitle="products.php"
      code={code}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockHeroOrbit, OcButton } from '@birdycom/omniaui-vue'

const code = `return [
  'erp'    => Product 1::class,
  'shop'   => Product 2::class,
  'design' => Product 3::class,
  'next'   => YourProject::class,
];`
const marks = [
  { glyph: '◆', accent: 'green' },
  { glyph: '◉', accent: 'violet' },
  { glyph: '▲', accent: 'orange' },
  { glyph: '★', accent: 'cyan' },
  { glyph: '♥', accent: 'red' },
  { glyph: '☀', accent: 'yellow' },
]
</script>

<template>
  <OcBlockHeroOrbit
    :heading-level="2"
    eyebrow="Software studio · since 2012"
    title="One team for all your"
    highlight="software"
    title-end="."
    lead="Business apps, websites and desktop tools. We design, build and maintain them, and stay your single point of contact."
    :marks="marks"
    code-title="products.php"
    :code="code"
  >
    <template #actions>
      <OcButton variant="gradient" size="lg" href="#products">See our products →</OcButton>
      <OcButton variant="glass" size="lg" href="#contact">Start a project</OcButton>
    </template>
  </OcBlockHeroOrbit>
</template>
```

Blade:

```blade
@php
    $code = <<<'PHP'
    return [
      'erp'    => Product 1::class,
      'shop'   => Product 2::class,
      'design' => Product 3::class,
      'next'   => YourProject::class,
    ];
    PHP;
@endphp
<x-oc::block.hero-orbit :heading-level="2" eyebrow="Software studio · since 2012"
    lead="Business apps, websites and desktop tools. We design, build and maintain them, and stay your single point of contact."
    :marks="[
        ['glyph' => '◆', 'accent' => 'green'],
        ['glyph' => '◉', 'accent' => 'violet'],
        ['glyph' => '▲', 'accent' => 'orange'],
        ['glyph' => '★', 'accent' => 'cyan'],
        ['glyph' => '♥', 'accent' => 'red'],
        ['glyph' => '☀', 'accent' => 'yellow'],
    ]"
    code-title="products.php" :code="$code">
    <x-slot:title>One team for all your <span class="oc-text-gradient">software</span>.</x-slot:title>
    <x-slot:actions>
        <x-oc::button variant="gradient" size="lg" href="#products">See our products →</x-oc::button>
        <x-oc::button variant="glass" size="lg" href="#contact">Start a project</x-oc::button>
    </x-slot:actions>
</x-oc::block.hero-orbit>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeroOrbit extends Component
{
    /** @var list<array{glyph: string, accent: string}> */
    public array $products = [
        ['glyph' => '◆', 'accent' => 'green'],
        ['glyph' => '◉', 'accent' => 'violet'],
        ['glyph' => '▲', 'accent' => 'orange'],
        ['glyph' => '★', 'accent' => 'cyan'],
        ['glyph' => '♥', 'accent' => 'red'],
        ['glyph' => '☀', 'accent' => 'yellow'],
    ];

    public string $code = <<<'PHP'
        return [
          'erp'    => Product 1::class,
          'shop'   => Product 2::class,
          'design' => Product 3::class,
          'next'   => YourProject::class,
        ];
        PHP;

    public function render()
    {
        return view('livewire.hero-orbit');
    }
}

{{-- resources/views/livewire/hero-orbit.blade.php --}}
<div>
    <x-oc::block.hero-orbit :heading-level="2" eyebrow="Software studio · since 2012"
        lead="Business apps, websites and desktop tools. We design, build and maintain them, and stay your single point of contact."
        :marks="$products" code-title="products.php" :code="$code">
        <x-slot:title>One team for all your <span class="oc-text-gradient">software</span>.</x-slot:title>
        <x-slot:actions>
            <x-oc::button variant="gradient" size="lg" href="#products">See our products →</x-oc::button>
            <x-oc::button variant="glass" size="lg" href="#contact">Start a project</x-oc::button>
        </x-slot:actions>
    </x-oc::block.hero-orbit>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-orbit oc-section-pad">
      <div class="oc-container oc-split">
        <div>
          <p class="oc-eyebrow">Software studio · since 2012</p>
          <h2 class="oc-display oc-display--md">One team for all your <span class="oc-text-gradient">software</span>.</h2>
          <p class="oc-lead">Business apps, websites and desktop tools. We design, build and maintain them, and stay your single point of contact.</p>
          <div class="flex flex-wrap gap-1 mt-2">
            <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#products">See our products →</a>
            <a class="oc-btn oc-btn--glass oc-btn--lg" href="#contact">Start a project</a>
          </div>
        </div>
        <div class="oc-block-orbit-visual">
          <div class="oc-block-orbit-ring" aria-hidden="true">
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 0deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--green">◆</span></span>
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 60deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--violet">◉</span></span>
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 120deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--orange">▲</span></span>
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 180deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--cyan">★</span></span>
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 240deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--red">♥</span></span>
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 300deg;"><span class="oc-product-mark oc-product-mark--sm oc-accent--yellow">☀</span></span>
          </div>
          <div class="oc-code-window oc-block-orbit-center">
            <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">products.php</span></div>
    <pre class="oc-code-window__body">return [
      'erp'    =&gt; Product 1::class,
      'shop'   =&gt; Product 2::class,
      'design' =&gt; Product 3::class,
      'next'   =&gt; YourProject::class,
    ];</pre>
          </div>
        </div>
      </div>
    </section>
    """
}
```

### Floating marks

`.oc-block-orbit-visual--float`: up to eight marks float on fixed places around the window instead of turning on a ring, the window gets a see-through card background, and on a phone the marks are hidden. Hand-written code uses the [token classes](https://omniaui.eu/ui/components/showcase#code-tokens).

#### Hero with floating marks

HTML:

```html
<section class="oc-block-orbit oc-section-pad">
  <div class="oc-container oc-split oc-split--lead">
    <div>
      <p class="oc-eyebrow">Software studio · since 2012</p>
      <h2 class="oc-display oc-display--md">Software that <span class="oc-text-gradient">fits</span>.</h2>
      <p class="oc-lead">Business apps, websites and IT from one team.</p>
      <div class="oc-actions">
        <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#products">See our products</a>
        <a class="oc-btn oc-btn--glass oc-btn--lg" href="#contact">Start a project</a>
      </div>
    </div>
    <div class="oc-block-orbit-visual oc-block-orbit-visual--float">
      <div class="oc-block-orbit-ring" aria-hidden="true">
        <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--green">◆</span></span>
        <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--violet">◉</span></span>
        <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--orange">▲</span></span>
        <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--cyan">★</span></span>
        <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--red">♥</span></span>
        <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--yellow">☀</span></span>
        <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--blue">■</span></span>
        <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--green">●</span></span>
      </div>
      <div class="oc-code-window oc-block-orbit-center">
        <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">company.ts</span></div>
<pre class="oc-code-window__body"><span class="oc-tok-k">export const</span> company = {
  name: <span class="oc-tok-s">"Company 1"</span>,
  since: <span class="oc-tok-c">2012</span>,
  apps: <span class="oc-tok-f">build</span>(), <span class="oc-tok-m">// web</span>
};</pre>
      </div>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockHeroOrbit, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockHeroOrbit
      headingLevel={2}
      splitLead
      float
      eyebrow="Software studio · since 2012"
      title={<>Software that <span className="oc-text-gradient">fits</span>.</>}
      lead="Business apps, websites and IT from one team."
      actions={
        <>
          <ButtonLink variant="gradient" size="lg" href="#products">See our products</ButtonLink>
          <ButtonLink variant="glass" size="lg" href="#contact">Start a project</ButtonLink>
        </>
      }
      marks={[
        { glyph: "◆", accent: "green" },
        { glyph: "◉", accent: "violet" },
        { glyph: "▲", accent: "orange" },
        { glyph: "★", accent: "cyan" },
        { glyph: "♥", accent: "red" },
        { glyph: "☀", accent: "yellow" },
        { glyph: "■", accent: "blue" },
        { glyph: "●", accent: "green" },
      ]}
      center={
        <div className="oc-code-window oc-block-orbit-center">
          <div className="oc-code-window__bar"><i></i><i></i><i></i><span className="oc-code-window__title">company.ts</span></div>
          <pre className="oc-code-window__body"><span className="oc-tok-k">export const</span> company = {"{"}{"\n"}  name: <span className="oc-tok-s">"Company 1"</span>,{"\n"}  since: <span className="oc-tok-c">2012</span>,{"\n"}  apps: <span className="oc-tok-f">build</span>(), <span className="oc-tok-m">// web</span>{"\n"}{"};"}</pre>
        </div>
      }
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockHeroOrbit, OcButton } from '@birdycom/omniaui-vue'

const marks = [
  { glyph: '◆', accent: 'green' },
  { glyph: '◉', accent: 'violet' },
  { glyph: '▲', accent: 'orange' },
  { glyph: '★', accent: 'cyan' },
  { glyph: '♥', accent: 'red' },
  { glyph: '☀', accent: 'yellow' },
  { glyph: '■', accent: 'blue' },
  { glyph: '●', accent: 'green' },
]
</script>

<template>
  <OcBlockHeroOrbit :heading-level="2" split-lead float eyebrow="Software studio · since 2012" title="Software that" highlight="fits" title-end="."
    lead="Business apps, websites and IT from one team." :marks="marks">
    <template #actions>
      <OcButton variant="gradient" size="lg" href="#products">See our products</OcButton>
      <OcButton variant="glass" size="lg" href="#contact">Start a project</OcButton>
    </template>
    <template #center>
      <div class="oc-code-window oc-block-orbit-center">
        <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">company.ts</span></div>
        <pre class="oc-code-window__body"><span class="oc-tok-k">export const</span> company = {
  name: <span class="oc-tok-s">"Company 1"</span>,
  since: <span class="oc-tok-c">2012</span>,
  apps: <span class="oc-tok-f">build</span>(), <span class="oc-tok-m">// web</span>
};</pre>
      </div>
    </template>
  </OcBlockHeroOrbit>
</template>
```

Blade:

```blade
<x-oc::block.hero-orbit :heading-level="2" split-lead float eyebrow="Software studio · since 2012" lead="Business apps, websites and IT from one team."
    :marks="[
        ['glyph' => '◆', 'accent' => 'green'], ['glyph' => '◉', 'accent' => 'violet'], ['glyph' => '▲', 'accent' => 'orange'], ['glyph' => '★', 'accent' => 'cyan'],
        ['glyph' => '♥', 'accent' => 'red'], ['glyph' => '☀', 'accent' => 'yellow'], ['glyph' => '■', 'accent' => 'blue'], ['glyph' => '●', 'accent' => 'green'],
    ]">
    <x-slot:title>Software that <span class="oc-text-gradient">fits</span>.</x-slot:title>
    <x-slot:actions>
        <x-oc::button variant="gradient" size="lg" href="#products">See our products</x-oc::button>
        <x-oc::button variant="glass" size="lg" href="#contact">Start a project</x-oc::button>
    </x-slot:actions>
    {{-- the center slot fills the code window: here with token classes --}}
    <x-slot:center>
        <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">company.ts</span></div>
<pre class="oc-code-window__body"><span class="oc-tok-k">export const</span> company = {
  name: <span class="oc-tok-s">"Company 1"</span>,
  since: <span class="oc-tok-c">2012</span>,
  apps: <span class="oc-tok-f">build</span>(), <span class="oc-tok-m">// web</span>
};</pre>
    </x-slot:center>
</x-oc::block.hero-orbit>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeroOrbitFloat extends Component
{
    /** @var list<array{glyph: string, accent: string}> */
    public array $marks = [
        ['glyph' => '◆', 'accent' => 'green'], ['glyph' => '◉', 'accent' => 'violet'], ['glyph' => '▲', 'accent' => 'orange'], ['glyph' => '★', 'accent' => 'cyan'],
        ['glyph' => '♥', 'accent' => 'red'], ['glyph' => '☀', 'accent' => 'yellow'], ['glyph' => '■', 'accent' => 'blue'], ['glyph' => '●', 'accent' => 'green'],
    ];

    public string $company = 'Company 1';

    public function render()
    {
        return view('livewire.hero-orbit-float');
    }
}

{{-- resources/views/livewire/hero-orbit-float.blade.php --}}
<div>
    <x-oc::block.hero-orbit :heading-level="2" split-lead float eyebrow="Software studio · since 2012" lead="Business apps, websites and IT from one team." :marks="$marks">
        <x-slot:title>Software that <span class="oc-text-gradient">fits</span>.</x-slot:title>
        <x-slot:actions>
            <x-oc::button variant="gradient" size="lg" href="#products">See our products</x-oc::button>
            <x-oc::button variant="glass" size="lg" href="#contact">Start a project</x-oc::button>
        </x-slot:actions>
        <x-slot:center>
            <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">company.ts</span></div>
<pre class="oc-code-window__body"><span class="oc-tok-k">export const</span> company = {
  name: <span class="oc-tok-s">"{{ $company }}"</span>,
  since: <span class="oc-tok-c">2012</span>,
  apps: <span class="oc-tok-f">build</span>(), <span class="oc-tok-m">// web</span>
};</pre>
        </x-slot:center>
    </x-oc::block.hero-orbit>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-orbit oc-section-pad">
      <div class="oc-container oc-split oc-split--lead">
        <div>
          <p class="oc-eyebrow">Software studio · since 2012</p>
          <h2 class="oc-display oc-display--md">Software that <span class="oc-text-gradient">fits</span>.</h2>
          <p class="oc-lead">Business apps, websites and IT from one team.</p>
          <div class="oc-actions">
            <a class="oc-btn oc-btn--gradient oc-btn--lg" href="#products">See our products</a>
            <a class="oc-btn oc-btn--glass oc-btn--lg" href="#contact">Start a project</a>
          </div>
        </div>
        <div class="oc-block-orbit-visual oc-block-orbit-visual--float">
          <div class="oc-block-orbit-ring" aria-hidden="true">
            <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--green">◆</span></span>
            <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--violet">◉</span></span>
            <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--orange">▲</span></span>
            <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--cyan">★</span></span>
            <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--red">♥</span></span>
            <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--yellow">☀</span></span>
            <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--blue">■</span></span>
            <span class="oc-block-orbit-mark"><span class="oc-product-mark oc-product-mark--sm oc-accent--green">●</span></span>
          </div>
          <div class="oc-code-window oc-block-orbit-center">
            <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">company.ts</span></div>
    <pre class="oc-code-window__body"><span class="oc-tok-k">export const</span> company = {
      name: <span class="oc-tok-s">"Company 1"</span>,
      since: <span class="oc-tok-c">2012</span>,
      apps: <span class="oc-tok-f">build</span>(), <span class="oc-tok-m">// web</span>
    };</pre>
          </div>
        </div>
      </div>
    </section>
    """
}
```

### Big product mark in the center

A big product mark in the middle with the small marks turning around it on a faster orbit: `centerMark`, `softMarks`, `markSize`, `startAngle` and `duration`, with `headingLevel` 2 for a hero lower on the page.

#### Big product mark in the center, faster orbit

HTML:

```html
<section class="oc-block-orbit oc-section-pad">
  <div class="oc-container oc-split">
    <div>
      <p class="oc-eyebrow">Product 1</p>
      <h2 class="oc-display oc-display--md">Every module, <span class="oc-text-gradient">one app</span>.</h2>
      <p class="oc-lead">Invoicing, stock, planning and CRM share one database and one login.</p>
    </div>
    <div class="oc-block-orbit-visual oc-block-orbit-visual--duration-30">
      <div class="oc-block-orbit-ring" aria-hidden="true">
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 45deg;"><span class="oc-product-mark oc-product-mark--soft oc-accent--green">€</span></span>
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 135deg;"><span class="oc-product-mark oc-product-mark--soft oc-accent--orange">▦</span></span>
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 225deg;"><span class="oc-product-mark oc-product-mark--soft oc-accent--cyan">◷</span></span>
        <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 315deg;"><span class="oc-product-mark oc-product-mark--soft oc-accent--violet">☻</span></span>
      </div>
      <span class="oc-block-orbit-center oc-product-mark oc-product-mark--xl oc-accent--blue oc-block-orbit-center--mark" aria-hidden="true">◆</span>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockHeroOrbit } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockHeroOrbit
      headingLevel={2}
      eyebrow="Product 1"
      title={<>Every module, <span className="oc-text-gradient">one app</span>.</>}
      lead="Invoicing, stock, planning and CRM share one database and one login."
      duration="30s"
      startAngle={45}
      markSize="md"
      softMarks
      marks={[
        { glyph: "€", accent: "green" },
        { glyph: "▦", accent: "orange" },
        { glyph: "◷", accent: "cyan" },
        { glyph: "☻", accent: "violet" },
      ]}
      centerMark={{ glyph: "◆", accent: "blue" }}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockHeroOrbit } from '@birdycom/omniaui-vue'

const marks = [
  { glyph: '€', accent: 'green' },
  { glyph: '▦', accent: 'orange' },
  { glyph: '◷', accent: 'cyan' },
  { glyph: '☻', accent: 'violet' },
]
</script>

<template>
  <OcBlockHeroOrbit :heading-level="2" eyebrow="Product 1" title="Every module," highlight="one app" title-end="."
    lead="Invoicing, stock, planning and CRM share one database and one login."
    duration="30s" :start-angle="45" mark-size="md" soft-marks :marks="marks" :center-mark="{ glyph: '◆', accent: 'blue' }" />
</template>
```

Blade:

```blade
<x-oc::block.hero-orbit :heading-level="2" eyebrow="Product 1" lead="Invoicing, stock, planning and CRM share one database and one login." :actions="false"
    duration="30s" :start-angle="45" mark-size="md" soft-marks :center-mark="['glyph' => '◆', 'accent' => 'blue']"
    :marks="[['glyph' => '€', 'accent' => 'green'], ['glyph' => '▦', 'accent' => 'orange'], ['glyph' => '◷', 'accent' => 'cyan'], ['glyph' => '☻', 'accent' => 'violet']]">
    <x-slot:title>Every module, <span class="oc-text-gradient">one app</span>.</x-slot:title>
</x-oc::block.hero-orbit>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeroOrbitCenterMark extends Component
{
    /** @var list<array{glyph: string, accent: string}> */
    public array $modules = [
        ['glyph' => '€', 'accent' => 'green'],
        ['glyph' => '▦', 'accent' => 'orange'],
        ['glyph' => '◷', 'accent' => 'cyan'],
        ['glyph' => '☻', 'accent' => 'violet'],
    ];

    public function render()
    {
        return view('livewire.hero-orbit-center-mark');
    }
}

{{-- resources/views/livewire/hero-orbit-center-mark.blade.php --}}
<div>
    <x-oc::block.hero-orbit :heading-level="2" eyebrow="Product 1" lead="Invoicing, stock, planning and CRM share one database and one login." :actions="false"
        duration="30s" :start-angle="45" mark-size="md" soft-marks :marks="$modules" :center-mark="['glyph' => '◆', 'accent' => 'blue']">
        <x-slot:title>Every module, <span class="oc-text-gradient">one app</span>.</x-slot:title>
    </x-oc::block.hero-orbit>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-orbit oc-section-pad">
      <div class="oc-container oc-split">
        <div>
          <p class="oc-eyebrow">Product 1</p>
          <h2 class="oc-display oc-display--md">Every module, <span class="oc-text-gradient">one app</span>.</h2>
          <p class="oc-lead">Invoicing, stock, planning and CRM share one database and one login.</p>
        </div>
        <div class="oc-block-orbit-visual oc-block-orbit-visual--duration-30">
          <div class="oc-block-orbit-ring" aria-hidden="true">
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 45deg;"><span class="oc-product-mark oc-product-mark--soft oc-accent--green">€</span></span>
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 135deg;"><span class="oc-product-mark oc-product-mark--soft oc-accent--orange">▦</span></span>
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 225deg;"><span class="oc-product-mark oc-product-mark--soft oc-accent--cyan">◷</span></span>
            <span class="oc-block-orbit-mark" style="--oc-orbit-angle: 315deg;"><span class="oc-product-mark oc-product-mark--soft oc-accent--violet">☻</span></span>
          </div>
          <span class="oc-block-orbit-center oc-product-mark oc-product-mark--xl oc-accent--blue oc-block-orbit-center--mark" aria-hidden="true">◆</span>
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
npx omniaui add hero-orbit
# React, Vue and Blade
npx omniaui add hero-orbit -f react
npx omniaui add hero-orbit -f vue
npx omniaui add hero-orbit -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/site-hero-orbit.css`. The copy column uses the showcase classes of the hero with code window.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-orbit-visual` | Square stage (max 32rem), a size container |
| `.oc-block-orbit-ring` | Dashed ring that turns and carries the marks (`aria-hidden`) |
| `.oc-block-orbit-mark` | Position on the ring: `--oc-orbit-angle`; the child stays upright |
| `.oc-block-orbit-center` | The visual in the middle (code window or a large product mark) |
| `--oc-orbit-duration` | One turn (default `60s`) |
| `.oc-block-orbit-visual--float` | Up to 8 marks float on fixed places instead of turning; see-through window; no marks on a phone |
| `.oc-code-window / .oc-product-mark` | Components used inside |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockHeroOrbit } from "@birdycom/omniaui-react";
<BlockHeroOrbit />
<!-- Vue -->
import { OcBlockHeroOrbit } from "@birdycom/omniaui-vue";
<OcBlockHeroOrbit />
<!-- Laravel Blade -->
<x-oc::block.hero-orbit />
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
| `packages/blocks/src/parts/site-hero-orbit.css` | Styles |
| `packages/blocks/blocks/hero-orbit.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockHeroOrbit.tsx` / `packages/vue/src/blocks/OcBlockHeroOrbit.vue` | Wrappers |
| `resources/views/components/block/hero-orbit.blade.php` | Laravel: `<x-oc::block.hero-orbit>` |
