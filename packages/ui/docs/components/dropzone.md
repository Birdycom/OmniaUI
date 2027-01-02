# Dropzone

Source: https://omniaui.eu/ui/components/dropzone (version 0.19.10)

Clicking or tabbing to the invisible input works natively. Toggle `.is-dragover` from `dragenter`/`dragleave` for drag feedback. [All components](../components.md).

## Example

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/dropzone.html`.

#### Dropzone

HTML:

```html
<label class="oc-dropzone">
  <input type="file" accept=".pdf,.xml" multiple>
  <span class="oc-dropzone-icon" aria-hidden="true"><svg data-icon="mdi:tray-arrow-up" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 12h2v5h16v-5h2v5c0 1.11-.89 2-2 2H4a2 2 0 0 1-2-2zM12 2L6.46 7.46l1.42 1.42L11 5.75V15h2V5.75l3.13 3.13l1.42-1.43z" /></svg></span>
  <span><strong>Drop invoices here</strong> or click to choose</span>
  <span class="oc-dropzone-hint">PDF or UBL XML, up to 10 MB</span>
</label>
```

React:

```tsx
import { useState } from "react";
import { Dropzone, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <Dropzone accept=".pdf,.xml" multiple icon={<Webicon name="mdi:tray-arrow-up" />} hint="PDF or UBL XML, up to 10 MB" onFiles={setFiles}>
      <strong>Drop invoices here</strong> or click to choose{files.length > 0 && ` (${files.length} chosen)`}
    </Dropzone>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDropzone, OcWebicon } from '@birdycom/omniaui-vue'

const files = ref<File[]>([])
</script>

<template>
  <OcDropzone v-model="files" accept=".pdf,.xml" multiple hint="PDF or UBL XML, up to 10 MB">
    <template #icon><OcWebicon name="mdi:tray-arrow-up" /></template>
    <strong>Drop invoices here</strong> or click to choose
  </OcDropzone>
</template>
```

Blade:

```blade
<form method="post" action="/invoices" enctype="multipart/form-data">
    @csrf
    <x-oc::dropzone name="invoices[]" accept=".pdf,.xml" multiple title="Drop invoices here" hint="PDF or UBL XML, up to 10 MB">or click to choose</x-oc::dropzone>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;
use Livewire\WithFileUploads;

class InvoiceUpload extends Component
{
    use WithFileUploads;

    #[Validate(['invoices.*' => 'file|mimes:pdf,xml|max:10240'])]
    public array $invoices = [];

    public function updatedInvoices(): void
    {
        $this->validate();

        foreach ($this->invoices as $invoice) {
            $invoice->store('invoices');
        }
    }

    public function render()
    {
        return view('livewire.invoice-upload');
    }
}

{{-- resources/views/livewire/invoice-upload.blade.php --}}
<div>
    <x-oc::dropzone wire:model="invoices" accept=".pdf,.xml" multiple title="Drop invoices here" hint="PDF or UBL XML, up to 10 MB">or click to choose</x-oc::dropzone>
    <div wire:loading wire:target="invoices">Uploading…</div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <label class="oc-dropzone">
      <input type="file" accept=".pdf,.xml" multiple>
      <span class="oc-dropzone-icon" aria-hidden="true"><svg data-icon="mdi:tray-arrow-up" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 12h2v5h16v-5h2v5c0 1.11-.89 2-2 2H4a2 2 0 0 1-2-2zM12 2L6.46 7.46l1.42 1.42L11 5.75V15h2V5.75l3.13 3.13l1.42-1.43z" /></svg></span>
      <span><strong>Drop invoices here</strong> or click to choose</span>
      <span class="oc-dropzone-hint">PDF or UBL XML, up to 10 MB</span>
    </label>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-dropzone` | Label wrapper. State: `.is-dragover`; disabled via the input. |
| `input[type=file]` | The real input, stretched over the zone |
| `.oc-dropzone-icon` | Optional icon |
| `.oc-dropzone-hint` | Small hint text (accepted types, size) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Dropzone } from "@birdycom/omniaui-react";
<Dropzone />
<!-- Vue -->
import { OcDropzone } from "@birdycom/omniaui-vue";
<OcDropzone />
<!-- Laravel Blade -->
<x-oc::dropzone />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/dropzone.json` (also in the npm package).

### React

#### `<Dropzone>`

`<label class="oc-dropzone">` around a real file input; `is-dragover` while dragging.

| Prop | Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | Icon in `oc-dropzone-icon` (inline SVG or glyph). |
| `children` | `ReactNode` | Main text, e.g. `<strong>Drop invoices here</strong> or click to choose`. |
| `hint` | `ReactNode` | Small hint (`oc-dropzone-hint`), e.g. accepted types and size. |
| `onFiles` | `(files: File[]) => void` | Called with the chosen or dropped files. |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "children">`.

### Vue

#### `<OcDropzone>`

File upload target: a label around a real file input. v-model: File[]. .is-dragover is toggled while dragging over. Slots: icon, default (text), hint.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string` | — |  |
| `multiple` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `hint` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `File[]` | `() => []` |

| Slot |
| --- |
| `icon` |
| `default` |
| `hint` |

### Blade

#### `<x-oc::dropzone>`

| Prop | Default |
| --- | --- |
| `title` | `'Drop files here'` |
| `hint` | `null` |
| `accept` | `null` |
| `multiple` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| [`inset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/dropzone.html` | Copy-paste markup |
| `packages/react/src/components/Dropzone.tsx` / `packages/vue/src/components/OcDropzone.vue` | Wrappers |
| `resources/views/components/dropzone.blade.php` | Laravel: `<x-oc::dropzone>` |
