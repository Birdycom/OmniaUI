# Prose

Source: https://omniaui.eu/ui/components/prose (version 0.19.11)

Typography for long-form text that comes out of a CMS, a markdown renderer or a rich-text editor, where the HTML has no classes: headings, paragraphs, links, lists, quotes, code, tables, figures and rules. Wrap it in `.oc-prose` and it reads well in light and dark mode. Sizes `--sm` and `--lg` scale all spacing along. Install with `npx omniaui add prose`. [All components](../components.md).

## Examples

A help article as it might come from a CMS. Only the wrapper and the lead paragraph have a class.

A whole article with headings, lists, a figure, a quote, a table and code, and no classes inside. Read it in light and dark mode.

#### Prose

HTML:

```html
<article class="oc-prose">
  <h2>Planning a kitchen renovation</h2>
  <p class="oc-prose-lead">A new kitchen takes eight to twelve weeks from the first visit to the last cabinet handle. This guide explains every step, so you know what to expect and when we need you.</p>
  <h2>Before the first visit</h2>
  <p>Collect a few photos of kitchens you like and measure the room roughly. Exact measurements are not needed yet: our site manager does that during the visit. Read the <a href="#checklist">preparation checklist</a> if you want to be fully ready.</p>
  <ul>
    <li>The <strong>budget range</strong> you have in mind, including appliances</li>
    <li>Which walls, doors and windows can move, and which cannot
      <ul><li>Load-bearing walls need a structural engineer</li><li>Moving a window needs a permit in most towns</li></ul>
    </li>
    <li>Appliances you want to keep</li>
  </ul>
  <figure>
    <div class="oc-media-art oc-media-art--6" role="img" aria-label="Kitchen with oak fronts and a light stone worktop"></div>
    <figcaption>Project 1: oak fronts with a Calacatta matt worktop, finished in October 2026.</figcaption>
  </figure>
  <h3>From design to installation</h3>
  <ol>
    <li>Site visit and measurements (week 1)</li>
    <li>Design and quote, with two revision rounds (weeks 2–3)</li>
    <li>Order and production of the cabinets (weeks 4–9)</li>
    <li>Installation, worktop and finishing (weeks 10–11)</li>
  </ol>
  <blockquote>
    <p>The planning was clear from day one. We always knew who was coming and when, and the kitchen was ready a week early.</p>
    <footer>— Customer 8, client in Ghent</footer>
  </blockquote>
  <h2>Worktop materials compared</h2>
  <table>
    <caption>Prices per running metre, 60 cm deep, installed.</caption>
    <thead><tr><th>Material</th><th>Thickness</th><th>Heat resistant</th><th>Price</th></tr></thead>
    <tbody>
      <tr><td>Compact laminate</td><td>12 mm</td><td>Up to 180 °C</td><td>€ 290</td></tr>
      <tr><td>Quartz composite</td><td>20 mm</td><td>Up to 150 °C</td><td>€ 540</td></tr>
      <tr><td>Natural stone</td><td>20 mm</td><td>Yes</td><td>€ 720</td></tr>
    </tbody>
  </table>
  <h3>Sharing your floor plan</h3>
  <p>Upload a PDF or a photo in the client portal, or send it by e-mail. Press <kbd>Ctrl</kbd> + <kbd>V</kbd> in the chat to paste a screenshot. Files are stored as <code>project-id/plans/</code> and only your project team can see them.</p>
  <pre><code>Project:   2026-114 Project 1
Room:      Kitchen, ground floor
Wall A:    412 cm (window at 160 cm)
Wall B:    298 cm (door at the left)</code></pre>
  <hr>
  <p><small>Lead times are an estimate. <mark>Natural stone</mark> can take two weeks longer in summer.</small></p>
</article>
```

React:

```tsx
import { Prose, ProseLead } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Prose>
      <h2>Planning a kitchen renovation</h2>
      <ProseLead>A new kitchen takes eight to twelve weeks from the first visit to the last cabinet handle. This guide explains every step, so you know what to expect and when we need you.</ProseLead>
      <h2>Before the first visit</h2>
      <p>Collect a few photos of kitchens you like and measure the room roughly. Exact measurements are not needed yet: our site manager does that during the visit. Read the <a href="#checklist">preparation checklist</a> if you want to be fully ready.</p>
      <ul>
        <li>The <strong>budget range</strong> you have in mind, including appliances</li>
        <li>Which walls, doors and windows can move, and which cannot{" "}
          <ul><li>Load-bearing walls need a structural engineer</li><li>Moving a window needs a permit in most towns</li></ul>
        </li>
        <li>Appliances you want to keep</li>
      </ul>
      <figure>
        <div className="oc-media-art oc-media-art--6" role="img" aria-label="Kitchen with oak fronts and a light stone worktop" />
        <figcaption>Project 1: oak fronts with a Calacatta matt worktop, finished in October 2026.</figcaption>
      </figure>
      <h3>From design to installation</h3>
      <ol>
        <li>Site visit and measurements (week 1)</li>
        <li>Design and quote, with two revision rounds (weeks 2–3)</li>
        <li>Order and production of the cabinets (weeks 4–9)</li>
        <li>Installation, worktop and finishing (weeks 10–11)</li>
      </ol>
      <blockquote>
        <p>The planning was clear from day one. We always knew who was coming and when, and the kitchen was ready a week early.</p>
        <footer>— Customer 8, client in Ghent</footer>
      </blockquote>
      <h2>Worktop materials compared</h2>
      <table>
        <caption>Prices per running metre, 60 cm deep, installed.</caption>
        <thead><tr><th>Material</th><th>Thickness</th><th>Heat resistant</th><th>Price</th></tr></thead>
        <tbody>
          <tr><td>Compact laminate</td><td>12 mm</td><td>Up to 180 °C</td><td>€ 290</td></tr>
          <tr><td>Quartz composite</td><td>20 mm</td><td>Up to 150 °C</td><td>€ 540</td></tr>
          <tr><td>Natural stone</td><td>20 mm</td><td>Yes</td><td>€ 720</td></tr>
        </tbody>
      </table>
      <h3>Sharing your floor plan</h3>
      <p>Upload a PDF or a photo in the client portal, or send it by e-mail. Press <kbd>Ctrl</kbd> + <kbd>V</kbd> in the chat to paste a screenshot. Files are stored as <code>project-id/plans/</code> and only your project team can see them.</p>
      <pre><code>{"Project:   2026-114 Project 1\nRoom:      Kitchen, ground floor\nWall A:    412 cm (window at 160 cm)\nWall B:    298 cm (door at the left)"}</code></pre>
      <hr />
      <p><small>Lead times are an estimate. <mark>Natural stone</mark> can take two weeks longer in summer.</small></p>
    </Prose>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProse } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcProse>
    <h2>Planning a kitchen renovation</h2>
    <p class="oc-prose-lead">A new kitchen takes eight to twelve weeks from the first visit to the last cabinet handle. This guide explains every step, so you know what to expect and when we need you.</p>
    <h2>Before the first visit</h2>
    <p>Collect a few photos of kitchens you like and measure the room roughly. Exact measurements are not needed yet: our site manager does that during the visit. Read the <a href="#checklist">preparation checklist</a> if you want to be fully ready.</p>
    <ul>
      <li>The <strong>budget range</strong> you have in mind, including appliances</li>
      <li>Which walls, doors and windows can move, and which cannot
        <ul><li>Load-bearing walls need a structural engineer</li><li>Moving a window needs a permit in most towns</li></ul>
      </li>
      <li>Appliances you want to keep</li>
    </ul>
    <figure>
      <div class="oc-media-art oc-media-art--6" role="img" aria-label="Kitchen with oak fronts and a light stone worktop"></div>
      <figcaption>Project 1: oak fronts with a Calacatta matt worktop, finished in October 2026.</figcaption>
    </figure>
    <h3>From design to installation</h3>
    <ol>
      <li>Site visit and measurements (week 1)</li>
      <li>Design and quote, with two revision rounds (weeks 2–3)</li>
      <li>Order and production of the cabinets (weeks 4–9)</li>
      <li>Installation, worktop and finishing (weeks 10–11)</li>
    </ol>
    <blockquote>
      <p>The planning was clear from day one. We always knew who was coming and when, and the kitchen was ready a week early.</p>
      <footer>— Customer 8, client in Ghent</footer>
    </blockquote>
    <h2>Worktop materials compared</h2>
    <table>
      <caption>Prices per running metre, 60 cm deep, installed.</caption>
      <thead><tr><th>Material</th><th>Thickness</th><th>Heat resistant</th><th>Price</th></tr></thead>
      <tbody>
        <tr><td>Compact laminate</td><td>12 mm</td><td>Up to 180 °C</td><td>€ 290</td></tr>
        <tr><td>Quartz composite</td><td>20 mm</td><td>Up to 150 °C</td><td>€ 540</td></tr>
        <tr><td>Natural stone</td><td>20 mm</td><td>Yes</td><td>€ 720</td></tr>
      </tbody>
    </table>
    <h3>Sharing your floor plan</h3>
    <p>Upload a PDF or a photo in the client portal, or send it by e-mail. Press <kbd>Ctrl</kbd> + <kbd>V</kbd> in the chat to paste a screenshot. Files are stored as <code>project-id/plans/</code> and only your project team can see them.</p>
    <pre><code>Project:   2026-114 Project 1
Room:      Kitchen, ground floor
Wall A:    412 cm (window at 160 cm)
Wall B:    298 cm (door at the left)</code></pre>
    <hr />
    <p><small>Lead times are an estimate. <mark>Natural stone</mark> can take two weeks longer in summer.</small></p>
  </OcProse>
</template>
```

