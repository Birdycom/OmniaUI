# Table compact

Source: https://omniaui.eu/ui/components/table-compact (version 0.19.10)

A variant of the [table](./table.md) for inside cards and side panels: small text, striped rows and no outer cell borders, because the card already gives the frame. Wrap a normal `table.oc-table` in `.oc-table-compact`. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Inside a card

Numbers use `data-numeric` from the table component. The `tfoot` row becomes a bold total. Snippet: `packages/ui/snippets/table-compact.html`.

#### Compact table in a card

HTML:

```html
<div class="oc-card w-full max-w-md">
  <div class="oc-card-header"><h3 class="oc-card-title">Materials</h3></div>
  <div class="oc-table-compact">
    <table class="oc-table">
      <thead><tr><th>Item</th><th data-numeric="">Qty</th><th data-numeric="">Price</th></tr></thead>
      <tbody>
        <tr><td>Oak worktop <span class="oc-table-compact-muted">(3 m)</span></td><td data-numeric="">1</td><td data-numeric="">€ 640.00</td></tr>
        <tr><td>Cabinet 60 cm</td><td data-numeric="">2</td><td data-numeric="">€ 380.00</td></tr>
        <tr><td>Sink</td><td data-numeric="">1</td><td data-numeric="">€ 210.00</td></tr>
        <tr><td>Tap</td><td data-numeric="">1</td><td data-numeric="">€ 95.00</td></tr>
      </tbody>
      <tfoot><tr><td colspan="2">Total</td><td data-numeric="">€ 1,325.00</td></tr></tfoot>
    </table>
  </div>
</div>
```

React:

```tsx
import { Card, CardHeader, CardTitle, TableCompact } from "@birdycom/omniaui-react";

const columns = [
  { key: "item", label: "Item" },
  { key: "qty", label: "Qty", numeric: true },
  { key: "price", label: "Price", numeric: true },
];
const rows = [
  { item: <>Oak worktop <span className="oc-table-compact-muted">(3 m)</span></>, qty: 1, price: "€ 640.00" },
  { item: "Cabinet 60 cm", qty: 2, price: "€ 380.00" },
  { item: "Sink", qty: 1, price: "€ 210.00" },
  { item: "Tap", qty: 1, price: "€ 95.00" },
];

export function Example() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader><CardTitle>Materials</CardTitle></CardHeader>
      <TableCompact columns={columns} rows={rows} footer={{ item: "Total", price: "€ 1,325.00" }} footerSpan={2} />
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard, OcTableCompact } from '@birdycom/omniaui-vue'

const columns = [
  { key: 'item', label: 'Item' },
  { key: 'qty', label: 'Qty', numeric: true },
  { key: 'price', label: 'Price', numeric: true },
]
const rows = [
  { item: 'Oak worktop', note: '(3 m)', qty: 1, price: '€ 640.00' },
  { item: 'Cabinet 60 cm', note: '', qty: 2, price: '€ 380.00' },
  { item: 'Sink', note: '', qty: 1, price: '€ 210.00' },
  { item: 'Tap', note: '', qty: 1, price: '€ 95.00' },
]
</script>

<template>
  <OcCard title="Materials" class="w-full max-w-md">
    <OcTableCompact :columns="columns" :rows="rows" :footer="{ item: 'Total', price: '€ 1,325.00' }" :footer-span="2">
      <template #cell="{ row, column }">
        <template v-if="column.key === 'item'">{{ row.item }} <span v-if="row.note" class="oc-table-compact-muted">{{ row.note }}</span></template>
        <template v-else>{{ row[column.key] }}</template>
      </template>
    </OcTableCompact>
  </OcCard>
</template>
```

Blade:

