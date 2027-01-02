# Barcode input

Source: https://omniaui.eu/ui/components/barcode-input (version 0.19.11)

The barcode field from the article form: a barcode icon in the left column, then the code (EAN-13 or an internal code such as an article id). A preview under the field is optional. [Price and margin](./affix-input.md) use the same column for € and %. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/barcode-input.html`.

Type a code in the field. The barcode icon sits in its own column on the left, like the symbols of the [affix input](./affix-input.md).

#### Barcode input

HTML:

```html
<div class="oc-field max-inline-size-22">
  <label class="oc-field-label" for="oc-barcode-demo">Our barcode</label>
  <div class="oc-input-group oc-input-group--affix">
    <span class="oc-input-addon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M1 1h1.4v14H1zm2.2 0h.7v14h-.7zm1.6 0h1.5v14H4.8zm2.4 0h.7v14H7.2zm1.6 0h.7v14H8.8zm1.5 0h1.4v14h-1.4zm2.2 0H15v14h-.9z" /></svg></span>
    <input class="oc-input oc-barcode-input-field" id="oc-barcode-demo" name="ean" type="text" maxlength="80" placeholder="EAN-13 or internal code" autocomplete="off" spellcheck="false">
  </div>
  <p class="oc-field-description">13 digits is an EAN-13. Anything else is an internal code.</p>
</div>
```

React:

```tsx
// The field on its own: hidePreview leaves out the preview figure
<FormField label="Our barcode" description="13 digits is an EAN-13. Anything else is an internal code." className="max-inline-size-22">
  <BarcodeInput hidePreview name="ean" />
</FormField>
```

Vue:

```vue
<!-- The field on its own: hide-preview leaves out the preview figure -->
<OcFormField label="Our barcode" description="13 digits is an EAN-13. Anything else is an internal code." class="max-inline-size-22" v-slot="f">
  <OcBarcodeInput :id="f.id" hide-preview name="ean" :aria-describedby="f.describedBy" />
</OcFormField>
```

Blade:

```blade
{{-- The field on its own: hide-preview leaves out the preview figure --}}
<x-oc::form-field label="Our barcode" for="ean" name="ean" description="13 digits is an EAN-13. Anything else is an internal code." class="max-inline-size-22">
    <x-oc::barcode-input id="ean" name="ean" hide-preview aria-describedby="ean-help" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ArticleBarcode extends Component
{
    public string $ean = '';

    public function save(): void
    {
        $this->validate(['ean' => 'required|max:80']);
    }

    public function render()
    {
        return view('livewire.article-barcode');
    }
}

