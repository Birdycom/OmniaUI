# Radio group

Source: https://omniaui.eu/ui/components/radio (version 0.19.11)

Native radio inputs with the theme accent. `.oc-radio` styles the input; `.oc-radio-group` and `.oc-radio-item` lay out the choices, optionally as selectable cards using `:has(:checked)`. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/radio.html`.

### As a React component

Click a plan or use the arrow keys. Team is disabled.

#### Radio group

HTML:

```html
<fieldset class="oc-radio-group">
  <legend class="oc-label">Plan</legend>
  <label class="oc-radio-item"><input class="oc-radio" type="radio" name="oc-plan" value="free" checked> Free</label>
  <label class="oc-radio-item"><input class="oc-radio" type="radio" name="oc-plan" value="pro"> Pro</label>
  <label class="oc-radio-item"><input class="oc-radio" type="radio" name="oc-plan" value="team" disabled> Team (soon)</label>
</fieldset>
```

React:

```tsx
const [plan, setPlan] = useState<string | number>("free");

<RadioGroup value={plan} onValueChange={setPlan} legend="Plan" name="plan"
  options={[{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }, { value: "team", label: "Team (soon)", disabled: true }]} />
```

Vue:

```vue
<OcRadioGroup v-model="plan" legend="Plan" name="plan"
  :options="[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }, { value: 'team', label: 'Team (soon)', disabled: true }]" />
```

Blade:

```blade
<x-oc::radio name="plan" legend="Plan" value="free" :options="['free' => 'Free', 'pro' => 'Pro', 'team' => ['label' => 'Team (soon)', 'disabled' => true]]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ChoosePlan extends Component
{
    public string $plan = 'free';

    public function render()
    {
        return view('livewire.choose-plan');
    }
}

{{-- resources/views/livewire/choose-plan.blade.php --}}
{{-- x-oc::radio draws the fieldset and legend; the Livewire-bound radios go in its slot --}}
<div>
    <x-oc::radio name="plan" legend="Plan">
        <x-oc::wire.checkbox radio model="plan" value="free" label="Free" class="oc-radio-item" />
        <x-oc::wire.checkbox radio model="plan" value="pro" label="Pro" class="oc-radio-item" />
        <x-oc::wire.checkbox radio model="plan" value="team" label="Team (soon)" class="oc-radio-item" disabled />
    </x-oc::radio>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <fieldset class="oc-radio-group">
      <legend class="oc-label">Plan</legend>
      <label class="oc-radio-item"><input class="oc-radio" type="radio" name="oc-plan" value="free" checked> Free</label>
      <label class="oc-radio-item"><input class="oc-radio" type="radio" name="oc-plan" value="pro"> Pro</label>
      <label class="oc-radio-item"><input class="oc-radio" type="radio" name="oc-plan" value="team" disabled> Team (soon)</label>
    </fieldset>
    """
}
```

### Descriptions and card style

Put a `<small>` in the label for a description; `--card` turns each option into a selectable card.

#### Descriptions and card style

HTML:

```html
<div class="oc-radio-group">
  <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-bill" value="month" checked><span>Monthly<small>Billed every month, cancel anytime.</small></span></label>
  <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-bill" value="year"><span>Yearly<small>Two months free.</small></span></label>
</div>
```

React:

```tsx
const [billing, setBilling] = useState<string | number>("month");

<RadioGroup value={billing} onValueChange={setBilling} name="billing" card>
  <Radio value="month" description="Billed every month, cancel anytime.">Monthly</Radio>
  <Radio value="year" description="Two months free.">Yearly</Radio>
</RadioGroup>
```

Vue:

```vue
<OcRadioGroup v-model="billing" card
  :options="[{ value: 'month', label: 'Monthly', description: 'Billed every month, cancel anytime.' }, { value: 'year', label: 'Yearly', description: 'Two months free.' }]" />
```

Blade:

```blade
<x-oc::radio name="billing" card value="month" :options="[
    'month' => ['label' => 'Monthly', 'description' => 'Billed every month, cancel anytime.'],
    'year' => ['label' => 'Yearly', 'description' => 'Two months free.'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Billing extends Component
{
    public string $billing = 'month';

    public function render()
    {
        return view('livewire.billing');
    }
}

{{-- resources/views/livewire/billing.blade.php --}}
{{-- x-oc::radio draws the group; the Livewire-bound radios go in its slot --}}
<div>
    <x-oc::radio name="billing">
        <x-oc::wire.checkbox radio model="billing" value="month" class="oc-radio-item oc-radio-item--card"><span>Monthly<small>Billed every month, cancel anytime.</small></span></x-oc::wire.checkbox>
        <x-oc::wire.checkbox radio model="billing" value="year" class="oc-radio-item oc-radio-item--card"><span>Yearly<small>Two months free.</small></span></x-oc::wire.checkbox>
    </x-oc::radio>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-radio-group">
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-bill" value="month" checked><span>Monthly<small>Billed every month, cancel anytime.</small></span></label>
      <label class="oc-radio-item oc-radio-item--card"><input class="oc-radio" type="radio" name="oc-bill" value="year"><span>Yearly<small>Two months free.</small></span></label>
    </div>
    """
}
```

### With an error

Nothing chosen yet where a choice is required: `error` puts the message under the options (`.oc-field-error`) and links every radio to it with `aria-invalid` and `aria-describedby`, so a screen reader reads the message with each option. Blade also takes `:error="true"` (only the invalid state) and marks the radios when the validator has an error for the name.

#### Radio group - error

HTML:

```html
<fieldset class="oc-radio-group">
  <legend class="oc-label">Delivery</legend>
  <label class="oc-radio-item"><input class="oc-radio" type="radio" name="delivery" value="pickup" aria-invalid="true" aria-describedby="delivery-error"> Pick up at the shop</label>
  <label class="oc-radio-item"><input class="oc-radio" type="radio" name="delivery" value="courier" aria-invalid="true" aria-describedby="delivery-error"> Courier</label>
  <label class="oc-radio-item"><input class="oc-radio" type="radio" name="delivery" value="post" aria-invalid="true" aria-describedby="delivery-error"> Post</label>
  <p class="oc-field-error" id="delivery-error" role="alert">Choose how you want to receive the order.</p>
