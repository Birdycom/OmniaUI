# Form density

Source: https://omniaui.eu/ui/components/form-density (version 0.19.10)

Keep forms at the standard height; dense editors (the invoice template editor, rows you edit in place) use compact controls. Put `.oc-density-compact` on the form or any wrapper: inputs, selects, date fields, textareas and buttons inside become 2rem high. No class means the standard 2.5rem. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/form-density.html`.

### Standard and compact

#### Form density

HTML:

```html
<!-- Standard: 2.5rem controls -->
<form class="gap-0.7 grid">
  <div class="oc-field"><label class="oc-field-label" for="d-desc">Description</label><input class="oc-input" id="d-desc" value="Article 1"></div>
  <div class="gap-0.7 grid grid-cols-1fr-1fr">
    <div class="oc-field"><label class="oc-field-label" for="d-qty">Quantity</label><input class="oc-input" id="d-qty" value="2"></div>
    <div class="oc-field"><label class="oc-field-label" for="d-vat">VAT</label><select class="oc-select" id="d-vat"><option>21%</option><option>6%</option></select></div>
  </div>
  <div class="gap-0.5 flex"><button class="oc-btn oc-btn--sm" type="submit"><iconify-icon icon="mdi:content-save-outline" aria-hidden="true"></iconify-icon>Save</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Cancel</button></div>
</form>

<!-- Compact: 2rem controls -->
<form class="oc-density-compact gap-0.7 grid">
  <div class="oc-field"><label class="oc-field-label" for="oc-density-compact-desc">Description</label><input class="oc-input" id="oc-density-compact-desc" value="Article 1"></div>
  <div class="gap-0.7 grid grid-cols-1fr-1fr">
    <div class="oc-field"><label class="oc-field-label" for="oc-density-compact-qty">Quantity</label><input class="oc-input" id="oc-density-compact-qty" value="2"></div>
    <div class="oc-field"><label class="oc-field-label" for="oc-density-compact-vat">VAT</label><select class="oc-select" id="oc-density-compact-vat"><option>21%</option><option>6%</option></select></div>
  </div>
  <div class="gap-0.5 flex"><button class="oc-btn oc-btn--sm" type="submit"><iconify-icon icon="mdi:content-save-outline" aria-hidden="true"></iconify-icon>Save</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Cancel</button></div>
</form>
```

React:

```tsx
import { Button, FormField, Input, Select, Webicon } from "@birdycom/omniaui-react";

function LineForm({ id, compact }: { id: string; compact?: boolean }) {
  // .oc-density-compact on a parent makes every control inside 2rem high instead of 2.5rem
  return (
    <form className={compact ? "oc-density-compact gap-0.7 grid" : "gap-0.7 grid"}>
      <FormField label="Description"><Input id={`${id}-desc`} defaultValue="Article 1" /></FormField>
      <div className="gap-0.7 grid grid-cols-1fr-1fr">
        <FormField label="Quantity"><Input id={`${id}-qty`} defaultValue="2" /></FormField>
        <FormField label="VAT"><Select id={`${id}-vat`} options={["21%", "6%"]} /></FormField>
      </div>
      <div className="gap-0.5 flex">
        <Button size="sm" type="submit"><Webicon name="mdi:content-save-outline" />Save</Button>
        <Button size="sm" variant="outline">Cancel</Button>
      </div>
    </form>
  );
}

