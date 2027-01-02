# Tint card [Free + Pro](https://omniaui.eu/ui/pro)

Source: https://omniaui.eu/ui/components/tint-card (version 0.19.10)

A card that is a link, tinted in one color, with a large outline webicon that sticks out of the bottom corner. The icon drifts slowly (every card in a row on its own beat) and tilts and grows when you point at the card; the arrow chip fills with the color and the arrow flies out and back in. For a row of services, training modules or product areas. Pure CSS; light and dark mode work without extra classes, and "reduce motion" stops every movement. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/tint-card.html`.

### A row of five, with a split section head

Five cards in an `.oc-card-grid--fit` (column width `--oc-card-min: 12.5rem`), one tone each. The section head has the title on the left and the lead on the right: `.oc-section-head--split`.

#### Tint card - five services

HTML:

```html
<section class="inline-size-full">
  <div class="oc-section-head oc-section-head--split">
    <div>
      <p class="oc-eyebrow">Services</p>
      <h2 class="oc-display oc-display--md">Everything your team needs, in one place</h2>
    </div>
    <p class="oc-lead">Five services that work together: from the warehouse to the report. Start with one, add the others when you grow.</p>
  </div>
  <div class="oc-card-grid oc-card-grid--fit oc-card-grid--gap-1 oc-card-grid--min-12.5">
    <a class="oc-tint-card oc-tint-card--warning" href="#warehouse">
      <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:factory" aria-hidden="true" focusable="false"><path fill="currentColor" d="m2 8l7 4.04V8l7 4V3h5v19H2zm15 6l-7-4.27v4.04L3 9.73V21h17V4h-3zM5 15h3v1H5zm0 3h5v1H5zm7-3h3v1h-3zm0 3h6v1h-6z" /></svg>
      <div class="oc-tint-card__head">
        <h3 class="oc-tint-card__title">Warehouse</h3>
        <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
      </div>
      <p class="oc-tint-card__text">Stock, locations and picking lists that stay up to date</p>
    </a>
    <a class="oc-tint-card oc-tint-card--destructive" href="#delivery">
      <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:truck" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.5 14a2.5 2.5 0 0 1 2.45 2H15V6H4a2 2 0 0 0-2 2v8h1.05a2.5 2.5 0 0 1 2.45-2m0 5a2.5 2.5 0 0 1-2.45-2H1V8a3 3 0 0 1 3-3h11a1 1 0 0 1 1 1v2h3l3 4v5h-2.05a2.5 2.5 0 0 1-4.9 0h-7.1a2.5 2.5 0 0 1-2.45 2m0-4A1.5 1.5 0 0 0 4 16.5A1.5 1.5 0 0 0 5.5 18A1.5 1.5 0 0 0 7 16.5A1.5 1.5 0 0 0 5.5 15m12-1a2.5 2.5 0 0 1 2.45 2H21v-3.68l-.24-.32H16v2.5c.42-.31.94-.5 1.5-.5m0 1a1.5 1.5 0 0 0-1.5 1.5a1.5 1.5 0 0 0 1.5 1.5a1.5 1.5 0 0 0 1.5-1.5a1.5 1.5 0 0 0-1.5-1.5M16 9v2h4l-1.5-2z" /></svg>
      <div class="oc-tint-card__head">
        <h3 class="oc-tint-card__title">Delivery</h3>
        <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
      </div>
      <p class="oc-tint-card__text">Routes, time slots and proof of delivery on the phone</p>
    </a>
    <a class="oc-tint-card oc-tint-card--success" href="#reports">
      <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:chart-line" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 4h1v14l5.58-9.67l6.01 3.47l3.62-6.26l.86.5l-4.11 7.13L9.95 9.7L4 20h16v1H3z" /></svg>
      <div class="oc-tint-card__head">
        <h3 class="oc-tint-card__title">Reports</h3>
        <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
      </div>
      <p class="oc-tint-card__text">Figures per week, per customer and per product</p>
    </a>
    <a class="oc-tint-card oc-tint-card--info" href="#security">
      <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:shield" aria-hidden="true" focusable="false"><path fill="currentColor" d="M11.5 3.11L19 6.63v5.01c0 4.81-3.22 9.26-7.5 10.4C7.22 20.9 4 16.45 4 11.64V6.63m7.5 16.44c4.9-1.23 8.5-6.13 8.5-11.43V6l-8.5-4L3 6v5.64c0 5.3 3.6 10.2 8.5 11.43" /></svg>
      <div class="oc-tint-card__head">
        <h3 class="oc-tint-card__title">Security</h3>
        <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
      </div>
      <p class="oc-tint-card__text">Roles, two-step login and a log of every change</p>
    </a>
    <a class="oc-tint-card oc-tint-card--muted" href="#more">
      <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:sitemap" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3h5v5h-2v4h5a3 3 0 0 1 3 3v2h2v5h-5v-5h2v-2a2 2 0 0 0-2-2h-5v4h2v5H9v-5h2v-4H6a2 2 0 0 0-2 2v2h2v5H1v-5h2v-2a3 3 0 0 1 3-3h5V8H9zm4 4V4h-3v3zM5 21v-3H2v3zm8 0v-3h-3v3zm8 0v-3h-3v3z" /></svg>
      <div class="oc-tint-card__head">
        <h3 class="oc-tint-card__title">Add-ons</h3>
        <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
      </div>
      <p class="oc-tint-card__text">Links to your own tools and custom work</p>
    </a>
  </div>
