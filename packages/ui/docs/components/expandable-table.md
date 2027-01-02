# Expandable table and toggle button

Source: https://omniaui.eu/ui/components/expandable-table (version 0.19.10)

**Show more / Show less**: a table that displays its first rows and reveals the rest with a button, plus the generic toggle button `.oc-btn--toggle` behind it. Both are pure CSS (a hidden checkbox and `:has()`). This is how every reference table on this site works. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/expandable-table.html`.

### Reference table and show more

#### Expandable table and toggle button

HTML:

```html
<div class="oc-expandable-table">
  <table class="oc-table-ref">
    <thead><tr><th>Class</th><th>Description</th></tr></thead>
    <tbody>
      <tr><td><code>.oc-btn</code></td><td>Primary button</td></tr>
      <tr><td><code>.oc-btn--secondary</code></td><td>Quiet button</td></tr>
      <tr class="oc-expandable-table__row-dimmed"><td><code>.oc-btn--outline</code></td><td>Outlined button</td></tr>
      <tr class="oc-expandable-table__row-more"><td><code>.oc-btn--ghost</code></td><td>Frameless button</td></tr>
      <tr class="oc-expandable-table__row-more"><td><code>.oc-btn--link</code></td><td>Looks like a link</td></tr>
    </tbody>
  </table>
  <div class="oc-expandable-table__wrap oc-expandable-table__wrap--full">
    <label class="oc-btn oc-btn--secondary oc-expandable-table__trigger"><input type="checkbox" class="oc-expandable-table__toggle"><span class="oc-expandable-table__more">Show more</span><span class="oc-expandable-table__less">Show less</span></label>
  </div>
</div>

<div class="oc-showmore">
  <p>Short text that is always visible.</p>
  <p class="oc-showmore__extra">Extra text that appears after pressing the button.</p>
  <label class="oc-btn oc-btn--outline oc-btn--toggle"><input type="checkbox"><span class="oc-btn-toggle__off">Show more</span><span class="oc-btn-toggle__on">Show less</span></label>
</div>
```

React:

```tsx
import { ExpandableTable, ShowMore } from "@birdycom/omniaui-react";

const columns = [
  { key: "cls", label: "Class" },
  { key: "text", label: "Description" },
];
const rows = [
  { cls: <code>.oc-btn</code>, text: "Primary button" },
  { cls: <code>.oc-btn--secondary</code>, text: "Quiet button" },
  { cls: <code>.oc-btn--outline</code>, text: "Outlined button" },
  { cls: <code>.oc-btn--ghost</code>, text: "Frameless button" },
  { cls: <code>.oc-btn--link</code>, text: "Looks like a link" },
];

export function Example() {
  return (
    <>
      {/* visible={3}: two rows, the third one faded, the rest behind "Show more" (CSS only) */}
      <ExpandableTable columns={columns} rows={rows} visible={3} />

      <ShowMore extra={<p>Extra text that appears after pressing the button.</p>}>
        <p>Short text that is always visible.</p>
      </ShowMore>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcExpandableTable, OcShowMore } from "@birdycom/omniaui-vue";

const columns = [
  { key: "cls", label: "Class" },
  { key: "text", label: "Description" },
];
const rows = [
  { cls: ".oc-btn", text: "Primary button" },
  { cls: ".oc-btn--secondary", text: "Quiet button" },
  { cls: ".oc-btn--outline", text: "Outlined button" },
  { cls: ".oc-btn--ghost", text: "Frameless button" },
  { cls: ".oc-btn--link", text: "Looks like a link" },
];
</script>

<template>
  <!-- :visible="3": two rows, the third one faded, the rest behind "Show more" (CSS only) -->
  <OcExpandableTable :columns="columns" :rows="rows" :visible="3">
    <template #cell="{ row, column }">
      <code v-if="column.key === 'cls'">{{ row.cls }}</code>
      <template v-else>{{ row[column.key] }}</template>
    </template>
  </OcExpandableTable>

  <OcShowMore>
    <p>Short text that is always visible.</p>
    <template #extra><p>Extra text that appears after pressing the button.</p></template>
  </OcShowMore>
</template>
```

Blade:

```blade
{{-- visible="3": two rows, the third one faded, the rest behind "Show more" (CSS only) --}}
<x-oc::expandable-table visible="3" :columns="['cls' => 'Class', 'text' => 'Description']" :rows="[
    ['cls' => new Illuminate\Support\HtmlString('<code>.oc-btn</code>'), 'text' => 'Primary button'],
    ['cls' => new Illuminate\Support\HtmlString('<code>.oc-btn--secondary</code>'), 'text' => 'Quiet button'],
    ['cls' => new Illuminate\Support\HtmlString('<code>.oc-btn--outline</code>'), 'text' => 'Outlined button'],
    ['cls' => new Illuminate\Support\HtmlString('<code>.oc-btn--ghost</code>'), 'text' => 'Frameless button'],
    ['cls' => new Illuminate\Support\HtmlString('<code>.oc-btn--link</code>'), 'text' => 'Looks like a link'],
]" />

