# Kbd

Source: https://omniaui.eu/ui/components/kbd (version 0.19.11)

Shows a keyboard key or shortcut. A single `<kbd>` with `.oc-kbd`, or several in a `.oc-kbd-group`. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/kbd.html`.

### As a React component

#### Kbd

HTML:

```html
<p class="m-var-0 d-flex align-items-center gap-0.5 flex-wrap font-0.8">
  Open the command palette with
  <span class="oc-kbd-group"><kbd class="oc-kbd">Ctrl</kbd><kbd class="oc-kbd">K</kbd></span>
  or press <kbd class="oc-kbd">/</kbd> to search.
</p>
```

React:

```tsx
<p className="m-var-0 d-flex align-items-center gap-0.5 flex-wrap font-0.8">
  Open the command palette with{" "}
  <KbdGroup keys={["Ctrl", "K"]} />{" "}
  or press <Kbd>/</Kbd> to search.
</p>
```

Vue:

```vue
<p class="m-var-0 d-flex align-items-center gap-0.5 flex-wrap font-0.8">
  Open the command palette with
  <OcKbdGroup :keys="['Ctrl', 'K']" />
  or press <OcKbd>/</OcKbd> to search.
</p>
```

Blade:

```blade
<p class="m-var-0 d-flex align-items-center gap-0.5 flex-wrap font-0.8">
    Open the command palette with
    <x-oc::kbd keys="Ctrl+K" />
    or press <x-oc::kbd>/</x-oc::kbd> to search.
</p>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SearchHint extends Component
{
    public string $shortcut = 'Ctrl+K';

    public function render()
    {
        return view('livewire.search-hint');
    }
}

{{-- resources/views/livewire/search-hint.blade.php --}}
<p class="m-var-0 d-flex align-items-center gap-0.5 flex-wrap font-0.8">
    Open the command palette with
    <x-oc::kbd :keys="$shortcut" />
    or press <x-oc::kbd>/</x-oc::kbd> to search.
</p>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <p class="m-var-0 d-flex align-items-center gap-0.5 flex-wrap font-0.8">
      Open the command palette with
      <span class="oc-kbd-group"><kbd class="oc-kbd">Ctrl</kbd><kbd class="oc-kbd">K</kbd></span>
      or press <kbd class="oc-kbd">/</kbd> to search.
    </p>
    """
}
```

### In buttons and menus

Keys sit next to labels; `.oc-dropdown-shortcut` and `.oc-command-shortcut` accept them too.

#### In buttons and menus

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button">Save <span class="oc-kbd-group"><kbd class="oc-kbd">⌘</kbd><kbd class="oc-kbd">S</kbd></span></button>
<span class="oc-kbd-group"><kbd class="oc-kbd">Ctrl</kbd><span class="oc-kbd-sep">+</span><kbd class="oc-kbd">Shift</kbd><span class="oc-kbd-sep">+</span><kbd class="oc-kbd">P</kbd></span>
```

React:

```tsx
<Button variant="outline">Save <KbdGroup keys={["⌘", "S"]} /></Button>
<KbdGroup keys={["Ctrl", "Shift", "P"]} separator />
```

Vue:

```vue
<OcButton variant="outline">Save <OcKbdGroup :keys="['⌘', 'S']" /></OcButton>
<OcKbdGroup :keys="['Ctrl', 'Shift', 'P']" separator />
```

Blade:

```blade
<x-oc::button variant="outline">Save <x-oc::kbd keys="⌘+S" /></x-oc::button>
<x-oc::kbd keys="Ctrl+Shift+P" sep />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SaveShortcut extends Component
{
    public bool $saved = false;

    public function save(): void
    {
        $this->saved = true;
    }

    public function render()
    {
        return view('livewire.save-shortcut');
    }
}

{{-- resources/views/livewire/save-shortcut.blade.php --}}
<div>
    <x-oc::button variant="outline" wire:click="save" wire:keydown.window.ctrl.s.prevent="save">Save <x-oc::kbd keys="⌘+S" /></x-oc::button>
    <x-oc::kbd keys="Ctrl+Shift+P" sep />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button">Save <span class="oc-kbd-group"><kbd class="oc-kbd">⌘</kbd><kbd class="oc-kbd">S</kbd></span></button>
    <span class="oc-kbd-group"><kbd class="oc-kbd">Ctrl</kbd><span class="oc-kbd-sep">+</span><kbd class="oc-kbd">Shift</kbd><span class="oc-kbd-sep">+</span><kbd class="oc-kbd">P</kbd></span>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-kbd` | A key cap |
| `.oc-kbd-group` | Several keys in a row |
| `.oc-kbd-sep` | Separator text between keys |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `border-block-end-width` | Thicker bottom edge looks like a key |

### Anatomy

- **Key**`kbd.oc-kbd`: monospace, 1.4rem high, thicker bottom border to suggest depth.
- **Group**`.oc-kbd-group`lays out a combination;`.oc-kbd-sep`adds the plus sign.

### Accessibility and keyboard

### Accessibility

- Use the`<kbd>`element: it is announced as keyboard input.
- Write modifier keys as words or symbols with a text alternative if the symbol is not obvious (`aria-label="Command"`).

### Keyboard

- Not interactive.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Kbd } from "@birdycom/omniaui-react";
<Kbd />
<!-- Vue -->
import { OcKbd } from "@birdycom/omniaui-vue";
<OcKbd />
<!-- Laravel Blade -->
<x-oc::kbd />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/kbd.json` (also in the npm package).

### React

#### `<Kbd>`

### Vue

#### `<OcKbd>`

One key. Class: .oc-kbd

| Slot |
| --- |
| `default` |

#### `<OcKbdGroup>`

Shortcut: `keys` ["Ctrl", "K"] renders one key per entry, with a "+" separator when `separator` is set. Or pass OcKbd in the slot. Classes: .oc-kbd-group, .oc-kbd-sep

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `keys` | `string[]` | — |  |
| `separator` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::kbd>`

| Prop | Default |
| --- | --- |
| `keys` | `null` |
| `sep` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-block-end-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-width) | ✓ 69 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 56 | ✓ 69 | ✓ 41 | ✓ 12.2 | ✓ 10.0 | ✓ 48 |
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
| `packages/ui/snippets/kbd.html` | Copy-paste markup |
| `packages/react/src/components/Kbd.tsx` / `packages/vue/src/components/OcKbd.vue` | Wrappers |
| `resources/views/components/kbd.blade.php` | Laravel: `<x-oc::kbd>` |