Blade:

```blade
<x-oc::prose>
  <h2>Planning a kitchen renovation</h2>
  <p class="oc-prose-lead">A new kitchen takes eight to twelve weeks from the first visit to the last cabinet handle. This guide explains every step, so you know what to expect and when we need you.</p>
  <h2>Before the first visit</h2>
  <p>Collect a few photos of kitchens you like and measure the room roughly. Exact measurements are not needed yet: our site manager does that during the visit. Read the <a href="#checklist">preparation checklist</a> if you want to be fully ready.</p>
  <ul>
    <li>The <strong>budget range</strong> you have in mind, including appliances</li>
    <li>Which walls, doors and windows can move, and which cannot
      <ul><li>Load-bearing walls need a structural engineer</li><li>Moving a window needs a permit in most towns</li></ul>
    </li>
    <li>Appliances you want to keep</li>
  </ul>
  <figure>
    <div class="oc-media-art oc-media-art--6" role="img" aria-label="Kitchen with oak fronts and a light stone worktop"></div>
    <figcaption>Project 1: oak fronts with a Calacatta matt worktop, finished in October 2026.</figcaption>
  </figure>
  <h3>From design to installation</h3>
  <ol>
    <li>Site visit and measurements (week 1)</li>
    <li>Design and quote, with two revision rounds (weeks 2–3)</li>
    <li>Order and production of the cabinets (weeks 4–9)</li>
    <li>Installation, worktop and finishing (weeks 10–11)</li>
  </ol>
  <blockquote>
    <p>The planning was clear from day one. We always knew who was coming and when, and the kitchen was ready a week early.</p>
    <footer>— Customer 8, client in Ghent</footer>
  </blockquote>
  <h2>Worktop materials compared</h2>
  <table>
    <caption>Prices per running metre, 60 cm deep, installed.</caption>
    <thead><tr><th>Material</th><th>Thickness</th><th>Heat resistant</th><th>Price</th></tr></thead>
    <tbody>
      <tr><td>Compact laminate</td><td>12 mm</td><td>Up to 180 °C</td><td>€ 290</td></tr>
      <tr><td>Quartz composite</td><td>20 mm</td><td>Up to 150 °C</td><td>€ 540</td></tr>
      <tr><td>Natural stone</td><td>20 mm</td><td>Yes</td><td>€ 720</td></tr>
    </tbody>
  </table>
  <h3>Sharing your floor plan</h3>
  <p>Upload a PDF or a photo in the client portal, or send it by e-mail. Press <kbd>Ctrl</kbd> + <kbd>V</kbd> in the chat to paste a screenshot. Files are stored as <code>project-id/plans/</code> and only your project team can see them.</p>
  <pre><code>Project:   2026-114 Project 1
Room:      Kitchen, ground floor
Wall A:    412 cm (window at 160 cm)
Wall B:    298 cm (door at the left)</code></pre>
  <hr>
  <p><small>Lead times are an estimate. <mark>Natural stone</mark> can take two weeks longer in summer.</small></p>
</x-oc::prose>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Prose extends Component
{
    public function render()
    {
        return view('livewire.prose');
    }
}

{{-- resources/views/livewire/prose.blade.php --}}
<x-oc::prose>
  <h2>Planning a kitchen renovation</h2>
  <p class="oc-prose-lead">A new kitchen takes eight to twelve weeks from the first visit to the last cabinet handle. This guide explains every step, so you know what to expect and when we need you.</p>
  <h2>Before the first visit</h2>
  <p>Collect a few photos of kitchens you like and measure the room roughly. Exact measurements are not needed yet: our site manager does that during the visit. Read the <a href="#checklist">preparation checklist</a> if you want to be fully ready.</p>
  <ul>
    <li>The <strong>budget range</strong> you have in mind, including appliances</li>
    <li>Which walls, doors and windows can move, and which cannot
      <ul><li>Load-bearing walls need a structural engineer</li><li>Moving a window needs a permit in most towns</li></ul>
    </li>
    <li>Appliances you want to keep</li>
  </ul>
  <figure>
    <div class="oc-media-art oc-media-art--6" role="img" aria-label="Kitchen with oak fronts and a light stone worktop"></div>
    <figcaption>Project 1: oak fronts with a Calacatta matt worktop, finished in October 2026.</figcaption>
  </figure>
  <h3>From design to installation</h3>
  <ol>
    <li>Site visit and measurements (week 1)</li>
    <li>Design and quote, with two revision rounds (weeks 2–3)</li>
    <li>Order and production of the cabinets (weeks 4–9)</li>
    <li>Installation, worktop and finishing (weeks 10–11)</li>
  </ol>
  <blockquote>
    <p>The planning was clear from day one. We always knew who was coming and when, and the kitchen was ready a week early.</p>
    <footer>— Customer 8, client in Ghent</footer>
  </blockquote>
  <h2>Worktop materials compared</h2>
  <table>
    <caption>Prices per running metre, 60 cm deep, installed.</caption>
    <thead><tr><th>Material</th><th>Thickness</th><th>Heat resistant</th><th>Price</th></tr></thead>
    <tbody>
      <tr><td>Compact laminate</td><td>12 mm</td><td>Up to 180 °C</td><td>€ 290</td></tr>
      <tr><td>Quartz composite</td><td>20 mm</td><td>Up to 150 °C</td><td>€ 540</td></tr>
      <tr><td>Natural stone</td><td>20 mm</td><td>Yes</td><td>€ 720</td></tr>
    </tbody>
  </table>
  <h3>Sharing your floor plan</h3>
  <p>Upload a PDF or a photo in the client portal, or send it by e-mail. Press <kbd>Ctrl</kbd> + <kbd>V</kbd> in the chat to paste a screenshot. Files are stored as <code>project-id/plans/</code> and only your project team can see them.</p>
  <pre><code>Project:   2026-114 Project 1
Room:      Kitchen, ground floor
Wall A:    412 cm (window at 160 cm)
Wall B:    298 cm (door at the left)</code></pre>
  <hr>
  <p><small>Lead times are an estimate. <mark>Natural stone</mark> can take two weeks longer in summer.</small></p>
</x-oc::prose>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-prose">
      <h2>Planning a kitchen renovation</h2>
      <p class="oc-prose-lead">A new kitchen takes eight to twelve weeks from the first visit to the last cabinet handle. This guide explains every step, so you know what to expect and when we need you.</p>
      <h2>Before the first visit</h2>
      <p>Collect a few photos of kitchens you like and measure the room roughly. Exact measurements are not needed yet: our site manager does that during the visit. Read the <a href="#checklist">preparation checklist</a> if you want to be fully ready.</p>
      <ul>
        <li>The <strong>budget range</strong> you have in mind, including appliances</li>
        <li>Which walls, doors and windows can move, and which cannot
          <ul><li>Load-bearing walls need a structural engineer</li><li>Moving a window needs a permit in most towns</li></ul>
        </li>
        <li>Appliances you want to keep</li>
      </ul>
      <figure>
        <div class="oc-media-art oc-media-art--6" role="img" aria-label="Kitchen with oak fronts and a light stone worktop"></div>
        <figcaption>Project 1: oak fronts with a Calacatta matt worktop, finished in October 2026.</figcaption>
      </figure>
      <h3>From design to installation</h3>
      <ol>
        <li>Site visit and measurements (week 1)</li>
        <li>Design and quote, with two revision rounds (weeks 2–3)</li>
        <li>Order and production of the cabinets (weeks 4–9)</li>
        <li>Installation, worktop and finishing (weeks 10–11)</li>
      </ol>
      <blockquote>
        <p>The planning was clear from day one. We always knew who was coming and when, and the kitchen was ready a week early.</p>
        <footer>— Customer 8, client in Ghent</footer>
      </blockquote>
      <h2>Worktop materials compared</h2>
      <table>
        <caption>Prices per running metre, 60 cm deep, installed.</caption>
        <thead><tr><th>Material</th><th>Thickness</th><th>Heat resistant</th><th>Price</th></tr></thead>
        <tbody>
          <tr><td>Compact laminate</td><td>12 mm</td><td>Up to 180 °C</td><td>€ 290</td></tr>
          <tr><td>Quartz composite</td><td>20 mm</td><td>Up to 150 °C</td><td>€ 540</td></tr>
          <tr><td>Natural stone</td><td>20 mm</td><td>Yes</td><td>€ 720</td></tr>
        </tbody>
      </table>
      <h3>Sharing your floor plan</h3>
      <p>Upload a PDF or a photo in the client portal, or send it by e-mail. Press <kbd>Ctrl</kbd> + <kbd>V</kbd> in the chat to paste a screenshot. Files are stored as <code>project-id/plans/</code> and only your project team can see them.</p>
      <pre><code>Project:   2026-114 Project 1
    Room:      Kitchen, ground floor
    Wall A:    412 cm (window at 160 cm)
    Wall B:    298 cm (door at the left)</code></pre>
      <hr>
      <p><small>Lead times are an estimate. <mark>Natural stone</mark> can take two weeks longer in summer.</small></p>
    </article>
    """
}
```

