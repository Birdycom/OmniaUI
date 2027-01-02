# Combobox

Source: https://omniaui.eu/ui/components/combobox (version 0.19.11)

An input with a listbox of suggestions, with or without an icon in front of each option. The CSS draws the field, the chevron and the list, and opens the list while the wrapper has focus. Filtering, keyboard selection and the ARIA bookkeeping come from the React, Vue or Blade component, or from the small script `oc-combobox.js`. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/combobox.html`.

Click the field: the list opens while the field has focus, with Laravel marked as chosen and Svelte disabled. Hover the options. Typing does not filter here: filtering and choosing need the wrapper component or your own script.

#### Combobox

HTML:

```html
<div class="oc-combobox">
  <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-list" aria-autocomplete="list" placeholder="Select framework…" aria-label="Framework">
  <ul class="oc-combobox-list" id="oc-cb-list" role="listbox" aria-label="Frameworks">
    <li class="oc-combobox-option" role="option" tabindex="-1">Astro</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" aria-selected="true">Laravel</li>
    <li class="oc-combobox-option" role="option" tabindex="-1">Nuxt</li>
    <li class="oc-combobox-option" role="option" tabindex="-1">React</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" aria-disabled="true">Svelte (soon)</li>
    <li class="oc-combobox-option" role="option" tabindex="-1">Vue</li>
  </ul>
</div>
```

React:

```tsx
import { useState } from "react";
import { Combobox } from "@birdycom/omniaui-react";

const frameworks = [
  { value: "astro", label: "Astro" },
  { value: "laravel", label: "Laravel" },
  { value: "nuxt", label: "Nuxt" },
  { value: "react", label: "React" },
  { value: "svelte", label: "Svelte (soon)", disabled: true },
  { value: "vue", label: "Vue" },
];

export function Example() {
  const [framework, setFramework] = useState("laravel");
  return <Combobox options={frameworks} value={framework} onChange={setFramework} label="Framework" placeholder="Select framework…" name="framework" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcCombobox } from '@birdycom/omniaui-vue'

const frameworks = [
  { value: 'astro', label: 'Astro' },
  { value: 'laravel', label: 'Laravel' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'react', label: 'React' },
  { value: 'svelte', label: 'Svelte (soon)', disabled: true },
  { value: 'vue', label: 'Vue' },
]
const framework = ref('laravel')
</script>

<template>
  <OcCombobox v-model="framework" :options="frameworks" label="Framework" placeholder="Select framework…" name="framework" />
</template>
```

Blade:

```blade
{{-- Typing, arrow keys and Enter: oc-combobox.js (npx omniaui copy-js combobox) --}}
<x-oc::combobox name="framework" label="Framework" placeholder="Select framework…" value="laravel" :options="['astro' => 'Astro', 'laravel' => 'Laravel', 'nuxt' => 'Nuxt', 'react' => 'React', 'svelte' => ['label' => 'Svelte (soon)', 'disabled' => true], 'vue' => 'Vue']" />
<script type="module" src="/js/oc-combobox.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FrameworkPicker extends Component
{
    public string $framework = 'laravel';

    public array $frameworks = ['astro' => 'Astro', 'laravel' => 'Laravel', 'nuxt' => 'Nuxt', 'react' => 'React', 'svelte' => ['label' => 'Svelte (soon)', 'disabled' => true], 'vue' => 'Vue'];

    public function render()
    {
        return view('livewire.framework-picker');
    }
}

