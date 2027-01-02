# Toast

Source: https://omniaui.eu/ui/components/toast (version 0.19.10)

Notification cards stacked in a fixed corner container. Variants set the status color. `.oc-toast--auto` fades the toast out after `--oc-toast-duration` (default 6s) without JavaScript; a wrapper removes it from the DOM or on close. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/toast.html`.

#### Toast

HTML:

```html
<div class="oc-toast-container oc-toast-container--static">
  <div class="oc-toast oc-toast--success" role="status">
    <span class="oc-toast-icon" aria-hidden="true">✓</span>
    <div class="oc-toast-body">
      <p class="oc-toast-title">Contact saved</p>
      <p class="oc-toast-description">Your changes are stored.</p>
    </div>
    <button class="oc-toast-close" type="button" aria-label="Dismiss">×</button>
  </div>
  <div class="oc-toast oc-toast--error" role="alert">
    <span class="oc-toast-icon" aria-hidden="true">!</span>
    <div class="oc-toast-body">
      <p class="oc-toast-title">Could not send invoice</p>
      <p class="oc-toast-description">The e-mail address is invalid.</p>
    </div>
    <button class="oc-toast-close" type="button" aria-label="Dismiss">×</button>
  </div>
  <div class="oc-toast oc-toast--warning" role="status">
    <span class="oc-toast-icon" aria-hidden="true">!</span>
    <div class="oc-toast-body"><p class="oc-toast-title">License expires in 3 days</p></div>
  </div>
  <div class="oc-toast oc-toast--info" role="status">
    <span class="oc-toast-icon" aria-hidden="true">i</span>
    <div class="oc-toast-body"><p class="oc-toast-title">A new version is available</p></div>
  </div>
</div>
```

React:

```tsx
<ToastContainer static>
  <Toast variant="success" title="Contact saved" description="Your changes are stored." onDismiss={() => hide("saved")} />
  <Toast variant="error" title="Could not send invoice" description="The e-mail address is invalid." onDismiss={() => hide("invoice")} />
  <Toast variant="warning" title="License expires in 3 days" />
  <Toast variant="info" title="A new version is available" />
</ToastContainer>
```

Vue:

```vue
<div class="oc-toast-container oc-toast-container--static">
  <OcToast variant="success" title="Contact saved" description="Your changes are stored." @dismiss="hide('saved')" />
  <OcToast variant="error" title="Could not send invoice" description="The e-mail address is invalid." @dismiss="hide('invoice')" />
  <OcToast variant="warning" title="License expires in 3 days" :dismissible="false" />
  <OcToast variant="info" title="A new version is available" :dismissible="false" />
</div>
```

Blade:

```blade
<x-oc::toast.container static>
    <x-oc::toast variant="success" title="Contact saved">Your changes are stored.</x-oc::toast>
    <x-oc::toast variant="error" title="Could not send invoice">The e-mail address is invalid.</x-oc::toast>
    <x-oc::toast variant="warning" title="License expires in 3 days" :dismissible="false" />
    <x-oc::toast variant="info" title="A new version is available" :dismissible="false" />
</x-oc::toast.container>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcToast;

class InvoiceActions extends Component
{
    use WithOcToast;

    public function save(): void
    {
        $this->ocToast('success', 'Contact saved', 'Your changes are stored.');
    }

    public function send(): void
    {
        $this->ocToast('error', 'Could not send invoice', 'The e-mail address is invalid.', timeout: 0);
    }

    public function render()
    {
        return view('livewire.invoice-actions');
    }
}

