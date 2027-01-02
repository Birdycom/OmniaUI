# Phone input

Source: https://omniaui.eu/ui/components/phone-input (version 0.19.10)

A country dial code (native `<select>`) and the national number (`type="tel"`) inside one frame. Mobile keyboards show digits, autofill fills the number, and the browser checks the `pattern`. The React and Vue wrappers add digit grouping and return one value like `+32470123456`. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/phone-input.html`.

Pick a country code and type the number. The code and the number are one control with one frame.

#### Phone input

HTML:

```html
<div class="oc-field max-inline-size-22">
  <label class="oc-field-label" for="oc-phone-demo">Mobile number</label>
  <div class="oc-phone-input">
    <select class="oc-phone-input-dial" name="phone_dial" aria-label="Country code">
      <option value="+32" selected>BE +32</option>
      <option value="+31">NL +31</option>
      <option value="+33">FR +33</option>
      <option value="+49">DE +49</option>
    </select>
    <input class="oc-phone-input-number" id="oc-phone-demo" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="470 12 34 56" pattern="[0-9 ]{8,14}">
  </div>
  <p class="oc-field-description">Digits only; spaces are fine.</p>
</div>
```

React:

```tsx
const [phone, setPhone] = useState("");

<FormField label="Mobile number" description="Digits only; spaces are fine." className="max-inline-size-22">
  <PhoneInput name="phone" value={phone} onChange={setPhone} defaultDial="+32" placeholder="470 12 34 56" pattern="[0-9 ]{8,14}" />
</FormField>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFormField, OcPhoneInput } from '@birdycom/omniaui-vue'

const phone = ref('')
</script>

<template>
  <OcFormField label="Mobile number" description="Digits only; spaces are fine." class="max-inline-size-22" v-slot="f">
    <OcPhoneInput :id="f.id" v-model="phone" name="phone" default-dial="+32" placeholder="470 12 34 56" pattern="[0-9 ]{8,14}" :aria-describedby="f.describedBy" />
  </OcFormField>
</template>
```

Blade:

```blade
<x-oc::form-field label="Mobile number" for="phone" name="phone" description="Digits only; spaces are fine." class="max-inline-size-22">
    <x-oc::phone-input id="phone" name="phone" dial-name="phone_dial" :dial="old('phone_dial', '+32')" :value="old('phone')" placeholder="470 12 34 56" pattern="[0-9 ]{8,14}" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MobileNumber extends Component
{
    public string $dial = '+32';

    public string $phone = '';

    public function save(): void
    {
        $this->validate([
            'dial' => ['required', 'in:+32,+31,+33,+49'],
            'phone' => ['required', 'regex:/^[0-9 ]{8,14}$/'],
        ]);
        // store the full number: $this->dial.' '.$this->phone
    }

    public function render()
    {
        return view('livewire.mobile-number');
    }
}