{{-- resources/views/livewire/framework-picker.blade.php --}}
<div>
    {{-- oc-combobox.js reports the choice with an oc-combobox-change event; wire:ignore keeps its state between renders --}}
    <x-oc::combobox
        wire:ignore
        x-on:oc-combobox-change="$wire.set('framework', $event.detail.value)"
        name="framework"
        label="Framework"
        placeholder="Select framework…"
        :value="$framework"
        :options="$frameworks"
    />
    <p class="oc-text-muted">Chosen: {{ $framework }}</p>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-combobox">
      <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-list" aria-autocomplete="list" placeholder="Select framework…" aria-label="Framework">
      <ul class="oc-combobox-list" id="oc-cb-list" role="listbox" aria-label="Frameworks">
        <li class="oc-combobox-option" role="option" tabindex="-1">Astro</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" aria-selected="true">Laravel</li>
        <li class="oc-combobox-option" role="option" tabindex="-1">Nuxt</li>
        <li class="oc-combobox-option" role="option" tabindex="-1">React</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" aria-disabled="true">Svelte (soon)</li>
        <li class="oc-combobox-option" role="option" tabindex="-1">Vue</li>
      </ul>
    </div>
    """
}
```

### With icons

An icon in front of every option (`.oc-combobox-option-icon`: a webicon, a flag, a small logo) and in front of the chosen value in the field (`.oc-combobox-icon`). "Other" has no icon and still starts where the other labels start. Type car to filter, move with ↓ ↑, choose with Enter or a click: the icon of the choice moves into the field. This demo needs the small script `oc-combobox.js` (`npx omniaui copy-js combobox`) for typing and the keyboard, because a list that filters while you type cannot be built in CSS; the React, Vue and Blade components do the same.

#### Combobox - with icons

HTML:

```html
<div class="flex flex-wrap gap-2 w-full">
<div class="oc-combobox" data-oc-combobox>
  <span class="oc-combobox-icon" aria-hidden="true"><iconify-icon icon="mdi:wallet-outline" aria-hidden="true"></iconify-icon></span>
  <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-pay" aria-autocomplete="list" placeholder="Payment method" aria-label="Payment method">
  <input type="hidden" name="payment" value="">
  <ul class="oc-combobox-list" id="oc-cb-pay" role="listbox" aria-label="Payment methods">
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="transfer"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:bank-outline" aria-hidden="true"></iconify-icon></span>Bank transfer</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="card"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:credit-card-outline" aria-hidden="true"></iconify-icon></span>Credit card</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="invoice"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:file-document-outline" aria-hidden="true"></iconify-icon></span>Invoice</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="cash"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:cash" aria-hidden="true"></iconify-icon></span>Cash</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="voucher" aria-disabled="true"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:ticket-percent-outline" aria-hidden="true"></iconify-icon></span>Voucher (soon)</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="other">Other</li>
    <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
  </ul>
</div>
<div class="oc-combobox" data-oc-combobox>
  <span class="oc-combobox-icon" aria-hidden="true"><iconify-icon icon="flag:be-4x3" aria-hidden="true"></iconify-icon></span>
  <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-country" aria-autocomplete="list" aria-label="Country" value="Belgium">
  <input type="hidden" name="country" value="be">
  <ul class="oc-combobox-list" id="oc-cb-country" role="listbox" aria-label="Countries">
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="be" aria-selected="true"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:be-4x3" aria-hidden="true"></iconify-icon></span>Belgium</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="fr"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:fr-4x3" aria-hidden="true"></iconify-icon></span>France</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="de"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:de-4x3" aria-hidden="true"></iconify-icon></span>Germany</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="it"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:it-4x3" aria-hidden="true"></iconify-icon></span>Italy</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="nl"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:nl-4x3" aria-hidden="true"></iconify-icon></span>Netherlands</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="es"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:es-4x3" aria-hidden="true"></iconify-icon></span>Spain</li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="gb"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:gb-4x3" aria-hidden="true"></iconify-icon></span>United Kingdom</li>
    <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
  </ul>
</div>
</div>
<script type="module" src="/js/oc-combobox.js"></script>
```

React:

```tsx
const methods = [
  { value: "transfer", label: "Bank transfer", icon: "mdi:bank-outline" },
  { value: "card", label: "Credit card", icon: "mdi:credit-card-outline" },
  { value: "invoice", label: "Invoice", icon: "mdi:file-document-outline" },
  { value: "cash", label: "Cash", icon: "mdi:cash" },
  { value: "voucher", label: "Voucher (soon)", icon: "mdi:ticket-percent-outline", disabled: true },
  { value: "other", label: "Other" },
];
const [payment, setPayment] = useState("");
const [country, setCountry] = useState("be");

<Combobox options={methods} value={payment} onChange={setPayment} label="Payment method" placeholder="Payment method" icon="mdi:wallet-outline" name="payment" />
<Combobox options={[{ value: "be", label: "Belgium", icon: "flag:be-4x3" }, { value: "fr", label: "France", icon: "flag:fr-4x3" } /* … */]}
  value={country} onChange={setCountry} label="Country" name="country" />
```

Vue:

```vue
<OcCombobox v-model="payment" :options="methods" label="Payment method" placeholder="Payment method" icon="mdi:wallet-outline" name="payment" />
<OcCombobox v-model="country" :options="countries" label="Country" name="country" />
<!-- methods / countries: [{ value, label, icon?: 'mdi:bank-outline' | 'flag:be-4x3', disabled? }] -->
```

Blade:

```blade
<x-oc::combobox name="payment" label="Payment method" placeholder="Payment method" icon="mdi:wallet-outline" :options="[
    'transfer' => ['label' => 'Bank transfer', 'icon' => 'mdi:bank-outline'],
    'card' => ['label' => 'Credit card', 'icon' => 'mdi:credit-card-outline'],
    'invoice' => ['label' => 'Invoice', 'icon' => 'mdi:file-document-outline'],
    'cash' => ['label' => 'Cash', 'icon' => 'mdi:cash'],
    'voucher' => ['label' => 'Voucher (soon)', 'icon' => 'mdi:ticket-percent-outline', 'disabled' => true],
    'other' => 'Other',
]" />
<x-oc::combobox name="country" label="Country" value="be" :options="['be' => ['label' => 'Belgium', 'icon' => 'flag:be-4x3'], 'fr' => ['label' => 'France', 'icon' => 'flag:fr-4x3']]" />
<script type="module" src="/js/oc-combobox.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PaymentDetails extends Component
{
    public string $payment = '';

    public string $country = 'be';

    public array $methods = [
        'transfer' => ['label' => 'Bank transfer', 'icon' => 'mdi:bank-outline'],
        'card' => ['label' => 'Credit card', 'icon' => 'mdi:credit-card-outline'],
        'invoice' => ['label' => 'Invoice', 'icon' => 'mdi:file-document-outline'],
        'cash' => ['label' => 'Cash', 'icon' => 'mdi:cash'],
        'voucher' => ['label' => 'Voucher (soon)', 'icon' => 'mdi:ticket-percent-outline', 'disabled' => true],
        'other' => 'Other',
    ];

    public array $countries = [
        'be' => ['label' => 'Belgium', 'icon' => 'flag:be-4x3'],
        'fr' => ['label' => 'France', 'icon' => 'flag:fr-4x3'],
        'de' => ['label' => 'Germany', 'icon' => 'flag:de-4x3'],
        'it' => ['label' => 'Italy', 'icon' => 'flag:it-4x3'],
        'nl' => ['label' => 'Netherlands', 'icon' => 'flag:nl-4x3'],
        'es' => ['label' => 'Spain', 'icon' => 'flag:es-4x3'],
        'gb' => ['label' => 'United Kingdom', 'icon' => 'flag:gb-4x3'],
    ];

    public function render()
    {
        return view('livewire.payment-details');
    }
}

{{-- resources/views/livewire/payment-details.blade.php --}}
<div class="flex flex-wrap gap-2 w-full">
    {{-- oc-combobox.js reports the choice with an oc-combobox-change event; wire:ignore keeps its state between renders --}}
    <x-oc::combobox
        wire:ignore
        x-on:oc-combobox-change="$wire.set('payment', $event.detail.value)"
        name="payment"
        label="Payment method"
        placeholder="Payment method"
        icon="mdi:wallet-outline"
        :value="$payment"
        :options="$methods"
    />
    <x-oc::combobox
        wire:ignore
        x-on:oc-combobox-change="$wire.set('country', $event.detail.value)"
        name="country"
        label="Country"
        :value="$country"
        :options="$countries"
    />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/flag -p @iconify-json/mdi omniaui webicons flag:be-4x3 flag:de-4x3 flag:es-4x3 flag:fr-4x3 flag:gb-4x3 flag:it-4x3 flag:nl-4x3 mdi:bank-outline mdi:cash mdi:credit-card-outline mdi:file-document-outline mdi:ticket-percent-outline mdi:wallet-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-2 w-full">
    <div class="oc-combobox" data-oc-combobox>
      <span class="oc-combobox-icon" aria-hidden="true">${my_app.icons.webicon("mdi:wallet-outline")}</span>
      <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-pay" aria-autocomplete="list" placeholder="Payment method" aria-label="Payment method">
      <input type="hidden" name="payment" value="">
      <ul class="oc-combobox-list" id="oc-cb-pay" role="listbox" aria-label="Payment methods">
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="transfer"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:bank-outline")}</span>Bank transfer</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="card"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:credit-card-outline")}</span>Credit card</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="invoice"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:file-document-outline")}</span>Invoice</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="cash"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:cash")}</span>Cash</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="voucher" aria-disabled="true"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:ticket-percent-outline")}</span>Voucher (soon)</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="other">Other</li>
        <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
      </ul>
    </div>
    <div class="oc-combobox" data-oc-combobox>
      <span class="oc-combobox-icon" aria-hidden="true">${my_app.icons.webicon("flag:be-4x3")}</span>
      <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-country" aria-autocomplete="list" aria-label="Country" value="Belgium">
      <input type="hidden" name="country" value="be">
      <ul class="oc-combobox-list" id="oc-cb-country" role="listbox" aria-label="Countries">
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="be" aria-selected="true"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:be-4x3")}</span>Belgium</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="fr"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:fr-4x3")}</span>France</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="de"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:de-4x3")}</span>Germany</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="it"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:it-4x3")}</span>Italy</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="nl"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:nl-4x3")}</span>Netherlands</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="es"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:es-4x3")}</span>Spain</li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="gb"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:gb-4x3")}</span>United Kingdom</li>
        <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
      </ul>
    </div>
    </div>
    <script type="module" src="/js/oc-combobox.js"></script>
    """
}
```

### Two columns: code and description

For lists where the first part is a code (an account number of 3 or 4 digits, a country code): `.oc-combobox--columns` on the wrapper puts the label on a fixed width on the left and the description beside it. Set the width with `--oc-combobox-code-width` (default `5rem`). In React, Vue and Blade pass `columns`.

#### Combobox - two columns

HTML:

```html
<div class="oc-combobox oc-combobox--columns" data-oc-combobox>
  <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-account" aria-autocomplete="list" placeholder="Account" aria-label="Account">
  <input type="hidden" name="account" value="">
  <ul class="oc-combobox-list" id="oc-cb-account" role="listbox" aria-label="Accounts">
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="100"><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">100</span><span class="oc-combobox-option-description">Capital</span></span></li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="440"><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">440</span><span class="oc-combobox-option-description">Suppliers</span></span></li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="4000"><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">4000</span><span class="oc-combobox-option-description">Customers</span></span></li>
    <li class="oc-combobox-option" role="option" tabindex="-1" data-value="6040"><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">6040</span><span class="oc-combobox-option-description">Purchases of goods for resale</span></span></li>
    <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
  </ul>
</div>
```

React:

```tsx
const accounts = [
  { value: "100", label: "100", description: "Capital" },
  { value: "440", label: "440", description: "Suppliers" },
  { value: "4000", label: "4000", description: "Customers" },
  { value: "6040", label: "6040", description: "Purchases of goods for resale" },
];
const [account, setAccount] = useState("");

<Combobox columns options={accounts} value={account} onChange={setAccount} label="Account" placeholder="Account" name="account" />
```

Vue:

```vue
<OcCombobox v-model="account" columns :options="accounts" label="Account" placeholder="Account" name="account" />
<!-- accounts: [{ value: '100', label: '100', description: 'Capital' }, …] -->
```

Blade:

```blade
<x-oc::combobox columns name="account" label="Account" placeholder="Account" :options="[
    '100' => ['label' => '100', 'description' => 'Capital'],
    '440' => ['label' => '440', 'description' => 'Suppliers'],
    '4000' => ['label' => '4000', 'description' => 'Customers'],
    '6040' => ['label' => '6040', 'description' => 'Purchases of goods for resale'],
]" />
<script type="module" src="/js/oc-combobox.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AccountPicker extends Component
{
    public string $account = '100';

    public array $accounts = ['100' => ['label' => '100', 'description' => 'Capital'], '400' => ['label' => '400', 'description' => 'Customers'], '700' => ['label' => '700', 'description' => 'Sales']];

    public function render()
    {
        return view('livewire.account-picker');
    }
}