```blade
@php
    // An HtmlString cell renders as markup: the muted note after the item.
    $worktop = new Illuminate\Support\HtmlString('Oak worktop <span class="oc-table-compact-muted">(3 m)</span>');
@endphp
<x-oc::card title="Materials" class="w-full max-w-md">
    <x-oc::table-compact
        :columns="['item' => 'Item', 'qty' => ['label' => 'Qty', 'numeric' => true], 'price' => ['label' => 'Price', 'numeric' => true]]"
        :rows="[
            ['item' => $worktop, 'qty' => 1, 'price' => '€ 640.00'],
            ['item' => 'Cabinet 60 cm', 'qty' => 2, 'price' => '€ 380.00'],
            ['item' => 'Sink', 'qty' => 1, 'price' => '€ 210.00'],
            ['item' => 'Tap', 'qty' => 1, 'price' => '€ 95.00'],
        ]"
        :footer="['item' => 'Total', 'price' => '€ 1,325.00']"
        :footer-span="2"
    />
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\HtmlString;
use Livewire\Component;

class MaterialsTable extends Component
{
    /** @var list<array{item: string, note?: string, qty: int, price: float}> */
    public array $materials = [
        ['item' => 'Oak worktop', 'note' => '(3 m)', 'qty' => 1, 'price' => 640.00],
        ['item' => 'Cabinet 60 cm', 'qty' => 2, 'price' => 380.00],
        ['item' => 'Sink', 'qty' => 1, 'price' => 210.00],
        ['item' => 'Tap', 'qty' => 1, 'price' => 95.00],
    ];

    public function rows(): array
    {
        return array_map(fn ($m) => [
            'item' => isset($m['note']) ? new HtmlString(e($m['item']).' <span class="oc-table-compact-muted">'.e($m['note']).'</span>') : $m['item'],
            'qty' => $m['qty'],
            'price' => $this->euro($m['price']),
        ], $this->materials);
    }

    public function total(): string
    {
        return $this->euro(array_sum(array_column($this->materials, 'price')));
    }

    private function euro(float $amount): string
    {
        return '€ '.number_format($amount, 2);
    }

    public function render()
    {
        return view('livewire.materials-table');
    }
}

{{-- resources/views/livewire/materials-table.blade.php --}}
<div>
    <x-oc::card title="Materials" class="w-full max-w-md">
        {{-- footer-span="2": "Total" spans the Item and Qty columns --}}
        <x-oc::table-compact
            :columns="['item' => 'Item', 'qty' => ['label' => 'Qty', 'numeric' => true], 'price' => ['label' => 'Price', 'numeric' => true]]"
            :rows="$this->rows()"
            :footer="['item' => 'Total', 'price' => $this->total()]"
            :footer-span="2"
        />
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card w-full max-w-md">
      <div class="oc-card-header"><h3 class="oc-card-title">Materials</h3></div>
      <div class="oc-table-compact">
        <table class="oc-table">
          <thead><tr><th>Item</th><th data-numeric="">Qty</th><th data-numeric="">Price</th></tr></thead>
          <tbody>
            <tr><td>Oak worktop <span class="oc-table-compact-muted">(3 m)</span></td><td data-numeric="">1</td><td data-numeric="">€ 640.00</td></tr>
            <tr><td>Cabinet 60 cm</td><td data-numeric="">2</td><td data-numeric="">€ 380.00</td></tr>
            <tr><td>Sink</td><td data-numeric="">1</td><td data-numeric="">€ 210.00</td></tr>
            <tr><td>Tap</td><td data-numeric="">1</td><td data-numeric="">€ 95.00</td></tr>
          </tbody>
          <tfoot><tr><td colspan="2">Total</td><td data-numeric="">€ 1,325.00</td></tr></tfoot>
        </table>
      </div>
    </div>
    """
}
```

### Bordered and plain

`--bordered` gives the table its own frame when it is not inside a card. `--plain` removes stripes and the header background for very dense lists. A cell with `data-wrap` may wrap; all others stay on one line.

#### Bordered and plain

HTML:

