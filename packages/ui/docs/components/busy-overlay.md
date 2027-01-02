# Busy overlay

Source: https://omniaui.eu/ui/components/busy-overlay (version 0.19.10)

A modal "please wait" box for long requests: saving a form with photos, an import, an upload. As a modal `<dialog closedby="none">` it makes the page inert, so nothing gets clicked twice, and Esc does not close it. It fades in after 300 ms, so quick requests never flash. Install with `npx omniaui add busy-overlay`. [All components](../components.md).

## Example

The demo button opens the overlay and closes it after three seconds. In a real form, `data-oc-busy="dialog id"` on the `<form>` opens it when the form is submitted; the next page replaces it.

#### Busy overlay

HTML:

```html
<button class="oc-btn" type="button" command="show-modal" commandfor="oc-busy-overlay-demo" data-oc-busy-demo="">Save (demo: closes after 3 seconds)</button>
<dialog class="oc-busy-overlay" id="oc-busy-overlay-demo" closedby="none" aria-labelledby="oc-busy-overlay-demo-title" aria-describedby="oc-busy-overlay-demo-text">
  <span class="oc-spinner" role="status" aria-label="Busy"></span>
  <h2 class="oc-busy-overlay__title" id="oc-busy-overlay-demo-title">Saving…</h2>
  <p class="oc-busy-overlay__text" id="oc-busy-overlay-demo-text">The photos are being processed. This can take a minute; please keep this page open.</p>
</dialog>
<script>
// Demo only: the real overlay stays open until the next page loads.
document.addEventListener("command", (e) => { if (e.source?.hasAttribute("data-oc-busy-demo")) setTimeout(() => document.getElementById("oc-busy-overlay-demo").close(), 3000); }, true);
</script>
```

React:

```tsx
import { useState } from "react";
import { BusyOverlay, Button } from "@birdycom/omniaui-react";

export function Example({ save }: { save: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  return (
    <>
      <Button
        onClick={async () => {
          setBusy(true);
          try {
            await save();
          } finally {
            setBusy(false);
          }
        }}
      >
        Save
      </Button>
      <BusyOverlay open={busy} title="Saving…" text="The photos are being processed. This can take a minute; please keep this page open." />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBusyOverlay, OcButton } from '@birdycom/omniaui-vue'

const props = defineProps<{ save: () => Promise<void> }>()
const busy = ref(false)

async function onSave() {
  busy.value = true
  try {
    await props.save()
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <OcButton @click="onSave">Save</OcButton>
  <OcBusyOverlay v-model:open="busy" title="Saving…" text="The photos are being processed. This can take a minute; please keep this page open." />
</template>
```

Blade:

```blade
{{-- data-oc-busy opens the overlay when the form is submitted; the next page load removes it --}}
<form method="post" action="{{ route('profile.update') }}" enctype="multipart/form-data" data-oc-busy="oc-busy-overlay-demo">
    @csrf
    <input type="file" name="photos[]" multiple>
    <x-oc::button type="submit">Save</x-oc::button>
</form>

<x-oc::busy-overlay id="oc-busy-overlay-demo" title="Saving…" text="The photos are being processed. This can take a minute; please keep this page open." />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SavePhotos extends Component
{
    public function save(): void
    {
        // process the photos …

        $this->js("document.getElementById('oc-busy-overlay-demo').close()");
    }

    public function render()
    {
        return view('livewire.save-photos');
    }
}

{{-- resources/views/livewire/save-photos.blade.php --}}
<div>
    {{-- data-oc-busy opens the overlay on submit; save() closes it when the work is done --}}
    <form wire:submit="save" data-oc-busy="oc-busy-overlay-demo">
        <x-oc::button type="submit">Save</x-oc::button>
    </form>

    <x-oc::busy-overlay id="oc-busy-overlay-demo" wire:ignore.self title="Saving…" text="The photos are being processed. This can take a minute; please keep this page open." />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn" type="button" command="show-modal" commandfor="oc-busy-overlay-demo" data-oc-busy-demo="">Save (demo: closes after 3 seconds)</button>
    <dialog class="oc-busy-overlay" id="oc-busy-overlay-demo" closedby="none" aria-labelledby="oc-busy-overlay-demo-title" aria-describedby="oc-busy-overlay-demo-text">
      <span class="oc-spinner" role="status" aria-label="Busy"></span>
      <h2 class="oc-busy-overlay__title" id="oc-busy-overlay-demo-title">Saving…</h2>
      <p class="oc-busy-overlay__text" id="oc-busy-overlay-demo-text">The photos are being processed. This can take a minute; please keep this page open.</p>
    </dialog>
    <script>
    // Demo only: the real overlay stays open until the next page loads.
    document.addEventListener("command", (e) => { if (e.source?.hasAttribute("data-oc-busy-demo")) setTimeout(() => document.getElementById("oc-busy-overlay-demo").close(), 3000); }, true);
    </script>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/app-busy-overlay.css`. Colors are Omnia theme tokens only.