{{-- resources/views/livewire/account-picker.blade.php --}}
<div>
    {{-- oc-combobox.js reports the choice with an oc-combobox-change event; wire:ignore keeps its state between renders --}}
    <x-oc::combobox
        wire:ignore
        x-on:oc-combobox-change="$wire.set('account', $event.detail.value)"
        columns
        name="account"
        label="Account"
        placeholder="Account"
        :value="$account"
        :options="$accounts"
    />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-combobox oc-combobox--columns" data-oc-combobox>
      <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-account" aria-autocomplete="list" placeholder="Account" aria-label="Account">
      <input type="hidden" name="account" value="">
      <ul class="oc-combobox-list" id="oc-cb-account" role="listbox" aria-label="Accounts">
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="100"><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">100</span><span class="oc-combobox-option-description">Capital</span></span></li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="440"><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">440</span><span class="oc-combobox-option-description">Suppliers</span></span></li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="4000"><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">4000</span><span class="oc-combobox-option-description">Customers</span></span></li>
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="6040"><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">6040</span><span class="oc-combobox-option-description">Purchases of goods for resale</span></span></li>
        <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
      </ul>
    </div>
    """
}
```

### Catalog mode

For long lists that live on the server: customers, products, ledger codes. The customer field searches while you type (here a fake server that answers after 300 ms; the list shows a loading row meanwhile and an older answer never overwrites a newer one), gives numeric ids, starts with a row that clears the choice and ends with a _Manage customers_ link outside the listbox. It sits in a small scrolling box and uses `portal`: the list moves to `document.body` so the box does not cut it off. The unit field is local, uses emoji and the ledger look, and offers what you typed when nothing matches exactly (type week). Options can have a `description`, an `image` or an `emoji`.

#### Combobox - catalog mode

HTML:

```html
<div class="flex flex-wrap gap-2 w-full">
  <div class="p-0.7 round-theme border border-border border-dashed overflow-auto inline-size-cap-20 max-block-size-6.5">
    <div class="oc-combobox oc-combobox--full" id="cb-catalog-customer" data-oc-combobox data-oc-search="event" data-oc-value-type="number" data-oc-portal>
      <span class="oc-combobox-icon" aria-hidden="true"><img class="oc-combobox-option-image" src="/img/samples/logo-company-1.svg" alt=""></span>
      <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="cb-catalog-customer-list" aria-autocomplete="list" aria-label="Customer" placeholder="Search customers" value="Company 1">
      <input type="hidden" name="customer_id" value="1">
      <div class="oc-combobox-list oc-combobox-list--panel">
        <ul class="oc-combobox-options" id="cb-catalog-customer-list" role="listbox" aria-label="Customer">
          <li class="oc-combobox-option oc-combobox-clear" role="option" tabindex="-1" data-value="" aria-selected="false">No customer</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="1" aria-selected="true"><img class="oc-combobox-option-image" src="/img/samples/logo-company-1.svg" alt=""><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">Company 1</span><span class="oc-combobox-option-description">info@company1.example</span></span></li>
          <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
        </ul>
        <div class="oc-combobox-footer"><a href="#catalog" tabindex="-1">Manage customers</a></div>
      </div>
    </div>
    <p class="oc-text-muted mh-0 mb-0 mt-0.7">This box scrolls; the list is not clipped.</p>
  </div>
  <div class="oc-combobox oc-combobox--ledger" data-oc-combobox>
    <span class="oc-combobox-icon" aria-hidden="true"></span>
    <input class="oc-input oc-combobox-input oc-input--ledger" type="text" role="combobox" aria-expanded="false" aria-controls="cb-catalog-unit" aria-autocomplete="list" aria-label="Unit" placeholder="Unit">
    <input type="hidden" name="unit" value="">
    <ul class="oc-combobox-list" id="cb-catalog-unit" role="listbox" aria-label="Unit">
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="piece" aria-selected="false"><span class="oc-combobox-option-emoji" aria-hidden="true">📦</span>Piece</li>
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="hour" aria-selected="false"><span class="oc-combobox-option-emoji" aria-hidden="true">⏱️</span>Hour</li>
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="day" aria-selected="false"><span class="oc-combobox-option-emoji" aria-hidden="true">📅</span>Day</li>
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="km" aria-selected="false"><span class="oc-combobox-option-emoji" aria-hidden="true">🚗</span>Kilometre</li>
      <li class="oc-combobox-option oc-combobox-custom" role="option" tabindex="-1" aria-selected="false" data-oc-custom-label="Use &quot;{query}&quot;" hidden></li>
      <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
    </ul>
  </div>
</div>
<script type="module">
// Answer the search event with the options; the query tells the script which question this answer belongs to.
document.getElementById("cb-catalog-customer").addEventListener("oc-combobox-search", async (e) => {
  const res = await fetch(`/customers/search?q=${encodeURIComponent(e.detail.query)}`);
  e.target.ocSetOptions(await res.json(), e.detail.query);
});
</script>
<script type="module" src="/js/oc-combobox.js"></script>
```

React:

```tsx
import { useRef, useState } from "react";
import { Combobox } from "@birdycom/omniaui-react";
import type { ComboboxOption } from "@birdycom/omniaui-react";

const company1 = { value: 1, label: "Company 1", description: "info@company1.example", image: "/img/samples/logo-company-1.svg" };
const units: ComboboxOption[] = [
  { value: "piece", label: "Piece", emoji: "📦" },
  { value: "hour", label: "Hour", emoji: "⏱️" },
  { value: "day", label: "Day", emoji: "📅" },
  { value: "km", label: "Kilometre", emoji: "🚗" },
];

export function InvoiceLine({ searchCustomers }: { searchCustomers: (query: string) => Promise<ComboboxOption[]> }) {
  const [customerId, setCustomerId] = useState<number | null>(1);
  const [results, setResults] = useState<ComboboxOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("");
  const asked = useRef("");

  // onSearch is debounced (searchDelay, 250 ms); keep only the answer to the latest question.
  const search = async (query: string) => {
    asked.current = query;
    setLoading(true);
    const found = await searchCustomers(query);
    if (asked.current === query) {
      setResults(found);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-2 w-full">
      <div className="p-0.7 round-theme border border-border border-dashed overflow-auto inline-size-cap-20 max-block-size-6.5">
        <Combobox
          label="Customer"
          placeholder="Search customers"
          name="customer_id"
          valueType="number"
          value={customerId}
          onChange={setCustomerId}
          options={results}
          onSearch={search}
          loading={loading}
          selected={company1}
          clearLabel="No customer"
          manageHref="/customers"
          manageLabel="Manage customers"
          portal
        />
        <p className="oc-text-muted mh-0 mb-0 mt-0.7">This box scrolls; the list is not clipped.</p>
      </div>
      <Combobox
        label="Unit"
        placeholder="Unit"
        name="unit"
        variant="ledger"
        options={units}
        value={unit}
        onChange={setUnit}
        allowCustomFromSearch
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcCombobox } from '@birdycom/omniaui-vue'
import type { ComboboxItem } from '@birdycom/omniaui-vue'

const props = defineProps<{ searchCustomers: (query: string) => Promise<ComboboxItem[]> }>()
const company1: ComboboxItem = { value: 1, label: 'Company 1', description: 'info@company1.example', image: '/img/samples/logo-company-1.svg' }
const units: ComboboxItem[] = [
  { value: 'piece', label: 'Piece', emoji: '📦' },
  { value: 'hour', label: 'Hour', emoji: '⏱️' },
  { value: 'day', label: 'Day', emoji: '📅' },
  { value: 'km', label: 'Kilometre', emoji: '🚗' },
]
const customerId = ref<number | null>(1)
const results = ref<ComboboxItem[]>([])
const loading = ref(false)
const unit = ref('')
let asked = ''

// @search is debounced (search-delay, 250 ms); keep only the answer to the latest question.
async function search(query: string) {
  asked = query
  loading.value = true
  const found = await props.searchCustomers(query)
  if (asked === query) {
    results.value = found
    loading.value = false
  }
}
</script>

<template>
  <div class="flex flex-wrap gap-2 w-full">
    <div class="p-0.7 round-theme border border-border border-dashed overflow-auto inline-size-cap-20 max-block-size-6.5">
      <OcCombobox
        v-model="customerId"
        value-type="number"
        :options="results"
        :loading="loading"
        :selected="company1"
        label="Customer"
        placeholder="Search customers"
        name="customer_id"
        clear-label="No customer"
        manage-href="/customers"
        manage-label="Manage customers"
        portal
        @search="search"
      />
      <p class="oc-text-muted mh-0 mb-0 mt-0.7">This box scrolls; the list is not clipped.</p>
    </div>
    <OcCombobox v-model="unit" :options="units" label="Unit" placeholder="Unit" name="unit" variant="ledger" allow-custom-from-search />
  </div>
</template>
```

Blade:

```blade
{{-- search-url: the script fetches /customers/search?q=... and expects JSON [{ value, label, description, image }] --}}
<div class="flex flex-wrap gap-2 w-full">
    <div class="p-0.7 round-theme border border-border border-dashed overflow-auto inline-size-cap-20 max-block-size-6.5">
        <x-oc::combobox
            name="customer_id"
            label="Customer"
            placeholder="Search customers"
            value-type="number"
            search-url="/customers/search?q="
            value="1"
            :selected="['value' => 1, 'label' => 'Company 1', 'description' => 'info@company1.example', 'image' => '/img/samples/logo-company-1.svg']"
            :options="[]"
            clear-label="No customer"
            manage-href="/customers"
            manage-label="Manage customers"
            portal
        />
        <p class="oc-text-muted mh-0 mb-0 mt-0.7">This box scrolls; the list is not clipped.</p>
    </div>
    <x-oc::combobox name="unit" label="Unit" placeholder="Unit" variant="ledger" allow-custom-from-search :options="[
        'piece' => ['label' => 'Piece', 'emoji' => '📦'],
        'hour' => ['label' => 'Hour', 'emoji' => '⏱️'],
        'day' => ['label' => 'Day', 'emoji' => '📅'],
        'km' => ['label' => 'Kilometre', 'emoji' => '🚗'],
    ]" />
</div>
<script type="module" src="/js/oc-combobox.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Renderless;
use Livewire\Component;

class InvoiceLine extends Component
{
    public ?int $customerId = 1;

    public string $unit = '';

    public array $units = [
        'piece' => ['label' => 'Piece', 'emoji' => '📦'],
        'hour' => ['label' => 'Hour', 'emoji' => '⏱️'],
        'day' => ['label' => 'Day', 'emoji' => '📅'],
        'km' => ['label' => 'Kilometre', 'emoji' => '🚗'],
    ];

    /** Called by x-oc::wire.combobox while you type; the returned list becomes the options (no re-render needed). */
    #[Renderless]
    public function searchCustomers(string $query): array
    {
        // In your app: Customer::where('name', 'like', "%{$query}%")->limit(20)->get()->map(...)
        return collect(range(1, 4))
            ->map(fn ($n) => ['value' => $n, 'label' => "Company {$n}", 'description' => "info@company{$n}.example", 'image' => "/img/samples/logo-company-{$n}.svg"])
            ->filter(fn ($c) => str_contains(strtolower($c['label'].' '.$c['description']), strtolower($query)))
            ->values()
            ->all();
    }

    public function render()
    {
        return view('livewire.invoice-line');
    }
}

{{-- resources/views/livewire/invoice-line.blade.php --}}
<div class="flex flex-wrap gap-2 w-full">
    <div class="p-0.7 round-theme border border-border border-dashed overflow-auto inline-size-cap-20 max-block-size-6.5">
        {{-- model: the property that gets the choice (like wire:model.live); search: the method above --}}
        <x-oc::wire.combobox
            model="customerId"
            value-type="number"
            search="searchCustomers"
            :value="$customerId"
            :selected="['value' => 1, 'label' => 'Company 1', 'description' => 'info@company1.example', 'image' => '/img/samples/logo-company-1.svg']"
            :options="[]"
            label="Customer"
            placeholder="Search customers"
            clear-label="No customer"
            manage-href="/customers"
            manage-label="Manage customers"
            empty="No results"
            portal
        />
        <p class="oc-text-muted mh-0 mb-0 mt-0.7">This box scrolls; the list is not clipped.</p>
    </div>
    <x-oc::wire.combobox
        model="unit"
        :value="$unit"
        :options="$units"
        label="Unit"
        placeholder="Unit"
        variant="ledger"
        allow-custom-from-search
        empty="No results"
    />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-2 w-full">
      <div class="p-0.7 round-theme border border-border border-dashed overflow-auto inline-size-cap-20 max-block-size-6.5">
        <div class="oc-combobox oc-combobox--full" id="cb-catalog-customer" data-oc-combobox data-oc-search="event" data-oc-value-type="number" data-oc-portal>
          <span class="oc-combobox-icon" aria-hidden="true"><img class="oc-combobox-option-image" src="/img/samples/logo-company-1.svg" alt=""></span>
          <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="cb-catalog-customer-list" aria-autocomplete="list" aria-label="Customer" placeholder="Search customers" value="Company 1">
          <input type="hidden" name="customer_id" value="1">
          <div class="oc-combobox-list oc-combobox-list--panel">
            <ul class="oc-combobox-options" id="cb-catalog-customer-list" role="listbox" aria-label="Customer">
              <li class="oc-combobox-option oc-combobox-clear" role="option" tabindex="-1" data-value="" aria-selected="false">No customer</li>
              <li class="oc-combobox-option" role="option" tabindex="-1" data-value="1" aria-selected="true"><img class="oc-combobox-option-image" src="/img/samples/logo-company-1.svg" alt=""><span class="oc-combobox-option-text"><span class="oc-combobox-option-label">Company 1</span><span class="oc-combobox-option-description">info@company1.example</span></span></li>
              <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
            </ul>
            <div class="oc-combobox-footer"><a href="#catalog" tabindex="-1">Manage customers</a></div>
          </div>
        </div>
        <p class="oc-text-muted mh-0 mb-0 mt-0.7">This box scrolls; the list is not clipped.</p>
      </div>
      <div class="oc-combobox oc-combobox--ledger" data-oc-combobox>
        <span class="oc-combobox-icon" aria-hidden="true"></span>
        <input class="oc-input oc-combobox-input oc-input--ledger" type="text" role="combobox" aria-expanded="false" aria-controls="cb-catalog-unit" aria-autocomplete="list" aria-label="Unit" placeholder="Unit">
        <input type="hidden" name="unit" value="">
        <ul class="oc-combobox-list" id="cb-catalog-unit" role="listbox" aria-label="Unit">
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="piece" aria-selected="false"><span class="oc-combobox-option-emoji" aria-hidden="true">📦</span>Piece</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="hour" aria-selected="false"><span class="oc-combobox-option-emoji" aria-hidden="true">⏱️</span>Hour</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="day" aria-selected="false"><span class="oc-combobox-option-emoji" aria-hidden="true">📅</span>Day</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="km" aria-selected="false"><span class="oc-combobox-option-emoji" aria-hidden="true">🚗</span>Kilometre</li>
          <li class="oc-combobox-option oc-combobox-custom" role="option" tabindex="-1" aria-selected="false" data-oc-custom-label="Use &quot;{query}&quot;" hidden></li>
          <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
        </ul>
      </div>
    </div>
    <script type="module">
    // Answer the search event with the options; the query tells the script which question this answer belongs to.
    document.getElementById("cb-catalog-customer").addEventListener("oc-combobox-search", async (e) => {
      const res = await fetch(`/customers/search?q=$${encodeURIComponent(e.detail.query)}`);
      e.target.ocSetOptions(await res.json(), e.detail.query);
    });
    </script>
    <script type="module" src="/js/oc-combobox.js"></script>
    """
}
```

### In a dialog, sheet or drawer

A modal dialog makes everything outside it inert, so a list that moved to `document.body` could not be clicked. Where the browser has popovers, `portal` now keeps the list inside the combobox as `popover="manual"` and shows it in the top layer: above the dialog, fixed under the field, and not cut off by the scrolling dialog body or moved by the sliding sheet panel. Blur and Esc close it (a manual popover has no light dismiss); a press in the list keeps the focus in the field. Older browsers keep the `document.body` list. Dropdowns, popovers and tooltips work in the same dialog. Nothing changes in your markup: `data-oc-portal`, React and Vue `portal`, Blade `portal`.

#### Combobox - in a dialog

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-cb-dialog">New invoice</button>
<dialog class="oc-modal" id="oc-cb-dialog" closedby="any" aria-labelledby="oc-cb-dialog-title">
  <div class="oc-modal-content">
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="oc-cb-dialog-title">New invoice</h2>
      <p class="oc-modal-description">For Company 1.</p>
    </div>
    <div class="oc-modal-body">
      <label class="oc-field-label" for="oc-cb-dialog-input">Customer</label>
      <div class="oc-combobox oc-combobox--full" data-oc-combobox="" data-oc-portal="">
        <input class="oc-input oc-combobox-input" id="oc-cb-dialog-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-dialog-list" aria-autocomplete="list" placeholder="Choose a customer">
        <ul class="oc-combobox-list" id="oc-cb-dialog-list" role="listbox" aria-label="Customers">
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="1">Customer 1</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="2">Customer 2</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="3">Customer 3</li>
          <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
        </ul>
      </div>
    </div>
    <div class="oc-modal-footer">
      <button class="oc-btn oc-btn--outline oc-btn--icon oc-tooltip" type="button" data-tooltip="More options" aria-label="More options" popovertarget="oc-cb-dialog-menu"><span aria-hidden="true">⋯</span></button>
      <div class="oc-dropdown-menu" id="oc-cb-dialog-menu" data-side="top" data-align="start" popover="">
        <button class="oc-dropdown-item" type="button">Save as draft</button>
        <button class="oc-dropdown-item" type="button">Duplicate last invoice</button>
      </div>
      <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-cb-dialog">Cancel</button>
      <button class="oc-btn" type="button" command="close" commandfor="oc-cb-dialog">Create</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import { Button, Combobox, Dropdown, DropdownItem, Modal, ModalClose, Tooltip, Webicon } from "@birdycom/omniaui-react";

const customers = [
  { value: 1, label: "Customer 1" },
  { value: 2, label: "Customer 2" },
  { value: 3, label: "Customer 3" },
];

export function Example() {
  const [open, setOpen] = useState(false);
  const [customer, setCustomer] = useState<number | null>(null);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>New invoice</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="New invoice"
        description="For Company 1."
        footer={<>
          <Dropdown
            side="top"
            triggerAsChild
            trigger={<Tooltip content="More options" asChild><Button variant="outline" icon aria-label="More options"><Webicon name="mdi:dots-horizontal" /></Button></Tooltip>}
          >
            <DropdownItem>Save as draft</DropdownItem>
            <DropdownItem>Duplicate last invoice</DropdownItem>
          </Dropdown>
          <ModalClose variant="outline">Cancel</ModalClose>
          <Button onClick={() => setOpen(false)}>Create</Button>
        </>}
      >
        <Combobox valueType="number" value={customer} onChange={setCustomer} options={customers} label="Customer" placeholder="Choose a customer" portal />
      </Modal>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcButton, OcCombobox, OcDropdown, OcDropdownItem, OcModal, OcTooltip, OcWebicon } from '@birdycom/omniaui-vue'

const open = ref(false)
const customer = ref<number | null>(null)
const customers = [
  { value: 1, label: 'Customer 1' },
  { value: 2, label: 'Customer 2' },
  { value: 3, label: 'Customer 3' },
]
</script>

<template>
  <OcButton variant="outline" @click="open = true">New invoice</OcButton>
  <OcModal v-model:open="open" title="New invoice" description="For Company 1.">
    <OcCombobox v-model="customer" value-type="number" :options="customers" label="Customer" placeholder="Choose a customer" portal />
    <template #footer>
      <OcDropdown side="top" trigger-as-child>
        <template #trigger>
          <OcTooltip text="More options" as-child>
            <OcButton variant="outline" icon aria-label="More options"><OcWebicon name="mdi:dots-horizontal" /></OcButton>
          </OcTooltip>
        </template>
        <OcDropdownItem>Save as draft</OcDropdownItem>
        <OcDropdownItem>Duplicate last invoice</OcDropdownItem>
      </OcDropdown>
      <OcButton variant="outline" @click="open = false">Cancel</OcButton>
      <OcButton @click="open = false">Create</OcButton>
    </template>
  </OcModal>
</template>
```

