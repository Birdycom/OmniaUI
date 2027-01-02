# Filter counts

Source: https://omniaui.eu/ui/components/filter-counts (version 0.19.10)

Choose a view of a list (for example Active, Deleted or All) from tiles that also show how many items each view holds. The tiles are radio inputs inside labels; the checked tile gets its accent color. No JavaScript: submit the form or listen to `change`. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/filter-counts.html`.

#### Filter tiles

HTML:

```html
<fieldset class="oc-filter-counts" aria-label="Show transactions">
  <label class="oc-filter-counts-item oc-filter-counts-item--success">
    <input type="radio" name="view" value="active" checked>
    <span class="oc-filter-counts-value">128</span>
    <span class="oc-filter-counts-label">Active</span>
    <span class="oc-filter-counts-hint">Visible in reports</span>
  </label>
  <label class="oc-filter-counts-item oc-filter-counts-item--destructive">
    <input type="radio" name="view" value="deleted">
    <span class="oc-filter-counts-value">6</span>
    <span class="oc-filter-counts-label">Deleted</span>
    <span class="oc-filter-counts-hint">Can be restored</span>
  </label>
  <label class="oc-filter-counts-item">
    <input type="radio" name="view" value="all">
    <span class="oc-filter-counts-value">134</span>
    <span class="oc-filter-counts-label">All</span>
    <span class="oc-filter-counts-hint">Everything together</span>
  </label>
</fieldset>
```

React:

```tsx
import { useState } from "react";
import { FilterCounts } from "@birdycom/omniaui-react";
import type { FilterCountsOption } from "@birdycom/omniaui-react";

const options: FilterCountsOption[] = [
  { value: "active", label: "Active", count: 128, hint: "Visible in reports", tone: "success" },
  { value: "deleted", label: "Deleted", count: 6, hint: "Can be restored", tone: "destructive" },
  { value: "all", label: "All", count: 134, hint: "Everything together" },
];

export function Example() {
  const [view, setView] = useState("active");
  return <FilterCounts name="view" aria-label="Show transactions" options={options} value={view} onChange={setView} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFilterCounts } from '@birdycom/omniaui-vue'
import type { FilterCountsItem } from '@birdycom/omniaui-vue'

const options: FilterCountsItem[] = [
  { value: 'active', label: 'Active', count: 128, hint: 'Visible in reports', tone: 'success' },
  { value: 'deleted', label: 'Deleted', count: 6, hint: 'Can be restored', tone: 'destructive' },
  { value: 'all', label: 'All', count: 134, hint: 'Everything together' },
]
const view = ref('active')
</script>

<template>
  <OcFilterCounts v-model="view" name="view" label="Show transactions" :options="options" />
</template>
```

Blade:

```blade
<x-oc::filter-counts
    name="view"
    label="Show transactions"
    :value="request('view', 'active')"
    :options="[
        ['value' => 'active', 'label' => 'Active', 'count' => 128, 'hint' => 'Visible in reports', 'tone' => 'success'],
        ['value' => 'deleted', 'label' => 'Deleted', 'count' => 6, 'hint' => 'Can be restored', 'tone' => 'destructive'],
        ['value' => 'all', 'label' => 'All', 'count' => 134, 'hint' => 'Everything together'],
    ]"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TransactionFilter extends Component
{
    public string $view = 'active';

    public array $options = [
        ['value' => 'active', 'label' => 'Active', 'count' => 128, 'hint' => 'Visible in reports', 'tone' => 'success'],
        ['value' => 'deleted', 'label' => 'Deleted', 'count' => 6, 'hint' => 'Can be restored', 'tone' => 'destructive'],
        ['value' => 'all', 'label' => 'All', 'count' => 134, 'hint' => 'Everything together'],
    ];

    public function render()
    {
        return view('livewire.transaction-filter');
    }
}