| Class / attribute | Description |
| --- | --- |
| `dialog.oc-busy-overlay[closedby=none]` | The overlay: modal, page inert, Esc does nothing |
| `.oc-spinner / .oc-progress` | Activity, or progress when you know the percentage |
| `.oc-busy-overlay__title / __text` | What happens and how long it may take |
| `form[data-oc-busy]` | Opens the dialog with that id on submit (script in the snippet) |

### Platform features used

| Feature | Role |
| --- | --- |
| `showModal()` | Top layer and an inert page |
| `closedby="none"` | Esc and backdrop clicks do not close it |

### In a form

```html
<form class="oc-form-group" data-oc-busy="oc-busy-overlay-demo" action="/photos" method="post" enctype="multipart/form-data">
  <label class="oc-dropzone">
    <input type="file" name="photos[]" accept="image/*" multiple>
    <span><strong>Choose photos</strong> to upload</span>
    <span class="oc-dropzone-hint">They are resized to 600px and 1080px after saving</span>
  </label>
  <button class="oc-btn" type="submit">Save</button>
</form>

<dialog class="oc-busy-overlay" id="oc-busy-overlay-demo" closedby="none" aria-labelledby="oc-busy-overlay-demo-title" aria-describedby="oc-busy-overlay-demo-text">
  <span class="oc-spinner" role="status" aria-label="Busy"></span>
  <h2 class="oc-busy-overlay__title" id="oc-busy-overlay-demo-title">Saving…</h2>
  <p class="oc-busy-overlay__text" id="oc-busy-overlay-demo-text">The photos are being processed. This can take a minute; please keep this page open.</p>
</dialog>
<script>
// Open the busy overlay of a form when it is submitted (the submit event only fires when the form is valid).
document.addEventListener("submit", (e) => {
  const id = e.target.dataset?.ocBusy;
  if (id) document.getElementById(id)?.showModal();
});
</script>
```

The `submit` event only fires after the browser's own validation, so the overlay never appears for an invalid form. With `fetch()`, call `dialog.close()` when the request is done. For a known percentage, put an `.oc-progress` in place of the spinner.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BusyOverlay } from "@birdycom/omniaui-react";
<BusyOverlay />
<!-- Vue -->
import { OcBusyOverlay } from "@birdycom/omniaui-vue";
<OcBusyOverlay />
<!-- Laravel Blade -->
<x-oc::busy-overlay />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/busy-overlay.json` (also in the npm package).

### React

#### `<BusyOverlay>`

`dialog.oc-busy-overlay[closedby=none]`. Controlled with `open` / `onOpenChange`, or uncontrolled.

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` |  |
| `text` | `ReactNode` |  |
| `progress` | `number` | Known percentage: shows `.oc-progress` instead of the spinner. |
| `label` | `string` | aria-label of the spinner / progress bar (default "Busy"). |

Also accepts the attributes of `Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose">, DialogState`.

### Vue

#### `<OcBusyOverlay>`

Modal "please wait" overlay (same markup as snippets/busy-overlay.html). v-model:open shows it while a long submit or upload runs; the page is inert and Esc does not close it. `progress` (0-100) swaps the spinner for a progress bar. Slot: default (replaces the text). Classes: .oc-busy-overlay __title __text; .oc-spinner / .oc-progress 0.19.0: open-change (open, details) reports why the dialog opened or closed.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `'Saving…'` |  |
| `text` | `string` | `'The photos are being processed. This can take a minute; please keep this page open.'` |  |
| `progress` | `number` | — |  |
| `label` | `string` | `'Busy'` |  |
| `id` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Event | Arguments |
| --- | --- |
| `open-change` | open: boolean, details: OpenChangeDetails |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::busy-overlay>`

| Prop | Default |
| --- | --- |
| `id` | — |
| `title` | `'Saving…'` |
| `text` | `'The photos are being processed. This can take a minute; please keep this page open.'` |
| `progress` | `null` |
| `label` | `'Busy'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `dialog closedby` | ✓ 134 | ✓ 134 | ✓ 141 | ✓ 27.3 | ✓ 119 | ✓ 134 | ✓ 141 | ✓ 27.3 | ✓ 29.0 | ✓ 88 |
| [`::backdrop`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::backdrop) | ✓ 37 (earlier ◐ -webkit- 32) | ✓ 79 | ✓ 47 | ✓ 15.4 | ✓ 24 (earlier ◐ -webkit- 19) | ✓ 37 (earlier ◐ -webkit- 32) | ✓ 47 | ✓ 15.4 | ✓ 3.0 (earlier ◐ -webkit- 2.0) | ✓ 24 (earlier ◐ -webkit- 19) |

Notes:

- dialog closedby, Chrome: Before Chrome 154, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- dialog closedby, Edge: Before Edge 154, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- dialog closedby, Firefox: Touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 2022750.
- dialog closedby, Opera: Before Opera 138, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- dialog closedby, Chrome Android: Before Chrome Android 154, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- dialog closedby, Firefox Android: Touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 2022750.
- dialog closedby, Opera Android: Before Opera Android 103, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

Based on the submit overlay of a production admin (saving a service with photo processing).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-busy-overlay.css` | Styles |
| `packages/ui/snippets/busy-overlay.html` | Markup + optional script |
