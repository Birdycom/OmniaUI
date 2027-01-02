# Menubar

Source: https://omniaui.eu/ui/components/menubar (version 0.19.11)

A horizontal bar of menus (File, Edit, View). Each trigger is a button with `popovertarget`; each menu is the regular [dropdown menu](./dropdown.md), so sub-menus, check items and shortcuts work unchanged. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/menubar.html`.

### As a React, Vue and Blade component

Click File or View to open a menu. Hover Share for its sub-menu; Escape or a click outside closes it.

#### Menubar

HTML:

```html
<div class="oc-menubar" role="menubar" aria-label="Application">
  <button class="oc-menubar-trigger" type="button" role="menuitem" popovertarget="oc-mb-file" aria-haspopup="menu">File</button>
  <button class="oc-menubar-trigger" type="button" role="menuitem" popovertarget="oc-mb-view" aria-haspopup="menu">View</button>
</div>
<div class="oc-dropdown-menu" id="oc-mb-file" popover="" role="menu">
  <button class="oc-dropdown-item" type="button" role="menuitem">New tab <span class="oc-dropdown-shortcut">Ctrl T</span></button>
  <button class="oc-dropdown-item" type="button" role="menuitem">New window <span class="oc-dropdown-shortcut">Ctrl N</span></button>
  <div class="oc-dropdown-separator" role="separator"></div>
  <div class="oc-dropdown-sub">
    <button class="oc-dropdown-item" type="button" role="menuitem" aria-haspopup="menu">Share</button>
    <div class="oc-dropdown-submenu" role="menu">
      <button class="oc-dropdown-item" type="button" role="menuitem">E-mail link</button>
      <button class="oc-dropdown-item" type="button" role="menuitem">Messages</button>
    </div>
  </div>
  <div class="oc-dropdown-separator" role="separator"></div>
  <button class="oc-dropdown-item" type="button" role="menuitem">Print <span class="oc-dropdown-shortcut">Ctrl P</span></button>
</div>
<div class="oc-dropdown-menu" id="oc-mb-view" popover="" role="menu">
  <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">Always show bookmarks</button>
  <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="false">Always show full URLs</button>
  <div class="oc-dropdown-separator" role="separator"></div>
  <button class="oc-dropdown-item" type="button" role="menuitem">Reload <span class="oc-dropdown-shortcut">Ctrl R</span></button>
</div>
```

React:

```tsx
import { useState } from "react";
import { Menubar } from "@birdycom/omniaui-react";

