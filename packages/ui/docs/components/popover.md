# Popover

Source: https://omniaui.eu/ui/components/popover (version 0.19.11)

Free-form content in the top layer, tethered to its trigger. For lists of actions use the dropdown component. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/popover.html`.

Click Dimensions: a small panel with fields opens next to the button. Escape or a click outside closes it.

#### Popover

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-popover-demo">Dimensions</button>
<div class="oc-popover" id="oc-popover-demo" popover="">
  <h3 class="oc-popover-title">Dimensions</h3>
  <p class="oc-popover-text">Set the width and height of the layer.</p>
  <div class="oc-field mt-0.7">
    <label class="oc-field-label" for="oc-popover-width">Width</label>
    <input class="oc-input" id="oc-popover-width" value="100%">
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { FormField, Input, Popover } from "@birdycom/omniaui-react";

export function Example() {
  const [width, setWidth] = useState("100%");
  return (
    <Popover trigger="Dimensions" title="Dimensions" text="Set the width and height of the layer.">
      <FormField label="Width" className="mt-0.7">
        <Input value={width} onChange={(e) => setWidth(e.target.value)} />
      </FormField>
    </Popover>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFormField, OcInput, OcPopover } from '@birdycom/omniaui-vue'

const width = ref('100%')
</script>

<template>
  <OcPopover label="Dimensions" title="Dimensions" text="Set the width and height of the layer.">
    <OcFormField label="Width" class="mt-0.7" v-slot="f">
      <OcInput :id="f.id" v-model="width" />
    </OcFormField>
  </OcPopover>
</template>
```

Blade:

```blade
<x-oc::popover id="oc-popover-demo" trigger="Dimensions" title="Dimensions" text="Set the width and height of the layer.">
    <x-oc::form-field label="Width" for="oc-popover-width" class="mt-0.7">
        <x-oc::input id="oc-popover-width" name="width" value="100%" />
    </x-oc::form-field>
</x-oc::popover>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LayerDimensions extends Component
{
    public string $width = '100%';

    public function render()
    {
        return view('livewire.layer-dimensions');
    }
}

{{-- resources/views/livewire/layer-dimensions.blade.php --}}
<div>
    {{-- wire:ignore.self keeps the popover open while Livewire updates the field --}}
    <x-oc::popover id="oc-popover-demo" wire:ignore.self trigger="Dimensions" title="Dimensions" text="Set the width and height of the layer.">
        <x-oc::form-field label="Width" for="oc-popover-width" class="mt-0.7">
            <x-oc::wire.input model="width" blur id="oc-popover-width" />
        </x-oc::form-field>
    </x-oc::popover>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-popover-demo">Dimensions</button>
    <div class="oc-popover" id="oc-popover-demo" popover="">
      <h3 class="oc-popover-title">Dimensions</h3>
      <p class="oc-popover-text">Set the width and height of the layer.</p>
      <div class="oc-field mt-0.7">
        <label class="oc-field-label" for="oc-popover-width">Width</label>
        <input class="oc-input" id="oc-popover-width" value="100%">
      </div>
    </div>
    """
}
```

### Compound API, side and align

Leave out `trigger` and build the popover from parts: `PopoverTrigger` opens it (it is also the anchor), `PopoverContent` is the panel with `side` (top, right, bottom, left), `align` (start, center, end) and `sideOffset`, and `PopoverAnchor` positions the panel against another element. The open state can be controlled with `open` + `onOpenChange` (Vue `v-model:open`); Escape and a click outside report back. In the HTML, `data-side` and `data-align` set the position. Blade: `<x-oc::popover id>` with `.trigger` and `.content`; `model` ties the open state to a Livewire property.

#### Popover - compound

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-popover-filters" aria-controls="oc-popover-filters" aria-haspopup="dialog">Filter</button>
<div class="oc-popover oc-popover--offset-8" id="oc-popover-filters" role="dialog" data-side="right" data-align="start" popover="">
  <h3 class="oc-popover-title">Filters</h3>
  <p class="oc-popover-text">Show customers of Company 1 only.</p>
  <label class="gap-0.5 flex align-items-center mt-0.7"><input class="oc-checkbox" type="checkbox" checked> Active customers</label>
