# Accordion accent

Source: https://omniaui.eu/ui/components/accordion-accent (version 0.19.11)

A variant of the [accordion](./accordion.md): every item becomes its own card with a colored edge at the start. Add `.oc-accordion--accent` to the accordion. Items stay native `<details>`, so it still needs no JavaScript. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Accent cards

The first item uses the default primary accent. The second uses the existing `.oc-accent--violet` preset. The third uses the semantic `.oc-accordion-item--warning`. The open item gets a tinted head. Snippet: `packages/ui/snippets/accordion-accent.html`.

#### Accordion accent

HTML:

```html
<div class="oc-accordion oc-accordion--accent">
  <details class="oc-accordion-item" name="oc-accent-docs" open>
    <summary class="oc-accordion-trigger">Customer details <span class="oc-accordion-accent-meta">Complete</span></summary>
    <div class="oc-accordion-content">Contact 1, Street 1, City 1.</div>
  </details>
  <details class="oc-accordion-item oc-accent--violet" name="oc-accent-docs">
    <summary class="oc-accordion-trigger">Materials <span class="oc-accordion-accent-meta">4 items</span></summary>
    <div class="oc-accordion-content">Oak worktop, two cabinets, a sink and the tap.</div>
  </details>
  <details class="oc-accordion-item oc-accordion-item--warning" name="oc-accent-docs">
    <summary class="oc-accordion-trigger">Planning <span class="oc-accordion-accent-meta">Needs a date</span></summary>
    <div class="oc-accordion-content">Pick a start date with the customer.</div>
  </details>
</div>
```

React:

```tsx
<AccordionAccent>
  <AccordionItem name="project" open title={<>Customer details <AccordionAccentMeta>Complete</AccordionAccentMeta></>}>
    Contact 1, Street 1, City 1.
  </AccordionItem>
  <AccordionItem name="project" className="oc-accent--violet" title={<>Materials <AccordionAccentMeta>4 items</AccordionAccentMeta></>}>
    Oak worktop, two cabinets, a sink and the tap.
  </AccordionItem>
  <AccordionItem name="project" className="oc-accordion-item--warning" title={<>Planning <AccordionAccentMeta>Needs a date</AccordionAccentMeta></>}>
    Pick a start date with the customer.
  </AccordionItem>
</AccordionAccent>
```

Vue:

```vue
<OcAccordionAccent name="project">
  <OcAccordionItem :open="true">
    <template #title>Customer details <span class="oc-accordion-accent-meta">Complete</span></template>
    Contact 1, Street 1, City 1.
  </OcAccordionItem>
  <OcAccordionItem class="oc-accent--violet">
    <template #title>Materials <span class="oc-accordion-accent-meta">4 items</span></template>
    Oak worktop, two cabinets, a sink and the tap.
  </OcAccordionItem>
  <OcAccordionItem class="oc-accordion-item--warning">
    <template #title>Planning <span class="oc-accordion-accent-meta">Needs a date</span></template>
    Pick a start date with the customer.
  </OcAccordionItem>
</OcAccordionAccent>
```

Blade:

```blade
<x-oc::accordion-accent>
    <x-oc::accordion.item name="project" open>
        <x-slot:title>Customer details <span class="oc-accordion-accent-meta">Complete</span></x-slot:title>
        Contact 1, Street 1, City 1.
    </x-oc::accordion.item>
    <x-oc::accordion.item name="project" class="oc-accent--violet">
        <x-slot:title>Materials <span class="oc-accordion-accent-meta">4 items</span></x-slot:title>
        Oak worktop, two cabinets, a sink and the tap.
    </x-oc::accordion.item>
    <x-oc::accordion.item name="project" class="oc-accordion-item--warning">
        <x-slot:title>Planning <span class="oc-accordion-accent-meta">Needs a date</span></x-slot:title>
        Pick a start date with the customer.
    </x-oc::accordion.item>
</x-oc::accordion-accent>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectSections extends Component
{
    public string $customer = 'Contact 1, Street 1, City 1.';

    /** @var list<string> */
    public array $materials = ['Oak worktop', 'two cabinets', 'a sink', 'the tap'];

    public ?string $startDate = null;

    public function render()
    {
        return view('livewire.project-sections');
    }
}

{{-- resources/views/livewire/project-sections.blade.php --}}
<div>
    <x-oc::accordion-accent>
        <x-oc::accordion.item name="project" open>
            <x-slot:title>Customer details <span class="oc-accordion-accent-meta">Complete</span></x-slot:title>
            {{ $customer }}
        </x-oc::accordion.item>
        <x-oc::accordion.item name="project" class="oc-accent--violet">
            <x-slot:title>Materials <span class="oc-accordion-accent-meta">{{ count($materials) }} items</span></x-slot:title>
            {{ implode(', ', $materials) }}.
        </x-oc::accordion.item>
        <x-oc::accordion.item name="project" @class(['oc-accordion-item--warning' => ! $startDate])>
            <x-slot:title>Planning <span class="oc-accordion-accent-meta">{{ $startDate ?? 'Needs a date' }}</span></x-slot:title>
            Pick a start date with the customer.
        </x-oc::accordion.item>
    </x-oc::accordion-accent>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accordion oc-accordion--accent">
      <details class="oc-accordion-item" name="oc-accent-docs" open>
        <summary class="oc-accordion-trigger">Customer details <span class="oc-accordion-accent-meta">Complete</span></summary>
        <div class="oc-accordion-content">Contact 1, Street 1, City 1.</div>
      </details>
      <details class="oc-accordion-item oc-accent--violet" name="oc-accent-docs">
        <summary class="oc-accordion-trigger">Materials <span class="oc-accordion-accent-meta">4 items</span></summary>
        <div class="oc-accordion-content">Oak worktop, two cabinets, a sink and the tap.</div>
      </details>
      <details class="oc-accordion-item oc-accordion-item--warning" name="oc-accent-docs">
        <summary class="oc-accordion-trigger">Planning <span class="oc-accordion-accent-meta">Needs a date</span></summary>
        <div class="oc-accordion-content">Pick a start date with the customer.</div>
      </details>
    </div>
    """
}
```

### One color for all items, flush

Put a preset (`.oc-accent--green`, `--cyan`, `--orange`, ...) or `.oc-accordion--success` / `--warning` / `--danger` on the accordion to color every item. With `--flush` only the accent edge stays. Any Omnia token works through `--oc-accordion-accent`.

#### Green, flush

HTML:

```html
<div class="oc-accordion oc-accordion--accent oc-accordion--flush oc-accent--green">
  <details class="oc-accordion-item" open>
    <summary class="oc-accordion-trigger">Paid invoices</summary>
    <div class="oc-accordion-content">12 invoices, € 18,400 in total.</div>
  </details>
  <details class="oc-accordion-item">
    <summary class="oc-accordion-trigger">Credit notes</summary>
    <div class="oc-accordion-content">None this month.</div>
  </details>
</div>
```

React:

```tsx
<AccordionAccent accent="green" flush>
  <AccordionItem open title="Paid invoices">12 invoices, € 18,400 in total.</AccordionItem>
  <AccordionItem title="Credit notes">None this month.</AccordionItem>
</AccordionAccent>
```

Vue:

```vue
<OcAccordionAccent accent="green" flush>
  <OcAccordionItem title="Paid invoices" :open="true">12 invoices, € 18,400 in total.</OcAccordionItem>
  <OcAccordionItem title="Credit notes">None this month.</OcAccordionItem>
</OcAccordionAccent>
```

Blade:

```blade
<x-oc::accordion-accent accent="green" flush>
    <x-oc::accordion.item name="invoices" open title="Paid invoices">12 invoices, € 18,400 in total.</x-oc::accordion.item>
    <x-oc::accordion.item name="invoices" title="Credit notes">None this month.</x-oc::accordion.item>
</x-oc::accordion-accent>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceTotals extends Component
{
    public int $paid = 12;

    public string $total = '€ 18,400';

    public int $creditNotes = 0;

    public function render()
    {
        return view('livewire.invoice-totals');
    }
}

{{-- resources/views/livewire/invoice-totals.blade.php --}}
<div>
    <x-oc::accordion-accent accent="green" flush>
        <x-oc::accordion.item name="invoices" open title="Paid invoices">{{ $paid }} invoices, {{ $total }} in total.</x-oc::accordion.item>
        <x-oc::accordion.item name="invoices" title="Credit notes">{{ $creditNotes ? $creditNotes.' credit notes' : 'None this month.' }}</x-oc::accordion.item>
    </x-oc::accordion-accent>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accordion oc-accordion--accent oc-accordion--flush oc-accent--green">
      <details class="oc-accordion-item" open>
        <summary class="oc-accordion-trigger">Paid invoices</summary>
        <div class="oc-accordion-content">12 invoices, € 18,400 in total.</div>
      </details>
      <details class="oc-accordion-item">
        <summary class="oc-accordion-trigger">Credit notes</summary>
        <div class="oc-accordion-content">None this month.</div>
      </details>
    </div>
    """
}
```

### One row per check

`data-status="ok|warn|error|skip|pending"` on an item colors it like the outcome of a check; `.oc-accordion-accent-dot` puts a dot in that color before the title (hollow while pending). Also new: `.oc-accordion-item--info` and `--muted`.

#### Accordion accent - status

HTML:

```html
<div class="oc-accordion oc-accordion--accent inline-size-cap-32">
  <details class="oc-accordion-item" data-status="error" open>
    <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Password found in a leak<span class="oc-accordion-accent-meta">2 sources</span></summary>
    <div class="oc-accordion-content">Change the password on every site where you used it.</div>
  </details>
  <details class="oc-accordion-item" data-status="warn">
    <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Email address public<span class="oc-accordion-accent-meta">1 source</span></summary>
    <div class="oc-accordion-content">Found on a public profile page.</div>
  </details>
  <details class="oc-accordion-item" data-status="ok">
    <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Phone number<span class="oc-accordion-accent-meta">not found</span></summary>
    <div class="oc-accordion-content">Nothing found.</div>
  </details>
  <details class="oc-accordion-item" data-status="pending">
    <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Data brokers<span class="oc-accordion-accent-meta">checking…</span></summary>
    <div class="oc-accordion-content">Still running.</div>
  </details>
  <details class="oc-accordion-item" data-status="skip">
    <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Dark web<span class="oc-accordion-accent-meta">not checked</span></summary>
    <div class="oc-accordion-content">Needs a paid plan.</div>
  </details>
</div>
```

React:

```tsx
const checks = [
  { status: "error", title: "Password found in a leak", meta: "2 sources", text: "Change the password on every site where you used it." },
  { status: "warn", title: "Email address public", meta: "1 source", text: "Found on a public profile page." },
  { status: "ok", title: "Phone number", meta: "not found", text: "Nothing found." },
  { status: "pending", title: "Data brokers", meta: "checking…", text: "Still running." },
  { status: "skip", title: "Dark web", meta: "not checked", text: "Needs a paid plan." },
];

<AccordionAccent className="inline-size-cap-32">
  {checks.map((check, i) => (
    <AccordionItem key={check.title} data-status={check.status} open={i === 0}
      title={<><span className="oc-accordion-accent-dot" />{check.title}<AccordionAccentMeta>{check.meta}</AccordionAccentMeta></>}>
      {check.text}
    </AccordionItem>
  ))}
</AccordionAccent>
```

Vue:

```vue
<script setup lang="ts">
import { OcAccordionAccent, OcAccordionItem } from '@birdycom/omniaui-vue'

const checks = [
  { status: 'error', title: 'Password found in a leak', meta: '2 sources', text: 'Change the password on every site where you used it.' },
  { status: 'warn', title: 'Email address public', meta: '1 source', text: 'Found on a public profile page.' },
  { status: 'ok', title: 'Phone number', meta: 'not found', text: 'Nothing found.' },
  { status: 'pending', title: 'Data brokers', meta: 'checking…', text: 'Still running.' },
  { status: 'skip', title: 'Dark web', meta: 'not checked', text: 'Needs a paid plan.' },
]
</script>

<template>
  <OcAccordionAccent class="inline-size-cap-32">
    <OcAccordionItem v-for="(check, i) in checks" :key="check.title" v-bind="{ 'data-status': check.status }" :open="i === 0">
      <template #title><span class="oc-accordion-accent-dot"></span>{{ check.title }}<span class="oc-accordion-accent-meta">{{ check.meta }}</span></template>
      {{ check.text }}
    </OcAccordionItem>
  </OcAccordionAccent>
</template>
```