{{-- resources/views/livewire/mobile-number.blade.php --}}
<form wire:submit="save">
    {{-- dial-model binds the country code (wire:model on the select); wire:model binds the number --}}
    <x-oc::form-field label="Mobile number" for="phone" name="phone" description="Digits only; spaces are fine." class="max-inline-size-22">
        <x-oc::phone-input id="phone" dial-model="dial" wire:model.blur="phone" :error="$errors->has('phone')" placeholder="470 12 34 56" />
    </x-oc::form-field>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field max-inline-size-22">
      <label class="oc-field-label" for="oc-phone-demo">Mobile number</label>
      <div class="oc-phone-input">
        <select class="oc-phone-input-dial" name="phone_dial" aria-label="Country code">
          <option value="+32" selected>BE +32</option>
          <option value="+31">NL +31</option>
          <option value="+33">FR +33</option>
          <option value="+49">DE +49</option>
        </select>
        <input class="oc-phone-input-number" id="oc-phone-demo" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="470 12 34 56" pattern="[0-9 ]{8,14}">
      </div>
      <p class="oc-field-description">Digits only; spaces are fine.</p>
    </div>
    """
}
```

### Invalid and small

Set `aria-invalid="true"` on the number (server error), or let `:user-invalid` mark a wrong pattern after typing. `--sm` makes it compact.

#### Phone input - states

HTML:

```html
<div class="oc-field max-inline-size-22">
  <label class="oc-field-label" for="oc-phone-error">Phone</label>
  <div class="oc-phone-input">
    <select class="oc-phone-input-dial" aria-label="Country code"><option>NL +31</option></select>
    <input class="oc-phone-input-number" id="oc-phone-error" type="tel" value="12" aria-invalid="true" aria-describedby="oc-phone-error-msg">
  </div>
  <p class="oc-field-error" id="oc-phone-error-msg">This number is too short.</p>
</div>
<div class="oc-phone-input oc-phone-input--sm max-inline-size-16">
  <select class="oc-phone-input-dial" aria-label="Country code"><option>BE +32</option></select>
  <input class="oc-phone-input-number" type="tel" placeholder="470 12 34 56" aria-label="Phone (small)">
</div>
```

React:

```tsx
<FormField label="Phone" error="This number is too short." className="max-inline-size-22">
  <PhoneInput defaultValue="+3112" defaultDial="+31" countries={[{ dial: "+31", label: "NL +31" }]} error />
</FormField>
<PhoneInput size="sm" className="max-inline-size-16" countries={[{ dial: "+32", label: "BE +32" }]} placeholder="470 12 34 56" aria-label="Phone (small)" />
```

Vue:

```vue
<OcFormField label="Phone" error="This number is too short." class="max-inline-size-22" v-slot="f">
  <OcPhoneInput :id="f.id" model-value="+3112" :countries="[{ dial: '+31', label: 'NL +31' }]" error :aria-describedby="f.describedBy" />
</OcFormField>
<OcPhoneInput size="sm" class="max-inline-size-16" :countries="[{ dial: '+32', label: 'BE +32' }]" placeholder="470 12 34 56" aria-label="Phone (small)" />
```

Blade:

```blade
<x-oc::form-field label="Phone" for="phone-error" error="This number is too short." class="max-inline-size-22">
    <x-oc::phone-input id="phone-error" dial="+31" :countries="['+31' => 'NL +31']" value="12" error aria-describedby="phone-error-error" />
</x-oc::form-field>
<div class="max-inline-size-16">
    <x-oc::phone-input size="sm" :countries="['+32' => 'BE +32']" placeholder="470 12 34 56" aria-label="Phone (small)" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PhoneCheck extends Component
{
    public string $phone = '12';

    public function mount(): void
    {
        $this->validateOnly('phone');
    }

    public function updatedPhone(): void
    {
        $this->validateOnly('phone');
    }

    protected function rules(): array
    {
        return ['phone' => ['required', 'min:8']];
    }

    protected function messages(): array
    {
        return ['phone.min' => 'This number is too short.'];
    }

    public function render()
    {
        return view('livewire.phone-check');
    }
}

{{-- resources/views/livewire/phone-check.blade.php --}}
<div>
    <x-oc::form-field label="Phone" for="phone" name="phone" class="max-inline-size-22">
        <x-oc::phone-input id="phone" dial="+31" :countries="['+31' => 'NL +31']" wire:model.blur="phone" :error="$errors->has('phone')" />
    </x-oc::form-field>
    <div class="max-inline-size-16">
        <x-oc::phone-input size="sm" :countries="['+32' => 'BE +32']" placeholder="470 12 34 56" aria-label="Phone (small)" />
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field max-inline-size-22">
      <label class="oc-field-label" for="oc-phone-error">Phone</label>
      <div class="oc-phone-input">
        <select class="oc-phone-input-dial" aria-label="Country code"><option>NL +31</option></select>
        <input class="oc-phone-input-number" id="oc-phone-error" type="tel" value="12" aria-invalid="true" aria-describedby="oc-phone-error-msg">
      </div>
      <p class="oc-field-error" id="oc-phone-error-msg">This number is too short.</p>
    </div>
    <div class="oc-phone-input oc-phone-input--sm max-inline-size-16">
      <select class="oc-phone-input-dial" aria-label="Country code"><option>BE +32</option></select>
      <input class="oc-phone-input-number" type="tel" placeholder="470 12 34 56" aria-label="Phone (small)">
    </div>
    """
}
```

### Grouping per country

The wrappers group the national digits the way each country writes them: BE `470 12 34 56`, NL and FR `6 12 34 56 78`, DE `151 2345 6789`. A country of your own takes `format` (one `#` per digit) or `groups` (`[3, 2, 2, 2]`); without either it is a group of 3, then pairs. React exports `PHONE_COUNTRIES`, `formatPhoneNational(digits, country)` and `splitPhone`. Blade: `:formats="['+352' => '### ### ###']"` formats the value of the selected dial. Pick another country and the number is grouped again straight away (try NL in the first field): the wrappers do it themselves, plain HTML and Blade with `oc-form-extras.js`, which also groups while you type and keeps the caret behind the same digit.