</section>
```

React:

```tsx
import { TintCard } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <section className="inline-size-full">
      <div className="oc-section-head oc-section-head--split">
        <div>
          <p className="oc-eyebrow">Services</p>
          <h2 className="oc-display oc-display--md">Everything your team needs, in one place</h2>
        </div>
        <p className="oc-lead">Five services that work together: from the warehouse to the report. Start with one, add the others when you grow.</p>
      </div>
      <div className="oc-card-grid oc-card-grid--fit oc-card-grid--gap-1 oc-card-grid--min-12.5">
        <TintCard href="#warehouse" tone="warning" icon="mdi-light:factory" title="Warehouse">Stock, locations and picking lists that stay up to date</TintCard>
        <TintCard href="#delivery" tone="destructive" icon="mdi-light:truck" title="Delivery">Routes, time slots and proof of delivery on the phone</TintCard>
        <TintCard href="#reports" tone="success" icon="mdi-light:chart-line" title="Reports">Figures per week, per customer and per product</TintCard>
        <TintCard href="#security" tone="info" icon="mdi-light:shield" title="Security">Roles, two-step login and a log of every change</TintCard>
        <TintCard href="#more" tone="muted" icon="mdi-light:sitemap" title="Add-ons">Links to your own tools and custom work</TintCard>
      </div>
    </section>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTintCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <section class="inline-size-full">
    <div class="oc-section-head oc-section-head--split">
      <div>
        <p class="oc-eyebrow">Services</p>
        <h2 class="oc-display oc-display--md">Everything your team needs, in one place</h2>
      </div>
      <p class="oc-lead">Five services that work together: from the warehouse to the report. Start with one, add the others when you grow.</p>
    </div>
    <div class="oc-card-grid oc-card-grid--fit oc-card-grid--gap-1 oc-card-grid--min-12.5">
      <OcTintCard href="#warehouse" tone="warning" icon="mdi-light:factory" title="Warehouse">Stock, locations and picking lists that stay up to date</OcTintCard>
      <OcTintCard href="#delivery" tone="destructive" icon="mdi-light:truck" title="Delivery">Routes, time slots and proof of delivery on the phone</OcTintCard>
      <OcTintCard href="#reports" tone="success" icon="mdi-light:chart-line" title="Reports">Figures per week, per customer and per product</OcTintCard>
      <OcTintCard href="#security" tone="info" icon="mdi-light:shield" title="Security">Roles, two-step login and a log of every change</OcTintCard>
      <OcTintCard href="#more" tone="muted" icon="mdi-light:sitemap" title="Add-ons">Links to your own tools and custom work</OcTintCard>
    </div>
  </section>
</template>
```

Blade:

```blade
<section class="inline-size-full">
    <div class="oc-section-head oc-section-head--split">
        <div>
            <p class="oc-eyebrow">Services</p>
            <h2 class="oc-display oc-display--md">Everything your team needs, in one place</h2>
        </div>
        <p class="oc-lead">Five services that work together: from the warehouse to the report. Start with one, add the others when you grow.</p>
    </div>
    <div class="oc-card-grid oc-card-grid--fit oc-card-grid--gap-1 oc-card-grid--min-12.5">
        <x-oc::tint-card href="#warehouse" tone="warning" icon="mdi-light:factory" title="Warehouse">Stock, locations and picking lists that stay up to date</x-oc::tint-card>
        <x-oc::tint-card href="#delivery" tone="destructive" icon="mdi-light:truck" title="Delivery">Routes, time slots and proof of delivery on the phone</x-oc::tint-card>
        <x-oc::tint-card href="#reports" tone="success" icon="mdi-light:chart-line" title="Reports">Figures per week, per customer and per product</x-oc::tint-card>
        <x-oc::tint-card href="#security" tone="info" icon="mdi-light:shield" title="Security">Roles, two-step login and a log of every change</x-oc::tint-card>
        <x-oc::tint-card href="#more" tone="muted" icon="mdi-light:sitemap" title="Add-ons">Links to your own tools and custom work</x-oc::tint-card>
    </div>
