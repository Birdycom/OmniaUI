# Ribbon

Source: https://omniaui.eu/ui/components/ribbon (version 0.19.10)

A diagonal band across one corner, for a status that must stand out: _Paid_ on an invoice, _New_ or _Sale_ on a product. You choose the corner (top or bottom, start or end), the tone and the size. CSS only; the box it sits in clips it. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/ribbon.html`.

### Pick a corner

Put the ribbon as the first child of a card; its box clips the band. Without a corner class it sits top right; the other three corners each have a modifier.

#### Ribbon - pick a corner

HTML:

```html
<div class="oc-card"><span class="oc-ribbon oc-ribbon--top-start">New</span> … </div>
<div class="oc-card"><span class="oc-ribbon oc-ribbon--success">Paid</span> … </div>
<div class="oc-card"><span class="oc-ribbon oc-ribbon--bottom-start oc-ribbon--warning">Due soon</span> … </div>
<div class="oc-card"><span class="oc-ribbon oc-ribbon--bottom-end oc-ribbon--destructive">Overdue</span> … </div>
```

React:

```tsx
import { Card, Ribbon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Card><Ribbon corner="top-start">New</Ribbon> … </Card>
      <Card><Ribbon tone="success">Paid</Ribbon> … </Card>
      <Card><Ribbon corner="bottom-start" tone="warning">Due soon</Ribbon> … </Card>
      <Card><Ribbon corner="bottom-end" tone="destructive">Overdue</Ribbon> … </Card>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcRibbon } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="oc-card"><OcRibbon corner="top-start">New</OcRibbon> … </div>
  <div class="oc-card"><OcRibbon tone="success">Paid</OcRibbon> … </div>
  <div class="oc-card"><OcRibbon corner="bottom-start" tone="warning">Due soon</OcRibbon> … </div>
  <div class="oc-card"><OcRibbon corner="bottom-end" tone="destructive">Overdue</OcRibbon> … </div>
</template>
```

Blade:

```blade
<div class="oc-card"><x-oc::ribbon corner="top-start">New</x-oc::ribbon> … </div>
<div class="oc-card"><x-oc::ribbon tone="success">Paid</x-oc::ribbon> … </div>
<div class="oc-card"><x-oc::ribbon corner="bottom-start" tone="warning">Due soon</x-oc::ribbon> … </div>
<div class="oc-card"><x-oc::ribbon corner="bottom-end" tone="destructive">Overdue</x-oc::ribbon> … </div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RibbonPickACorner extends Component
{
    public function render()
    {
        return view('livewire.ribbon-pick-a-corner');
    }
}