</div>
```

React:

```tsx
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@birdycom/omniaui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(true);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger>Filter</PopoverTrigger>
      <PopoverContent side="right" align="start" sideOffset={8} title="Filters" text="Show customers of Company 1 only.">
        <label className="gap-0.5 flex align-items-center mt-0.7">
          <input className="oc-checkbox" type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active customers
        </label>
      </PopoverContent>
    </Popover>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcPopover, OcPopoverContent, OcPopoverTrigger } from '@birdycom/omniaui-vue'

const open = ref(false)
const active = ref(true)
</script>

<template>
  <OcPopover id="oc-popover-filters" v-model:open="open">
    <OcPopoverTrigger>Filter</OcPopoverTrigger>
    <OcPopoverContent side="right" align="start" :side-offset="8" title="Filters" text="Show customers of Company 1 only.">
      <label class="gap-0.5 flex align-items-center mt-0.7"><input class="oc-checkbox" v-model="active" type="checkbox"> Active customers</label>
    </OcPopoverContent>
  </OcPopover>
</template>
```

Blade:

```blade
<x-oc::popover id="oc-popover-filters">
    <x-oc::popover.trigger>Filter</x-oc::popover.trigger>
    <x-oc::popover.content side="right" align="start" offset="8" title="Filters" text="Show customers of Company 1 only.">
        <label class="gap-0.5 flex align-items-center mt-0.7"><input class="oc-checkbox" type="checkbox" name="active" checked> Active customers</label>
    </x-oc::popover.content>
</x-oc::popover>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomerFilters extends Component
{
    public bool $filtersOpen = false;

    public bool $active = true;

    public function render()
    {
        return view('livewire.customer-filters');
    }
}

