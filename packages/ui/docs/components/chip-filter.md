# Chip filter

Source: https://omniaui.eu/ui/components/chip-filter (version 0.19.10)

Rounded filter chips above a list or grid. Use checkboxes to pick several filters, radios to pick one. `:has(input:checked)` highlights the chip, and the inputs submit with the form. No JavaScript. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/chip-filter.html`.

Click the chips: each one is a checkbox, so several can be on at once. Documents is disabled because it has no items.

#### Several filters, with counts

HTML:

```html
<fieldset class="oc-chip-filter" aria-label="Filter by type">
  <label class="oc-chip-filter-item"><input type="checkbox" name="type" value="video" checked> Video <span class="oc-chip-filter-count">24</span></label>
  <label class="oc-chip-filter-item"><input type="checkbox" name="type" value="audio"> Audio <span class="oc-chip-filter-count">8</span></label>
  <label class="oc-chip-filter-item"><input type="checkbox" name="type" value="image" checked> Images <span class="oc-chip-filter-count">112</span></label>
  <label class="oc-chip-filter-item"><input type="checkbox" name="type" value="docs" disabled> Documents <span class="oc-chip-filter-count">0</span></label>
</fieldset>
```

React:

```tsx
import { useState } from "react";
import { ChipFilter } from "@birdycom/omniaui-react";

const options = [
  { value: "video", label: "Video", count: 24 },
  { value: "audio", label: "Audio", count: 8 },
  { value: "image", label: "Images", count: 112 },
  { value: "docs", label: "Documents", count: 0, disabled: true },
];

export function Example() {
  const [types, setTypes] = useState<string | string[]>(["video", "image"]);
  return <ChipFilter multiple name="type" aria-label="Filter by type" options={options} value={types} onChange={setTypes} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcChipFilter } from '@birdycom/omniaui-vue'

const options = [
  { value: 'video', label: 'Video', count: 24 },
  { value: 'audio', label: 'Audio', count: 8 },
  { value: 'image', label: 'Images', count: 112 },
  { value: 'docs', label: 'Documents', count: 0, disabled: true },
]
const types = ref(['video', 'image'])
</script>

<template>
  <OcChipFilter v-model="types" multiple name="type" label="Filter by type" :options="options" />
</template>
```

Blade:

```blade
{{-- Documents has no items yet: 'disabled' => true shows the chip but it cannot be chosen --}}
<x-oc::chip-filter
    name="type"
    multiple
    label="Filter by type"
    :options="[
        'video' => ['Video', 24],
        'audio' => ['Audio', 8],
        'image' => ['Images', 112],
        'docs' => ['label' => 'Documents', 'count' => 0, 'disabled' => true],
    ]"
    :value="request('type', ['video', 'image'])"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TypeFilter extends Component
{
    public array $types = ['video', 'image'];

    public array $options = [
        'video' => ['Video', 24],
        'audio' => ['Audio', 8],
        'image' => ['Images', 112],
        'docs' => ['label' => 'Documents', 'count' => 0, 'disabled' => true],
    ];

    public function toggle(string $type): void
    {
        $this->types = in_array($type, $this->types, true)
            ? array_values(array_diff($this->types, [$type]))
            : [...$this->types, $type];
    }

    public function render()
    {
        return view('livewire.type-filter');
    }
}