{{-- resources/views/livewire/ribbon-pick-a-corner.blade.php --}}
<div>
    <div class="oc-card"><x-oc::ribbon corner="top-start">New</x-oc::ribbon> … </div>
    <div class="oc-card"><x-oc::ribbon tone="success">Paid</x-oc::ribbon> … </div>
    <div class="oc-card"><x-oc::ribbon corner="bottom-start" tone="warning">Due soon</x-oc::ribbon> … </div>
    <div class="oc-card"><x-oc::ribbon corner="bottom-end" tone="destructive">Overdue</x-oc::ribbon> … </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card"><span class="oc-ribbon oc-ribbon--top-start">New</span> … </div>
    <div class="oc-card"><span class="oc-ribbon oc-ribbon--success">Paid</span> … </div>
    <div class="oc-card"><span class="oc-ribbon oc-ribbon--bottom-start oc-ribbon--warning">Due soon</span> … </div>
    <div class="oc-card"><span class="oc-ribbon oc-ribbon--bottom-end oc-ribbon--destructive">Overdue</span> … </div>
    """
}
```

### On a document

A large _Paid_ ribbon on an invoice: the status reads at a glance, and the date it was paid stays in the details below.

#### Ribbon - on a document

HTML:

```html
<article class="oc-card oc-card--p-1.5 gap-1 grid inline-size-full max-inline-size-30">
  <span class="oc-ribbon oc-ribbon--success oc-ribbon--lg">Paid</span>
  <header class="gap-0.2 grid">
    <span class="oc-text-muted font-0.81">Invoice</span>
    <strong class="font-1.2">2026-0042</strong>
    <span class="font-0.8">Customer 1 · info@company1.example</span>
  </header>
  <dl class="m-0 grid font-0.8 grid-cols-auto-1fr gap-col-1 gap-y-0.2">
    <dt class="oc-text-muted">Invoice date</dt><dd class="m-0">2 November 2026</dd>
    <dt class="oc-text-muted">Paid on</dt><dd class="m-0">9 November 2026</dd>
    <dt class="oc-text-muted">Total</dt><dd class="m-0"><strong>€ 1.210,00</strong></dd>
  </dl>
</article>
```

React:

```tsx
import { Card, Ribbon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Card className="p-1.5 gap-1 grid inline-size-full max-inline-size-30">
      <Ribbon tone="success" size="lg">Paid</Ribbon>
      <header className="gap-0.2 grid">
        <span className="oc-text-muted font-0.81">Invoice</span>{" "}
        <strong className="font-1.2">2026-0042</strong>{" "}
        <span className="font-0.8">Customer 1 · info@company1.example</span>
      </header>
      <dl className="m-0 grid font-0.8 grid-cols-auto-1fr gap-col-1 gap-y-0.2">
        <dt className="oc-text-muted">Invoice date</dt><dd className="m-0">2 November 2026</dd>
        <dt className="oc-text-muted">Paid on</dt><dd className="m-0">9 November 2026</dd>
        <dt className="oc-text-muted">Total</dt><dd className="m-0"><strong>€ 1.210,00</strong></dd>
      </dl>
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcRibbon } from '@birdycom/omniaui-vue'
</script>

<template>
  <article class="oc-card oc-card--p-1.5 gap-1 grid inline-size-full max-inline-size-30">
    <OcRibbon tone="success" size="lg">Paid</OcRibbon>
    <header class="gap-0.2 grid">
      <span class="oc-text-muted font-0.81">Invoice</span>
      <strong class="font-1.2">2026-0042</strong>
      <span class="font-0.8">Customer 1 · info@company1.example</span>
    </header>
    <dl class="m-0 grid font-0.8 grid-cols-auto-1fr gap-col-1 gap-y-0.2">
      <dt class="oc-text-muted">Invoice date</dt><dd class="m-0">2 November 2026</dd>
      <dt class="oc-text-muted">Paid on</dt><dd class="m-0">9 November 2026</dd>
      <dt class="oc-text-muted">Total</dt><dd class="m-0"><strong>€ 1.210,00</strong></dd>
    </dl>
  </article>
</template>
```

Blade:

```blade
<article class="oc-card oc-card--p-1.5 gap-1 grid inline-size-full max-inline-size-30">
  <x-oc::ribbon tone="success" size="lg">Paid</x-oc::ribbon>
  <header class="gap-0.2 grid">
    <span class="oc-text-muted font-0.81">Invoice</span>
    <strong class="font-1.2">2026-0042</strong>
    <span class="font-0.8">Customer 1 · info@company1.example</span>
  </header>
  <dl class="m-0 grid font-0.8 grid-cols-auto-1fr gap-col-1 gap-y-0.2">
    <dt class="oc-text-muted">Invoice date</dt><dd class="m-0">2 November 2026</dd>
    <dt class="oc-text-muted">Paid on</dt><dd class="m-0">9 November 2026</dd>
    <dt class="oc-text-muted">Total</dt><dd class="m-0"><strong>€ 1.210,00</strong></dd>
  </dl>
</article>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RibbonOnADocument extends Component
{
    public function render()
    {
        return view('livewire.ribbon-on-a-document');
    }
}

{{-- resources/views/livewire/ribbon-on-a-document.blade.php --}}
<article class="oc-card oc-card--p-1.5 gap-1 grid inline-size-full max-inline-size-30">
  <x-oc::ribbon tone="success" size="lg">Paid</x-oc::ribbon>
  <header class="gap-0.2 grid">
    <span class="oc-text-muted font-0.81">Invoice</span>
    <strong class="font-1.2">2026-0042</strong>
    <span class="font-0.8">Customer 1 · info@company1.example</span>
  </header>
  <dl class="m-0 grid font-0.8 grid-cols-auto-1fr gap-col-1 gap-y-0.2">
    <dt class="oc-text-muted">Invoice date</dt><dd class="m-0">2 November 2026</dd>
    <dt class="oc-text-muted">Paid on</dt><dd class="m-0">9 November 2026</dd>
    <dt class="oc-text-muted">Total</dt><dd class="m-0"><strong>€ 1.210,00</strong></dd>
  </dl>
</article>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-card oc-card--p-1.5 gap-1 grid inline-size-full max-inline-size-30">
      <span class="oc-ribbon oc-ribbon--success oc-ribbon--lg">Paid</span>
      <header class="gap-0.2 grid">
        <span class="oc-text-muted font-0.81">Invoice</span>
        <strong class="font-1.2">2026-0042</strong>
        <span class="font-0.8">Customer 1 · info@company1.example</span>
      </header>
      <dl class="m-0 grid font-0.8 grid-cols-auto-1fr gap-col-1 gap-y-0.2">
        <dt class="oc-text-muted">Invoice date</dt><dd class="m-0">2 November 2026</dd>
        <dt class="oc-text-muted">Paid on</dt><dd class="m-0">9 November 2026</dd>
        <dt class="oc-text-muted">Total</dt><dd class="m-0"><strong>€ 1.210,00</strong></dd>
      </dl>
    </article>
    """
}
```

### Tones and sizes

Three sizes and four tones, plus two variables for any other color. A short word reads best: the band is cut off at the edges of the box.

#### Ribbon - tones and sizes

HTML:

```html
<span class="oc-ribbon oc-ribbon--sm">New</span>
<span class="oc-ribbon">New</span>
<span class="oc-ribbon oc-ribbon--lg">New</span>
<span class="oc-ribbon oc-ribbon--success">Paid</span>
<span class="oc-ribbon oc-ribbon--warning">Beta</span>
<span class="oc-ribbon oc-ribbon--destructive">Sale</span>
<span class="oc-ribbon oc-ribbon--muted">Draft</span>
<span class="oc-ribbon oc-ribbon--slateblue">Pro</span>
<!-- Each ribbon is the first child of its card: <div class="oc-card"><span class="oc-ribbon">…</span> … </div> -->
```

React:

```tsx
import type { CSSProperties } from "react";
import { Ribbon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Ribbon size="sm">New</Ribbon>{" "}
      <Ribbon>New</Ribbon>{" "}
      <Ribbon size="lg">New</Ribbon>{" "}
      <Ribbon tone="success">Paid</Ribbon>{" "}
      <Ribbon tone="warning">Beta</Ribbon>{" "}
      <Ribbon tone="destructive">Sale</Ribbon>{" "}
      <Ribbon tone="muted">Draft</Ribbon>{" "}
      <Ribbon className="oc-ribbon--slateblue">Pro</Ribbon>
      {/* Each ribbon is the first child of its card: <div class="oc-card"><Ribbon>…</Ribbon> … </div> */}
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcRibbon } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcRibbon size="sm">New</OcRibbon>
  <OcRibbon>New</OcRibbon>
  <OcRibbon size="lg">New</OcRibbon>
  <OcRibbon tone="success">Paid</OcRibbon>
  <OcRibbon tone="warning">Beta</OcRibbon>
  <OcRibbon tone="destructive">Sale</OcRibbon>
  <OcRibbon tone="muted">Draft</OcRibbon>
  <OcRibbon class="oc-ribbon--slateblue">Pro</OcRibbon>
  <!-- Each ribbon is the first child of its card: <div class="oc-card"><OcRibbon>…</OcRibbon> … </div> -->