{{-- resources/views/livewire/transaction-filter.blade.php --}}
<div>
    {{-- attributes go to the fieldset: the change of a tile bubbles up and sets $view --}}
    <x-oc::filter-counts name="view" label="Show transactions" :options="$options" :value="$view" wire:change="$set('view', $event.target.value)" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <fieldset class="oc-filter-counts" aria-label="Show transactions">
      <label class="oc-filter-counts-item oc-filter-counts-item--success">
        <input type="radio" name="view" value="active" checked>
        <span class="oc-filter-counts-value">128</span>
        <span class="oc-filter-counts-label">Active</span>
        <span class="oc-filter-counts-hint">Visible in reports</span>
      </label>
      <label class="oc-filter-counts-item oc-filter-counts-item--destructive">
        <input type="radio" name="view" value="deleted">
        <span class="oc-filter-counts-value">6</span>
        <span class="oc-filter-counts-label">Deleted</span>
        <span class="oc-filter-counts-hint">Can be restored</span>
      </label>
      <label class="oc-filter-counts-item">
        <input type="radio" name="view" value="all">
        <span class="oc-filter-counts-value">134</span>
        <span class="oc-filter-counts-label">All</span>
        <span class="oc-filter-counts-hint">Everything together</span>
      </label>
    </fieldset>
    """
}
```

### Compact

`--compact` turns the tiles into small pills ("Active 128") for a toolbar above a table. The hint is hidden.

#### Filter counts - compact

HTML:

```html
<fieldset class="oc-filter-counts oc-filter-counts--compact" aria-label="Show invoices">
  <label class="oc-filter-counts-item"><input type="radio" name="inv" value="open" checked><span class="oc-filter-counts-value">12</span><span class="oc-filter-counts-label">Open</span></label>
  <label class="oc-filter-counts-item oc-filter-counts-item--success"><input type="radio" name="inv" value="paid"><span class="oc-filter-counts-value">87</span><span class="oc-filter-counts-label">Paid</span></label>
  <label class="oc-filter-counts-item oc-filter-counts-item--destructive"><input type="radio" name="inv" value="late"><span class="oc-filter-counts-value">3</span><span class="oc-filter-counts-label">Overdue</span></label>
  <label class="oc-filter-counts-item oc-filter-counts-item--muted"><input type="radio" name="inv" value="draft" disabled><span class="oc-filter-counts-value">0</span><span class="oc-filter-counts-label">Draft</span></label>
</fieldset>
```

React:

```tsx
import { useState } from "react";
import { FilterCounts } from "@birdycom/omniaui-react";
import type { FilterCountsOption } from "@birdycom/omniaui-react";

const options: FilterCountsOption[] = [
  { value: "open", label: "Open", count: 12 },
  { value: "paid", label: "Paid", count: 87, tone: "success" },
  { value: "late", label: "Overdue", count: 3, tone: "destructive" },
  { value: "draft", label: "Draft", count: 0, tone: "muted", disabled: true },
];

export function Example() {
  const [status, setStatus] = useState("open");
  return <FilterCounts compact name="inv" aria-label="Show invoices" options={options} value={status} onChange={setStatus} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFilterCounts } from '@birdycom/omniaui-vue'
import type { FilterCountsItem } from '@birdycom/omniaui-vue'

const options: FilterCountsItem[] = [
  { value: 'open', label: 'Open', count: 12 },
  { value: 'paid', label: 'Paid', count: 87, tone: 'success' },
  { value: 'late', label: 'Overdue', count: 3, tone: 'destructive' },
  { value: 'draft', label: 'Draft', count: 0, tone: 'muted', disabled: true },
]
const status = ref('open')
</script>

<template>
  <OcFilterCounts v-model="status" compact name="inv" label="Show invoices" :options="options" />
</template>
```

Blade:

```blade
{{-- Draft has no invoices: 'disabled' => true shows the tile but it cannot be chosen --}}
<x-oc::filter-counts
    name="inv"
    label="Show invoices"
    compact
    :value="request('inv', 'open')"
    :options="[
        ['value' => 'open', 'label' => 'Open', 'count' => 12],
        ['value' => 'paid', 'label' => 'Paid', 'count' => 87, 'tone' => 'success'],
        ['value' => 'late', 'label' => 'Overdue', 'count' => 3, 'tone' => 'destructive'],
        ['value' => 'draft', 'label' => 'Draft', 'count' => 0, 'tone' => 'muted', 'disabled' => true],
    ]"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceFilter extends Component
{
    public string $status = 'open';

    public array $options = [
        ['value' => 'open', 'label' => 'Open', 'count' => 12],
        ['value' => 'paid', 'label' => 'Paid', 'count' => 87, 'tone' => 'success'],
        ['value' => 'late', 'label' => 'Overdue', 'count' => 3, 'tone' => 'destructive'],
        ['value' => 'draft', 'label' => 'Draft', 'count' => 0, 'tone' => 'muted', 'disabled' => true],
    ];

    public function render()
    {
        return view('livewire.invoice-filter');
    }
}

{{-- resources/views/livewire/invoice-filter.blade.php --}}
<div>
    {{-- attributes go to the fieldset: the change of a tile bubbles up and sets $status --}}
    <x-oc::filter-counts name="inv" label="Show invoices" compact :options="$options" :value="$status" wire:change="$set('status', $event.target.value)" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <fieldset class="oc-filter-counts oc-filter-counts--compact" aria-label="Show invoices">
      <label class="oc-filter-counts-item"><input type="radio" name="inv" value="open" checked><span class="oc-filter-counts-value">12</span><span class="oc-filter-counts-label">Open</span></label>
      <label class="oc-filter-counts-item oc-filter-counts-item--success"><input type="radio" name="inv" value="paid"><span class="oc-filter-counts-value">87</span><span class="oc-filter-counts-label">Paid</span></label>
      <label class="oc-filter-counts-item oc-filter-counts-item--destructive"><input type="radio" name="inv" value="late"><span class="oc-filter-counts-value">3</span><span class="oc-filter-counts-label">Overdue</span></label>
      <label class="oc-filter-counts-item oc-filter-counts-item--muted"><input type="radio" name="inv" value="draft" disabled><span class="oc-filter-counts-value">0</span><span class="oc-filter-counts-label">Draft</span></label>
    </fieldset>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-filter-counts.css`. The tone is one variable, `--oc-filter-accent`, set by the tone modifiers.

| Class / attribute | Description |
| --- | --- |
| `.oc-filter-counts` | Group (`<fieldset>` or `role="radiogroup"`). Modifier: `--compact`. |
| `.oc-filter-counts-item` | Tile around one radio. Tones: `--success`, `--destructive`, `--muted` (default primary). |
| `.oc-filter-counts-value` | The count |
| `.oc-filter-counts-label` | Name of the view |
| `.oc-filter-counts-hint` | Short description (hidden in `--compact`) |

## Framework wrappers

`options` is a list of `{ value, label, count, hint?, tone? }`.

```html
<!-- React -->
<FilterCounts aria-label="View" value={view} onChange={setView} options={[{ value: "active", label: "Active", count: 128, tone: "success" }]} />
<!-- Vue -->
<OcFilterCounts v-model="view" label="View" :options="views" compact />
<!-- Laravel Blade -->
<x-oc::filter-counts name="view" value="active" :options="[['value' => 'active', 'label' => 'Active', 'count' => 128]]" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/filter-counts.json` (also in the npm package).

### React

#### `<FilterCounts>`

`.oc-filter-counts`: choose a view; every tile shows its item count.

| Prop | Type | Description |
| --- | --- | --- |
| `options` _required_ | `FilterCountsOption[]` |  |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `name` | `string` |  |
| `compact` | `boolean` | Small inline pills instead of tiles. |

Also accepts the attributes of `Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcFilterCounts>`

View filter tiles with counts (Active / Deleted / All). v-model = selected value. Same markup as packages/ui/snippets/filter-counts.html. Classes: .oc-filter-counts(--compact), -item(--success/--destructive/--muted), -value, -label, -hint

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` _required_ | `FilterCountsItem[]` | — |  |
| `label` | `string` | — | aria-label of the group |
| `compact` | `boolean` | — |  |
| `name` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | — |

### Blade

#### `<x-oc::filter-counts>`

| Prop | Default |
| --- | --- |
| `name` | — |
| `options` | `[]` |
| `value` | `null` |
| `label` | `null` |
| `compact` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`input type_radio`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/input/radio) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`font-variant-numeric`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-numeric) | ✓ 52 | ✓ 79 | ✓ 34 | ✓ 9.1 | ✓ 39 | ✓ 52 | ✓ 34 | ✓ 9.3 | ✓ 6.0 | ✓ 41 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: input type="radio"](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio) and [MDN: color-mix()](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-filter-counts.css` | Styles |
| `packages/ui/snippets/filter-counts.html` | Copy-paste markup |
| `packages/react/src/components/FilterCounts.tsx` / `packages/vue/src/components/OcFilterCounts.vue` | Wrappers |
| `resources/views/components/filter-counts.blade.php` | Laravel: `<x-oc::filter-counts>` |

### Related pages

[Chip filter](./chip-filter.md) · [Segmented control](./segmented.md) · [Table](./table.md)