```html
<div class="gap-1 grid w-full max-w-md">
  <div class="oc-table-compact oc-table-compact--bordered">
    <table class="oc-table">
      <thead><tr><th>Date</th><th data-wrap="">Note</th></tr></thead>
      <tbody><tr><td>2 Oct</td><td data-wrap="">Measured the room and agreed on the layout.</td></tr><tr><td>9 Oct</td><td data-wrap="">Quote sent.</td></tr></tbody>
    </table>
  </div>
  <div class="oc-table-compact oc-table-compact--plain">
    <table class="oc-table">
      <thead><tr><th>Key</th><th>Value</th></tr></thead>
      <tbody><tr><td>VAT</td><td>21 %</td></tr><tr><td>Currency</td><td>EUR</td></tr></tbody>
    </table>
  </div>
</div>
```

React:

```tsx
import { TableCompact } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-1 grid w-full max-w-md">
      <TableCompact
        bordered
        columns={[{ key: "date", label: "Date" }, { key: "note", label: "Note", wrap: true }]}
        rows={[{ date: "2 Oct", note: "Measured the room and agreed on the layout." }, { date: "9 Oct", note: "Quote sent." }]}
      />
      <TableCompact
        plain
        columns={[{ key: "key", label: "Key" }, { key: "value", label: "Value" }]}
        rows={[{ key: "VAT", value: "21 %" }, { key: "Currency", value: "EUR" }]}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTableCompact } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="gap-1 grid w-full max-w-md">
    <OcTableCompact
      bordered
      :columns="[{ key: 'date', label: 'Date' }, { key: 'note', label: 'Note', wrap: true }]"
      :rows="[{ date: '2 Oct', note: 'Measured the room and agreed on the layout.' }, { date: '9 Oct', note: 'Quote sent.' }]"
    />
    <OcTableCompact
      plain
      :columns="[{ key: 'key', label: 'Key' }, { key: 'value', label: 'Value' }]"
      :rows="[{ key: 'VAT', value: '21 %' }, { key: 'Currency', value: 'EUR' }]"
    />
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid w-full max-w-md">
    <x-oc::table-compact bordered
        :columns="['date' => 'Date', 'note' => ['label' => 'Note', 'wrap' => true]]"
        :rows="[['date' => '2 Oct', 'note' => 'Measured the room and agreed on the layout.'], ['date' => '9 Oct', 'note' => 'Quote sent.']]"
    />
    <x-oc::table-compact plain
        :columns="['key' => 'Key', 'value' => 'Value']"
        :rows="[['key' => 'VAT', 'value' => '21 %'], ['key' => 'Currency', 'value' => 'EUR']]"
    />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectNotes extends Component
{
    public function render()
    {
        return view('livewire.project-notes');
    }
}

{{-- resources/views/livewire/project-notes.blade.php --}}
<div class="gap-1 grid w-full max-w-md">
    <x-oc::table-compact bordered
        :columns="['date' => 'Date', 'note' => ['label' => 'Note', 'wrap' => true]]"
        :rows="[['date' => '2 Oct', 'note' => 'Measured the room and agreed on the layout.'], ['date' => '9 Oct', 'note' => 'Quote sent.']]"
    />
    <x-oc::table-compact plain
        :columns="['key' => 'Key', 'value' => 'Value']"
        :rows="[['key' => 'VAT', 'value' => '21 %'], ['key' => 'Currency', 'value' => 'EUR']]"
    />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid w-full max-w-md">
      <div class="oc-table-compact oc-table-compact--bordered">
        <table class="oc-table">
          <thead><tr><th>Date</th><th data-wrap="">Note</th></tr></thead>
          <tbody><tr><td>2 Oct</td><td data-wrap="">Measured the room and agreed on the layout.</td></tr><tr><td>9 Oct</td><td data-wrap="">Quote sent.</td></tr></tbody>
        </table>
      </div>
      <div class="oc-table-compact oc-table-compact--plain">
        <table class="oc-table">
          <thead><tr><th>Key</th><th>Value</th></tr></thead>
          <tbody><tr><td>VAT</td><td>21 %</td></tr><tr><td>Currency</td><td>EUR</td></tr></tbody>
        </table>
      </div>
    </div>
    """
}
```

