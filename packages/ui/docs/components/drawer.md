# Drawer

Source: https://omniaui.eu/ui/components/drawer (version 0.19.10)

A bottom sheet on `<dialog>` with a drag-handle look, for mobile-style actions and forms. Opens with an invoker command, no JavaScript. On wide screens use `--center` for a centered panel. For side panels use the [sheet](./sheet.md). [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/drawer.html`.

### As a React, Vue and Blade component

#### Drawer

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-drawer-demo">Open drawer</button>

<dialog class="oc-drawer" id="oc-drawer-demo" closedby="any" aria-labelledby="oc-drawer-demo-title">
  <div class="oc-drawer-content">
    <div class="oc-drawer-handle" aria-hidden="true"></div>
    <div class="oc-drawer-header">
      <h2 class="oc-drawer-title" id="oc-drawer-demo-title">Move goal</h2>
      <p class="oc-drawer-description">Set your daily activity goal.</p>
    </div>
    <div class="oc-drawer-body">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-drawer-goal">Calories per day</label>
        <input class="oc-slider" id="oc-drawer-goal" type="range" min="100" max="600" value="350" style="--oc-slider-progress: 50%" oninput="this.style.setProperty('--oc-slider-progress', (this.value - this.min) / (this.max - this.min) * 100 + '%')">
      </div>
    </div>
    <div class="oc-drawer-footer">
      <button class="oc-btn" type="button" command="close" commandfor="oc-drawer-demo">Submit</button>
      <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-drawer-demo">Cancel</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import { Drawer, DrawerClose, FormField, Slider } from "@birdycom/omniaui-react";

export function Example() {
  const [goal, setGoal] = useState(350);
  return (
    <Drawer
      id="oc-drawer-demo"
      trigger="Open drawer"
      title="Move goal"
      description="Set your daily activity goal."
      footer={
        <>
          <DrawerClose onClick={() => console.log("goal", goal)}>Submit</DrawerClose>
          <DrawerClose variant="outline">Cancel</DrawerClose>
        </>
      }
    >
      <FormField label="Calories per day">
        <Slider min={100} max={600} value={goal} onValueChange={setGoal} />
      </FormField>
    </Drawer>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcButton, OcDrawer, OcFormField, OcSlider } from "@birdycom/omniaui-vue";

const goal = ref(350);
</script>

<template>
  <OcDrawer id="oc-drawer-demo" label="Open drawer" title="Move goal" description="Set your daily activity goal.">
    <OcFormField label="Calories per day" v-slot="f">
      <OcSlider :id="f.id" v-model="goal" :min="100" :max="600" />
    </OcFormField>
    <template #footer="{ close }">
      <OcButton @click="close">Submit</OcButton>
      <OcButton variant="outline" @click="close">Cancel</OcButton>
    </template>
  </OcDrawer>
</template>
```

Blade:

```blade
{{-- No JavaScript: the trigger opens the dialog with command="show-modal", the footer buttons close it with command="close" --}}
<x-oc::drawer id="oc-drawer-demo" label="Open drawer" title="Move goal" description="Set your daily activity goal.">
    <x-oc::slider id="oc-drawer-goal" name="goal" label="Calories per day" :min="100" :max="600" :value="350" />
    <x-slot:footer>
        <x-oc::button command="close" commandfor="oc-drawer-demo">Submit</x-oc::button>
        <x-oc::button variant="outline" command="close" commandfor="oc-drawer-demo">Cancel</x-oc::button>
    </x-slot:footer>
</x-oc::drawer>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MoveGoal extends Component
{
    public int $goal = 350;

    public function save(): void
    {
        $this->validate(['goal' => 'required|integer|min:100|max:600']);
        // auth()->user()->update(['move_goal' => $this->goal]);
    }

    public function render()
    {
        return view('livewire.move-goal');
    }
}

{{-- resources/views/livewire/move-goal.blade.php --}}
<div>
    {{-- wire:ignore.self lands on the dialog, so a re-render does not close it --}}
    <x-oc::drawer id="oc-drawer-demo" label="Open drawer" title="Move goal" description="Set your daily activity goal." wire:ignore.self>
        {{-- attributes such as wire:model go to the range input --}}
        <x-oc::slider id="oc-drawer-goal" label="Calories per day" :min="100" :max="600" :value="$goal" wire:model="goal" />
        <x-slot:footer>
            <x-oc::button command="close" commandfor="oc-drawer-demo" wire:click="save">Submit</x-oc::button>
            <x-oc::button variant="outline" command="close" commandfor="oc-drawer-demo">Cancel</x-oc::button>
        </x-slot:footer>
    </x-oc::drawer>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" command="show-modal" commandfor="oc-drawer-demo">Open drawer</button>

    <dialog class="oc-drawer" id="oc-drawer-demo" closedby="any" aria-labelledby="oc-drawer-demo-title">
      <div class="oc-drawer-content">
        <div class="oc-drawer-handle" aria-hidden="true"></div>
        <div class="oc-drawer-header">
          <h2 class="oc-drawer-title" id="oc-drawer-demo-title">Move goal</h2>
          <p class="oc-drawer-description">Set your daily activity goal.</p>
        </div>
        <div class="oc-drawer-body">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-drawer-goal">Calories per day</label>
            <input class="oc-slider" id="oc-drawer-goal" type="range" min="100" max="600" value="350" style="--oc-slider-progress: 50%" oninput="this.style.setProperty('--oc-slider-progress', (this.value - this.min) / (this.max - this.min) * 100 + '%')">
          </div>
        </div>
        <div class="oc-drawer-footer">
          <button class="oc-btn" type="button" command="close" commandfor="oc-drawer-demo">Submit</button>
          <button class="oc-btn oc-btn--outline" type="button" command="close" commandfor="oc-drawer-demo">Cancel</button>
        </div>
      </div>
    </dialog>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `dialog.oc-drawer` | Dialog; --center for wide screens |
| `.oc-drawer-content` | Panel, rounded top |
| `.oc-drawer-handle` | Grabber |
| `.oc-drawer-header/-title/-description/-body/-footer` | Sections |
| Overlays inside | 0.18.0: a combobox list (`portal`), dropdown, popover and tooltip inside an open drawer stay clickable: the combobox list is a manual popover in the top layer instead of a list in the inert `document.body`. See [combobox in a dialog](./combobox.md#in-dialog). |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `@starting-style` | Entrance animation |
| `backdrop-filter` | Blurred page behind |

### Anatomy

- **Dialog**`dialog.oc-drawer`fills the viewport in the top layer and aligns the panel to the bottom; the backdrop blurs the page.
- **Handle**a purely visual bar that signals the panel is a sheet. Swipe-to-dismiss is not included (it needs pointer-event script); tap outside,Escand buttons close it.
- **Entrance**`@starting-style`slides the panel up on open.

### Accessibility and keyboard

### Accessibility

- `showModal()`via`command="show-modal"`traps focus, makes the page inert and restores focus on close.
- Label the dialog with`aria-labelledby`; keep the handle`aria-hidden`.
- Provide a visible close/cancel button;`closedby="any"`adds tap-outside as a convenience.

### Keyboard

- Esccloses;Tabcycles inside the dialog.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Drawer } from "@birdycom/omniaui-react";
<Drawer />
<!-- Vue -->
import { OcDrawer } from "@birdycom/omniaui-vue";
<OcDrawer />
<!-- Laravel Blade -->
<x-oc::drawer />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/drawer.json` (also in the npm package).

### React

#### `<Drawer>`

Bottom sheet on a native `<dialog class="oc-drawer">`. The `open` prop is synced to showModal() / close(); the optional trigger also carries the invoker command (`command="show-modal"`), so it opens before hydration too.

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading (`oc-drawer-title`). |
| `description` | `ReactNode` | Muted text under the title (`oc-drawer-description`). |
| `footer` | `ReactNode` | Stacked actions (`oc-drawer-footer`). Use `<DrawerClose>` for buttons that close the drawer. |
| `center` | `boolean` | Centered panel from 40rem up (`oc-drawer--center`). |
| `closeOnBackdrop` | `boolean` | Close when the backdrop is clicked (native `closedby="any"`). Default true. |
| `trigger` | `ReactNode` | Content of a trigger button rendered before the dialog (`command="show-modal"`). |
| `triggerProps` | `ButtonProps` | Props for the trigger button (default variant `outline`). |

Also accepts the attributes of `Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose">, DialogState`.

### Vue

#### `<OcDrawer>`

Bottom sheet on a native <dialog class="oc-drawer"> (same markup as packages/ui/snippets/drawer.html). v-model:open controls it; Esc / backdrop / close() update the model. `label` renders an outline trigger button (command="show-modal", so it also opens before hydration); slot `trigger` (scoped: { id, open }) replaces it. Slots: header (replaces title + description), default (body), footer (scoped: { close }). Classes: .oc-drawer(--center), -content, -handle, -header, -title, -description, -body, -footer 0.19.0: open-change (open, details) reports why the dialog opened or closed.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `label` | `string` | — | Text of the trigger button (none without it). |
| `center` | `boolean` | — | Centered panel from 40rem up. |
| `closedby` | `'any' \| 'closerequest' \| 'none'` | `'any'` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Event | Arguments |
| --- | --- |
| `open-change` | open: boolean, details: OpenChangeDetails |

| Slot |
| --- |
| `trigger` |
| `header` |
| `default` |
| `footer` |

### Blade

#### `<x-oc::drawer>`

| Prop | Default |
| --- | --- |
| `id` | `null` |
| `title` | `null` |
| `description` | `null` |
| `label` | `null` |
| `center` | `false` |
| `closedby` | `'any'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 24.0 | ✓ 78 |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |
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
| `packages/ui/snippets/drawer.html` | Copy-paste markup |
| `packages/react/src/components/Drawer.tsx` / `packages/vue/src/components/OcDrawer.vue` | Wrappers |
| `resources/views/components/drawer.blade.php` | Laravel: `<x-oc::drawer>` |