{{-- resources/views/livewire/customer-filters.blade.php --}}
<div>
    {{-- model: the open state follows $filtersOpen (and the other way round), so the panel stays open while Livewire redraws. --}}
    <x-oc::popover id="oc-popover-filters" model="filtersOpen">
        <x-oc::popover.trigger>Filter</x-oc::popover.trigger>
        <x-oc::popover.content side="right" align="start" offset="8" title="Filters" text="Show customers of Company 1 only.">
            <label class="gap-0.5 flex align-items-center mt-0.7"><input class="oc-checkbox" type="checkbox" wire:model.live="active"> Active customers</label>
        </x-oc::popover.content>
    </x-oc::popover>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-popover-filters" aria-controls="oc-popover-filters" aria-haspopup="dialog">Filter</button>
    <div class="oc-popover oc-popover--offset-8" id="oc-popover-filters" role="dialog" data-side="right" data-align="start" popover="">
      <h3 class="oc-popover-title">Filters</h3>
      <p class="oc-popover-text">Show customers of Company 1 only.</p>
      <label class="gap-0.5 flex align-items-center mt-0.7"><input class="oc-checkbox" type="checkbox" checked> Active customers</label>
    </div>
    """
}
```

### Trigger width and lazy content

`matchTriggerWidth` makes the panel exactly as wide as its trigger (or `PopoverAnchor`): `data-match-width` with CSS `anchor-size(width)`, and the trigger width in px from the wrapper in browsers without anchor positioning. `lazy` renders the content only from the first open on (heavy lists, data that loads when the panel opens); with `unmountOnClose` it is removed again when the panel closes. Without anchor positioning the measured fallback now flips to the other side when there is no room and shifts the panel back into the viewport. Blade: `match-trigger-width` on `<x-oc::popover.content>`; there the content is rendered on the server, so `lazy` is React and Vue only (use Livewire `lazy` components for server content).

#### Popover - trigger width

HTML:

```html
<button class="oc-btn oc-btn--outline inline-size-16 oc-btn--between" type="button" popovertarget="oc-popover-match" aria-controls="oc-popover-match" aria-haspopup="dialog">Customer 1 <span aria-hidden="true">▾</span></button>
<div class="oc-popover" id="oc-popover-match" role="dialog" data-side="bottom" data-align="start" data-match-width="" popover="">
  <h3 class="oc-popover-title">Customer 1</h3>
  <p class="oc-popover-text">info@company1.example</p>
  <p class="oc-popover-text">Company 1, 3 open invoices</p>
</div>
```

React:

```tsx
import { Popover, PopoverContent, PopoverTrigger } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger className="justify-between inline-size-16">Customer 1</PopoverTrigger>
      <PopoverContent matchTriggerWidth lazy title="Customer 1">
        <p className="oc-popover-text">info@company1.example</p>
        <p className="oc-popover-text">Company 1, 3 open invoices</p>
      </PopoverContent>
    </Popover>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPopover, OcPopoverContent, OcPopoverTrigger } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcPopover id="oc-popover-match">
    <OcPopoverTrigger class="justify-between inline-size-16">Customer 1</OcPopoverTrigger>
    <OcPopoverContent match-trigger-width lazy title="Customer 1">
      <p class="oc-popover-text">info@company1.example</p>
      <p class="oc-popover-text">Company 1, 3 open invoices</p>
    </OcPopoverContent>
  </OcPopover>
</template>
```

Blade:

```blade
<x-oc::popover id="oc-popover-match">
    <x-oc::popover.trigger class="justify-between inline-size-16">Customer 1</x-oc::popover.trigger>
    <x-oc::popover.content match-trigger-width title="Customer 1">
        <p class="oc-popover-text">info@company1.example</p>
        <p class="oc-popover-text">Company 1, 3 open invoices</p>
    </x-oc::popover.content>
</x-oc::popover>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomerCard extends Component
{
    public bool $cardOpen = false;

    public function render()
    {
        return view('livewire.customer-card');
    }
}

{{-- resources/views/livewire/customer-card.blade.php --}}
<div>
    <x-oc::popover id="oc-popover-match" model="cardOpen">
        <x-oc::popover.trigger class="justify-between inline-size-16">Customer 1</x-oc::popover.trigger>
        <x-oc::popover.content match-trigger-width title="Customer 1">
            @if ($cardOpen)
                <p class="oc-popover-text">info@company1.example</p>
                <p class="oc-popover-text">Company 1, 3 open invoices</p>
            @endif
        </x-oc::popover.content>
    </x-oc::popover>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline inline-size-16 oc-btn--between" type="button" popovertarget="oc-popover-match" aria-controls="oc-popover-match" aria-haspopup="dialog">Customer 1 <span aria-hidden="true">▾</span></button>
    <div class="oc-popover" id="oc-popover-match" role="dialog" data-side="bottom" data-align="start" data-match-width="" popover="">
      <h3 class="oc-popover-title">Customer 1</h3>
      <p class="oc-popover-text">info@company1.example</p>
      <p class="oc-popover-text">Company 1, 3 open invoices</p>
    </div>
    """
}
```

**Blade has no `lazy`.** A Blade popover is rendered on the server with the rest of the page, so its content is already in the HTML before the panel opens; there is nothing for the browser to postpone. Need content that loads only when the panel opens? With Livewire, bind the open state with `model` and wrap the content in `@if ($cardOpen)` (the Livewire tab above), or put a Livewire component with `lazy` inside the panel. Without Livewire, fetch the content yourself on the `toggle` event of the panel (`event.newState === "open"`).

### In a sheet, drawer or dialog

A popover opened while its trigger still moves (a sheet or drawer sliding in, a dialog scaling up) opens once the trigger stands still, right at its place. Without that, Firefox shows the panel where the trigger was a moment earlier, and it trails behind during the slide. React and Vue do this on their own. Plain HTML, Blade and Livewire load the small script `oc-popover.js`: `npx omniaui copy-js popover` copies it to `public/js`, and `<script type="module" src="/js/oc-popover.js"></script>` in the layout starts it. It holds back an open from `popovertarget`, `commandfor` or `showPopover({ source })` (the Livewire `model`) until the trigger has arrived, then opens it with the same trigger as source. It writes no style; the closed panel has `data-oc-settling` while it waits. Without the script a popover still works and simply opens at once.

#### Popover - in a sheet

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-popover-sheet">Edit layer</button>
<dialog class="oc-sheet" id="oc-popover-sheet" closedby="any" aria-labelledby="oc-popover-sheet-title">
  <div class="oc-sheet-content">
    <button class="oc-sheet-close" type="button" command="close" commandfor="oc-popover-sheet" aria-label="Close">×</button>
    <div class="oc-sheet-header">
      <h2 class="oc-sheet-title" id="oc-popover-sheet-title">Layer of Company 1</h2>
      <p class="oc-sheet-description">Size and position of the layer.</p>
    </div>
    <div class="oc-sheet-body">
      <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-popover-in-sheet" aria-controls="oc-popover-in-sheet" aria-haspopup="dialog">Dimensions</button>
      <div class="oc-popover" id="oc-popover-in-sheet" role="dialog" data-side="bottom" data-align="start" popover="">
        <h3 class="oc-popover-title">Dimensions</h3>
        <p class="oc-popover-text">Set the width and height of the layer.</p>
        <div class="oc-field mt-0.7">
          <label class="oc-field-label" for="oc-popover-sheet-width">Width</label>
          <input class="oc-input" id="oc-popover-sheet-width" value="100%">
        </div>
      </div>
    </div>
    <div class="oc-sheet-footer">
      <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-popover-sheet">Cancel</button>
      <button class="oc-btn" type="button" command="close" commandfor="oc-popover-sheet">Save</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import { Button, FormField, Input, ModalClose, Popover, PopoverContent, PopoverTrigger, Sheet } from "@birdycom/omniaui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState("100%");
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Edit layer</Button>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="Layer of Company 1"
        description="Size and position of the layer."
        footer={<>
          <ModalClose variant="outline">Cancel</ModalClose>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </>}
      >
        {/* waits on its own while the sheet slides in */}
        <Popover>
          <PopoverTrigger>Dimensions</PopoverTrigger>
          <PopoverContent title="Dimensions" text="Set the width and height of the layer.">
            <FormField label="Width" className="mt-0.7">
              <Input value={width} onChange={(e) => setWidth(e.target.value)} />
            </FormField>
          </PopoverContent>
        </Popover>
      </Sheet>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcButton, OcFormField, OcInput, OcPopover, OcPopoverContent, OcPopoverTrigger, OcSheet } from '@birdycom/omniaui-vue'

const open = ref(false)
const width = ref('100%')
</script>

<template>
  <OcButton variant="outline" @click="open = true">Edit layer</OcButton>
  <OcSheet v-model:open="open" title="Layer of Company 1" description="Size and position of the layer.">
    <!-- waits on its own while the sheet slides in -->
    <OcPopover id="oc-popover-in-sheet">
      <OcPopoverTrigger>Dimensions</OcPopoverTrigger>
      <OcPopoverContent title="Dimensions" text="Set the width and height of the layer.">
        <OcFormField label="Width" class="mt-0.7" v-slot="f">
          <OcInput :id="f.id" v-model="width" />
        </OcFormField>
      </OcPopoverContent>
    </OcPopover>
    <template #footer="{ close }">
      <OcButton variant="outline" @click="close">Cancel</OcButton>
      <OcButton @click="close()">Save</OcButton>
    </template>
  </OcSheet>
</template>
```

