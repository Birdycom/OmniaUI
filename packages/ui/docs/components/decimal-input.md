# Decimal input

Source: https://omniaui.eu/ui/components/decimal-input (version 0.19.10)

A text field for numbers written the local way, like `1.234,56`. `type="number"` does not accept thousands separators, so this uses `type="text"` with `inputmode="decimal"` (numeric keyboard) and a `pattern`. The React and Vue wrappers format the value on blur with `Intl.NumberFormat` and give you a real number. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/decimal-input.html`.

#### Decimal input

HTML:

```html
<div class="oc-field max-inline-size-16">
  <label class="oc-field-label" for="oc-decimal-demo">Amount</label>
  <input class="oc-input oc-decimal-input" id="oc-decimal-demo" name="amount" type="text" inputmode="decimal" value="1.234,56" pattern="[0-9.]*(,[0-9]{1,2})?">
</div>
```

React:

```tsx
const [amount, setAmount] = useState<number | null>(1234.56);

<FormField label="Amount" className="max-inline-size-16">
  <DecimalInput name="amount" locale="nl-BE" value={amount} onValueChange={setAmount} />
</FormField>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDecimalInput, OcFormField } from '@birdycom/omniaui-vue'

const amount = ref<number | null>(1234.56)
</script>

<template>
  <OcFormField label="Amount" class="max-inline-size-16" v-slot="f">
    <OcDecimalInput :id="f.id" v-model="amount" name="amount" locale="nl-BE" />
  </OcFormField>
</template>
```

Blade:

```blade
<x-oc::form-field label="Amount" for="amount" name="amount" class="max-inline-size-16">
    <x-oc::decimal-input id="amount" name="amount" :value="old('amount', number_format(1234.56, 2, ',', '.'))" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AmountField extends Component
{
    /** As typed: 1.234,56 */
    public string $amount = '1.234,56';

    public function save(): void
    {
        $this->validate(['amount' => ['required', 'regex:/^[0-9.]*(,[0-9]{1,2})?$/']]);
        $value = (float) str_replace(['.', ','], ['', '.'], $this->amount);
        // store $value
    }

    public function render()
    {
        return view('livewire.amount-field');
    }
}

