# Color select

Source: https://omniaui.eu/ui/components/color-select (version 0.19.10)

Pick one color from a fixed set, e.g. a label or category color. Each swatch is a radio input inside a label, so keyboard navigation, forms and `name` grouping work natively. The color comes from one CSS variable per option: `--oc-swatch`, set to an Omnia token. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/color-select.html`. The last swatch is disabled (a color already in use): it gets a diagonal line, cannot be picked and shows its reason on hover.

Click a swatch or use the arrow keys: the chosen one gets a ring. Hover Purple to see why it is disabled.

#### Swatches

HTML:

```html
<fieldset class="oc-color-select" role="radiogroup" aria-label="Label color">
  <label class="oc-color-select-option" style="--oc-swatch: var(--color-vividblue-95)"><input type="radio" name="color" value="blue" checked><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Blue</span></label>
  <label class="oc-color-select-option" style="--oc-swatch: var(--color-teal-80)"><input type="radio" name="color" value="teal"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Teal</span></label>
  <label class="oc-color-select-option" style="--oc-swatch: var(--color-green-60)"><input type="radio" name="color" value="green"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Green</span></label>
  <label class="oc-color-select-option" style="--oc-swatch: var(--color-orange-95)"><input type="radio" name="color" value="orange"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Orange</span></label>
  <label class="oc-color-select-option" style="--oc-swatch: var(--color-red-70)"><input type="radio" name="color" value="red"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Red</span></label>
  <label class="oc-color-select-option oc-tooltip" style="--oc-swatch: var(--color-purple-40)" data-tooltip="Purple, in use"><input type="radio" name="color" value="purple" disabled><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Purple (in use)</span></label>
</fieldset>
```

React:

```tsx
import { useState } from "react";
import { ColorSelect, type ColorSelectOption } from "@birdycom/omniaui-react";

const colors: ColorSelectOption[] = [
  { value: "blue", label: "Blue", color: "var(--color-vividblue-95)" },
  { value: "teal", label: "Teal", color: "var(--color-teal-80)" },
  { value: "green", label: "Green", color: "var(--color-green-60)" },
  { value: "orange", label: "Orange", color: "var(--color-orange-95)" },
  { value: "red", label: "Red", color: "var(--color-red-70)" },
  { value: "purple", label: "Purple (in use)", color: "var(--color-purple-40)", disabled: true },
];

export function Example() {
  const [color, setColor] = useState("blue");
  return <ColorSelect name="color" aria-label="Label color" options={colors} value={color} onChange={setColor} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcColorSelect } from "@birdycom/omniaui-vue";

const colors = [
  { value: "blue", label: "Blue", color: "var(--color-vividblue-95)" },
  { value: "teal", label: "Teal", color: "var(--color-teal-80)" },
  { value: "green", label: "Green", color: "var(--color-green-60)" },
  { value: "orange", label: "Orange", color: "var(--color-orange-95)" },
  { value: "red", label: "Red", color: "var(--color-red-70)" },
  { value: "purple", label: "Purple (in use)", color: "var(--color-purple-40)", disabled: true },
];
const color = ref("blue");
</script>

<template>
  <OcColorSelect v-model="color" name="color" label="Label color" :options="colors" />
