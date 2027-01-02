# Alert dialog

Source: https://omniaui.eu/ui/components/alert-dialog (version 0.19.11)

A `<dialog class="oc-modal">` whose content carries a round status icon. The type is a modifier on the content element and tints the icon. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/alert-dialog.html`.

### Alert dialog

#### Alert dialog

HTML:

```html
<button class="oc-btn oc-btn--destructive" type="button" command="show-modal" commandfor="oc-alert-dialog-demo">Delete contact</button>

<dialog class="oc-modal" id="oc-alert-dialog-demo" closedby="closerequest" aria-labelledby="oc-alert-dialog-title" aria-describedby="oc-alert-dialog-text">
  <div class="oc-modal-content oc-modal-content--sm oc-alert-dialog oc-alert-dialog--warning">
    <span class="oc-alert-dialog-icon" aria-hidden="true">!</span>
    <h2 class="oc-modal-title" id="oc-alert-dialog-title">Delete this contact?</h2>
    <div class="oc-modal-body" id="oc-alert-dialog-text">All related documents stay, but the link to this contact is removed.</div>
    <div class="oc-modal-footer">
      <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-alert-dialog-demo">Cancel</button>
      <button class="oc-btn oc-btn--destructive" type="button" command="close" commandfor="oc-alert-dialog-demo">Delete</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
<Button variant="destructive" onClick={() => setOpen(true)}>Delete contact</Button>
<AlertDialog
  open={open}
  onOpenChange={setOpen}
  type="warning"
  title="Delete this contact?"
  message="All related documents stay, but the link to this contact is removed."
  footer={<>
    <ModalClose variant="outline">Cancel</ModalClose>
    <Button variant="destructive" onClick={() => { remove(); setOpen(false); }}>Delete</Button>
  </>}
/>
```

Vue:

```vue
<OcButton variant="destructive" @click="open = true">Delete contact</OcButton>
<OcAlertDialog v-model:open="open" type="warning" title="Delete this contact?"
  message="All related documents stay, but the link to this contact is removed."
  confirm-label="Delete" confirm-variant="destructive" @confirm="remove" />
```

Blade:

```blade
<x-oc::button variant="destructive" command="show-modal" commandfor="delete-contact">Delete contact</x-oc::button>
<x-oc::alert-dialog id="delete-contact" type="warning" title="Delete this contact?" confirm="Delete">
    All related documents stay, but the link to this contact is removed.
</x-oc::alert-dialog>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;
use Omniacss\Livewire\WithOcToast;

class ContactActions extends Component
{
    use WithOcModal, WithOcToast;

    public function delete(): void
    {
        // Contact::findOrFail($this->contactId)->delete();
        $this->ocToast('success', 'Contact deleted');
    }

    public function render()
    {
        return view('livewire.contact-actions');
    }
}

