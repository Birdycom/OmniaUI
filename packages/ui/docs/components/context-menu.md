# Context menu

Source: https://omniaui.eu/ui/components/context-menu (version 0.19.10)

A dropdown menu opened at the pointer on right-click (or long-press / the menu key). The look is the dropdown menu; opening it at the cursor needs a few lines of script, shown below and optional to reuse. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/context-menu.html`.

### As a React, Vue and Blade component

Right-click the dashed area (or Tab to it and press the menu key or Shift+F10): the menu opens at the pointer. Escape or a click outside closes it. Opening it at the pointer needs the few lines of script in the HTML tab.

#### Context menu

HTML:

```html
<div class="oc-context-area" id="oc-ctx-area" tabindex="0">Right-click (or press the menu key) here</div>
<div class="oc-dropdown-menu oc-context-menu" id="oc-ctx-menu" popover="" role="menu" aria-label="Actions">
  <button class="oc-dropdown-item" type="button" role="menuitem">Back <span class="oc-dropdown-shortcut">Alt ←</span></button>
  <button class="oc-dropdown-item" type="button" role="menuitem">Reload <span class="oc-dropdown-shortcut">Ctrl R</span></button>
  <div class="oc-dropdown-separator" role="separator"></div>
  <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">Show bookmarks</button>
  <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem">Delete</button>
</div>
<script>
(function () {
  var area = document.getElementById('oc-ctx-area'), menu = document.getElementById('oc-ctx-menu');
  area.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    var x = e.clientX, y = e.clientY;
    function show() {
      try { menu.showPopover(); } catch (err) { /* already open */ }
      // Measured once open: inside the screen, left of / above the pointer when it does not fit (any menu size).
      var w = menu.offsetWidth, h = menu.offsetHeight;
      menu.style.setProperty('--oc-context-x', (x + w > innerWidth - 8 ? Math.max(8, x - w) : x) + 'px');
      menu.style.setProperty('--oc-context-y', (y + h > innerHeight - 8 ? Math.max(8, y - h) : y) + 'px');
    }
    // Firefox fires contextmenu while the right button is still down: open after the release,
    // or that release would close the menu again right away.
    if (e.buttons) window.addEventListener('pointerup', function () { setTimeout(show); }, { once: true });
    else show();
  });
})();
</script>
```

React:

```tsx
import { useState } from "react";
import { ContextMenu } from "@birdycom/omniaui-react";