export function Example() {
  return (
    <>
      <LineForm id="d" />
      <LineForm id="oc-density-compact" compact />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcFormField, OcInput, OcSelect, OcWebicon } from "@birdycom/omniaui-vue";

// .oc-density-compact on a parent makes every control inside 2rem high instead of 2.5rem
const forms = [
  { id: "d", compact: false },
  { id: "oc-density-compact", compact: true },
];
</script>

<template>
  <form v-for="f in forms" :key="f.id" :class="{ 'oc-density-compact': f.compact }" class="gap-0.7 grid">
    <OcFormField label="Description" :for="`${f.id}-desc`"><OcInput :id="`${f.id}-desc`" model-value="Article 1" /></OcFormField>
    <div class="gap-0.7 grid grid-cols-1fr-1fr">
      <OcFormField label="Quantity" :for="`${f.id}-qty`"><OcInput :id="`${f.id}-qty`" model-value="2" /></OcFormField>
      <OcFormField label="VAT" :for="`${f.id}-vat`"><OcSelect :id="`${f.id}-vat`" :options="['21%', '6%']" /></OcFormField>
    </div>
    <div class="gap-0.5 flex">
      <OcButton size="sm" type="submit"><OcWebicon name="mdi:content-save-outline" />Save</OcButton>
      <OcButton size="sm" variant="outline">Cancel</OcButton>
    </div>
  </form>
</template>
```

Blade:

```blade
{{-- .oc-density-compact on a parent makes every control inside 2rem high instead of 2.5rem --}}
@foreach (['d' => false, 'oc-density-compact' => true] as $id => $compact)
    <form @class(['gap-0.7 grid', 'oc-density-compact' => $compact])>
        <x-oc::form-field label="Description" :for="$id.'-desc'"><x-oc::input :id="$id.'-desc'" value="Article 1" /></x-oc::form-field>
        <div class="gap-0.7 grid grid-cols-1fr-1fr">
            <x-oc::form-field label="Quantity" :for="$id.'-qty'"><x-oc::input :id="$id.'-qty'" value="2" /></x-oc::form-field>
            <x-oc::form-field label="VAT" :for="$id.'-vat'"><x-oc::select :id="$id.'-vat'" :options="['21' => '21%', '6' => '6%']" /></x-oc::form-field>
        </div>
        <div class="gap-0.5 flex">
            <x-oc::button size="sm" type="submit"><x-oc::webicon name="mdi:content-save-outline" />Save</x-oc::button>
            <x-oc::button size="sm" variant="outline">Cancel</x-oc::button>
        </div>
    </form>
@endforeach
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class InvoiceLine extends Component
{
    public bool $compact = false;

    #[Validate('required|max:120')]
    public string $description = 'Article 1';

    #[Validate('required|numeric|min:0')]
    public string $quantity = '2';

    public string $vat = '21';

    public function save(): void
    {
        $this->validate();
        // $this->line->update($this->only('description', 'quantity', 'vat'));
    }

    public function render()
    {
        return view('livewire.invoice-line');
    }
}

{{-- resources/views/livewire/invoice-line.blade.php --}}
{{-- <livewire:invoice-line /> or <livewire:invoice-line compact /> --}}
<form wire:submit="save" @class(['gap-0.7 grid', 'oc-density-compact' => $compact])>
    <x-oc::form-field label="Description" for="line-desc" name="description"><x-oc::wire.input id="line-desc" model="description" /></x-oc::form-field>
    <div class="gap-0.7 grid grid-cols-1fr-1fr">
        <x-oc::form-field label="Quantity" for="line-qty" name="quantity"><x-oc::wire.input id="line-qty" model="quantity" /></x-oc::form-field>
        <x-oc::form-field label="VAT" for="line-vat" name="vat"><x-oc::wire.select id="line-vat" model="vat" :options="['21' => '21%', '6' => '6%']" /></x-oc::form-field>
    </div>
    <div class="gap-0.5 flex">
        <x-oc::button size="sm" type="submit"><x-oc::webicon name="mdi:content-save-outline" />Save</x-oc::button>
        <x-oc::button size="sm" variant="outline" wire:click="$refresh">Cancel</x-oc::button>
    </div>
</form>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:content-save-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <!-- Standard: 2.5rem controls -->
    <form class="gap-0.7 grid">
      <div class="oc-field"><label class="oc-field-label" for="d-desc">Description</label><input class="oc-input" id="d-desc" value="Article 1"></div>
      <div class="gap-0.7 grid grid-cols-1fr-1fr">
        <div class="oc-field"><label class="oc-field-label" for="d-qty">Quantity</label><input class="oc-input" id="d-qty" value="2"></div>
        <div class="oc-field"><label class="oc-field-label" for="d-vat">VAT</label><select class="oc-select" id="d-vat"><option>21%</option><option>6%</option></select></div>
      </div>
      <div class="gap-0.5 flex"><button class="oc-btn oc-btn--sm" type="submit">${my_app.icons.webicon("mdi:content-save-outline")}Save</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Cancel</button></div>
    </form>

    <!-- Compact: 2rem controls -->
    <form class="oc-density-compact gap-0.7 grid">
      <div class="oc-field"><label class="oc-field-label" for="oc-density-compact-desc">Description</label><input class="oc-input" id="oc-density-compact-desc" value="Article 1"></div>
      <div class="gap-0.7 grid grid-cols-1fr-1fr">
        <div class="oc-field"><label class="oc-field-label" for="oc-density-compact-qty">Quantity</label><input class="oc-input" id="oc-density-compact-qty" value="2"></div>
        <div class="oc-field"><label class="oc-field-label" for="oc-density-compact-vat">VAT</label><select class="oc-select" id="oc-density-compact-vat"><option>21%</option><option>6%</option></select></div>
      </div>
      <div class="gap-0.5 flex"><button class="oc-btn oc-btn--sm" type="submit">${my_app.icons.webicon("mdi:content-save-outline")}Save</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Cancel</button></div>
    </form>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-density-compact` | On a form or wrapper: controls inside are 2rem high, labels and gaps a step smaller. |
| (no class) | Standard density: 2.5rem controls. |

The data table controls are always 2rem (toolbar, filters, footer), so a compact form next to a table lines up.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/form-density.json` (also in the npm package).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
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
| `packages/ui/snippets/form-density.html` | Copy-paste markup |
