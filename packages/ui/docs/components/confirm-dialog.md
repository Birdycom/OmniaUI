# Confirm dialog

Source: https://omniaui.eu/ui/components/confirm-dialog (version 0.19.11)

A variant of the [alert dialog](./alert-dialog.md). Add `.oc-alert-dialog--confirm` for a larger icon ring, a close button, an optional typed confirmation and a third "discard" action. It is a native `<dialog>` with a `<form method="dialog">`, so no JavaScript is needed. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Typed confirmation

For actions that cannot be undone. The input has `pattern="DELETE" required`; the confirm button is a submit button, so the browser blocks it until the word matches. Until then it looks disabled. Snippet: `packages/ui/snippets/confirm-dialog.html`. Press Delete project, then try the red button: it stays blocked until you type DELETE. Escape, the cross or Cancel close the dialog.

#### Typed confirmation

HTML:

```html
<button class="oc-btn oc-btn--destructive" type="button" command="show-modal" commandfor="oc-confirm-dialog-docs">Delete project</button>

<dialog class="oc-modal" id="oc-confirm-dialog-docs" closedby="any" aria-labelledby="oc-confirm-dialog-docs-title" aria-describedby="oc-confirm-dialog-docs-text">
  <div class="oc-modal-content oc-alert-dialog oc-alert-dialog--error oc-alert-dialog--confirm">
    <button class="oc-alert-dialog-close" type="button" command="close" commandfor="oc-confirm-dialog-docs" aria-label="Close">×</button>
    <span class="oc-alert-dialog-icon" aria-hidden="true">×</span>
    <h2 class="oc-modal-title" id="oc-confirm-dialog-docs-title">Delete "Kitchen renovation"?</h2>
    <form class="oc-alert-dialog-form" method="dialog">
      <div class="oc-modal-body" id="oc-confirm-dialog-docs-text">This removes the project, its quotes and all files. This cannot be undone.</div>
      <label class="oc-alert-dialog-typed">
        <span>Type <code>DELETE</code> to confirm</span>
        <input class="oc-input" name="confirm" pattern="DELETE" required autocomplete="off">
      </label>
      <div class="oc-modal-footer">
        <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-confirm-dialog-docs">Cancel</button>
        <button class="oc-btn oc-btn--destructive oc-alert-dialog-confirm" type="submit" value="confirm">Delete project</button>
      </div>
    </form>
  </div>
</dialog>
```

React:

```tsx
<Button variant="destructive" onClick={() => setOpen(true)}>Delete project</Button>
<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  type="error"
  title='Delete "Kitchen renovation"?'
  message="This removes the project, its quotes and all files. This cannot be undone."
  confirmWord="DELETE"
  confirmLabel="Delete project"
  onConfirm={removeProject}
/>
```

Vue:

```vue
<OcButton variant="destructive" @click="open = true">Delete project</OcButton>
<OcConfirmDialog v-model:open="open" type="error" title='Delete "Kitchen renovation"?'
  message="This removes the project, its quotes and all files. This cannot be undone."
  confirm-word="DELETE" confirm-label="Delete project" @confirm="removeProject" />
```

Blade:

```blade
<x-oc::button variant="destructive" command="show-modal" commandfor="delete-project">Delete project</x-oc::button>
<x-oc::confirm-dialog id="delete-project" type="error" title='Delete "Kitchen renovation"?' word="DELETE" confirm="Delete project"
    action="{{ route('projects.destroy', $project) }}" method="post">
    This removes the project, its quotes and all files. This cannot be undone.
</x-oc::confirm-dialog>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class DeleteProject extends Component
{
    use WithOcModal;

    public string $project = 'Kitchen renovation';

    public string $confirmation = '';

    public function delete(): void
    {
        $this->validate(['confirmation' => 'required|in:DELETE'], ['confirmation.in' => 'Type DELETE to confirm.']);
        // delete the project, its quotes and files
        $this->reset('confirmation');
        $this->closeOcModal('delete');
    }

    public function render()
    {
        return view('livewire.delete-project');
    }
}

{{-- resources/views/livewire/delete-project.blade.php --}}
<div>
    <x-oc::button variant="destructive" wire:click="openOcModal('delete')">Delete project</x-oc::button>

    {{-- open state entangled with ocModals.delete (WithOcModal); confirm runs delete() --}}
    <x-oc::wire.alert-dialog name="delete" type="error" :title="sprintf('Delete “%s”?', $project)" confirm="Delete project" action="delete">
        This removes the project, its quotes and all files. This cannot be undone.
        <label class="oc-alert-dialog-typed">
            <span>Type <code>DELETE</code> to confirm</span>
            <x-oc::wire.input model="confirmation" live autocomplete="off" />
        </label>
        @error('confirmation') <p class="oc-field-error">{{ $message }}</p> @enderror
    </x-oc::wire.alert-dialog>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--destructive" type="button" command="show-modal" commandfor="oc-confirm-dialog-docs">Delete project</button>

    <dialog class="oc-modal" id="oc-confirm-dialog-docs" closedby="any" aria-labelledby="oc-confirm-dialog-docs-title" aria-describedby="oc-confirm-dialog-docs-text">
      <div class="oc-modal-content oc-alert-dialog oc-alert-dialog--error oc-alert-dialog--confirm">
        <button class="oc-alert-dialog-close" type="button" command="close" commandfor="oc-confirm-dialog-docs" aria-label="Close">×</button>
        <span class="oc-alert-dialog-icon" aria-hidden="true">×</span>
        <h2 class="oc-modal-title" id="oc-confirm-dialog-docs-title">Delete "Kitchen renovation"?</h2>
        <form class="oc-alert-dialog-form" method="dialog">
          <div class="oc-modal-body" id="oc-confirm-dialog-docs-text">This removes the project, its quotes and all files. This cannot be undone.</div>
          <label class="oc-alert-dialog-typed">
            <span>Type <code>DELETE</code> to confirm</span>
            <input class="oc-input" name="confirm" pattern="DELETE" required autocomplete="off">
          </label>
          <div class="oc-modal-footer">
            <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-confirm-dialog-docs">Cancel</button>
            <button class="oc-btn oc-btn--destructive oc-alert-dialog-confirm" type="submit" value="confirm">Delete project</button>
          </div>
        </form>
      </div>
    </dialog>
    """
}
```

### Why it closed: onOpenChange(open, details)

0.19.0: `onOpenChange(open, details)` in React and the `open-change` event of `OcConfirmDialog` in Vue say why the confirm dialog closed: `details.reason` is `"close"` (a close button), `"escape"` or `"backdrop"` (a click outside), `details.source` is `"user"` or `"api"`. The second argument is optional, so existing handlers keep working. In plain HTML the script in the HTML tab reads the same reasons from the dialog events.

#### Confirm dialog - open-change details

HTML:

```html
<div class="grid gap-0.7 justify-items-start">
  <button class="oc-btn" type="button" command="show-modal" commandfor="oc-confirm-dialog-why">Archive Company 1</button>
  <p class="oc-text-muted m-0" id="oc-confirm-dialog-why-log" role="status">Close the dialog with Escape, a click outside, the cross or a button: the reason shows here.</p>
</div>

<dialog class="oc-modal" id="oc-confirm-dialog-why" closedby="any" aria-labelledby="oc-confirm-dialog-why-title" aria-describedby="oc-confirm-dialog-why-text">
  <div class="oc-modal-content oc-alert-dialog oc-alert-dialog--question oc-alert-dialog--confirm">
    <button class="oc-alert-dialog-close" type="button" command="close" commandfor="oc-confirm-dialog-why" aria-label="Close">×</button>
    <span class="oc-alert-dialog-icon" aria-hidden="true">?</span>
    <h2 class="oc-modal-title" id="oc-confirm-dialog-why-title">Archive Company 1?</h2>
    <form class="oc-alert-dialog-form" method="dialog">
      <div class="oc-modal-body" id="oc-confirm-dialog-why-text">Its customers and invoices move to the archive. You can restore them later.</div>
      <div class="oc-modal-footer">
        <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-confirm-dialog-why">Cancel</button>
        <button class="oc-btn oc-alert-dialog-confirm" type="submit" value="confirm">Archive</button>
      </div>
    </form>
  </div>
</dialog>
<script>
  {
    // Plain HTML: the dialog events give the same reasons as onOpenChange(open, details) in React and Vue.
    const dialog = document.getElementById("oc-confirm-dialog-why");
    const log = document.getElementById("oc-confirm-dialog-why-log");
    let reason = "close";
    dialog.addEventListener("keydown", (event) => { if (event.key === "Escape") reason = "escape"; });
    dialog.addEventListener("pointerdown", (event) => { if (event.target === dialog) reason = "backdrop"; });
    // A press on the dialog itself (its edge) that leaves it open is no backdrop click: forget it.
    dialog.addEventListener("pointerup", () => setTimeout(() => { if (dialog.open) reason = "close"; }));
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
import { Button, ConfirmDialog } from "@birdycom/omniaui-react";

export function Example() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState("");
  return (
    <div className="grid gap-0.7 justify-items-start">
      <Button onClick={() => setOpen(true)}>Archive Company 1</Button>
      <p className="oc-text-muted m-0" role="status">{log}</p>
      <ConfirmDialog
        open={open}
        onOpenChange={(next, details) => {
          setOpen(next);
          setLog(`open-change: ${next}, reason "${details.reason}", source "${details.source}"`);
        }}
        type="question"
        title="Archive Company 1?"
        message="Its customers and invoices move to the archive. You can restore them later."
        confirmLabel="Archive"
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcConfirmDialog } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const open = ref(false);
const log = ref("");
function report(next: boolean, details: { reason: string; source: string }) {
  log.value = `open-change: ${next}, reason "${details.reason}", source "${details.source}"`;
}
</script>

<template>
  <div class="grid gap-0.7 justify-items-start">
    <OcButton @click="open = true">Archive Company 1</OcButton>
    <p class="oc-text-muted m-0" role="status">{{ log }}</p>
    <OcConfirmDialog v-model:open="open" type="question" title="Archive Company 1?"
      message="Its customers and invoices move to the archive. You can restore them later."
      confirm-label="Archive" @open-change="report" />
  </div>
</template>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-0.7 justify-items-start">
      <button class="oc-btn" type="button" command="show-modal" commandfor="oc-confirm-dialog-why">Archive Company 1</button>
      <p class="oc-text-muted m-0" id="oc-confirm-dialog-why-log" role="status">Close the dialog with Escape, a click outside, the cross or a button: the reason shows here.</p>
    </div>

    <dialog class="oc-modal" id="oc-confirm-dialog-why" closedby="any" aria-labelledby="oc-confirm-dialog-why-title" aria-describedby="oc-confirm-dialog-why-text">
      <div class="oc-modal-content oc-alert-dialog oc-alert-dialog--question oc-alert-dialog--confirm">
        <button class="oc-alert-dialog-close" type="button" command="close" commandfor="oc-confirm-dialog-why" aria-label="Close">×</button>
        <span class="oc-alert-dialog-icon" aria-hidden="true">?</span>
        <h2 class="oc-modal-title" id="oc-confirm-dialog-why-title">Archive Company 1?</h2>
        <form class="oc-alert-dialog-form" method="dialog">
          <div class="oc-modal-body" id="oc-confirm-dialog-why-text">Its customers and invoices move to the archive. You can restore them later.</div>
          <div class="oc-modal-footer">
            <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-confirm-dialog-why">Cancel</button>
            <button class="oc-btn oc-alert-dialog-confirm" type="submit" value="confirm">Archive</button>
          </div>
        </form>
      </div>
    </dialog>
    <script>
      {
        // Plain HTML: the dialog events give the same reasons as onOpenChange(open, details) in React and Vue.
        const dialog = document.getElementById("oc-confirm-dialog-why");
        const log = document.getElementById("oc-confirm-dialog-why-log");
        let reason = "close";
        dialog.addEventListener("keydown", (event) => { if (event.key === "Escape") reason = "escape"; });
        dialog.addEventListener("pointerdown", (event) => { if (event.target === dialog) reason = "backdrop"; });
        // A press on the dialog itself (its edge) that leaves it open is no backdrop click: forget it.
        dialog.addEventListener("pointerup", () => setTimeout(() => { if (dialog.open) reason = "close"; }));
        dialog.addEventListener("close", () => {
          log.textContent = `open-change: false, reason "$${reason}", source "user"`;
          reason = "close";
        });
      }
    </script>
    """
}
```

### Three buttons: discard, cancel, save

For unsaved changes. `.oc-alert-dialog-discard` goes to the start of the footer. Each submit button has a `value`; read `dialog.returnValue` after the `close` event to know which one was pressed. On narrow screens the buttons stack, with the main action on top. Press Leave page and pick one of the three buttons; each one closes the dialog with its own `returnValue`.

#### Unsaved changes

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-confirm-dialog-save">Leave page</button>