{{-- resources/views/livewire/invoice-actions.blade.php --}}
{{-- once in the layout: <x-oc::toast-stack /> --}}
<div>
    <button class="oc-btn" type="button" wire:click="save">Save contact</button>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="send">Send invoice</button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-toast-container oc-toast-container--static">
      <div class="oc-toast oc-toast--success" role="status">
        <span class="oc-toast-icon" aria-hidden="true">✓</span>
        <div class="oc-toast-body">
          <p class="oc-toast-title">Contact saved</p>
          <p class="oc-toast-description">Your changes are stored.</p>
        </div>
        <button class="oc-toast-close" type="button" aria-label="Dismiss">×</button>
      </div>
      <div class="oc-toast oc-toast--error" role="alert">
        <span class="oc-toast-icon" aria-hidden="true">!</span>
        <div class="oc-toast-body">
          <p class="oc-toast-title">Could not send invoice</p>
          <p class="oc-toast-description">The e-mail address is invalid.</p>
        </div>
        <button class="oc-toast-close" type="button" aria-label="Dismiss">×</button>
      </div>
      <div class="oc-toast oc-toast--warning" role="status">
        <span class="oc-toast-icon" aria-hidden="true">!</span>
        <div class="oc-toast-body"><p class="oc-toast-title">License expires in 3 days</p></div>
      </div>
      <div class="oc-toast oc-toast--info" role="status">
        <span class="oc-toast-icon" aria-hidden="true">i</span>
        <div class="oc-toast-body"><p class="oc-toast-title">A new version is available</p></div>
      </div>
    </div>
    """
}
```

### Show on the page

Press a button: the toast appears in the fixed container at the bottom right of this page and fades out after `--oc-toast-duration` (`.oc-toast--auto`, CSS only). Adding the toast is your app's job; here a few lines of script do it.

#### Toast - on the page

HTML:

```html
<div class="gap-0.5 flex flex-wrap">
  <button type="button" class="oc-btn" onclick="ocDemoToast('success', 'Contact saved')">Success</button>
  <button type="button" class="oc-btn oc-btn--destructive" onclick="ocDemoToast('error', 'Could not send invoice')">Error</button>
  <button type="button" class="oc-btn oc-btn--outline" onclick="ocDemoToast('warning', 'License expires in 3 days')">Warning</button>
  <button type="button" class="oc-btn oc-btn--outline" onclick="ocDemoToast('info', 'A new version is available')">Info</button>
</div>
<script>
  // Adds an auto-dismissing toast to one fixed container on the page; CSS fades it out, the script removes it afterwards.
  function ocDemoToast(variant, title) {
    let stack = document.getElementById("oc-demo-toasts");
    if (!stack) {
      stack = Object.assign(document.createElement("div"), { id: "oc-demo-toasts", className: "oc-toast-container" });
      document.body.append(stack);
    }
    const toast = document.createElement("div");
    toast.className = `oc-toast oc-toast--${variant} oc-toast--auto`;
    toast.setAttribute("role", variant === "error" ? "alert" : "status");
    toast.innerHTML = `<span class="oc-toast-icon" aria-hidden="true">${{ success: "✓", info: "i" }[variant] ?? "!"}</span><div class="oc-toast-body"><p class="oc-toast-title"></p></div><button class="oc-toast-close" type="button" aria-label="Dismiss">×</button>`;
    toast.querySelector(".oc-toast-title").textContent = title;
    toast.querySelector(".oc-toast-close").addEventListener("click", () => toast.remove());
    toast.addEventListener("animationend", (e) => { if (e.animationName === "oc-toast-out") toast.remove(); });
    stack.append(toast);
  }
</script>
```

React:

```tsx
// once around the app: <ToastProvider>…</ToastProvider>
const { toast } = useToast();

<Button onClick={() => toast({ variant: "success", title: "Contact saved" })}>Success</Button>
<Button variant="destructive" onClick={() => toast({ variant: "error", title: "Could not send invoice" })}>Error</Button>
<Button variant="outline" onClick={() => toast({ variant: "warning", title: "License expires in 3 days" })}>Warning</Button>
<Button variant="outline" onClick={() => toast({ variant: "info", title: "A new version is available" })}>Info</Button>
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcToastContainer, useToast } from '@birdycom/omniaui-vue'

const { push } = useToast()
</script>

<template>
  <OcButton @click="push({ variant: 'success', title: 'Contact saved' })">Success</OcButton>
  <OcButton variant="destructive" @click="push({ variant: 'error', title: 'Could not send invoice' })">Error</OcButton>
  <OcButton variant="outline" @click="push({ variant: 'warning', title: 'License expires in 3 days' })">Warning</OcButton>
  <OcButton variant="outline" @click="push({ variant: 'info', title: 'A new version is available' })">Info</OcButton>
  <!-- once, near the app root -->
  <OcToastContainer />
</template>
```

Blade:

```blade
{{-- In the layout: a flashed message becomes a toast that fades out by itself (CSS only) --}}
{{-- return back()->with('toast', 'Contact saved'); --}}
<x-oc::toast.container>
    @if (session('toast'))
        <x-oc::toast variant="success" :title="session('toast')" auto />
    @endif
</x-oc::toast.container>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcToast;

class ToastButtons extends Component
{
    use WithOcToast;

    public function notify(string $type, string $title): void
    {
        $this->ocToast($type, $title);
    }

    public function render()
    {
        return view('livewire.toast-buttons');
    }
}

{{-- resources/views/livewire/toast-buttons.blade.php --}}
{{-- once in the layout: <x-oc::toast-stack /> --}}
<div class="gap-0.5 flex flex-wrap">
    <button class="oc-btn" type="button" wire:click="notify('success', 'Contact saved')">Success</button>
    <button class="oc-btn oc-btn--destructive" type="button" wire:click="notify('error', 'Could not send invoice')">Error</button>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="notify('warning', 'License expires in 3 days')">Warning</button>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="notify('info', 'A new version is available')">Info</button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.5 flex flex-wrap">
      <button type="button" class="oc-btn" onclick="ocDemoToast('success', 'Contact saved')">Success</button>
      <button type="button" class="oc-btn oc-btn--destructive" onclick="ocDemoToast('error', 'Could not send invoice')">Error</button>
      <button type="button" class="oc-btn oc-btn--outline" onclick="ocDemoToast('warning', 'License expires in 3 days')">Warning</button>
      <button type="button" class="oc-btn oc-btn--outline" onclick="ocDemoToast('info', 'A new version is available')">Info</button>
    </div>
    <script>
      // Adds an auto-dismissing toast to one fixed container on the page; CSS fades it out, the script removes it afterwards.
      function ocDemoToast(variant, title) {
        let stack = document.getElementById("oc-demo-toasts");
        if (!stack) {
          stack = Object.assign(document.createElement("div"), { id: "oc-demo-toasts", className: "oc-toast-container" });
          document.body.append(stack);
        }
        const toast = document.createElement("div");
        toast.className = `oc-toast oc-toast--$${variant} oc-toast--auto`;
        toast.setAttribute("role", variant === "error" ? "alert" : "status");
        toast.innerHTML = `<span class="oc-toast-icon" aria-hidden="true">$${{ success: "✓", info: "i" }[variant] ?? "!"}</span><div class="oc-toast-body"><p class="oc-toast-title"></p></div><button class="oc-toast-close" type="button" aria-label="Dismiss">×</button>`;
        toast.querySelector(".oc-toast-title").textContent = title;
        toast.querySelector(".oc-toast-close").addEventListener("click", () => toast.remove());
        toast.addEventListener("animationend", (e) => { if (e.animationName === "oc-toast-out") toast.remove(); });
        stack.append(toast);
      }
    </script>
    """
}
```

### Above an open dialog

The toast container sits on `popover="manual"` in the top layer and is shown again for every new toast, so a toast is never hidden behind an open modal dialog. A modal dialog makes everything outside it inert, also a popover drawn above it, so while a modal dialog is open the container moves into the modal dialog opened last (also when that one comes earlier in the page) and its buttons stay clickable. Every dialog that opens or closes moves it again, also while a toast is showing; it goes back when no modal dialog is open. ToastProvider (React), OcToastContainer (Vue), `<x-oc::toast-stack>` (Livewire) and `<x-oc::toast.container popover>` (Blade) do this for you.

#### Toast - above a dialog

HTML:

```html
<button type="button" class="oc-btn" onclick="document.getElementById('oc-demo-toast-dialog').showModal()">Open dialog</button>