Blade:

```blade
<x-oc::modal id="oc-cb-dialog" title="New invoice" description="For Company 1.">
    <x-slot:trigger>
        <x-oc::button variant="outline" command="show-modal" commandfor="oc-cb-dialog">New invoice</x-oc::button>
    </x-slot:trigger>
    <x-oc::combobox name="customer" label="Customer" placeholder="Choose a customer" portal :options="[
        ['value' => 1, 'label' => 'Customer 1'],
        ['value' => 2, 'label' => 'Customer 2'],
        ['value' => 3, 'label' => 'Customer 3'],
    ]" />
    <x-slot:footer>
        <x-oc::dropdown id="oc-cb-dialog-menu" side="top">
            <x-slot:trigger>
                <x-oc::tooltip as="button" type="button" class="oc-btn oc-btn--outline oc-btn--icon" text="More options" aria-label="More options" popovertarget="oc-cb-dialog-menu"><x-oc::webicon name="mdi:dots-horizontal" /></x-oc::tooltip>
            </x-slot:trigger>
            <x-oc::dropdown.item>Save as draft</x-oc::dropdown.item>
            <x-oc::dropdown.item>Duplicate last invoice</x-oc::dropdown.item>
        </x-oc::dropdown>
        <x-oc::button variant="outline" command="close" commandfor="oc-cb-dialog">Cancel</x-oc::button>
        <x-oc::button command="close" commandfor="oc-cb-dialog">Create</x-oc::button>
    </x-slot:footer>
</x-oc::modal>
{{-- Typing, arrow keys and Enter: oc-combobox.js (npx omniaui copy-js combobox) --}}
<script type="module" src="/js/oc-combobox.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class NewInvoice extends Component
{
    public bool $invoiceOpen = false;

    public ?int $customerId = null;

    public function create(): void
    {
        // create the invoice for $this->customerId
        $this->invoiceOpen = false;
    }

    public function render()
    {
        return view('livewire.new-invoice', ['customers' => [
            ['value' => 1, 'label' => 'Customer 1'],
            ['value' => 2, 'label' => 'Customer 2'],
            ['value' => 3, 'label' => 'Customer 3'],
        ]]);
    }
}

{{-- resources/views/livewire/new-invoice.blade.php --}}
<div>
    <x-oc::button variant="outline" wire:click="$set('invoiceOpen', true)">New invoice</x-oc::button>
    <x-oc::wire.modal model="invoiceOpen" title="New invoice" description="For Company 1.">
        <x-oc::wire.combobox model="customerId" value-type="number" :value="$customerId" :options="$customers" label="Customer" placeholder="Choose a customer" portal />
        <x-slot:footer>
            <x-oc::button variant="outline" wire:click="$set('invoiceOpen', false)">Cancel</x-oc::button>
            <x-oc::button wire:click="create">Create</x-oc::button>
        </x-slot:footer>
    </x-oc::wire.modal>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-cb-dialog">New invoice</button>
    <dialog class="oc-modal" id="oc-cb-dialog" closedby="any" aria-labelledby="oc-cb-dialog-title">
      <div class="oc-modal-content">
        <div class="oc-modal-header">
          <h2 class="oc-modal-title" id="oc-cb-dialog-title">New invoice</h2>
          <p class="oc-modal-description">For Company 1.</p>
        </div>
        <div class="oc-modal-body">
          <label class="oc-field-label" for="oc-cb-dialog-input">Customer</label>
          <div class="oc-combobox oc-combobox--full" data-oc-combobox="" data-oc-portal="">
            <input class="oc-input oc-combobox-input" id="oc-cb-dialog-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-dialog-list" aria-autocomplete="list" placeholder="Choose a customer">
            <ul class="oc-combobox-list" id="oc-cb-dialog-list" role="listbox" aria-label="Customers">
              <li class="oc-combobox-option" role="option" tabindex="-1" data-value="1">Customer 1</li>
              <li class="oc-combobox-option" role="option" tabindex="-1" data-value="2">Customer 2</li>
              <li class="oc-combobox-option" role="option" tabindex="-1" data-value="3">Customer 3</li>
              <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
            </ul>
          </div>
        </div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline oc-btn--icon oc-tooltip" type="button" data-tooltip="More options" aria-label="More options" popovertarget="oc-cb-dialog-menu"><span aria-hidden="true">⋯</span></button>
          <div class="oc-dropdown-menu" id="oc-cb-dialog-menu" data-side="top" data-align="start" popover="">
            <button class="oc-dropdown-item" type="button">Save as draft</button>
            <button class="oc-dropdown-item" type="button">Duplicate last invoice</button>
          </div>
          <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-cb-dialog">Cancel</button>
          <button class="oc-btn" type="button" command="close" commandfor="oc-cb-dialog">Create</button>
        </div>
      </div>
    </dialog>
    """
}
```

