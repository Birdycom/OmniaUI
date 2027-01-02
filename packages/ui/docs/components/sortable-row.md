# Sortable row

Source: https://omniaui.eu/ui/components/sortable-row (version 0.19.11)

A table row with a drag grip. This component is styling only: the grip, the row being dragged and the drop line. You add the behaviour with native HTML drag and drop (or a small library) and set the state classes. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Drag states

Row 2 shows `.is-dragging` (being moved). Row 3 shows `.is-drop-after` (the line where it will land). The last row is locked: its grip is `disabled`. Snippet: `packages/ui/snippets/sortable-row.html`.

#### Sortable rows

HTML:

```html
<div class="oc-table-wrap">
  <table class="oc-table">
    <thead><tr><th class="oc-sortable-row-grip-cell"><span class="oc-visually-hidden">Order</span></th><th>Step</th><th>Owner</th></tr></thead>
    <tbody>
      <tr class="oc-sortable-row" draggable="true">
        <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Measure the room"></button></td>
        <td>Measure the room</td><td>User 1</td>
      </tr>
      <tr class="oc-sortable-row is-dragging" draggable="true">
        <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Order materials"></button></td>
        <td>Order materials</td><td>User 2</td>
      </tr>
      <tr class="oc-sortable-row is-drop-after" draggable="true">
        <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Install"></button></td>
        <td>Install</td><td>User 3</td>
      </tr>
      <tr class="oc-sortable-row">
        <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Final check (locked)" disabled></button></td>
        <td>Final check</td><td>User 1</td>
      </tr>
    </tbody>
  </table>
</div>
```

React:

```tsx
import { SortableRow, Table } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Table>
      <thead><tr><th className="oc-sortable-row-grip-cell"><span className="oc-visually-hidden">Order</span></th><th>Step</th><th>Owner</th></tr></thead>
      <tbody>
        <SortableRow gripLabel="Move Measure the room">
          <td>Measure the room</td><td>User 1</td>
        </SortableRow>
        <SortableRow gripLabel="Move Order materials" dragging>
          <td>Order materials</td><td>User 2</td>
        </SortableRow>
        <SortableRow gripLabel="Move Install" drop="after">
          <td>Install</td><td>User 3</td>
        </SortableRow>
        <SortableRow gripLabel="Final check (locked)" locked>
          <td>Final check</td><td>User 1</td>
        </SortableRow>
      </tbody>
    </Table>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSortableRow, OcTable } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- Without columns OcTable takes your own rows in its default slot. -->
  <OcTable>
    <thead><tr><th class="oc-sortable-row-grip-cell"><span class="oc-visually-hidden">Order</span></th><th>Step</th><th>Owner</th></tr></thead>
    <tbody>
      <OcSortableRow grip-label="Move Measure the room">
        <td>Measure the room</td><td>User 1</td>
      </OcSortableRow>
      <OcSortableRow grip-label="Move Order materials" dragging>
        <td>Order materials</td><td>User 2</td>
      </OcSortableRow>
      <OcSortableRow grip-label="Move Install" drop="after">
        <td>Install</td><td>User 3</td>
      </OcSortableRow>
      <OcSortableRow grip-label="Final check (locked)" locked>
        <td>Final check</td><td>User 1</td>
      </OcSortableRow>
    </tbody>
  </OcTable>
</template>
```

Blade:

```blade
<x-oc::table>
    <thead><tr><th class="oc-sortable-row-grip-cell"><span class="oc-visually-hidden">Order</span></th><th>Step</th><th>Owner</th></tr></thead>
    <tbody>
        <x-oc::sortable-row grip="Move Measure the room">
            <td>Measure the room</td><td>User 1</td>
        </x-oc::sortable-row>
        <x-oc::sortable-row grip="Move Order materials" dragging>
            <td>Order materials</td><td>User 2</td>
        </x-oc::sortable-row>
        <x-oc::sortable-row grip="Move Install" drop="after">
            <td>Install</td><td>User 3</td>
        </x-oc::sortable-row>
        <x-oc::sortable-row grip="Final check (locked)" locked>
            <td>Final check</td><td>User 1</td>
        </x-oc::sortable-row>
    </tbody>
</x-oc::table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SortableRowSortableRows extends Component
{
    public array $steps = [
        ['id' => 1, 'name' => 'Measure the room', 'owner' => 'User 1', 'locked' => false],
        ['id' => 2, 'name' => 'Order materials', 'owner' => 'User 2', 'locked' => false],
        ['id' => 3, 'name' => 'Install', 'owner' => 'User 3', 'locked' => false],
        ['id' => 4, 'name' => 'Final check', 'owner' => 'User 1', 'locked' => true],
    ];

    /** Called by your drag-and-drop script with the new order of ids: $wire.reorder([2, 1, 3, 4]). */
    public function reorder(array $ids): void
    {
        $byId = array_column($this->steps, null, 'id');
        $this->steps = array_values(array_map(fn ($id) => $byId[$id], $ids));
    }

    public function render()
    {
        return view('livewire.sortable-row-sortable-rows');
    }
}

{{-- resources/views/livewire/sortable-row-sortable-rows.blade.php --}}
<div>
    <x-oc::table>
        <thead><tr><th class="oc-sortable-row-grip-cell"><span class="oc-visually-hidden">Order</span></th><th>Step</th><th>Owner</th></tr></thead>
        <tbody>
            @foreach ($steps as $step)
                <x-oc::sortable-row wire:key="step-{{ $step['id'] }}" :grip="$step['locked'] ? $step['name'].' (locked)' : 'Move '.$step['name']" :locked="$step['locked']">
                    <td>{{ $step['name'] }}</td><td>{{ $step['owner'] }}</td>
                </x-oc::sortable-row>
            @endforeach
        </tbody>
    </x-oc::table>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-table-wrap">
      <table class="oc-table">
        <thead><tr><th class="oc-sortable-row-grip-cell"><span class="oc-visually-hidden">Order</span></th><th>Step</th><th>Owner</th></tr></thead>
        <tbody>
          <tr class="oc-sortable-row" draggable="true">
            <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Measure the room"></button></td>
            <td>Measure the room</td><td>User 1</td>
          </tr>
          <tr class="oc-sortable-row is-dragging" draggable="true">
            <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Order materials"></button></td>
            <td>Order materials</td><td>User 2</td>
          </tr>
          <tr class="oc-sortable-row is-drop-after" draggable="true">
            <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Install"></button></td>
            <td>Install</td><td>User 3</td>
          </tr>
          <tr class="oc-sortable-row">
            <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Final check (locked)" disabled></button></td>
            <td>Final check</td><td>User 1</td>
          </tr>
        </tbody>
      </table>
    </div>
    """
}
```

### Keyboard pick-up

Drag and drop is not usable with a keyboard. Give the grip a key handler: Space picks the row up (`aria-pressed="true"` on the grip highlights the row), arrow keys move it, Space drops it. Announce the new position in a live region.

#### Picked up with the keyboard

HTML:

```html
<table class="oc-table">
  <tbody>
    <tr class="oc-sortable-row is-drop-before">
      <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Measure the room"></button></td>
      <td>Measure the room</td>
    </tr>
    <tr class="oc-sortable-row">
      <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Install" aria-pressed="true"></button></td>
      <td>Install (moving up)</td>
    </tr>
  </tbody>
</table>
```

React:

```tsx
import { SortableRow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <table className="oc-table">
      <tbody>
        <SortableRow gripLabel="Move Measure the room" drop="before">
          <td>Measure the room</td>
        </SortableRow>
        <SortableRow gripLabel="Move Install" grabbed>
          <td>Install (moving up)</td>
        </SortableRow>
      </tbody>
    </table>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSortableRow } from "@birdycom/omniaui-vue";
</script>

<template>
  <table class="oc-table">
    <tbody>
      <OcSortableRow grip-label="Move Measure the room" drop="before">
        <td>Measure the room</td>
      </OcSortableRow>
      <OcSortableRow grip-label="Move Install" :grabbed="true">
        <td>Install (moving up)</td>
      </OcSortableRow>
    </tbody>
  </table>
</template>
```

Blade:

```blade
<table class="oc-table">
    <tbody>
        <x-oc::sortable-row grip="Move Measure the room" drop="before">
            <td>Measure the room</td>
        </x-oc::sortable-row>
        {{-- grabbed: picked up with the keyboard (aria-pressed="true" on the grip) --}}
        <x-oc::sortable-row grip="Move Install" :grabbed="true">
            <td>Install (moving up)</td>
        </x-oc::sortable-row>
    </tbody>
</table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SortableRowPickedUpWithTheKeyboard extends Component
{
    /** @var list<string> */
    public array $tasks = ['Measure the room', 'Install'];

    /** Index of the row that is picked up with the keyboard, or null. */
    public ?int $grabbed = 1;

    public function grab(int $index): void
    {
        $this->grabbed = $this->grabbed === $index ? null : $index;
    }

    public function move(int $index, int $step): void
    {
        $to = $index + $step;
        if ($this->grabbed !== $index || ! isset($this->tasks[$to])) {
            return;
        }
        [$this->tasks[$index], $this->tasks[$to]] = [$this->tasks[$to], $this->tasks[$index]];
        $this->grabbed = $to;
    }

    public function render()
    {
        return view('livewire.sortable-row-picked-up-with-the-keyboard');
    }
}

{{-- resources/views/livewire/sortable-row-picked-up-with-the-keyboard.blade.php --}}
<table class="oc-table">
    <tbody>
        {{-- Space or a click on the grip picks a row up; the arrow keys move it; the row above it shows where it lands --}}
        @foreach ($tasks as $i => $task)
            <x-oc::sortable-row wire:key="task-{{ $task }}" :grip="'Move '.$task" :grabbed="$grabbed === $i" :drop="$grabbed === $i + 1 ? 'before' : null"
                :grip-attributes="['wire:click' => 'grab('.$i.')', 'wire:keydown.arrow-up.prevent' => 'move('.$i.', -1)', 'wire:keydown.arrow-down.prevent' => 'move('.$i.', 1)']">
                <td>{{ $task }}</td>
            </x-oc::sortable-row>
        @endforeach
    </tbody>
</table>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <table class="oc-table">
      <tbody>
        <tr class="oc-sortable-row is-drop-before">
          <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Measure the room"></button></td>
          <td>Measure the room</td>
        </tr>
        <tr class="oc-sortable-row">
          <td class="oc-sortable-row-grip-cell"><button class="oc-sortable-row-grip" type="button" aria-label="Move Install" aria-pressed="true"></button></td>
          <td>Install (moving up)</td>
        </tr>
      </tbody>
    </table>
    """
}
```

