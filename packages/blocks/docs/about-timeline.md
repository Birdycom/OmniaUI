# About with timeline

Source: https://omniaui.eu/ui/blocks/about-timeline (version 0.19.11)

An "About us" section: a picture with a floating badge next to the story of the company, ending in the [timeline](https://omniaui.eu/ui/components/timeline) component. Install with `npx omniaui add about-timeline`. [All blocks](./blocks.md).

## Examples

Without an `img` the picture is a soft tint of the accent color. Two columns from a 44rem wide container.

### About with timeline

#### About with timeline

HTML:

```html
<section class="oc-block-about oc-accent--blue" aria-labelledby="oc-about-title">
  <div class="oc-block-about-inner">
    <figure class="oc-block-about-media">
      <img src="/img/blocks/charts.jpg" alt="Charts in an app built by Company 1" loading="lazy">
      <span class="oc-block-about-badge"><strong>12+</strong>years of building software</span>
    </figure>
    <div class="oc-block-about-copy">
      <p class="oc-eyebrow">About us</p>
      <h2 class="oc-block-about-title" id="oc-about-title">Software for everyone. Since 2012.</h2>
      <p>Company 1 started as an IT partner for local businesses. That practical experience is in every line of code we write today.</p>
      <p>You talk directly to the people who build your software. No layers in between.</p>
      <ol class="oc-timeline">
        <li class="oc-timeline__item"><span class="oc-timeline__date">2012</span><p class="oc-timeline__text">Company 1 is founded by two developers.</p></li>
        <li class="oc-timeline__item"><span class="oc-timeline__date">2019</span><p class="oc-timeline__text">New office and a first own product.</p></li>
        <li class="oc-timeline__item oc-timeline__item--current"><span class="oc-timeline__date">Today</span><p class="oc-timeline__text">Own products and custom work, from web apps to desktop tools.</p></li>
      </ol>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockAboutTimeline } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockAboutTimeline
      accent="blue"
      image="/img/blocks/charts.jpg"
      imageAlt="Charts in an app built by Company 1"
      eyebrow="About us"
      title="Software for everyone. Since 2012."
      badge={<><strong>12+</strong>years of building software</>}
      timeline={[
        { date: "2012", text: "Company 1 is founded by two developers." },
        { date: "2019", text: "New office and a first own product." },
        { date: "Today", text: "Own products and custom work, from web apps to desktop tools.", current: true },
      ]}
    >
      <p>Company 1 started as an IT partner for local businesses. That practical experience is in every line of code we write today.</p>
      <p>You talk directly to the people who build your software. No layers in between.</p>
    </BlockAboutTimeline>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockAboutTimeline } from "@birdycom/omniaui-vue";

const timeline = [
  { date: "2012", text: "Company 1 is founded by two developers." },
  { date: "2019", text: "New office and a first own product." },
  { date: "Today", text: "Own products and custom work, from web apps to desktop tools.", current: true },
];
</script>

<template>
  <OcBlockAboutTimeline accent="blue" image="/img/blocks/charts.jpg" image-alt="Charts in an app built by Company 1" eyebrow="About us" title="Software for everyone. Since 2012." :timeline="timeline">
    <template #badge><strong>12+</strong>years of building software</template>
    <p>Company 1 started as an IT partner for local businesses. That practical experience is in every line of code we write today.</p>
    <p>You talk directly to the people who build your software. No layers in between.</p>
  </OcBlockAboutTimeline>
</template>
```

Blade:

```blade
<x-oc::block.about-timeline image="/img/blocks/charts.jpg" image-alt="Charts in an app built by Company 1" eyebrow="About us" title="Software for everyone. Since 2012." :timeline="[
    ['date' => '2012', 'text' => 'Company 1 is founded by two developers.'],
    ['date' => '2019', 'text' => 'New office and a first own product.'],
    ['date' => 'Today', 'text' => 'Own products and custom work, from web apps to desktop tools.', 'current' => true],
]">
    <x-slot:badge><strong>12+</strong>years of building software</x-slot:badge>
    <x-slot:text>
        <p>Company 1 started as an IT partner for local businesses. That practical experience is in every line of code we write today.</p>
        <p>You talk directly to the people who build your software. No layers in between.</p>
    </x-slot:text>
</x-oc::block.about-timeline>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AboutTimelineAboutWithTimeline extends Component
{
    /** @var list<array<string, mixed>> */
    public array $milestones = [
        ['date' => '2012', 'text' => 'Company 1 is founded by two developers.'],
        ['date' => '2019', 'text' => 'New office and a first own product.'],
        ['date' => 'Today', 'text' => 'Own products and custom work, from web apps to desktop tools.', 'current' => true],
    ];

    public function render()
    {
        return view('livewire.about-timeline-about-with-timeline');
    }
}

{{-- resources/views/livewire/about-timeline-about-with-timeline.blade.php --}}
<div>
    <x-oc::block.about-timeline image="/img/blocks/charts.jpg" image-alt="Charts in an app built by Company 1" eyebrow="About us" title="Software for everyone. Since 2012." :timeline="$milestones">
        <x-slot:badge><strong>12+</strong>years of building software</x-slot:badge>
        <x-slot:text>
            <p>Company 1 started as an IT partner for local businesses. That practical experience is in every line of code we write today.</p>
            <p>You talk directly to the people who build your software. No layers in between.</p>
        </x-slot:text>
    </x-oc::block.about-timeline>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-about oc-accent--blue" aria-labelledby="oc-about-title">
      <div class="oc-block-about-inner">
        <figure class="oc-block-about-media">
          <img src="/img/blocks/charts.jpg" alt="Charts in an app built by Company 1" loading="lazy">
          <span class="oc-block-about-badge"><strong>12+</strong>years of building software</span>
        </figure>
        <div class="oc-block-about-copy">
          <p class="oc-eyebrow">About us</p>
          <h2 class="oc-block-about-title" id="oc-about-title">Software for everyone. Since 2012.</h2>
          <p>Company 1 started as an IT partner for local businesses. That practical experience is in every line of code we write today.</p>
          <p>You talk directly to the people who build your software. No layers in between.</p>
          <ol class="oc-timeline">
            <li class="oc-timeline__item"><span class="oc-timeline__date">2012</span><p class="oc-timeline__text">Company 1 is founded by two developers.</p></li>
            <li class="oc-timeline__item"><span class="oc-timeline__date">2019</span><p class="oc-timeline__text">New office and a first own product.</p></li>
            <li class="oc-timeline__item oc-timeline__item--current"><span class="oc-timeline__date">Today</span><p class="oc-timeline__text">Own products and custom work, from web apps to desktop tools.</p></li>
          </ol>
        </div>
      </div>
    </section>
    """
}
```

`--reverse` puts the picture on the right. Without an `img` the picture is an accent gradient: `oc-accent--green` colors it and the timeline.

#### Reverse (picture right), green accent

HTML:

```html
<section class="oc-block-about oc-block-about--reverse oc-accent--green" aria-labelledby="oc-about-rev-title">
  <div class="oc-block-about-inner">
    <figure class="oc-block-about-media" aria-hidden="true">
      <span class="oc-block-about-badge"><strong>40</strong>projects delivered</span>
    </figure>
    <div class="oc-block-about-copy">
      <p class="oc-eyebrow">Our story</p>
      <h2 class="oc-block-about-title" id="oc-about-rev-title">Small team, long relations.</h2>
      <p>Most of our clients have been with us for more than five years.</p>
      <ol class="oc-timeline oc-timeline--accent oc-accent--green">
        <li class="oc-timeline__item"><span class="oc-timeline__date">2016</span><h3 class="oc-timeline__title">First client</h3><p class="oc-timeline__text">A web shop for a local bakery.</p></li>
        <li class="oc-timeline__item oc-timeline__item--current"><span class="oc-timeline__date">2026</span><h3 class="oc-timeline__title">Team of eight</h3><p class="oc-timeline__text">Design, development and support under one roof.</p></li>
      </ol>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockAboutTimeline } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockAboutTimeline
      reverse
      accent="green"
      timelineAccent
      eyebrow="Our story"
      title="Small team, long relations."
      badge={<><strong>40</strong>projects delivered</>}
      timeline={[
        { date: "2016", title: "First client", text: "A web shop for a local bakery." },
        { date: "2026", title: "Team of eight", text: "Design, development and support under one roof.", current: true },
      ]}
    >
      <p>Most of our clients have been with us for more than five years.</p>
    </BlockAboutTimeline>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockAboutTimeline } from "@birdycom/omniaui-vue";

const timeline = [
  { date: "2016", title: "First client", text: "A web shop for a local bakery." },
  { date: "2026", title: "Team of eight", text: "Design, development and support under one roof.", current: true },
];
</script>

<template>
  <OcBlockAboutTimeline reverse accent="green" timeline-accent eyebrow="Our story" title="Small team, long relations." :timeline="timeline">
    <template #badge><strong>40</strong>projects delivered</template>
    <p>Most of our clients have been with us for more than five years.</p>
  </OcBlockAboutTimeline>
</template>
```

Blade:

```blade
<x-oc::block.about-timeline reverse accent="green" timeline-accent title-id="oc-about-rev-title" eyebrow="Our story" title="Small team, long relations." :timeline="[
    ['date' => '2016', 'title' => 'First client', 'text' => 'A web shop for a local bakery.'],
    ['date' => '2026', 'title' => 'Team of eight', 'text' => 'Design, development and support under one roof.', 'current' => true],
]">
    <x-slot:badge><strong>40</strong>projects delivered</x-slot:badge>
    <x-slot:text><p>Most of our clients have been with us for more than five years.</p></x-slot:text>
</x-oc::block.about-timeline>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AboutTimelineReversePictureRightGreenAccent extends Component
{
    /** @var list<array<string, mixed>> */
    public array $milestones = [
        ['date' => '2016', 'title' => 'First client', 'text' => 'A web shop for a local bakery.'],
        ['date' => '2026', 'title' => 'Team of eight', 'text' => 'Design, development and support under one roof.', 'current' => true],
    ];

    public function render()
    {
        return view('livewire.about-timeline-reverse-picture-right-green-accent');
    }
}

{{-- resources/views/livewire/about-timeline-reverse-picture-right-green-accent.blade.php --}}
<div>
    <x-oc::block.about-timeline reverse accent="green" timeline-accent title-id="oc-about-rev-title" eyebrow="Our story" title="Small team, long relations." :timeline="$milestones">
        <x-slot:badge><strong>40</strong>projects delivered</x-slot:badge>
        <x-slot:text><p>Most of our clients have been with us for more than five years.</p></x-slot:text>
    </x-oc::block.about-timeline>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-about oc-block-about--reverse oc-accent--green" aria-labelledby="oc-about-rev-title">
      <div class="oc-block-about-inner">
        <figure class="oc-block-about-media" aria-hidden="true">
          <span class="oc-block-about-badge"><strong>40</strong>projects delivered</span>
        </figure>
        <div class="oc-block-about-copy">
          <p class="oc-eyebrow">Our story</p>
          <h2 class="oc-block-about-title" id="oc-about-rev-title">Small team, long relations.</h2>
          <p>Most of our clients have been with us for more than five years.</p>
          <ol class="oc-timeline oc-timeline--accent oc-accent--green">
            <li class="oc-timeline__item"><span class="oc-timeline__date">2016</span><h3 class="oc-timeline__title">First client</h3><p class="oc-timeline__text">A web shop for a local bakery.</p></li>
            <li class="oc-timeline__item oc-timeline__item--current"><span class="oc-timeline__date">2026</span><h3 class="oc-timeline__title">Team of eight</h3><p class="oc-timeline__text">Design, development and support under one roof.</p></li>
          </ol>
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
npx omniaui add about-timeline
# React, Vue and Blade
npx omniaui add about-timeline -f react
npx omniaui add about-timeline -f vue
npx omniaui add about-timeline -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/site-about-timeline.css`.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-about` | Section (a size container). Modifier `--reverse`: picture right |
| `.oc-block-about-inner` | Two-column grid from 44rem |
| `.oc-block-about-media` | `figure`: an `img`, or empty for the accent placeholder |
| `.oc-block-about-badge` | Glass badge on the picture (`strong` = big number) |
| `.oc-block-about-copy / -title` | Text column and heading |
| `.oc-timeline` | The timeline component |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockAboutTimeline } from "@birdycom/omniaui-react";
<BlockAboutTimeline />
<!-- Vue -->
import { OcBlockAboutTimeline } from "@birdycom/omniaui-vue";
<OcBlockAboutTimeline />
<!-- Laravel Blade -->
<x-oc::block.about-timeline />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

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
| `packages/blocks/src/parts/site-about-timeline.css` | Styles |
| `packages/blocks/blocks/about-timeline.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockAboutTimeline.tsx` / `packages/vue/src/blocks/OcBlockAboutTimeline.vue` | Wrappers |
| `resources/views/components/block/about-timeline.blade.php` | Laravel: `<x-oc::block.about-timeline>` |