</template>
```

Blade:

```blade
{{-- Purple is taken: 'disabled' => true shows it, but it cannot be chosen --}}
<x-oc::color-select name="color" label="Label color" :value="old('color', 'blue')" :options="[
    'blue' => ['Blue', 'var(--color-vividblue-95)'],
    'teal' => ['Teal', 'var(--color-teal-80)'],
    'green' => ['Green', 'var(--color-green-60)'],
    'orange' => ['Orange', 'var(--color-orange-95)'],
    'red' => ['Red', 'var(--color-red-70)'],
    'purple' => ['label' => 'Purple (in use)', 'color' => 'var(--color-purple-40)', 'disabled' => true, 'title' => 'Purple, in use'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LabelColor extends Component
{
    public string $color = 'blue';

    public function render()
    {
        return view('livewire.label-color');
    }
}

{{-- resources/views/livewire/label-color.blade.php --}}
<div>
    {{-- attributes go to the fieldset: the change of a radio bubbles up and sets $color --}}
    <x-oc::color-select name="color" label="Label color" :value="$color" wire:change="$set('color', $event.target.value)" :options="[
        'blue' => ['Blue', 'var(--color-vividblue-95)'],
        'teal' => ['Teal', 'var(--color-teal-80)'],
        'green' => ['Green', 'var(--color-green-60)'],
        'orange' => ['Orange', 'var(--color-orange-95)'],
        'red' => ['Red', 'var(--color-red-70)'],
        'purple' => ['label' => 'Purple (in use)', 'color' => 'var(--color-purple-40)', 'disabled' => true, 'title' => 'Purple, in use'],
    ]" />
    <p class="text-muted">Chosen: {{ $color }}</p>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <fieldset class="oc-color-select" role="radiogroup" aria-label="Label color">
      <label class="oc-color-select-option" style="--oc-swatch: var(--color-vividblue-95)"><input type="radio" name="color" value="blue" checked><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Blue</span></label>
      <label class="oc-color-select-option" style="--oc-swatch: var(--color-teal-80)"><input type="radio" name="color" value="teal"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Teal</span></label>
      <label class="oc-color-select-option" style="--oc-swatch: var(--color-green-60)"><input type="radio" name="color" value="green"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Green</span></label>
      <label class="oc-color-select-option" style="--oc-swatch: var(--color-orange-95)"><input type="radio" name="color" value="orange"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Orange</span></label>
      <label class="oc-color-select-option" style="--oc-swatch: var(--color-red-70)"><input type="radio" name="color" value="red"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Red</span></label>
      <label class="oc-color-select-option oc-tooltip" style="--oc-swatch: var(--color-purple-40)" data-tooltip="Purple, in use"><input type="radio" name="color" value="purple" disabled><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Purple (in use)</span></label>
    </fieldset>
    """
}
```

### List with names, in a popover

`--list` shows a row per color with its name. Put it in a native `popover` to get a dropdown "select" without JavaScript.

#### Color select - list in a popover

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-color-select-pop">Choose color</button>
<div class="oc-popover" id="oc-color-select-pop" popover="">
  <fieldset class="oc-color-select oc-color-select--list" role="radiogroup" aria-label="Category color">
    <label class="oc-color-select-option" style="--oc-swatch: var(--color-vividblue-95)"><input type="radio" name="cat-color" value="blue"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Blue</span></label>
    <label class="oc-color-select-option" style="--oc-swatch: var(--color-green-60)"><input type="radio" name="cat-color" value="green" checked><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Green</span></label>
    <label class="oc-color-select-option" style="--oc-swatch: var(--color-orange-95)"><input type="radio" name="cat-color" value="orange"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Orange</span></label>
    <label class="oc-color-select-option" style="--oc-swatch: var(--color-red-70)"><input type="radio" name="cat-color" value="red"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Red</span></label>
  </fieldset>
</div>
```

React:

```tsx
import { useState } from "react";
import { ColorSelect, Popover } from "@birdycom/omniaui-react";

const colors = [
  { value: "blue", label: "Blue", color: "var(--color-vividblue-95)" },
  { value: "green", label: "Green", color: "var(--color-green-60)" },
  { value: "orange", label: "Orange", color: "var(--color-orange-95)" },
  { value: "red", label: "Red", color: "var(--color-red-70)" },
];

export function Example() {
  const [color, setColor] = useState("green");
  return (
    <Popover id="oc-color-select-pop" trigger="Choose color">
      <ColorSelect list name="cat-color" aria-label="Category color" options={colors} value={color} onChange={setColor} />
    </Popover>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcColorSelect, OcPopover } from "@birdycom/omniaui-vue";

const colors = [
  { value: "blue", label: "Blue", color: "var(--color-vividblue-95)" },
  { value: "green", label: "Green", color: "var(--color-green-60)" },
  { value: "orange", label: "Orange", color: "var(--color-orange-95)" },
  { value: "red", label: "Red", color: "var(--color-red-70)" },
];
const color = ref("green");
</script>

<template>
  <OcPopover label="Choose color">
    <OcColorSelect v-model="color" list name="cat-color" label="Category color" :options="colors" />
  </OcPopover>
</template>
```

Blade:

```blade
<x-oc::popover id="oc-color-select-pop" trigger="Choose color">
    <x-oc::color-select list name="cat-color" label="Category color" value="green" :options="[
        'blue' => ['Blue', 'var(--color-vividblue-95)'],
        'green' => ['Green', 'var(--color-green-60)'],
        'orange' => ['Orange', 'var(--color-orange-95)'],
        'red' => ['Red', 'var(--color-red-70)'],
    ]" />
</x-oc::popover>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ColorSelectListInAPopover extends Component
{
    public function render()
    {
        return view('livewire.color-select-list-in-a-popover');
    }
}

{{-- resources/views/livewire/color-select-list-in-a-popover.blade.php --}}
<div>
    <x-oc::popover id="oc-color-select-pop" trigger="Choose color">
        <x-oc::color-select list name="cat-color" label="Category color" value="green" :options="[
            'blue' => ['Blue', 'var(--color-vividblue-95)'],
            'green' => ['Green', 'var(--color-green-60)'],
            'orange' => ['Orange', 'var(--color-orange-95)'],
            'red' => ['Red', 'var(--color-red-70)'],
        ]" />
    </x-oc::popover>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-color-select-pop">Choose color</button>
    <div class="oc-popover" id="oc-color-select-pop" popover="">
      <fieldset class="oc-color-select oc-color-select--list" role="radiogroup" aria-label="Category color">
        <label class="oc-color-select-option" style="--oc-swatch: var(--color-vividblue-95)"><input type="radio" name="cat-color" value="blue"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Blue</span></label>
        <label class="oc-color-select-option" style="--oc-swatch: var(--color-green-60)"><input type="radio" name="cat-color" value="green" checked><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Green</span></label>
        <label class="oc-color-select-option" style="--oc-swatch: var(--color-orange-95)"><input type="radio" name="cat-color" value="orange"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Orange</span></label>
        <label class="oc-color-select-option" style="--oc-swatch: var(--color-red-70)"><input type="radio" name="cat-color" value="red"><span class="oc-color-select-swatch"></span><span class="oc-color-select-name">Red</span></label>
      </fieldset>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-color-select.css`. Need any color (not a fixed set)? Use [Color field](./color-field.md).

| Class / attribute | Description |
| --- | --- |
| `.oc-color-select` | Group (`<fieldset>` or `role="radiogroup"`). Modifiers: `--list`, `--sm`. |
| `.oc-color-select-option` | Label around one radio; set `style="--oc-swatch: var(--color-red-70)"` |
| `.oc-color-select-swatch` | Round color dot; checked = double ring |
| `.oc-color-select-name` | Color name: visible in `--list`, screen-reader only in the grid |

## Framework wrappers

`options` is a list of `{ value, label, color }`; `color` is a CSS value such as `var(--color-red-70)`.

```html
<!-- React -->
<ColorSelect aria-label="Label color" value={color} onChange={setColor} options={colors} />
<!-- Vue -->
<OcColorSelect v-model="color" label="Label color" :options="colors" list />
<!-- Laravel Blade -->
<x-oc::color-select name="color" value="blue" :options="['blue' => ['Blue', 'var(--color-vividblue-95)']]" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/color-select.json` (also in the npm package).

### React

#### `<ColorSelect>`

`.oc-color-select`: radio swatches; the color is passed through the --oc-swatch variable.

| Prop | Type | Description |
| --- | --- | --- |
| `options` _required_ | `ColorSelectOption[]` |  |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `name` | `string` | Radio group name (generated when omitted). |
| `list` | `boolean` | Rows with visible names instead of a swatch grid. |
| `size` | `"sm" \| "md"` |  |

Also accepts the attributes of `Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcColorSelect>`

Pick one color from swatches. v-model = selected value. Classes: .oc-color-select(--list/--sm), -option, -swatch, -name

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` _required_ | `ColorSelectItem[]` | — |  |
| `label` | `string` | — | aria-label of the group |
| `list` | `boolean` | — |  |
| `size` | `'sm' \| 'md'` | — |  |
| `name` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | — |

### Blade

#### `<x-oc::color-select>`

| Prop | Default |
| --- | --- |
| `name` | — |
| `options` | `[]` |
| `value` | `null` |
| `disabled` | `[]` |
| `label` | `null` |
| `list` | `false` |
| `size` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`input type_radio`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/input/radio) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: input type="radio"](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio) and [MDN: :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/:has).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-color-select.css` | Styles |
| `packages/ui/snippets/color-select.html` | Copy-paste markup |
| `packages/react/src/components/ColorSelect.tsx` / `packages/vue/src/components/OcColorSelect.vue` | Wrappers |
| `resources/views/components/color-select.blade.php` | Laravel: `<x-oc::color-select>` |

### Related pages

[Color field](./color-field.md) · [Popover](./popover.md) · [Chip filter](./chip-filter.md)
