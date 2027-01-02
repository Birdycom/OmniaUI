# Affix input

Source: https://omniaui.eu/ui/components/affix-input (version 0.19.11)

The price and margin fields from the article form. Add `.oc-input-group--affix` and the symbol (€, %, @) sits in its own column, with a divider, on the left. The value stays left-aligned next to it. [Barcode](./barcode-input.md) uses the same column for its icon. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/affix-input.html`.

#### Currency, percent, email

HTML:

```html
<div class="gap-0.7 grid inline-size-full grid-cols-fit-48">
  <div class="oc-field">
    <label class="oc-field-label" for="oc-price">Selling price excl. VAT</label>
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true">€</span>
      <input class="oc-input" id="oc-price" type="text" inputmode="decimal" name="price" value="5,15">
    </div>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="oc-margin">Margin %</label>
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true">%</span>
      <input class="oc-input" id="oc-margin" type="text" inputmode="decimal" name="margin" value="30">
    </div>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="oc-mail">Email</label>
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true">@</span>
      <input class="oc-input" id="oc-mail" type="email" name="email" autocomplete="email" placeholder="info@company1.example">
    </div>
  </div>
</div>
```

React:

```tsx
import { AffixInput, FormField } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [price, setPrice] = useState("5,15");
  const [margin, setMargin] = useState("30");

  return (
    <div className="gap-0.7 grid inline-size-full grid-cols-fit-48">
      <FormField label="Selling price excl. VAT">
        <AffixInput variant="currency" id="oc-price" name="price" value={price} onChange={(e) => setPrice(e.target.value)} />
      </FormField>
      <FormField label="Margin %">
        <AffixInput variant="percent" id="oc-margin" name="margin" value={margin} onChange={(e) => setMargin(e.target.value)} />
      </FormField>
      <FormField label="Email">
        <AffixInput variant="email" id="oc-mail" name="email" placeholder="info@company1.example" />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAffixInput, OcFormField } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const price = ref("5,15");
const margin = ref("30");
const email = ref("");
</script>

<template>
  <div class="gap-0.7 grid inline-size-full grid-cols-fit-48">
    <OcFormField label="Selling price excl. VAT" for="oc-price">
      <OcAffixInput v-model="price" variant="currency" id="oc-price" name="price" />
    </OcFormField>
    <OcFormField label="Margin %" for="oc-margin">
      <OcAffixInput v-model="margin" variant="percent" id="oc-margin" name="margin" />
    </OcFormField>
    <OcFormField label="Email" for="oc-mail">
      <OcAffixInput v-model="email" variant="email" id="oc-mail" name="email" placeholder="info@company1.example" />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
<div class="gap-0.7 grid inline-size-full grid-cols-fit-48">
    <x-oc::form-field label="Selling price excl. VAT" for="oc-price" name="price">
        <x-oc::affix-input variant="currency" id="oc-price" name="price" value="5,15" />
    </x-oc::form-field>
    <x-oc::form-field label="Margin %" for="oc-margin" name="margin">
        <x-oc::affix-input variant="percent" id="oc-margin" name="margin" value="30" />
    </x-oc::form-field>
    <x-oc::form-field label="Email" for="oc-mail" name="email">
        <x-oc::affix-input variant="email" id="oc-mail" name="email" placeholder="info@company1.example" />
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class AffixInputCurrencyPercentEmail extends Component
{
    #[Validate('required|regex:/^\d+(,\d{1,2})?$/')]
    public string $price = '5,15';

    #[Validate('required|numeric|between:0,100')]
    public string $margin = '30';

    #[Validate('nullable|email')]
    public string $email = '';

    public function updated(string $property): void
    {
        $this->validateOnly($property);
    }

    public function render()
    {
        return view('livewire.affix-input-currency-percent-email');
    }
}