<dialog class="oc-modal" id="oc-demo-toast-dialog" closedby="any" aria-labelledby="oc-demo-toast-dialog-title">
  <div class="oc-modal-content">
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="oc-demo-toast-dialog-title">Edit contact</h2>
      <p class="oc-modal-description">Changes apply to this contact only.</p>
    </div>
    <div class="oc-modal-footer">
      <button class="oc-btn" type="button" onclick="ocDemoToastTop('success', 'Contact saved')">Save</button>
      <button class="oc-btn oc-btn--outline" type="button" onclick="this.closest('dialog').close()">Close</button>
    </div>
  </div>
</dialog>
<script>
  // Same as ocDemoToast, but the container is a popover in the top layer, re-shown for every toast so it stays above an open dialog.
  // A modal dialog makes everything outside it inert (also a popover drawn above it): the container moves into the modal
  // dialog opened last (not the last one in the page), so the close button works, and back to the body when none is open.
  // Every dialog that opens or closes places it again, also while a toast is showing; a dialog that leaves the page gives it back.
  (() => {
    const opened = [];
    let stack = null;
    const place = () => {
      if (!stack) return;
      const open = [...document.querySelectorAll("dialog:modal")].sort((a, b) => opened.indexOf(a) - opened.indexOf(b));
      const dialog = stack.querySelector(".oc-toast") ? open.pop() : null;
      if (stack.matches(":popover-open")) stack.hidePopover();
      if (dialog && stack.parentNode !== dialog) dialog.append(stack);
      else if (!dialog && stack.parentNode !== document.body) document.body.append(stack);
      if (stack.querySelector(".oc-toast")) stack.showPopover();
    };
    new MutationObserver((records) => {
      let changed = stack !== null && !stack.isConnected;
      for (const { type, target } of records) {
        if (type !== "attributes" || target.localName !== "dialog") continue;
        if (opened.includes(target)) opened.splice(opened.indexOf(target), 1);
        if (target.open) opened.push(target);
        changed = true;
      }
      for (const dialog of opened.filter((dialog) => !dialog.isConnected)) opened.splice(opened.indexOf(dialog), 1);
      if (changed) place();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["open"], subtree: true, childList: true });
    window.ocDemoToastTop = (variant, title) => {
      if (!stack) {
        stack = Object.assign(document.createElement("div"), { id: "oc-demo-toasts-top", className: "oc-toast-container", popover: "manual" });
        document.body.append(stack);
      }
      const toast = document.createElement("div");
      toast.className = `oc-toast oc-toast--${variant} oc-toast--auto`;
      toast.setAttribute("role", variant === "error" ? "alert" : "status");
      toast.innerHTML = `<span class="oc-toast-icon" aria-hidden="true">${{ success: "✓", info: "i" }[variant] ?? "!"}</span><div class="oc-toast-body"><p class="oc-toast-title"></p></div><button class="oc-toast-close" type="button" aria-label="Dismiss">×</button>`;
      toast.querySelector(".oc-toast-title").textContent = title;
      toast.querySelector(".oc-toast-close").addEventListener("click", () => { toast.remove(); place(); });
      toast.addEventListener("animationend", (e) => { if (e.animationName === "oc-toast-out") { toast.remove(); place(); } });
      stack.append(toast);
      place();
    };
  })();