</section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TintCardARowOfFive extends Component
{
    public function render()
    {
        return view('livewire.tint-card-a-row-of-five');
    }
}

{{-- resources/views/livewire/tint-card-a-row-of-five.blade.php --}}
<section class="inline-size-full">
    <div class="oc-section-head oc-section-head--split">
        <div>
            <p class="oc-eyebrow">Services</p>
            <h2 class="oc-display oc-display--md">Everything your team needs, in one place</h2>
        </div>
        <p class="oc-lead">Five services that work together: from the warehouse to the report. Start with one, add the others when you grow.</p>
    </div>
    <div class="oc-card-grid oc-card-grid--fit oc-card-grid--gap-1 oc-card-grid--min-12.5">
        <x-oc::tint-card href="#warehouse" tone="warning" icon="mdi-light:factory" title="Warehouse">Stock, locations and picking lists that stay up to date</x-oc::tint-card>
        <x-oc::tint-card href="#delivery" tone="destructive" icon="mdi-light:truck" title="Delivery">Routes, time slots and proof of delivery on the phone</x-oc::tint-card>
        <x-oc::tint-card href="#reports" tone="success" icon="mdi-light:chart-line" title="Reports">Figures per week, per customer and per product</x-oc::tint-card>
        <x-oc::tint-card href="#security" tone="info" icon="mdi-light:shield" title="Security">Roles, two-step login and a log of every change</x-oc::tint-card>
        <x-oc::tint-card href="#more" tone="muted" icon="mdi-light:sitemap" title="Add-ons">Links to your own tools and custom work</x-oc::tint-card>
    </div>
