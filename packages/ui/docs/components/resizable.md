# Resizable

Source: https://omniaui.eu/ui/components/resizable (version 0.19.10)

Split panes whose size the user can change. This version uses the native CSS `resize` property: drag the grip in the corner of the resizable pane. Free-form drag handles between panes with keyboard support need a small script. [All components](../components.md).

## Examples

Plain HTML and CSS. Drag the grip in the bottom corner of the first pane. The markup is also available as the snippet `packages/ui/snippets/resizable.html`.

### As a React, Vue and Blade component

Drag the grip in the bottom corner of the sidebar to the left or the right; the content takes the rest.

#### Resizable

HTML:

```html
<div class="oc-resizable inline-size-full block-size-11">
  <div class="oc-resizable-panel oc-resizable-panel--resizable"><strong>Sidebar</strong><br>Drag the corner grip to resize.</div>
  <div class="oc-resizable-panel"><strong>Content</strong><br>Takes the remaining space.</div>
</div>
```

React:

```tsx
import { Resizable, ResizablePanel } from "@birdycom/omniaui-react";

// CSS resize, no JavaScript: give the Resizable a block-size
export function Example() {
  return (
    <Resizable className="inline-size-full block-size-11">
      <ResizablePanel resizable><strong>Sidebar</strong><br />Drag the corner grip to resize.</ResizablePanel>
      <ResizablePanel><strong>Content</strong><br />Takes the remaining space.</ResizablePanel>
    </Resizable>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcResizable, OcResizablePanel } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcResizable class="inline-size-full block-size-11">
    <OcResizablePanel resizable><strong>Sidebar</strong><br />Drag the corner grip to resize.</OcResizablePanel>
    <OcResizablePanel><strong>Content</strong><br />Takes the remaining space.</OcResizablePanel>
  </OcResizable>
</template>
```

Blade:

```blade
<x-oc::resizable class="inline-size-full block-size-11">
    <x-oc::resizable.panel resizable><strong>Sidebar</strong><br>Drag the corner grip to resize.</x-oc::resizable.panel>
    <x-oc::resizable.panel><strong>Content</strong><br>Takes the remaining space.</x-oc::resizable.panel>
</x-oc::resizable>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Resizable extends Component
{
    public function render()
    {
        return view('livewire.resizable');
    }
}

{{-- resources/views/livewire/resizable.blade.php --}}
{{-- CSS resize only: dragging the grip needs no round trip --}}
<div>
    <x-oc::resizable class="inline-size-full block-size-11">
        <x-oc::resizable.panel resizable><strong>Sidebar</strong><br>Drag the corner grip to resize.</x-oc::resizable.panel>
        <x-oc::resizable.panel><strong>Content</strong><br>Takes the remaining space.</x-oc::resizable.panel>
    </x-oc::resizable>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-resizable inline-size-full block-size-11">
      <div class="oc-resizable-panel oc-resizable-panel--resizable"><strong>Sidebar</strong><br>Drag the corner grip to resize.</div>
      <div class="oc-resizable-panel"><strong>Content</strong><br>Takes the remaining space.</div>
    </div>
    """
}
```

### Vertical

`.oc-resizable--vertical` stacks the panes; the first one resizes in height.

#### Resizable - vertical

HTML:

```html
<div class="oc-resizable oc-resizable--vertical inline-size-cap-28 block-size-14">
  <div class="oc-resizable-panel oc-resizable-panel--resizable"><strong>Editor</strong><br>Drag the grip down or up.</div>
  <div class="oc-resizable-panel"><strong>Preview</strong><br>Takes the remaining height.</div>
</div>
```

React:

```tsx
import { Resizable, ResizablePanel } from "@birdycom/omniaui-react";

// CSS resize, no JavaScript: give the Resizable a block-size
export function Example() {
  return (
    <Resizable vertical className="inline-size-cap-28 block-size-14">
      <ResizablePanel resizable><strong>Editor</strong><br />Drag the grip down or up.</ResizablePanel>
      <ResizablePanel><strong>Preview</strong><br />Takes the remaining height.</ResizablePanel>
    </Resizable>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcResizable, OcResizablePanel } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcResizable vertical class="inline-size-cap-28 block-size-14">
    <OcResizablePanel resizable><strong>Editor</strong><br />Drag the grip down or up.</OcResizablePanel>
    <OcResizablePanel><strong>Preview</strong><br />Takes the remaining height.</OcResizablePanel>
  </OcResizable>
</template>
```

