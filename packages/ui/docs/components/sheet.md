# Sheet

Source: https://omniaui.eu/ui/components/sheet (version 0.19.11)

A modal panel that slides in from an edge. Opens with invoker commands, closes with Esc, the close button or a click on the backdrop (`closedby="any"`). Also the mobile container for the sidebar. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/sheet.html`.

#### Sheet

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-demo">Open sheet</button>

<dialog class="oc-sheet" id="oc-sheet-demo" closedby="any" aria-labelledby="oc-sheet-demo-title">
  <div class="oc-sheet-content">
    <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-demo" aria-label="Close">×</button>
    <div class="oc-sheet-header">
      <h2 class="oc-sheet-title" id="oc-sheet-demo-title">Table design</h2>
      <p class="oc-sheet-description">Choose the columns you want to see.</p>
    </div>
    <div class="oc-sheet-body">
      <div class="oc-field-group">
        <label><input class="oc-checkbox" type="checkbox" checked> Name</label>
        <label><input class="oc-checkbox" type="checkbox" checked> E-mail</label>
        <label><input class="oc-checkbox" type="checkbox"> Phone</label>
      </div>
    </div>
    <div class="oc-sheet-footer">
      <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-sheet-demo">Cancel</button>
      <button class="oc-btn" type="button" command="close" commandfor="oc-sheet-demo">Save</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
<Button variant="outline" onClick={() => setOpen(true)}>Open sheet</Button>
<Sheet
  open={open}
  onOpenChange={setOpen}
  title="Table design"
  description="Choose the columns you want to see."
  footer={<>
    <ModalClose variant="outline">Cancel</ModalClose>
    <Button onClick={() => { save(columns); setOpen(false); }}>Save</Button>
  </>}
>
  <FieldGroup>
    <Checkbox label="Name" checked={columns.name} onChange={(e) => toggle("name", e.target.checked)} />
    <Checkbox label="E-mail" checked={columns.email} onChange={(e) => toggle("email", e.target.checked)} />
    <Checkbox label="Phone" checked={columns.phone} onChange={(e) => toggle("phone", e.target.checked)} />
  </FieldGroup>
</Sheet>
```

Vue:

```vue
<OcButton variant="outline" @click="open = true">Open sheet</OcButton>
<OcSheet v-model:open="open" title="Table design" description="Choose the columns you want to see.">
  <div class="oc-field-group">
    <OcCheckbox v-model="columns" value="name" label="Name" />
    <OcCheckbox v-model="columns" value="email" label="E-mail" />
    <OcCheckbox v-model="columns" value="phone" label="Phone" />
  </div>
  <template #footer="{ close }">
    <OcButton variant="outline" @click="close">Cancel</OcButton>
    <OcButton @click="save(columns); close()">Save</OcButton>
  </template>
</OcSheet>
```

Blade:

```blade
<x-oc::sheet id="table-design" title="Table design" description="Choose the columns you want to see.">
    <x-slot:trigger><button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="table-design">Open sheet</button></x-slot:trigger>
    <form id="table-design-form" class="oc-field-group" method="post" action="{{ route('columns.update') }}">
        @csrf
        <x-oc::checkbox name="columns[]" value="name" label="Name" checked />
        <x-oc::checkbox name="columns[]" value="email" label="E-mail" checked />
        <x-oc::checkbox name="columns[]" value="phone" label="Phone" />
    </form>
    <x-slot:footer>
        <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="table-design">Cancel</button>
        <button class="oc-btn" type="submit" form="table-design-form">Save</button>
    </x-slot:footer>
</x-oc::sheet>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class TableDesign extends Component
{
    use WithOcModal;

    /** @var list<string> */
    public array $columns = ['name', 'email'];

    public function save(): void
    {
        // store $this->columns as the user's table preference
        $this->closeOcModal('columns');
    }

    public function render()
    {
        return view('livewire.table-design');
    }
}

{{-- resources/views/livewire/table-design.blade.php --}}
<div>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="openOcModal('columns')">Open sheet</button>
    <x-oc::wire.sheet name="columns" title="Table design" description="Choose the columns you want to see.">
        <div class="oc-field-group">
            <x-oc::wire.checkbox model="columns" value="name" label="Name" />
            <x-oc::wire.checkbox model="columns" value="email" label="E-mail" />
            <x-oc::wire.checkbox model="columns" value="phone" label="Phone" />
        </div>
        <x-slot:footer>
            <button class="oc-btn oc-btn--outline" type="button" x-on:click="open = false">Cancel</button>
            <button class="oc-btn" type="button" wire:click="save">Save</button>
        </x-slot:footer>
    </x-oc::wire.sheet>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-demo">Open sheet</button>

    <dialog class="oc-sheet" id="oc-sheet-demo" closedby="any" aria-labelledby="oc-sheet-demo-title">
      <div class="oc-sheet-content">
        <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-demo" aria-label="Close">×</button>
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-sheet-demo-title">Table design</h2>
          <p class="oc-sheet-description">Choose the columns you want to see.</p>
        </div>
        <div class="oc-sheet-body">
          <div class="oc-field-group">
            <label><input class="oc-checkbox" type="checkbox" checked> Name</label>
            <label><input class="oc-checkbox" type="checkbox" checked> E-mail</label>
            <label><input class="oc-checkbox" type="checkbox"> Phone</label>
          </div>
        </div>
        <div class="oc-sheet-footer">
          <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-sheet-demo">Cancel</button>
          <button class="oc-btn" type="button" command="close" commandfor="oc-sheet-demo">Save</button>
        </div>
      </div>
    </dialog>
    """
}
```