</section>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="inline-size-full">
      <div class="oc-section-head oc-section-head--split">
        <div>
          <p class="oc-eyebrow">Services</p>
          <h2 class="oc-display oc-display--md">Everything your team needs, in one place</h2>
        </div>
        <p class="oc-lead">Five services that work together: from the warehouse to the report. Start with one, add the others when you grow.</p>
      </div>
      <div class="oc-card-grid oc-card-grid--fit oc-card-grid--gap-1 oc-card-grid--min-12.5">
        <a class="oc-tint-card oc-tint-card--warning" href="#warehouse">
          <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:factory" aria-hidden="true" focusable="false"><path fill="currentColor" d="m2 8l7 4.04V8l7 4V3h5v19H2zm15 6l-7-4.27v4.04L3 9.73V21h17V4h-3zM5 15h3v1H5zm0 3h5v1H5zm7-3h3v1h-3zm0 3h6v1h-6z" /></svg>
          <div class="oc-tint-card__head">
            <h3 class="oc-tint-card__title">Warehouse</h3>
            <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
          </div>
          <p class="oc-tint-card__text">Stock, locations and picking lists that stay up to date</p>
        </a>
        <a class="oc-tint-card oc-tint-card--destructive" href="#delivery">
          <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:truck" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.5 14a2.5 2.5 0 0 1 2.45 2H15V6H4a2 2 0 0 0-2 2v8h1.05a2.5 2.5 0 0 1 2.45-2m0 5a2.5 2.5 0 0 1-2.45-2H1V8a3 3 0 0 1 3-3h11a1 1 0 0 1 1 1v2h3l3 4v5h-2.05a2.5 2.5 0 0 1-4.9 0h-7.1a2.5 2.5 0 0 1-2.45 2m0-4A1.5 1.5 0 0 0 4 16.5A1.5 1.5 0 0 0 5.5 18A1.5 1.5 0 0 0 7 16.5A1.5 1.5 0 0 0 5.5 15m12-1a2.5 2.5 0 0 1 2.45 2H21v-3.68l-.24-.32H16v2.5c.42-.31.94-.5 1.5-.5m0 1a1.5 1.5 0 0 0-1.5 1.5a1.5 1.5 0 0 0 1.5 1.5a1.5 1.5 0 0 0 1.5-1.5a1.5 1.5 0 0 0-1.5-1.5M16 9v2h4l-1.5-2z" /></svg>
          <div class="oc-tint-card__head">
            <h3 class="oc-tint-card__title">Delivery</h3>
            <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
          </div>
          <p class="oc-tint-card__text">Routes, time slots and proof of delivery on the phone</p>
        </a>
        <a class="oc-tint-card oc-tint-card--success" href="#reports">
          <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:chart-line" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 4h1v14l5.58-9.67l6.01 3.47l3.62-6.26l.86.5l-4.11 7.13L9.95 9.7L4 20h16v1H3z" /></svg>
          <div class="oc-tint-card__head">
            <h3 class="oc-tint-card__title">Reports</h3>
            <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
          </div>
          <p class="oc-tint-card__text">Figures per week, per customer and per product</p>
        </a>
        <a class="oc-tint-card oc-tint-card--info" href="#security">
          <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:shield" aria-hidden="true" focusable="false"><path fill="currentColor" d="M11.5 3.11L19 6.63v5.01c0 4.81-3.22 9.26-7.5 10.4C7.22 20.9 4 16.45 4 11.64V6.63m7.5 16.44c4.9-1.23 8.5-6.13 8.5-11.43V6l-8.5-4L3 6v5.64c0 5.3 3.6 10.2 8.5 11.43" /></svg>
          <div class="oc-tint-card__head">
            <h3 class="oc-tint-card__title">Security</h3>
            <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
          </div>
          <p class="oc-tint-card__text">Roles, two-step login and a log of every change</p>
        </a>
        <a class="oc-tint-card oc-tint-card--muted" href="#more">
          <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:sitemap" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3h5v5h-2v4h5a3 3 0 0 1 3 3v2h2v5h-5v-5h2v-2a2 2 0 0 0-2-2h-5v4h2v5H9v-5h2v-4H6a2 2 0 0 0-2 2v2h2v5H1v-5h2v-2a3 3 0 0 1 3-3h5V8H9zm4 4V4h-3v3zM5 21v-3H2v3zm8 0v-3h-3v3zm8 0v-3h-3v3z" /></svg>
          <div class="oc-tint-card__head">
            <h3 class="oc-tint-card__title">Add-ons</h3>
            <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
          </div>
          <p class="oc-tint-card__text">Links to your own tools and custom work</p>
        </a>
      </div>
    </section>
    """
}
```

### Fill: the icon fills up (Pro)

The Pro shape, `.oc-tint-card--fill`: the icon stays inside the card, light at rest, and fills up from below when you point at the card; a line in the tint on top grows over the full width, and the card lifts 2px with a border in its tint. Same markup, tones and wrappers as the free card. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Tint card - fill (Pro) Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Fill, large (Pro)

`.oc-tint-card--fill` with `.oc-tint-card--lg`: more room and a larger icon, still inside the card. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Tint card - fill, large (Pro) Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Own color, a card that is not a link

Set `--oc-tint` (and `--oc-tint-foreground` for the filled arrow chip) for a color outside the theme. A card with more than one link is an `<article>`: the title link `.oc-tint-card__link` covers the card.

#### Tint card - own color

HTML:

```html
<div class="oc-card-grid inline-size-full oc-card-grid--min-15 oc-card-grid--gap-1">
  <a class="oc-tint-card oc-tint-card--purple" href="#courses">
    <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:book-multiple" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 3h9a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3m0 1a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3v6.7l-3-2.1l-3 2.1zm5 0H9v4.78l2-1.4l2 1.4zM8 24a5 5 0 0 1-5-5V7h1v12a4 4 0 0 0 4 4h8v1z" /></svg>
    <div class="oc-tint-card__head">
      <h3 class="oc-tint-card__title">Courses</h3>
      <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
    </div>
    <p class="oc-tint-card__text">Short lessons with a test at the end</p>
  </a>
  <a class="oc-tint-card oc-tint-card--teal" href="#planning">
    <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:clock" aria-hidden="true" focusable="false"><path fill="currentColor" d="M11.5 3a9.5 9.5 0 0 1 9.5 9.5a9.5 9.5 0 0 1-9.5 9.5A9.5 9.5 0 0 1 2 12.5A9.5 9.5 0 0 1 11.5 3m0 1A8.5 8.5 0 0 0 3 12.5a8.5 8.5 0 0 0 8.5 8.5a8.5 8.5 0 0 0 8.5-8.5A8.5 8.5 0 0 0 11.5 4M11 7h1v5.42l4.7 2.71l-.5.87l-5.2-3z" /></svg>
    <div class="oc-tint-card__head">
      <h3 class="oc-tint-card__title">Planning</h3>
      <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
    </div>
    <p class="oc-tint-card__text">Shifts, leave and holidays in one calendar</p>
  </a>
  <article class="oc-tint-card oc-tint-card--info">
    <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:cloud" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.5 20A5.5 5.5 0 0 1 0 14.5A5.5 5.5 0 0 1 5.5 9c1-2.35 3.3-4 6-4c3.43 0 6.24 2.66 6.5 6.03l.5-.03c2.5 0 4.5 2 4.5 4.5S21 20 18.5 20zm0-10C3 10 1 12 1 14.5S3 19 5.5 19h13a3.5 3.5 0 0 0 3.5-3.5a3.5 3.5 0 0 0-3.5-3.5c-.56 0-1.1.13-1.57.37c.07-.28.07-.57.07-.87A5.5 5.5 0 0 0 11.5 6a5.51 5.51 0 0 0-5.31 4.05z" /></svg>
    <div class="oc-tint-card__head">
      <h3 class="oc-tint-card__title"><a class="oc-tint-card__link" href="#backup">Backup</a></h3>
      <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
    </div>
    <p class="oc-tint-card__text">Every night, kept for 30 days</p>
  </article>
</div>
```

React:

```tsx
import { TintCard } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div className="oc-card-grid inline-size-full oc-card-grid--gap-1 oc-card-grid--min-15">
      <TintCard
        href="#courses"
        icon="mdi-light:book-multiple"
        title="Courses"
        className="oc-tint-card--purple"
      >
        Short lessons with a test at the end
      </TintCard>
      <TintCard
        href="#planning"
        icon="mdi-light:clock"
        title="Planning"
        className="oc-tint-card--teal"
      >
        Shifts, leave and holidays in one calendar
      </TintCard>
      <TintCard tone="info" icon="mdi-light:cloud" title="Backup" titleHref="#backup">
        Every night, kept for 30 days
      </TintCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTintCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-card-grid inline-size-full oc-card-grid--min-15 oc-card-grid--gap-1">
    <OcTintCard href="#courses" icon="mdi-light:book-multiple" title="Courses" class="oc-tint-card--purple">Short lessons with a test at the end</OcTintCard>
    <OcTintCard href="#planning" icon="mdi-light:clock" title="Planning" class="oc-tint-card--teal">Shifts, leave and holidays in one calendar</OcTintCard>
    <!-- title-href: a link on the title that covers the card, while the card stays an <article> -->
    <OcTintCard tone="info" icon="mdi-light:cloud" title="Backup" title-href="#backup">Every night, kept for 30 days</OcTintCard>
  </div>
</template>
```

Blade:

```blade
<div class="oc-card-grid inline-size-full oc-card-grid--min-15 oc-card-grid--gap-1">
    <x-oc::tint-card href="#courses" icon="mdi-light:book-multiple" title="Courses" class="oc-tint-card--purple">Short lessons with a test at the end</x-oc::tint-card>
    <x-oc::tint-card href="#planning" icon="mdi-light:clock" title="Planning" class="oc-tint-card--teal">Shifts, leave and holidays in one calendar</x-oc::tint-card>
    {{-- title-href: a link on the title that covers the card, while the card stays an <article> --}}
    <x-oc::tint-card tone="info" icon="mdi-light:cloud" title="Backup" title-href="#backup">Every night, kept for 30 days</x-oc::tint-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TintCardOwnColor extends Component
{
    public function render()
    {
        return view('livewire.tint-card-own-color');
    }
}

{{-- resources/views/livewire/tint-card-own-color.blade.php --}}
<div class="oc-card-grid inline-size-full oc-card-grid--min-15 oc-card-grid--gap-1">
    <x-oc::tint-card href="#courses" icon="mdi-light:book-multiple" title="Courses" class="oc-tint-card--purple">Short lessons with a test at the end</x-oc::tint-card>
    <x-oc::tint-card href="#planning" icon="mdi-light:clock" title="Planning" class="oc-tint-card--teal">Shifts, leave and holidays in one calendar</x-oc::tint-card>
    {{-- title-href: a link on the title that covers the card, while the card stays an <article> --}}
    <x-oc::tint-card tone="info" icon="mdi-light:cloud" title="Backup" title-href="#backup">Every night, kept for 30 days</x-oc::tint-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid inline-size-full oc-card-grid--min-15 oc-card-grid--gap-1">
      <a class="oc-tint-card oc-tint-card--purple" href="#courses">
        <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:book-multiple" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 3h9a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3m0 1a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3v6.7l-3-2.1l-3 2.1zm5 0H9v4.78l2-1.4l2 1.4zM8 24a5 5 0 0 1-5-5V7h1v12a4 4 0 0 0 4 4h8v1z" /></svg>
        <div class="oc-tint-card__head">
          <h3 class="oc-tint-card__title">Courses</h3>
          <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
        </div>
        <p class="oc-tint-card__text">Short lessons with a test at the end</p>
      </a>
      <a class="oc-tint-card oc-tint-card--teal" href="#planning">
        <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:clock" aria-hidden="true" focusable="false"><path fill="currentColor" d="M11.5 3a9.5 9.5 0 0 1 9.5 9.5a9.5 9.5 0 0 1-9.5 9.5A9.5 9.5 0 0 1 2 12.5A9.5 9.5 0 0 1 11.5 3m0 1A8.5 8.5 0 0 0 3 12.5a8.5 8.5 0 0 0 8.5 8.5a8.5 8.5 0 0 0 8.5-8.5A8.5 8.5 0 0 0 11.5 4M11 7h1v5.42l4.7 2.71l-.5.87l-5.2-3z" /></svg>
        <div class="oc-tint-card__head">
          <h3 class="oc-tint-card__title">Planning</h3>
          <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
        </div>
        <p class="oc-tint-card__text">Shifts, leave and holidays in one calendar</p>
      </a>
      <article class="oc-tint-card oc-tint-card--info">
        <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:cloud" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.5 20A5.5 5.5 0 0 1 0 14.5A5.5 5.5 0 0 1 5.5 9c1-2.35 3.3-4 6-4c3.43 0 6.24 2.66 6.5 6.03l.5-.03c2.5 0 4.5 2 4.5 4.5S21 20 18.5 20zm0-10C3 10 1 12 1 14.5S3 19 5.5 19h13a3.5 3.5 0 0 0 3.5-3.5a3.5 3.5 0 0 0-3.5-3.5c-.56 0-1.1.13-1.57.37c.07-.28.07-.57.07-.87A5.5 5.5 0 0 0 11.5 6a5.51 5.51 0 0 0-5.31 4.05z" /></svg>
        <div class="oc-tint-card__head">
          <h3 class="oc-tint-card__title"><a class="oc-tint-card__link" href="#backup">Backup</a></h3>
          <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
        </div>
        <p class="oc-tint-card__text">Every night, kept for 30 days</p>
      </article>
    </div>
    """
}
```

### Large, with a meta line

`.oc-tint-card--lg` for a row of two or three: more room, a larger title and icon. `.oc-tint-card__meta` sits at the bottom in the tint.

#### Tint card - large

HTML:

```html
<div class="oc-card-grid inline-size-full oc-card-grid--gap-1 oc-card-grid--min-18">
  <a class="oc-tint-card oc-tint-card--lg oc-tint-card--success" href="#starter">
    <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:lightbulb-on" aria-hidden="true" focusable="false"><path fill="currentColor" d="M14 20a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2h1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1zm1-3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-2c-1.8-1.18-3-3.2-3-5.5A6.5 6.5 0 0 1 11.5 3A6.5 6.5 0 0 1 18 9.5c0 2.3-1.2 4.32-3 5.5zm-6 0a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-2.6c1.78-.9 3-2.76 3-4.9A5.5 5.5 0 0 0 11.5 4A5.5 5.5 0 0 0 6 9.5c0 2.14 1.22 4 3 4.9zm-.87-6.88l2.37-2.37l2 2L14.25 8l.71.71l-2.46 2.45l-2-2l-1.66 1.67z" /></svg>
    <div class="oc-tint-card__head">
      <h3 class="oc-tint-card__title">Starter</h3>
      <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
    </div>
    <p class="oc-tint-card__text">The basics for a small team: customers, invoices and a simple stock list.</p>
    <p class="oc-tint-card__meta">6 modules · From € 9 a month</p>
  </a>
  <a class="oc-tint-card oc-tint-card--lg" href="#business">
    <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:chart-areaspline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 4h1v14l5.57-9.67l6.01 3.47l3.62-6.26l.86.5l-4.11 7.13L9.94 9.7L4 20h2.3l3.87-6.71l.5-.86l.86.5l5.15 2.97L20 10.14V21H3zm14.04 13.26l-6.01-3.47L7.45 20H19v-6.12z" /></svg>
    <div class="oc-tint-card__head">
      <h3 class="oc-tint-card__title">Business</h3>
      <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
    </div>
    <p class="oc-tint-card__text">Everything in Starter, plus planning, reports and roles for every department.</p>
    <p class="oc-tint-card__meta">14 modules · From € 29 a month</p>
  </a>