Blade:

```blade
<x-oc::resizable vertical class="inline-size-cap-28 block-size-14">
    <x-oc::resizable.panel resizable><strong>Editor</strong><br>Drag the grip down or up.</x-oc::resizable.panel>
    <x-oc::resizable.panel><strong>Preview</strong><br>Takes the remaining height.</x-oc::resizable.panel>
</x-oc::resizable>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ResizableVertical extends Component
{
    public function render()
    {
        return view('livewire.resizable-vertical');
    }
}

{{-- resources/views/livewire/resizable-vertical.blade.php --}}
{{-- CSS resize only: dragging the grip needs no round trip --}}
<div>
    <x-oc::resizable vertical class="inline-size-cap-28 block-size-14">
        <x-oc::resizable.panel resizable><strong>Editor</strong><br>Drag the grip down or up.</x-oc::resizable.panel>
        <x-oc::resizable.panel><strong>Preview</strong><br>Takes the remaining height.</x-oc::resizable.panel>
    </x-oc::resizable>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-resizable oc-resizable--vertical inline-size-cap-28 block-size-14">
      <div class="oc-resizable-panel oc-resizable-panel--resizable"><strong>Editor</strong><br>Drag the grip down or up.</div>
      <div class="oc-resizable-panel"><strong>Preview</strong><br>Takes the remaining height.</div>
    </div>
    """
}
```

### Free box

`.oc-resizable-box` resizes in both directions, like a textarea.

#### Resizable - free box

HTML:

```html
<div class="oc-resizable oc-resizable-box inline-size-16 block-size-7">
  <div class="oc-resizable-panel">Resize me in both directions.</div>
</div>
```

React:

```tsx
import { Resizable, ResizablePanel } from "@birdycom/omniaui-react";

// CSS resize, no JavaScript: give the Resizable a block-size
export function Example() {
  return (
    <Resizable box className="inline-size-16 block-size-7">
      <ResizablePanel>Resize me in both directions.</ResizablePanel>
    </Resizable>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcResizable, OcResizablePanel } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcResizable box class="inline-size-16 block-size-7">
    <OcResizablePanel>Resize me in both directions.</OcResizablePanel>
  </OcResizable>
</template>
```

Blade:

```blade
<x-oc::resizable box class="inline-size-16 block-size-7">
    <x-oc::resizable.panel>Resize me in both directions.</x-oc::resizable.panel>
</x-oc::resizable>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ResizableFreeBox extends Component
{
    public function render()
    {
        return view('livewire.resizable-free-box');
    }
}

{{-- resources/views/livewire/resizable-free-box.blade.php --}}
{{-- CSS resize only: dragging the grip needs no round trip --}}
<div>
    <x-oc::resizable box class="inline-size-16 block-size-7">
        <x-oc::resizable.panel>Resize me in both directions.</x-oc::resizable.panel>
    </x-oc::resizable>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-resizable oc-resizable-box inline-size-16 block-size-7">
      <div class="oc-resizable-panel">Resize me in both directions.</div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-resizable` | The container: a flex row with a border and clipped corners. Give it a size (`inline-size`, `block-size`). |
| `.oc-resizable--vertical` | Stacks the panes; the resizable pane changes height. |
| `.oc-resizable-panel` | A pane; `flex: 1` takes the remaining space. |
| `.oc-resizable-panel--resizable` | The pane with the grip, with a minimum and maximum so a pane never disappears. |
| `.oc-resizable-box` | Free box: `resize: both`. |

### Accessibility

The native grip works with mouse and touch only; browsers have no keyboard equivalent. When keyboard resizing matters, add a separator with `role="separator"`, `aria-valuenow` and arrow-key handling (a wrapper responsibility). Keep panes useful at their minimum size.

