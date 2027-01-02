# Process & marquee

Source: https://omniaui.eu/ui/blocks/process (version 0.19.11)

Numbered steps (the numbers come from a CSS counter) and an endless, pausable marquee of technologies. Install with `npx omniaui add process`. [All blocks](./blocks.md).

## Example

Four steps with a number and a short text in one row, then a strip of tools that scrolls by on its own (a marquee).

#### Process & marquee

HTML:

```html
<section class="oc-section-pad">
  <div class="oc-container">
    <p class="oc-eyebrow">How we work</p>
    <h2 class="oc-display oc-display--md">From idea to support, one point of contact.</h2>
    <ol class="oc-steps">
      <li><h3>Listen</h3><p>We start with your workflow, not with technology.</p></li>
      <li><h3>Design</h3><p>Screens and data model, approved before we build.</p></li>
      <li><h3>Build</h3><p>Short iterations you can test along the way.</p></li>
      <li><h3>Support</h3><p>Updates, hosting and help - for years.</p></li>
    </ol>
    <div class="oc-marquee mt-4" aria-label="Technologies">
      <div class="oc-marquee__track">
        <span class="oc-marquee__item">PHP 8.4</span><span class="oc-marquee__item">MySQL</span><span class="oc-marquee__item">OmniaCSS</span><span class="oc-marquee__item">WordPress</span><span class="oc-marquee__item">.NET</span><span class="oc-marquee__item">npm</span>
        <span class="oc-marquee__item" aria-hidden="true">PHP 8.4</span><span class="oc-marquee__item" aria-hidden="true">MySQL</span><span class="oc-marquee__item" aria-hidden="true">OmniaCSS</span><span class="oc-marquee__item" aria-hidden="true">WordPress</span><span class="oc-marquee__item" aria-hidden="true">.NET</span><span class="oc-marquee__item" aria-hidden="true">npm</span>
      </div>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockProcess } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockProcess
      eyebrow="How we work"
      title="From idea to support, one point of contact."
      steps={[
        { title: "Listen", text: "We start with your workflow, not with technology." },
        { title: "Design", text: "Screens and data model, approved before we build." },
        { title: "Build", text: "Short iterations you can test along the way." },
        { title: "Support", text: "Updates, hosting and help - for years." },
      ]}
      marquee={["PHP 8.4", "MySQL", "OmniaCSS", "WordPress", ".NET", "npm"]}
      marqueeLabel="Technologies"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockProcess } from "@birdycom/omniaui-vue";

const steps = [
  { title: "Listen", text: "We start with your workflow, not with technology." },
  { title: "Design", text: "Screens and data model, approved before we build." },
  { title: "Build", text: "Short iterations you can test along the way." },
  { title: "Support", text: "Updates, hosting and help - for years." },
];
</script>

<template>
  <OcBlockProcess
    eyebrow="How we work"
    title="From idea to support, one point of contact."
    :steps="steps"
    :marquee="['PHP 8.4', 'MySQL', 'OmniaCSS', 'WordPress', '.NET', 'npm']"
    marquee-label="Technologies"
  />
</template>
```

Blade:

```blade
<x-oc::block.process>
    <div class="oc-container">
        <p class="oc-eyebrow">How we work</p>
        <h2 class="oc-display oc-display--md">From idea to support, one point of contact.</h2>
        <ol class="oc-steps">
            <li><h3>Listen</h3><p>We start with your workflow, not with technology.</p></li>
            <li><h3>Design</h3><p>Screens and data model, approved before we build.</p></li>
            <li><h3>Build</h3><p>Short iterations you can test along the way.</p></li>
            <li><h3>Support</h3><p>Updates, hosting and help - for years.</p></li>
        </ol>
        <x-oc::marquee class="mt-4" label="Technologies" :items="['PHP 8.4', 'MySQL', 'OmniaCSS', 'WordPress', '.NET', 'npm']" />
    </div>
</x-oc::block.process>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProcessAndMarquee extends Component
{
    public array $steps = [
        'Listen' => 'We start with your workflow, not with technology.',
        'Design' => 'Screens and data model, approved before we build.',
        'Build' => 'Short iterations you can test along the way.',
        'Support' => 'Updates, hosting and help - for years.',
    ];

    public array $technologies = ['PHP 8.4', 'MySQL', 'OmniaCSS', 'WordPress', '.NET', 'npm'];

    public function render()
    {
        return view('livewire.process-and-marquee');
    }
}

{{-- resources/views/livewire/process-and-marquee.blade.php --}}
<x-oc::block.process>
    <div class="oc-container">
        <p class="oc-eyebrow">How we work</p>
        <h2 class="oc-display oc-display--md">From idea to support, one point of contact.</h2>
        <ol class="oc-steps">
            @foreach ($steps as $title => $text)
                <li><h3>{{ $title }}</h3><p>{{ $text }}</p></li>
            @endforeach
        </ol>
        <x-oc::marquee class="mt-4" label="Technologies" :items="$technologies" />
    </div>
</x-oc::block.process>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-section-pad">
      <div class="oc-container">
        <p class="oc-eyebrow">How we work</p>
        <h2 class="oc-display oc-display--md">From idea to support, one point of contact.</h2>
        <ol class="oc-steps">
          <li><h3>Listen</h3><p>We start with your workflow, not with technology.</p></li>
          <li><h3>Design</h3><p>Screens and data model, approved before we build.</p></li>
          <li><h3>Build</h3><p>Short iterations you can test along the way.</p></li>
          <li><h3>Support</h3><p>Updates, hosting and help - for years.</p></li>
        </ol>
        <div class="oc-marquee mt-4" aria-label="Technologies">
          <div class="oc-marquee__track">
            <span class="oc-marquee__item">PHP 8.4</span><span class="oc-marquee__item">MySQL</span><span class="oc-marquee__item">OmniaCSS</span><span class="oc-marquee__item">WordPress</span><span class="oc-marquee__item">.NET</span><span class="oc-marquee__item">npm</span>
            <span class="oc-marquee__item" aria-hidden="true">PHP 8.4</span><span class="oc-marquee__item" aria-hidden="true">MySQL</span><span class="oc-marquee__item" aria-hidden="true">OmniaCSS</span><span class="oc-marquee__item" aria-hidden="true">WordPress</span><span class="oc-marquee__item" aria-hidden="true">.NET</span><span class="oc-marquee__item" aria-hidden="true">npm</span>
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
npx omniaui add process
# React, Vue and Blade
npx omniaui add process -f react
npx omniaui add process -f vue
npx omniaui add process -f blade
```

## Reference

Styles live in `packages/ui/src/showcase.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-steps` | Ordered list of steps with gradient tick and counter |
| `.oc-marquee / __track / __item` | Endless scrolling row; repeat the items once, pauses on hover |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockProcess } from "@birdycom/omniaui-react";
<BlockProcess />
<!-- Vue -->
import { OcBlockProcess } from "@birdycom/omniaui-vue";
<OcBlockProcess />
<!-- Laravel Blade -->
<x-oc::block.process />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`mask-image`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-image) | ✓ 120 (earlier ◐ -webkit- 1) | ✓ 120 (earlier ◐ -webkit- 79) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 4) | ◐ 15 | ✓ 120 (earlier ◐ -webkit- 18) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 3.2) | ✓ 25.0 (earlier ◐ -webkit- 1.0) | ✓ 80 (earlier ◐ -webkit- 14) |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- mask-image, Opera: with -webkit- prefix
- display: grid, Samsung Internet: Samsung Browser added this earlier than the corresponding Chrome version would indicate.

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
| `packages/blocks/blocks/process.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockProcess.tsx` / `packages/vue/src/blocks/OcBlockProcess.vue` | Wrappers |
| `resources/views/components/block/process.blade.php` | Laravel: `<x-oc::block.process>` |