{{-- resources/views/livewire/amount-field.blade.php --}}
<form wire:submit="save">
    <x-oc::form-field label="Amount" for="amount" name="amount" class="max-inline-size-16">
        <x-oc::decimal-input id="amount" wire:model.blur="amount" :error="$errors->has('amount')" />
    </x-oc::form-field>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field max-inline-size-16">
      <label class="oc-field-label" for="oc-decimal-demo">Amount</label>
      <input class="oc-input oc-decimal-input" id="oc-decimal-demo" name="amount" type="text" inputmode="decimal" value="1.234,56" pattern="[0-9.]*(,[0-9]{1,2})?">
    </div>
    """
}
```

### With a unit, and invalid

`.oc-decimal-field` puts a unit inside the frame. Type letters in the first field and leave it: the pattern check marks it red, like the second one.

#### Decimal input - unit and states

HTML:

```html
<div class="oc-decimal-field">
  <input class="oc-input oc-decimal-input" type="text" inputmode="decimal" value="42,5" pattern="[0-9.]*(,[0-9]{1,2})?" aria-label="Surface">
  <span class="oc-decimal-field-unit">m&sup2;</span>
</div>

<div class="oc-decimal-field">
  <input class="oc-input oc-decimal-input" type="text" inputmode="decimal" value="12,x" aria-invalid="true" aria-label="Weight (invalid)">
  <span class="oc-decimal-field-unit">kg</span>
</div>

<input class="oc-input oc-decimal-input oc-decimal-input--start" type="text" inputmode="decimal" value="0,75" aria-label="Rate (left aligned)">
```

React:

```tsx
<DecimalInput defaultValue={42.5} decimals={1} unit="m²" aria-label="Surface" />

<DecimalInput unit="kg" error aria-label="Weight (invalid)" />

<DecimalInput defaultValue={0.75} alignStart aria-label="Rate (left aligned)" />
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDecimalInput } from '@birdycom/omniaui-vue'

const surface = ref<number | null>(42.5)
const weight = ref<number | null>(null)
const rate = ref<number | null>(0.75)
</script>

<template>
  <OcDecimalInput v-model="surface" :decimals="1" unit="m²" aria-label="Surface" />

  <OcDecimalInput v-model="weight" unit="kg" error aria-label="Weight (invalid)" />

  <OcDecimalInput v-model="rate" align-start aria-label="Rate (left aligned)" />
</template>
```

Blade:

```blade
<x-oc::decimal-input name="surface" value="42,5" unit="m²" aria-label="Surface" />

<x-oc::decimal-input name="weight" value="12,x" unit="kg" error aria-label="Weight (invalid)" />

<x-oc::decimal-input name="rate" value="0,75" start aria-label="Rate (left aligned)" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Measurements extends Component
{
    public string $surface = '42,5';

    public string $weight = '12,x';

    public string $rate = '0,75';

    public function updated(string $property): void
    {
        $this->validateOnly($property, [$property => ['regex:/^[0-9.]*(,[0-9]{1,2})?$/']]);
    }

    public function render()
    {
        return view('livewire.measurements');
    }
}

{{-- resources/views/livewire/measurements.blade.php --}}
<div>
    <x-oc::decimal-input wire:model.blur="surface" unit="m²" :error="$errors->has('surface')" aria-label="Surface" />

    <x-oc::decimal-input wire:model.blur="weight" unit="kg" :error="$errors->has('weight')" aria-label="Weight" />

    <x-oc::decimal-input wire:model.blur="rate" start :error="$errors->has('rate')" aria-label="Rate (left aligned)" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-decimal-field">
      <input class="oc-input oc-decimal-input" type="text" inputmode="decimal" value="42,5" pattern="[0-9.]*(,[0-9]{1,2})?" aria-label="Surface">
      <span class="oc-decimal-field-unit">m&sup2;</span>
    </div>

    <div class="oc-decimal-field">
      <input class="oc-input oc-decimal-input" type="text" inputmode="decimal" value="12,x" aria-invalid="true" aria-label="Weight (invalid)">
      <span class="oc-decimal-field-unit">kg</span>
    </div>

    <input class="oc-input oc-decimal-input oc-decimal-input--start" type="text" inputmode="decimal" value="0,75" aria-label="Rate (left aligned)">
    """
}
```

### Currency and percent

For amount and percentage fields the decimal input takes the symbol of the [affix input](./affix-input.md) and keeps its own locale notation. `currency="EUR"` puts the symbol where the locale writes it (€ 1.234,56 in nl-BE, 1 234,56 € in fr-BE) and uses the decimals of that currency; `percent` puts % after the value, which stays the number you see (21 = 21 %). The value is still a number: typing 1234,5 gives 1234.5 and shows 1.234,50 after leaving the field. Blade formats a numeric `value` on the server in the `locale` and writes the matching `pattern`.

#### Decimal input - currency and percent

HTML:

```html
<!-- € before the value (nl-BE), % after it: the affix frame of the affix input around the decimal field -->
<div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-48">
  <div class="oc-field">
    <label class="oc-field-label" for="oc-dec-eur">Amount excl. VAT</label>
    <div class="oc-input-group oc-input-group--affix" data-currency="EUR">
      <span class="oc-input-addon" aria-hidden="true">€</span>
      <input class="oc-input oc-decimal-input" id="oc-dec-eur" name="amount" type="text" inputmode="decimal" pattern="[0-9.]*(,[0-9]{1,2})?" value="1.234,50">
    </div>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="oc-dec-vat">VAT rate</label>
    <div class="oc-input-group oc-input-group--affix">
      <input class="oc-input oc-decimal-input" id="oc-dec-vat" name="vat" type="text" inputmode="decimal" pattern="[0-9.]*(,[0-9]{1,2})?" value="21,00">
      <span class="oc-input-addon" aria-hidden="true">%</span>
    </div>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="oc-dec-fr">Amount (fr-BE)</label>
    <div class="oc-input-group oc-input-group--affix" data-currency="EUR">
      <input class="oc-input oc-decimal-input" id="oc-dec-fr" name="amount_fr" type="text" inputmode="decimal" value="1 234,50">
      <span class="oc-input-addon" aria-hidden="true">€</span>
    </div>
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { DecimalInput, FormField } from "@birdycom/omniaui-react";