export function Example() {
  const [bookmarks, setBookmarks] = useState(true);
  // right-click (or the menu key) opens the popover menu at the pointer; an item closes it, a check item stays open
  return (
    <ContextMenu
      menuLabel="Actions"
      items={[
        { label: "Back", shortcut: "Alt ←", onSelect: () => history.back() },
        { label: "Reload", shortcut: "Ctrl R", onSelect: () => location.reload() },
        { separator: true },
        { label: "Show bookmarks", checked: bookmarks, onSelect: () => setBookmarks(!bookmarks) },
        { label: "Delete", destructive: true },
      ]}
    >
      Right-click (or press the menu key) here
    </ContextMenu>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { OcContextMenu } from "@birdycom/omniaui-vue";

const bookmarks = ref(true);
// right-click (or the menu key) opens the popover menu at the pointer; an item closes it, a check item stays open
const items = computed(() => [
  { label: "Back", shortcut: "Alt ←", onSelect: () => history.back() },
  { label: "Reload", shortcut: "Ctrl R", onSelect: () => location.reload() },
  { separator: true as const },
  { label: "Show bookmarks", checked: bookmarks.value, onSelect: () => (bookmarks.value = !bookmarks.value) },
  { label: "Delete", destructive: true },
]);
</script>

<template>
  <OcContextMenu menu-label="Actions" :items="items">Right-click (or press the menu key) here</OcContextMenu>
</template>
```

Blade:

```blade
{{-- The component brings a small script (once per page) that places the menu at the pointer and opens it --}}
<x-oc::context-menu id="oc-ctx-menu" menu-label="Actions" :items="[
    ['label' => 'Back', 'shortcut' => 'Alt ←'],
    ['label' => 'Reload', 'shortcut' => 'Ctrl R'],
    ['separator' => true],
    ['label' => 'Show bookmarks', 'checked' => true],
    ['label' => 'Delete', 'destructive' => true],
]">Right-click (or press the menu key) here</x-oc::context-menu>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrowserArea extends Component
{
    public bool $bookmarks = true;

    public function toggleBookmarks(): void
    {
        $this->bookmarks = ! $this->bookmarks;
    }

    public function delete(): void
    {
        // Item::findOrFail($this->itemId)->delete();
    }

    public function render()
    {
        return view('livewire.browser-area');
    }
}

{{-- resources/views/livewire/browser-area.blade.php --}}
{{-- x-oc::context-menu places and opens the menu; the items in the menu slot call the component --}}
<div>
    <x-oc::context-menu id="oc-ctx-menu" menu-label="Actions">
        Right-click (or press the menu key) here
        <x-slot:menu>
            <button class="oc-dropdown-item" type="button" role="menuitem" x-on:click="history.back()">Back <span class="oc-dropdown-shortcut">Alt ←</span></button>
            <button class="oc-dropdown-item" type="button" role="menuitem" x-on:click="location.reload()">Reload <span class="oc-dropdown-shortcut">Ctrl R</span></button>
            <div class="oc-dropdown-separator" role="separator"></div>
            <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="{{ $bookmarks ? 'true' : 'false' }}" wire:click="toggleBookmarks">Show bookmarks</button>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem" wire:click="delete" wire:confirm="Delete this item?">Delete</button>
        </x-slot:menu>
    </x-oc::context-menu>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-context-area" id="oc-ctx-area" tabindex="0">Right-click (or press the menu key) here</div>
    <div class="oc-dropdown-menu oc-context-menu" id="oc-ctx-menu" popover="" role="menu" aria-label="Actions">
      <button class="oc-dropdown-item" type="button" role="menuitem">Back <span class="oc-dropdown-shortcut">Alt ←</span></button>
      <button class="oc-dropdown-item" type="button" role="menuitem">Reload <span class="oc-dropdown-shortcut">Ctrl R</span></button>
      <div class="oc-dropdown-separator" role="separator"></div>
      <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">Show bookmarks</button>
      <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem">Delete</button>
    </div>
    <script>
    (function () {
      var area = document.getElementById('oc-ctx-area'), menu = document.getElementById('oc-ctx-menu');
      area.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        var x = e.clientX, y = e.clientY;
        function show() {
          try { menu.showPopover(); } catch (err) { /* already open */ }
          // Measured once open: inside the screen, left of / above the pointer when it does not fit (any menu size).
          var w = menu.offsetWidth, h = menu.offsetHeight;
          menu.style.setProperty('--oc-context-x', (x + w > innerWidth - 8 ? Math.max(8, x - w) : x) + 'px');
          menu.style.setProperty('--oc-context-y', (y + h > innerHeight - 8 ? Math.max(8, y - h) : y) + 'px');
        }
        // Firefox fires contextmenu while the right button is still down: open after the release,
        // or that release would close the menu again right away.
        if (e.buttons) window.addEventListener('pointerup', function () { setTimeout(show); }, { once: true });
        else show();
      });
    })();
    </script>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-context-menu` | Modifier on the dropdown menu: fixed at the pointer |
| `--oc-context-x / --oc-context-y` | Pointer position (set by the script) |
| `.oc-context-area` | Demo target styling |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `position` | fixed with explicit inset from the custom properties |
| `inset` | Pointer coordinates |

### Anatomy

- **Area**any element you attach`contextmenu`to. Make it focusable and also open onShift+F10/the menu key (the browser fires`contextmenu`for those).
- **Menu**a dropdown-menu popover. Its position comes from`--oc-context-x`/`--oc-context-y`instead of anchor positioning.
- **Script**a few lines: it is the only JavaScript, because the browser has no declarative way to open a popover at pointer coordinates. It opens the menu first and then sets the two variables from its size, so the menu stays inside the screen (left of or above the pointer near the right or bottom edge).

### Accessibility and keyboard

### Accessibility

- Right-click menus must never be the only way to reach an action; offer the same actions in a visible menu or toolbar.
- Popover gives light dismiss,Escand top-layer stacking. Items use`role="menuitem"`; check items`menuitemcheckbox`with`aria-checked`.

### Keyboard

- Right-click, long-press,Shift+F10or the context-menu key opens it;Esccloses. Arrow-key navigation inside the menu is wrapper responsibility.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ContextMenu } from "@birdycom/omniaui-react";
<ContextMenu />
<!-- Vue -->
import { OcContextMenu } from "@birdycom/omniaui-vue";
<OcContextMenu />
<!-- Laravel Blade -->
<x-oc::context-menu />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/context-menu.json` (also in the npm package).

### React

#### `<ContextMenu>`

Dropdown menu at the pointer (`.oc-dropdown-menu.oc-context-menu`) for a right-click area (`.oc-context-area`; children).

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `MenuEntry[]` |  |
| `content` | `ReactNode` | Own menu content instead of `items`. |
| `menuLabel` | `string` | Accessible name of the menu (default "Actions"). |
| `menuId` | `string` | Id of the menu (default a generated one). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "content">`.

### Vue

#### `<OcContextMenu>`

Dropdown menu at the pointer for a right-click area (same markup as packages/ui/snippets/context-menu.html). Default slot = area content; items (see OcMenuEntries) or slot `menu` = the menu. menuLabel = aria-label of the menu (default "Actions"). Attributes land on the area. Classes: .oc-context-area, .oc-dropdown-menu.oc-context-menu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MenuEntry[]` | — |  |
| `menuLabel` | `string` | `'Actions'` |  |
| `menuId` | `string` | — |  |

| Slot |
| --- |
| `default` |
| `menu` |

### Blade

#### `<x-oc::context-menu>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `menuLabel` | `'Actions'` |
| `id` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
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
| `packages/ui/snippets/context-menu.html` | Copy-paste markup |
| `packages/react/src/components/ContextMenu.tsx` / `packages/vue/src/components/OcContextMenu.vue` | Wrappers |
| `resources/views/components/context-menu.blade.php` | Laravel: `<x-oc::context-menu>` |