<x-oc::show-more>
    <p>Short text that is always visible.</p>
    <x-slot:extra><p>Extra text that appears after pressing the button.</p></x-slot:extra>
</x-oc::show-more>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\HtmlString;
use Livewire\Component;

class ExpandableTableAndToggleButton extends Component
{
    /** @var array<string, string> class => description */
    public array $buttons = [
        '.oc-btn' => 'Primary button',
        '.oc-btn--secondary' => 'Quiet button',
        '.oc-btn--outline' => 'Outlined button',
        '.oc-btn--ghost' => 'Frameless button',
        '.oc-btn--link' => 'Looks like a link',
    ];

    public function rows(): array
    {
        return collect($this->buttons)
            ->map(fn ($text, $cls) => ['cls' => new HtmlString('<code>'.e($cls).'</code>'), 'text' => $text])
            ->values()
            ->all();
    }

    public function render()
    {
        return view('livewire.expandable-table-and-toggle-button');
    }
}

{{-- resources/views/livewire/expandable-table-and-toggle-button.blade.php --}}
<div>
    {{-- visible="3": two rows, the third one faded, the rest behind "Show more" (CSS only) --}}
    <x-oc::expandable-table visible="3" :columns="['cls' => 'Class', 'text' => 'Description']" :rows="$this->rows()" />

    <x-oc::show-more>
        <p>Short text that is always visible.</p>
        <x-slot:extra><p>Extra text that appears after pressing the button.</p></x-slot:extra>
    </x-oc::show-more>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-expandable-table">
      <table class="oc-table-ref">
        <thead><tr><th>Class</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>.oc-btn</code></td><td>Primary button</td></tr>
          <tr><td><code>.oc-btn--secondary</code></td><td>Quiet button</td></tr>
          <tr class="oc-expandable-table__row-dimmed"><td><code>.oc-btn--outline</code></td><td>Outlined button</td></tr>
          <tr class="oc-expandable-table__row-more"><td><code>.oc-btn--ghost</code></td><td>Frameless button</td></tr>
          <tr class="oc-expandable-table__row-more"><td><code>.oc-btn--link</code></td><td>Looks like a link</td></tr>
        </tbody>
      </table>
      <div class="oc-expandable-table__wrap oc-expandable-table__wrap--full">
        <label class="oc-btn oc-btn--secondary oc-expandable-table__trigger"><input type="checkbox" class="oc-expandable-table__toggle"><span class="oc-expandable-table__more">Show more</span><span class="oc-expandable-table__less">Show less</span></label>
      </div>
    </div>

    <div class="oc-showmore">
      <p>Short text that is always visible.</p>
      <p class="oc-showmore__extra">Extra text that appears after pressing the button.</p>
      <label class="oc-btn oc-btn--outline oc-btn--toggle"><input type="checkbox"><span class="oc-btn-toggle__off">Show more</span><span class="oc-btn-toggle__on">Show less</span></label>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/docs-ui.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-expandable-table` | Wrapper around the table and the toggle |
| `.oc-expandable-table__row-dimmed` | Faded last visible row |
| `.oc-expandable-table__row-more` | Rows hidden until expanded |
| `.oc-expandable-table__trigger` | The toggle label (use with `.oc-btn`) |
| `.oc-btn--toggle` | Generic checkbox toggle button; inner `.oc-btn-toggle__off / __on` |
| `.oc-showmore / .oc-showmore__extra` | Container and the content that appears |

### How it works

1. The toggle is a`label`styled as a button (`.oc-btn`) around a visually hidden checkbox. Clicking the label, or pressingSpacewhile the checkbox has focus, toggles it. A focus ring is drawn around the label.
2. The wrapper reads the state with`:has(.oc-expandable-table__toggle:checked)`: rows marked`__row-more`change from hidden to visible and the dimmed row returns to full opacity.
3. The two spans (`__more`/`__less`) swap the label text from the same state.
4. If a table has no`__row-more`rows, the button is hidden automatically.

Rule of thumb on this site: show nine rows, dim the tenth, hide the rest. With a script you can set `.is-expanded` on the wrapper instead of using the checkbox.

### Generic toggle button

`.oc-btn--toggle` is the same idea for any content: put it in a `.oc-showmore` container together with `.oc-showmore__extra` elements. Combine it with any button variant (`--outline`, `--secondary`, `--ghost`) and size. It is listed on the [Button](./button.md) page too.

### Accessibility and responsive behaviour

- The control is a native checkbox, so its checked state is exposed to assistive technology; the visible text changes between "Show more" and "Show less".
- Hidden rows use`display: none`, so they are removed from the tab order and not read until revealed.
- Wide tables scroll inside their container; the`--full`wrap stretches the button to the table width, which also makes a large touch target on phones.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ExpandableTable } from "@birdycom/omniaui-react";
<ExpandableTable />
<!-- Vue -->
import { OcExpandableTable } from "@birdycom/omniaui-vue";
<OcExpandableTable />
<!-- Laravel Blade -->
<x-oc::expandable-table />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/expandable-table.json` (also in the npm package).