</script>
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: icon, title, description, close.

| Class / attribute | Description |
| --- | --- |
| `.oc-toast-container` | Fixed stack (bottom right). Modifiers: `--top`, `--static` (in-flow, for docs). |
| `.oc-toast` | One notification (`role="status"`; use `role="alert"` for errors). Variants: `--success`, `--error`, `--warning`, `--info`. `--auto` = CSS auto-dismiss. |
| `.oc-toast-icon` | Status glyph |
| `.oc-toast-body` | Text column |
| `.oc-toast-title / -description` | Heading and optional text |
| `.oc-toast-close` | Dismiss button |
| `.oc-toast-action` | 0.18.0: an action button in the toast ("Undo"), between the text and the close button. React / Vue `action: {{ label, onClick }}` (closes the toast, 10 s default duration), Blade `action` (label) or slot `action`, Livewire `ocToast(..., action: ['label' => 'Undo', 'event' => 'undo-publish'])`. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Toast } from "@birdycom/omniaui-react";
<Toast />
<!-- Vue -->
import { OcToast } from "@birdycom/omniaui-vue";
<OcToast />
<!-- Laravel Blade -->
<x-oc::toast />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/toast.json` (also in the npm package).

### React

#### `<Toast>`

One `.oc-toast` notification (`role="alert"` for errors, `status` otherwise).

| Prop | Type | Description |
| --- | --- | --- |
| `variant` | `ToastVariant` |  |
| `title` _required_ | `ReactNode` |  |
| `description` | `ReactNode` |  |
| `icon` | `ReactNode` | Custom status glyph (defaults per variant). |
| `onDismiss` | `() => void` | Shows the dismiss button. |
| `dismissLabel` | `string` |  |
| `action` | `ToastAction` | 0.18.0: a button in the toast ("Undo"); a click runs `onClick` and then `onDismiss`. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcToast>`

One notification. Emits `dismiss`. role="alert" for errors, role="status" otherwise. Slots: icon, title, default (description). Classes: .oc-toast--success/error/warning/info, -icon, -body, -title, -description, -close 0.18.0: `action` { label, onClick }: a button in the toast (.oc-toast-action); a click runs onClick and emits `dismiss`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'success' \| 'error' \| 'warning' \| 'info'` | `'info'` |  |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `dismissible` | `boolean` | `true` |  |
| `dismissLabel` | `string` | `'Dismiss'` |  |
| `action` | `{ label: string; onClick: () => void }` | — |  |

| Event | Arguments |
| --- | --- |
| `dismiss` | — |

| Slot |
| --- |
| `icon` |
| `title` |
| `default` |

#### `<OcToastContainer>`

Fixed stack that renders the useToast() queue. Mount once near the app root. Classes: .oc-toast-container(--top/--static). 0.19.0: on popover="manual" in the top layer, above an open modal dialog, and teleported into the modal dialog opened last (not the last one in the page) so the toasts stay clickable; every dialog that opens or closes moves it again.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `'bottom' \| 'top'` | `'bottom'` |  |
| `static` | `boolean` | — |  |

### Blade

#### `<x-oc::toast>`

| Prop | Default |
| --- | --- |
| `variant` | `'info'` |
| `title` | `null` |
| `icon` | `null` |
| `dismissible` | `true` |
| `auto` | `false` |
| `action` | `null` |
| `actionClick` | `null` |
| `actionHref` | `null` |
| `actionAttributes` | `[]` |

#### `<x-oc::toast.container>`

| Prop | Default |
| --- | --- |
| `top` | `false` |
| `static` | `false` |
| `popover` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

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
| `packages/ui/snippets/toast.html` | Copy-paste markup |
| `packages/react/src/components/Toast.tsx` / `packages/vue/src/components/OcToast.vue` | Wrappers |
| `resources/views/components/toast.blade.php` | Laravel: `<x-oc::toast>` |