{{-- resources/views/livewire/affix-input-currency-percent-email.blade.php --}}
<div class="gap-0.7 grid inline-size-full grid-cols-fit-48">
    <x-oc::form-field label="Selling price excl. VAT" for="oc-price" name="price">
        <x-oc::affix-input variant="currency" id="oc-price" wire:model.blur="price" />
    </x-oc::form-field>
    <x-oc::form-field label="Margin %" for="oc-margin" name="margin">
        <x-oc::affix-input variant="percent" id="oc-margin" wire:model.blur="margin" />
    </x-oc::form-field>
    <x-oc::form-field label="Email" for="oc-mail" name="email">
        <x-oc::affix-input variant="email" id="oc-mail" wire:model.blur="email" placeholder="info@company1.example" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid inline-size-full grid-cols-fit-48">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-price">Selling price excl. VAT</label>
        <div class="oc-input-group oc-input-group--affix">
          <span class="oc-input-addon" aria-hidden="true">€</span>
          <input class="oc-input" id="oc-price" type="text" inputmode="decimal" name="price" value="5,15">
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-margin">Margin %</label>
        <div class="oc-input-group oc-input-group--affix">
          <span class="oc-input-addon" aria-hidden="true">%</span>
          <input class="oc-input" id="oc-margin" type="text" inputmode="decimal" name="margin" value="30">
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-mail">Email</label>
        <div class="oc-input-group oc-input-group--affix">
          <span class="oc-input-addon" aria-hidden="true">@</span>
          <input class="oc-input" id="oc-mail" type="email" name="email" autocomplete="email" placeholder="info@company1.example">
        </div>
      </div>
    </div>
    """
}
```

### Error and disabled

Type an address without `@domain` in the email field above and leave it: `:user-invalid` turns the frame red. Or set `aria-invalid="true"` / `--error` yourself.

#### Affix input - states

HTML:

```html
<!-- Error -->
<div class="oc-input-group oc-input-group--affix oc-input-group--error">
  <span class="oc-input-addon" aria-hidden="true">@</span>
  <input class="oc-input" type="email" value="name@" aria-invalid="true" aria-label="Email (invalid)">
</div>

<!-- Disabled -->
<div class="oc-input-group oc-input-group--affix">
  <span class="oc-input-addon" aria-hidden="true">&euro;</span>
  <input class="oc-input" type="text" value="99,00" disabled aria-label="Fixed price">
</div>
```

React:

```tsx
import { AffixInput } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      {/* Error */}
      <AffixInput variant="email" defaultValue="name@" error aria-label="Email (invalid)" />

      {/* Disabled */}
      <AffixInput variant="currency" defaultValue="99,00" disabled aria-label="Fixed price" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAffixInput } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- Error -->
  <OcAffixInput model-value="name@" variant="email" error aria-label="Email (invalid)" />

  <!-- Disabled -->
  <OcAffixInput model-value="99,00" variant="currency" disabled aria-label="Fixed price" />
</template>
```

Blade:

```blade
{{-- Error --}}
<x-oc::affix-input variant="email" value="name@" error aria-label="Email (invalid)" />

{{-- Disabled --}}
<x-oc::affix-input variant="currency" value="99,00" disabled aria-label="Fixed price" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AffixInputStates extends Component
{
    public function render()
    {
        return view('livewire.affix-input-states');
    }
}

{{-- resources/views/livewire/affix-input-states.blade.php --}}
<div class="gap-0.7 grid inline-size-full grid-cols-fit-48">
    <x-oc::affix-input variant="email" value="name@" error aria-label="Email (invalid)" />
    <x-oc::affix-input variant="currency" value="99,00" disabled aria-label="Fixed price" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Error -->
    <div class="oc-input-group oc-input-group--affix oc-input-group--error">
      <span class="oc-input-addon" aria-hidden="true">@</span>
      <input class="oc-input" type="email" value="name@" aria-invalid="true" aria-label="Email (invalid)">
    </div>

    <!-- Disabled -->
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true">&euro;</span>
      <input class="oc-input" type="text" value="99,00" disabled aria-label="Fixed price">
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-affix-input.css`; the base group comes from `components.css`. Colors are theme tokens (`--oc-*`).

| Class / attribute | Description |
| --- | --- |
| `.oc-input-group--affix` | Add to `.oc-input-group`: one frame, symbol in a column with a divider |
| `.oc-input-group--end` | Optional. Right-aligns the value |
| `.oc-input-group--error` | Red frame (also via `aria-invalid` or `:user-invalid`) |
| `.oc-input-addon` | The symbol column. Before the input = left (€, %, @). After it = right |

## Framework wrappers

`variant` picks the symbol, `type` and `inputmode` for you: `currency` (€), `percent` (%) or `email` (@). Or pass your own `prefix` / `suffix`.

```html
<!-- React -->
<AffixInput variant="currency" value={price} onChange={(e) => setPrice(e.target.value)} />
<!-- Vue -->
<OcAffixInput v-model="vat" variant="percent" />
<!-- Laravel Blade -->
<x-oc::affix-input variant="email" name="email" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/affix-input.json` (also in the npm package).

### React

#### `<AffixInput>`

`.oc-input-group.oc-input-group--affix`: symbol (€, %,

| Prop | Type | Description |
| --- | --- | --- |
| `variant` | `AffixInputVariant` | Preset: symbol, input type, inputmode and alignment. |
| `prefix` | `ReactNode` | Symbol before the value (overrides the preset). |
| `suffix` | `ReactNode` | Symbol after the value (overrides the preset). |
| `alignEnd` | `boolean` | Right-aligned tabular digits. Off by default: the value sits next to the symbol column. |
| `error` | `boolean` |  |
| `groupClassName` | `string` | Class for the wrapper (`className` goes to the input). |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "prefix">`.

### Vue

#### `<OcAffixInput>`

Input with a symbol inside the frame. variant: currency (€), percent (%) or email (@); or own prefix / suffix (props or slots). Same markup as packages/ui/snippets/affix-input.html. v-model: string. class/style stay on the wrapper, other attributes go to the input.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `AffixInputKind` | — |  |
| `prefix` | `string` | — |  |
| `suffix` | `string` | — |  |
| `alignEnd` | `boolean` | `undefined` |  |
| `error` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `''` |

| Slot |
| --- |
| `prefix` |
| `suffix` |

### Blade

#### `<x-oc::affix-input>`

| Prop | Default |
| --- | --- |
| `variant` | `null` |
| `prefix` | `null` |
| `suffix` | `null` |
| `end` | `null` |
| `error` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`::focus-within`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-within) | ✓ 60 | ✓ 79 | ✓ 52 | ✓ 10.1 | ✓ 47 | ✓ 60 | ✓ 52 | ✓ 10.3 | ✓ 8.0 | ✓ 44 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::user-invalid`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-invalid) | ✓ 119 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 105 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 25.0 | ✓ 79 |
| [`inputmode`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/inputmode) | ✓ 66 | ✓ 79 | ✓ 95 | ✓ 12.1 | ✓ 53 | ✓ 66 | ✓ 79 | ✓ 12.2 | ✓ 9.0 | ✓ 47 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- inputmode, Safari iOS: Before iOS 13, inputmode="none" had no effect.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: :user-invalid](https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid) and [MDN: inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-affix-input.css` | The `--affix` / `--end` / `--error` modifiers |
| `packages/ui/snippets/affix-input.html` | Copy-paste markup |
| `packages/react/src/components/AffixInput.tsx` / `packages/vue/src/components/OcAffixInput.vue` | Wrappers with variants |
| `resources/views/components/affix-input.blade.php` | Laravel: `<x-oc::affix-input>` |

### Related pages

[Input group](./forms.md#input-group) · [Decimal input](./decimal-input.md) · [Phone input](./phone-input.md)