{{-- resources/views/livewire/contact-actions.blade.php --}}
<div>
    <x-oc::button variant="destructive" wire:click="openOcModal('deleteContact')">Delete contact</x-oc::button>
    {{-- action runs on confirm; both buttons close the dialog --}}
    <x-oc::wire.alert-dialog name="deleteContact" type="warning" title="Delete this contact?" confirm="Delete" action="delete">
        All related documents stay, but the link to this contact is removed.
    </x-oc::wire.alert-dialog>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--destructive" type="button" command="show-modal" commandfor="oc-alert-dialog-demo">Delete contact</button>

    <dialog class="oc-modal" id="oc-alert-dialog-demo" closedby="closerequest" aria-labelledby="oc-alert-dialog-title" aria-describedby="oc-alert-dialog-text">
      <div class="oc-modal-content oc-modal-content--sm oc-alert-dialog oc-alert-dialog--warning">
        <span class="oc-alert-dialog-icon" aria-hidden="true">!</span>
        <h2 class="oc-modal-title" id="oc-alert-dialog-title">Delete this contact?</h2>
        <div class="oc-modal-body" id="oc-alert-dialog-text">All related documents stay, but the link to this contact is removed.</div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-alert-dialog-demo">Cancel</button>
          <button class="oc-btn oc-btn--destructive" type="button" command="close" commandfor="oc-alert-dialog-demo">Delete</button>
        </div>
      </div>
    </dialog>
    """
}
```

### Why it closed: onOpenChange(open, details)

0.19.0: `onOpenChange(open, details)` in React and the `open-change` event of `OcAlertDialog` in Vue say why the alert dialog closed: `details.reason` is `"close"` (a close button) or `"escape"`; an alert dialog does not close on a click outside, `details.source` is `"user"` or `"api"`. The second argument is optional, so existing handlers keep working. In plain HTML the script in the HTML tab reads the same reasons from the dialog events.

#### Alert dialog - open-change details

HTML:

```html
<div class="grid gap-0.7 justify-items-start">
  <button class="oc-btn oc-btn--destructive" type="button" command="show-modal" commandfor="oc-alert-dialog-why">Remove Customer 1</button>
  <p class="oc-text-muted m-0" id="oc-alert-dialog-why-log" role="status">Close the dialog with Escape or a button: the reason shows here.</p>
</div>

<dialog class="oc-modal" id="oc-alert-dialog-why" closedby="closerequest" aria-labelledby="oc-alert-dialog-why-title" aria-describedby="oc-alert-dialog-why-text">
  <div class="oc-modal-content oc-modal-content--sm oc-alert-dialog oc-alert-dialog--warning">
    <span class="oc-alert-dialog-icon" aria-hidden="true">!</span>
    <h2 class="oc-modal-title" id="oc-alert-dialog-why-title">Remove Customer 1?</h2>
    <div class="oc-modal-body" id="oc-alert-dialog-why-text">Invoices of Customer 1 stay; only the link to the customer is removed.</div>
    <div class="oc-modal-footer">
      <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-alert-dialog-why">Cancel</button>
      <button class="oc-btn oc-btn--destructive" type="button" command="close" commandfor="oc-alert-dialog-why">Remove</button>
    </div>
  </div>
</dialog>
<script>
  {
    // Plain HTML: the dialog events give the same reasons as onOpenChange(open, details) in React and Vue.
    const dialog = document.getElementById("oc-alert-dialog-why");
    const log = document.getElementById("oc-alert-dialog-why-log");
    let reason = "close";
    dialog.addEventListener("keydown", (event) => { if (event.key === "Escape") reason = "escape"; });
    dialog.addEventListener("close", () => {
      log.textContent = `open-change: false, reason "${reason}", source "user"`;
      reason = "close";
    });
  }
</script>
```

React:

```tsx
import { useState } from "react";
import { AlertDialog, Button, ModalClose } from "@birdycom/omniaui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState("");
  return (
    <div className="grid gap-0.7 justify-items-start">
      <Button variant="destructive" onClick={() => setOpen(true)}>Remove Customer 1</Button>
      <p className="oc-text-muted m-0" role="status">{log}</p>
      <AlertDialog
        open={open}
        onOpenChange={(next, details) => {
          setOpen(next);
          setLog(`open-change: ${next}, reason "${details.reason}", source "${details.source}"`);
        }}
        type="warning"
        title="Remove Customer 1?"
        message="Invoices of Customer 1 stay; only the link to the customer is removed."
        footer={<>
          <ModalClose variant="outline">Cancel</ModalClose>
          <ModalClose variant="destructive">Remove</ModalClose>
        </>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAlertDialog, OcButton } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const open = ref(false);
const log = ref("");
function report(next: boolean, details: { reason: string; source: string }) {
  log.value = `open-change: ${next}, reason "${details.reason}", source "${details.source}"`;
}
</script>

<template>
  <div class="grid gap-0.7 justify-items-start">
    <OcButton variant="destructive" @click="open = true">Remove Customer 1</OcButton>
    <p class="oc-text-muted m-0" role="status">{{ log }}</p>
    <OcAlertDialog v-model:open="open" type="warning" title="Remove Customer 1?"
      message="Invoices of Customer 1 stay; only the link to the customer is removed."
      confirm-label="Remove" confirm-variant="destructive" @open-change="report" />
  </div>
</template>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-0.7 justify-items-start">
      <button class="oc-btn oc-btn--destructive" type="button" command="show-modal" commandfor="oc-alert-dialog-why">Remove Customer 1</button>
      <p class="oc-text-muted m-0" id="oc-alert-dialog-why-log" role="status">Close the dialog with Escape or a button: the reason shows here.</p>
    </div>

    <dialog class="oc-modal" id="oc-alert-dialog-why" closedby="closerequest" aria-labelledby="oc-alert-dialog-why-title" aria-describedby="oc-alert-dialog-why-text">
      <div class="oc-modal-content oc-modal-content--sm oc-alert-dialog oc-alert-dialog--warning">
        <span class="oc-alert-dialog-icon" aria-hidden="true">!</span>
        <h2 class="oc-modal-title" id="oc-alert-dialog-why-title">Remove Customer 1?</h2>
        <div class="oc-modal-body" id="oc-alert-dialog-why-text">Invoices of Customer 1 stay; only the link to the customer is removed.</div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-alert-dialog-why">Cancel</button>
          <button class="oc-btn oc-btn--destructive" type="button" command="close" commandfor="oc-alert-dialog-why">Remove</button>
        </div>
      </div>
    </dialog>
    <script>
      {
        // Plain HTML: the dialog events give the same reasons as onOpenChange(open, details) in React and Vue.
        const dialog = document.getElementById("oc-alert-dialog-why");
        const log = document.getElementById("oc-alert-dialog-why-log");
        let reason = "close";
        dialog.addEventListener("keydown", (event) => { if (event.key === "Escape") reason = "escape"; });
        dialog.addEventListener("close", () => {
          log.textContent = `open-change: false, reason "$${reason}", source "user"`;
          reason = "close";
        });
      }
    </script>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: icon, title, message (body), footer buttons (secondary + primary).

| Class / attribute | Description |
| --- | --- |
| `dialog.oc-modal` | Native dialog from the modal component |
| `.oc-modal-content.oc-modal-content--sm.oc-alert-dialog` | Centered content box |
| `.oc-alert-dialog--success / --error / --warning / --info / --question` | Type modifier on the content element (sets the icon color) |
| `.oc-alert-dialog-icon` | Round icon holder with a glyph (`!`, `✓`, `?`, `i`, `×`) |
| `.oc-modal-title / -body / -footer` | Title, message and the buttons (secondary left, primary right) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { AlertDialog } from "@birdycom/omniaui-react";
<AlertDialog />
<!-- Vue -->
import { OcAlertDialog } from "@birdycom/omniaui-vue";
<OcAlertDialog />
<!-- Laravel Blade -->
<x-oc::alert-dialog />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/alert-dialog.json` (also in the npm package).

### React

#### `<AlertDialog>`

Confirmation `<dialog class="oc-modal">` with a status icon.

| Prop | Type | Description |
| --- | --- | --- |
| `type` | `AlertDialogType` | Type modifier on the content box (sets the icon color). Default `warning`. |
| `icon` | `ReactNode` | Custom icon glyph or SVG (defaults to a glyph for the type). |
| `title` _required_ | `ReactNode` |  |
| `message` | `ReactNode` | Message (`oc-modal-body`): pass as `message` or as children. |
| `footer` | `ReactNode` | Secondary + primary buttons (`oc-modal-footer`), e.g. `<ModalClose>`s. |
| `discardLabel` | `ReactNode` | Third action at the start of the footer ("Don't save", `.oc-alert-dialog-discard`); closes the dialog. |
| `onDiscard` | `() => void` | Called when the discard button is pressed (before the dialog closes). |
| `closeButton` | `boolean` | A close button (×) in the corner; on by itself when `closeRound` or `closeClassName` is set. |
| `closeLabel` | `string` | Accessible name of the close button (default "Close"). |
| `closeRound` | `boolean` | Round close button (`oc-close--round`). |
| `closeClassName` | `string` | Extra class on the close button. |

Also accepts the attributes of `Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose">, DialogState`.

### Vue

#### `<OcAlertDialog>`

Confirmation modal with a status icon. v-model:open. Emits `confirm` / `cancel` (both close the dialog). Slots: icon, title, default (message), footer (scoped: { close }). Classes: .oc-alert-dialog(--success/--error/--warning/--info/--question), .oc-alert-dialog-icon 0.19.0: open-change (open, details) reports why the dialog opened or closed.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'success' \| 'error' \| 'warning' \| 'info' \| 'question'` | `'warning'` |  |
| `title` | `string` | — |  |
| `message` | `string` | — |  |
| `confirmLabel` | `string` | `'Confirm'` |  |
| `cancelLabel` | `string` | `'Cancel'` |  |
| `discardLabel` | `string` | — | Third action at the start of the footer ("Don't save", .oc-alert-dialog-discard); emits `discard` and closes. |
| `confirmVariant` | `'default' \| 'destructive' \| 'success'` | — | Variant of the confirm button; defaults to destructive for warning/error. |
| `closeButton` | `boolean` | — | A close button (×) in the corner; also shown when closeRound or close-class is set. |
| `closeLabel` | `string` | `'Close'` |  |
| `closeRound` | `boolean` | — | Round close button (.oc-close--round). |
| `closeClass` | `string` | — | Extra class on the close button. |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Event | Arguments |
| --- | --- |
| `confirm` | — |
| `cancel` | — |
| `discard` | — |
| `open-change` | open: boolean, details: OpenChangeDetails |

| Slot |
| --- |
| `icon` |
| `title` |
| `default` |
| `footer` |

### Blade

#### `<x-oc::alert-dialog>`

| Prop | Default |
| --- | --- |
| `id` | — |
| `type` | `'warning'` |
| `title` | `null` |
| `icon` | `null` |
| `cancel` | `'Cancel'` |
| `confirm` | `'Confirm'` |
| `confirmVariant` | `'destructive'` |
| `closedby` | `'closerequest'` |
| `discard` | `null` |
| `discardAttributes` | `[]` |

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/alert-dialog.html` | Copy-paste markup |
| `packages/react/src/components/AlertDialog.tsx` / `packages/vue/src/components/OcAlertDialog.vue` | Wrappers |
| `resources/views/components/alert-dialog.blade.php` | Laravel: `<x-oc::alert-dialog>` |