{{-- resources/views/livewire/article-barcode.blade.php --}}
<form wire:submit="save">
    <x-oc::form-field label="Our barcode" for="ean" name="ean" description="13 digits is an EAN-13. Anything else is an internal code." class="max-inline-size-22">
        <x-oc::barcode-input id="ean" name="ean" hide-preview wire:model="ean" :error="$errors->has('ean')" aria-describedby="ean-help" />
    </x-oc::form-field>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field max-inline-size-22">
      <label class="oc-field-label" for="oc-barcode-demo">Our barcode</label>
      <div class="oc-input-group oc-input-group--affix">
        <span class="oc-input-addon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M1 1h1.4v14H1zm2.2 0h.7v14h-.7zm1.6 0h1.5v14H4.8zm2.4 0h.7v14H7.2zm1.6 0h.7v14H8.8zm1.5 0h1.4v14h-1.4zm2.2 0H15v14h-.9z" /></svg></span>
        <input class="oc-input oc-barcode-input-field" id="oc-barcode-demo" name="ean" type="text" maxlength="80" placeholder="EAN-13 or internal code" autocomplete="off" spellcheck="false">
      </div>
      <p class="oc-field-description">13 digits is an EAN-13. Anything else is an internal code.</p>
    </div>
    """
}
```

### Valid, empty and invalid

`.oc-barcode-preview--empty` fades the bars and shows a hint. An invalid field (`aria-invalid` or `:user-invalid`) also turns the preview border red.

#### Barcode input - states

HTML:

```html
<!-- Valid -->
<div class="oc-barcode-input inline-size-full">
  <div class="oc-input-group oc-input-group--affix">
    <span class="oc-input-addon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M1 1h1.4v14H1zm2.2 0h.7v14h-.7zm1.6 0h1.5v14H4.8zm2.4 0h.7v14H7.2zm1.6 0h.7v14H8.8zm1.5 0h1.4v14h-1.4zm2.2 0H15v14h-.9z"/></svg></span>
    <input class="oc-input oc-barcode-input-field" type="text" value="5412345678908" aria-label="Barcode">
  </div>
  <figure class="oc-barcode-preview">
    <div class="oc-barcode-preview-bars" aria-hidden="true"></div>
    <figcaption class="oc-barcode-preview-code">5412345678908</figcaption>
  </figure>
</div>

<!-- Empty -->
<div class="oc-barcode-input inline-size-full">
  <div class="oc-input-group oc-input-group--affix">
    <span class="oc-input-addon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M1 1h1.4v14H1zm2.2 0h.7v14h-.7zm1.6 0h1.5v14H4.8zm2.4 0h.7v14H7.2zm1.6 0h.7v14H8.8zm1.5 0h1.4v14h-1.4zm2.2 0H15v14h-.9z"/></svg></span>
    <input class="oc-input oc-barcode-input-field" type="text" placeholder="EAN-13 or own code" aria-label="Barcode (empty)">
  </div>
  <figure class="oc-barcode-preview oc-barcode-preview--empty">
    <div class="oc-barcode-preview-bars" aria-hidden="true"></div>
    <figcaption class="oc-barcode-preview-code">No code yet</figcaption>
  </figure>
</div>

<!-- Invalid -->
<div class="oc-barcode-input inline-size-full">
  <div class="oc-input-group oc-input-group--affix">
    <span class="oc-input-addon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M1 1h1.4v14H1zm2.2 0h.7v14h-.7zm1.6 0h1.5v14H4.8zm2.4 0h.7v14H7.2zm1.6 0h.7v14H8.8zm1.5 0h1.4v14h-1.4zm2.2 0H15v14h-.9z"/></svg></span>
    <input class="oc-input oc-barcode-input-field" type="text" value="54123" aria-invalid="true" aria-label="Barcode (invalid)">
  </div>
  <figure class="oc-barcode-preview oc-barcode-preview--empty">
    <div class="oc-barcode-preview-bars" aria-hidden="true"></div>
    <figcaption class="oc-barcode-preview-code">Use 8 or 13 digits</figcaption>
  </figure>
</div>
```

React:

```tsx
import { BarcodeInput } from "@birdycom/omniaui-react";

{/* Valid */}
<BarcodeInput defaultValue="5412345678908" aria-label="Barcode" />

{/* Empty */}
<BarcodeInput placeholder="EAN-13 or own code" aria-label="Barcode (empty)" />

{/* Invalid: errorText goes in the preview instead of the code */}
<BarcodeInput defaultValue="54123" error errorText="Use 8 or 13 digits" aria-label="Barcode (invalid)" />
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBarcodeInput } from '@birdycom/omniaui-vue'

const valid = ref('5412345678908')
const empty = ref('')
const invalid = ref('54123')
</script>

<template>
  <OcBarcodeInput v-model="valid" aria-label="Barcode" />
  <OcBarcodeInput v-model="empty" placeholder="EAN-13 or own code" aria-label="Barcode (empty)" />
  <!-- error-text goes in the preview instead of the code -->
  <OcBarcodeInput v-model="invalid" error error-text="Use 8 or 13 digits" aria-label="Barcode (invalid)" />
</template>
```

Blade:

```blade
{{-- Valid --}}
<x-oc::barcode-input name="barcode" value="5412345678908" aria-label="Barcode" />

{{-- Empty --}}
<x-oc::barcode-input name="barcode_empty" placeholder="EAN-13 or own code" aria-label="Barcode (empty)" />

{{-- Invalid: error-text goes in the preview instead of the code --}}
<x-oc::barcode-input name="barcode_invalid" value="54123" error error-text="Use 8 or 13 digits" aria-label="Barcode (invalid)" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BarcodeCheck extends Component
{
    public string $barcode = '5412345678908';
    public string $barcodeEmpty = '';
    public string $barcodeInvalid = '54123';

    public function updatedBarcode(): void
    {
        $this->validateOnly('barcode', ['barcode' => ['nullable', 'regex:/^(\d{8}|\d{13})$/']], ['barcode.regex' => 'Use 8 or 13 digits']);
    }

    public function updatedBarcodeInvalid(): void
    {
        $this->validateOnly('barcodeInvalid', ['barcodeInvalid' => ['nullable', 'regex:/^(\d{8}|\d{13})$/']], ['barcodeInvalid.regex' => 'Use 8 or 13 digits']);
    }

    public function render()
    {
        return view('livewire.barcode-check');
    }
}

{{-- resources/views/livewire/barcode-check.blade.php --}}
<div>
    {{-- Valid --}}
    <x-oc::barcode-input name="barcode" :value="$barcode" wire:model.live.debounce.400ms="barcode" aria-label="Barcode" />

    {{-- Empty --}}
    <x-oc::barcode-input name="barcode_empty" placeholder="EAN-13 or own code" aria-label="Barcode (empty)" />

    {{-- Invalid: error-text goes in the preview instead of the code --}}
    <x-oc::barcode-input name="barcode_invalid" :value="$barcodeInvalid" wire:model.live.debounce.400ms="barcodeInvalid" :error="$errors->has('barcodeInvalid')" :error-text="$errors->first('barcodeInvalid') ?? 'Use 8 or 13 digits'" aria-label="Barcode (invalid)" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Valid -->
    <div class="oc-barcode-input inline-size-full">
      <div class="oc-input-group oc-input-group--affix">
        <span class="oc-input-addon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M1 1h1.4v14H1zm2.2 0h.7v14h-.7zm1.6 0h1.5v14H4.8zm2.4 0h.7v14H7.2zm1.6 0h.7v14H8.8zm1.5 0h1.4v14h-1.4zm2.2 0H15v14h-.9z"/></svg></span>
        <input class="oc-input oc-barcode-input-field" type="text" value="5412345678908" aria-label="Barcode">
      </div>
      <figure class="oc-barcode-preview">
        <div class="oc-barcode-preview-bars" aria-hidden="true"></div>
        <figcaption class="oc-barcode-preview-code">5412345678908</figcaption>
      </figure>
    </div>

    <!-- Empty -->
    <div class="oc-barcode-input inline-size-full">
      <div class="oc-input-group oc-input-group--affix">
        <span class="oc-input-addon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M1 1h1.4v14H1zm2.2 0h.7v14h-.7zm1.6 0h1.5v14H4.8zm2.4 0h.7v14H7.2zm1.6 0h.7v14H8.8zm1.5 0h1.4v14h-1.4zm2.2 0H15v14h-.9z"/></svg></span>
        <input class="oc-input oc-barcode-input-field" type="text" placeholder="EAN-13 or own code" aria-label="Barcode (empty)">
      </div>
      <figure class="oc-barcode-preview oc-barcode-preview--empty">
        <div class="oc-barcode-preview-bars" aria-hidden="true"></div>
        <figcaption class="oc-barcode-preview-code">No code yet</figcaption>
      </figure>
    </div>

    <!-- Invalid -->
    <div class="oc-barcode-input inline-size-full">
      <div class="oc-input-group oc-input-group--affix">
        <span class="oc-input-addon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M1 1h1.4v14H1zm2.2 0h.7v14h-.7zm1.6 0h1.5v14H4.8zm2.4 0h.7v14H7.2zm1.6 0h.7v14H8.8zm1.5 0h1.4v14h-1.4zm2.2 0H15v14h-.9z"/></svg></span>
        <input class="oc-input oc-barcode-input-field" type="text" value="54123" aria-invalid="true" aria-label="Barcode (invalid)">
      </div>
      <figure class="oc-barcode-preview oc-barcode-preview--empty">
        <div class="oc-barcode-preview-bars" aria-hidden="true"></div>
        <figcaption class="oc-barcode-preview-code">Use 8 or 13 digits</figcaption>
      </figure>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-barcode-input.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-barcode-input` | Wrapper: field on top, preview below |
| `.oc-barcode-input-field` | Add to `.oc-input`: lets the field shrink inside the group and turns its border red on `:user-invalid` |
| `.oc-barcode-preview` | Preview area (a `<figure>`). Modifier: `--empty`. |
| `.oc-barcode-preview-bars` | Decorative placeholder bars (not scannable). Replace with your own graphic. |
| `.oc-barcode-preview-code` | The code (or a hint) as text |

## Framework wrappers

The wrappers keep only digits and show the code under the bars. Pass your own barcode graphic as children (React) or the `preview` slot (Vue / Blade).

```html
<!-- React -->
<BarcodeInput value={ean} onChange={setEan} label="EAN code" />
<!-- Vue -->
<OcBarcodeInput v-model="ean" label="EAN code" />
<!-- Laravel Blade -->
<x-oc::barcode-input name="ean" label="EAN code" :value="$product->ean" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/barcode-input.json` (also in the npm package).

### React

#### `<BarcodeInput>`

`.oc-barcode-input`: code field + preview. Keeps digits only (hand scanners type like a keyboard).

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `label` | `ReactNode` | Visible label above the field. |
| `emptyText` | `string` | Text in the preview while the field is empty. |
| `error` | `boolean` |  |
| `errorText` | `ReactNode` | With `error`: the text in the preview instead of the code, e.g. "Use 8 or 13 digits" (faded bars). |
| `hidePreview` | `boolean` | Only the field, without the preview figure. |
| `children` | `ReactNode` | Your own barcode graphic; replaces the placeholder bars. |
| `wrapperClassName` | `string` | Class for the wrapper (`className` goes to the input). |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "children">`.

### Vue

#### `<OcBarcodeInput>`

Barcode / EAN field with a preview. v-model: string (digits only). Slot `preview`: your own <svg>/<canvas> barcode; default = decorative placeholder bars. errorText (with error): the text in the preview instead of the code ("Use 8 or 13 digits"). hidePreview: only the field. Same markup as packages/ui/snippets/barcode-input.html. class/style on the wrapper, other attributes on the input.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `id` | `string` | — |  |
| `emptyText` | `string` | `'No code yet'` |  |
| `error` | `boolean` | — |  |
| `errorText` | `string` | — |  |
| `hidePreview` | `boolean` | `false` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `''` |

| Slot |
| --- |
| `preview` |

### Blade

#### `<x-oc::barcode-input>`

| Prop | Default |
| --- | --- |
| `label` | `null` |
| `id` | `null` |
| `name` | `'barcode'` |
| `value` | `null` |
| `empty` | `'No code yet'` |
| `error` | `false` |
| `errorText` | `null` |
| `hidePreview` | `false` |
| `preview` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`inputmode`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/inputmode) | ✓ 66 | ✓ 79 | ✓ 95 | ✓ 12.1 | ✓ 53 | ✓ 66 | ✓ 79 | ✓ 12.2 | ✓ 9.0 | ✓ 47 |
| [`input pattern`](https://developer.mozilla.org/docs/Web/HTML/Reference/Attributes/pattern) | ✓ 4 | ✓ 12 | ✓ 4 | ✓ 5 | ✓ ≤ 12.1 | ✓ 18 | ✓ 4 | ✓ 4 | ✓ 1.0 | ✓ ≤ 12.1 |
| [`::user-invalid`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-invalid) | ✓ 119 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 105 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 25.0 | ✓ 79 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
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

See [MDN: figure](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figure) and [MDN: repeating-linear-gradient()](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/repeating-linear-gradient).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-barcode-input.css` | Styles |
| `packages/ui/snippets/barcode-input.html` | Copy-paste markup |
| `packages/react/src/components/BarcodeInput.tsx` / `packages/vue/src/components/OcBarcodeInput.vue` | Wrappers |
| `resources/views/components/barcode-input.blade.php` | Laravel: `<x-oc::barcode-input>` |

### Related pages

[Copy field](./copy-field.md) · [Search](./search.md) · [OTP input](./otp-input.md)
