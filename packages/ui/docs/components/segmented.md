# Segmented control

Source: https://omniaui.eu/ui/components/segmented (version 0.19.11)

Radio inputs inside labels; `:has(input:checked)` highlights the active segment. Arrow keys, form submission and `name` grouping work natively. [All components](../components.md).

## Example

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/segmented.html`.

#### Segmented control

HTML:

```html
<div class="oc-segmented" role="radiogroup" aria-label="Period">
  <label class="oc-segmented-item"><input type="radio" name="oc-period" value="month" checked> Month</label>
  <label class="oc-segmented-item"><input type="radio" name="oc-period" value="quarter"> Quarter</label>
  <label class="oc-segmented-item"><input type="radio" name="oc-period" value="year"> Year</label>
</div>
```

React:

```tsx
<Segmented
  aria-label="Period"
  options={[{ value: "month", label: "Month" }, { value: "quarter", label: "Quarter" }, { value: "year", label: "Year" }]}
  value={period}
  onChange={setPeriod}
/>
```

Vue:

```vue
<OcSegmented v-model="period" label="Period" :options="[{ value: 'month', label: 'Month' }, { value: 'quarter', label: 'Quarter' }, { value: 'year', label: 'Year' }]" />
```

Blade:

```blade
<x-oc::segmented name="period" label="Period" value="month" :options="['month' => 'Month', 'quarter' => 'Quarter', 'year' => 'Year']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Revenue extends Component
{
    public string $period = 'month';

    public function render()
    {
        return view('livewire.revenue');
    }
}

{{-- resources/views/livewire/revenue.blade.php --}}
<div>
    <x-oc::wire.segmented model="period" live label="Period" :options="['month' => 'Month', 'quarter' => 'Quarter', 'year' => 'Year']" />
    <p>Revenue per {{ $period }}.</p>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-segmented" role="radiogroup" aria-label="Period">
      <label class="oc-segmented-item"><input type="radio" name="oc-period" value="month" checked> Month</label>
      <label class="oc-segmented-item"><input type="radio" name="oc-period" value="quarter"> Quarter</label>
      <label class="oc-segmented-item"><input type="radio" name="oc-period" value="year"> Year</label>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: one .oc-segmented-item per option (radio input + label text).

| Class / attribute | Description |
| --- | --- |
| `.oc-segmented` | Group wrapper (`role="radiogroup"`). Modifiers: `--block` (full width), `--sm`. |
| `.oc-segmented-item` | Label that wraps one radio input and its text |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Segmented } from "@birdycom/omniaui-react";
<Segmented />
<!-- Vue -->
import { OcSegmented } from "@birdycom/omniaui-vue";
<OcSegmented />
<!-- Laravel Blade -->
<x-oc::segmented />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/segmented.json` (also in the npm package).

### React

#### `<Segmented>`

`.oc-segmented` radio group as a pill switcher.

| Prop | Type | Description |
| --- | --- | --- |
| `options` _required_ | `SegmentedOption[]` |  |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `name` | `string` | Radio group name (generated when omitted). |
| `block` | `boolean` | Full width. |
| `size` | `"sm" \| "md"` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcSegmented>`

Radio group as a pill switcher. v-model = selected value. Classes: .oc-segmented(--block/--sm), -item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` _required_ | `SegmentedOption[]` | — |  |
| `label` | `string` | — | aria-label of the group |
| `block` | `boolean` | — |  |
| `size` | `'sm' \| 'md'` | — |  |
| `name` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | — |

### Blade

#### `<x-oc::segmented>`

| Prop | Default |
| --- | --- |
| `name` | — |
| `options` | `[]` |
| `value` | `null` |
| `label` | `null` |
| `size` | `null` |
| `block` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| [`inset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/segmented.html` | Copy-paste markup |
| `packages/react/src/components/Segmented.tsx` / `packages/vue/src/components/OcSegmented.vue` | Wrappers |
| `resources/views/components/segmented.blade.php` | Laravel: `<x-oc::segmented>` |
