# Button group

Source: https://omniaui.eu/ui/components/button-group (version 0.19.10)

Joins several buttons into one segmented control: shared borders, rounded outer corners only. It is the existing `.oc-btn-group`, now registered with its own snippet, a vertical modifier and a text addon. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/button-group.html`.

### As a React component

Three buttons joined into one control: the inner corners are square and the borders touch. Tab through them to see the focus ring on each button.

#### Button group

HTML:

```html
<div class="oc-btn-group" role="group" aria-label="Text alignment">
  <button class="oc-btn oc-btn--outline" type="button">Left</button>
  <button class="oc-btn oc-btn--outline" type="button">Center</button>
  <button class="oc-btn oc-btn--outline" type="button">Right</button>
</div>
```

React:

```tsx
import { Button, ButtonGroup } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <ButtonGroup label="Text alignment">
      <Button variant="outline">Left</Button>
      <Button variant="outline">Center</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcButtonGroup } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcButtonGroup label="Text alignment">
    <OcButton variant="outline">Left</OcButton>
    <OcButton variant="outline">Center</OcButton>
    <OcButton variant="outline">Right</OcButton>
  </OcButtonGroup>
</template>
```

Blade:

```blade
<x-oc::button-group label="Text alignment">
    <x-oc::button variant="outline">Left</x-oc::button>
    <x-oc::button variant="outline">Center</x-oc::button>
    <x-oc::button variant="outline">Right</x-oc::button>
</x-oc::button-group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonGroup extends Component
{
    public function render()
    {
        return view('livewire.button-group');
    }
}