### Sizes

`--sm` for side panels and help drawers, `--lg` for blog posts. Margins are in `em`, so the rhythm scales with the text.

#### Sizes

HTML:

```html
<div class="gap-2 grid inline-size-full grid-cols-fit-64">
  <div class="oc-prose oc-prose--sm">
    <h3>Small</h3>
    <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
    <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
  </div>
  <div class="oc-prose oc-prose--lg">
    <h3>Large</h3>
    <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
    <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
  </div>
</div>
```

React:

```tsx
import { Prose } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-2 grid inline-size-full grid-cols-fit-64">
      <Prose as="div" size="sm">
        <h3>Small</h3>
        <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
        <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
      </Prose>
      <Prose as="div" size="lg">
        <h3>Large</h3>
        <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
        <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
      </Prose>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProse } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-2 grid inline-size-full grid-cols-fit-64">
    <OcProse as="div" size="sm">
      <h3>Small</h3>
      <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
      <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
    </OcProse>
    <OcProse as="div" size="lg">
      <h3>Large</h3>
      <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
      <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
    </OcProse>
  </div>
</template>
```

Blade:

```blade
<div class="gap-2 grid inline-size-full grid-cols-fit-64">
  <x-oc::prose as="div" size="sm">
    <h3>Small</h3>
    <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
    <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
  </x-oc::prose>
  <x-oc::prose as="div" size="lg">
    <h3>Large</h3>
    <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
    <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
  </x-oc::prose>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProseSizes extends Component
{
    public function render()
    {
        return view('livewire.prose-sizes');
    }
}

{{-- resources/views/livewire/prose-sizes.blade.php --}}
<div class="gap-2 grid inline-size-full grid-cols-fit-64">
  <x-oc::prose as="div" size="sm">
    <h3>Small</h3>
    <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
    <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
  </x-oc::prose>
  <x-oc::prose as="div" size="lg">
    <h3>Large</h3>
    <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
    <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
  </x-oc::prose>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-2 grid inline-size-full grid-cols-fit-64">
      <div class="oc-prose oc-prose--sm">
        <h3>Small</h3>
        <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
        <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
      </div>
      <div class="oc-prose oc-prose--lg">
        <h3>Large</h3>
        <p>Our site manager measures every wall and checks the water and power points. Bring your <a href="#plans">floor plan</a> if you have one.</p>
        <ul><li>Takes about an hour</li><li>Free within 40 km</li></ul>
      </div>
    </div>
    """
}
```

