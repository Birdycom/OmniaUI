# Form page

Source: https://omniaui.eu/ui/blocks/form-page (version 0.19.11)

Create/edit pages: independent collapsible sections (card-style details) with a two-column field grid, and a sticky save bar that stays in view. [All blocks](./blocks.md).

## Example

A form in folding sections (General information, Notes) with the actions in a bar at the bottom. Click a section title to fold it. Snippet: `packages/blocks/blocks/form-page.html`.

#### Form page

HTML:

```html
<form class="oc-block-formpage" action="#" method="post">
  <details class="oc-collapsible" open>
    <summary><svg data-icon="mdi:information-outline" class="oc-collapsible-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 9h2V7h-2m1 13c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m0-18A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m-1 15h2v-6h-2z" /></svg><span class="oc-collapsible-title">General information</span></summary>
    <div class="oc-collapsible-content">
      <div class="oc-block-formpage-grid">
        <div class="oc-field"><label class="oc-field-label" for="oc-form-name">Name</label><input class="oc-input" id="oc-form-name" name="name"></div>
        <div class="oc-field"><label class="oc-field-label" for="oc-form-vat">VAT number</label><input class="oc-input" id="oc-form-vat" name="vat"></div>
        <div class="oc-field"><label class="oc-field-label" for="oc-form-email">E-mail</label><input class="oc-input" id="oc-form-email" name="email" type="email"></div>
        <div class="oc-field"><label class="oc-field-label" for="oc-form-country">Country</label><select class="oc-select" id="oc-form-country" name="country"><option>Belgium</option><option>Netherlands</option></select></div>
      </div>
    </div>
  </details>
  <details class="oc-collapsible">
    <summary><svg data-icon="mdi:format-list-bulleted" class="oc-collapsible-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h14v2H7zm0 8v-2h14v2zM4 4.5A1.5 1.5 0 0 1 5.5 6A1.5 1.5 0 0 1 4 7.5A1.5 1.5 0 0 1 2.5 6A1.5 1.5 0 0 1 4 4.5m0 6A1.5 1.5 0 0 1 5.5 12A1.5 1.5 0 0 1 4 13.5A1.5 1.5 0 0 1 2.5 12A1.5 1.5 0 0 1 4 10.5M7 19v-2h14v2zm-3-2.5A1.5 1.5 0 0 1 5.5 18A1.5 1.5 0 0 1 4 19.5A1.5 1.5 0 0 1 2.5 18A1.5 1.5 0 0 1 4 16.5" /></svg><span class="oc-collapsible-title">Notes</span></summary>
    <div class="oc-collapsible-content"><textarea class="oc-input" name="notes" rows="3" aria-label="Notes"></textarea></div>
  </details>
  <div class="oc-block-formpage-actions">
    <button class="oc-btn oc-btn--outline" type="button">Cancel</button>
    <button class="oc-btn" type="submit">Save</button>
  </div>
</form>
```

React:

```tsx
import { BlockFormPage, BlockFormPageGrid, Button, ButtonLink, Collapsible, FormField, Input, Select, Textarea, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockFormPage
      action="/companies"
      method="post"
      actions={
        <>
          <ButtonLink variant="outline" href="/companies">Cancel</ButtonLink>
          <Button type="submit">Save</Button>
        </>
      }
    >
      <Collapsible title="General information" defaultOpen icon={<Webicon name="mdi:information-outline" className="oc-collapsible-icon" />}>
        <BlockFormPageGrid>
          <FormField label="Name"><Input id="oc-form-name" name="name" /></FormField>
          <FormField label="VAT number"><Input id="oc-form-vat" name="vat" /></FormField>
          <FormField label="E-mail"><Input id="oc-form-email" name="email" type="email" /></FormField>
          <FormField label="Country"><Select id="oc-form-country" name="country" options={["Belgium", "Netherlands"]} /></FormField>
        </BlockFormPageGrid>
      </Collapsible>
      <Collapsible title="Notes" icon={<Webicon name="mdi:format-list-bulleted" className="oc-collapsible-icon" />}>
        <Textarea name="notes" rows={3} aria-label="Notes" />
      </Collapsible>
    </BlockFormPage>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockFormPage, OcCollapsible, OcFormField, OcInput, OcSelect, OcTextarea, OcWebicon } from "@birdycom/omniaui-vue";
import { reactive, ref } from "vue";

const general = ref(true);
const form = reactive({ name: "", vat: "", email: "", country: "Belgium", notes: "" });
</script>

<template>
  <OcBlockFormPage action="/companies" method="post" cancel-label="Cancel" submit-label="Save">
    <OcCollapsible v-model:open="general" title="General information">
      <template #icon><OcWebicon name="mdi:information-outline" class="oc-collapsible-icon" /></template>
      <div class="oc-block-formpage-grid">
        <OcFormField label="Name" for="oc-form-name"><OcInput id="oc-form-name" v-model="form.name" name="name" /></OcFormField>
        <OcFormField label="VAT number" for="oc-form-vat"><OcInput id="oc-form-vat" v-model="form.vat" name="vat" /></OcFormField>
        <OcFormField label="E-mail" for="oc-form-email"><OcInput id="oc-form-email" v-model="form.email" name="email" type="email" /></OcFormField>
        <OcFormField label="Country" for="oc-form-country"><OcSelect id="oc-form-country" v-model="form.country" name="country" :options="['Belgium', 'Netherlands']" /></OcFormField>
      </div>
    </OcCollapsible>
    <OcCollapsible title="Notes">
      <template #icon><OcWebicon name="mdi:format-list-bulleted" class="oc-collapsible-icon" /></template>
      <OcTextarea v-model="form.notes" name="notes" :rows="3" aria-label="Notes" />
    </OcCollapsible>
  </OcBlockFormPage>
</template>
```

Blade:

```blade
<x-oc::block.form-page action="/companies" method="post">
    <x-oc::collapsible title="General information" open>
        <x-slot:icon><x-oc::webicon name="mdi:information-outline" class="oc-collapsible-icon" /></x-slot:icon>
        <div class="oc-block-formpage-grid">
            <x-oc::form-field label="Name" for="oc-form-name" name="name"><x-oc::input name="name" id="oc-form-name" /></x-oc::form-field>
            <x-oc::form-field label="VAT number" for="oc-form-vat" name="vat"><x-oc::input name="vat" id="oc-form-vat" /></x-oc::form-field>
            <x-oc::form-field label="E-mail" for="oc-form-email" name="email"><x-oc::input name="email" id="oc-form-email" type="email" /></x-oc::form-field>
            <x-oc::form-field label="Country" for="oc-form-country" name="country"><x-oc::select name="country" id="oc-form-country" :options="['BE' => 'Belgium', 'NL' => 'Netherlands']" /></x-oc::form-field>
        </div>
    </x-oc::collapsible>
    <x-oc::collapsible title="Notes">
        <x-slot:icon><x-oc::webicon name="mdi:format-list-bulleted" class="oc-collapsible-icon" /></x-slot:icon>
        <x-oc::textarea name="notes" :rows="3" aria-label="Notes" />
    </x-oc::collapsible>
    <div class="oc-block-formpage-actions">
        <x-oc::button variant="outline" href="/companies">Cancel</x-oc::button>
        <x-oc::button type="submit">Save</x-oc::button>
    </div>
</x-oc::block.form-page>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class FormPage extends Component
{
    #[Validate('required|min:2')]
    public string $name = '';

    #[Validate('nullable|max:20')]
    public string $vat = '';

    #[Validate('nullable|email')]
    public string $email = '';

    #[Validate('required|in:BE,NL')]
    public string $country = 'BE';

    public string $notes = '';

    public function save(): void
    {
        $this->validate();
        // Company::create($this->only(['name', 'vat', 'email', 'country', 'notes']));
    }

    public function render()
    {
        return view('livewire.form-page');
    }
}

{{-- resources/views/livewire/form-page.blade.php --}}
<x-oc::block.form-page wire:submit="save">
    <x-oc::collapsible title="General information" open>
        <x-slot:icon><x-oc::webicon name="mdi:information-outline" class="oc-collapsible-icon" /></x-slot:icon>
        <div class="oc-block-formpage-grid">
            <x-oc::form-field label="Name" for="oc-form-name" name="name"><x-oc::wire.input model="name" id="oc-form-name" /></x-oc::form-field>
            <x-oc::form-field label="VAT number" for="oc-form-vat" name="vat"><x-oc::wire.input model="vat" id="oc-form-vat" /></x-oc::form-field>
            <x-oc::form-field label="E-mail" for="oc-form-email" name="email"><x-oc::wire.input model="email" id="oc-form-email" type="email" /></x-oc::form-field>
            <x-oc::form-field label="Country" for="oc-form-country" name="country"><x-oc::wire.select model="country" id="oc-form-country" :options="['BE' => 'Belgium', 'NL' => 'Netherlands']" /></x-oc::form-field>
        </div>
    </x-oc::collapsible>
    <x-oc::collapsible title="Notes">
        <x-slot:icon><x-oc::webicon name="mdi:format-list-bulleted" class="oc-collapsible-icon" /></x-slot:icon>
        <x-oc::wire.textarea model="notes" :rows="3" aria-label="Notes" />
    </x-oc::collapsible>
    <div class="oc-block-formpage-actions">
        <x-oc::button variant="outline" href="/companies">Cancel</x-oc::button>
        <x-oc::button type="submit">Save</x-oc::button>
    </div>
</x-oc::block.form-page>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <form class="oc-block-formpage" action="#" method="post">
      <details class="oc-collapsible" open>
        <summary><svg data-icon="mdi:information-outline" class="oc-collapsible-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 9h2V7h-2m1 13c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m0-18A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m-1 15h2v-6h-2z" /></svg><span class="oc-collapsible-title">General information</span></summary>
        <div class="oc-collapsible-content">
          <div class="oc-block-formpage-grid">
            <div class="oc-field"><label class="oc-field-label" for="oc-form-name">Name</label><input class="oc-input" id="oc-form-name" name="name"></div>
            <div class="oc-field"><label class="oc-field-label" for="oc-form-vat">VAT number</label><input class="oc-input" id="oc-form-vat" name="vat"></div>
            <div class="oc-field"><label class="oc-field-label" for="oc-form-email">E-mail</label><input class="oc-input" id="oc-form-email" name="email" type="email"></div>
            <div class="oc-field"><label class="oc-field-label" for="oc-form-country">Country</label><select class="oc-select" id="oc-form-country" name="country"><option>Belgium</option><option>Netherlands</option></select></div>
          </div>
        </div>
      </details>
      <details class="oc-collapsible">
        <summary><svg data-icon="mdi:format-list-bulleted" class="oc-collapsible-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h14v2H7zm0 8v-2h14v2zM4 4.5A1.5 1.5 0 0 1 5.5 6A1.5 1.5 0 0 1 4 7.5A1.5 1.5 0 0 1 2.5 6A1.5 1.5 0 0 1 4 4.5m0 6A1.5 1.5 0 0 1 5.5 12A1.5 1.5 0 0 1 4 13.5A1.5 1.5 0 0 1 2.5 12A1.5 1.5 0 0 1 4 10.5M7 19v-2h14v2zm-3-2.5A1.5 1.5 0 0 1 5.5 18A1.5 1.5 0 0 1 4 19.5A1.5 1.5 0 0 1 2.5 18A1.5 1.5 0 0 1 4 16.5" /></svg><span class="oc-collapsible-title">Notes</span></summary>
        <div class="oc-collapsible-content"><textarea class="oc-input" name="notes" rows="3" aria-label="Notes"></textarea></div>
      </details>
      <div class="oc-block-formpage-actions">
        <button class="oc-btn oc-btn--outline" type="button">Cancel</button>
        <button class="oc-btn" type="submit">Save</button>
      </div>
    </form>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add form-page
# React, Vue and Blade
npx omniaui add form-page -f react
npx omniaui add form-page -f vue
npx omniaui add form-page -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-formpage` | Column wrapper (max 56rem) |
| `details.oc-collapsible` | Section (see Collapsible section) |
| `.oc-block-formpage-grid` | Two-column field grid from 40rem |
| `.oc-block-formpage-actions` | Sticky bottom action bar |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockFormPage } from "@birdycom/omniaui-react";
<BlockFormPage />
<!-- Vue -->
import { OcBlockFormPage } from "@birdycom/omniaui-vue";
<OcBlockFormPage />
<!-- Laravel Blade -->
<x-oc::block.form-page />
```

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
| `packages/blocks/src/blocks.css` | Styles |
| `packages/blocks/blocks/form-page.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockFormPage.tsx` / `packages/vue/src/blocks/OcBlockFormPage.vue` | Wrappers |
| `resources/views/components/block/form-page.blade.php` | Laravel: `<x-oc::block.form-page>` |