<dialog class="oc-modal" id="oc-confirm-dialog-save" closedby="any" aria-labelledby="oc-confirm-dialog-save-title" aria-describedby="oc-confirm-dialog-save-text">
  <div class="oc-modal-content oc-alert-dialog oc-alert-dialog--question oc-alert-dialog--confirm">
    <button class="oc-alert-dialog-close" type="button" command="close" commandfor="oc-confirm-dialog-save" aria-label="Close">×</button>
    <span class="oc-alert-dialog-icon" aria-hidden="true">?</span>
    <h2 class="oc-modal-title" id="oc-confirm-dialog-save-title">Save your changes?</h2>
    <form class="oc-alert-dialog-form" method="dialog">
      <div class="oc-modal-body" id="oc-confirm-dialog-save-text">You changed the quote. Leaving now loses those changes.</div>
      <div class="oc-modal-footer">
        <button class="oc-btn oc-btn--ghost oc-alert-dialog-discard" type="submit" value="discard">Don't save</button>
        <button class="oc-btn oc-btn--outline" type="submit" value="cancel">Cancel</button>
        <button class="oc-btn" type="submit" value="save">Save</button>
      </div>
    </form>
  </div>
</dialog>
```

React:

```tsx
<Button variant="outline" onClick={() => setOpen(true)}>Leave page</Button>
<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  type="question"
  title="Save your changes?"
  message="You changed the quote. Leaving now loses those changes."
  confirmLabel="Save"
  discardLabel="Don't save"
  onConfirm={save}
  onDiscard={leave}
/>
```

Vue:

```vue
<OcButton variant="outline" @click="open = true">Leave page</OcButton>
<OcConfirmDialog v-model:open="open" type="question" title="Save your changes?"
  message="You changed the quote. Leaving now loses those changes."
  confirm-label="Save" discard-label="Don't save" @confirm="save" @discard="leave" />
```

Blade:

```blade
<x-oc::button variant="outline" command="show-modal" commandfor="unsaved">Leave page</x-oc::button>
<x-oc::confirm-dialog id="unsaved" type="question" title="Save your changes?" confirm="Save" discard="Don't save">
    You changed the quote. Leaving now loses those changes.
</x-oc::confirm-dialog>
{{-- method="dialog": read dialog.returnValue (save, cancel or discard) after the close event --}}
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class QuoteEditor extends Component
{
    use WithOcModal;

    public bool $dirty = true;

    public function save(): void
    {
        // store the quote
        $this->dirty = false;
    }

    public function leave(): void
    {
        $this->redirect('/quotes', navigate: true);
    }

    public function render()
    {
        return view('livewire.quote-editor');
    }
}

