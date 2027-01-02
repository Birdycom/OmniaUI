# Color field

Source: https://omniaui.eu/ui/components/color-field (version 0.19.11)

The native `<input type="color">` plus a text field for the value. Keeping both in sync is the wrapper's job. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/color-field.html`.

Click the swatch and pick a color: the hex code next to it follows. Or type a code such as `#0f766e` and press Enter: the swatch follows. The two one-line `oninput`/`onchange` handlers keep them in sync.

#### Color field

HTML:

```html
<div class="oc-field">
  <label class="oc-field-label" for="oc-color-demo">Brand color</label>
  <div class="oc-color-field">
    <input type="color" id="oc-color-demo" value="#3366cc" aria-label="Pick a color" oninput="this.nextElementSibling.value = this.value">
    <input class="oc-input" type="text" value="#3366cc" aria-label="Color value" pattern="#[0-9a-fA-F]{6}" onchange="if (this.value && this.checkValidity()) this.previousElementSibling.value = this.value">
  </div>
</div>
```

React:

```tsx
import { ColorField, FormField } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [brand, setBrand] = useState("#3366cc");

  return (
    <FormField label="Brand color" htmlFor="oc-color-demo">
      <ColorField id="oc-color-demo" value={brand} onChange={setBrand} />
    </FormField>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcColorField, OcFormField } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const brand = ref("#3366cc");
</script>

<template>
  <OcFormField label="Brand color">
    <OcColorField v-model="brand" />
  </OcFormField>
</template>
```

Blade:

```blade
<x-oc::color-field label="Brand color" id="oc-color-demo" name="brand_color" value="#3366cc" pattern="#[0-9a-fA-F]{6}" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class ColorField extends Component
{
    #[Validate('required|regex:/^#[0-9a-fA-F]{6}$/')]
    public string $brandColor = '#3366cc';

    public function updatedBrandColor(): void
    {
        $this->validateOnly('brandColor');
    }

    public function render()
    {
        return view('livewire.color-field');
    }
}

{{-- resources/views/livewire/color-field.blade.php --}}
<div>
    <x-oc::color-field label="Brand color" id="oc-color-demo" wire:model.blur="brandColor" :value="$brandColor" pattern="#[0-9a-fA-F]{6}" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field">
      <label class="oc-field-label" for="oc-color-demo">Brand color</label>
      <div class="oc-color-field">
        <input type="color" id="oc-color-demo" value="#3366cc" aria-label="Pick a color" oninput="this.nextElementSibling.value = this.value">
        <input class="oc-input" type="text" value="#3366cc" aria-label="Color value" pattern="#[0-9a-fA-F]{6}" onchange="if (this.value && this.checkValidity()) this.previousElementSibling.value = this.value">
      </div>
    </div>
    """
}
```

### Contrast check for a customer's color

When a customer picks a brand color, show at once whether it works. `contrastAgainst` lists the page backgrounds; the field checks text on the color (light or dark text, whichever reads best, at least 4.5:1) and the color on each background (at least 3:1, so a button or a link stands out). A word says the result, the color only repeats it. The yellow is fine for text but disappears on the light page. The same math is exported: `contrastRatio(a, b)` and `pickOnColor(color)` (React, Vue); colors may be theme tokens such as `var(--oc-background)`.

#### Color field - contrast check

HTML:

```html
<div class="gap-1.5 grid inline-size-full grid-cols-fit-64">
<div class="oc-field">
  <label class="oc-field-label" for="oc-color-c1">Brand color</label>
  <div class="oc-color-field">
    <input type="color" value="#2f80ed" aria-label="Pick a color">
    <input class="oc-input" type="text" id="oc-color-c1" value="#2f80ed" aria-label="Color value">
    <ul class="oc-color-field-report" aria-live="polite">
      <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #2f80ed; --oc-color-field-fg: #0b1020">Aa</span><span>Text on this color</span><span class="oc-color-field-ratio">4.9:1 · OK</span></li>
      <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #ffffff"><i style="--oc-color-field-dot: #2f80ed"></i></span><span>On the light page</span><span class="oc-color-field-ratio">3.9:1 · OK</span></li>
      <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #0b1020"><i style="--oc-color-field-dot: #2f80ed"></i></span><span>On the dark page</span><span class="oc-color-field-ratio">4.9:1 · OK</span></li>
    </ul>
  </div>
</div>
<div class="oc-field">
  <label class="oc-field-label" for="oc-color-c2">Brand color</label>
  <div class="oc-color-field">
    <input type="color" value="#f2c94c" aria-label="Pick a color">
    <input class="oc-input" type="text" id="oc-color-c2" value="#f2c94c" aria-label="Color value">
    <ul class="oc-color-field-report" aria-live="polite">
      <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #f2c94c; --oc-color-field-fg: #0b1020">Aa</span><span>Text on this color</span><span class="oc-color-field-ratio">11.9:1 · OK</span></li>
      <li class="oc-color-field-check" data-ok="false"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #ffffff"><i style="--oc-color-field-dot: #f2c94c"></i></span><span>On the light page</span><span class="oc-color-field-ratio">1.6:1 · Too low</span></li>
      <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #0b1020"><i style="--oc-color-field-dot: #f2c94c"></i></span><span>On the dark page</span><span class="oc-color-field-ratio">11.9:1 · OK</span></li>
    </ul>
  </div>
</div>
</div>
```

React:

```tsx
<ColorField
  value={brand}
  onChange={setBrand}
  contrastAgainst={[
    { name: "the light page", color: "#ffffff" },
    { name: "the dark page", color: "#0b1020" },
  ]}
/>
// Pick the text color for a button in that color:
const ink = pickOnColor(brand); // "#ffffff" or "#0b1020"
```

Vue:

```vue
<OcColorField v-model="brand" :contrast-against="[{ name: 'the light page', color: '#ffffff' }, { name: 'the dark page', color: '#0b1020' }]" />
```

Blade:

```blade
{{-- contrast-against: the color on each background (at least 3:1), plus text on the color (at least 4.5:1).
     The server measures the first value; the script of the component measures again while the customer picks. --}}
@php($pages = [['name' => 'the light page', 'color' => '#ffffff'], ['name' => 'the dark page', 'color' => '#0b1020']])
<div class="gap-1.5 grid inline-size-full grid-cols-fit-64">
    <x-oc::color-field label="Brand color" id="oc-color-c1" name="brand" value="#2f80ed" :contrast-against="$pages" />
    <x-oc::color-field label="Brand color" id="oc-color-c2" name="brand_alt" value="#f2c94c" :contrast-against="$pages" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ColorFieldContrastCheck extends Component
{
    public string $brand = '#2f80ed';

    /** The backgrounds the brand color must stand out on (at least 3:1). */
    public array $pages = [
        ['name' => 'the light page', 'color' => '#ffffff'],
        ['name' => 'the dark page', 'color' => '#0b1020'],
    ];

    public function save(): void
    {
        $this->validate(['brand' => ['required', 'regex:/^#[0-9a-fA-F]{6}$/']]);
    }

    public function render()
    {
        return view('livewire.color-field-contrast-check');
    }
}

{{-- resources/views/livewire/color-field-contrast-check.blade.php --}}
<form wire:submit="save" class="gap-1 grid max-inline-size-xs">
    {{-- wire:model.blur: the server measures the contrast again when the field loses focus --}}
    <x-oc::color-field label="Brand color" id="brand" name="brand" :value="$brand" :contrast-against="$pages" wire:model.blur="brand" />
    <x-oc::button type="submit">Save</x-oc::button>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.5 grid inline-size-full grid-cols-fit-64">
    <div class="oc-field">
      <label class="oc-field-label" for="oc-color-c1">Brand color</label>
      <div class="oc-color-field">
        <input type="color" value="#2f80ed" aria-label="Pick a color">
        <input class="oc-input" type="text" id="oc-color-c1" value="#2f80ed" aria-label="Color value">
        <ul class="oc-color-field-report" aria-live="polite">
          <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #2f80ed; --oc-color-field-fg: #0b1020">Aa</span><span>Text on this color</span><span class="oc-color-field-ratio">4.9:1 · OK</span></li>
          <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #ffffff"><i style="--oc-color-field-dot: #2f80ed"></i></span><span>On the light page</span><span class="oc-color-field-ratio">3.9:1 · OK</span></li>
          <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #0b1020"><i style="--oc-color-field-dot: #2f80ed"></i></span><span>On the dark page</span><span class="oc-color-field-ratio">4.9:1 · OK</span></li>
        </ul>
      </div>
    </div>
    <div class="oc-field">
      <label class="oc-field-label" for="oc-color-c2">Brand color</label>
      <div class="oc-color-field">
        <input type="color" value="#f2c94c" aria-label="Pick a color">
        <input class="oc-input" type="text" id="oc-color-c2" value="#f2c94c" aria-label="Color value">
        <ul class="oc-color-field-report" aria-live="polite">
          <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #f2c94c; --oc-color-field-fg: #0b1020">Aa</span><span>Text on this color</span><span class="oc-color-field-ratio">11.9:1 · OK</span></li>
          <li class="oc-color-field-check" data-ok="false"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #ffffff"><i style="--oc-color-field-dot: #f2c94c"></i></span><span>On the light page</span><span class="oc-color-field-ratio">1.6:1 · Too low</span></li>
          <li class="oc-color-field-check" data-ok="true"><span class="oc-color-field-sample" aria-hidden="true" style="--oc-color-field-bg: #0b1020"><i style="--oc-color-field-dot: #f2c94c"></i></span><span>On the dark page</span><span class="oc-color-field-ratio">11.9:1 · OK</span></li>
        </ul>
      </div>
    </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-color-field-report` > `.oc-color-field-check[data-ok]` | Contrast report under the field: `.oc-color-field-sample` (Aa on the color, or the color on a background) and `.oc-color-field-ratio`. React / Vue `contrastAgainst`, `contrast` |