### In a header bar: ghost, header size, icon only

A combobox in an app header (a workspace, a language, a view) should not look like a form field. `triggerVariant="ghost"` (`.oc-combobox--ghost`) drops the border, the shadow and the margin: muted text that gets fuller on hover and focus, with a light background (tinted with `data-module` when there is one; the focus ring is an outline in that colour). `size="header"` (`.oc-combobox--header`) makes it compact: 36px high and as wide as its label, between 6.5rem and 14rem, with the label cut off with an ellipsis; the default `size="full"` fills its box. `iconOnly` (with `size="header"`, `.oc-combobox--icon-only`) is a square 36x36 button without label or chevron. It shows `triggerLabel` (a short code such as "NL", `.oc-combobox-code`), else the icon, image or emoji of the chosen option, else a dots icon. While you type in it (0.18.0), the field opens towards the start over its neighbours and shows the query and the caret (`[data-typing]`); it closes again when you choose or leave it. Give an icon-only trigger a name with `triggerAriaLabel` (or `label`). A header combobox puts its list in `document.body` (`portal`, on by default with `size="header"`), at least 12rem wide, so the bar does not cut it off. It works with `variant="ledger"` too.

#### Combobox - in a header bar

HTML:

```html
<div class="flex flex-wrap align-items-center gap-2 w-full round-theme border border-solid border-border pv-0.3 ph-0.7 bg-card">
  <strong class="font-0.8 m-inline-end-auto">Invoices</strong>
  <div class="oc-combobox oc-combobox--ghost oc-combobox--header" data-oc-combobox data-oc-portal>
    <span class="oc-combobox-icon" aria-hidden="true"><iconify-icon icon="mdi:domain" aria-hidden="true"></iconify-icon></span>
    <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-workspace" aria-autocomplete="list" aria-label="Workspace" value="Company 1">
    <ul class="oc-combobox-list" id="oc-cb-workspace" role="listbox" aria-label="Workspaces">
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="c1" aria-selected="true"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:domain" aria-hidden="true"></iconify-icon></span>Company 1</li>
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="c2"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:domain" aria-hidden="true"></iconify-icon></span>Company 2 with a long trading name</li>
      <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
    </ul>
  </div>
  <div class="oc-combobox oc-combobox--ghost oc-combobox--header oc-combobox--icon-only" data-oc-combobox data-oc-portal>
    <span class="oc-combobox-icon" aria-hidden="true" data-oc-fixed><span class="oc-combobox-code">NL</span></span>
    <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-lang" aria-autocomplete="list" aria-label="Language" value="Nederlands">
    <ul class="oc-combobox-list" id="oc-cb-lang" role="listbox" aria-label="Languages">
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="nl" aria-selected="true"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:nl-4x3" aria-hidden="true"></iconify-icon></span>Nederlands</li>
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="fr"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:fr-4x3" aria-hidden="true"></iconify-icon></span>Français</li>
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="en"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="flag:gb-4x3" aria-hidden="true"></iconify-icon></span>English</li>
      <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
    </ul>
  </div>
  <div class="oc-combobox oc-combobox--ghost oc-combobox--header oc-combobox--icon-only" data-oc-combobox data-oc-portal>
    <span class="oc-combobox-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-webicon="mdi:dots-horizontal"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg></span>
    <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-view" aria-autocomplete="list" aria-label="View">
    <ul class="oc-combobox-list" id="oc-cb-view" role="listbox" aria-label="Views">
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="list"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:format-list-bulleted" aria-hidden="true"></iconify-icon></span>List</li>
      <li class="oc-combobox-option" role="option" tabindex="-1" data-value="board"><span class="oc-combobox-option-icon" aria-hidden="true"><iconify-icon icon="mdi:view-column-outline" aria-hidden="true"></iconify-icon></span>Board</li>
      <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
    </ul>
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { Combobox } from "@birdycom/omniaui-react";

const workspaces = [
  { value: "c1", label: "Company 1", icon: "mdi:domain" },
  { value: "c2", label: "Company 2 with a long trading name", icon: "mdi:domain" },
];
const languages = [
  { value: "nl", label: "Nederlands", icon: "flag:nl-4x3" },
  { value: "fr", label: "Français", icon: "flag:fr-4x3" },
  { value: "en", label: "English", icon: "flag:gb-4x3" },
];

export function Example() {
  const [workspace, setWorkspace] = useState("c1");
  const [lang, setLang] = useState("nl");
  return (
    <header className="flex align-items-center gap-2">
      <strong className="mr-auto">Invoices</strong>
      <Combobox triggerVariant="ghost" size="header" label="Workspace" options={workspaces} value={workspace} onChange={setWorkspace} />
      <Combobox triggerVariant="ghost" size="header" iconOnly triggerLabel={lang} triggerAriaLabel="Language"
        label="Languages" options={languages} value={lang} onChange={setLang} />
    </header>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcCombobox } from '@birdycom/omniaui-vue'

const workspaces = [
  { value: 'c1', label: 'Company 1', icon: 'mdi:domain' },
  { value: 'c2', label: 'Company 2 with a long trading name', icon: 'mdi:domain' },
]
const languages = [
  { value: 'nl', label: 'Nederlands', icon: 'flag:nl-4x3' },
  { value: 'fr', label: 'Français', icon: 'flag:fr-4x3' },
  { value: 'en', label: 'English', icon: 'flag:gb-4x3' },
]
const workspace = ref('c1')
const lang = ref('nl')
</script>

<template>
  <header class="flex align-items-center gap-2">
    <strong class="mr-auto">Invoices</strong>
    <OcCombobox v-model="workspace" trigger-variant="ghost" size="header" label="Workspace" :options="workspaces" />
    <OcCombobox v-model="lang" trigger-variant="ghost" size="header" icon-only :trigger-label="lang" trigger-aria-label="Language"
      label="Languages" :options="languages" />
  </header>
</template>
```