### Compact

`--compact` for help and about text in a widget, a popover or a narrow settings panel: 13 px text, a tighter rhythm, smaller headings and the full width of the panel.

#### Compact

HTML:

```html
<div class="oc-card p-1 inline-size-cap-22">
  <div class="oc-prose oc-prose--compact">
    <h2>About the app</h2>
    <p>Shows how much of your plan you used today and this week, and when it resets.</p>
    <h3>Where the numbers come from</h3>
    <p>From the local session logs. Nothing leaves your computer. <a href="#compact">Privacy</a></p>
    <ul><li>Refreshes every minute</li><li>Works offline</li></ul>
  </div>
</div>
```

React:

```tsx
import { Card, Prose } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Card className="p-1 inline-size-cap-22">
      <Prose as="div" size="compact">
        <h2>About the app</h2>
        <p>Shows how much of your plan you used today and this week, and when it resets.</p>
        <h3>Where the numbers come from</h3>
        <p>From the local session logs. Nothing leaves your computer. <a href="#compact">Privacy</a></p>
        <ul><li>Refreshes every minute</li><li>Works offline</li></ul>
      </Prose>
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProse } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-card p-1 inline-size-cap-22">
    <OcProse as="div" size="compact">
      <h2>About the app</h2>
      <p>Shows how much of your plan you used today and this week, and when it resets.</p>
      <h3>Where the numbers come from</h3>
      <p>From the local session logs. Nothing leaves your computer. <a href="#compact">Privacy</a></p>
      <ul><li>Refreshes every minute</li><li>Works offline</li></ul>
    </OcProse>
  </div>
</template>
```

Blade:

```blade
<div class="oc-card p-1 inline-size-cap-22">
  <x-oc::prose as="div" size="compact">
    <h2>About the app</h2>
    <p>Shows how much of your plan you used today and this week, and when it resets.</p>
    <h3>Where the numbers come from</h3>
    <p>From the local session logs. Nothing leaves your computer. <a href="#compact">Privacy</a></p>
    <ul><li>Refreshes every minute</li><li>Works offline</li></ul>
  </x-oc::prose>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProseCompact extends Component
{
    public function render()
    {
        return view('livewire.prose-compact');
    }
}

{{-- resources/views/livewire/prose-compact.blade.php --}}
<div class="oc-card p-1 inline-size-cap-22">
  <x-oc::prose as="div" size="compact">
    <h2>About the app</h2>
    <p>Shows how much of your plan you used today and this week, and when it resets.</p>
    <h3>Where the numbers come from</h3>
    <p>From the local session logs. Nothing leaves your computer. <a href="#compact">Privacy</a></p>
    <ul><li>Refreshes every minute</li><li>Works offline</li></ul>
  </x-oc::prose>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card p-1 inline-size-cap-22">
      <div class="oc-prose oc-prose--compact">
        <h2>About the app</h2>
        <p>Shows how much of your plan you used today and this week, and when it resets.</p>
        <h3>Where the numbers come from</h3>
        <p>From the local session logs. Nothing leaves your computer. <a href="#compact">Privacy</a></p>
        <ul><li>Refreshes every minute</li><li>Works offline</li></ul>
      </div>
    </div>
    """
}
```

### Legal page

`.oc-prose--legal` for terms, privacy and cookies: narrower, muted body text in a slightly larger size, headings and bold text in the foreground, disc lists with a gap and links in brand 1. The meta line (`.oc-meta`) sits under the title, outside the prose; a table goes in an `.oc-table-wrap` so it scrolls on a phone, and an `.oc-actions` row links to the other legal pages. Add `.oc-prose--ruled` for a line under every article title, and put a long document in a [Document layout](./doc-layout.md) with a table of contents.

#### Legal page

HTML:

```html
<article class="inline-size-full">
  <h2 class="oc-display oc-display--md">Privacy statement</h2>
  <p class="oc-meta">Version 2 · 30 October 2026</p>
  <div class="oc-prose oc-prose--legal">
    <p>Company 1 handles your personal data with care. This statement explains <strong>which data</strong> we keep and why.</p>
    <h2>What we collect</h2>
    <ul>
      <li>Your name and e-mail address when you send the contact form.</li>
      <li>The pages you visit, without cookies that track you.</li>
    </ul>
    <h3>How long we keep it</h3>
    <p>As long as needed to answer you, and never longer than two years. Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a>.</p>
    <div class="oc-table-wrap">
      <table class="oc-table">
        <thead><tr><th>Data</th><th>Purpose</th><th>Kept</th></tr></thead>
        <tbody>
          <tr><td>Name, e-mail</td><td>Answer your message</td><td>2 years</td></tr>
          <tr><td>Server log</td><td>Security</td><td>30 days</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <nav class="oc-actions" aria-label="Other legal pages">
    <a class="oc-btn oc-btn--outline oc-btn--sm" href="#terms">Terms</a>
    <a class="oc-btn oc-btn--outline oc-btn--sm" href="#cookies">Cookies</a>
  </nav>
</article>
```

React:

```tsx
import { ButtonLink, Prose } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <article className="inline-size-full">
      <h2 className="oc-display oc-display--md">Privacy statement</h2>
      <p className="oc-meta">Version 2 · 30 October 2026</p>
      <Prose as="div" className="oc-prose--legal">
        <p>Company 1 handles your personal data with care. This statement explains <strong>which data</strong> we keep and why.</p>
        <h2>What we collect</h2>
        <ul>
          <li>Your name and e-mail address when you send the contact form.</li>
          <li>The pages you visit, without cookies that track you.</li>
        </ul>
        <h3>How long we keep it</h3>
        <p>As long as needed to answer you, and never longer than two years. Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a>.</p>
        <div className="oc-table-wrap">
          <table className="oc-table">
            <thead><tr><th>Data</th><th>Purpose</th><th>Kept</th></tr></thead>
            <tbody>
              <tr><td>Name, e-mail</td><td>Answer your message</td><td>2 years</td></tr>
              <tr><td>Server log</td><td>Security</td><td>30 days</td></tr>
            </tbody>
          </table>
        </div>
      </Prose>
      <nav className="oc-actions" aria-label="Other legal pages">
        <ButtonLink variant="outline" size="sm" href="#terms">Terms</ButtonLink>{" "}
        <ButtonLink variant="outline" size="sm" href="#cookies">Cookies</ButtonLink>
      </nav>
    </article>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcProse } from "@birdycom/omniaui-vue";
</script>

<template>
  <article class="inline-size-full">
    <h2 class="oc-display oc-display--md">Privacy statement</h2>
    <p class="oc-meta">Version 2 · 30 October 2026</p>
    <OcProse as="div" class="oc-prose--legal">
      <p>Company 1 handles your personal data with care. This statement explains <strong>which data</strong> we keep and why.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Your name and e-mail address when you send the contact form.</li>
        <li>The pages you visit, without cookies that track you.</li>
      </ul>
      <h3>How long we keep it</h3>
      <p>As long as needed to answer you, and never longer than two years. Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a>.</p>
      <div class="oc-table-wrap">
        <table class="oc-table">
          <thead><tr><th>Data</th><th>Purpose</th><th>Kept</th></tr></thead>
          <tbody>
            <tr><td>Name, e-mail</td><td>Answer your message</td><td>2 years</td></tr>
            <tr><td>Server log</td><td>Security</td><td>30 days</td></tr>
          </tbody>
        </table>
      </div>
    </OcProse>
    <nav class="oc-actions" aria-label="Other legal pages">
      <OcButton variant="outline" size="sm" href="#terms">Terms</OcButton>
      <OcButton variant="outline" size="sm" href="#cookies">Cookies</OcButton>
    </nav>
  </article>
</template>
```

