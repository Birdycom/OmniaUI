# Static menu

Source: https://omniaui.eu/ui/components/menu-static (version 0.19.11)

The [dropdown menu](./dropdown.md) without a popover: it fills its box, so it can be a tray menu in its own small window or a menu inside a panel. Items can have a check column, a muted hint on the right, group titles and a red item. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/menu-static.html`.

### Tray menu

The dropdown menu as a block that is always open, as in a tray app. Hover the items; the check marks and shortcuts line up.

#### Static menu - tray menu

HTML:

```html
<div class="oc-dropdown-menu oc-dropdown-menu--static max-inline-size-17" role="menu" aria-label="App 1">
  <div class="oc-dropdown-label">View</div>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Always on top<span class="oc-dropdown-hint">Ctrl+T</span></button>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Compact mode</button>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Start with Windows</button>
  <div class="oc-dropdown-separator"></div>
  <div class="oc-dropdown-label">Refresh</div>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Every minute</button>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Every 5 minutes<span class="oc-dropdown-hint">now</span></button>
  <div class="oc-dropdown-separator"></div>
  <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive">Quit<span class="oc-dropdown-hint">Ctrl+Q</span></button>
</div>
```

React:

```tsx
const [onTop, setOnTop] = useState(true);
const [compact, setCompact] = useState(false);
const [autostart, setAutostart] = useState(true);
const [refresh, setRefresh] = useState(5);

<MenuStatic aria-label="App 1" className="max-inline-size-17">
  <DropdownLabel>View</DropdownLabel>
  <DropdownItem checked={onTop} hint="Ctrl+T" onClick={() => setOnTop(!onTop)}>Always on top</DropdownItem>
  <DropdownItem checked={compact} onClick={() => setCompact(!compact)}>Compact mode</DropdownItem>
  <DropdownItem checked={autostart} onClick={() => setAutostart(!autostart)}>Start with Windows</DropdownItem>
  <DropdownSeparator />
  <DropdownLabel>Refresh</DropdownLabel>
  <DropdownItem checked={refresh === 1} onClick={() => setRefresh(1)}>Every minute</DropdownItem>
  <DropdownItem checked={refresh === 5} hint={refresh === 5 ? "now" : undefined} onClick={() => setRefresh(5)}>Every 5 minutes</DropdownItem>
  <DropdownSeparator />
  <DropdownItem className="oc-dropdown-item--destructive" hint="Ctrl+Q" onClick={quit}>Quit</DropdownItem>
</MenuStatic>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDropdownItem, OcDropdownLabel, OcDropdownSeparator, OcMenuStatic } from '@birdycom/omniaui-vue'

const onTop = ref(true)
const compact = ref(false)
const autostart = ref(true)
const refresh = ref(5)
const emit = defineEmits<{ quit: [] }>()
</script>

<template>
  <OcMenuStatic aria-label="App 1" class="max-inline-size-17">
    <OcDropdownLabel>View</OcDropdownLabel>
    <OcDropdownItem :checked="onTop" hint="Ctrl+T" @click="onTop = !onTop">Always on top</OcDropdownItem>
    <OcDropdownItem :checked="compact" @click="compact = !compact">Compact mode</OcDropdownItem>
    <OcDropdownItem :checked="autostart" @click="autostart = !autostart">Start with Windows</OcDropdownItem>
    <OcDropdownSeparator />
    <OcDropdownLabel>Refresh</OcDropdownLabel>
    <OcDropdownItem :checked="refresh === 1" @click="refresh = 1">Every minute</OcDropdownItem>
    <OcDropdownItem :checked="refresh === 5" :hint="refresh === 5 ? 'now' : undefined" @click="refresh = 5">Every 5 minutes</OcDropdownItem>
    <OcDropdownSeparator />
    <OcDropdownItem class="oc-dropdown-item--destructive" hint="Ctrl+Q" @click="emit('quit')">Quit</OcDropdownItem>
  </OcMenuStatic>
</template>
```

Blade:

```blade
<x-oc::menu-static aria-label="App 1" class="max-inline-size-17">
    <div class="oc-dropdown-label">View</div>
    <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Always on top<span class="oc-dropdown-hint">Ctrl+T</span></button>
    <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Compact mode</button>
    <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Start with Windows</button>
    <div class="oc-dropdown-separator"></div>
    <div class="oc-dropdown-label">Refresh</div>
    <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Every minute</button>
    <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Every 5 minutes<span class="oc-dropdown-hint">now</span></button>
    <div class="oc-dropdown-separator"></div>
    <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive">Quit<span class="oc-dropdown-hint">Ctrl+Q</span></button>
