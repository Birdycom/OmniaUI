# Sortable list

Source: https://omniaui.eu/ui/components/sortable-list (version 0.19.11)

A list whose items you put in order: drag the grip with a finger, pen or mouse (pointer events, so it works on a tablet), or pick an item up with Space and move it with the arrow keys. A drop line shows where it lands, every move is announced, and the list reports the new order. [All components](../components.md).

## Example

Markup and CSS, with `sortable-list.js` for the behaviour. The markup is also the snippet `packages/ui/snippets/sortable-list.html`.

### Route order

Drag a grip, or tab to it and press Space, then the arrow keys, then Space again (Escape puts it back). The arrow buttons move one step for people who do not drag. In an `ol` the positions follow the new order on their own. The list fires `oc-reorder` with `{ from, to, order }`; React and Vue get the new array back.

#### Sortable list

HTML:

```html
<!-- once: <script type="module" src="/js/oc-sortable-list.js"></script> (npx omniaui copy-js sortable-list) -->
<div class="inline-size-full max-inline-size-md">
  <ol class="oc-sortable-list" data-oc-sortable aria-label="Route order">
    <li class="oc-sortable-item" data-id="stop-1">
      <button type="button" class="oc-sortable-row-grip" aria-label="Move Town hall"></button>
      <span class="oc-sortable-item__body">Town hall</span>
      <span class="oc-sortable-item__arrows"><button type="button" data-oc-move="up" aria-label="Move up: Town hall"><iconify-icon icon="mdi:chevron-up" aria-hidden="true"></iconify-icon></button><button type="button" data-oc-move="down" aria-label="Move down: Town hall"><iconify-icon icon="mdi:chevron-down" aria-hidden="true"></iconify-icon></button></span>
    </li>
    <li class="oc-sortable-item" data-id="stop-2">
      <button type="button" class="oc-sortable-row-grip" aria-label="Move Old harbour"></button>
      <span class="oc-sortable-item__body">Old harbour</span>
      <span class="oc-sortable-item__arrows"><button type="button" data-oc-move="up" aria-label="Move up: Old harbour"><iconify-icon icon="mdi:chevron-up" aria-hidden="true"></iconify-icon></button><button type="button" data-oc-move="down" aria-label="Move down: Old harbour"><iconify-icon icon="mdi:chevron-down" aria-hidden="true"></iconify-icon></button></span>
    </li>
    <li class="oc-sortable-item" data-id="stop-3">
      <button type="button" class="oc-sortable-row-grip" aria-label="Move Windmill"></button>
      <span class="oc-sortable-item__body">Windmill</span>
      <span class="oc-sortable-item__arrows"><button type="button" data-oc-move="up" aria-label="Move up: Windmill"><iconify-icon icon="mdi:chevron-up" aria-hidden="true"></iconify-icon></button><button type="button" data-oc-move="down" aria-label="Move down: Windmill"><iconify-icon icon="mdi:chevron-down" aria-hidden="true"></iconify-icon></button></span>
    </li>
    <li class="oc-sortable-item" data-id="stop-4">
      <button type="button" class="oc-sortable-row-grip" aria-label="Move Market square"></button>
      <span class="oc-sortable-item__body">Market square</span>
      <span class="oc-sortable-item__arrows"><button type="button" data-oc-move="up" aria-label="Move up: Market square"><iconify-icon icon="mdi:chevron-up" aria-hidden="true"></iconify-icon></button><button type="button" data-oc-move="down" aria-label="Move down: Market square"><iconify-icon icon="mdi:chevron-down" aria-hidden="true"></iconify-icon></button></span>
    </li>
  </ol>
</div>
<script>
  document.querySelector(".oc-sortable-list").addEventListener("oc-reorder", (e) => console.log(e.detail.order));
</script>
```

React:

```tsx
import { useState } from "react";
import { SortableList } from "@birdycom/omniaui-react";

const STOPS = [
  { id: "stop-1", label: "Town hall" },
  { id: "stop-2", label: "Old harbour" },
  { id: "stop-3", label: "Windmill" },
  { id: "stop-4", label: "Market square" },
];

export function RouteOrder() {
  const [stops, setStops] = useState(STOPS);
  return <SortableList ordered arrows items={stops} onReorder={setStops} aria-label="Route order" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcSortableList } from "@birdycom/omniaui-vue";

const stops = ref([
  { id: "stop-1", label: "Town hall" },
  { id: "stop-2", label: "Old harbour" },
  { id: "stop-3", label: "Windmill" },
  { id: "stop-4", label: "Market square" },
]);
</script>

<template>
  <OcSortableList v-model:items="stops" ordered arrows aria-label="Route order" />
</template>
```

Blade:

```blade
{{-- once in the layout: <script type="module" src="/js/oc-sortable-list.js"></script> --}}
<form method="post" action="/route">
    @csrf
    <x-oc::sortable-list ordered arrows name="stops" aria-label="Route order" :items="[
        'stop-1' => 'Town hall',
        'stop-2' => 'Old harbour',
        'stop-3' => 'Windmill',
        'stop-4' => 'Market square',
    ]" />
    <button type="submit" class="oc-btn">Save order</button>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RouteOrder extends Component
{
    public array $stops = [
        'stop-1' => 'Town hall',
        'stop-2' => 'Old harbour',
        'stop-3' => 'Windmill',
        'stop-4' => 'Market square',
    ];

    /** Called by sortable-list.js with the ids in the new order. */
    public function reorder(array $order): void
    {
        $this->stops = array_replace(array_flip($order), $this->stops);
    }

    public function render()
    {
        return view('livewire.route-order');
    }
}

{{-- resources/views/livewire/route-order.blade.php --}}
<div>
    <x-oc::sortable-list ordered arrows :items="$stops" reorder="reorder" aria-label="Route order" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:chevron-down mdi:chevron-up --out icons.blood
pub fn example() -> html.Html {
    html"""
    <!-- once: <script type="module" src="/js/oc-sortable-list.js"></script> (npx omniaui copy-js sortable-list) -->
    <div class="inline-size-full max-inline-size-md">
      <ol class="oc-sortable-list" data-oc-sortable aria-label="Route order">
        <li class="oc-sortable-item" data-id="stop-1">
          <button type="button" class="oc-sortable-row-grip" aria-label="Move Town hall"></button>
          <span class="oc-sortable-item__body">Town hall</span>
          <span class="oc-sortable-item__arrows"><button type="button" data-oc-move="up" aria-label="Move up: Town hall">${my_app.icons.webicon("mdi:chevron-up")}</button><button type="button" data-oc-move="down" aria-label="Move down: Town hall">${my_app.icons.webicon("mdi:chevron-down")}</button></span>
        </li>
        <li class="oc-sortable-item" data-id="stop-2">
          <button type="button" class="oc-sortable-row-grip" aria-label="Move Old harbour"></button>
          <span class="oc-sortable-item__body">Old harbour</span>
          <span class="oc-sortable-item__arrows"><button type="button" data-oc-move="up" aria-label="Move up: Old harbour">${my_app.icons.webicon("mdi:chevron-up")}</button><button type="button" data-oc-move="down" aria-label="Move down: Old harbour">${my_app.icons.webicon("mdi:chevron-down")}</button></span>
        </li>
        <li class="oc-sortable-item" data-id="stop-3">
          <button type="button" class="oc-sortable-row-grip" aria-label="Move Windmill"></button>
          <span class="oc-sortable-item__body">Windmill</span>
          <span class="oc-sortable-item__arrows"><button type="button" data-oc-move="up" aria-label="Move up: Windmill">${my_app.icons.webicon("mdi:chevron-up")}</button><button type="button" data-oc-move="down" aria-label="Move down: Windmill">${my_app.icons.webicon("mdi:chevron-down")}</button></span>
        </li>
        <li class="oc-sortable-item" data-id="stop-4">
          <button type="button" class="oc-sortable-row-grip" aria-label="Move Market square"></button>
          <span class="oc-sortable-item__body">Market square</span>
          <span class="oc-sortable-item__arrows"><button type="button" data-oc-move="up" aria-label="Move up: Market square">${my_app.icons.webicon("mdi:chevron-up")}</button><button type="button" data-oc-move="down" aria-label="Move down: Market square">${my_app.icons.webicon("mdi:chevron-down")}</button></span>
        </li>
      </ol>
    </div>
    <script>
      document.querySelector(".oc-sortable-list").addEventListener("oc-reorder", (e) => console.log(e.detail.order));
    </script>
    """
}
```