Blade:

```blade
<article class="inline-size-full">
  <h2 class="oc-display oc-display--md">Privacy statement</h2>
  <p class="oc-meta">Version 2 · 30 October 2026</p>
  <x-oc::prose as="div" class="oc-prose--legal">
    <p>Company 1 handles your personal data with care. This statement explains <strong>which data</strong> we keep and why.</p>
    <h2>What we collect</h2>
    <ul>
      <li>Your name and e-mail address when you send the contact form.</li>
      <li>The pages you visit, without cookies that track you.</li>
    </ul>
    <h3>How long we keep it</h3>
    <p>As long as needed to answer you, and never longer than two years. Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a>.</p>
    <div class="oc-table-wrap">
      <table class="oc-table">
        <thead><tr><th>Data</th><th>Purpose</th><th>Kept</th></tr></thead>
        <tbody>
          <tr><td>Name, e-mail</td><td>Answer your message</td><td>2 years</td></tr>
          <tr><td>Server log</td><td>Security</td><td>30 days</td></tr>
        </tbody>
      </table>
    </div>
  </x-oc::prose>
  <nav class="oc-actions" aria-label="Other legal pages">
    <x-oc::button variant="outline" size="sm" href="#terms">Terms</x-oc::button>
    <x-oc::button variant="outline" size="sm" href="#cookies">Cookies</x-oc::button>
  </nav>
</article>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProseLegalPage extends Component
{
    public function render()
    {
        return view('livewire.prose-legal-page');
    }
}

{{-- resources/views/livewire/prose-legal-page.blade.php --}}
<article class="inline-size-full">
  <h2 class="oc-display oc-display--md">Privacy statement</h2>
  <p class="oc-meta">Version 2 · 30 October 2026</p>
  <x-oc::prose as="div" class="oc-prose--legal">
    <p>Company 1 handles your personal data with care. This statement explains <strong>which data</strong> we keep and why.</p>
    <h2>What we collect</h2>
    <ul>
      <li>Your name and e-mail address when you send the contact form.</li>
      <li>The pages you visit, without cookies that track you.</li>
    </ul>
    <h3>How long we keep it</h3>
    <p>As long as needed to answer you, and never longer than two years. Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a>.</p>
    <div class="oc-table-wrap">
      <table class="oc-table">
        <thead><tr><th>Data</th><th>Purpose</th><th>Kept</th></tr></thead>
        <tbody>
          <tr><td>Name, e-mail</td><td>Answer your message</td><td>2 years</td></tr>
          <tr><td>Server log</td><td>Security</td><td>30 days</td></tr>
        </tbody>
      </table>
    </div>
  </x-oc::prose>
  <nav class="oc-actions" aria-label="Other legal pages">
    <x-oc::button variant="outline" size="sm" href="#terms">Terms</x-oc::button>
    <x-oc::button variant="outline" size="sm" href="#cookies">Cookies</x-oc::button>
  </nav>
</article>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="inline-size-full">
      <h2 class="oc-display oc-display--md">Privacy statement</h2>
      <p class="oc-meta">Version 2 · 30 October 2026</p>
      <div class="oc-prose oc-prose--legal">
        <p>Company 1 handles your personal data with care. This statement explains <strong>which data</strong> we keep and why.</p>
        <h2>What we collect</h2>
        <ul>
          <li>Your name and e-mail address when you send the contact form.</li>
          <li>The pages you visit, without cookies that track you.</li>
        </ul>
        <h3>How long we keep it</h3>
        <p>As long as needed to answer you, and never longer than two years. Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a>.</p>
        <div class="oc-table-wrap">
          <table class="oc-table">
            <thead><tr><th>Data</th><th>Purpose</th><th>Kept</th></tr></thead>
            <tbody>
              <tr><td>Name, e-mail</td><td>Answer your message</td><td>2 years</td></tr>
              <tr><td>Server log</td><td>Security</td><td>30 days</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <nav class="oc-actions" aria-label="Other legal pages">
        <a class="oc-btn oc-btn--outline oc-btn--sm" href="#terms">Terms</a>
        <a class="oc-btn oc-btn--outline oc-btn--sm" href="#cookies">Cookies</a>
      </nav>
    </article>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-prose.css`. Colors are Omnia theme tokens only.