</div>
```

React:

```tsx
import { TintCard } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div className="oc-card-grid inline-size-full oc-card-grid--gap-1 oc-card-grid--min-18">
      <TintCard href="#starter" size="lg" tone="success" icon="mdi-light:lightbulb-on" title="Starter" meta="6 modules · From € 9 a month">
        The basics for a small team: customers, invoices and a simple stock list.
      </TintCard>
      <TintCard href="#business" size="lg" icon="mdi-light:chart-areaspline" title="Business" meta="14 modules · From € 29 a month">
        Everything in Starter, plus planning, reports and roles for every department.
      </TintCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTintCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-card-grid inline-size-full oc-card-grid--gap-1 oc-card-grid--min-18">
    <OcTintCard href="#starter" size="lg" tone="success" icon="mdi-light:lightbulb-on" title="Starter" meta="6 modules · From € 9 a month">The basics for a small team: customers, invoices and a simple stock list.</OcTintCard>
    <OcTintCard href="#business" size="lg" icon="mdi-light:chart-areaspline" title="Business" meta="14 modules · From € 29 a month">Everything in Starter, plus planning, reports and roles for every department.</OcTintCard>
  </div>
</template>
```

Blade:

```blade
<div class="oc-card-grid inline-size-full oc-card-grid--gap-1 oc-card-grid--min-18">
    <x-oc::tint-card href="#starter" size="lg" tone="success" icon="mdi-light:lightbulb-on" title="Starter" meta="6 modules · From € 9 a month">The basics for a small team: customers, invoices and a simple stock list.</x-oc::tint-card>
    <x-oc::tint-card href="#business" size="lg" icon="mdi-light:chart-areaspline" title="Business" meta="14 modules · From € 29 a month">Everything in Starter, plus planning, reports and roles for every department.</x-oc::tint-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TintCardLarge extends Component
{
    public function render()
    {
        return view('livewire.tint-card-large');
    }
}