## Reference

Styles in `packages/ui/src/parts/app-sortable-list.css`, behaviour in `packages/ui/src/sortable-list.js`. The grip is the one of the [Sortable row](./sortable-row.md).

| Class / attribute | Description |
| --- | --- |
| `ul\|ol.oc-sortable-list[data-oc-sortable]` | The list. `ol` shows the positions (1., 2., ...) from a CSS counter. |
| `li.oc-sortable-item[data-id]` | One item. `data-id` goes into the new order; `data-label` is the name in the announcements (default the text). |
| `button.oc-sortable-row-grip` | The grip: drag it (mouse, pen, touch), or Space / Enter to pick up, arrows or Home / End to move, Space to drop, Escape to cancel. Gets `aria-pressed`. |
| `.oc-sortable-item__body` | The content of the row. |
| `.oc-sortable-item__arrows` + `[data-oc-move="up\|down"]` | Optional buttons that move one step. Prop `arrows`. |
| `.oc-sortable-item--grabbed` | Picked up with the keyboard: primary border and tint. |
| `.oc-sortable-item--dragging` | The original place while dragging: faded and dashed. |
| `.oc-dropline` | The line where the item lands (an `li` outside the counter). |
| `.oc-drag-ghost` | The copy that follows the pointer: slightly tilted, a normal shadow (no tilt with reduced motion). |
| `oc-reorder` event | On the list after every move: `detail = { from, to, order, id }`. |
| `data-oc-reorder-call="method"` | Livewire: calls that method of the component around the list with the new order. Blade prop `reorder`; prop `name` adds hidden inputs `name[]` for a plain form. |
| `bindSortableList(list, { move, onReorder, messages })` | From `@birdycom/omniaui/sortable-list.js`. `move: false` leaves the DOM alone (frameworks). `messages`: texts of the live region with `{label}`, `{pos}`, `{count}`. |

Wrappers: React `<SortableList items onReorder renderItem getKey ordered arrows>` (and `moveItem(items, from, to)`), Vue `<OcSortableList v-model:items>` with slot `item`, Blade `<x-oc::sortable-list :items>`. The list does not scroll its container while you drag: keep long lists short or use the arrow keys.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { SortableList } from "@birdycom/omniaui-react";
<SortableList />
<!-- Vue -->
import { OcSortableList } from "@birdycom/omniaui-vue";
<OcSortableList />
<!-- Laravel Blade -->
<x-oc::sortable-list />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/sortable-list.json` (also in the npm package).

### React

#### `<SortableList>`

`ul|ol.oc-sortable-list`: reorder by drag (pointer events, touch) or keyboard (Space + arrows); controlled through `onReorder`.

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `readonly T[]` |  |
| `getKey` | `(item: T, index: number) => string` | Stable key per item (default `item.id`, else the string of the item). |
| `renderItem` | `(item: T, index: number) => ReactNode` | Content of a row (default the string of the item). |
| `getLabel` | `(item: T) => string` | Text for the grip and the announcements (default the string of the item, or `item.label`). |
| `onReorder` _required_ | `(items: T[], move: { from: number; to: number }) => void` | The new order, after a drag, a keyboard move or an arrow button. |
| `ordered` | `boolean` | `ol` with positions (1., 2., ...) instead of `ul`. |
| `arrows` | `boolean` | Up / down buttons in every row, for people who do not drag. |
| `gripLabel` | `(label: string) => string` | Grip name; default "Move {label}". |
| `messages` | `SortableListMessages` | Texts of the live region; {label}, {pos} and {count} are filled in. |
| `upLabel` | `string` | Names of the arrow buttons. |
| `downLabel` | `string` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "children" | "onChange">`.

