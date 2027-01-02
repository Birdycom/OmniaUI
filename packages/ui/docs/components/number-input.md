# Number input

Source: https://omniaui.eu/ui/components/number-input (version 0.19.11)

A native `input type="number"` between a minus and a plus button. `min`, `max` and `step` come from the input itself; the buttons call `stepDown()` / `stepUp()`, so the limits are always respected. Without JavaScript the field still works with the arrow keys. [All components](../components.md).

## Examples

Plain HTML and CSS plus the small script below. The markup is also available as the snippet `packages/ui/snippets/number-input.html`.

Click minus and plus, or type and use the arrow keys: the value stays between 0 and 99.

#### Number input

HTML:

```html
<div class="oc-number-input">
  <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
  <input class="oc-number-input-field" type="number" name="quantity" value="2" min="0" max="99" step="1" aria-label="Quantity">
  <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
</div>
```

React:

```tsx
import { useState } from "react";
import { NumberInput } from "@birdycom/omniaui-react";

export function Example() {
  const [quantity, setQuantity] = useState<number | null>(2);
  return <NumberInput name="quantity" value={quantity} onChange={setQuantity} min={0} max={99} step={1} aria-label="Quantity" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcNumberInput } from "@birdycom/omniaui-vue";

const quantity = ref<number | null>(2);
</script>

<template>
  <OcNumberInput v-model="quantity" name="quantity" :min="0" :max="99" :step="1" aria-label="Quantity" />
</template>
```

Blade:

```blade
<x-oc::number-input name="quantity" :value="old('quantity', 2)" min="0" max="99" step="1" aria-label="Quantity" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class OrderLine extends Component
{
    #[Validate('required|integer|min:0|max:99')]
    public int $quantity = 2;

    public function render()
    {
        return view('livewire.order-line');
    }
}

{{-- resources/views/livewire/order-line.blade.php --}}
<div>
    {{-- attributes such as wire:model go to the number field --}}
    <x-oc::number-input wire:model.live="quantity" min="0" max="99" step="1" aria-label="Quantity" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-number-input">
      <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
      <input class="oc-number-input-field" type="number" name="quantity" value="2" min="0" max="99" step="1" aria-label="Quantity">
      <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
    </div>
    """
}
```

### Full width, small, error and disabled

`--block` stretches the field, `--sm` is for tables and toolbars. `--error` marks a refused value, and a disabled field dims the whole control. Click the buttons, or type a value above `max` in the first two to see `:user-invalid` turn the frame red.

#### Number input - variants

HTML:

```html
<div class="oc-number-input oc-number-input--block">
  <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
  <input class="oc-number-input-field" type="number" value="1.5" min="0" max="10" step="0.5" aria-label="Hours">
  <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
</div>
<div class="oc-number-input oc-number-input--sm">
  <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
  <input class="oc-number-input-field" type="number" value="4" min="1" max="12" aria-label="Pieces">
  <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
</div>
<div class="oc-number-input oc-number-input--error">
  <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
  <input class="oc-number-input-field" type="number" value="140" min="0" max="99" aria-label="Quantity" aria-invalid="true">
  <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
</div>
<div class="oc-number-input">
  <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease" disabled>−</button>
  <input class="oc-number-input-field" type="number" value="3" aria-label="Locked amount" disabled>
  <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase" disabled>+</button>
</div>
```

React:

```tsx
import { useState } from "react";
import { NumberInput } from "@birdycom/omniaui-react";

export function Example() {
  const [hours, setHours] = useState<number | null>(1.5);
  const [pieces, setPieces] = useState<number | null>(4);
  const [quantity, setQuantity] = useState<number | null>(140);
  return (
    <>
      <NumberInput block value={hours} onChange={setHours} min={0} max={10} step={0.5} aria-label="Hours" />
      <NumberInput size="sm" value={pieces} onChange={setPieces} min={1} max={12} aria-label="Pieces" />
      <NumberInput error value={quantity} onChange={setQuantity} min={0} max={99} aria-label="Quantity" />
      <NumberInput disabled defaultValue={3} aria-label="Locked amount" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcNumberInput } from "@birdycom/omniaui-vue";

const hours = ref<number | null>(1.5);
const pieces = ref<number | null>(4);
const quantity = ref<number | null>(140);
const locked = ref<number | null>(3);
</script>

<template>
  <OcNumberInput v-model="hours" block :min="0" :max="10" :step="0.5" aria-label="Hours" />
  <OcNumberInput v-model="pieces" size="sm" :min="1" :max="12" aria-label="Pieces" />
  <OcNumberInput v-model="quantity" error :min="0" :max="99" aria-label="Quantity" />
  <OcNumberInput v-model="locked" disabled aria-label="Locked amount" />
</template>
```