Blade:

```blade
<header class="flex align-items-center gap-2">
    <strong class="mr-auto">Invoices</strong>
    <x-oc::combobox trigger-variant="ghost" size="header" label="Workspace" value="c1" :options="[
        'c1' => ['label' => 'Company 1', 'icon' => 'mdi:domain'],
        'c2' => ['label' => 'Company 2 with a long trading name', 'icon' => 'mdi:domain'],
    ]" />
    <x-oc::combobox trigger-variant="ghost" size="header" icon-only trigger-label="NL" trigger-aria-label="Language"
        label="Languages" value="nl" :options="[
            'nl' => ['label' => 'Nederlands', 'icon' => 'flag:nl-4x3'],
            'fr' => ['label' => 'Français', 'icon' => 'flag:fr-4x3'],
            'en' => ['label' => 'English', 'icon' => 'flag:gb-4x3'],
        ]" />
</header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeaderLanguage extends Component
{
    public string $lang = 'nl';

    public array $languages = [
        'nl' => ['label' => 'Nederlands', 'icon' => 'flag:nl-4x3'],
        'fr' => ['label' => 'Français', 'icon' => 'flag:fr-4x3'],
        'en' => ['label' => 'English', 'icon' => 'flag:gb-4x3'],
    ];

    public function render()
    {
        return view('livewire.header-language');
    }
}

{{-- resources/views/livewire/header-language.blade.php --}}
{{-- wire:key with the value: the code in the button follows the property after a choice --}}
<div>
    <x-oc::wire.combobox model="lang" :value="$lang" :options="$languages" wire:key="lang-{{ $lang }}"
        trigger-variant="ghost" size="header" icon-only :trigger-label="$lang" trigger-aria-label="Language" label="Languages" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/flag -p @iconify-json/mdi omniaui webicons flag:fr-4x3 flag:gb-4x3 flag:nl-4x3 mdi:domain mdi:format-list-bulleted mdi:view-column-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap align-items-center gap-2 w-full round-theme border border-solid border-border pv-0.3 ph-0.7 bg-card">
      <strong class="font-0.8 m-inline-end-auto">Invoices</strong>
      <div class="oc-combobox oc-combobox--ghost oc-combobox--header" data-oc-combobox data-oc-portal>
        <span class="oc-combobox-icon" aria-hidden="true">${my_app.icons.webicon("mdi:domain")}</span>
        <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-workspace" aria-autocomplete="list" aria-label="Workspace" value="Company 1">
        <ul class="oc-combobox-list" id="oc-cb-workspace" role="listbox" aria-label="Workspaces">
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="c1" aria-selected="true"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:domain")}</span>Company 1</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="c2"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:domain")}</span>Company 2 with a long trading name</li>
          <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
        </ul>
      </div>
      <div class="oc-combobox oc-combobox--ghost oc-combobox--header oc-combobox--icon-only" data-oc-combobox data-oc-portal>
        <span class="oc-combobox-icon" aria-hidden="true" data-oc-fixed><span class="oc-combobox-code">NL</span></span>
        <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-lang" aria-autocomplete="list" aria-label="Language" value="Nederlands">
        <ul class="oc-combobox-list" id="oc-cb-lang" role="listbox" aria-label="Languages">
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="nl" aria-selected="true"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:nl-4x3")}</span>Nederlands</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="fr"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:fr-4x3")}</span>Français</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="en"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("flag:gb-4x3")}</span>English</li>
          <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
        </ul>
      </div>
      <div class="oc-combobox oc-combobox--ghost oc-combobox--header oc-combobox--icon-only" data-oc-combobox data-oc-portal>
        <span class="oc-combobox-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-webicon="mdi:dots-horizontal"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg></span>
        <input class="oc-input oc-combobox-input" type="text" role="combobox" aria-expanded="false" aria-controls="oc-cb-view" aria-autocomplete="list" aria-label="View">
        <ul class="oc-combobox-list" id="oc-cb-view" role="listbox" aria-label="Views">
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="list"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:format-list-bulleted")}</span>List</li>
          <li class="oc-combobox-option" role="option" tabindex="-1" data-value="board"><span class="oc-combobox-option-icon" aria-hidden="true">${my_app.icons.webicon("mdi:view-column-outline")}</span>Board</li>
          <li class="oc-combobox-empty" role="presentation" hidden>No results</li>
        </ul>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-combobox` | Wrapper |