</fieldset>
```

React:

```tsx
import { useState } from "react";
import { RadioGroup } from "@birdycom/omniaui-react";

export function Example() {
  const [delivery, setDelivery] = useState<string | number | undefined>(undefined);
  return (
    <RadioGroup
      name="delivery"
      legend="Delivery"
      value={delivery}
      onValueChange={setDelivery}
      error={delivery === undefined ? "Choose how you want to receive the order." : undefined}
      options={[
        { value: "pickup", label: "Pick up at the shop" },
        { value: "courier", label: "Courier" },
        { value: "post", label: "Post" },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcRadioGroup } from "@birdycom/omniaui-vue";

const delivery = ref<string | number>();
</script>

<template>
  <OcRadioGroup
    v-model="delivery"
    name="delivery"
    legend="Delivery"
    :error="delivery === undefined ? 'Choose how you want to receive the order.' : undefined"
    :options="[{ value: 'pickup', label: 'Pick up at the shop' }, { value: 'courier', label: 'Courier' }, { value: 'post', label: 'Post' }]"
  />
</template>
```

Blade:

```blade
<x-oc::radio name="delivery" legend="Delivery" error="Choose how you want to receive the order."
    :options="['pickup' => 'Pick up at the shop', 'courier' => 'Courier', 'post' => 'Post']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ChooseDelivery extends Component
{
    public ?string $delivery = null;

    public function save(): void
    {
        $this->validate(['delivery' => 'required'], ['delivery.required' => 'Choose how you want to receive the order.']);
    }

    public function render()
    {
        return view('livewire.choose-delivery');
    }
}

{{-- resources/views/livewire/choose-delivery.blade.php --}}
<div>
    <x-oc::radio name="delivery" legend="Delivery" :error="$errors->first('delivery') ?: null">
        <x-oc::wire.checkbox radio model="delivery" value="pickup" label="Pick up at the shop" class="oc-radio-item" />
        <x-oc::wire.checkbox radio model="delivery" value="courier" label="Courier" class="oc-radio-item" />
        <x-oc::wire.checkbox radio model="delivery" value="post" label="Post" class="oc-radio-item" />
    </x-oc::radio>
    <x-oc::button wire:click="save">Continue</x-oc::button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <fieldset class="oc-radio-group">
      <legend class="oc-label">Delivery</legend>
      <label class="oc-radio-item"><input class="oc-radio" type="radio" name="delivery" value="pickup" aria-invalid="true" aria-describedby="delivery-error"> Pick up at the shop</label>
      <label class="oc-radio-item"><input class="oc-radio" type="radio" name="delivery" value="courier" aria-invalid="true" aria-describedby="delivery-error"> Courier</label>
      <label class="oc-radio-item"><input class="oc-radio" type="radio" name="delivery" value="post" aria-invalid="true" aria-describedby="delivery-error"> Post</label>
      <p class="oc-field-error" id="delivery-error" role="alert">Choose how you want to receive the order.</p>
    </fieldset>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css` (extensions) and `components.css` (base). Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-radio` | The input; 16px, accent-color: --oc-primary |
| `.oc-radio-group` | Vertical stack of items (fieldset reset) |
| `.oc-radio-group--row` | Items in a wrapping row |
| `.oc-radio-item` | Label that aligns input and text |
| `.oc-radio-item--card` | Bordered option, highlighted when checked |
| `.oc-field-error` in the group | The message under the options; every radio gets `aria-invalid="true"` and `aria-describedby` with its id. Prop `error` (React, Vue, Blade). |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `accent-color` | Native radio drawn in the theme color |

### Anatomy

- **Group**a`<fieldset>`with a`<legend>`(or`role="radiogroup"`+ label).
- **Item**`label.oc-radio-item`wrapping an`input.oc-radio`sharing one`name`.
- **Card**`--card`outlines the label and highlights the checked option through`:has(:checked)`.

### Accessibility and keyboard

### Accessibility

- Native radios give you grouping, roving focus and form submission for free.
- Use a`fieldset`/`legend`so the question is read before the options.

### Keyboard

- Tabenters the group on the checked radio.
- ↑↓←→move and select;Spaceselects the focused radio.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Radio } from "@birdycom/omniaui-react";
<Radio />
<!-- Vue -->
import { OcRadio } from "@birdycom/omniaui-vue";
<OcRadio />
<!-- Laravel Blade -->
<x-oc::radio />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/radio.json` (also in the npm package).

### React

#### `<Radio>`

One radio in a label (`.oc-radio-item` > `input.oc-radio`). Inside a RadioGroup it reads and writes the group's value; standalone it is a plain native radio (give it a `name`, `checked` or `defaultChecked`).

| Prop | Type | Description |
| --- | --- | --- |
| `value` _required_ | `string \| number` |  |
| `description` | `ReactNode` | Muted second line; makes the item a bordered card. |
| `card` | `boolean` | Bordered card form (`oc-radio-item--card`). |
| `labelClassName` | `string` | Class of the label around the radio (`className` goes there too); `style` also goes to the label. |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value">`.

### Vue

#### `<OcRadio>`

One radio. Inside OcRadioGroup it reads and writes the group's v-model; standalone it has its own v-model and needs a `name` attribute. `description` (or `card`, or the group's `card`) renders the bordered card form. Classes: .oc-radio, .oc-radio-item(--card)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` _required_ | `string \| number` | — |  |
| `description` | `string` | — |  |
| `card` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string \| number` | — |

| Slot |
| --- |
| `default` |

#### `<OcRadioGroup>`

Radio group (fieldset). v-model = value of the checked radio. Pass `options` or put OcRadio items in the default slot. `legend` renders a legend; `row` lays the items out horizontally; `card` makes the option items bordered cards. `error`: message below the items (.oc-field-error); every radio gets aria-invalid and aria-describedby. Classes: .oc-radio-group(--row)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `legend` | `string` | — |  |
| `options` | `RadioOption[]` | — |  |
| `name` | `string` | — |  |
| `row` | `boolean` | — |  |
| `card` | `boolean` | — |  |
| `error` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string \| number` | — |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::radio>`

| Prop | Default |
| --- | --- |
| `name` | — |
| `options` | `[]` |
| `value` | `null` |
| `legend` | `null` |
| `row` | `false` |
| `card` | `false` |
| `error` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`accent-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color) | ✓ 93 | ✓ 93 | ✓ 92 | ✓ 26.2 | ◐ 79 | ◐ 93 | ✓ 92 | ✓ 26.2 | ◐ 17.0 | ◐ 66 |

Notes:

- accent-color, Opera: Opera draws its own form controls and ignores accent-color (tested in Opera 140)
- accent-color, Chrome Android: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- accent-color, Samsung Internet: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- accent-color, Opera Android: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.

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
| `packages/ui/snippets/radio.html` | Copy-paste markup |
| `packages/react/src/components/Radio.tsx` / `packages/vue/src/components/OcRadio.vue` | Wrappers |
| `resources/views/components/radio.blade.php` | Laravel: `<x-oc::radio>` |