Blade:

```blade
@php($checks = [
    ['status' => 'error', 'title' => 'Password found in a leak', 'meta' => '2 sources', 'text' => 'Change the password on every site where you used it.'],
    ['status' => 'warn', 'title' => 'Email address public', 'meta' => '1 source', 'text' => 'Found on a public profile page.'],
    ['status' => 'ok', 'title' => 'Phone number', 'meta' => 'not found', 'text' => 'Nothing found.'],
    ['status' => 'pending', 'title' => 'Data brokers', 'meta' => 'checking…', 'text' => 'Still running.'],
    ['status' => 'skip', 'title' => 'Dark web', 'meta' => 'not checked', 'text' => 'Needs a paid plan.'],
])
<x-oc::accordion-accent class="inline-size-cap-32">
    @foreach ($checks as $check)
        <x-oc::accordion.item name="checks" :data-status="$check['status']" :open="$loop->first">
            <x-slot:title><span class="oc-accordion-accent-dot"></span>{{ $check['title'] }}<span class="oc-accordion-accent-meta">{{ $check['meta'] }}</span></x-slot:title>
            {{ $check['text'] }}
        </x-oc::accordion.item>
    @endforeach
</x-oc::accordion-accent>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PrivacyScan extends Component
{
    /** @var list<array{status: string, title: string, meta: string, text: string}> */
    public array $checks = [
        ['status' => 'error', 'title' => 'Password found in a leak', 'meta' => '2 sources', 'text' => 'Change the password on every site where you used it.'],
        ['status' => 'warn', 'title' => 'Email address public', 'meta' => '1 source', 'text' => 'Found on a public profile page.'],
        ['status' => 'ok', 'title' => 'Phone number', 'meta' => 'not found', 'text' => 'Nothing found.'],
        ['status' => 'pending', 'title' => 'Data brokers', 'meta' => 'checking…', 'text' => 'Still running.'],
        ['status' => 'skip', 'title' => 'Dark web', 'meta' => 'not checked', 'text' => 'Needs a paid plan.'],
    ];

    public function render()
    {
        return view('livewire.privacy-scan');
    }
}

{{-- resources/views/livewire/privacy-scan.blade.php --}}
{{-- wire:poll refreshes the list while a check is still pending --}}
<div @if (collect($checks)->contains('status', 'pending')) wire:poll.5s @endif>
    <x-oc::accordion-accent class="inline-size-cap-32">
        @foreach ($checks as $check)
            <x-oc::accordion.item name="checks" wire:key="check-{{ $loop->index }}" :data-status="$check['status']" :open="$loop->first">
                <x-slot:title><span class="oc-accordion-accent-dot"></span>{{ $check['title'] }}<span class="oc-accordion-accent-meta">{{ $check['meta'] }}</span></x-slot:title>
                {{ $check['text'] }}
            </x-oc::accordion.item>
        @endforeach
    </x-oc::accordion-accent>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accordion oc-accordion--accent inline-size-cap-32">
      <details class="oc-accordion-item" data-status="error" open>
        <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Password found in a leak<span class="oc-accordion-accent-meta">2 sources</span></summary>
        <div class="oc-accordion-content">Change the password on every site where you used it.</div>
      </details>
      <details class="oc-accordion-item" data-status="warn">
        <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Email address public<span class="oc-accordion-accent-meta">1 source</span></summary>
        <div class="oc-accordion-content">Found on a public profile page.</div>
      </details>
      <details class="oc-accordion-item" data-status="ok">
        <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Phone number<span class="oc-accordion-accent-meta">not found</span></summary>
        <div class="oc-accordion-content">Nothing found.</div>
      </details>
      <details class="oc-accordion-item" data-status="pending">
        <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Data brokers<span class="oc-accordion-accent-meta">checking…</span></summary>
        <div class="oc-accordion-content">Still running.</div>
      </details>
      <details class="oc-accordion-item" data-status="skip">
        <summary class="oc-accordion-trigger"><span class="oc-accordion-accent-dot"></span>Dark web<span class="oc-accordion-accent-meta">not checked</span></summary>
        <div class="oc-accordion-content">Needs a paid plan.</div>
      </details>
    </div>
    """
}
```