</x-oc::menu-static>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TrayMenu extends Component
{
    public bool $onTop = true;

    public bool $compact = false;

    public bool $autostart = true;

    public int $refresh = 5;

    public function toggle(string $setting): void
    {
        if (in_array($setting, ['onTop', 'compact', 'autostart'], true)) {
            $this->{$setting} = ! $this->{$setting};
        }
    }

    public function setRefresh(int $minutes): void
    {
        $this->refresh = $minutes;
    }

    public function quit(): void
    {
        $this->redirect('/');
    }

    public function render()
    {
        return view('livewire.tray-menu');
    }
}

{{-- resources/views/livewire/tray-menu.blade.php --}}
<div>
    <x-oc::menu-static aria-label="App 1" class="max-inline-size-17">
        <div class="oc-dropdown-label">View</div>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $onTop ? 'true' : 'false' }}" wire:click="toggle('onTop')"><span class="oc-dropdown-check" aria-hidden="true"></span>Always on top<span class="oc-dropdown-hint">Ctrl+T</span></button>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $compact ? 'true' : 'false' }}" wire:click="toggle('compact')"><span class="oc-dropdown-check" aria-hidden="true"></span>Compact mode</button>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $autostart ? 'true' : 'false' }}" wire:click="toggle('autostart')"><span class="oc-dropdown-check" aria-hidden="true"></span>Start with Windows</button>
        <div class="oc-dropdown-separator"></div>
        <div class="oc-dropdown-label">Refresh</div>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $refresh === 1 ? 'true' : 'false' }}" wire:click="setRefresh(1)"><span class="oc-dropdown-check" aria-hidden="true"></span>Every minute</button>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $refresh === 5 ? 'true' : 'false' }}" wire:click="setRefresh(5)"><span class="oc-dropdown-check" aria-hidden="true"></span>Every 5 minutes<span class="oc-dropdown-hint">now</span></button>
        <div class="oc-dropdown-separator"></div>
        <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive" wire:click="quit">Quit<span class="oc-dropdown-hint">Ctrl+Q</span></button>
    </x-oc::menu-static>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-dropdown-menu oc-dropdown-menu--static max-inline-size-17" role="menu" aria-label="App 1">
      <div class="oc-dropdown-label">View</div>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Always on top<span class="oc-dropdown-hint">Ctrl+T</span></button>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Compact mode</button>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Start with Windows</button>
      <div class="oc-dropdown-separator"></div>
      <div class="oc-dropdown-label">Refresh</div>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Every minute</button>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Every 5 minutes<span class="oc-dropdown-hint">now</span></button>
      <div class="oc-dropdown-separator"></div>
      <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive">Quit<span class="oc-dropdown-hint">Ctrl+Q</span></button>
    </div>
    """
}
```

### Flat, in a glass window

The same menu without its own frame, inside a glass window that already has one.

#### Static menu - flat, in a glass window

HTML:

```html
<div class="oc-glass p-0.2 inline-size-cap-17">
<div class="oc-dropdown-menu oc-dropdown-menu--static oc-dropdown-menu--flat" role="menu" aria-label="App 1">
  <div class="oc-dropdown-label">View</div>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Always on top<span class="oc-dropdown-hint">Ctrl+T</span></button>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Compact mode</button>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Start with Windows</button>
  <div class="oc-dropdown-separator"></div>
  <div class="oc-dropdown-label">Refresh</div>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Every minute</button>
  <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Every 5 minutes<span class="oc-dropdown-hint">now</span></button>
  <div class="oc-dropdown-separator"></div>
  <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive">Quit<span class="oc-dropdown-hint">Ctrl+Q</span></button>
</div>
</div>
```

React:

```tsx
const [onTop, setOnTop] = useState(true);
const [compact, setCompact] = useState(false);
const [autostart, setAutostart] = useState(true);
const [refresh, setRefresh] = useState(5);

<Glass className="p-0.2 inline-size-cap-17">
  <MenuStatic flat aria-label="App 1">
    <DropdownLabel>View</DropdownLabel>
    <DropdownItem checked={onTop} hint="Ctrl+T" onClick={() => setOnTop(!onTop)}>Always on top</DropdownItem>
    <DropdownItem checked={compact} onClick={() => setCompact(!compact)}>Compact mode</DropdownItem>
    <DropdownItem checked={autostart} onClick={() => setAutostart(!autostart)}>Start with Windows</DropdownItem>
    <DropdownSeparator />
    <DropdownLabel>Refresh</DropdownLabel>
    <DropdownItem checked={refresh === 1} onClick={() => setRefresh(1)}>Every minute</DropdownItem>
    <DropdownItem checked={refresh === 5} hint={refresh === 5 ? "now" : undefined} onClick={() => setRefresh(5)}>Every 5 minutes</DropdownItem>
    <DropdownSeparator />
    <DropdownItem className="oc-dropdown-item--destructive" hint="Ctrl+Q" onClick={quit}>Quit</DropdownItem>
  </MenuStatic>
</Glass>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDropdownItem, OcDropdownLabel, OcDropdownSeparator, OcGlass, OcMenuStatic } from '@birdycom/omniaui-vue'

const onTop = ref(true)
const compact = ref(false)
const autostart = ref(true)
const refresh = ref(5)
const emit = defineEmits<{ quit: [] }>()
</script>

<template>
  <OcGlass class="p-0.2 inline-size-cap-17">
    <OcMenuStatic flat aria-label="App 1">
      <OcDropdownLabel>View</OcDropdownLabel>
      <OcDropdownItem :checked="onTop" hint="Ctrl+T" @click="onTop = !onTop">Always on top</OcDropdownItem>
      <OcDropdownItem :checked="compact" @click="compact = !compact">Compact mode</OcDropdownItem>
      <OcDropdownItem :checked="autostart" @click="autostart = !autostart">Start with Windows</OcDropdownItem>
      <OcDropdownSeparator />
      <OcDropdownLabel>Refresh</OcDropdownLabel>
      <OcDropdownItem :checked="refresh === 1" @click="refresh = 1">Every minute</OcDropdownItem>
      <OcDropdownItem :checked="refresh === 5" :hint="refresh === 5 ? 'now' : undefined" @click="refresh = 5">Every 5 minutes</OcDropdownItem>
      <OcDropdownSeparator />
      <OcDropdownItem class="oc-dropdown-item--destructive" hint="Ctrl+Q" @click="emit('quit')">Quit</OcDropdownItem>
    </OcMenuStatic>
  </OcGlass>
</template>
```

Blade:

```blade
<x-oc::glass class="p-0.2 inline-size-cap-17">
    <x-oc::menu-static flat aria-label="App 1">
        <div class="oc-dropdown-label">View</div>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Always on top<span class="oc-dropdown-hint">Ctrl+T</span></button>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Compact mode</button>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Start with Windows</button>
        <div class="oc-dropdown-separator"></div>
        <div class="oc-dropdown-label">Refresh</div>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Every minute</button>
        <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Every 5 minutes<span class="oc-dropdown-hint">now</span></button>
        <div class="oc-dropdown-separator"></div>
        <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive">Quit<span class="oc-dropdown-hint">Ctrl+Q</span></button>
    </x-oc::menu-static>
</x-oc::glass>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TrayMenuGlass extends Component
{
    public bool $onTop = true;

    public bool $compact = false;

    public bool $autostart = true;

    public int $refresh = 5;

    public function toggle(string $setting): void
    {
        if (in_array($setting, ['onTop', 'compact', 'autostart'], true)) {
            $this->{$setting} = ! $this->{$setting};
        }
    }

    public function setRefresh(int $minutes): void
    {
        $this->refresh = $minutes;
    }

    public function quit(): void
    {
        $this->redirect('/');
    }

    public function render()
    {
        return view('livewire.tray-menu-glass');
    }
}

{{-- resources/views/livewire/tray-menu-glass.blade.php --}}
<div>
    <x-oc::glass class="p-0.2 inline-size-cap-17">
        <x-oc::menu-static flat aria-label="App 1">
            <div class="oc-dropdown-label">View</div>
            <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $onTop ? 'true' : 'false' }}" wire:click="toggle('onTop')"><span class="oc-dropdown-check" aria-hidden="true"></span>Always on top<span class="oc-dropdown-hint">Ctrl+T</span></button>
            <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $compact ? 'true' : 'false' }}" wire:click="toggle('compact')"><span class="oc-dropdown-check" aria-hidden="true"></span>Compact mode</button>
            <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $autostart ? 'true' : 'false' }}" wire:click="toggle('autostart')"><span class="oc-dropdown-check" aria-hidden="true"></span>Start with Windows</button>
            <div class="oc-dropdown-separator"></div>
            <div class="oc-dropdown-label">Refresh</div>
            <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $refresh === 1 ? 'true' : 'false' }}" wire:click="setRefresh(1)"><span class="oc-dropdown-check" aria-hidden="true"></span>Every minute</button>
            <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="{{ $refresh === 5 ? 'true' : 'false' }}" wire:click="setRefresh(5)"><span class="oc-dropdown-check" aria-hidden="true"></span>Every 5 minutes<span class="oc-dropdown-hint">now</span></button>
            <div class="oc-dropdown-separator"></div>
            <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive" wire:click="quit">Quit<span class="oc-dropdown-hint">Ctrl+Q</span></button>
        </x-oc::menu-static>
    </x-oc::glass>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-glass p-0.2 inline-size-cap-17">
    <div class="oc-dropdown-menu oc-dropdown-menu--static oc-dropdown-menu--flat" role="menu" aria-label="App 1">
      <div class="oc-dropdown-label">View</div>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Always on top<span class="oc-dropdown-hint">Ctrl+T</span></button>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Compact mode</button>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Start with Windows</button>
      <div class="oc-dropdown-separator"></div>
      <div class="oc-dropdown-label">Refresh</div>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="false"><span class="oc-dropdown-check" aria-hidden="true"></span>Every minute</button>
      <button type="button" class="oc-dropdown-item" role="menuitemcheckbox" aria-checked="true"><span class="oc-dropdown-check" aria-hidden="true"></span>Every 5 minutes<span class="oc-dropdown-hint">now</span></button>
      <div class="oc-dropdown-separator"></div>
      <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive">Quit<span class="oc-dropdown-hint">Ctrl+Q</span></button>
    </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-dropdown-menu--static` | No popover or position: the menu is shown and fills its container. |
| `.oc-dropdown-menu--flat` | No border, radius, shadow or background: the window around it is the frame. |
| `.oc-dropdown-check` | A 20px check column at the start of an item; shows ✓ when the item has `aria-checked="true"`. |
| `.oc-dropdown-hint` | Muted text on the right (a shortcut, a time). |
| `.oc-dropdown-label` | Group title; small capitals in a static menu. |
| `.oc-dropdown-item--destructive` | Red item (Quit, Delete). |

Give check items `role="menuitemcheckbox"` and toggle `aria-checked` in your code. React `<MenuStatic>` with `<DropdownItem checked hint>`, Vue `<OcMenuStatic>` with `<OcDropdownItem :checked hint>`, Blade `<x-oc::menu-static>`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { MenuStatic } from "@birdycom/omniaui-react";
<MenuStatic />
<!-- Vue -->
import { OcMenuStatic } from "@birdycom/omniaui-vue";
<OcMenuStatic />
<!-- Laravel Blade -->
<x-oc::menu-static />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/menu-static.json` (also in the npm package).

### React

#### `<MenuStatic>`

The dropdown menu as a surface of its own, without a popover (`.oc-dropdown-menu--static`).

| Prop | Type | Description |
| --- | --- | --- |
| `flat` | `boolean` | No border, radius or shadow: the window around it is the frame (a tray menu). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcMenuStatic>`

The dropdown menu as a surface of its own (a tray menu). Items: OcDropdownItem (checked, hint), OcDropdownLabel.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `flat` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::menu-static>`

| Prop | Default |
| --- | --- |
| `flat` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`background`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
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
| `packages/ui/src/parts/nav-menu-static.css` | Styles |
| `packages/ui/snippets/menu-static.html` | Copy-paste markup |
| `packages/react/src/components/MenuStatic.tsx` / `packages/vue/src/components/OcMenuStatic.vue` | Wrappers |
| `resources/views/components/menu-static.blade.php` | Laravel: `<x-oc::menu-static>` |