## Reference

Works with the existing table extras (`data-numeric`, `aria-selected` rows, `.oc-table-sort`).

| Class / attribute | Description |
| --- | --- |
| `.oc-table-compact` | Wrapper around `table.oc-table`; scrolls sideways when needed |
| `.oc-table-compact--bordered` | Own rounded frame |
| `.oc-table-compact--plain` | No stripes, no header background |
| `[data-numeric]` / `[data-wrap]` | Right aligned numbers / cell may wrap |
| `tfoot` | Bold total row with a stronger line above |
| `.oc-table-compact-muted` | Muted secondary text in a cell |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { TableCompact } from "@birdycom/omniaui-react";
<TableCompact />
<!-- Vue -->
import { OcTableCompact } from "@birdycom/omniaui-vue";
<OcTableCompact />
<!-- Laravel Blade -->
<x-oc::table-compact />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/table-compact.json` (also in the npm package).

### React

#### `<TableCompact>`

`.oc-table-compact`: small striped table for inside cards.

| Prop | Type | Description |
| --- | --- | --- |
| `columns` | `TableCompactColumn[]` |  |
| `rows` | `Array<Record<string, ReactNode>>` |  |
| `footer` | `Record<string, ReactNode>` | Total row: one value per column key (missing keys stay empty). |
| `footerSpan` | `number` | The first footer cell spans this many columns (`colspan`), e.g. 2 for "Total" under Item + Qty. Default 1. |
| `bordered` | `boolean` |  |
| `plain` | `boolean` |  |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcTableCompact>`

Small striped table for inside cards. Pass `columns` + `rows` (+ `footer` total row), or put your own <table class="oc-table"> in the default slot. Scoped slot `cell` ({ row, column }) customises body cells. Classes: .oc-table-compact(--bordered/--plain), .oc-table-compact-muted, [data-numeric], [data-wrap]

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `TableCompactColumn[]` | — |  |
| `rows` | `Array<Record<string, unknown>>` | `() => []` |  |
| `footer` | `Record<string, unknown>` | — |  |
| `footerSpan` | `number` | `1` | The first footer cell spans this many columns (colspan), e.g. 2 for "Total" under Item + Qty. |
| `bordered` | `boolean` | — |  |
| `plain` | `boolean` | — |  |

| Slot |
| --- |
| `cell` |
| `default` |

### Blade

#### `<x-oc::table-compact>`

| Prop | Default |
| --- | --- |
| `columns` | `[]` |
| `rows` | `[]` |
| `footer` | `null` |
| `footerSpan` | `1` |
| `bordered` | `false` |
| `plain` | `false` |

## Browser support

Plain table CSS; the selectors used are supported everywhere.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-collapse`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1.1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`:is`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:is) | ✓ 88 (earlier ◐ 12) | ✓ 88 (earlier ◐ 79) | ✓ 78 (earlier ◐ 4) | ✓ 14 (earlier ◐ 9) | ✓ 74 (earlier ◐ 15) | ✓ 88 (earlier ◐ 18) | ✓ 79 (earlier ◐ 4) | ✓ 14 (earlier ◐ 9) | ✓ 15.0 (earlier ◐ 1.0) | ✓ 63 (earlier ◐ 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-table-compact.css`. Wrappers: React `TableCompact`, Vue `OcTableCompact`, Blade `<x-oc::table-compact>`.

- [Table](./table.md)
- [Card](./card.md)
- [MDN: tfoot](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tfoot)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-table-compact.css` | Styles |
| `packages/ui/snippets/table-compact.html` | Copy-paste markup |
| `packages/react/src/components/TableCompact.tsx` / `packages/vue/src/components/OcTableCompact.vue` | Wrappers |
| `resources/views/components/table-compact.blade.php` | Laravel: `<x-oc::table-compact>` |