### Sides

Open each one: the panel slides in from its edge and slides back out when it closes (Esc, the cross, Done or a click on the backdrop), while the backdrop fades. `--left`, `--top` and `--bottom` pick the edge; the default is the right.

#### Sheet - sides

HTML:

```html
<div class="gap-0.7 flex flex-wrap">
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-left">From the left</button>
<dialog class="oc-sheet oc-sheet--left" id="oc-sheet-left" closedby="any" aria-labelledby="oc-sheet-left-title">
  <div class="oc-sheet-content">
    <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-left" aria-label="Close">×</button>
    <div class="oc-sheet-header">
      <h2 class="oc-sheet-title" id="oc-sheet-left-title">Menu</h2>
      <p class="oc-sheet-description">A navigation panel on the start side.</p>
    </div>
    <div class="oc-sheet-body"><p class="m-0">Customer 1 · info@company1.example</p></div>
    <div class="oc-sheet-footer">
      <button class="oc-btn" type="button" command="close" commandfor="oc-sheet-left">Done</button>
    </div>
  </div>
</dialog>
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-top">From the top</button>
<dialog class="oc-sheet oc-sheet--top" id="oc-sheet-top" closedby="any" aria-labelledby="oc-sheet-top-title">
  <div class="oc-sheet-content">
    <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-top" aria-label="Close">×</button>
    <div class="oc-sheet-header">
      <h2 class="oc-sheet-title" id="oc-sheet-top-title">Search</h2>
      <p class="oc-sheet-description">A panel that drops down from the top.</p>
    </div>
    <div class="oc-sheet-body"><p class="m-0">Customer 1 · info@company1.example</p></div>
    <div class="oc-sheet-footer">
      <button class="oc-btn" type="button" command="close" commandfor="oc-sheet-top">Done</button>
    </div>
  </div>
</dialog>
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-bottom">From the bottom</button>
<dialog class="oc-sheet oc-sheet--bottom" id="oc-sheet-bottom" closedby="any" aria-labelledby="oc-sheet-bottom-title">
  <div class="oc-sheet-content">
    <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-bottom" aria-label="Close">×</button>
    <div class="oc-sheet-header">
      <h2 class="oc-sheet-title" id="oc-sheet-bottom-title">Share</h2>
      <p class="oc-sheet-description">A bottom sheet, as on a phone.</p>
    </div>
    <div class="oc-sheet-body"><p class="m-0">Customer 1 · info@company1.example</p></div>
    <div class="oc-sheet-footer">
      <button class="oc-btn" type="button" command="close" commandfor="oc-sheet-bottom">Done</button>
    </div>
  </div>
</dialog>
</div>
```

React:

```tsx
<Button variant="outline" onClick={() => setSide("left")}>From the left</Button>
<Button variant="outline" onClick={() => setSide("top")}>From the top</Button>
<Button variant="outline" onClick={() => setSide("bottom")}>From the bottom</Button>

<Sheet side="left" open={side === "left"} onOpenChange={(o) => setSide(o ? "left" : null)} title="Menu" description="A navigation panel on the start side." footer={<ModalClose>Done</ModalClose>}>
  <p className="m-0">Customer 1 · info@company1.example</p>
</Sheet>
<Sheet side="top" open={side === "top"} onOpenChange={(o) => setSide(o ? "top" : null)} title="Search" description="A panel that drops down from the top." footer={<ModalClose>Done</ModalClose>}>…</Sheet>
<Sheet side="bottom" open={side === "bottom"} onOpenChange={(o) => setSide(o ? "bottom" : null)} title="Share" description="A bottom sheet, as on a phone." footer={<ModalClose>Done</ModalClose>}>…</Sheet>
```

Vue:

```vue
<OcButton variant="outline" @click="left = true">From the left</OcButton>
<OcButton variant="outline" @click="top = true">From the top</OcButton>
<OcButton variant="outline" @click="bottom = true">From the bottom</OcButton>

<OcSheet v-model:open="left" side="left" title="Menu" description="A navigation panel on the start side.">
  <p class="m-0">Customer 1 · info@company1.example</p>
  <template #footer="{ close }"><OcButton @click="close">Done</OcButton></template>
</OcSheet>
<OcSheet v-model:open="top" side="top" title="Search" description="A panel that drops down from the top.">…</OcSheet>
<OcSheet v-model:open="bottom" side="bottom" title="Share" description="A bottom sheet, as on a phone.">…</OcSheet>
```

Blade:

```blade
<x-oc::sheet id="sheet-left" side="left" title="Menu" description="A navigation panel on the start side.">
    <x-slot:trigger><button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="sheet-left">From the left</button></x-slot:trigger>
    <p class="m-0">Customer 1 · info@company1.example</p>
    <x-slot:footer><button class="oc-btn" type="button" command="close" commandfor="sheet-left">Done</button></x-slot:footer>
</x-oc::sheet>
<x-oc::sheet id="sheet-top" side="top" title="Search" description="A panel that drops down from the top.">…</x-oc::sheet>
<x-oc::sheet id="sheet-bottom" side="bottom" title="Share" description="A bottom sheet, as on a phone.">…</x-oc::sheet>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class SheetSides extends Component
{
    use WithOcModal;

    public function render()
    {
        return view('livewire.sheet-sides');
    }
}

{{-- resources/views/livewire/sheet-sides.blade.php --}}
<div class="gap-0.7 flex flex-wrap">
    <button class="oc-btn oc-btn--outline" type="button" wire:click="openOcModal('left')">From the left</button>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="openOcModal('top')">From the top</button>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="openOcModal('bottom')">From the bottom</button>

    <x-oc::wire.sheet name="left" side="left" title="Menu" description="A navigation panel on the start side.">
        <p class="m-0">Customer 1 · info@company1.example</p>
        <x-slot:footer><button class="oc-btn" type="button" x-on:click="open = false">Done</button></x-slot:footer>
    </x-oc::wire.sheet>
    <x-oc::wire.sheet name="top" side="top" title="Search" description="A panel that drops down from the top.">
        <p class="m-0">Customer 1 · info@company1.example</p>
    </x-oc::wire.sheet>
    <x-oc::wire.sheet name="bottom" side="bottom" title="Share" description="A bottom sheet, as on a phone.">
        <p class="m-0">Customer 1 · info@company1.example</p>
    </x-oc::wire.sheet>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 flex flex-wrap">
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-left">From the left</button>
    <dialog class="oc-sheet oc-sheet--left" id="oc-sheet-left" closedby="any" aria-labelledby="oc-sheet-left-title">
      <div class="oc-sheet-content">
        <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-left" aria-label="Close">×</button>
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-sheet-left-title">Menu</h2>
          <p class="oc-sheet-description">A navigation panel on the start side.</p>
        </div>
        <div class="oc-sheet-body"><p class="m-0">Customer 1 · info@company1.example</p></div>
        <div class="oc-sheet-footer">
          <button class="oc-btn" type="button" command="close" commandfor="oc-sheet-left">Done</button>
        </div>
      </div>
    </dialog>
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-top">From the top</button>
    <dialog class="oc-sheet oc-sheet--top" id="oc-sheet-top" closedby="any" aria-labelledby="oc-sheet-top-title">
      <div class="oc-sheet-content">
        <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-top" aria-label="Close">×</button>
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-sheet-top-title">Search</h2>
          <p class="oc-sheet-description">A panel that drops down from the top.</p>
        </div>
        <div class="oc-sheet-body"><p class="m-0">Customer 1 · info@company1.example</p></div>
        <div class="oc-sheet-footer">
          <button class="oc-btn" type="button" command="close" commandfor="oc-sheet-top">Done</button>
        </div>
      </div>
    </dialog>
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-bottom">From the bottom</button>
    <dialog class="oc-sheet oc-sheet--bottom" id="oc-sheet-bottom" closedby="any" aria-labelledby="oc-sheet-bottom-title">
      <div class="oc-sheet-content">
        <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-bottom" aria-label="Close">×</button>
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-sheet-bottom-title">Share</h2>
          <p class="oc-sheet-description">A bottom sheet, as on a phone.</p>
        </div>
        <div class="oc-sheet-body"><p class="m-0">Customer 1 · info@company1.example</p></div>
        <div class="oc-sheet-footer">
          <button class="oc-btn" type="button" command="close" commandfor="oc-sheet-bottom">Done</button>
        </div>
      </div>
    </dialog>
    </div>
    """
}
```

### Glass, inset and a footer panel