{{-- resources/views/livewire/type-filter.blade.php --}}
<div>
    {{-- attributes go to the group: the change of a chip bubbles up and toggles its value in $types --}}
    <x-oc::chip-filter name="type" multiple label="Filter by type" :options="$options" :value="$types" wire:change="toggle($event.target.value)" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <fieldset class="oc-chip-filter" aria-label="Filter by type">
      <label class="oc-chip-filter-item"><input type="checkbox" name="type" value="video" checked> Video <span class="oc-chip-filter-count">24</span></label>
      <label class="oc-chip-filter-item"><input type="checkbox" name="type" value="audio"> Audio <span class="oc-chip-filter-count">8</span></label>
      <label class="oc-chip-filter-item"><input type="checkbox" name="type" value="image" checked> Images <span class="oc-chip-filter-count">112</span></label>
      <label class="oc-chip-filter-item"><input type="checkbox" name="type" value="docs" disabled> Documents <span class="oc-chip-filter-count">0</span></label>
    </fieldset>
    """
}
```

### One choice, small, scrolling

Radios give a single choice (arrow keys move between chips). `--sm` makes them compact; `--scroll` keeps them on one line that scrolls sideways on small screens. Click a chip or use the arrow keys: only one stays on. The row is narrower than the chips, so scroll it sideways to reach Scheduled.

#### Chip filter - single, small, scroll

HTML:

```html
<div class="oc-chip-filter oc-chip-filter--sm oc-chip-filter--scroll max-inline-size-xs" role="radiogroup" aria-label="Scan mode">
  <label class="oc-chip-filter-item"><input type="radio" name="mode" value="quick" checked> Quick</label>
  <label class="oc-chip-filter-item"><input type="radio" name="mode" value="full"> Full scan</label>
  <label class="oc-chip-filter-item"><input type="radio" name="mode" value="deep"> Deep scan</label>
  <label class="oc-chip-filter-item"><input type="radio" name="mode" value="custom"> Custom rules</label>
  <label class="oc-chip-filter-item"><input type="radio" name="mode" value="scheduled"> Scheduled</label>
</div>
```

React:

```tsx
import { useState } from "react";
import { ChipFilter } from "@birdycom/omniaui-react";

const options = [
  { value: "quick", label: "Quick" },
  { value: "full", label: "Full scan" },
  { value: "deep", label: "Deep scan" },
  { value: "custom", label: "Custom rules" },
  { value: "scheduled", label: "Scheduled" },
];

export function Example() {
  const [mode, setMode] = useState<string | string[]>("quick");
  return (
    <ChipFilter
      size="sm"
      scroll
      name="mode"
      aria-label="Scan mode"
      options={options}
      value={mode}
      onChange={setMode}
      className="max-inline-size-xs"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcChipFilter } from '@birdycom/omniaui-vue'

const options = [
  { value: 'quick', label: 'Quick' },
  { value: 'full', label: 'Full scan' },
  { value: 'deep', label: 'Deep scan' },
  { value: 'custom', label: 'Custom rules' },
  { value: 'scheduled', label: 'Scheduled' },
]
const mode = ref('quick')
</script>

<template>
  <OcChipFilter v-model="mode" size="sm" scroll name="mode" label="Scan mode" :options="options" class="max-inline-size-xs" />
</template>
```

Blade:

```blade
<x-oc::chip-filter
    name="mode"
    label="Scan mode"
    size="sm"
    scroll
    :options="['quick' => 'Quick', 'full' => 'Full scan', 'deep' => 'Deep scan', 'custom' => 'Custom rules', 'scheduled' => 'Scheduled']"
    :value="request('mode', 'quick')"
    class="max-inline-size-xs"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ScanMode extends Component
{
    public string $mode = 'quick';

    public array $modes = ['quick' => 'Quick', 'full' => 'Full scan', 'deep' => 'Deep scan', 'custom' => 'Custom rules', 'scheduled' => 'Scheduled'];

    public function render()
    {
        return view('livewire.scan-mode');
    }
}

{{-- resources/views/livewire/scan-mode.blade.php --}}
<div>
    {{-- attributes go to the group: the change of a radio bubbles up and sets $mode --}}
    <x-oc::chip-filter name="mode" label="Scan mode" size="sm" scroll :options="$modes" :value="$mode"
        wire:change="$set('mode', $event.target.value)" class="max-inline-size-xs" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-chip-filter oc-chip-filter--sm oc-chip-filter--scroll max-inline-size-xs" role="radiogroup" aria-label="Scan mode">
      <label class="oc-chip-filter-item"><input type="radio" name="mode" value="quick" checked> Quick</label>
      <label class="oc-chip-filter-item"><input type="radio" name="mode" value="full"> Full scan</label>
      <label class="oc-chip-filter-item"><input type="radio" name="mode" value="deep"> Deep scan</label>
      <label class="oc-chip-filter-item"><input type="radio" name="mode" value="custom"> Custom rules</label>
      <label class="oc-chip-filter-item"><input type="radio" name="mode" value="scheduled"> Scheduled</label>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-chip-filter.css`. For a joined pill switcher, see [Segmented control](./segmented.md).

| Class / attribute | Description |
| --- | --- |
| `.oc-chip-filter` | Group (`<fieldset>`, `role="group"` or `"radiogroup"`). Modifiers: `--scroll`, `--sm`. |
| `.oc-chip-filter-item` | Pill label around one checkbox or radio |
| `.oc-chip-filter-count` | Optional count bubble; primary when the chip is checked |

## Framework wrappers

With `multiple` the value is an array (checkboxes); without it a single string (radios).

```html
<!-- React -->
<ChipFilter multiple aria-label="Type" value={types} onChange={setTypes} options={[{ value: "video", label: "Video", count: 24 }]} />
<!-- Vue -->
<OcChipFilter v-model="mode" label="Scan mode" :options="modes" size="sm" />
<!-- Laravel Blade -->
<x-oc::chip-filter name="type" multiple :value="['video']" :options="['video' => 'Video', 'audio' => 'Audio']" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/chip-filter.json` (also in the npm package).

### React

#### `<ChipFilter>`

`.oc-chip-filter`: rounded filter chips.

| Prop | Type | Description |
| --- | --- | --- |
| `options` _required_ | `ChipFilterOption[]` |  |
| `multiple` | `boolean` | Several chips at once (checkboxes). |
| `value` | `string \| string[]` | string for single choice, string[] with `multiple`. |
| `defaultValue` | `string \| string[]` |  |
| `onChange` | `(value: string \| string[]) => void` |  |
| `name` | `string` |  |
| `size` | `"sm" \| "md"` |  |
| `scroll` | `boolean` | One line that scrolls sideways. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcChipFilter>`

Rounded filter chips. `multiple`: checkboxes, v-model = string[]. Otherwise radios, v-model = string. Same markup as packages/ui/snippets/chip-filter.html. Classes: .oc-chip-filter(--sm/--scroll), -item, -count

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` _required_ | `ChipFilterItem[]` | — |  |
| `multiple` | `boolean` | — |  |
| `label` | `string` | — | aria-label of the group |
| `size` | `'sm' \| 'md'` | — |  |
| `scroll` | `boolean` | — |  |
| `name` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string \| string[]` | — |

### Blade

#### `<x-oc::chip-filter>`

| Prop | Default |
| --- | --- |
| `name` | — |
| `options` | `[]` |
| `value` | `null` |
| `multiple` | `false` |
| `disabled` | `[]` |
| `label` | `null` |
| `size` | `null` |
| `scroll` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::checked`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:checked) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3.1 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`fieldset`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/fieldset) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ ≤ 4 | ✓ ≤ 15 | ✓ 18 | ✓ 4 | ✓ ≤ 3.2 | ✓ 1.0 | ✓ ≤ 14 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- ::checked, Chrome: On macOS, styling <option> elements has no effect.
- ::checked, Edge: On macOS, styling <option> elements has no effect.
- ::checked, Firefox: From Firefox 56, <option> elements cannot be styled.; On macOS, styling <option> elements has no effect.
- ::checked, Safari: Styling <option> elements has no effect.
- ::checked, Opera: On macOS, styling <option> elements has no effect.
- ::checked, Firefox Android: From Firefox 56, <option> elements cannot be styled.
- ::checked, Safari iOS: Styling <option> elements has no effect.
- fieldset, Chrome: Before version 86, this element did not support flexbox and grid layouts within this element. See bug 41027853.
- fieldset, Edge: Before version 86, this element did not support flexbox and grid layouts within this element. See bug 4511145.
- fieldset, Chrome Android: Before version 86, this element did not support flexbox and grid layouts within this element. See bug 41027853.
- fieldset, Samsung Internet: Before version 14.0, this element did not support flexbox and grid layouts within this element. See bug 41027853.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/:has) and [MDN: fieldset](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-chip-filter.css` | Styles |
| `packages/ui/snippets/chip-filter.html` | Copy-paste markup |
| `packages/react/src/components/ChipFilter.tsx` / `packages/vue/src/components/OcChipFilter.vue` | Wrappers |
| `resources/views/components/chip-filter.blade.php` | Laravel: `<x-oc::chip-filter>` |

### Related pages

[Segmented control](./segmented.md) · [Filter counts](./filter-counts.md) · [Badge](./badge.md)