{{-- resources/views/livewire/tint-card-large.blade.php --}}
<div class="oc-card-grid inline-size-full oc-card-grid--gap-1 oc-card-grid--min-18">
    <x-oc::tint-card href="#starter" size="lg" tone="success" icon="mdi-light:lightbulb-on" title="Starter" meta="6 modules · From € 9 a month">The basics for a small team: customers, invoices and a simple stock list.</x-oc::tint-card>
    <x-oc::tint-card href="#business" size="lg" icon="mdi-light:chart-areaspline" title="Business" meta="14 modules · From € 29 a month">Everything in Starter, plus planning, reports and roles for every department.</x-oc::tint-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid inline-size-full oc-card-grid--gap-1 oc-card-grid--min-18">
      <a class="oc-tint-card oc-tint-card--lg oc-tint-card--success" href="#starter">
        <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:lightbulb-on" aria-hidden="true" focusable="false"><path fill="currentColor" d="M14 20a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2h1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1zm1-3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-2c-1.8-1.18-3-3.2-3-5.5A6.5 6.5 0 0 1 11.5 3A6.5 6.5 0 0 1 18 9.5c0 2.3-1.2 4.32-3 5.5zm-6 0a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-2.6c1.78-.9 3-2.76 3-4.9A5.5 5.5 0 0 0 11.5 4A5.5 5.5 0 0 0 6 9.5c0 2.14 1.22 4 3 4.9zm-.87-6.88l2.37-2.37l2 2L14.25 8l.71.71l-2.46 2.45l-2-2l-1.66 1.67z" /></svg>
        <div class="oc-tint-card__head">
          <h3 class="oc-tint-card__title">Starter</h3>
          <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
        </div>
        <p class="oc-tint-card__text">The basics for a small team: customers, invoices and a simple stock list.</p>
        <p class="oc-tint-card__meta">6 modules · From € 9 a month</p>
      </a>
      <a class="oc-tint-card oc-tint-card--lg" href="#business">
        <svg class="oc-tint-card__art" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:chart-areaspline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 4h1v14l5.57-9.67l6.01 3.47l3.62-6.26l.86.5l-4.11 7.13L9.94 9.7L4 20h2.3l3.87-6.71l.5-.86l.86.5l5.15 2.97L20 10.14V21H3zm14.04 13.26l-6.01-3.47L7.45 20H19v-6.12z" /></svg>
        <div class="oc-tint-card__head">
          <h3 class="oc-tint-card__title">Business</h3>
          <span class="oc-tint-card__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:arrow-outward-rounded" aria-hidden="true" focusable="false"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z" /></svg></span>
        </div>
        <p class="oc-tint-card__text">Everything in Starter, plus planning, reports and roles for every department.</p>
        <p class="oc-tint-card__meta">14 modules · From € 29 a month</p>
      </a>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-tint-card.css` and `site-layout.css`. Colors are theme tokens mixed with the card color, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-tint-card` | The card: an `<a>`, or an `<article>` with a title link. Tint background (`--oc-tint` at 9%, 15% on hover), lifts 4px with a shadow in the tint. 9rem high, 15rem from 40rem wide. |