## Reference

Uses the accordion markup unchanged. Also works with the older `.is-open` / `aria-expanded` script hooks.

| Class / attribute | Description |
| --- | --- |
| `.oc-accordion--accent` | Separate item cards with a 3px colored start edge |
| `.oc-accent--blue / cyan / green / orange / red / violet / yellow` | Color preset on the accordion or one item |
| `.oc-accordion-item--success / --warning / --danger / --info / --muted` | Semantic color for one item |
| `[data-status="ok\|warn\|error\|skip\|pending"]` | Status of a check on an item: green, orange, red, muted (title muted too) or primary |
| `.oc-accordion-accent-dot` | Dot in the item color at the start of the trigger; hollow while pending |
| `.oc-accordion--success / --warning / --danger` | Semantic color for all items |
| `--oc-accordion-accent` | Custom property: any Omnia color token |
| `.oc-accordion-accent-meta` | Small accent-colored label at the end of the trigger |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { AccordionAccent } from "@birdycom/omniaui-react";
<AccordionAccent />
<!-- Vue -->
import { OcAccordionAccent } from "@birdycom/omniaui-vue";
<OcAccordionAccent />
<!-- Laravel Blade -->
<x-oc::accordion-accent />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/accordion-accent.json` (also in the npm package).

### React

#### `<AccordionAccent>`

`.oc-accordion--accent`: accordion with separate cards and a colored start edge.

| Prop | Type | Description |
| --- | --- | --- |
| `accent` | `AccordionAccentPreset` | Color preset for all items (an `.oc-accent--*` class). |
| `tone` | `AccordionAccentTone` | Semantic color for all items. |
| `flush` | `boolean` | Only the accent edge, no card frame. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcAccordionAccent>`

Accent accordion: separate item cards with a colored start edge. Put OcAccordionItem children inside; they share one group name (like OcAccordion). Color one item with class "oc-accent--violet" or "oc-accordion-item--warning". Classes: .oc-accordion--accent, .oc-accent--*, .oc-accordion--success/--warning/--danger, .oc-accordion--flush, .oc-accordion-accent-meta

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — |  |
| `accent` | `'blue' \| 'cyan' \| 'green' \| 'orange' \| 'red' \| 'violet' \| 'yellow'` | — | Color preset for all items. |
| `tone` | `'success' \| 'warning' \| 'danger'` | — | Semantic color for all items. |
| `flush` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::accordion-accent>`

| Prop | Default |
| --- | --- |
| `accent` | `null` |
| `tone` | `null` |
| `flush` | `false` |

## Browser support

Same as the accordion; the tints use relative color syntax.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `details name` | ✓ 120 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 106 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 25.0 | ✓ 80 |
| [`::details-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::details-content) | ✓ 131 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 116 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 29.0 | ✓ 87 |
| [`oklch()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 22.0 | ✓ 75 |
| [`border-inline-start`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-start) | ✓ 69 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 56 | ✓ 69 | ✓ 41 | ✓ 12.2 | ✓ 10.0 | ✓ 48 |

Notes:

- ::details-content, Safari: Does not support chaining pseudo-elements after ::details-content. See bug 283446.
- ::details-content, Safari iOS: Does not support chaining pseudo-elements after ::details-content. See bug 283446.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-accordion-accent.css`. Wrappers: React `AccordionAccent` (+ `AccordionItem`), Vue `OcAccordionAccent` (+ `OcAccordionItem`), Blade `<x-oc::accordion-accent>` (+ `<x-oc::accordion.item>`).

- [Accordion](./accordion.md)
- [Severity card](./severity-card.md)
- [MDN: details](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-accordion-accent.css` | Styles |
| `packages/ui/snippets/accordion-accent.html` | Copy-paste markup |
| `packages/react/src/components/AccordionAccent.tsx` / `packages/vue/src/components/OcAccordionAccent.vue` | Wrappers |
| `resources/views/components/accordion-accent.blade.php` | Laravel: `<x-oc::accordion-accent>` |