### Vue

#### `<OcSortableList>`

Sortable list (0.18.0): reorder with a finger, pen or mouse (pointer events, works on a tablet) or the keyboard (Space to pick up, arrows to move, Space to drop, Escape to cancel), announced in a live region. v-model:items gets the new order; @reorder gets { items, from, to }. Slot `item` ({ item, index }) for the content of a row. `ordered`: ol with positions; `arrows`: up / down buttons. Classes: .oc-sortable-list, li.oc-sortable-item, .oc-sortable-row-grip, .oc-sortable-item__body, .oc-sortable-item__arrows, .oc-sortable-item--grabbed / --dragging, .oc-dropline, .oc-drag-ghost

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` _required_ | `T[]` | — |  |
| `getKey` | `(item: T, index: number) => string` | `undefined` |  |
| `getLabel` | `(item: T) => string` | `undefined` |  |
| `ordered` | `boolean` | — |  |
| `arrows` | `boolean` | — |  |
| `gripLabel` | `(label: string) => string` | `undefined` |  |
| `messages` | `{ grabbed?: string; moved?: string; dropped?: string; cancelled?: string }` | `undefined` |  |
| `upLabel` | `string` | `'Move up'` |  |
| `downLabel` | `string` | `'Move down'` |  |

| Event | Arguments |
| --- | --- |
| `update:items` | items: T[] |
| `reorder` | move: { items: T[]; from: number; to: number } |

| Slot |
| --- |
| `item` |

### Blade

#### `<x-oc::sortable-list>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `ordered` | `false` |
| `arrows` | `false` |
| `name` | `null` |
| `reorder` | `null` |
| `grip` | `'Move :label'` |
| `upLabel` | `'Move up'` |
| `downLabel` | `'Move down'` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-reorder` | sortable-list |

## Browser support

Pointer events work with mouse, pen and touch in all current browsers.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`PointerEvent`](https://developer.mozilla.org/docs/Web/API/PointerEvent) | ✓ 55 | ✓ 12 | ✓ 59 | ✓ 13 | ✓ 42 | ✓ 55 | ✓ 79 | ✓ 13 | ✓ 6.0 | ✓ 42 |
| [`setPointerCapture`](https://developer.mozilla.org/docs/Web/API/Element/setPointerCapture) | ✓ 55 | ✓ 12 | ✓ 59 | ✓ 13 | ✓ 42 | ✓ 55 | ✓ 79 | ✓ 13 | ✓ 6.0 | ✓ 42 |
| [`touch-action`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action) | ✓ 36 | ✓ 12 | ✓ 52 | ✓ 13 | ✓ 23 | ✓ 36 | ✓ 52 | ✓ 9.3 | ✓ 3.0 | ✓ 24 |

Notes:

- setPointerCapture, Firefox: Before Firefox 82, setPointerCapture() throws InvalidPointerId for an invalid pointerId argument. From Firefox 82, it throws the specified NotFoundError exception. See bug 1662124.
- setPointerCapture, Firefox Android: Before Firefox 82, setPointerCapture() throws InvalidPointerId for an invalid pointerId argument. From Firefox 82, it throws the specified NotFoundError exception. See bug 1662124.
- touch-action, Firefox: Not applicable to Firefox platforms that support neither pointer nor touch events.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-sortable-list.css`. Script: `packages/ui/src/sortable-list.js`. Wrappers: React `SortableList`, Vue `OcSortableList`, Blade `<x-oc::sortable-list>`.

- [Sortable row](./sortable-row.md)
- [MDN: Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-sortable-list.css` | Styles |
| `packages/ui/snippets/sortable-list.html` | Copy-paste markup |
| `packages/react/src/components/SortableList.tsx` / `packages/vue/src/components/OcSortableList.vue` | Wrappers |
| `resources/views/components/sortable-list.blade.php` | Laravel: `<x-oc::sortable-list>` |