### React

#### `<ExpandableTable>`

`.oc-expandable-table`: shows the first rows; "Show more" reveals the rest.

| Prop | Type | Description |
| --- | --- | --- |
| `columns` | `ExpandableTableColumn[]` | Columns of a quick table; leave out to put your own <table> (with the row classes) as children. |
| `rows` | `Array<Record<string, ReactNode>>` |  |
| `visible` | `number` | Rows shown before "Show more"; the last one is faded (default 10). |
| `tableClassName` | `string` | Class of the table (default the reference table, `oc-table-ref`). |
| `moreLabel` | `ReactNode` |  |
| `lessLabel` | `ReactNode` |  |
| `full` | `boolean` | The button spans the full width under the table (`__wrap--full`). Default true. |
| `buttonVariant` | `"secondary" \| "outline" \| "ghost"` | Button variant (default secondary). |
| `defaultOpen` | `boolean` | Start open. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcExpandableTable>`

Table that shows the first rows; "Show more" reveals the rest, CSS only (snippets/expandable-table.html). Pass columns + rows (+ visible, default 10), or your own <table> with the row classes in the default slot. Scoped slot `cell` ({ row, column }) for rich cells. Props: tableClass (default oc-table-ref), moreLabel, lessLabel, full, buttonVariant, defaultOpen.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `ExpandableTableColumn[]` | — |  |
| `rows` | `Array<Record<string, unknown>>` | `() => []` |  |
| `visible` | `number` | `10` |  |
| `tableClass` | `string` | `'oc-table-ref'` |  |
| `moreLabel` | `string` | `'Show more'` |  |
| `lessLabel` | `string` | `'Show less'` |  |
| `full` | `boolean` | `true` |  |
| `buttonVariant` | `'secondary' \| 'outline' \| 'ghost'` | `'secondary'` |  |
| `defaultOpen` | `boolean` | — |  |

| Slot |
| --- |
| `cell` |
| `default` |

#### `<OcShowMore>`

Text that is always visible (default slot) and extra text behind a "Show more" toggle button (slot `extra`), CSS only. Same markup as the .oc-showmore part of snippets/expandable-table.html. Props: moreLabel, lessLabel, buttonVariant, defaultOpen.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `moreLabel` | `string` | `'Show more'` |  |
| `lessLabel` | `string` | `'Show less'` |  |
| `buttonVariant` | `'outline' \| 'secondary' \| 'ghost'` | `'outline'` |  |
| `defaultOpen` | `boolean` | — |  |

| Slot |
| --- |
| `default` |
| `extra` |

### Blade

#### `<x-oc::expandable-table>`

| Prop | Default |
| --- | --- |
| `columns` | `[]` |
| `rows` | `[]` |
| `visible` | `10` |
| `tableClass` | `'oc-table-ref'` |
| `more` | `'Show more'` |
| `less` | `'Show less'` |
| `full` | `true` |
| `buttonVariant` | `'secondary'` |
| `open` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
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
| `packages/ui/snippets/expandable-table.html` | Copy-paste markup |
| `packages/react/src/components/ExpandableTable.tsx` / `packages/vue/src/components/OcExpandableTable.vue` | Wrappers |
| `resources/views/components/expandable-table.blade.php` | Laravel: `<x-oc::expandable-table>` |