Blade:

```blade
{{-- In the layout, once: npx omniaui copy-js popover --}}
<script type="module" src="/js/oc-popover.js"></script>

<x-oc::sheet id="oc-popover-sheet" title="Layer of Company 1" description="Size and position of the layer.">
    <x-slot:trigger>
        <x-oc::button variant="outline" command="show-modal" commandfor="oc-popover-sheet">Edit layer</x-oc::button>
    </x-slot:trigger>
    <x-oc::popover id="oc-popover-in-sheet">
        <x-oc::popover.trigger>Dimensions</x-oc::popover.trigger>
        <x-oc::popover.content title="Dimensions" text="Set the width and height of the layer.">
            <x-oc::form-field label="Width" for="oc-popover-sheet-width" class="mt-0.7">
                <x-oc::input id="oc-popover-sheet-width" name="width" value="100%" />
            </x-oc::form-field>
        </x-oc::popover.content>
    </x-oc::popover>
    <x-slot:footer>
        <x-oc::button variant="outline" command="close" commandfor="oc-popover-sheet">Cancel</x-oc::button>
        <x-oc::button command="close" commandfor="oc-popover-sheet">Save</x-oc::button>
    </x-slot:footer>
</x-oc::sheet>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class LayerSheet extends Component
{
    use WithOcModal;

    public bool $dimensionsOpen = false;

    public string $width = '100%';

    public function render()
    {
        return view('livewire.layer-sheet');
    }
}

{{-- resources/views/livewire/layer-sheet.blade.php --}}
{{-- the layout loads /js/oc-popover.js (npx omniaui copy-js popover) --}}
<div>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="openOcModal('layer')">Edit layer</button>
    <x-oc::wire.sheet name="layer" title="Layer of Company 1" description="Size and position of the layer.">
        {{-- model: also an open from the server waits until the sheet has arrived --}}
        <x-oc::popover id="oc-popover-in-sheet" model="dimensionsOpen">
            <x-oc::popover.trigger>Dimensions</x-oc::popover.trigger>
            <x-oc::popover.content title="Dimensions" text="Set the width and height of the layer.">
                <x-oc::form-field label="Width" for="oc-popover-sheet-width" class="mt-0.7">
                    <x-oc::wire.input model="width" blur id="oc-popover-sheet-width" />
                </x-oc::form-field>
            </x-oc::popover.content>
        </x-oc::popover>
        <x-slot:footer>
            <button class="oc-btn oc-btn--outline" type="button" x-on:click="open = false">Cancel</button>
            <button class="oc-btn" type="button" x-on:click="open = false">Save</button>
        </x-slot:footer>
    </x-oc::wire.sheet>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-popover-sheet">Edit layer</button>
    <dialog class="oc-sheet" id="oc-popover-sheet" closedby="any" aria-labelledby="oc-popover-sheet-title">
      <div class="oc-sheet-content">
        <button class="oc-sheet-close" type="button" command="close" commandfor="oc-popover-sheet" aria-label="Close">×</button>
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-popover-sheet-title">Layer of Company 1</h2>
          <p class="oc-sheet-description">Size and position of the layer.</p>
        </div>
        <div class="oc-sheet-body">
          <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-popover-in-sheet" aria-controls="oc-popover-in-sheet" aria-haspopup="dialog">Dimensions</button>
          <div class="oc-popover" id="oc-popover-in-sheet" role="dialog" data-side="bottom" data-align="start" popover="">
            <h3 class="oc-popover-title">Dimensions</h3>
            <p class="oc-popover-text">Set the width and height of the layer.</p>
            <div class="oc-field mt-0.7">
              <label class="oc-field-label" for="oc-popover-sheet-width">Width</label>
              <input class="oc-input" id="oc-popover-sheet-width" value="100%">
            </div>
          </div>
        </div>
        <div class="oc-sheet-footer">
          <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-popover-sheet">Cancel</button>
          <button class="oc-btn" type="button" command="close" commandfor="oc-popover-sheet">Save</button>
        </div>
      </div>
    </dialog>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-popover[popover]` | The panel. Sizes: `--sm`, `--lg`. |