### Adding the behaviour

With native drag and drop: on `dragstart` add `.is-dragging` to the row; on `dragover` call `preventDefault()` and set `.is-drop-before` or `.is-drop-after` (top or bottom half of the target); on `drop` move the row and remove the classes. The React and Vue wrappers take `dragging` and `drop` props and pass every drag event through.

## Reference

The grip dots are a CSS gradient in `currentColor`. The drop line uses the primary token.

| Class / attribute | Description |
| --- | --- |
| `tr.oc-sortable-row[draggable="true"]` | A row that can move |
| `.is-dragging` | The row being moved (dimmed, dashed) |
| `.is-drop-before / .is-drop-after` | Drop line on the top or bottom edge of the target row |
| `td.oc-sortable-row-grip-cell` | Narrow first cell |
| `button.oc-sortable-row-grip` | Grip with six dots. `aria-pressed="true"` = picked up, `disabled` = locked |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { SortableRow } from "@birdycom/omniaui-react";
<SortableRow />
<!-- Vue -->
import { OcSortableRow } from "@birdycom/omniaui-vue";
<OcSortableRow />
<!-- Laravel Blade -->
<x-oc::sortable-row />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/sortable-row.json` (also in the npm package).

### React

#### `<SortableRow>`

`tr.oc-sortable-row[draggable]` with a `button.oc-sortable-row-grip` in the first cell.

| Prop | Type | Description |
| --- | --- | --- |
| `gripLabel` _required_ | `string` | Accessible name of the grip, e.g. "Move Install". |
| `dragging` | `boolean` | This row is being moved (`.is-dragging`). |
| `drop` | `"before" \| "after" \| null` | Show the drop line above or below this row. |
| `locked` | `boolean` | Locked row: no dragging, grip disabled. |
| `grabbed` | `boolean` | Picked up with the keyboard (grip `aria-pressed`). |
| `onGripKeyDown` | `(e: React.KeyboardEvent<HTMLButtonElement>) => void` | Keyboard handler for the grip (e.g. ArrowUp / ArrowDown to move). |
| `children` _required_ | `ReactNode` |  |

Also accepts the attributes of `HTMLAttributes<HTMLTableRowElement>`.

### Vue

#### `<OcSortableRow>`

Table row with a drag grip. Styling only: listen to @dragstart / @dragover / @drop on the component (they fall through to the <tr>) and set `dragging` / `drop` yourself. Emits `grip-keydown` for keyboard moves. Classes: tr.oc-sortable-row(.is-dragging/.is-drop-before/.is-drop-after), td.oc-sortable-row-grip-cell, button.oc-sortable-row-grip

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gripLabel` _required_ | `string` | — |  |
| `dragging` | `boolean` | — |  |
| `drop` | `'before' \| 'after' \| null` | `null` |  |
| `locked` | `boolean` | — |  |
| `grabbed` | `boolean` | `undefined` | Picked up with the keyboard (aria-pressed). Leave undefined when not used. |

| Event | Arguments |
| --- | --- |
| `grip-keydown` | e: KeyboardEvent |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::sortable-row>`

| Prop | Default |
| --- | --- |
| `grip` | `'Move row'` |
| `dragging` | `false` |
| `drop` | `null` |
| `locked` | `false` |
| `grabbed` | `null` |
| `gripAttributes` | `[]` |

## Browser support

Native drag and drop works on desktop browsers. On touch screens you need pointer events in your own code.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`draggable`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/draggable) | ✓ 4 | ✓ 12 | ✓ 2 | ✓ 5 | ✓ 12 | ✓ 18 | ✓ 4 | ✓ 4.2 | ✓ 1.0 | ✓ 14 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-sortable-row.css`. Wrappers: React `SortableRow`, Vue `OcSortableRow`, Blade `<x-oc::sortable-row>`.

- [Table](./table.md)
- [MDN: HTML Drag and Drop API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-sortable-row.css` | Styles |
| `packages/ui/snippets/sortable-row.html` | Copy-paste markup |
| `packages/react/src/components/SortableRow.tsx` / `packages/vue/src/components/OcSortableRow.vue` | Wrappers |
| `resources/views/components/sortable-row.blade.php` | Laravel: `<x-oc::sortable-row>` |