</template>
```

Blade:

```blade
<x-oc::ribbon size="sm">New</x-oc::ribbon>
<x-oc::ribbon>New</x-oc::ribbon>
<x-oc::ribbon size="lg">New</x-oc::ribbon>
<x-oc::ribbon tone="success">Paid</x-oc::ribbon>
<x-oc::ribbon tone="warning">Beta</x-oc::ribbon>
<x-oc::ribbon tone="destructive">Sale</x-oc::ribbon>
<x-oc::ribbon tone="muted">Draft</x-oc::ribbon>
<x-oc::ribbon class="oc-ribbon--slateblue">Pro</x-oc::ribbon>
<!-- Each ribbon is the first child of its card: <div class="oc-card"><x-oc::ribbon>…</x-oc::ribbon> … </div> -->
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RibbonTonesAndSizes extends Component
{
    public function render()
    {
        return view('livewire.ribbon-tones-and-sizes');
    }
}

{{-- resources/views/livewire/ribbon-tones-and-sizes.blade.php --}}
<div>
    <x-oc::ribbon size="sm">New</x-oc::ribbon>
    <x-oc::ribbon>New</x-oc::ribbon>
    <x-oc::ribbon size="lg">New</x-oc::ribbon>
    <x-oc::ribbon tone="success">Paid</x-oc::ribbon>
    <x-oc::ribbon tone="warning">Beta</x-oc::ribbon>
    <x-oc::ribbon tone="destructive">Sale</x-oc::ribbon>
    <x-oc::ribbon tone="muted">Draft</x-oc::ribbon>
    <x-oc::ribbon class="oc-ribbon--slateblue">Pro</x-oc::ribbon>
    <!-- Each ribbon is the first child of its card: <div class="oc-card"><x-oc::ribbon>…</x-oc::ribbon> … </div> -->
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-ribbon oc-ribbon--sm">New</span>
    <span class="oc-ribbon">New</span>
    <span class="oc-ribbon oc-ribbon--lg">New</span>
    <span class="oc-ribbon oc-ribbon--success">Paid</span>
    <span class="oc-ribbon oc-ribbon--warning">Beta</span>
    <span class="oc-ribbon oc-ribbon--destructive">Sale</span>
    <span class="oc-ribbon oc-ribbon--muted">Draft</span>
    <span class="oc-ribbon oc-ribbon--slateblue">Pro</span>
    <!-- Each ribbon is the first child of its card: <div class="oc-card"><span class="oc-ribbon">…</span> … </div> -->
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-ribbon` | The band, a child of the card or image box. That box gets `position: relative` and clips the band automatically (`:has()`, zero specificity). |
| `.oc-ribbon--top-start / --bottom-start / --bottom-end` | The corner; without a modifier it sits top end (top right in a left-to-right page). Start and end follow the writing direction. |
| `.oc-ribbon--success / --warning / --destructive / --muted` | Tone; the default is the primary color. |
| `.oc-ribbon--sm / --lg` | A smaller band (product card) or a larger one (document, hero image). |
| `--oc-ribbon-inset` | Distance from the corner to the middle of the band (2.25rem); the band length follows it. |
| `--oc-ribbon-bg / --oc-ribbon-fg` | Your own colors, for example a brand color or a gradient. |

Keep the text short (one or two words): the band is about 9rem long and cuts off with … . The status must also be in the content or in an `aria-label` when the ribbon is only decoration.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Ribbon } from "@birdycom/omniaui-react";
<Ribbon />
<!-- Vue -->
import { OcRibbon } from "@birdycom/omniaui-vue";
<OcRibbon />
<!-- Laravel Blade -->
<x-oc::ribbon />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/ribbon.json` (also in the npm package).