| `.oc-tint-card__head` | Row with the title and the arrow chip. |
| `.oc-tint-card__title` | Title in the display font; 1.25rem when the card is 16rem or wider (container query). |
| `.oc-tint-card__text` | Short text, muted, at most 26 characters wide. |
| `.oc-tint-card__meta` | Line at the bottom in the tint. |
| `.oc-tint-card__go` | Round arrow chip; fills with the tint on hover and the arrow flies out top right and back in. |
| `.oc-tint-card__art` | Large outline webicon (`mdi-light:…` or a `material-symbols:…-outline`) half outside the bottom corner, at 32%. Drifts slowly (`--oc-tint-drift`, 6s); on hover it tilts -8°, grows to 112% and goes to 50%. |
| `.oc-tint-card__link` | Title link in a card that is not a link itself; it covers the whole card. |
| `.oc-tint-card--success`, `--warning`, `--destructive`, `--info`, `--muted` | Tones from the theme. Default: primary. |
| `--oc-tint`, `--oc-tint-foreground` | Your own color and the text color of the filled arrow chip. |
| `--oc-tint-mix`, `--oc-tint-mix-hover` | How much tint is in the background: 9% and 15%. |
| `.oc-tint-card--lg` | Larger card for a row of two or three. |
| `.oc-tint-card--fill` (Pro) | The Pro shape: icon inside the card that fills up on hover, a line on top that grows, a 2px lift with a border in the tint. Needs [OmniaUI Pro](https://omniaui.eu/ui/pro); without it the card keeps the free look. |
| `.oc-section-head--split` | Section head with the eyebrow and title (in a `<div>`) on the left and the lead on the right; one column below 56rem. |

React `<TintCard href title icon="mdi-light:truck" tone meta size="lg">`, Vue `<OcTintCard>` with slots `icon` and `meta`, Blade `<x-oc::tint-card>` (`:arrow="false"` hides the chip). The Pro shape: `fill` on all three. Without `href` the card is an `<article>`. Add `.oc-reveal--fly` to let the cards fly in ([Fly-in](./fly-in.md)).

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { TintCard } from "@birdycom/omniaui-react";
<TintCard />
<!-- Vue -->
import { OcTintCard } from "@birdycom/omniaui-vue";
<OcTintCard />
<!-- Laravel Blade -->
<x-oc::tint-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/tint-card.json` (also in the npm package).

### React

#### `<TintCard>`

Link card tinted in one color, with a large drifting webicon in the corner (`.oc-tint-card`); children = the text. With `href` the card is an `<a>`, without it an `<article>`.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `icon` | `ReactNode` | Large outline webicon in the corner: a name (`"mdi-light:truck"`) or any node. |
| `tone` | `TintCardTone` | Color of the card (default primary). For your own color set `style={{ "--oc-tint": "#e8590c" }}`. |
| `meta` | `ReactNode` | Line at the bottom in the tint (12 modules, New). |
| `size` | `"md" \| "lg"` | Larger card for a row of two or three. |
| `headingLevel` | `2 \| 3 \| 4` | Heading level of the title (default 3). |
| `noArrow` | `boolean` | Hide the arrow chip. |
| `fill` | `boolean` | Pro shape (`.oc-tint-card--fill`, needs OmniaUI Pro CSS): the icon inside the card fills up on hover. |
| `titleHref` | `string` | Link on the title (`.oc-tint-card__link`, covers the card) while the card stays an `<article>`: for a card with more than one link. |

Also accepts the attributes of `Omit<AnchorHTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcTintCard>`

Link card tinted in one color, with a large drifting webicon in the corner (snippets/tint-card.html). icon = webicon name (or slot `icon`); tone = primary|success|warning|destructive|info|muted; slots: default (text), icon, meta. titleHref: a link on the title (.oc-tint-card__link, covers the card) while the card stays an <article>.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `href` | `string` | — |  |
| `icon` | `string` | — |  |
| `tone` | `'primary' \| 'success' \| 'warning' \| 'destructive' \| 'info' \| 'muted'` | — |  |
| `meta` | `string` | — |  |
| `size` | `'md' \| 'lg'` | — |  |
| `headingLevel` | `2 \| 3 \| 4` | `3` |  |
| `noArrow` | `boolean` | — |  |
| `fill` | `boolean` | — | Pro shape (.oc-tint-card--fill, needs OmniaUI Pro CSS). |
| `titleHref` | `string` | — | Link on the title while the card stays an <article> (a card with more than one link). |

| Slot |
| --- |
| `icon` |
| `default` |
| `meta` |

### Blade

#### `<x-oc::tint-card>`

| Prop | Default |
| --- | --- |
| `title` | `''` |
| `href` | `null` |
| `icon` | `null` |
| `tone` | `null` |
| `meta` | `null` |
| `size` | `null` |
| `level` | `3` |
| `arrow` | `true` |
| `fill` | `false` |
| `titleHref` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`background`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| `corner` | ✓ 160 | ✓ 160 | ✕ | ✕ | ✓ 143 | ✓ 160 | ✕ | ✕ | ✕ | ✕ |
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
| `packages/ui/src/parts/site-tint-card.css` | Styles |
| `packages/ui/snippets/tint-card.html` | Copy-paste markup |
| `packages/react/src/components/TintCard.tsx` / `packages/vue/src/components/OcTintCard.vue` | Wrappers |
| `resources/views/components/tint-card.blade.php` | Laravel: `<x-oc::tint-card>` |