For a menu over a live view (a map, a game, a dashboard). `--glass`: the panel lets the page show through, blurred, and the scrim behind it is light and not blurred, so the rest of the page stays visible. Without `backdrop-filter` the panel is nearly opaque, and with "reduce transparency" switched on in the system it is opaque. `--inset`: on a phone a strip of the page stays free beside the panel, so you still see where you are and can tap there to close. `.oc-sheet-footer--panel`: the footer holds content (a brand line, a version) on its own background and stays at the bottom while the body scrolls. The sections inside are [plain collapsibles](./collapsible.md#plain). The preview shows the panel standing open over a busy view (the [glass stage](./glass.md)), so you see the page blur through it; the button opens the real sheet over this page. Try the width buttons of the demo and close it with a click beside the panel.

#### Sheet - glass, inset, footer panel

HTML:

```html
<div class="gap-1 grid inline-size-full">
  <button class="oc-btn oc-btn--outline justify-self-start" type="button" command="show-modal" commandfor="oc-sheet-glass">Open the glass menu</button>
  <div class="oc-glass-stage oc-glass-stage--landscape oc-glass-stage--rounded relative inline-size-full block-size-22">
    <dialog class="oc-sheet oc-sheet--left oc-sheet--glass inset-y-0 absolute left-0 end-auto oc-sheet--inset-18" open aria-labelledby="oc-sheet-glass-preview-title">
      <div class="oc-sheet-content">
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-sheet-glass-preview-title">Menu</h2>
          <p class="oc-sheet-description">Team 1, round 2 of 5</p>
        </div>
        <div class="oc-sheet-body">
          <details class="oc-collapsible oc-collapsible--plain" open>
            <summary><span class="oc-collapsible-title">Settings</span></summary>
            <div class="oc-collapsible-content">Language, sound and the size of the text.</div>
          </details>
          <details class="oc-collapsible oc-collapsible--plain">
            <summary><span class="oc-collapsible-title">Help</span></summary>
            <div class="oc-collapsible-content">Call the organiser at any time.</div>
          </details>
        </div>
        <div class="oc-sheet-footer oc-sheet-footer--panel">
          <strong>Company 1</strong>
          <div class="oc-sheet-description">App 1 2.4.0</div>
        </div>
      </div>
    </dialog>
  </div>
</div>
<dialog class="oc-sheet oc-sheet--left oc-sheet--glass oc-sheet--inset" id="oc-sheet-glass" closedby="any" aria-labelledby="oc-sheet-glass-title">
  <div class="oc-sheet-content">
    <button class="oc-sheet-close oc-close--round" type="button" command="close" commandfor="oc-sheet-glass" aria-label="Close">&times;</button>
    <div class="oc-sheet-header">
      <h2 class="oc-sheet-title" id="oc-sheet-glass-title">Menu</h2>
      <p class="oc-sheet-description">Team 1, round 2 of 5</p>
    </div>
    <div class="oc-sheet-body">
      <details class="oc-collapsible oc-collapsible--plain" open>
        <summary><span class="oc-collapsible-title">Settings</span></summary>
        <div class="oc-collapsible-content">Language, sound and the size of the text.</div>
      </details>
      <details class="oc-collapsible oc-collapsible--plain">
        <summary><span class="oc-collapsible-title">Help</span></summary>
        <div class="oc-collapsible-content">Call the organiser at any time, or send a message from this menu.</div>
      </details>
      <details class="oc-collapsible oc-collapsible--plain">
        <summary><span class="oc-collapsible-title">About this game</span></summary>
        <div class="oc-collapsible-content">Five rounds in the old town, about two hours on foot.</div>
      </details>
    </div>
    <div class="oc-sheet-footer oc-sheet-footer--panel">
      <strong>Company 1</strong>
      <div class="oc-sheet-description">App 1 2.4.0 &middot; &copy; 2026 Company 1</div>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import { Sheet, Collapsible, Button } from "@birdycom/omniaui-react";

export function SheetGlassInsetFooterPanelDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="gap-1 grid inline-size-full">
        <Button variant="outline" className="justify-self-start" command="show-modal" commandfor="oc-sheet-glass">
          Open the glass menu
        </Button>
        <div className="oc-glass-stage oc-glass-stage--landscape oc-glass-stage--rounded relative inline-size-full block-size-22">
          <Sheet
            open
            side="left"
            glass
            inset
            footerPanel
            title="Menu"
            description="Team 1, round 2 of 5"
            className="inset-y-0 absolute left-0 end-auto oc-sheet--inset-18"
            aria-labelledby="oc-sheet-glass-preview-title"
            footer={
              <>
                <strong>Company 1</strong>
                <div className="oc-sheet-description">App 1 2.4.0</div>
              </>
            }
          >
            <Collapsible plain defaultOpen title="Settings">
              Language, sound and the size of the text.
            </Collapsible>
            <Collapsible plain title="Help">
              Call the organiser at any time.
            </Collapsible>
          </Sheet>
        </div>
      </div>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        side="left"
        glass
        inset
        footerPanel
        closeRound
        title="Menu"
        description="Team 1, round 2 of 5"
        id="oc-sheet-glass"
        aria-labelledby="oc-sheet-glass-title"
        footer={
          <>
            <strong>Company 1</strong>
            <div className="oc-sheet-description">App 1 2.4.0 · © 2026 Company 1</div>
          </>
        }
      >
        <Collapsible plain defaultOpen title="Settings">
          Language, sound and the size of the text.
        </Collapsible>
        <Collapsible plain title="Help">
          Call the organiser at any time, or send a message from this menu.
        </Collapsible>
        <Collapsible plain title="About this game">
          Five rounds in the old town, about two hours on foot.
        </Collapsible>
      </Sheet>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcSheet, OcCollapsible, OcButton } from '@birdycom/omniaui-vue'

const open = ref(false)
</script>

<template>
  <div class="gap-1 grid inline-size-full">
    <OcButton variant="outline" class="justify-self-start" command="show-modal" commandfor="oc-sheet-glass">
      Open the glass menu
    </OcButton>
    <div class="oc-glass-stage oc-glass-stage--landscape oc-glass-stage--rounded relative inline-size-full block-size-22">
      <OcSheet
        :open="true"
        side="left"
        glass
        inset
        footer-panel
        title="Menu"
        description="Team 1, round 2 of 5"
        class="inset-y-0 absolute left-0 end-auto oc-sheet--inset-18"
        aria-labelledby="oc-sheet-glass-preview-title"
      >
        <OcCollapsible plain :open="true" title="Settings">
          Language, sound and the size of the text.
        </OcCollapsible>
        <OcCollapsible plain title="Help">
          Call the organiser at any time.
        </OcCollapsible>
        <template #footer>
          <strong>Company 1</strong>
          <div class="oc-sheet-description">App 1 2.4.0</div>
        </template>
      </OcSheet>
    </div>
  </div>
  <OcSheet
    v-model:open="open"
    side="left"
    glass
    inset
    footer-panel
    close-round
    title="Menu"
    description="Team 1, round 2 of 5"
    id="oc-sheet-glass"
    aria-labelledby="oc-sheet-glass-title"
  >
    <OcCollapsible plain :open="true" title="Settings">
      Language, sound and the size of the text.
    </OcCollapsible>
    <OcCollapsible plain title="Help">
      Call the organiser at any time, or send a message from this menu.
    </OcCollapsible>
    <OcCollapsible plain title="About this game">
      Five rounds in the old town, about two hours on foot.
    </OcCollapsible>
    <template #footer>
      <strong>Company 1</strong>
      <div class="oc-sheet-description">App 1 2.4.0 · © 2026 Company 1</div>
    </template>
  </OcSheet>
</template>
```

Blade:

```blade
<div class="gap-1 grid inline-size-full">
    <x-oc::button variant="outline" class="justify-self-start" type="button" command="show-modal" commandfor="oc-sheet-glass">
        Open the glass menu
    </x-oc::button>
    <div class="oc-glass-stage oc-glass-stage--landscape oc-glass-stage--rounded relative inline-size-full block-size-22">
        <x-oc::sheet id="oc-sheet-glass-preview" side="left" glass inset footer-panel title="Menu" description="Team 1, round 2 of 5" class="inset-y-0 absolute left-0 end-auto oc-sheet--inset-18" aria-labelledby="oc-sheet-glass-preview-title">
            <x-oc::collapsible plain open title="Settings">Language, sound and the size of the text.</x-oc::collapsible>
            <x-oc::collapsible plain title="Help">Call the organiser at any time.</x-oc::collapsible>
            <x-slot:footer>
                <strong>Company 1</strong>
                <div class="oc-sheet-description">App 1 2.4.0</div>
            </x-slot:footer>
        </x-oc::sheet>
    </div>
</div>
<x-oc::sheet id="oc-sheet-glass" side="left" glass inset footer-panel close-round title="Menu" description="Team 1, round 2 of 5" aria-labelledby="oc-sheet-glass-title">
    <x-oc::collapsible plain open title="Settings">Language, sound and the size of the text.</x-oc::collapsible>
    <x-oc::collapsible plain title="Help">Call the organiser at any time, or send a message from this menu.</x-oc::collapsible>
    <x-oc::collapsible plain title="About this game">Five rounds in the old town, about two hours on foot.</x-oc::collapsible>
    <x-slot:footer>
        <strong>Company 1</strong>
        <div class="oc-sheet-description">App 1 2.4.0 · © 2026 Company 1</div>
    </x-slot:footer>
</x-oc::sheet>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class GameMenu extends Component
{
    use WithOcModal;

    public function render()
    {
        return view('livewire.game-menu');
    }
}

{{-- resources/views/livewire/game-menu.blade.php --}}
<div class="gap-1 grid inline-size-full">
    <x-oc::button variant="outline" class="justify-self-start" type="button" wire:click="openOcModal('menu')">
        Open the glass menu
    </x-oc::button>
    <div class="oc-glass-stage oc-glass-stage--landscape oc-glass-stage--rounded relative inline-size-full block-size-22">
        <x-oc::sheet id="oc-sheet-glass-preview" side="left" glass inset footer-panel title="Menu" description="Team 1, round 2 of 5" class="inset-y-0 absolute left-0 end-auto oc-sheet--inset-18" aria-labelledby="oc-sheet-glass-preview-title">
            <x-oc::collapsible plain open title="Settings">Language, sound and the size of the text.</x-oc::collapsible>
            <x-oc::collapsible plain title="Help">Call the organiser at any time.</x-oc::collapsible>
            <x-slot:footer>
                <strong>Company 1</strong>
                <div class="oc-sheet-description">App 1 2.4.0</div>
            </x-slot:footer>
        </x-oc::sheet>
    </div>
</div>
<x-oc::wire.sheet name="menu" side="left" class="oc-sheet--glass oc-sheet--inset" title="Menu" description="Team 1, round 2 of 5">
    <x-oc::collapsible plain open title="Settings">Language, sound and the size of the text.</x-oc::collapsible>
    <x-oc::collapsible plain title="Help">Call the organiser at any time, or send a message from this menu.</x-oc::collapsible>
    <x-oc::collapsible plain title="About this game">Five rounds in the old town, about two hours on foot.</x-oc::collapsible>
    <x-slot:footer>
        <strong>Company 1</strong>
        <div class="oc-sheet-description">App 1 2.4.0 · © 2026 Company 1</div>
    </x-slot:footer>
</x-oc::wire.sheet>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full">
      <button class="oc-btn oc-btn--outline justify-self-start" type="button" command="show-modal" commandfor="oc-sheet-glass">Open the glass menu</button>
      <div class="oc-glass-stage oc-glass-stage--landscape oc-glass-stage--rounded relative inline-size-full block-size-22">
        <dialog class="oc-sheet oc-sheet--left oc-sheet--glass inset-y-0 absolute left-0 end-auto oc-sheet--inset-18" open aria-labelledby="oc-sheet-glass-preview-title">
          <div class="oc-sheet-content">
            <div class="oc-sheet-header">
              <h2 class="oc-sheet-title" id="oc-sheet-glass-preview-title">Menu</h2>
              <p class="oc-sheet-description">Team 1, round 2 of 5</p>
            </div>
            <div class="oc-sheet-body">
              <details class="oc-collapsible oc-collapsible--plain" open>
                <summary><span class="oc-collapsible-title">Settings</span></summary>
                <div class="oc-collapsible-content">Language, sound and the size of the text.</div>
              </details>
              <details class="oc-collapsible oc-collapsible--plain">
                <summary><span class="oc-collapsible-title">Help</span></summary>
                <div class="oc-collapsible-content">Call the organiser at any time.</div>
              </details>
            </div>
            <div class="oc-sheet-footer oc-sheet-footer--panel">
              <strong>Company 1</strong>
              <div class="oc-sheet-description">App 1 2.4.0</div>
            </div>
          </div>
        </dialog>
      </div>
    </div>
    <dialog class="oc-sheet oc-sheet--left oc-sheet--glass oc-sheet--inset" id="oc-sheet-glass" closedby="any" aria-labelledby="oc-sheet-glass-title">
      <div class="oc-sheet-content">
        <button class="oc-sheet-close oc-close--round" type="button" command="close" commandfor="oc-sheet-glass" aria-label="Close">&times;</button>
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-sheet-glass-title">Menu</h2>
          <p class="oc-sheet-description">Team 1, round 2 of 5</p>
        </div>
        <div class="oc-sheet-body">
          <details class="oc-collapsible oc-collapsible--plain" open>
            <summary><span class="oc-collapsible-title">Settings</span></summary>
            <div class="oc-collapsible-content">Language, sound and the size of the text.</div>
          </details>
          <details class="oc-collapsible oc-collapsible--plain">
            <summary><span class="oc-collapsible-title">Help</span></summary>
            <div class="oc-collapsible-content">Call the organiser at any time, or send a message from this menu.</div>
          </details>
          <details class="oc-collapsible oc-collapsible--plain">
            <summary><span class="oc-collapsible-title">About this game</span></summary>
            <div class="oc-collapsible-content">Five rounds in the old town, about two hours on foot.</div>
          </details>
        </div>
        <div class="oc-sheet-footer oc-sheet-footer--panel">
          <strong>Company 1</strong>
          <div class="oc-sheet-description">App 1 2.4.0 &middot; &copy; 2026 Company 1</div>
        </div>
      </div>
    </dialog>
    """
}
```

### Floating, rounded and a centered bottom sheet

`floating` (`.oc-sheet--floating`): the panel floats free of the edge, with a margin on every side (`--oc-sheet-margin`, 0.75rem), all corners rounded (`--oc-radius-xl`) and a border all around. That is not `inset`, which keeps a strip of the page free on a phone. `rounded` (`.oc-sheet--rounded`) only rounds the corners that face the page. A bottom sheet is no longer as wide as a tablet or desktop screen: from 48rem it is centered with `--oc-sheet-max` (40rem); phones keep the full width.

#### Sheet - floating and centered bottom sheet

HTML:

```html
<div class="gap-0.5 flex flex-wrap">
  <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-float">Open the floating panel</button>
  <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-share">Open the bottom sheet</button>
</div>

<dialog class="oc-sheet oc-sheet--floating" id="oc-sheet-float" closedby="any" aria-labelledby="oc-sheet-float-title">
  <div class="oc-sheet-content">
    <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-float" aria-label="Close">&times;</button>
    <div class="oc-sheet-header">
      <h2 class="oc-sheet-title" id="oc-sheet-float-title">Team 1</h2>
      <p class="oc-sheet-description">Round 2 of 5, 3 players</p>
    </div>
    <div class="oc-sheet-body">
      <p>The panel floats free of the edge: a margin on every side, all corners rounded.</p>
    </div>
  </div>
</dialog>

<dialog class="oc-sheet oc-sheet--bottom oc-sheet--rounded" id="oc-sheet-share" closedby="any" aria-labelledby="oc-sheet-share-title">
  <div class="oc-sheet-content">
    <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-share" aria-label="Close">&times;</button>
    <div class="oc-sheet-header">
      <h2 class="oc-sheet-title" id="oc-sheet-share-title">Share</h2>
      <p class="oc-sheet-description">On a wide screen the sheet is centered (max. 40rem).</p>
    </div>
    <div class="oc-sheet-body">
      <p>Send the link to Customer 1 or copy it.</p>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import { Button, Sheet } from "@birdycom/omniaui-react";

export function TeamPanels() {
  const [team, setTeam] = useState(false);
  const [share, setShare] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setTeam(true)}>Open the floating panel</Button>
      <Button variant="outline" onClick={() => setShare(true)}>Open the bottom sheet</Button>
      <Sheet open={team} onOpenChange={setTeam} floating title="Team 1" description="Round 2 of 5, 3 players">
        <p>The panel floats free of the edge: a margin on every side, all corners rounded.</p>
      </Sheet>
      <Sheet open={share} onOpenChange={setShare} side="bottom" rounded title="Share" description="On a wide screen the sheet is centered (max. 40rem).">
        <p>Send the link to Customer 1 or copy it.</p>
      </Sheet>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcButton, OcSheet } from "@birdycom/omniaui-vue";

const team = ref(false);
const share = ref(false);
</script>

<template>
  <OcButton variant="outline" @click="team = true">Open the floating panel</OcButton>
  <OcButton variant="outline" @click="share = true">Open the bottom sheet</OcButton>
  <OcSheet v-model:open="team" floating title="Team 1" description="Round 2 of 5, 3 players">
    <p>The panel floats free of the edge: a margin on every side, all corners rounded.</p>
  </OcSheet>
  <OcSheet v-model:open="share" side="bottom" rounded title="Share" description="On a wide screen the sheet is centered (max. 40rem).">
    <p>Send the link to Customer 1 or copy it.</p>
  </OcSheet>
</template>
```

Blade:

```blade
<x-oc::sheet id="team" floating title="Team 1" description="Round 2 of 5, 3 players">
    <x-slot:trigger><button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="team">Open the floating panel</button></x-slot:trigger>
    <p>The panel floats free of the edge: a margin on every side, all corners rounded.</p>
</x-oc::sheet>
<x-oc::sheet id="share" side="bottom" rounded title="Share" description="On a wide screen the sheet is centered (max. 40rem).">
    <x-slot:trigger><button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="share">Open the bottom sheet</button></x-slot:trigger>
    <p>Send the link to Customer 1 or copy it.</p>
</x-oc::sheet>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class TeamPanel extends Component
{
    use WithOcModal;

    public string $team = 'Team 1';

    public function render()
    {
        return view('livewire.team-panel');
    }
}

{{-- resources/views/livewire/team-panel.blade.php --}}
<div>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="openOcModal('team')">Open the floating panel</button>
    {{-- floating and rounded are classes on the dialog --}}
    <x-oc::wire.sheet name="team" class="oc-sheet--floating" :title="$team" description="Round 2 of 5, 3 players">
        <p>The panel floats free of the edge: a margin on every side, all corners rounded.</p>
    </x-oc::wire.sheet>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.5 flex flex-wrap">
      <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-float">Open the floating panel</button>
      <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-sheet-share">Open the bottom sheet</button>
    </div>

    <dialog class="oc-sheet oc-sheet--floating" id="oc-sheet-float" closedby="any" aria-labelledby="oc-sheet-float-title">
      <div class="oc-sheet-content">
        <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-float" aria-label="Close">&times;</button>
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-sheet-float-title">Team 1</h2>
          <p class="oc-sheet-description">Round 2 of 5, 3 players</p>
        </div>
        <div class="oc-sheet-body">
          <p>The panel floats free of the edge: a margin on every side, all corners rounded.</p>
        </div>
      </div>
    </dialog>

    <dialog class="oc-sheet oc-sheet--bottom oc-sheet--rounded" id="oc-sheet-share" closedby="any" aria-labelledby="oc-sheet-share-title">
      <div class="oc-sheet-content">
        <button class="oc-sheet-close" type="button" command="close" commandfor="oc-sheet-share" aria-label="Close">&times;</button>
        <div class="oc-sheet-header">
          <h2 class="oc-sheet-title" id="oc-sheet-share-title">Share</h2>
          <p class="oc-sheet-description">On a wide screen the sheet is centered (max. 40rem).</p>
        </div>
        <div class="oc-sheet-body">
          <p>Send the link to Customer 1 or copy it.</p>
        </div>
      </div>
    </dialog>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: header (title, description), body (default), footer, trigger button outside the dialog.

| Class / attribute | Description |
| --- | --- |
| `dialog.oc-sheet` | The dialog. Side modifiers: `--left`, `--top`, `--bottom` (default right). |
| `.oc-sheet-content` | Panel. Modifier: `--wide`. |
| `.oc-sheet-header / -title / -description` | Heading area |
| `.oc-sheet-body` | Scrolling content |
| `.oc-sheet-footer` | Action row |
| `.oc-sheet-close` | Close button (`command="close"`): a square with the cross (`mdi:close`) exactly in the middle. A literal `×` in the markup is hidden and stays the fallback text; an `<svg>` or icon inside replaces the drawn cross. |
| `--oc-close-size` / `--oc-close-icon` | Size of the close button (2rem) and of the cross (1.125rem). `.oc-close--round` makes the button a circle. |
| `dialog.oc-sheet--glass` | See-through panel (blurred) and a light scrim without blur. Tokens: `--oc-sheet-bg` (panel), `--oc-sheet-blur` (16px), `--oc-sheet-scrim`. Opaque with `prefers-reduced-transparency` and where `backdrop-filter` is missing. |
| `dialog.oc-sheet--inset` | On a narrow screen a strip of the page stays free beside the panel (`--oc-sheet-gap`, 3.25rem); a tap there closes the sheet (`closedby="any"`). |
| `dialog.oc-sheet--floating` | 0.18.0: the panel floats free of the edge: margin on every side (`--oc-sheet-margin`, 0.75rem), all corners rounded (`--oc-sheet-radius`, default `--oc-radius-xl`), a border all around. A top or bottom sheet is centered with `--oc-sheet-max`. Prop `floating`. |
| `dialog.oc-sheet--rounded` | 0.18.0: the corners that face the page are rounded (`--oc-sheet-radius`). Prop `rounded`. |
| `--oc-sheet-max` | 0.18.0: from 48rem wide a bottom sheet is centered with this maximum width (40rem); phones keep the full width. |
| `.oc-sheet-footer--panel` | The footer holds a block of content on its own background (`--oc-sheet-footer-bg`) and keeps clear of a phone's home bar. |
| `--oc-sheet-bg` / `--oc-sheet-scrim` | Panel color and scrim of every sheet (defaults: the page background, a dark scrim). |
| React `glass`, `inset`, `footerPanel` | Vue `glass`, `inset`, `footer-panel`; Blade the same attributes on `<x-oc::sheet>`. |
| React `closeRound`, `closeClassName` | The round close button (`.oc-close--round`) and an own class on it. Vue / Blade: `close-round`, `close-class`. See the [modal](./modal.md#close-round) for the other dialogs. |
| Overlays inside | 0.18.0: a combobox list (`portal`), dropdown, popover and tooltip inside an open sheet stay clickable: the combobox list is a manual popover in the top layer instead of a list in the inert `document.body`, and the open panel has `translate: none` so fixed children are placed against the viewport. See [combobox in a dialog](./combobox.md#in-dialog). |
| `--oc-sheet-duration` | Length of the slide and the backdrop fade (0.3s). With reduced motion the sheet opens and closes without animation. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Sheet } from "@birdycom/omniaui-react";
<Sheet />
<!-- Vue -->
import { OcSheet } from "@birdycom/omniaui-vue";
<OcSheet />
<!-- Laravel Blade -->
<x-oc::sheet />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/sheet.json` (also in the npm package).

### React

#### `<Sheet>`

Side panel on `<dialog class="oc-sheet">`.

| Prop | Type | Description |
| --- | --- | --- |
| `side` | `SheetSide` | Edge the panel slides from (default `right`). |
| `wide` | `boolean` | Wider panel (`oc-sheet-content--wide`). |
| `title` | `ReactNode` |  |
| `description` | `ReactNode` |  |
| `footer` | `ReactNode` | Action row (`oc-sheet-footer`). |
| `closeLabel` | `string` | Accessible name of the close button. |
| `closeRound` | `boolean` | Round close button (`oc-close--round`). |
| `closeClassName` | `string` | Extra class on the close button. |
| `glass` | `boolean` | Glass panel over a live view: see-through (blurred) panel, light scrim without blur (`oc-sheet--glass`). |
| `inset` | `boolean` | A strip of the page stays free beside the panel on a narrow screen (`oc-sheet--inset`). |
| `footerPanel` | `boolean` | The footer is a block of content on its own background, not a row of buttons (`oc-sheet-footer--panel`). |
| `floating` | `boolean` | 0.18.0: the panel floats free of the edge: margin on every side, all corners rounded (`oc-sheet--floating`). |
| `rounded` | `boolean` | 0.18.0: the corners that face the page are rounded (`oc-sheet--rounded`). |

Also accepts the attributes of `Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose">, DialogState`.

### Vue

#### `<OcSheet>`

Side panel on a native <dialog>. v-model:open. Slots: header (replaces title + description), default (body), footer (scoped: { close }). Classes: dialog.oc-sheet(--left/--top/--bottom), .oc-sheet-content(--wide), -header, -title, -description, -body, -footer, -close. glass: see-through panel and a light scrim without blur; inset: a strip of the page stays free beside the panel; footer-panel: the footer is a block of content on its own background. 0.18.0: floating (the panel floats free of the edge, margin and rounded corners: .oc-sheet--floating), rounded (.oc-sheet--rounded). A bottom sheet is centered with --oc-sheet-max (40rem) from 48rem wide. 0.19.0: open-change (open, details) reports why the dialog opened or closed.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `'right' \| 'left' \| 'top' \| 'bottom'` | `'right'` |  |
| `wide` | `boolean` | — |  |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `closeLabel` | `string` | `'Close'` |  |
| `closeRound` | `boolean` | — | Round close button (.oc-close--round). |
| `closeClass` | `string` | — | Extra class on the close button. |
| `glass` | `boolean` | — |  |
| `inset` | `boolean` | — |  |
| `footerPanel` | `boolean` | — |  |
| `floating` | `boolean` | — |  |
| `rounded` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Event | Arguments |
| --- | --- |
| `open-change` | open: boolean, details: OpenChangeDetails |

| Slot |
| --- |
| `header` |
| `default` |
| `footer` |

### Blade

#### `<x-oc::sheet>`

| Prop | Default |
| --- | --- |
| `id` | — |
| `side` | `'right'` |
| `wide` | `false` |
| `title` | `null` |
| `description` | `null` |
| `closedby` | `'any'` |
| `close` | `'Close'` |
| `glass` | `false` |
| `inset` | `false` |
| `footerPanel` | `false` |
| `floating` | `false` |
| `rounded` | `false` |
| `closeRound` | `false` |
| `closeClass` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |
| [`translate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- backdrop-filter, Firefox: Before Firefox 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
- backdrop-filter, Firefox Android: Before Firefox for Android 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).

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
| `packages/ui/snippets/sheet.html` | Copy-paste markup |
| `packages/react/src/components/Sheet.tsx` / `packages/vue/src/components/OcSheet.vue` | Wrappers |
| `resources/views/components/sheet.blade.php` | Laravel: `<x-oc::sheet>` |