#### Phone input - grouping per country

HTML:

```html
<div class="gap-1 grid max-inline-size-lg grid-cols-fit-56">
  <div class="oc-field">
    <label class="oc-field-label" for="oc-phone-be">Mobile number</label>
    <div class="oc-phone-input">
      <select class="oc-phone-input-dial" name="oc-phone-be_dial" aria-label="Country code">
      <option value="+32" selected>BE +32</option>
      <option value="+31">NL +31</option>
      <option value="+33">FR +33</option>
      <option value="+49">DE +49</option>
      </select>
      <input class="oc-phone-input-number" id="oc-phone-be" name="oc-phone-be" type="tel" inputmode="tel" autocomplete="tel-national" value="470 12 34 56">
    </div>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="oc-phone-nl">Mobile number</label>
    <div class="oc-phone-input">
      <select class="oc-phone-input-dial" name="oc-phone-nl_dial" aria-label="Country code">
      <option value="+32">BE +32</option>
      <option value="+31" selected>NL +31</option>
      <option value="+33">FR +33</option>
      <option value="+49">DE +49</option>
      </select>
      <input class="oc-phone-input-number" id="oc-phone-nl" name="oc-phone-nl" type="tel" inputmode="tel" autocomplete="tel-national" value="6 12 34 56 78">
    </div>
  </div>
</div>
<script type="module" src="/js/oc-form-extras.js"></script>
```

React:

```tsx
import { FormField, PHONE_COUNTRIES, PhoneInput } from "@birdycom/omniaui-react";
import { useState } from "react";

// The four default countries plus one of your own.
const countries = [...PHONE_COUNTRIES, { dial: "+352", label: "LU +352", format: "### ### ###" }];

export function Example() {
  const [be, setBe] = useState("+32470123456");
  const [nl, setNl] = useState("+31612345678");

  return (
    <div className="gap-1 grid max-inline-size-lg grid-cols-fit-56">
      <FormField label="Mobile number">
        <PhoneInput id="oc-phone-be" countries={countries} value={be} onChange={setBe} />
      </FormField>
      <FormField label="Mobile number">
        <PhoneInput id="oc-phone-nl" countries={countries} value={nl} onChange={setNl} />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFormField, OcPhoneInput } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const be = ref("+32470123456");
const nl = ref("+31612345678");
const countries = [
  { dial: "+32", label: "BE +32", format: "### ## ## ##" },
  { dial: "+31", label: "NL +31", format: "# ## ## ## ##" },
  { dial: "+352", label: "LU +352", groups: [3, 3, 3] },
];
</script>

<template>
  <div class="gap-1 grid max-inline-size-lg grid-cols-fit-56">
    <OcFormField label="Mobile number" for="oc-phone-be">
      <OcPhoneInput id="oc-phone-be" v-model="be" :countries="countries" />
    </OcFormField>
    <OcFormField label="Mobile number" for="oc-phone-nl">
      <OcPhoneInput id="oc-phone-nl" v-model="nl" :countries="countries" />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid max-inline-size-lg grid-cols-fit-56">
    <x-oc::form-field label="Mobile number" for="oc-phone-be" name="phone_be">
        <x-oc::phone-input id="oc-phone-be" name="phone_be" dial-name="phone_be_dial" dial="+32" value="470123456" />
    </x-oc::form-field>
    <x-oc::form-field label="Mobile number" for="oc-phone-nl" name="phone_nl">
        <x-oc::phone-input id="oc-phone-nl" name="phone_nl" dial-name="phone_nl_dial" dial="+31" value="612345678" />
    </x-oc::form-field>
</div>
<script type="module" src="/js/oc-form-extras.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PhoneInputGrouping extends Component
{
    public string $dial = '+31';

    public string $phone = '612345678';

    public function render()
    {
        return view('livewire.phone-input-grouping');
    }
}

{{-- resources/views/livewire/phone-input-grouping.blade.php --}}
<div>
    <x-oc::form-field label="Mobile number" for="oc-phone-nl" name="phone">
        <x-oc::phone-input id="oc-phone-nl" dial-model="dial" :dial="$dial" :value="$phone" :formats="['+352' => '### ### ###']" wire:model.blur="phone" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid max-inline-size-lg grid-cols-fit-56">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-phone-be">Mobile number</label>
        <div class="oc-phone-input">
          <select class="oc-phone-input-dial" name="oc-phone-be_dial" aria-label="Country code">
          <option value="+32" selected>BE +32</option>
          <option value="+31">NL +31</option>
          <option value="+33">FR +33</option>
          <option value="+49">DE +49</option>
          </select>
          <input class="oc-phone-input-number" id="oc-phone-be" name="oc-phone-be" type="tel" inputmode="tel" autocomplete="tel-national" value="470 12 34 56">
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-phone-nl">Mobile number</label>
        <div class="oc-phone-input">
          <select class="oc-phone-input-dial" name="oc-phone-nl_dial" aria-label="Country code">
          <option value="+32">BE +32</option>
          <option value="+31" selected>NL +31</option>
          <option value="+33">FR +33</option>
          <option value="+49">DE +49</option>
          </select>
          <input class="oc-phone-input-number" id="oc-phone-nl" name="oc-phone-nl" type="tel" inputmode="tel" autocomplete="tel-national" value="6 12 34 56 78">
        </div>
      </div>
    </div>
    <script type="module" src="/js/oc-form-extras.js"></script>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-phone-input.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-phone-input` | Frame around both parts. Modifiers: `--sm`, `--error`. |
| `.oc-phone-input-dial` | Native select with the dial codes |
| `.oc-phone-input-number` | The national number (`type="tel"`, `autocomplete="tel-national"`) |
| `aria-invalid="true"` / `:user-invalid` | Red frame on the whole control |
| `format` / `groups` | Per country in the wrappers: how the national digits are grouped (`"### ## ## ##"` or `[3, 2, 2, 2]`). Blade: `formats` (dial => pattern or sizes) for the shown value. |

## Framework wrappers

Same markup and classes. The wrappers group the digits while typing (`470 12 34 56`) and emit the full value without spaces.

```html
<!-- React -->
<PhoneInput value={phone} onChange={setPhone} countries={[{ dial: "+32", label: "BE +32" }]} />
<!-- Vue -->
<OcPhoneInput v-model="phone" />
<!-- Laravel Blade -->
<x-oc::phone-input name="phone" dial="+32" :value="old('phone')" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/phone-input.json` (also in the npm package).

### React

#### `<PhoneInput>`