### React

#### `<Ribbon>`

Diagonal band across a corner of its parent (`.oc-ribbon`): Paid, New, Sale.

| Prop | Type | Description |
| --- | --- | --- |
| `corner` | `RibbonCorner` | Corner of the parent box (default top-end). |
| `tone` | `"primary" \| "success" \| "warning" \| "destructive" \| "muted"` |  |
| `size` | `"sm" \| "md" \| "lg"` |  |
| `children` _required_ | `ReactNode` |  |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcRibbon>`

Diagonal band across a corner of its parent (same markup as snippets/ribbon.html). Default slot = the text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `corner` | `'top-start' \| 'top-end' \| 'bottom-start' \| 'bottom-end'` | `'top-end'` |  |
| `tone` | `'primary' \| 'success' \| 'warning' \| 'destructive' \| 'muted'` | `'primary'` |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::ribbon>`

| Prop | Default |
| --- | --- |
| `corner` | `'top-end'` |
| `tone` | `'primary'` |
| `size` | `'md'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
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
| `packages/ui/src/parts/data-ribbon.css` | Styles |
| `packages/ui/snippets/ribbon.html` | Copy-paste markup |
| `packages/react/src/components/Ribbon.tsx` / `packages/vue/src/components/OcRibbon.vue` | Wrappers |
| `resources/views/components/ribbon.blade.php` | Laravel: `<x-oc::ribbon>` |