### Platform features used

| CSS feature | Role |
| --- | --- |
| `resize` | Horizontal, vertical or both: the native drag grip. |
| `overflow` | Required for `resize` to apply. |
| `min-inline-size` / `max-inline-size` | Bounds for the resizable pane. |

## Framework wrappers

The same markup and classes as React and Vue components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Resizable } from "@birdycom/omniaui-react";
<Resizable />
<!-- Vue -->
import { OcResizable } from "@birdycom/omniaui-vue";
<OcResizable />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/resizable.json` (also in the npm package).

### React

#### `<Resizable>`

Resizable panels with CSS `resize` (`.oc-resizable`): no JavaScript. Give it a block-size.

| Prop | Type | Description |
| --- | --- | --- |
| `vertical` | `boolean` | Panels on top of each other (`oc-resizable--vertical`). |
| `box` | `boolean` | One box that resizes in both directions (`oc-resizable-box`). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcResizable>`

Resizable panels with CSS resize, no JavaScript (same markup as packages/ui/snippets/resizable.html). Give it a block-size. vertical: panels on top of each other. box: one box that resizes in both directions. Classes: .oc-resizable(--vertical), .oc-resizable-box

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `vertical` | `boolean` | — |  |
| `box` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcResizablePanel>`

One pane of OcResizable. `resizable` gives it the resize grip; the others take the remaining space. Class: .oc-resizable-panel(--resizable)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `resizable` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`container`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size) | ✓ 57 (earlier ◐ 8) | ✓ 79 (earlier ◐ 79) | ✓ 41 | ✓ 12.1 (earlier ◐ 5.1) | ✓ 44 (earlier ◐ 15) | ✓ 57 (earlier ◐ 18) | ✓ 41 | ✓ 12.2 (earlier ◐ 5) | ✓ 7.0 (earlier ◐ 1.0) | ✓ 43 (earlier ◐ 14) |
| [`block-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size) | ✓ 57 (earlier ◐ 8) | ✓ 79 (earlier ◐ 79) | ✓ 41 | ✓ 12.1 (earlier ◐ 5.1) | ✓ 44 (earlier ◐ 15) | ✓ 57 (earlier ◐ 18) | ✓ 41 | ✓ 12.2 (earlier ◐ 5) | ✓ 7.0 (earlier ◐ 1.0) | ✓ 43 (earlier ◐ 14) |
| [`flex`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 |
| [`resize`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize) | ✓ 1 | ✓ 79 | ✓ 4 | ✓ 3 | ✓ 12.1 | ✓ 18 | ✕ | ✕ | ✓ 1.0 | ✓ 14 |
| [`min-inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size) | ✓ 57 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 44 | ✓ 57 | ✓ 41 | ✓ 12.2 | ✓ 7.0 | ✓ 43 |
| [`max-inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-inline-size) | ✓ 57 | ✓ 79 | ✓ 41 | ✓ 12.1 (earlier ◐ -webkit- 10.1) | ✓ 44 | ✓ 57 | ✓ 41 | ✓ 12.2 (earlier ◐ -webkit- 10.3) | ✓ 7.0 | ✓ 43 |

Notes:

- flex, Firefox: Since Firefox 28, multi-line flexbox is supported.; Before Firefox 32, Firefox wasn't able to animate values starting or stopping at 0.; Until Firefox 61, flex items that are sized according to their content are sized using fit-content, not max-content.
- flex, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.; Before Firefox for Android 32, Firefox for Android wasn't able to animate values starting or stopping at 0.; Until Firefox for Android 61, flex items that are sized according to their content are sized using fit-content, not max-content.
- resize, Firefox Android: The property is recognized, but has no effect. See bug 1776834.
- resize, Safari iOS: The property is recognized, but has no effect. See bug 211994.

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
| `packages/ui/snippets/resizable.html` | Copy-paste markup |
| `packages/react/src/components/Resizable.tsx` / `packages/vue/src/components/OcResizable.vue` | Wrappers |
