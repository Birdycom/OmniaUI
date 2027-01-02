# Quantity

Source: https://omniaui.eu/ui/components/quantity (version 0.19.11)

Minus, the number and plus in one frame. Without a script it is a normal number input (the browser's keyboard and arrows); with `form-extras.js` the buttons step within `min`, `max` and `step` and switch off at the limits. [All components](../components.md).

## Example

HTML and CSS, the buttons with a small script. The markup is also available as the snippet `packages/ui/snippets/quantity.html`.

### Quantity

Click minus and plus: the value stays between its `min` and `max`, and minus is disabled at the minimum.

#### Quantity - quantity

HTML:

```html
<div class="oc-quantity"><button class="oc-quantity__step" type="button" data-oc-step="-1" aria-label="Decrease quantity"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13H5v-2h14z"/></svg></button><input class="oc-quantity__input" id="oc-qty-demo-1" type="number" inputmode="numeric" name="quantity" value="1" min="1" max="10" step="1" aria-label="Quantity"><button class="oc-quantity__step" type="button" data-oc-step="1" aria-label="Increase quantity"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg></button></div>
<div class="oc-quantity oc-quantity--sm"><button class="oc-quantity__step" type="button" data-oc-step="-1" aria-label="Decrease pieces"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13H5v-2h14z"/></svg></button><input class="oc-quantity__input" id="oc-qty-demo-2" type="number" inputmode="numeric" name="quantity" value="12" min="0" max="500" step="1" aria-label="Pieces"><button class="oc-quantity__step" type="button" data-oc-step="1" aria-label="Increase pieces"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg></button></div>
```

React:

```tsx
import { useState } from "react";
import { Quantity } from "@birdycom/omniaui-react";

export function Example() {
  const [quantity, setQuantity] = useState(1);
  const [pieces, setPieces] = useState(12);
  return (
    <>
      <Quantity id="oc-qty-demo-1" name="quantity" value={quantity} onChange={setQuantity} min={1} max={10} />
      <Quantity id="oc-qty-demo-2" name="quantity" size="sm" label="Pieces" value={pieces} onChange={setPieces} min={0} max={500} />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcQuantity } from "@birdycom/omniaui-vue";

const quantity = ref(1);
const pieces = ref(12);
</script>

<template>
  <OcQuantity id="oc-qty-demo-1" v-model="quantity" name="quantity" :min="1" :max="10" />
  <OcQuantity id="oc-qty-demo-2" v-model="pieces" name="quantity" size="sm" label="Pieces" :min="0" :max="500" />
</template>
```

Blade:

```blade
<x-oc::quantity id="oc-qty-demo-1" :value="1" :min="1" :max="10" />
<x-oc::quantity id="oc-qty-demo-2" size="sm" label="Pieces" :value="12" :min="0" :max="500" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class CartLine extends Component
{
    #[Validate('required|integer|min:1|max:10')]
    public int $quantity = 1;

    #[Validate('required|integer|min:0|max:500')]
    public int $pieces = 12;

    public function render()
    {
        return view('livewire.cart-line');
    }
}

{{-- resources/views/livewire/cart-line.blade.php --}}
<div>
    {{-- other attributes (wire:model …) go to the number field --}}
    <x-oc::quantity id="oc-qty-demo-1" wire:model.live="quantity" :min="1" :max="10" />
    <x-oc::quantity id="oc-qty-demo-2" size="sm" label="Pieces" wire:model.live="pieces" :min="0" :max="500" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-quantity"><button class="oc-quantity__step" type="button" data-oc-step="-1" aria-label="Decrease quantity"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13H5v-2h14z"/></svg></button><input class="oc-quantity__input" id="oc-qty-demo-1" type="number" inputmode="numeric" name="quantity" value="1" min="1" max="10" step="1" aria-label="Quantity"><button class="oc-quantity__step" type="button" data-oc-step="1" aria-label="Increase quantity"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg></button></div>
    <div class="oc-quantity oc-quantity--sm"><button class="oc-quantity__step" type="button" data-oc-step="-1" aria-label="Decrease pieces"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13H5v-2h14z"/></svg></button><input class="oc-quantity__input" id="oc-qty-demo-2" type="number" inputmode="numeric" name="quantity" value="12" min="0" max="500" step="1" aria-label="Pieces"><button class="oc-quantity__step" type="button" data-oc-step="1" aria-label="Increase pieces"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg></button></div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-quantity` | The frame. `--sm` for a 2rem field in tables and carts. |
| `.oc-quantity__input` | A native `type="number"` with `min`, `max`, `step` and `name`; the spinners are hidden. |
| `[data-oc-step="-1"] / [data-oc-step="1"]` | The minus and plus buttons (`.oc-quantity__step`); with `form-extras.js` they change the value and fire `input` and `change`. |

Script: `npx omniaui copy-js form-extras` puts `oc-form-extras.js` in `public/js`; load it with `<script type="module" src="/js/oc-form-extras.js"></script>`. In React or Vue the component keeps the value itself.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Quantity } from "@birdycom/omniaui-react";
<Quantity />
<!-- Vue -->
import { OcQuantity } from "@birdycom/omniaui-vue";
<OcQuantity />
<!-- Laravel Blade -->
<x-oc::quantity />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/quantity.json` (also in the npm package).

### React

#### `<Quantity>`

Minus, number and plus in one frame (`.oc-quantity`).

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `number` |  |
| `defaultValue` | `number` |  |
| `onChange` | `(value: number) => void` |  |
| `min` | `number` |  |
| `max` | `number` |  |
| `step` | `number` |  |
| `size` | `"sm" \| "md"` |  |
| `label` | `string` | Accessible name of the field (also used for the buttons). Default "Quantity". |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step">`.

### Vue

#### `<OcQuantity>`

Minus, number and plus in one frame (same markup as snippets/quantity.html). v-model is the number.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `number` | `0` |  |
| `max` | `number` | — |  |
| `step` | `number` | `1` |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |
| `label` | `string` | `'Quantity'` |  |
| `name` | `string` | — |  |
| `id` | `string` | — |  |
| `disabled` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `number` | `1` |

### Blade

#### `<x-oc::quantity>`

| Prop | Default |
| --- | --- |
| `name` | `'quantity'` |
| `id` | `null` |
| `value` | `1` |
| `min` | `0` |
| `max` | `null` |
| `step` | `1` |
| `size` | `'md'` |
| `label` | `'Quantity'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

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
| `packages/ui/src/parts/forms-quantity.css` | Styles |
| `packages/ui/snippets/quantity.html` | Copy-paste markup |
| `packages/react/src/components/Quantity.tsx` / `packages/vue/src/components/OcQuantity.vue` | Wrappers |
| `resources/views/components/quantity.blade.php` | Laravel: `<x-oc::quantity>` |