export function Example() {
  const [bookmarks, setBookmarks] = useState(true);
  const [fullUrls, setFullUrls] = useState(false);
  // each menu is a popover; an item closes it after a click, a check item (checked: true|false) stays open
  return (
    <Menubar
      label="Application"
      menus={[
        {
          label: "File",
          id: "oc-mb-file",
          items: [
            { label: "New tab", shortcut: "Ctrl T" },
            { label: "New window", shortcut: "Ctrl N" },
            { separator: true },
            { label: "Share", items: [{ label: "E-mail link" }, { label: "Messages" }] },
            { separator: true },
            { label: "Print", shortcut: "Ctrl P", onSelect: () => print() },
          ],
        },
        {
          label: "View",
          id: "oc-mb-view",
          items: [
            { label: "Always show bookmarks", checked: bookmarks, onSelect: () => setBookmarks(!bookmarks) },
            { label: "Always show full URLs", checked: fullUrls, onSelect: () => setFullUrls(!fullUrls) },
            { separator: true },
            { label: "Reload", shortcut: "Ctrl R", onSelect: () => location.reload() },
          ],
        },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { OcMenubar } from "@birdycom/omniaui-vue";

const bookmarks = ref(true);
const fullUrls = ref(false);
// each menu is a popover; an item closes it after a click, a check item (checked: true|false) stays open
const menus = computed(() => [
  {
    label: "File",
    id: "oc-mb-file",
    items: [
      { label: "New tab", shortcut: "Ctrl T" },
      { label: "New window", shortcut: "Ctrl N" },
      { separator: true as const },
      { label: "Share", items: [{ label: "E-mail link" }, { label: "Messages" }] },
      { separator: true as const },
      { label: "Print", shortcut: "Ctrl P", onSelect: () => print() },
    ],
  },
  {
    label: "View",
    id: "oc-mb-view",
    items: [
      { label: "Always show bookmarks", checked: bookmarks.value, onSelect: () => (bookmarks.value = !bookmarks.value) },
      { label: "Always show full URLs", checked: fullUrls.value, onSelect: () => (fullUrls.value = !fullUrls.value) },
      { separator: true as const },
      { label: "Reload", shortcut: "Ctrl R", onSelect: () => location.reload() },
    ],
  },
]);
</script>

<template>
  <OcMenubar label="Application" :menus="menus" />
</template>
```

Blade:

```blade
{{-- No JavaScript: every trigger opens its menu with popovertarget --}}
<x-oc::menubar label="Application" :menus="[
    ['label' => 'File', 'id' => 'oc-mb-file', 'items' => [
        ['label' => 'New tab', 'shortcut' => 'Ctrl T'],
        ['label' => 'New window', 'shortcut' => 'Ctrl N'],
        ['separator' => true],
        ['label' => 'Share', 'items' => [['label' => 'E-mail link'], ['label' => 'Messages']]],
        ['separator' => true],
        ['label' => 'Print', 'shortcut' => 'Ctrl P'],
    ]],
    ['label' => 'View', 'id' => 'oc-mb-view', 'items' => [
        ['label' => 'Always show bookmarks', 'checked' => true],
        ['label' => 'Always show full URLs', 'checked' => false],
        ['separator' => true],
        ['label' => 'Reload', 'shortcut' => 'Ctrl R'],
    ]],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AppMenubar extends Component
{
    public bool $bookmarks = true;

    public bool $fullUrls = false;

    public function toggle(string $setting): void
    {
        if (in_array($setting, ['bookmarks', 'fullUrls'], true)) {
            $this->{$setting} = ! $this->{$setting};
        }
    }

    public function newTab(): void
    {
        // $this->redirect(route('tabs.create'));
    }

    public function render()
    {
        return view('livewire.app-menubar');
    }
}

{{-- resources/views/livewire/app-menubar.blade.php --}}
{{-- 'attributes' puts wire:click (or x-on:click) on an item; a menu with 'slot' takes its items from that named slot --}}
<div>
    <x-oc::menubar label="Application" :menus="[
        ['label' => 'File', 'id' => 'oc-mb-file', 'items' => [
            ['label' => 'New tab', 'shortcut' => 'Ctrl T', 'attributes' => ['wire:click' => 'newTab']],
            ['label' => 'New window', 'shortcut' => 'Ctrl N'],
            ['separator' => true],
            ['label' => 'Share', 'items' => [['label' => 'E-mail link'], ['label' => 'Messages']]],
            ['separator' => true],
            ['label' => 'Print', 'shortcut' => 'Ctrl P', 'attributes' => ['x-on:click' => 'print()']],
        ]],
        ['label' => 'View', 'id' => 'oc-mb-view', 'slot' => 'view'],
    ]">
        <x-slot:view>
            <x-oc::dropdown.item :checked="$bookmarks" wire:click="toggle('bookmarks')">Always show bookmarks</x-oc::dropdown.item>
            <x-oc::dropdown.item :checked="$fullUrls" wire:click="toggle('fullUrls')">Always show full URLs</x-oc::dropdown.item>
            <x-oc::dropdown.separator />
            <x-oc::dropdown.item role="menuitem" hint="Ctrl R" x-on:click="location.reload()">Reload</x-oc::dropdown.item>
        </x-slot:view>
    </x-oc::menubar>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-menubar" role="menubar" aria-label="Application">
      <button class="oc-menubar-trigger" type="button" role="menuitem" popovertarget="oc-mb-file" aria-haspopup="menu">File</button>
      <button class="oc-menubar-trigger" type="button" role="menuitem" popovertarget="oc-mb-view" aria-haspopup="menu">View</button>
    </div>
    <div class="oc-dropdown-menu" id="oc-mb-file" popover="" role="menu">
      <button class="oc-dropdown-item" type="button" role="menuitem">New tab <span class="oc-dropdown-shortcut">Ctrl T</span></button>
      <button class="oc-dropdown-item" type="button" role="menuitem">New window <span class="oc-dropdown-shortcut">Ctrl N</span></button>
      <div class="oc-dropdown-separator" role="separator"></div>
      <div class="oc-dropdown-sub">
        <button class="oc-dropdown-item" type="button" role="menuitem" aria-haspopup="menu">Share</button>
        <div class="oc-dropdown-submenu" role="menu">
          <button class="oc-dropdown-item" type="button" role="menuitem">E-mail link</button>
          <button class="oc-dropdown-item" type="button" role="menuitem">Messages</button>
        </div>
      </div>
      <div class="oc-dropdown-separator" role="separator"></div>
      <button class="oc-dropdown-item" type="button" role="menuitem">Print <span class="oc-dropdown-shortcut">Ctrl P</span></button>
    </div>
    <div class="oc-dropdown-menu" id="oc-mb-view" popover="" role="menu">
      <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">Always show bookmarks</button>
      <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="false">Always show full URLs</button>
      <div class="oc-dropdown-separator" role="separator"></div>
      <button class="oc-dropdown-item" type="button" role="menuitem">Reload <span class="oc-dropdown-shortcut">Ctrl R</span></button>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-menubar` | Bar |
| `.oc-menubar-trigger` | Menu button |
| `(dropdown parts)` | Items, labels, separators, shortcuts, sub-menus: see Dropdown |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `position-area` | Menus open below their trigger |
| `anchor-name` | Implicit anchor from popovertarget |

### Anatomy

- **Bar**`.oc-menubar`: bordered flex row; triggers highlight while their popover is open (`:has(+ :popover-open)`).
- **Trigger**a button whose`popovertarget`points to the menu. The menu is anchored to it by the invoker relationship.
- **Menus**are the dropdown-menu panels; the browser provides light dismiss andEsc.

### Accessibility and keyboard

### Accessibility

- Roles:`menubar`>`menuitem`triggers with`aria-haspopup="menu"`; the menus use`role="menu"`.
- Native popover gives focus return and light dismiss. The full ARIA menubar pattern (arrow keys between menus and items, hover-to-switch) is wrapper responsibility: a ~30 line script or the Vue/React/Blade wrappers.

### Keyboard

- TabandEnter/Spaceopen a menu;Esccloses it and returns focus.
- With the optional script:←/→switch menus,↓/↑move through items, letters jump to an item.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Menubar } from "@birdycom/omniaui-react";
<Menubar />
<!-- Vue -->
import { OcMenubar } from "@birdycom/omniaui-vue";
<OcMenubar />
<!-- Laravel Blade -->
<x-oc::menubar />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/menubar.json` (also in the npm package).

### React

#### `<Menubar>`

Horizontal menu bar (`.oc-menubar`, role="menubar") with one popover dropdown menu per trigger. ArrowLeft / Right move along the bar.

| Prop | Type | Description |
| --- | --- | --- |
| `menus` _required_ | `MenubarMenu[]` |  |
| `label` | `string` | Accessible name of the bar (aria-label). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcMenuEntries>`

The items of an .oc-dropdown-menu[role=menu] from data, shared by OcMenubar and OcContextMenu. An entry: { label, shortcut?, checked? (menuitemcheckbox, keeps the menu open), destructive?, disabled?, onSelect?, items? (sub-menu) } | { separator: true } | { heading }. Classes: .oc-dropdown-item(--destructive), -shortcut, -separator, -label, -sub, -submenu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` _required_ | `MenuEntry[]` | — |  |

#### `<OcMenubar>`

Horizontal menu bar built from popover dropdown menus (same markup as packages/ui/snippets/menubar.html). menus: [{ label, items (see OcMenuEntries), id? }]. Slot `menu-{index}` (scoped: { menu }) replaces the items of that menu. `label` = aria-label of the bar. Attributes land on the bar. Classes: .oc-menubar, .oc-menubar-trigger, .oc-dropdown-menu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `menus` _required_ | `MenubarMenu[]` | — |  |
| `label` | `string` | — |  |

| Slot |
| --- |
| `` `menu-${i}` `` |

### Blade

#### `<x-oc::menubar>`

| Prop | Default |
| --- | --- |
| `menus` | `[]` |
| `label` | `null` |
| `id` | `null` |

#### `<x-oc::menubar.entries>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`anchor-name`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-name) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 27.0 | ✓ 83 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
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
| `packages/ui/snippets/menubar.html` | Copy-paste markup |
| `packages/react/src/components/Menubar.tsx` / `packages/vue/src/components/OcMenubar.vue` | Wrappers |
| `resources/views/components/menubar.blade.php` | Laravel: `<x-oc::menubar>` |