{{-- resources/views/livewire/quote-editor.blade.php --}}
<div>
    <x-oc::button variant="outline" wire:click="openOcModal('unsaved')">Leave page</x-oc::button>
    {{-- confirm runs save(); discard ("Don't save", at the start of the footer) runs leave(); every button closes the dialog --}}
    <x-oc::wire.alert-dialog name="unsaved" type="question" title="Save your changes?" confirm="Save" confirm-variant="primary" action="save"
        discard="Don't save" discard-action="leave">
        You changed the quote. Leaving now loses those changes.
    </x-oc::wire.alert-dialog>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-confirm-dialog-save">Leave page</button>

    <dialog class="oc-modal" id="oc-confirm-dialog-save" closedby="any" aria-labelledby="oc-confirm-dialog-save-title" aria-describedby="oc-confirm-dialog-save-text">
      <div class="oc-modal-content oc-alert-dialog oc-alert-dialog--question oc-alert-dialog--confirm">
        <button class="oc-alert-dialog-close" type="button" command="close" commandfor="oc-confirm-dialog-save" aria-label="Close">×</button>
        <span class="oc-alert-dialog-icon" aria-hidden="true">?</span>
        <h2 class="oc-modal-title" id="oc-confirm-dialog-save-title">Save your changes?</h2>
        <form class="oc-alert-dialog-form" method="dialog">
          <div class="oc-modal-body" id="oc-confirm-dialog-save-text">You changed the quote. Leaving now loses those changes.</div>
          <div class="oc-modal-footer">
            <button class="oc-btn oc-btn--ghost oc-alert-dialog-discard" type="submit" value="discard">Don't save</button>
            <button class="oc-btn oc-btn--outline" type="submit" value="cancel">Cancel</button>
            <button class="oc-btn" type="submit" value="save">Save</button>
          </div>
        </form>
      </div>
    </dialog>
    """
}
```

## Reference

Adds to the alert dialog classes. Types: `--success`, `--error`, `--warning`, `--info`, `--question`. Slots: icon, title, message, typed field, footer buttons.

| Class / attribute | Description |
| --- | --- |
| `.oc-alert-dialog--confirm` | On the content box: thin 80px icon ring, wider box, wrapping footer |
| `.oc-alert-dialog-close` | X button in the top corner (`command="close"`) |
| `form.oc-alert-dialog-form[method=dialog]` | Wraps body and footer; a submit closes the dialog with its `value` |
| `.oc-alert-dialog-typed` | Label + input with `pattern` and `required` |
| `.oc-alert-dialog-confirm` | Confirm (submit) button; dimmed while the typed value is invalid |
| `.oc-alert-dialog-discard` | Third action at the start of the footer |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ConfirmDialog } from "@birdycom/omniaui-react";
<ConfirmDialog />
<!-- Vue -->
import { OcConfirmDialog } from "@birdycom/omniaui-vue";
<OcConfirmDialog />
<!-- Laravel Blade -->
<x-oc::confirm-dialog />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/confirm-dialog.json` (also in the npm package).

### React

#### `<ConfirmDialog>`

Confirm variant of the alert dialog (`.oc-alert-dialog--confirm`).

| Prop | Type | Description |
| --- | --- | --- |
| `type` | `AlertDialogType` | Icon color; default `error` (destructive confirm). |
| `icon` | `ReactNode` |  |
| `title` _required_ | `ReactNode` |  |
| `message` | `ReactNode` | Message: pass as `message` or as children. |
| `confirmLabel` | `ReactNode` |  |
| `cancelLabel` | `ReactNode` |  |
| `discardLabel` | `ReactNode` | Optional third action at the footer start ("Don't save"). |
| `confirmWord` | `string` | The user must type this word before confirming, e.g. "DELETE". |
| `confirmWordLabel` | `ReactNode` | Label above the typed field; defaults to "Type WORD to confirm". |
| `closeLabel` | `string` |  |
| `closeRound` | `boolean` | Round close button (`oc-close--round`). |
| `closeClassName` | `string` | Extra class on the close button. |
| `onConfirm` | `() => void` |  |
| `onDiscard` | `() => void` |  |

Also accepts the attributes of `Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose">, DialogState`.

### Vue

#### `<OcConfirmDialog>`

Confirm variant of the alert dialog. v-model:open. Emits `confirm`, `cancel`, `discard` (all close the dialog). With `confirmWord` the browser blocks the submit until the typed value matches (pattern + required). Slots: icon, title, default (message). Classes: .oc-alert-dialog--confirm, .oc-alert-dialog-close, .oc-alert-dialog-form, .oc-alert-dialog-typed, .oc-alert-dialog-confirm, .oc-alert-dialog-discard 0.19.0: open-change (open, details) reports why the dialog opened or closed.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'success' \| 'error' \| 'warning' \| 'info' \| 'question'` | `'error'` |  |
| `title` | `string` | — |  |
| `message` | `string` | — |  |
| `confirmLabel` | `string` | `'Confirm'` |  |
| `cancelLabel` | `string` | `'Cancel'` |  |
| `discardLabel` | `string` | — |  |
| `confirmWord` | `string` | — |  |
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

### Blade

#### `<x-oc::confirm-dialog>`

| Prop | Default |
| --- | --- |
| `id` | — |
| `type` | `'error'` |
| `title` | `null` |
| `icon` | `null` |
| `cancel` | `'Cancel'` |
| `confirm` | `'Confirm'` |
| `discard` | `null` |
| `word` | `null` |
| `action` | `null` |
| `method` | `'dialog'` |
| `closeRound` | `false` |
| `closeClass` | `null` |

## Browser support

The `command` / `commandfor` buttons open and close the dialog without script. In older browsers add a one-line click handler that calls `showModal()`.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
| [`input pattern`](https://developer.mozilla.org/docs/Web/HTML/Reference/Attributes/pattern) | ✓ 4 | ✓ 12 | ✓ 4 | ✓ 5 | ✓ ≤ 12.1 | ✓ 18 | ✓ 4 | ✓ 4 | ✓ 1.0 | ✓ ≤ 12.1 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-confirm-dialog.css` (on top of the alert dialog). Wrappers: React `ConfirmDialog`, Vue `OcConfirmDialog`, Blade `<x-oc::confirm-dialog>`.

- [Alert dialog](./alert-dialog.md)
- [Modal / Dialog](./modal.md)
- [MDN: dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-confirm-dialog.css` | Styles |
| `packages/ui/snippets/confirm-dialog.html` | Copy-paste markup |
| `packages/react/src/components/ConfirmDialog.tsx` / `packages/vue/src/components/OcConfirmDialog.vue` | Wrappers |
| `resources/views/components/confirm-dialog.blade.php` | Laravel: `<x-oc::confirm-dialog>` |