{{-- resources/views/livewire/button-group.blade.php --}}
<div>
    <x-oc::button-group label="Text alignment">
        <x-oc::button variant="outline">Left</x-oc::button>
        <x-oc::button variant="outline">Center</x-oc::button>
        <x-oc::button variant="outline">Right</x-oc::button>
    </x-oc::button-group>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-btn-group" role="group" aria-label="Text alignment">
      <button class="oc-btn oc-btn--outline" type="button">Left</button>
      <button class="oc-btn oc-btn--outline" type="button">Center</button>
      <button class="oc-btn oc-btn--outline" type="button">Right</button>
    </div>
    """
}
```

### Vertical and with text

`--vertical` stacks the buttons; `.oc-btn-group-text` adds a non-interactive cell.

#### Vertical and with text

HTML:

```html
<div class="oc-btn-group oc-btn-group--vertical" role="group" aria-label="Zoom">
  <button class="oc-btn oc-btn--outline" type="button">Zoom in</button>
  <button class="oc-btn oc-btn--outline" type="button">Zoom out</button>
</div>
<div class="oc-btn-group" role="group" aria-label="Quantity">
  <button class="oc-btn oc-btn--outline" type="button" aria-label="Decrease">−</button>
  <span class="oc-btn-group-text">3 items</span>
  <button class="oc-btn oc-btn--outline" type="button" aria-label="Increase">+</button>
</div>
```

React:

```tsx
import { useState } from "react";
import { Button, ButtonGroup, ButtonGroupText } from "@birdycom/omniaui-react";

export function Example() {
  const [items, setItems] = useState(3);
  return (
    <>
      <ButtonGroup vertical label="Zoom">
        <Button variant="outline">Zoom in</Button>
        <Button variant="outline">Zoom out</Button>
      </ButtonGroup>
      <ButtonGroup label="Quantity">
        <Button variant="outline" aria-label="Decrease" onClick={() => setItems((n) => Math.max(0, n - 1))}>−</Button>
        <ButtonGroupText>{items} items</ButtonGroupText>
        <Button variant="outline" aria-label="Increase" onClick={() => setItems((n) => n + 1)}>+</Button>
      </ButtonGroup>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcButton, OcButtonGroup, OcButtonGroupText } from "@birdycom/omniaui-vue";

const items = ref(3);
</script>

<template>
  <OcButtonGroup vertical label="Zoom">
    <OcButton variant="outline">Zoom in</OcButton>
    <OcButton variant="outline">Zoom out</OcButton>
  </OcButtonGroup>
  <OcButtonGroup label="Quantity">
    <OcButton variant="outline" aria-label="Decrease" @click="items = Math.max(0, items - 1)">−</OcButton>
    <OcButtonGroupText>{{ items }} items</OcButtonGroupText>
    <OcButton variant="outline" aria-label="Increase" @click="items++">+</OcButton>
  </OcButtonGroup>
</template>
```

Blade:

```blade
<x-oc::button-group vertical label="Zoom">
    <x-oc::button variant="outline">Zoom in</x-oc::button>
    <x-oc::button variant="outline">Zoom out</x-oc::button>
</x-oc::button-group>
<x-oc::button-group label="Quantity">
    <x-oc::button variant="outline" aria-label="Decrease">−</x-oc::button>
    <x-oc::button-group.text>3 items</x-oc::button-group.text>
    <x-oc::button variant="outline" aria-label="Increase">+</x-oc::button>
</x-oc::button-group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ItemCount extends Component
{
    public int $items = 3;

    public function decrease(): void
    {
        $this->items = max(0, $this->items - 1);
    }

    public function increase(): void
    {
        $this->items++;
    }

    public function render()
    {
        return view('livewire.item-count');
    }
}

{{-- resources/views/livewire/item-count.blade.php --}}
<div>
    <x-oc::button-group vertical label="Zoom">
        <x-oc::button variant="outline">Zoom in</x-oc::button>
        <x-oc::button variant="outline">Zoom out</x-oc::button>
    </x-oc::button-group>
    <x-oc::button-group label="Quantity">
        <x-oc::button variant="outline" aria-label="Decrease" wire:click="decrease">−</x-oc::button>
        <x-oc::button-group.text>{{ $items }} items</x-oc::button-group.text>
        <x-oc::button variant="outline" aria-label="Increase" wire:click="increase">+</x-oc::button>
    </x-oc::button-group>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-btn-group oc-btn-group--vertical" role="group" aria-label="Zoom">
      <button class="oc-btn oc-btn--outline" type="button">Zoom in</button>
      <button class="oc-btn oc-btn--outline" type="button">Zoom out</button>
    </div>
    <div class="oc-btn-group" role="group" aria-label="Quantity">
      <button class="oc-btn oc-btn--outline" type="button" aria-label="Decrease">−</button>
      <span class="oc-btn-group-text">3 items</span>
      <button class="oc-btn oc-btn--outline" type="button" aria-label="Increase">+</button>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css` (extensions) and `components.css` (base). Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-btn-group` | Wrapper; joins radius and borders of its buttons |
| `.oc-btn-group--vertical` | Stack the buttons vertically |
| `.oc-btn-group-text` | Static text cell (React `ButtonGroupText`, Vue `OcButtonGroupText`, Blade `<x-oc::button-group.text>`) |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `border-radius` | Only the outer corners of the group are rounded |
| `margin-inline` | Negative margin overlaps neighbouring borders |

### Anatomy

- **Root**`.oc-btn-group`:`display: inline-flex`; give it`role="group"`and an`aria-label`.
- **Buttons**`.oc-btn`in any variant. Borders overlap by 1px so the seam is a single line; the focused button is raised so its ring is not clipped.
- **Text cell**`.oc-btn-group-text`: muted cell for a value that belongs to the group.

### Accessibility and keyboard

### Accessibility

- Use`role="group"`with a label so assistive technology announces the buttons as one control.
- For a single-choice switch use the[segmented control](./segmented.md); for pressed state use the[toggle group](./toggle.md).

### Keyboard

- Tabmoves between the buttons,Space/Enteractivates.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ButtonGroup } from "@birdycom/omniaui-react";
<ButtonGroup />
<!-- Vue -->
import { OcButtonGroup } from "@birdycom/omniaui-vue";
<OcButtonGroup />
<!-- Laravel Blade -->
<x-oc::button-group />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/button-group.json` (also in the npm package).

### React

#### `<ButtonGroup>`

Joined buttons with shared borders (`.oc-btn-group`). Put `<Button variant="outline">` and `<ButtonGroupText>` inside.

| Prop | Type | Description |
| --- | --- | --- |
| `vertical` | `boolean` | Stack the buttons (`oc-btn-group--vertical`). |
| `label` | `string` | Accessible name of the group (aria-label). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcButtonGroup>`

Joined buttons with shared borders. `label` becomes aria-label. Put OcButton (usually variant outline) and OcButtonGroupText inside. Classes: .oc-btn-group(--vertical)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `vertical` | `boolean` | — |  |
| `label` | `string` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcButtonGroupText>`

Static text cell inside OcButtonGroup (a count, a unit). Class: .oc-btn-group-text

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::button-group>`

| Prop | Default |
| --- | --- |
| `vertical` | `false` |
| `label` | `null` |

#### `<x-oc::button-group.text>`

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-radius`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius) | ✓ 4 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 | ✓ 4 | ✓ 4.2 (earlier ◐ -webkit- 1) | ✓ 1.0 | ✓ 11 |
| [`margin-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- border-radius, Chrome: Chrome ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Firefox: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.; To conform to the CSS3 standard, Firefox 4 changes the handling of <percentage> values to match the specification. You can specify an ellipse as a border on an arbitrary sized element with border-radius: 50%;. Firefox 4 also makes rounded corners clip content and images if overflow: visible is not set.
- border-radius, Safari: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Opera: Before Opera 11.60, replaced elements with border-radius do not have rounded corners.
- border-radius, Firefox Android: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.
- border-radius, Safari iOS: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.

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
| `packages/ui/snippets/button-group.html` | Copy-paste markup |
| `packages/react/src/components/ButtonGroup.tsx` / `packages/vue/src/components/OcButtonGroup.vue` | Wrappers |
| `resources/views/components/button-group.blade.php` | Laravel: `<x-oc::button-group>` |