| `.oc-combobox-input` | Input end padding for the chevron |
| `.oc-combobox-list` | Listbox panel |
| `.oc-combobox-option` | Option; [aria-selected], [data-active] |
| `.oc-combobox-group / -empty` | Heading and empty state |
| `.oc-combobox-option-icon` | Icon in front of an option (svg, `iconify-icon` or img, 1.125rem: `--oc-combobox-icon`). Options without one line up with the others |
| `.oc-combobox-icon` | First child of the wrapper: the icon of the chosen value in the field, at the same start as the option icons |
| `[data-oc-combobox]` | Turns on `oc-combobox.js`: filter while typing, arrow keys, Enter, Esc; `data-value` per option, a hidden input gets the value; event `oc-combobox-change` `{ value, label, custom }` |
| `.oc-combobox-option-text` > `-label` + `-description` | Two-line option: the label and a muted description under it (0.17.0) |
| `.oc-combobox-option-image` / `-emoji` | An `<img alt="">` or an emoji in the icon column; also in the field for the chosen value (0.17.0) |
| `.oc-combobox-clear` | First row (`data-value=""`) that clears the choice (0.17.0) |
| `.oc-combobox-custom` | Row that takes what was typed when nothing matches exactly; text from `data-oc-custom-label` (`Use "{query}"`) (0.17.0) |
| `.oc-combobox-loading` | Loading row while results are on their way; the listbox gets `aria-busy="true"` (0.17.0) |
| `.oc-combobox-list--panel` > `.oc-combobox-options` + `.oc-combobox-footer` | Popup with a footer: the listbox scrolls, the footer link (manage) stays under it, outside the listbox (0.17.0) |
| `.oc-combobox-list--portal` | The floating list, `position: fixed` under the field; shown with `[data-open=""]` on the list (0.17.0). 0.18.0: with `[popover="manual"]` it stays inside `.oc-combobox` and is shown in the top layer (works inside a modal dialog, sheet or drawer); older browsers get it in `document.body`. |
| `.oc-combobox--ledger` | Compact ledger look; the input gets `.oc-input--ledger`. `data-module` sets the module colour (0.17.0) |
| `data-oc-search="event"` / `data-oc-search-url` | Server search (debounced by `data-oc-search-delay`, 250 ms): no local filter. `event` fires `oc-combobox-search` `{ query }`, answer with `el.ocSetOptions(items, query)`; a URL is fetched (`url + query`, JSON `[{ value, label, description, icon, image, emoji }]`) and an older answer is dropped (0.17.0) |
| `.oc-combobox--ghost` | A trigger for a header bar: no border, shadow or margin, muted text, fuller with a light background on hover and focus; focus outline in the module colour |
| `.oc-combobox--header` | Compact: 36px high, as wide as the label between 6.5rem and 14rem (`field-sizing: content`), ellipsis |
| `.oc-combobox--icon-only` + `.oc-combobox-code` | With `--header`: a square 36x36 trigger without label or chevron; the icon slot shows a code, the chosen icon or a dots icon. `data-oc-fixed` on the slot keeps the code when `oc-combobox.js` changes the choice |
| `data-oc-portal` | The list floats above everything so a scrolling or clipping parent cannot cut it off (0.17.0). 0.18.0: the script makes it a manual popover in the top layer where the browser has popovers (closed on blur and Esc), else it moves it to `document.body` while open. |
| CSS anchor positioning (0.18.0) | Where the browser has it, CSS places the portal list in the top layer: `anchor-scope` on `.oc-combobox`, `anchor-name` on the field, `position-area: block-end span-inline-end`, at least 12rem wide (`anchor-size(width)`), flipped with `position-try-fallbacks` when there is no room. No script and no style on the list in Chrome / Edge 131, Firefox 147 and Safari 26 and newer. Older browsers use the script (it measures the field); for the user nothing changes. |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `visibility` | Hides the list while keeping the fade transition |
| `translate` | Slide-in of the list |
| `:has()` | Options without an icon line up with the labels of options with one; the field makes room for the icon |
| `anchor-scope`, `anchor-name`, `position-area`, `position-try-fallbacks`, `anchor-size()` | 0.18.0: the portal list in the top layer follows its field without a script (Chrome / Edge 131, Firefox 147, Safari 26); older browsers use the script |

### Anatomy

- **Input**the existing`.oc-input`with extra end padding for the chevron.
- **List**absolutely positioned under the field; hidden with`visibility`/`opacity`so it can fade, shown on`:focus-within`or`[data-open]`(use`data-open="false"`to force it closed after a choice).
- **Options**need`tabindex="-1"`so clicking one keeps focus inside the wrapper and the list does not close before the click lands.

### Accessibility and keyboard

### Accessibility

- Follow the ARIA combobox pattern:`role="combobox"`on the input,`aria-expanded`,`aria-controls`and`aria-activedescendant`pointing at the active option.
- The wrapper must filter the list, move`[data-active]`/`aria-activedescendant`with the arrow keys, set`aria-selected`and write the chosen label into the input.
- Catalog mode: the listbox gets`aria-busy="true"`while results load; the clear and custom rows have`role="option"`; the manage link sits in a footer outside the`role="listbox"`, so the listbox only holds options.
- If you only need to pick one value from a short list, a native[select](./native-select.md)is simpler and more accessible.

### Keyboard

- ↓/↑move the active option,Enterselects,Esccloses,Home/Endjump (implemented by the wrappers and`oc-combobox.js`).
- The clear row and the "use what I typed" row are options too: the arrow keys reach them andEnterchooses them.

## Framework wrappers

The wrappers filter, move with the keyboard and set `aria-selected`, `aria-activedescendant` and `aria-expanded` themselves. `options` is a list of `{ value, label, icon?, description?, image?, emoji?, disabled? }`; `icon` is a webicon name (`mdi:…`, `flag:…`) or, in React, any node. `name` adds a hidden input for forms. Catalog mode (0.17.0): `valueType="number"`, `onSearch` (Vue `@search`) + `searchDelay` + `loading` + `selected`, `clearLabel`, `manageHref` / `manageLabel` / `onManage`, `allowCustomFromSearch` + `customLabel` + `onCustom`, `portal`, `variant="ledger"`, `module`. Livewire: `<x-oc::wire.combobox model="customerId" search="searchCustomers">` sets the property and asks a component method for the results.

```html
<!-- React -->
<Combobox options={options} value={value} onChange={setValue} label="Framework" placeholder="Select framework…" />
<!-- Vue -->
<OcCombobox v-model="value" :options="options" label="Framework" placeholder="Select framework…" />
<!-- Laravel Blade (+ /js/oc-combobox.js) -->
<x-oc::combobox name="framework" label="Framework" :options="['astro' => 'Astro', 'laravel' => 'Laravel']" value="laravel" />
```

