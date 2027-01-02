# Fact list

Source: https://omniaui.eu/ui/components/fact-list (version 0.19.11)

Key / value facts for a product or project page: platform, stack, license, status. It is the marketing variant of the [definition list](./definition-list.md): a semantic `<dl>`, label left and value right. [All components](../components.md).

## Examples

Each row is a `div` with a `dt` and a `dd`. Snippet: `packages/ui/snippets/fact-list.html`.

#### Fact list card

HTML:

```html
<dl class="oc-fact-list">
  <div><dt>Platform</dt><dd>Web, desktop</dd></div>
  <div><dt>Built with</dt><dd>PHP 8.4, MySQL</dd></div>
  <div><dt>License</dt><dd>Subscription</dd></div>
  <div><dt>Status</dt><dd>Live since 2021</dd></div>
</dl>
```

React:

```tsx
import { FactList } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <FactList
      items={[
        { label: "Platform", value: "Web, desktop" },
        { label: "Built with", value: "PHP 8.4, MySQL" },
        { label: "License", value: "Subscription" },
        { label: "Status", value: "Live since 2021" },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFactList } from "@birdycom/omniaui-vue";

const facts = [
  { label: "Platform", value: "Web, desktop" },
  { label: "Built with", value: "PHP 8.4, MySQL" },
  { label: "License", value: "Subscription" },
  { label: "Status", value: "Live since 2021" },
];
</script>

<template>
  <OcFactList :items="facts" />
</template>
```

Blade:

```blade
<x-oc::fact-list :items="[
    'Platform' => 'Web, desktop',
    'Built with' => 'PHP 8.4, MySQL',
    'License' => 'Subscription',
    'Status' => 'Live since 2021',
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FactListCard extends Component
{
    public function render()
    {
        return view('livewire.fact-list-card');
    }
}

{{-- resources/views/livewire/fact-list-card.blade.php --}}
<div>
    <x-oc::fact-list :items="[
        'Platform' => 'Web, desktop',
        'Built with' => 'PHP 8.4, MySQL',
        'License' => 'Subscription',
        'Status' => 'Live since 2021',
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <dl class="oc-fact-list">
      <div><dt>Platform</dt><dd>Web, desktop</dd></div>
      <div><dt>Built with</dt><dd>PHP 8.4, MySQL</dd></div>
      <div><dt>License</dt><dd>Subscription</dd></div>
      <div><dt>Status</dt><dd>Live since 2021</dd></div>
    </dl>
    """
}
```

#### Plain + accent, compact + stacked

HTML:

```html
<dl class="oc-fact-list oc-fact-list--plain oc-fact-list--accent oc-accent--green">
  <div><dt>Client</dt><dd>Customer 1</dd></div>
  <div><dt>Year</dt><dd>2025</dd></div>
  <div><dt>Type</dt><dd>Website + shop</dd></div>
</dl>

<dl class="oc-fact-list oc-fact-list--compact oc-fact-list--stacked">
  <div><dt>Scope</dt><dd>Design, development, hosting and support</dd></div>
  <div><dt>Integrations</dt><dd>Payment provider, bookkeeping, newsletter</dd></div>
</dl>
```

React:

```tsx
import { FactList } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <FactList
        plain
        accent
        className="oc-accent--green"
        items={[
          { label: "Client", value: "Customer 1" },
          { label: "Year", value: "2025" },
          { label: "Type", value: "Website + shop" },
        ]}
      />
      <FactList
        compact
        stacked
        items={[
          { label: "Scope", value: "Design, development, hosting and support" },
          { label: "Integrations", value: "Payment provider, bookkeeping, newsletter" },
        ]}
      />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFactList } from "@birdycom/omniaui-vue";

const project = [
  { label: "Client", value: "Customer 1" },
  { label: "Year", value: "2025" },
  { label: "Type", value: "Website + shop" },
];
const scope = [
  { label: "Scope", value: "Design, development, hosting and support" },
  { label: "Integrations", value: "Payment provider, bookkeeping, newsletter" },
];
</script>

<template>
  <OcFactList plain accent class="oc-accent--green" :items="project" />
  <OcFactList compact stacked :items="scope" />
</template>
```