Blade:

```blade
<x-oc::number-input block :value="1.5" min="0" max="10" step="0.5" aria-label="Hours" />
<x-oc::number-input size="sm" :value="4" min="1" max="12" aria-label="Pieces" />
<x-oc::number-input error :value="140" min="0" max="99" aria-label="Quantity" />
<x-oc::number-input :value="3" aria-label="Locked amount" disabled />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class TimeEntry extends Component
{
    #[Validate('required|numeric|min:0|max:10')]
    public float $hours = 1.5;

    #[Validate('required|integer|min:1|max:12')]
    public int $pieces = 4;

    #[Validate('required|integer|min:0|max:99')]
    public int $quantity = 140;

    public int $locked = 3;

    public function render()
    {
        return view('livewire.time-entry');
    }
}

{{-- resources/views/livewire/time-entry.blade.php --}}
<div>
    <x-oc::number-input block wire:model="hours" min="0" max="10" step="0.5" aria-label="Hours" />
    <x-oc::number-input size="sm" wire:model="pieces" min="1" max="12" aria-label="Pieces" />
    <x-oc::number-input :error="$errors->has('quantity')" wire:model.blur="quantity" min="0" max="99" aria-label="Quantity" />
    <x-oc::number-input wire:model="locked" aria-label="Locked amount" disabled />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-number-input oc-number-input--block">
      <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
      <input class="oc-number-input-field" type="number" value="1.5" min="0" max="10" step="0.5" aria-label="Hours">
      <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
    </div>
    <div class="oc-number-input oc-number-input--sm">
      <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
      <input class="oc-number-input-field" type="number" value="4" min="1" max="12" aria-label="Pieces">
      <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
    </div>
    <div class="oc-number-input oc-number-input--error">
      <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease">−</button>
      <input class="oc-number-input-field" type="number" value="140" min="0" max="99" aria-label="Quantity" aria-invalid="true">
      <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase">+</button>
    </div>
    <div class="oc-number-input">
      <button class="oc-number-input-step" type="button" data-oc-step="-1" aria-label="Decrease" disabled>−</button>
      <input class="oc-number-input-field" type="number" value="3" aria-label="Locked amount" disabled>
      <button class="oc-number-input-step" type="button" data-oc-step="1" aria-label="Increase" disabled>+</button>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-number-input.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-number-input` | Frame around buttons and field. Modifiers: `--block`, `--sm`, `--error`. |
| `.oc-number-input-step` | Minus / plus button with `data-oc-step="-1"` or `"1"` |
| `.oc-number-input-field` | The `type="number"` input; native spinners are hidden |

### Optional script

One listener for all number inputs on the page. It also fires `input` and `change`, so forms and frameworks notice the new value.

```html
<script>
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.oc-number-input-step');
    if (!btn) return;
    const input = btn.parentElement.querySelector('.oc-number-input-field');
    if (!input || input.disabled) return;
    btn.dataset.ocStep === '-1' ? input.stepDown() : input.stepUp();
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
</script>
```

## Framework wrappers

The wrappers handle the buttons themselves and disable minus / plus at the limits.

```html
<!-- React -->
<NumberInput value={qty} onChange={setQty} min={0} max={99} aria-label="Quantity" />
<!-- Vue -->
<OcNumberInput v-model="qty" :min="0" :max="99" aria-label="Quantity" />
<!-- Laravel Blade -->
<x-oc::number-input name="qty" :value="2" min="0" max="99" aria-label="Quantity" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/number-input.json` (also in the npm package).

### React

#### `<NumberInput>`