| `.oc-popover-title / -text` | Optional heading and body text |
| `button[popovertarget]` | Trigger |
| `[data-side]` / `[data-align]` | Position of the panel (0.17.0): `top`, `right`, `bottom` (default), `left`; `start` (default), `center`, `end`. `--oc-popover-offset` sets the gap (default 4px). Styles in `parts/app-compound-overlays.css`. |
| Anchor (0.18.0) | The panel is placed against the element it opens from: a click on `button[popovertarget]` in plain HTML; in React and Vue every open (a trigger click, controlled `open`, `defaultOpen`) uses `showPopover({ source })` with the `PopoverAnchor` or else the trigger as source. No anchor name in a style. Without a script in Chrome / Edge 137, Firefox 147 and Safari 26 and newer; older browsers use the script (it measures the trigger); for the user nothing changes. |
| `oc-popover.js`, `[data-oc-settling]` | 0.18.0: an open while the trigger still moves (a sheet, drawer or dialog animating in) waits until it stands still, then opens with that trigger as source. Built into React and Vue; plain HTML, Blade and Livewire load `/js/oc-popover.js` (`npx omniaui copy-js popover`). The closed panel has `data-oc-settling` while it waits; removing it cancels the open. Without the script the panel opens at once. |
| `[data-match-width]` | 0.18.0: the panel is as wide as its trigger or anchor (`inline-size: anchor-size(width)`; the wrappers set the width in px where the browser has no anchor positioning). |
| `lazy`, `unmountOnClose`, `matchTriggerWidth` | 0.18.0 props of `PopoverContent` (Vue `lazy`, `unmount-on-close`, `match-trigger-width`): content only from the first open on (and only while open), and the trigger width. Blade: `match-trigger-width`. |
| React `PopoverTrigger`, `PopoverContent`, `PopoverAnchor`, `PopoverClose` | Compound popover (0.17.0) inside `<Popover>` without `trigger`: `open` / `defaultOpen` / `onOpenChange` on the root, `asChild` on trigger and anchor, `side`, `align`, `sideOffset` on the content. The anchor uses CSS anchor positioning (`anchor-name` / `position-anchor`), with a measured fallback in browsers without it. Vue: `OcPopoverTrigger`, `OcPopoverContent`, `OcPopoverAnchor` in `OcPopover` (`v-model:open`). Blade: `<x-oc::popover.trigger>` and `.content` (`side`, `align`, `offset`), `model` on the root for Livewire. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Popover } from "@birdycom/omniaui-react";
<Popover />
<!-- Vue -->
import { OcPopover } from "@birdycom/omniaui-vue";
<OcPopover />
<!-- Laravel Blade -->
<x-oc::popover />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/popover.json` (also in the npm package).

### React

#### `<Popover>`

Trigger + `<div class="oc-popover" popover>` floating panel. Without `trigger`: root of the compound Popover.

| Prop | Type | Description |
| --- | --- | --- |
| `trigger` | `ReactNode` | Content of the trigger button. Leave it out for the compound API: `<PopoverTrigger>`, `<PopoverContent>` (and `<PopoverAnchor>`) as children. |
| `triggerProps` | `ButtonProps` |  |
| `size` | `"sm" \| "md" \| "lg"` |  |
| `title` | `ReactNode` |  |
| `text` | `ReactNode` | Short body text (`oc-popover-text`). |
| `open` | `boolean` | Compound API: open state (controlled); with `onOpenChange`. |
| `defaultOpen` | `boolean` | Compound API: open on the first render (uncontrolled). |
| `onOpenChange` | `(open: boolean) => void` | Compound API: called with the new open state (trigger click, Esc, outside click, close()). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcPopover>`

