# Wizard dialog

Source: https://omniaui.eu/ui/blocks/wizard-dialog (version 0.19.11)

A `dialog.oc-modal` with the stepper as navigation rail. Show one `.oc-block-wizard-step` at a time (the wrapper sets `hidden` on the others). [All blocks](./blocks.md).

## Example

Click Open setup wizard: a dialog with numbered steps opens; Escape or the close button closes it. Snippet: `packages/blocks/blocks/wizard-dialog.html`.

#### Wizard dialog

HTML:

```html
<button class="oc-btn" type="button" command="show-modal" commandfor="oc-wizard-demo">Open setup wizard</button>

<dialog class="oc-modal" id="oc-wizard-demo" closedby="closerequest" aria-labelledby="oc-wizard-title">
  <div class="oc-modal-content oc-modal-content--xl">
    <button class="oc-modal-close" type="button" command="close" commandfor="oc-wizard-demo" aria-label="Close">×</button>
    <div class="oc-block-wizard">
      <div class="oc-block-wizard-rail">
        <ol class="oc-stepper" aria-label="Setup steps">
          <li><button class="oc-stepper-item oc-stepper-item--done" type="button"><span class="oc-stepper-label">Company</span></button></li>
          <li><button class="oc-stepper-item oc-stepper-item--active" type="button" aria-current="step"><span class="oc-stepper-label">Invoicing</span></button></li>
          <li><button class="oc-stepper-item" type="button" disabled><span class="oc-stepper-label">Team</span></button></li>
        </ol>
      </div>
      <div class="oc-block-wizard-main">
        <div class="oc-modal-header"><h2 class="oc-modal-title" id="oc-wizard-title">Invoicing</h2><p class="oc-modal-description">Step 2 of 3</p></div>
        <div class="oc-block-wizard-step">
          <div class="oc-field"><label class="oc-field-label" for="oc-wizard-prefix">Invoice prefix</label><input class="oc-input" id="oc-wizard-prefix" value="INV-"></div>
          <div class="oc-field"><label class="oc-field-label" for="oc-wizard-next">Next number</label><input class="oc-input" id="oc-wizard-next" value="1001"></div>
        </div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline" type="button">Back</button>
          <button class="oc-btn" type="button">Next</button>
        </div>
      </div>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import { BlockWizardDialog, Button, FormField, Input } from "@birdycom/omniaui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [prefix, setPrefix] = useState("INV-");
  const [nextNumber, setNextNumber] = useState("1001");

  const steps = [
    { label: "Company", content: <FormField label="Company name"><Input defaultValue="Company 1" /></FormField> },
    {
      label: "Invoicing",
      content: (
        <>
          <FormField label="Invoice prefix"><Input value={prefix} onChange={(e) => setPrefix(e.target.value)} /></FormField>
          <FormField label="Next number"><Input value={nextNumber} onChange={(e) => setNextNumber(e.target.value)} /></FormField>
        </>
      ),
    },
    { label: "Team", content: <FormField label="Invite by e-mail"><Input type="email" placeholder="info@company1.example" /></FormField> },
  ];

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open setup wizard</Button>
      <BlockWizardDialog
        open={open}
        onOpenChange={setOpen}
        steps={steps}
        step={step}
        onStepChange={setStep}
        onFinish={() => setOpen(false)}
      />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBlockWizardDialog, OcButton, OcFormField, OcInput } from '@birdycom/omniaui-vue'

const open = ref(false)
const step = ref(1)
const steps = [{ label: 'Company' }, { label: 'Invoicing' }, { label: 'Team' }]
const company = ref('Company 1')
const prefix = ref('INV-')
const nextNumber = ref('1001')
const invite = ref('')
</script>

<template>
  <OcButton @click="open = true">Open setup wizard</OcButton>
  <OcBlockWizardDialog v-model:open="open" v-model:step="step" :steps="steps" @finish="step = 0">
    <template #step-0>
      <OcFormField label="Company name" v-slot="f"><OcInput :id="f.id" v-model="company" /></OcFormField>
    </template>
    <template #step-1>
      <OcFormField label="Invoice prefix" v-slot="f"><OcInput :id="f.id" v-model="prefix" /></OcFormField>
      <OcFormField label="Next number" v-slot="f"><OcInput :id="f.id" v-model="nextNumber" /></OcFormField>
    </template>
    <template #step-2>
      <OcFormField label="Invite by e-mail" v-slot="f"><OcInput :id="f.id" v-model="invite" type="email" placeholder="info@company1.example" /></OcFormField>
    </template>
  </OcBlockWizardDialog>
</template>
```

Blade:

```blade
<x-oc::block.wizard-dialog
    id="oc-wizard-demo"
    :steps="['Company', 'Invoicing', 'Team']"
    :current="2"
    title="Invoicing"
    description="Step 2 of 3"
    trigger="Open setup wizard"
>
    <x-oc::form-field label="Invoice prefix" for="oc-wizard-prefix">
        <x-oc::input id="oc-wizard-prefix" name="prefix" value="INV-" />
    </x-oc::form-field>
    <x-oc::form-field label="Next number" for="oc-wizard-next">
        <x-oc::input id="oc-wizard-next" name="next_number" value="1001" />
    </x-oc::form-field>
    <x-slot:footer>
        <x-oc::button variant="outline">Back</x-oc::button>
        <x-oc::button type="submit">Next</x-oc::button>
    </x-slot:footer>
</x-oc::block.wizard-dialog>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SetupWizard extends Component
{
    public array $steps = ['Company', 'Invoicing', 'Team'];

    public int $step = 2;

    public string $company = 'Company 1';

    public string $prefix = 'INV-';

    public string $nextNumber = '1001';

    public string $invite = '';

    public function back(): void
    {
        $this->step = max(1, $this->step - 1);
    }

    public function next(): void
    {
        if ($this->step < count($this->steps)) {
            $this->step++;

            return;
        }
        // save the settings, then close the dialog in the browser
        $this->dispatch('wizard-done');
    }

    public function render()
    {
        return view('livewire.setup-wizard');
    }
}

{{-- resources/views/livewire/setup-wizard.blade.php --}}
<div>
    <x-oc::block.wizard-dialog
        id="oc-wizard-demo"
        wire:ignore.self
        :steps="$steps"
        :current="$step"
        :title="$steps[$step - 1]"
        :description="'Step '.$step.' of '.count($steps)"
        trigger="Open setup wizard"
    >
        @if ($step === 1)
            <x-oc::form-field label="Company name" for="oc-wizard-company">
                <x-oc::wire.input model="company" id="oc-wizard-company" />
            </x-oc::form-field>
        @elseif ($step === 2)
            <x-oc::form-field label="Invoice prefix" for="oc-wizard-prefix">
                <x-oc::wire.input model="prefix" id="oc-wizard-prefix" />
            </x-oc::form-field>
            <x-oc::form-field label="Next number" for="oc-wizard-next">
                <x-oc::wire.input model="nextNumber" id="oc-wizard-next" />
            </x-oc::form-field>
        @else
            <x-oc::form-field label="Invite by e-mail" for="oc-wizard-invite">
                <x-oc::wire.input model="invite" id="oc-wizard-invite" type="email" placeholder="info@company1.example" />
            </x-oc::form-field>
        @endif
        <x-slot:footer>
            <x-oc::button variant="outline" wire:click="back" :disabled="$step === 1">Back</x-oc::button>
            <x-oc::button wire:click="next">{{ $step === count($steps) ? 'Finish' : 'Next' }}</x-oc::button>
        </x-slot:footer>
    </x-oc::block.wizard-dialog>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn" type="button" command="show-modal" commandfor="oc-wizard-demo">Open setup wizard</button>

    <dialog class="oc-modal" id="oc-wizard-demo" closedby="closerequest" aria-labelledby="oc-wizard-title">
      <div class="oc-modal-content oc-modal-content--xl">
        <button class="oc-modal-close" type="button" command="close" commandfor="oc-wizard-demo" aria-label="Close">×</button>
        <div class="oc-block-wizard">
          <div class="oc-block-wizard-rail">
            <ol class="oc-stepper" aria-label="Setup steps">
              <li><button class="oc-stepper-item oc-stepper-item--done" type="button"><span class="oc-stepper-label">Company</span></button></li>
              <li><button class="oc-stepper-item oc-stepper-item--active" type="button" aria-current="step"><span class="oc-stepper-label">Invoicing</span></button></li>
              <li><button class="oc-stepper-item" type="button" disabled><span class="oc-stepper-label">Team</span></button></li>
            </ol>
          </div>
          <div class="oc-block-wizard-main">
            <div class="oc-modal-header"><h2 class="oc-modal-title" id="oc-wizard-title">Invoicing</h2><p class="oc-modal-description">Step 2 of 3</p></div>
            <div class="oc-block-wizard-step">
              <div class="oc-field"><label class="oc-field-label" for="oc-wizard-prefix">Invoice prefix</label><input class="oc-input" id="oc-wizard-prefix" value="INV-"></div>
              <div class="oc-field"><label class="oc-field-label" for="oc-wizard-next">Next number</label><input class="oc-input" id="oc-wizard-next" value="1001"></div>
            </div>
            <div class="oc-modal-footer">
              <button class="oc-btn oc-btn--outline" type="button">Back</button>
              <button class="oc-btn" type="button">Next</button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add wizard-dialog
# React, Vue and Blade
npx omniaui add wizard-dialog -f react
npx omniaui add wizard-dialog -f vue
npx omniaui add wizard-dialog -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: stepper rail, step content (one per step), footer (back, next/finish).

| Class / attribute | Description |
| --- | --- |
| `dialog.oc-modal > .oc-modal-content.oc-modal-content--xl` | Dialog shell |
| `.oc-block-wizard` | Rail + main (row from 48rem, column below) |
| `.oc-block-wizard-rail` | Contains an `ol.oc-stepper` |
| `.oc-block-wizard-main` | Right column |
| `.oc-block-wizard-step` | One step's content (`hidden` when inactive) |
| `.oc-modal-footer` | Back / Next buttons |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockWizardDialog } from "@birdycom/omniaui-react";
<BlockWizardDialog />
<!-- Vue -->
import { OcBlockWizardDialog } from "@birdycom/omniaui-vue";
<OcBlockWizardDialog />
<!-- Laravel Blade -->
<x-oc::block.wizard-dialog />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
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
| `packages/blocks/blocks/wizard-dialog.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockWizardDialog.tsx` / `packages/vue/src/blocks/OcBlockWizardDialog.vue` | Wrappers |
| `resources/views/components/block/wizard-dialog.blade.php` | Laravel: `<x-oc::block.wizard-dialog>` |