`.oc-number-input`: number field with - / + buttons. Buttons disable themselves at min / max.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `number \| null` | Current number; null = empty field. |
| `defaultValue` | `number \| null` |  |
| `onChange` | `(value: number \| null) => void` |  |
| `min` | `number` |  |
| `max` | `number` |  |
| `step` | `number` |  |
| `size` | `"sm" \| "md"` |  |
| `block` | `boolean` | Full width. |
| `error` | `boolean` |  |
| `decrementLabel` | `string` |  |
| `incrementLabel` | `string` |  |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size" | "type" | "min" | "max" | "step">`.

### Vue

#### `<OcNumberInput>`

Number field with - / + buttons. v-model: number | null. Buttons disable themselves at min / max. Same markup as packages/ui/snippets/number-input.html (no page script needed here). class/style stay on the frame, other attributes (id, name, aria-label) go to the input.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `number` | — |  |
| `max` | `number` | — |  |
| `step` | `number` | `1` |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |
| `block` | `boolean` | — |  |
| `error` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `decrementLabel` | `string` | `'Decrease'` |  |
| `incrementLabel` | `string` | `'Increase'` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `number \| null` | `null` |

### Blade

#### `<x-oc::number-input>`

| Prop | Default |
| --- | --- |
| `name` | `null` |
| `value` | `null` |
| `size` | `null` |
| `block` | `false` |
| `error` | `false` |
| `decrement` | `'Decrease'` |
| `increment` | `'Increase'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`input type_number`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/input/number) | ✓ 7 | ✓ 12 | ✓ 29 | ✓ 5.1 | ✓ 15 | ✓ 18 | ✓ 29 | ✓ 5 | ✓ 1.0 | ✓ 14 |
| [`stepUp`](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/stepUp) | ✓ 5 | ✓ 12 | ◐ 16 | ✓ 5 | ✓ ≤ 12.1 | ✓ 18 | ◐ 16 | ✓ 4 | ✓ 1.0 | ✓ ≤ 12.1 |
| [`appearance`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance) | ✓ 84 (earlier ◐ -webkit- 1) | ✓ 84 (earlier ◐ -webkit- 12) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 3) | ✓ 70 (earlier ◐ -webkit- 15) | ✓ 84 (earlier ◐ -webkit- 18) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 1) | ✓ 14.0 (earlier ◐ -webkit- 1.0) | ✓ 60 (earlier ◐ -webkit- 14) |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::user-invalid`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-invalid) | ✓ 119 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 105 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 25.0 | ✓ 79 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- input type_number, Chrome: Prevents users from typing non-numeric content.
- input type_number, Firefox: Allows users to type non-numeric content, with the value reflecting an empty string.
- input type_number, Safari: Allows users to type non-numeric content, with the value reflecting an empty string.
- input type_number, Opera: Prevents users from typing non-numeric content.
- input type_number, Chrome Android: Prevents users from typing non-numeric content.
- input type_number, Firefox Android: Allows users to type non-numeric content, with the value reflecting an empty string.
- input type_number, Safari iOS: Allows users to type non-numeric content, with the value reflecting an empty string.
- input type_number, Samsung Internet: Prevents users from typing non-numeric content.
- input type_number, Opera Android: Prevents users from typing non-numeric content.
- stepUp, Firefox: partial implementation; Does not have a specific UI. There are still differences with the latest spec; see bug 835773.
- stepUp, Firefox Android: partial implementation; Does not have a specific UI. There are still differences with the latest spec; see bug 835773.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: input type="number"](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number) and [MDN: stepUp()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/stepUp).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-number-input.css` | Styles |
| `packages/ui/snippets/number-input.html` | Markup + optional script |
| `packages/react/src/components/NumberInput.tsx` / `packages/vue/src/components/OcNumberInput.vue` | Wrappers |
| `resources/views/components/number-input.blade.php` | Laravel: `<x-oc::number-input>` |

### Related pages

[Decimal input](./decimal-input.md) · [Counter](./counter.md) · [Slider](./slider.md)

/* Demo behaviour: the same delegated listener as the optional script above. */ document.addEventListener('click', (e) => { const btn = e.target.closest('.oc-number-input-step'); if (!btn) return; const input = btn.parentElement.querySelector('.oc-number-input-field'); if (!input || input.disabled) return; btn.dataset.ocStep === '-1' ? input.stepDown() : input.stepUp(); input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); });