export function InvoiceLine() {
  const [amount, setAmount] = useState<number | null>(1234.5);
  const [vat, setVat] = useState<number | null>(21);
  const [amountFr, setAmountFr] = useState<number | null>(1234.5);
  return (
    <div className="gap-1 grid inline-size-full align-items-start grid-cols-fit-48">
      <FormField label="Amount excl. VAT">
        <DecimalInput currency="EUR" locale="nl-BE" value={amount} onValueChange={setAmount} />
      </FormField>
      <FormField label="VAT rate">
        <DecimalInput percent locale="nl-BE" value={vat} onValueChange={setVat} />
      </FormField>
      <FormField label="Amount (fr-BE)">
        <DecimalInput currency="EUR" locale="fr-BE" value={amountFr} onValueChange={setAmountFr} />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcDecimalInput, OcFormField } from "@birdycom/omniaui-vue";

const amount = ref<number | null>(1234.5);
const vat = ref<number | null>(21);
const amountFr = ref<number | null>(1234.5);
</script>

<template>
  <div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-48">
    <OcFormField label="Amount excl. VAT" v-slot="f">
      <OcDecimalInput :id="f.id" v-model="amount" currency="EUR" locale="nl-BE" />
    </OcFormField>
    <OcFormField label="VAT rate" v-slot="f">
      <OcDecimalInput :id="f.id" v-model="vat" percent locale="nl-BE" />
    </OcFormField>
    <OcFormField label="Amount (fr-BE)" v-slot="f">
      <OcDecimalInput :id="f.id" v-model="amountFr" currency="EUR" locale="fr-BE" />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
<x-oc::form-field label="Amount excl. VAT" for="oc-dec-eur" name="amount">
    <x-oc::decimal-input id="oc-dec-eur" name="amount" currency="EUR" locale="nl-BE" value="1.234,50" />
</x-oc::form-field>
<x-oc::form-field label="VAT rate" for="oc-dec-vat" name="vat">
    <x-oc::decimal-input id="oc-dec-vat" name="vat" percent locale="nl-BE" value="21,00" />
</x-oc::form-field>
<x-oc::form-field label="Amount (fr-BE)" for="oc-dec-fr" name="amount_fr">
    <x-oc::decimal-input id="oc-dec-fr" name="amount_fr" currency="EUR" locale="fr-BE" value="1 234,50" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceLine extends Component
{
    /** As typed in nl-BE: 1.234,50 */
    public string $amount = '1.234,50';

    public string $vat = '21,00';

    /** As typed in fr-BE: 1 234,50 */
    public string $amountFr = '1 234,50';

    public function save(): void
    {
        $this->validate([
            'amount' => ['required', 'regex:/^[0-9.]*(,[0-9]{1,2})?$/'],
            'vat' => ['required', 'regex:/^[0-9.]*(,[0-9]{1,2})?$/'],
            'amountFr' => ['required'],
        ]);
        
        $amount = (float) str_replace(['.', ','], ['', '.'], $this->amount);
        $vat = (float) str_replace(['.', ','], ['', '.'], $this->vat);
        // fr-BE uses space for thousands and comma for decimals
        $amountFr = (float) str_replace([' ', ','], ['', '.'], $this->amountFr);
        
        // store $amount, $vat and $amountFr
    }

    public function render()
    {
        return view('livewire.invoice-line');
    }
}

{{-- resources/views/livewire/invoice-line.blade.php --}}
<form wire:submit="save" class="gap-1 grid inline-size-full align-items-start grid-cols-fit-48">
    <x-oc::form-field label="Amount excl. VAT" for="amount" name="amount">
        <x-oc::decimal-input id="amount" currency="EUR" wire:model.blur="amount" :error="$errors->has('amount')" />
    </x-oc::form-field>
    <x-oc::form-field label="VAT rate" for="vat" name="vat">
        <x-oc::decimal-input id="vat" percent wire:model.blur="vat" :error="$errors->has('vat')" />
    </x-oc::form-field>
    <x-oc::form-field label="Amount (fr-BE)" for="amount_fr" name="amountFr">
        <x-oc::decimal-input id="amount_fr" currency="EUR" locale="fr-BE" wire:model.blur="amountFr" :error="$errors->has('amountFr')" />
    </x-oc::form-field>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- € before the value (nl-BE), % after it: the affix frame of the affix input around the decimal field -->
    <div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-48">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-dec-eur">Amount excl. VAT</label>
        <div class="oc-input-group oc-input-group--affix" data-currency="EUR">
          <span class="oc-input-addon" aria-hidden="true">€</span>
          <input class="oc-input oc-decimal-input" id="oc-dec-eur" name="amount" type="text" inputmode="decimal" pattern="[0-9.]*(,[0-9]{1,2})?" value="1.234,50">
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-dec-vat">VAT rate</label>
        <div class="oc-input-group oc-input-group--affix">
          <input class="oc-input oc-decimal-input" id="oc-dec-vat" name="vat" type="text" inputmode="decimal" pattern="[0-9.]*(,[0-9]{1,2})?" value="21,00">
          <span class="oc-input-addon" aria-hidden="true">%</span>
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-dec-fr">Amount (fr-BE)</label>
        <div class="oc-input-group oc-input-group--affix" data-currency="EUR">
          <input class="oc-input oc-decimal-input" id="oc-dec-fr" name="amount_fr" type="text" inputmode="decimal" value="1 234,50">
          <span class="oc-input-addon" aria-hidden="true">€</span>
        </div>
      </div>
    </div>
    """
}
```

### Whole numbers, no minus, rounding

`integer`: no decimals and no decimal mark, the numeric keypad on a phone (`inputmode="numeric"`). `allowNegative={false}` (Vue `:allow-negative="false"`) drops the minus sign while typing. The value is rounded to `decimals` half away from zero on the digits you see (`1,005` becomes `1,01`, `2,675` becomes `2,68`, also where binary floating point says otherwise), and `onValueChange` / `v-model` get that rounded number. `parseDecimal`, `formatDecimal` and `roundDecimal` are exported. Blade: `integer`, `allow-negative` (a leading minus in the pattern) and `:allow-negative="false"`.

#### Decimal input - whole numbers and rounding

HTML:

```html
<div class="gap-1 grid max-inline-size-md grid-cols-fit-48">
  <div class="oc-field">
    <label class="oc-field-label" for="oc-dec-qty">Quantity</label>
    <input class="oc-input oc-decimal-input" id="oc-dec-qty" name="quantity" type="text" inputmode="numeric" pattern="[0-9.]*" value="12">
    <p class="oc-field-description">Whole numbers only.</p>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="oc-dec-price">Unit price</label>
    <input class="oc-input oc-decimal-input" id="oc-dec-price" name="price" type="text" inputmode="decimal" pattern="[0-9.]*(,[0-9]{1,2})?" value="1,01">
    <p class="oc-field-description">1,005 is rounded to 1,01.</p>
  </div>
</div>
```

React:

```tsx
import { DecimalInput, FormField } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [quantity, setQuantity] = useState<number | null>(12);
  const [price, setPrice] = useState<number | null>(1.01);

  return (
    <div className="gap-1 grid max-inline-size-md grid-cols-fit-48">
      <FormField label="Quantity" description="Whole numbers only.">
        <DecimalInput id="oc-dec-qty" name="quantity" integer allowNegative={false} value={quantity} onValueChange={setQuantity} />
      </FormField>
      <FormField label="Unit price" description="1,005 is rounded to 1,01.">
        <DecimalInput id="oc-dec-price" name="price" allowNegative={false} value={price} onValueChange={setPrice} />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDecimalInput, OcFormField } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const quantity = ref<number | null>(12);
const price = ref<number | null>(1.01);
</script>

<template>
  <div class="gap-1 grid max-inline-size-md grid-cols-fit-48">
    <OcFormField label="Quantity" for="oc-dec-qty" description="Whole numbers only.">
      <OcDecimalInput id="oc-dec-qty" v-model="quantity" name="quantity" integer :allow-negative="false" />
    </OcFormField>
    <OcFormField label="Unit price" for="oc-dec-price" description="1,005 is rounded to 1,01.">
      <OcDecimalInput id="oc-dec-price" v-model="price" name="price" :allow-negative="false" />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid max-inline-size-md grid-cols-fit-48">
    <x-oc::form-field label="Quantity" for="oc-dec-qty" name="quantity" description="Whole numbers only.">
        <x-oc::decimal-input id="oc-dec-qty" name="quantity" integer :allow-negative="false" :value="12" />
    </x-oc::form-field>
    <x-oc::form-field label="Unit price" for="oc-dec-price" name="price" description="1,005 is rounded to 1,01.">
        <x-oc::decimal-input id="oc-dec-price" name="price" :allow-negative="false" :value="1.005" />
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DecimalInputIntegerRounding extends Component
{
    public string $quantity = '12';

    public string $price = '1,01';

    public function render()
    {
        return view('livewire.decimal-input-integer-rounding');
    }
}

{{-- resources/views/livewire/decimal-input-integer-rounding.blade.php --}}
<div>
    <div class="gap-1 grid max-inline-size-md grid-cols-fit-48">
        <x-oc::form-field label="Quantity" for="oc-dec-qty" name="quantity" description="Whole numbers only.">
            <x-oc::decimal-input id="oc-dec-qty" integer :allow-negative="false" wire:model.blur="quantity" />
        </x-oc::form-field>
        <x-oc::form-field label="Unit price" for="oc-dec-price" name="price" description="1,005 is rounded to 1,01.">
            <x-oc::decimal-input id="oc-dec-price" :allow-negative="false" wire:model.blur="price" />
        </x-oc::form-field>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid max-inline-size-md grid-cols-fit-48">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-dec-qty">Quantity</label>
        <input class="oc-input oc-decimal-input" id="oc-dec-qty" name="quantity" type="text" inputmode="numeric" pattern="[0-9.]*" value="12">
        <p class="oc-field-description">Whole numbers only.</p>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-dec-price">Unit price</label>
        <input class="oc-input oc-decimal-input" id="oc-dec-price" name="price" type="text" inputmode="decimal" pattern="[0-9.]*(,[0-9]{1,2})?" value="1,01">
        <p class="oc-field-description">1,005 is rounded to 1,01.</p>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-decimal-input.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-decimal-input` | Add to `.oc-input`: right-aligned tabular digits. Modifier: `--start`. |
| `.oc-decimal-field` | Optional frame around the input and a unit |
| `.oc-decimal-field-unit` | Unit text after the value |
| `.oc-input-group--affix` + `.oc-decimal-input` | Currency or percent field (0.17.1): the symbol in an `.oc-input-addon` before or after the field. Wrappers: `currency` (ISO code, symbol and decimals from the locale), `percent`, `locale`; Blade also `decimals` and server formatting of a numeric value. |
| `pattern` | `[0-9.]*(,[0-9]{1,2})?` for comma decimals; swap `.` and `,` for dot decimals |
| `integer` / `allowNegative` | Wrappers: whole numbers (`inputmode="numeric"`, no decimal mark) and whether a minus sign may be typed (default yes in React and Vue; Blade adds `-?` to the pattern only with `allow-negative`). The value is rounded half away from zero to `decimals`. |

## Framework wrappers

The value is a `number` (or `null` when empty). `locale` and `decimals` control the display.

```html
<!-- React -->
<DecimalInput value={amount} onValueChange={setAmount} locale="nl-BE" decimals={2} unit="m²" />
<!-- Vue -->
<OcDecimalInput v-model="amount" locale="nl-BE" :decimals="2" />
<!-- Laravel Blade -->
<x-oc::decimal-input name="amount" value="1.234,56" unit="m²" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/decimal-input.json` (also in the npm package).

### React

#### `<DecimalInput>`

`.oc-decimal-input`: free typing, formatted on blur, value reported as a number rounded to `decimals` (0.18.0: half away from zero; `integer` for whole numbers, `allowNegative={false}` without a minus sign).

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `number \| null` | The number; null = empty. |
| `defaultValue` | `number \| null` |  |
| `onValueChange` | `(value: number \| null) => void` |  |
| `locale` | `string` | BCP 47 locale for separators, e.g. "nl-BE" (1.234,56) or "en-US" (1,234.56). |
| `decimals` | `number` | Fixed number of decimals shown after blur (default 2, or the decimals of `currency`). |
| `unit` | `string` | Unit text inside the frame (m², kg). |
| `currency` | `string` | 0.17.1: ISO currency code ("EUR", "USD"): its symbol inside the frame (before or after the value, as the locale writes it: € 1.234,56 in nl-BE, 1.234,56 € in fr-BE) and the decimals of that currency unless `decimals` is set. |
| `percent` | `boolean` | 0.17.1: a percentage: "%" after the value. The value is the number you see (21 = 21 %), not a fraction. |
| `groupClassName` | `string` | Class for the frame around the field (with `unit`, `currency` or `percent`); `className` goes to the input. |
| `alignStart` | `boolean` | Left-aligned digits. |
| `error` | `boolean` |  |
| `allowNegative` | `boolean` | 0.18.0: a minus sign may be typed (default true); false drops it while typing. |
| `integer` | `boolean` | 0.18.0: whole numbers only: 0 decimals, no decimal mark, the numeric keypad on a phone (inputMode numeric). |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "type">`.

### Vue

#### `<OcDecimalInput>`

Locale decimal field (1.234,56). v-model: number | null. Formats on blur with Intl.NumberFormat. Same markup as packages/ui/snippets/decimal-input.html. All attributes (also class) go to the input. currency (0.17.1): ISO code ("EUR"): its symbol inside the frame, before or after the value as the locale writes it (€ 1.234,56 in nl-BE), and the decimals of that currency unless `decimals` is set. percent (0.17.1): "%" after the value (the value is the number you see: 21 = 21 %). groupClass: class for the frame. 0.18.0: the value is rounded to `decimals` (half away from zero: 1.005 -> 1.01); allowNegative (default true; false drops the minus sign), integer (whole numbers: 0 decimals, no decimal mark, inputmode numeric).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `locale` | `string` | `'nl-BE'` |  |
| `decimals` | `number` | `undefined` |  |
| `unit` | `string` | — |  |
| `currency` | `string` | — |  |
| `percent` | `boolean` | — |  |
| `groupClass` | `string` | — |  |
| `alignStart` | `boolean` | — |  |
| `error` | `boolean` | — |  |
| `allowNegative` | `boolean` | `true` |  |
| `integer` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `number \| null` | `null` |

### Blade

#### `<x-oc::decimal-input>`

| Prop | Default |
| --- | --- |
| `unit` | `null` |
| `start` | `false` |
| `error` | `false` |
| `pattern` | `null` |
| `locale` | `'nl-BE'` |
| `decimals` | `null` |
| `currency` | `null` |
| `percent` | `false` |
| `groupClass` | `null` |
| `allowNegative` | `true` |
| `integer` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`inputmode`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/inputmode) | ✓ 66 | ✓ 79 | ✓ 95 | ✓ 12.1 | ✓ 53 | ✓ 66 | ✓ 79 | ✓ 12.2 | ✓ 9.0 | ✓ 47 |
| [`input pattern`](https://developer.mozilla.org/docs/Web/HTML/Reference/Attributes/pattern) | ✓ 4 | ✓ 12 | ✓ 4 | ✓ 5 | ✓ ≤ 12.1 | ✓ 18 | ✓ 4 | ✓ 4 | ✓ 1.0 | ✓ ≤ 12.1 |
| [`::user-invalid`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-invalid) | ✓ 119 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 105 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 25.0 | ✓ 79 |
| [`font-variant-numeric`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-numeric) | ✓ 52 | ✓ 79 | ✓ 34 | ✓ 9.1 | ✓ 39 | ✓ 52 | ✓ 34 | ✓ 9.3 | ✓ 6.0 | ✓ 41 |
| [`Intl NumberFormat`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) | ✓ 24 | ✓ 12 | ✓ 29 | ✓ 10 | ✓ 15 | ✓ 25 | ✓ 56 | ✓ 10 | ✓ 1.5 | ✓ 14 |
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

See [MDN: Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) and [MDN: pattern](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/pattern).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-decimal-input.css` | Styles |
| `packages/ui/snippets/decimal-input.html` | Copy-paste markup |
| `packages/react/src/components/DecimalInput.tsx` / `packages/vue/src/components/OcDecimalInput.vue` | Wrappers with locale formatting |
| `resources/views/components/decimal-input.blade.php` | Laravel: `<x-oc::decimal-input>` |

### Related pages

[Number input](./number-input.md) · [Affix input](./affix-input.md) · [Forms](./forms.md)
