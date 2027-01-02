# Toast stack

Source: https://omniaui.eu/ui/components/toast-stack (version 0.19.10)

A stacking variant of the [toast](./toast.md): notifications overlap with the newest in front and older ones peeking out above; hovering or focusing the stack expands it into a list. Pure CSS, driven by `:nth-last-child()`. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/toast-stack.html`.

#### Toast stack

HTML:

```html
<div class="oc-toast-container oc-toast-container--static oc-toast-container--stack" tabindex="0" aria-label="Notifications">
  <div class="oc-toast oc-toast--info" role="status"><span class="oc-toast-icon" aria-hidden="true">i</span><div class="oc-toast-body"><p class="oc-toast-title">Update available</p><p class="oc-toast-description">Version 0.9 is ready.</p></div></div>
  <div class="oc-toast oc-toast--warning" role="status"><span class="oc-toast-icon" aria-hidden="true">!</span><div class="oc-toast-body"><p class="oc-toast-title">Storage almost full</p><p class="oc-toast-description">92% of 5 GB used.</p></div></div>
  <div class="oc-toast oc-toast--success" role="status"><span class="oc-toast-icon" aria-hidden="true">✓</span><div class="oc-toast-body"><p class="oc-toast-title">Invoice sent</p><p class="oc-toast-description">Hover to expand the stack.</p></div><button class="oc-toast-close" type="button" aria-label="Dismiss">×</button></div>
</div>
```

React:

```tsx
<ToastContainer static className="oc-toast-container--stack" tabIndex={0} aria-label="Notifications">
  <Toast variant="info" title="Update available" description="Version 0.9 is ready." />
  <Toast variant="warning" title="Storage almost full" description="92% of 5 GB used." />
  <Toast variant="success" title="Invoice sent" description="Hover to expand the stack." onDismiss={() => hide("invoice")} />
</ToastContainer>
```

Vue:

```vue
<div class="oc-toast-container oc-toast-container--static oc-toast-container--stack" tabindex="0" aria-label="Notifications">
  <OcToast variant="info" title="Update available" description="Version 0.9 is ready." :dismissible="false" />
  <OcToast variant="warning" title="Storage almost full" description="92% of 5 GB used." :dismissible="false" />
  <OcToast variant="success" title="Invoice sent" description="Hover to expand the stack." @dismiss="hide('invoice')" />
</div>
```

Blade:

```blade
<x-oc::toast.container static class="oc-toast-container--stack" tabindex="0" aria-label="Notifications">
    <x-oc::toast variant="info" title="Update available" :dismissible="false">Version 0.9 is ready.</x-oc::toast>
    <x-oc::toast variant="warning" title="Storage almost full" :dismissible="false">92% of 5 GB used.</x-oc::toast>
    <x-oc::toast variant="success" title="Invoice sent">Hover to expand the stack.</x-oc::toast>
</x-oc::toast.container>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcToast;

class Notifications extends Component
{
    use WithOcToast;

    public function check(): void
    {
        $this->ocToast('info', 'Update available', 'Version 0.9 is ready.');
        $this->ocToast('warning', 'Storage almost full', '92% of 5 GB used.');
        $this->ocToast('success', 'Invoice sent', 'Hover to expand the stack.');
    }

    public function render()
    {
        return view('livewire.notifications');
    }
}

{{-- resources/views/livewire/notifications.blade.php --}}
{{-- in the layout, once: the stacked version of the Livewire toast stack --}}
{{-- <x-oc::toast-stack class="oc-toast-container--stack" tabindex="0" aria-label="Notifications" /> --}}
<div>
    <button class="oc-btn oc-btn--outline" type="button" wire:click="check">Check for news</button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-toast-container oc-toast-container--static oc-toast-container--stack" tabindex="0" aria-label="Notifications">
      <div class="oc-toast oc-toast--info" role="status"><span class="oc-toast-icon" aria-hidden="true">i</span><div class="oc-toast-body"><p class="oc-toast-title">Update available</p><p class="oc-toast-description">Version 0.9 is ready.</p></div></div>
      <div class="oc-toast oc-toast--warning" role="status"><span class="oc-toast-icon" aria-hidden="true">!</span><div class="oc-toast-body"><p class="oc-toast-title">Storage almost full</p><p class="oc-toast-description">92% of 5 GB used.</p></div></div>
      <div class="oc-toast oc-toast--success" role="status"><span class="oc-toast-icon" aria-hidden="true">✓</span><div class="oc-toast-body"><p class="oc-toast-title">Invoice sent</p><p class="oc-toast-description">Hover to expand the stack.</p></div><button class="oc-toast-close" type="button" aria-label="Dismiss">×</button></div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-toast-container--stack` | Stacking mode |
| `--oc-stack-depth` | Set per child by :nth-last-child (0 front to 4) |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `translate` | Vertical offset by depth |
| `scale` | Shrinks buried toasts |
| `grid-area` | All toasts share one grid cell |

### Anatomy

- **Stack**the container becomes a one-cell grid; every toast sits in the same cell and is offset with`translate`,`scale`and`opacity`from`--oc-stack-depth`.
- **Expand**`:hover`and`:focus-within`switch the container to a column; buried toasts become readable and clickable.
- **Order**append new toasts at the end of the container:`:nth-last-child(1)`is the front.

### Accessibility and keyboard

### Accessibility

- Each toast keeps`role="status"`(or`alert`for errors) so new ones are announced when added.
- Buried toasts hide their content visually and from pointer events until the stack is hovered or focused; keep the container focusable (`tabindex="0"`) so keyboard users can expand it.
- Motion is disabled with`prefers-reduced-motion`. Do not auto-dismiss messages users must read.

### Keyboard

- Tabinto the stack expands it; the dismiss button is a normal button.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/toast-stack.json` (also in the npm package).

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
| [`grid-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-area) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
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
| `packages/ui/snippets/toast-stack.html` | Copy-paste markup |