Floating panel on the popover attribute + anchor positioning. Trigger = `trigger` slot (scoped: { id }) or a default outline button with `label`. Default slot = panel content. Classes: .oc-popover(--sm/--lg), -title, -text. Attributes land on the panel. Compound (0.17.0): put OcPopoverTrigger, OcPopoverContent (and OcPopoverAnchor) in the default slot; the open state is v-model:open (or default-open), the default slot is then scoped: { open, close }.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `title` | `string` | — |  |
| `text` | `string` | — |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `defaultOpen` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean \| undefined` | `undefined` |

| Slot |
| --- |
| `default` |
| `trigger` |

#### `<OcPopoverAnchor>`

Anchor of the compound OcPopover (0.17.0): OcPopoverContent is positioned against this element instead of the trigger. 0.18.0: the panel opens with this element as its source (showPopover({ source })), so CSS anchor positioning uses it without an anchor name in a style; a getBoundingClientRect fallback where the browser has no anchor positioning.

| Slot |
| --- |
| `default` |

#### `<OcPopoverContent>`

Panel of the compound OcPopover (0.17.0): <div class="oc-popover" popover>, shown and hidden from the v-model:open state; trigger clicks, Esc and outside clicks update it. side: top | right | bottom (default) | left; align: start (default) | center | end; side-offset in px (default 4). title / text as in OcPopover. Default slot (scoped: { close }). 0.18.0: lazy (the default slot renders from the first open on; with unmount-on-close only while open), match-trigger-width (as wide as the trigger or anchor: data-match-width + CSS anchor-size, px fallback), and the fallback placement (no anchor positioning) flips to the other side and shifts to stay inside the viewport. Classes: .oc-popover(--sm/--lg)[data-side][data-align][data-match-width], -title, -text

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` |  |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` |  |
| `sideOffset` | `number` | — |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `title` | `string` | — |  |
| `text` | `string` | — |  |
| `lazy` | `boolean` | — | 0.18.0: render the default slot only from the first open on |
| `unmountOnClose` | `boolean` | — | 0.18.0: with lazy, unmount the slot again when the panel closes |
| `matchTriggerWidth` | `boolean` | — | 0.18.0: as wide as the trigger (or OcPopoverAnchor) |

| Slot |
| --- |
| `default` |

#### `<OcPopoverTrigger>`

Trigger of the compound OcPopover (0.17.0): an outline OcButton with popovertarget (so it is also the implicit anchor), or with as-child the only element in the default slot (it must be a <button>). Classes: .oc-btn

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'ghost' \| 'link'` | `'outline'` |  |
| `asChild` | `boolean` | — | Merge the trigger into the only slot element (a <button>) instead of rendering one. |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::popover>`

| Prop | Default |
| --- | --- |
| `id` | `null` |
| `title` | `null` |
| `text` | `null` |
| `size` | `null` |
| `trigger` | `'Open'` |
| `variant` | `'outline'` |
| `model` | `null` |

#### `<x-oc::popover.content>`

| Prop | Default |
| --- | --- |
| `side` | `'bottom'` |
| `align` | `'start'` |
| `offset` | `null` |
| `size` | `null` |
| `title` | `null` |
| `text` | `null` |
| `id` | `'oc-popover'` |
| `model` | `null` |
| `matchTriggerWidth` | `false` |

#### `<x-oc::popover.trigger>`

| Prop | Default |
| --- | --- |
| `variant` | `'outline'` |
| `size` | `null` |
| `id` | `'oc-popover'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size) | ✓ 57 (earlier ◐ 8) | ✓ 79 (earlier ◐ 79) | ✓ 41 | ✓ 12.1 (earlier ◐ 5.1) | ✓ 44 (earlier ◐ 15) | ✓ 57 (earlier ◐ 18) | ✓ 41 | ✓ 12.2 (earlier ◐ 5) | ✓ 7.0 (earlier ◐ 1.0) | ✓ 43 (earlier ◐ 14) |
| [`anchor-name`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-name) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 27.0 | ✓ 83 |
| [`position-anchor`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-anchor) | ✓ 151 | ✓ 151 | ✓ 151 | ✓ 27 | ✓ 135 | ✓ 151 | ✓ 151 | ✓ 27 | ◐ 28.0 | ✓ 101 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- position-anchor, Samsung Internet: partial implementation; The initial value is auto instead of normal (see bug 460415950).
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
| `packages/ui/snippets/popover.html` | Copy-paste markup |
| `packages/react/src/components/Popover.tsx` / `packages/vue/src/components/OcPopover.vue` | Wrappers |
| `resources/views/components/popover.blade.php` | Laravel: `<x-oc::popover>` |