React and Vue tell you when the list opens and closes (`onSearchOpen` / `onSearchClose`; Vue: `@search-open` / `@search-close`) and hand over text that was typed but not chosen when the user leaves the field (`onCommitTypedText(text)`; Vue: `@commit-typed-text`), for a free-text value. A choice keeps the focus in the field, so the next Tab starts from it.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/combobox.json` (also in the npm package).

### React

#### `<Combobox>`

`.oc-combobox`: a field with a filtered list of options, optionally with an icon per option.

| Prop | Type | Description |
| --- | --- | --- |
| `valueType` | `"string"` |  |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `options` _required_ | `ComboboxOption[]` |  |
| `label` | `string` | Accessible name of the field and the list (default "Choose"). |
| `icon` | `ReactNode` | Icon in the field while nothing is chosen (only drawn when the options have icons or this is set). |
| `emptyText` | `ReactNode` | Text when nothing matches (default "No results"). |
| `wrapperClassName` | `string` | Class for the wrapper (`className` goes to the input). |
| `onSearch` | `(query: string) => void` | Server search: called (debounced) with what is typed; the list is not filtered locally, pass the results as `options`. |
| `onSearchOpen` | `() => void` | 0.19.2: the list opened. |
| `onSearchClose` | `() => void` | 0.19.2: the list closed (a choice, Escape or leaving the field). |
| `onCommitTypedText` | `(text: string) => void` | 0.19.2: the user left the field (Tab, click elsewhere) with typed text that was not chosen: take it over as you like (a free-text value). Not called after a choice or when nothing was typed. |
| `searchDelay` | `number` | Delay before onSearch in ms (default 250). |
| `loading` | `boolean` | Results are on their way: a loading row and aria-busy on the list. |
| `loadingText` | `ReactNode` | Text of the loading row (default "Loading..."). |
| `selected` | `ComboboxOption \| null` | The chosen option when it is not in `options` (server search): gives the field its label and icon. |
| `clearLabel` | `string` | A first row that clears the choice (`.oc-combobox-clear`), with this text. |
| `manageHref` | `string` | A manage link in a footer under the list (`.oc-combobox-footer`). |
| `manageLabel` | `ReactNode` | Text of the manage link (default "Manage"). |
| `onManage` | `() => void` | Called when the manage link is used (with or without manageHref). |
| `allowCustomFromSearch` | `boolean` | Offer what was typed as a choice when no option matches exactly (`.oc-combobox-custom`). |
| `customLabel` | `string` | Text of that row; {query} is replaced (default 'Use "{query}"'). |
| `onCustom` | `(query: string) => void` | Called with the typed text when the custom row is chosen (in string mode onChange gets it too). |
| `portal` | `boolean` | Float the list (fixed under the field) so a scrolling or clipping parent cannot cut it off. 0.18.0: shown in the top layer (popover="manual") where the browser has popovers, so it works inside a modal Dialog, Sheet or Drawer; otherwise rendered in document.body. |
| `variant` | `"ledger"` | Compact bookkeeping look (`oc-combobox--ledger`). |
| `columns` | `boolean` | Two columns in the list: the label (a code) on a fixed width, the description beside it (`oc-combobox--columns`, 0.19.1). |
| `module` | `string` | Module colour name: sets `data-module`. |
| `triggerVariant` | `"default" \| "ghost"` | 0.17.2: `ghost` = a trigger for a header bar (`oc-combobox--ghost`): no border, shadow or margin, muted text that gets fuller on hover, with a light background. |
| `size` | `"full" \| "header"` | 0.17.2: `full` (default) fills its box; `header` is compact (`oc-combobox--header`): 36px high, as wide as its label (6.5rem to 14rem). A header combobox renders its list in document.body unless `portal={false}`. |
| `iconOnly` | `boolean` | 0.17.2, with size="header": a square 36x36 button without label or chevron (`oc-combobox--icon-only`). It shows `triggerLabel`, else the icon, image or emoji of the chosen option, else a dots icon. Give it a `triggerAriaLabel`. |
| `triggerLabel` | `string` | 0.17.2: a short code shown in an icon-only trigger ("NL", "EUR"). |
| `triggerAriaLabel` | `string` | 0.17.2: aria-label of the field (default: `label`). Needed for an icon-only trigger. |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size">`.

### Vue

#### `<OcCombobox>`

Combobox: an input with a filtered listbox. v-model = chosen value. Typing filters, arrow keys move the active option, Enter or a click chooses, Escape closes. `icon` per option (a webicon name such as "mdi:github" or "flag:nl-4x3") draws an icon in front of the option and of the chosen value. Slot `option` (scoped: { option }) replaces a label. Same markup as packages/ui/snippets/combobox.html. Catalog mode (0.17.0, all optional): valueType="number" (v-model gets numbers; the clear row gives null), `@search` (debounced by searchDelay; no local filter, pass the results as options) + `loading` + `selected` (the chosen option when it is not in options), `clearLabel` (first row that clears), `manageHref` / `manageLabel` / `@manage` (footer link outside the listbox), `allowCustomFromSearch` + `customLabel` + `@custom` (take what was typed), `portal` (floating list; 0.18.0: in the top layer as popover="manual" where the browser has popovers, so it works inside a modal OcDialog, OcSheet or OcDrawer; otherwise teleported to document.body), options with `description`, `image` or `emoji`, `variant="ledger"`, `columns` (0.19.1: two columns in the list: the label (a code) on a fixed width, the description beside it), `module`. Header trigger (0.17.2): trigger-variant="ghost" (no border, shadow or margin; muted text, fuller on hover with a light background), size="full" (default) | "header" (36px high, 6.5rem to 14rem wide; the list goes to document.body unless :portal="false"), icon-only (with header: a square 36x36 button that shows trigger-label, else the icon / image / emoji of the chosen option, else a dots icon), trigger-aria-label (aria-label of the field; default: label).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` _required_ | `ComboboxItem[]` | — |  |
| `label` | `string` | `'Choose'` | aria-label of the field and the list |
| `placeholder` | `string` | — |  |
| `icon` | `string` | — | Icon in the field while nothing is chosen |
| `emptyText` | `string` | `'No results'` |  |
| `name` | `string` | — | Name of a hidden input with the value, for forms |
| `valueType` | `'string' \| 'number'` | `'string'` | "number": v-model gets numbers |
| `onSearch` | `(query: string) => void` | — | Server search (bind with |
| `searchDelay` | `number` | `250` | Debounce of |
| `loading` | `boolean` | — |  |
| `loadingText` | `string` | `'Loading...'` |  |
| `selected` | `ComboboxItem \| null` | — | The chosen option when it is not in options |
| `clearLabel` | `string` | — | Text of a first row that clears the choice |
| `manageHref` | `string` | — | Manage link in a footer under the list |
| `manageLabel` | `string` | `'Manage'` |  |
| `onManage` | `() => void` | — | Bind with |
| `allowCustomFromSearch` | `boolean` | — | Offer what was typed when nothing matches exactly |
| `customLabel` | `string` | `'Use "{query}"'` | Text of that row; {query} is replaced |
| `portal` | `boolean` | `undefined` | Float the list (top layer where the browser has popovers, else document.body) |
| `variant` | `'ledger'` | — |  |
| `columns` | `boolean` | — | 0.19.1: two columns in the list: the label (a code) on a fixed width, the description beside it |
| `module` | `string` | — | Module colour name: data-module |
| `triggerVariant` | `'default' \| 'ghost'` | — | 0.17.2: ghost = a trigger for a header bar |
| `size` | `'full' \| 'header'` | `'full'` | 0.17.2: full (default) or header (compact, 36px) |
| `iconOnly` | `boolean` | — | 0.17.2, with size="header": a square icon-only trigger |
| `triggerLabel` | `string` | — | 0.17.2: short code in an icon-only trigger ("NL") |
| `triggerAriaLabel` | `string` | — | 0.17.2: aria-label of the field (default: label) |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `any` | — |

| Event | Arguments |
| --- | --- |
| `custom` | query: string |
| `searchOpen` | — |
| `searchClose` | — |
| `commitTypedText` | text: string |

| Slot |
| --- |
| `option` |

### Blade

#### `<x-oc::combobox>`

| Prop | Default |
| --- | --- |
| `options` | `[]` |
| `value` | `null` |
| `name` | `null` |
| `label` | `'Choose'` |
| `placeholder` | `null` |
| `icon` | `null` |
| `empty` | `'No results'` |
| `id` | `null` |
| `valueType` | `'string'` |
| `search` | `null` |
| `searchUrl` | `null` |
| `searchDelay` | `null` |
| `loadingText` | `null` |
| `selected` | `null` |
| `clearLabel` | `null` |
| `manageHref` | `null` |
| `manageLabel` | `'Manage'` |
| `allowCustomFromSearch` | `false` |
| `customLabel` | `'Use "{query}"'` |
| `portal` | `null` |
| `variant` | `null` |
| `columns` | `false` |
| `module` | `null` |
| `triggerVariant` | `null` |
| `size` | `'full'` |
| `iconOnly` | `false` |
| `triggerLabel` | `null` |
| `triggerAriaLabel` | `null` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-combobox-change` | combobox |
| `oc-combobox-manage` | combobox |
| `oc-combobox-search` | combobox |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`::focus-within`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-within) | ✓ 60 | ✓ 79 | ✓ 52 | ✓ 10.1 | ✓ 47 | ✓ 60 | ✓ 52 | ✓ 10.3 | ✓ 8.0 | ✓ 44 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`translate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`anchor-scope`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-scope) | ✓ 131 | ✓ 131 | ✓ 147 | ✓ 26 | ✓ 116 | ✓ 131 | ✓ 147 | ✓ 26 | ✓ 29.0 | ✓ 87 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |

Notes:

- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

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
| `packages/ui/snippets/combobox.html` | Copy-paste markup |
| `packages/react/src/components/Combobox.tsx` / `packages/vue/src/components/OcCombobox.vue` | Wrappers |
| `resources/views/components/combobox.blade.php` | Laravel: `<x-oc::combobox>` |