| `.oc-color-field` | Row wrapper |
| `input[type=color]` | Native picker swatch |
| `.oc-input` | Text field with the value (monospaced) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ColorField } from "@birdycom/omniaui-react";
<ColorField />
<!-- Vue -->
import { OcColorField } from "@birdycom/omniaui-vue";
<OcColorField />
<!-- Laravel Blade -->
<x-oc::color-field />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/color-field.json` (also in the npm package).

### React

#### `<ColorField>`

Native color picker + monospaced hex text input, kept in sync.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | Hex value, e.g. `#3366cc` (controlled). |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `id` | `string` | Id of the text input (so a <label for> can point at it). |
| `name` | `string` |  |
| `disabled` | `boolean` |  |
| `contrastAgainst` | `{ name: string; color: string }[]` | Check the color: text on it (4.5:1, light or dark text) and the color on these backgrounds (3:1). Any CSS color, also a theme token: [{ name: "the light page", color: "#ffffff" }, { name: "the dark page", color: "#0b1020" }]. |
| `contrast` | `boolean` | Show the report also without backgrounds (only the text line). |
| `contrastLabels` | `Partial<ColorFieldContrastLabels>` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcColorField>`

Native color picker next to a hex text input, kept in sync. v-model: color string (#rrggbb). contrast-against ([{ name, color }]): a report under the field with the contrast of text on the color (4.5:1, light or dark text) and of the color on those backgrounds (3:1); `contrast` shows the text line alone.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pickerLabel` | `string` | `'Pick a color'` |  |
| `valueLabel` | `string` | `'Color value'` |  |
| `contrastAgainst` | `{ name: string; color: string }[]` | — |  |
| `contrast` | `boolean` | — |  |
| `contrastLabels` | `{ text?: string; against?: string; ok?: string; low?: string }` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `'#000000'` |

### Blade

#### `<x-oc::color-field>`

| Prop | Default |
| --- | --- |
| `label` | `null` |
| `id` | `null` |
| `name` | `null` |
| `value` | `null` |
| `contrast` | `false` |
| `contrastAgainst` | `[]` |
| `contrastLabels` | `[]` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/color-field.html` | Copy-paste markup |
| `packages/react/src/components/ColorField.tsx` / `packages/vue/src/components/OcColorField.vue` | Wrappers |
| `resources/views/components/color-field.blade.php` | Laravel: `<x-oc::color-field>` |