| Class / attribute | Description |
| --- | --- |
| `.oc-prose` | Wrapper around HTML without classes; 68ch wide, 1rem / 1.7 |
| `.oc-prose--sm / --lg` | 0.875rem or 1.125rem; spacing scales along |
| `.oc-prose--full` | No maximum width |
| `.oc-prose--compact` | Widgets and panels: 0.8125rem / 1.5, tighter rhythm and headings, no maximum width |
| `.oc-prose-lead` | Larger, muted intro paragraph |
| `h1 – h4, p, a, strong, mark, small` | Headings, text and inline elements |
| `ul, ol, dl` | Lists with muted markers, nested lists |
| `blockquote (footer, cite)` | Quote with a primary bar and a source line |
| `code, kbd, pre` | Inline code, keys and code blocks |
| `table, caption` | Simple data table with row hover |
| `figure, img, figcaption, hr` | Rounded images with a caption, section rule |

### Platform features used

| Feature | Role |
| --- | --- |
| `:where()` | Rules without extra specificity |
| `text-wrap: balance / pretty` | Even headings, no orphans |
| `::marker` | Muted list bullets and numbers |

### How it works

- **Zero specificity**: every rule is written as`.oc-prose :where(h2)`, so it weighs as much as one class. A utility or component class on an element inside the text still wins without`!important`.
- **Vertical rhythm**: elements get`margin-block-start`only when something comes before them (`* + *`); headings get more space above than below, so they stick to their section.
- **Readable width**:`max-inline-size: 68ch`; add`--full`when the parent already limits the width.
- **Balanced text**: headings use`text-wrap: balance`and paragraphs`text-wrap: pretty`(no lonely last words where supported).

### Accessibility and keyboard

- Keep the heading order in the content (one`h1`, then`h2`,`h3`); the styles do not change the semantics.
- Links are underlined, not only colored, and get a visible focus ring. The link underline animation is off under`prefers-reduced-motion: reduce`.
- Give tables a`<caption>`and images an`alt`. Long code lines scroll inside the`<pre>`instead of widening the page.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Prose } from "@birdycom/omniaui-react";
<Prose />
<!-- Vue -->
import { OcProse } from "@birdycom/omniaui-vue";
<OcProse />
<!-- Laravel Blade -->
<x-oc::prose />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/prose.json` (also in the npm package).

### React

#### `<Prose>`

`.oc-prose`: typography for long-form text written without classes. 0.18.1: no demo article; the wrapper stays (also for `dangerouslySetInnerHTML`) and is empty without children.

| Prop | Type | Description |
| --- | --- | --- |
| `size` | `"compact" \| "sm" \| "md" \| "lg"` | All spacing scales along; "compact" for widgets and panels (13 px, tighter, full width). |
| `full` | `boolean` | No max width (default 68ch). |
| `as` | `"article" \| "div" \| "section"` |  |
| `children` | `ReactNode` | The text (empty wrapper without it). |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcProse>`

Typography for long-form text written without classes (same markup as snippets/prose.html). Slot default = the text (put .oc-prose-lead on the intro paragraph); 0.18.1: no demo article, the wrapper is empty without content. size: compact (widgets, 13 px) | sm | md | lg, full = no max width. Classes: .oc-prose(--compact/--sm/--lg/--full), .oc-prose-lead

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'compact' \| 'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `full` | `boolean` | — |  |
| `as` | `'article' \| 'div' \| 'section'` | `'article'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::prose>`

| Prop | Default |
| --- | --- |
| `size` | `'md'` |
| `full` | `false` |
| `as` | `'article'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:where`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:where) | ✓ 88 | ✓ 88 | ✓ 78 | ✓ 14 | ✓ 74 | ✓ 88 | ✓ 79 | ✓ 14 | ✓ 15.0 | ✓ 63 |
| [`text-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap) | ✓ 114 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 100 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 23.0 | ✓ 76 |
| [`::marker`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::marker) | ✓ 86 | ✓ 86 | ✓ 68 | ✓ 27.3 | ✓ 72 | ✓ 86 | ✓ 68 | ✓ 27.3 | ✓ 14.0 | ✓ 61 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: :where()](https://developer.mozilla.org/en-US/docs/Web/CSS/:where) and [MDN: text-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/site-prose.css` | Styles |
| `packages/ui/snippets/prose.html` | Markup |