Blade:

```blade
<x-oc::fact-list plain accent class="oc-accent--green" :items="['Client' => 'Customer 1', 'Year' => '2025', 'Type' => 'Website + shop']" />

<x-oc::fact-list compact stacked :items="[
    'Scope' => 'Design, development, hosting and support',
    'Integrations' => 'Payment provider, bookkeeping, newsletter',
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FactListPlainAccentCompactStacked extends Component
{
    public function render()
    {
        return view('livewire.fact-list-plain-accent-compact-stacked');
    }
}

{{-- resources/views/livewire/fact-list-plain-accent-compact-stacked.blade.php --}}
<div>
    <x-oc::fact-list plain accent class="oc-accent--green" :items="['Client' => 'Customer 1', 'Year' => '2025', 'Type' => 'Website + shop']" />

    <x-oc::fact-list compact stacked :items="[
        'Scope' => 'Design, development, hosting and support',
        'Integrations' => 'Payment provider, bookkeeping, newsletter',
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <dl class="oc-fact-list oc-fact-list--plain oc-fact-list--accent oc-accent--green">
      <div><dt>Client</dt><dd>Customer 1</dd></div>
      <div><dt>Year</dt><dd>2025</dd></div>
      <div><dt>Type</dt><dd>Website + shop</dd></div>
    </dl>

    <dl class="oc-fact-list oc-fact-list--compact oc-fact-list--stacked">
      <div><dt>Scope</dt><dd>Design, development, hosting and support</dd></div>
      <div><dt>Integrations</dt><dd>Payment provider, bookkeeping, newsletter</dd></div>
    </dl>
    """
}
```

## Reference

Base card in `showcase.css`, modifiers in `packages/ui/src/parts/site-fact-list.css`. Need a titled panel with a footer? Use the definition list. Slots: rows (label + value).

| Class / attribute | Description |
| --- | --- |
| `.oc-fact-list` | The `dl`: card with a line between rows |
| `div > dt + dd` | One row: label (muted) and value (bold, right) |
| `--plain` | No card, only the lines |
| `--compact` | Tighter rows |
| `--stacked` | Value below the label (long values) |
| `--accent` | Values in the element accent (`.oc-accent--*`) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { FactList } from "@birdycom/omniaui-react";
<FactList />
<!-- Vue -->
import { OcFactList } from "@birdycom/omniaui-vue";
<OcFactList />
<!-- Laravel Blade -->
<x-oc::fact-list />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/fact-list.json` (also in the npm package).

### React

#### `<FactList>`

`<dl class="oc-fact-list">`: key / value product facts (variant of the definition list).

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `FactListRow[]` |  |
| `plain` | `boolean` |  |
| `compact` | `boolean` |  |
| `stacked` | `boolean` |  |
| `accent` | `boolean` | Values in the accent color. |

Also accepts the attributes of `HTMLAttributes<HTMLDListElement>`.

### Vue

#### `<OcFactList>`

Key / value product facts (variant of the definition list). Pass `items`, or your own <div><dt><dd> rows in the slot. Classes: .oc-fact-list (--plain, --compact, --stacked, --accent)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `FactListRow[]` | `() => []` |  |
| `plain` | `boolean` | — |  |
| `compact` | `boolean` | — |  |
| `stacked` | `boolean` | — |  |
| `accent` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::fact-list>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `plain` | `false` |
| `compact` | `false` |
| `stacked` | `false` |
| `accent` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- display: flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.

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
| `packages/ui/src/parts/site-fact-list.css` | Styles |
| `packages/ui/snippets/fact-list.html` | Copy-paste markup |
| `packages/react/src/components/FactList.tsx` / `packages/vue/src/components/OcFactList.vue` | Wrappers |
| `resources/views/components/fact-list.blade.php` | Laravel: `<x-oc::fact-list>` |