`.oc-phone-input`: country dial code + national number. Emits one value: dial + digits.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | Full value without spaces, e.g. "+32470123456" (empty string = no number). |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `countries` | `PhoneCountry[]` |  |
| `defaultDial` | `string` | Dial code used while the value is empty. |
| `size` | `"sm" \| "md"` |  |
| `error` | `boolean` |  |
| `dialLabel` | `string` | Accessible name of the dial code select. |
| `dial` | `string` | Controlled dial code ("+31"); wins over the code in the value. |
| `onDialChange` | `(dial: string) => void` | Called with the new dial code when the country changes. |
| `dialName` | `string` | Form name of the dial code select (e.g. "phone_dial"), for a plain form post. |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size">`.

### Vue

#### `<OcPhoneInput>`

Phone field: dial code select + national number. v-model = full value without spaces ("+32470123456"). Same markup as packages/ui/snippets/phone-input.html. JS only groups digits ("470 12 34 56"). class/style stay on the frame, other attributes (id, name, placeholder, aria-*) go to the number input. 0.18.0: a country may carry `format` ("### ## ## ##", one # per digit) or `groups` ([3, 2, 2, 2]); the defaults group BE 470 12 34 56, NL/FR 6 12 34 56 78, DE 151 2345 6789. Without either: a group of 3, then pairs.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `countries` | `PhoneInputCountry[]` | `() => [ { dial: '+32', label: 'BE +32', format: '### ## ## ##' }, { dial: '+31', label: 'NL +31', format: '# ## ## ## ##' }, { dial: '+33', label: 'FR +33', format: '# ## ## ## ##' }, { dial: '+49', label: 'DE +49', format: '### #### ####' }, ]` |  |
| `defaultDial` | `string` | — |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |
| `error` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `dialLabel` | `string` | `'Country code'` |  |
| `dialName` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `''` |
| `v-model:dial` | `string` | — |

### Blade

#### `<x-oc::phone-input>`

| Prop | Default |
| --- | --- |
| `name` | `'phone'` |
| `dialName` | `'phone_dial'` |
| `dialModel` | `null` |
| `dialAttributes` | `[]` |
| `dialLabel` | `'Country code'` |
| `dial` | `'+32'` |
| `countries` | `['+32' => 'BE +32', '+31' => 'NL +31', '+33' => 'FR +33', '+49' => 'DE +49']` |
| `value` | `null` |
| `size` | `null` |
| `error` | `false` |
| `formats` | `[]` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`input type_tel`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/input/tel) | ✓ 3 | ✓ 12 | ✓ 4 | ✓ 4 | ✓ 11 | ✓ 18 | ✓ 4 | ✓ 3 | ✓ 1.0 | ✓ 11 |
| [`inputmode`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/inputmode) | ✓ 66 | ✓ 79 | ✓ 95 | ✓ 12.1 | ✓ 53 | ✓ 66 | ✓ 79 | ✓ 12.2 | ✓ 9.0 | ✓ 47 |
| [`::focus-within`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-within) | ✓ 60 | ✓ 79 | ✓ 52 | ✓ 10.1 | ✓ 47 | ✓ 60 | ✓ 52 | ✓ 10.3 | ✓ 8.0 | ✓ 44 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::user-invalid`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-invalid) | ✓ 119 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 105 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 25.0 | ✓ 79 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- input type_tel, Chrome: The field type doesn't demonstrate any special behavior.
- input type_tel, Safari: The field type doesn't demonstrate any special behavior.
- inputmode, Safari iOS: Before iOS 13, inputmode="none" had no effect.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: input type="tel"](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/tel) and [MDN: autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-phone-input.css` | Styles |
| `packages/ui/snippets/phone-input.html` | Copy-paste markup |
| `packages/react/src/components/PhoneInput.tsx` / `packages/vue/src/components/OcPhoneInput.vue` | Wrappers with digit grouping |
| `resources/views/components/phone-input.blade.php` | Laravel: `<x-oc::phone-input>` |

### Related pages

[Input group](./forms.md#input-group) · [Affix input](./affix-input.md) · [Native select](./native-select.md)
