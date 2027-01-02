# Data table [Free + Pro](https://omniaui.eu/ui/pro)

Source: https://omniaui.eu/ui/components/data-table (version 0.19.10)

A list table for business apps. Optional type tabs with counts, one toolbar (title, settings menu, search, trash pills, table or cards), filter selects, the table in a rounded frame with rich name cells and soft row actions, and a footer with the count, rows per page and page numbers. Search, filters, sort, pages and bulk actions run in the browser; column width and row drag come with [OmniaUI Pro](./data-table.md#demo-pro). [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Article list

The complete relations screen (type tabs with colored counts, filters, rich name cells, row actions per status) is the Pro block [Relations list](https://omniaui.eu/ui/blocks/relations-list); the pieces it uses are all part of this free component and described in the reference below. Try it: search for "panel", sort Price, check a row and move it to the trash, then open Trash only. The sliders menu next to the title switches comfortable and compact rows and exports CSV. Excel, PDF and the real delete call stay in the app: listen for `oc-datatable-bulk`.

#### Articles

HTML:

```html
<div class="oc-data-table oc-data-table--max-18" id="oc-articles" data-page-size="3" data-oc-live="true">
  <div class="oc-data-table-toolbar">
    <div class="oc-data-table-heading">
      <span class="oc-data-table-title">Articles</span>
      <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" popovertarget="oc-articles-menu" aria-label="List actions" data-tooltip="List actions"><iconify-icon icon="mdi:tune-variant" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-articles-menu" popover="">
        <button class="oc-dropdown-item" type="button" data-oc-export="">Export CSV</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item" type="button" data-oc-density="comfortable">Comfortable rows</button>
        <button class="oc-dropdown-item" type="button" data-oc-density="compact">Compact rows</button>
      </div>
    </div>
    <input class="oc-input oc-data-table-search" type="search" placeholder="Search articles..." aria-label="Search articles">
    <div class="oc-filter-pills" role="group" aria-label="Trash filter">
      <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active only</button>
      <button class="oc-filter-pill" type="button" data-oc-filter="all">Including trash</button>
      <button class="oc-filter-pill" type="button" data-oc-filter="deleted">Trash only</button>
      <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archive only</button>
    </div>
    <div class="oc-data-table-view" role="group" aria-label="View">
      <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm" type="button" data-oc-view="table" aria-pressed="true" aria-label="Table"><iconify-icon icon="mdi:format-list-bulleted" aria-hidden="true"></iconify-icon></button>
      <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm" type="button" data-oc-view="grid" aria-label="Cards"><iconify-icon icon="mdi:view-grid-outline" aria-hidden="true"></iconify-icon></button>
    </div>
    <div class="oc-data-table-actions"><button class="oc-btn oc-btn--sm" type="button"><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon>New article</button></div>
    <p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p>
  </div>
  <div class="oc-data-table-bulk" hidden>
    <span data-oc-selected-count="">0 selected</span>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="export">Export selection</button>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="duplicate">Duplicate</button>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive">Move to trash</button>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="restore">Restore</button>
    <button class="oc-btn oc-btn--destructive oc-btn--sm" type="button" data-oc-bulk="delete">Delete permanently</button>
    <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button>
  </div>
  <div class="oc-data-table-frame">
    <div class="oc-data-table-scroll">
      <table class="oc-table oc-data-table-table">
        <thead>
          <tr>
            <th data-oc-col="select" class="oc-data-table-select"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
            <th data-oc-col="sku" data-hide-below="sm" data-oc-sort="text" aria-sort="ascending"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Article ID</button></span></th>
            <th data-oc-col="name" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Name</button></span></th>
            <th data-oc-col="price" data-hide-below="md" data-oc-sort="numeric" data-numeric=""><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Price</button></span></th>
            <th data-oc-col="supplier" data-hide-below="md" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Supplier</button></span></th>
            <th data-oc-col="status" data-hide-below="sm" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Status</button></span></th>
            <th data-oc-col="actions" class="w-7.5"><span class="oc-data-table-th">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          <tr data-oc-row="" data-oc-key="hinge" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Hinge"></td>
            <td data-oc-col="sku" data-hide-below="sm">SET-HINGE-1105</td>
            <td data-oc-col="name">Hinge 1105</td>
            <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="5.15">5,15</td>
            <td data-oc-col="supplier" data-hide-below="md">Supplier 1</td>
            <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="handle" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Handle"></td>
            <td data-oc-col="sku" data-hide-below="sm">SET-HANDLE-40</td>
            <td data-oc-col="name">Handle 40</td>
            <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="12.4">12,40</td>
            <td data-oc-col="supplier" data-hide-below="md">Supplier 1</td>
            <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="panel" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Panel"></td>
            <td data-oc-col="sku" data-hide-below="sm">PANEL-18-WHITE</td>
            <td data-oc-col="name">Panel 18 white</td>
            <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="28">28,00</td>
            <td data-oc-col="supplier" data-hide-below="md">Supplier 2</td>
            <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="led" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select LED"></td>
            <td data-oc-col="sku" data-hide-below="sm">LED-STRIP-2M</td>
            <td data-oc-col="name">LED strip</td>
            <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="16.9">16,90</td>
            <td data-oc-col="supplier" data-hide-below="md">Supplier 2</td>
            <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="screw" data-oc-status="deleted">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Screw"></td>
            <td data-oc-col="sku" data-hide-below="sm">SCREW-4X40</td>
            <td data-oc-col="name">Screw 4x40</td>
            <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="0.08">0,08</td>
            <td data-oc-col="supplier" data-hide-below="md">Supplier 1</td>
            <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--secondary">Deleted</span></td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="cabinet" data-oc-status="archived">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Cabinet"></td>
            <td data-oc-col="sku" data-hide-below="sm">ARCH-CABINET-60</td>
            <td data-oc-col="name">Cabinet 60</td>
            <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="240">240,00</td>
            <td data-oc-col="supplier" data-hide-below="md">Supplier 2</td>
            <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--secondary">Archived</span></td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="oc-data-table-empty" hidden>No results</p>
  </div>
  <div class="oc-data-table-footer">
    <p class="oc-data-table-summary" data-oc-summary="">Showing 1–3 of 4</p>
    <label class="oc-data-table-per-page">Rows per page
      <select class="oc-select" data-oc-page-size="" aria-label="Rows per page">
        <option value="3" selected>3</option>
        <option value="5">5</option>
        <option value="10">10</option>
        <option value="15">15</option>
      </select>
    </label>
    <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
  </div>
</div>
```

React:

```tsx
import { Badge, Button, DataTable, DataTableColumn, DataTableRow, Webicon } from "@birdycom/omniaui-react";

const articles = [
  { id: "hinge", sku: "SET-HINGE-1105", name: "Hinge 1105", price: 5.15, priceLabel: "5,15", supplier: "Supplier 1", status: "active" as const },
  { id: "handle", sku: "SET-HANDLE-40", name: "Handle 40", price: 12.40, priceLabel: "12,40", supplier: "Supplier 1", status: "active" as const },
  { id: "panel", sku: "PANEL-18-WHITE", name: "Panel 18 white", price: 28.00, priceLabel: "28,00", supplier: "Supplier 2", status: "active" as const },
  { id: "led", sku: "LED-STRIP-2M", name: "LED strip", price: 16.90, priceLabel: "16,90", supplier: "Supplier 2", status: "active" as const },
  { id: "screw", sku: "SCREW-4X40", name: "Screw 4x40", price: 0.08, priceLabel: "0,08", supplier: "Supplier 1", status: "deleted" as const },
  { id: "cabinet", sku: "ARCH-CABINET-60", name: "Cabinet 60", price: 240.00, priceLabel: "240,00", supplier: "Supplier 2", status: "archived" as const },
];

const columns: DataTableColumn[] = [
  { key: "sku", header: "Article ID", defaultSort: "ascending", hideBelow: "sm" }, // on a phone the name stays, not the code
  { key: "name", header: "Name" },
  { key: "price", header: "Price", numeric: true, hideBelow: "md" },
  { key: "supplier", header: "Supplier", hideBelow: "md" }, // hidden when the table is narrower than 32rem
  { key: "status", header: "Status", hideBelow: "sm" },
];

const rows: DataTableRow[] = articles.map((a) => ({
  key: a.id,
  status: a.status, // "active" | "deleted" | "archived"
  cells: {
    sku: a.sku,
    name: a.name,
    price: a.priceLabel,
    supplier: a.supplier,
    status:
      a.status === "active" ? (
        <Badge variant="success">Active</Badge>
      ) : a.status === "deleted" ? (
        <Badge variant="secondary">Deleted</Badge>
      ) : (
        <Badge variant="secondary">Archived</Badge>
      ),
  },
  values: {
    sku: a.sku,
    name: a.name,
    price: String(a.price),
    supplier: a.supplier,
    status: a.status === "active" ? "Active" : a.status === "deleted" ? "Deleted" : "Archived",
  },
}));

const edit = (key: string) => {
  console.log("Edit", key);
};

const runBulk = (action: string, keys: string[]) => {
  console.log("Bulk", action, keys);
};

<DataTable
  title="Articles"
  columns={columns}
  rows={rows}
  pageSize={3}
  live
  archive
  searchPlaceholder="Search articles..."
  actions={<Button size="sm"><Webicon name="mdi:plus" />New article</Button>}
  rowActions={(row) => (
    <Button variant="soft-primary" icon size="sm" aria-label="Edit" onClick={() => edit(row.key)}>
      <Webicon name="mdi:pencil-outline" />
    </Button>
  )}
  onBulk={(action, keys) => runBulk(action, keys)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcDataTable, OcButton, OcBadge, OcWebicon } from '@birdycom/omniaui-vue';

interface Article {
  id: string;
  sku: string;
  name: string;
  price: number;
  priceLabel: string;
  supplier: string;
  status: 'active' | 'deleted' | 'archived';
}

const articles: Article[] = [
  { id: 'hinge', sku: 'SET-HINGE-1105', name: 'Hinge 1105', price: 5.15, priceLabel: '5,15', supplier: 'Supplier 1', status: 'active' },
  { id: 'handle', sku: 'SET-HANDLE-40', name: 'Handle 40', price: 12.40, priceLabel: '12,40', supplier: 'Supplier 1', status: 'active' },
  { id: 'panel', sku: 'PANEL-18-WHITE', name: 'Panel 18 white', price: 28.00, priceLabel: '28,00', supplier: 'Supplier 2', status: 'active' },
  { id: 'led', sku: 'LED-STRIP-2M', name: 'LED strip', price: 16.90, priceLabel: '16,90', supplier: 'Supplier 2', status: 'active' },
  { id: 'screw', sku: 'SCREW-4X40', name: 'Screw 4x40', price: 0.08, priceLabel: '0,08', supplier: 'Supplier 1', status: 'deleted' },
  { id: 'cabinet', sku: 'ARCH-CABINET-60', name: 'Cabinet 60', price: 240.00, priceLabel: '240,00', supplier: 'Supplier 2', status: 'archived' },
];

const columns = [
  { key: 'sku', header: 'Article ID', defaultSort: 'ascending' as const, hideBelow: 'sm' as const },
  { key: 'name', header: 'Name' },
  { key: 'price', header: 'Price', numeric: true, hideBelow: 'md' as const },
  { key: 'supplier', header: 'Supplier', hideBelow: 'md' as const },
  { key: 'status', header: 'Status', hideBelow: 'sm' as const },
];

const rows = articles.map((a) => ({
  key: a.id,
  status: a.status,
  cells: {
    sku: a.sku,
    name: a.name,
    price: a.priceLabel,
    supplier: a.supplier,
    status: a.status,
  },
  values: {
    sku: a.sku,
    name: a.name,
    price: String(a.price),
    supplier: a.supplier,
    status: a.status === 'active' ? 'Active' : a.status === 'deleted' ? 'Deleted' : 'Archived',
  },
}));

const edit = (key: string) => {
  console.log('Edit', key);
};
</script>

<template>
  <OcDataTable
    title="Articles"
    :columns="columns"
    :rows="rows"
    :page-size="3"
    live
    archive
    search-placeholder="Search articles..."
  >
    <template #page-actions>
      <OcButton size="sm">
        <OcWebicon name="mdi:plus" />
        New article
      </OcButton>
    </template>

    <template #cell-status="{ row }">
      <OcBadge v-if="row.cells.status === 'active'" variant="success">Active</OcBadge>
      <OcBadge v-else-if="row.cells.status === 'deleted'" variant="secondary">Deleted</OcBadge>
      <OcBadge v-else variant="secondary">Archived</OcBadge>
    </template>

    <template #actions="{ row }">
      <OcButton
        variant="soft-primary"
        icon
        size="sm"
        aria-label="Edit"
        @click="edit(row.key)"
      >
        <OcWebicon name="mdi:pencil-outline" />
      </OcButton>
    </template>
  </OcDataTable>
</template>
```

Blade:

```blade
@php
    $columns = [
        ['key' => 'sku', 'header' => 'Article ID', 'defaultSort' => 'ascending', 'hideBelow' => 'sm'],
        ['key' => 'name', 'header' => 'Name'],
        ['key' => 'price', 'header' => 'Price', 'numeric' => true, 'hideBelow' => 'md'],
        ['key' => 'supplier', 'header' => 'Supplier', 'hideBelow' => 'md'],
        ['key' => 'status', 'header' => 'Status', 'hideBelow' => 'sm', 'badge' => ['Active' => 'success', 'Deleted' => 'secondary', 'Archived' => 'secondary']],
    ];
    $rows = [
        ['key' => 'hinge', 'status' => 'active', 'cells' => ['sku' => 'SET-HINGE-1105', 'name' => 'Hinge 1105', 'price' => '5,15', 'supplier' => 'Supplier 1', 'status' => 'Active'], 'values' => ['price' => '5.15']],
        ['key' => 'handle', 'status' => 'active', 'cells' => ['sku' => 'SET-HANDLE-40', 'name' => 'Handle 40', 'price' => '12,40', 'supplier' => 'Supplier 1', 'status' => 'Active'], 'values' => ['price' => '12.4']],
        ['key' => 'panel', 'status' => 'active', 'cells' => ['sku' => 'PANEL-18-WHITE', 'name' => 'Panel 18 white', 'price' => '28,00', 'supplier' => 'Supplier 2', 'status' => 'Active'], 'values' => ['price' => '28']],
        ['key' => 'led', 'status' => 'active', 'cells' => ['sku' => 'LED-STRIP-2M', 'name' => 'LED strip', 'price' => '16,90', 'supplier' => 'Supplier 2', 'status' => 'Active'], 'values' => ['price' => '16.9']],
        ['key' => 'screw', 'status' => 'deleted', 'cells' => ['sku' => 'SCREW-4X40', 'name' => 'Screw 4x40', 'price' => '0,08', 'supplier' => 'Supplier 1', 'status' => 'Deleted'], 'values' => ['price' => '0.08']],
        ['key' => 'cabinet', 'status' => 'archived', 'cells' => ['sku' => 'ARCH-CABINET-60', 'name' => 'Cabinet 60', 'price' => '240,00', 'supplier' => 'Supplier 2', 'status' => 'Archived'], 'values' => ['price' => '240']],
    ];
@endphp
<x-oc::data-table title="Articles" table-id="oc-articles" :columns="$columns" :rows="$rows" :page-size="3" live archive search-placeholder="Search articles...">
    <x-slot:pageActions><x-oc::button size="sm"><x-oc::webicon name="mdi:plus" />New article</x-oc::button></x-slot:pageActions>
</x-oc::data-table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ArticlesTable extends Component
{
    public array $columns = [
        ['key' => 'sku', 'header' => 'Article ID', 'defaultSort' => 'ascending', 'hideBelow' => 'sm'],
        ['key' => 'name', 'header' => 'Name'],
        ['key' => 'price', 'header' => 'Price', 'numeric' => true, 'hideBelow' => 'md'],
        ['key' => 'supplier', 'header' => 'Supplier', 'hideBelow' => 'md'],
        ['key' => 'status', 'header' => 'Status', 'hideBelow' => 'sm', 'badge' => ['Active' => 'success', 'Deleted' => 'secondary', 'Archived' => 'secondary']],
    ];

    public array $rows = [
        ['key' => 'hinge', 'status' => 'active', 'cells' => ['sku' => 'SET-HINGE-1105', 'name' => 'Hinge 1105', 'price' => '5,15', 'supplier' => 'Supplier 1', 'status' => 'Active'], 'values' => ['price' => '5.15']],
        ['key' => 'handle', 'status' => 'active', 'cells' => ['sku' => 'SET-HANDLE-40', 'name' => 'Handle 40', 'price' => '12,40', 'supplier' => 'Supplier 1', 'status' => 'Active'], 'values' => ['price' => '12.4']],
        ['key' => 'panel', 'status' => 'active', 'cells' => ['sku' => 'PANEL-18-WHITE', 'name' => 'Panel 18 white', 'price' => '28,00', 'supplier' => 'Supplier 2', 'status' => 'Active'], 'values' => ['price' => '28']],
        ['key' => 'led', 'status' => 'active', 'cells' => ['sku' => 'LED-STRIP-2M', 'name' => 'LED strip', 'price' => '16,90', 'supplier' => 'Supplier 2', 'status' => 'Active'], 'values' => ['price' => '16.9']],
        ['key' => 'screw', 'status' => 'deleted', 'cells' => ['sku' => 'SCREW-4X40', 'name' => 'Screw 4x40', 'price' => '0,08', 'supplier' => 'Supplier 1', 'status' => 'Deleted'], 'values' => ['price' => '0.08']],
        ['key' => 'cabinet', 'status' => 'archived', 'cells' => ['sku' => 'ARCH-CABINET-60', 'name' => 'Cabinet 60', 'price' => '240,00', 'supplier' => 'Supplier 2', 'status' => 'Archived'], 'values' => ['price' => '240']],
    ];

    public function render()
    {
        return view('livewire.articles-table');
    }
}

{{-- resources/views/livewire/articles-table.blade.php --}}
<x-oc::data-table title="Articles" table-id="oc-articles" :columns="$columns" :rows="$rows" :page-size="3" live archive search-placeholder="Search articles...">
    <x-slot:pageActions><x-oc::button size="sm"><x-oc::webicon name="mdi:plus" />New article</x-oc::button></x-slot:pageActions>
</x-oc::data-table>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:format-list-bulleted mdi:pencil-outline mdi:plus mdi:tune-variant mdi:view-grid-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-data-table oc-data-table--max-18" id="oc-articles" data-page-size="3" data-oc-live="true">
      <div class="oc-data-table-toolbar">
        <div class="oc-data-table-heading">
          <span class="oc-data-table-title">Articles</span>
          <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" popovertarget="oc-articles-menu" aria-label="List actions" data-tooltip="List actions">${my_app.icons.webicon("mdi:tune-variant")}</button>
          <div class="oc-dropdown-menu" id="oc-articles-menu" popover="">
            <button class="oc-dropdown-item" type="button" data-oc-export="">Export CSV</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item" type="button" data-oc-density="comfortable">Comfortable rows</button>
            <button class="oc-dropdown-item" type="button" data-oc-density="compact">Compact rows</button>
          </div>
        </div>
        <input class="oc-input oc-data-table-search" type="search" placeholder="Search articles..." aria-label="Search articles">
        <div class="oc-filter-pills" role="group" aria-label="Trash filter">
          <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active only</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="all">Including trash</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="deleted">Trash only</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archive only</button>
        </div>
        <div class="oc-data-table-view" role="group" aria-label="View">
          <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm" type="button" data-oc-view="table" aria-pressed="true" aria-label="Table">${my_app.icons.webicon("mdi:format-list-bulleted")}</button>
          <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm" type="button" data-oc-view="grid" aria-label="Cards">${my_app.icons.webicon("mdi:view-grid-outline")}</button>
        </div>
        <div class="oc-data-table-actions"><button class="oc-btn oc-btn--sm" type="button">${my_app.icons.webicon("mdi:plus")}New article</button></div>
        <p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p>
      </div>
      <div class="oc-data-table-bulk" hidden>
        <span data-oc-selected-count="">0 selected</span>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="export">Export selection</button>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="duplicate">Duplicate</button>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive">Move to trash</button>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="restore">Restore</button>
        <button class="oc-btn oc-btn--destructive oc-btn--sm" type="button" data-oc-bulk="delete">Delete permanently</button>
        <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button>
      </div>
      <div class="oc-data-table-frame">
        <div class="oc-data-table-scroll">
          <table class="oc-table oc-data-table-table">
            <thead>
              <tr>
                <th data-oc-col="select" class="oc-data-table-select"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
                <th data-oc-col="sku" data-hide-below="sm" data-oc-sort="text" aria-sort="ascending"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Article ID</button></span></th>
                <th data-oc-col="name" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Name</button></span></th>
                <th data-oc-col="price" data-hide-below="md" data-oc-sort="numeric" data-numeric=""><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Price</button></span></th>
                <th data-oc-col="supplier" data-hide-below="md" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Supplier</button></span></th>
                <th data-oc-col="status" data-hide-below="sm" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Status</button></span></th>
                <th data-oc-col="actions" class="w-7.5"><span class="oc-data-table-th">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              <tr data-oc-row="" data-oc-key="hinge" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Hinge"></td>
                <td data-oc-col="sku" data-hide-below="sm">SET-HINGE-1105</td>
                <td data-oc-col="name">Hinge 1105</td>
                <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="5.15">5,15</td>
                <td data-oc-col="supplier" data-hide-below="md">Supplier 1</td>
                <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="handle" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Handle"></td>
                <td data-oc-col="sku" data-hide-below="sm">SET-HANDLE-40</td>
                <td data-oc-col="name">Handle 40</td>
                <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="12.4">12,40</td>
                <td data-oc-col="supplier" data-hide-below="md">Supplier 1</td>
                <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="panel" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Panel"></td>
                <td data-oc-col="sku" data-hide-below="sm">PANEL-18-WHITE</td>
                <td data-oc-col="name">Panel 18 white</td>
                <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="28">28,00</td>
                <td data-oc-col="supplier" data-hide-below="md">Supplier 2</td>
                <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="led" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select LED"></td>
                <td data-oc-col="sku" data-hide-below="sm">LED-STRIP-2M</td>
                <td data-oc-col="name">LED strip</td>
                <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="16.9">16,90</td>
                <td data-oc-col="supplier" data-hide-below="md">Supplier 2</td>
                <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="screw" data-oc-status="deleted">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Screw"></td>
                <td data-oc-col="sku" data-hide-below="sm">SCREW-4X40</td>
                <td data-oc-col="name">Screw 4x40</td>
                <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="0.08">0,08</td>
                <td data-oc-col="supplier" data-hide-below="md">Supplier 1</td>
                <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--secondary">Deleted</span></td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="cabinet" data-oc-status="archived">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Cabinet"></td>
                <td data-oc-col="sku" data-hide-below="sm">ARCH-CABINET-60</td>
                <td data-oc-col="name">Cabinet 60</td>
                <td data-oc-col="price" data-hide-below="md" data-numeric="" data-oc-value="240">240,00</td>
                <td data-oc-col="supplier" data-hide-below="md">Supplier 2</td>
                <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--secondary">Archived</span></td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}</button></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="oc-data-table-empty" hidden>No results</p>
      </div>
      <div class="oc-data-table-footer">
        <p class="oc-data-table-summary" data-oc-summary="">Showing 1–3 of 4</p>
        <label class="oc-data-table-per-page">Rows per page
          <select class="oc-select" data-oc-page-size="" aria-label="Rows per page">
            <option value="3" selected>3</option>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
          </select>
        </label>
        <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
      </div>
    </div>
    """
}
```

### Version 2: bordered

A tighter look with lines between the columns: add `.oc-data-table--bordered` for a tinted header row, a line between the columns and the sort chevrons always visible; the filter select gets its icon in a zone of its own. Rows are striped in both versions (`.oc-data-table--plain` turns that off). Same script, same markup otherwise: choose the version per list. On a phone the columns do not fit next to each other: drag or scroll the table sideways and the Actions column stays on the right, with a shadow while there is more to the side.

#### Articles - bordered

HTML:

```html
<div class="oc-data-table oc-data-table--bordered" id="oc-articles-v2" data-page-size="10" data-oc-live="true">
  <div class="oc-data-table-toolbar">
    <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" popovertarget="oc-articles-v2-menu" aria-label="List actions" data-tooltip="List actions"><iconify-icon icon="mdi:tune-variant" aria-hidden="true"></iconify-icon></button>
    <div class="oc-dropdown-menu" id="oc-articles-v2-menu" popover="">
      <button class="oc-dropdown-item" type="button" data-oc-export=""><iconify-icon icon="mdi:export" aria-hidden="true"></iconify-icon>Export CSV</button>
      <button class="oc-dropdown-item" type="button" data-oc-bulk="duplicate"><iconify-icon icon="mdi:content-duplicate" aria-hidden="true"></iconify-icon>Duplicate selection</button>
      <button class="oc-dropdown-item" type="button" data-oc-bulk="archive"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon>Move selection to trash</button>
    </div>
    <input class="oc-input oc-data-table-search" type="search" placeholder="Search name or ID…" aria-label="Search articles">
    <div class="oc-filter-pills" role="group" aria-label="Trash filter">
      <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active only</button>
      <button class="oc-filter-pill" type="button" data-oc-filter="all">Including trash</button>
      <button class="oc-filter-pill" type="button" data-oc-filter="deleted">Trash only</button>
    </div>
  </div>
  <div class="oc-data-table-filters">
    <label class="oc-data-table-filter"><iconify-icon icon="mdi:filter-outline" aria-hidden="true"></iconify-icon><select class="oc-select" data-oc-col-filter="category" aria-label="Category">
      <option value="" selected>All categories</option>
      <option value="Labour">Labour</option>
      <option value="Materials">Materials</option>
      <option value="Transport">Transport</option>
    </select></label>
  </div>
  <div class="oc-data-table-bulk" hidden>
    <span data-oc-selected-count="">0 selected</span>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon>Move to trash</button>
    <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button>
  </div>
  <div class="oc-data-table-frame">
    <div class="oc-data-table-scroll">
      <table class="oc-table oc-data-table-table">
        <thead>
          <tr>
            <th data-oc-col="select" class="oc-data-table-select"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
            <th data-oc-col="sku" data-oc-sort="text" aria-sort="ascending"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Article ID</button></span></th>
            <th data-oc-col="name" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Name</button></span></th>
            <th data-oc-col="category" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Category</button></span></th>
            <th data-oc-col="sell" data-oc-sort="numeric" data-numeric=""><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Price</button></span></th>
            <th data-oc-col="actions" class="w-5 oc-table-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr data-oc-row="" data-oc-key="art-0001" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 1"></td>
            <td data-oc-col="sku"><span class="oc-data-table-code">ART-0001</span></td>
            <td data-oc-col="name">Article 1</td>
            <td data-oc-col="category">Labour</td>
            <td data-oc-col="sell" data-numeric="" data-oc-value="62.50">€ 62,50</td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 1" data-tooltip="Actions"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="art-0002" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 2"></td>
            <td data-oc-col="sku"><span class="oc-data-table-code">ART-0002</span></td>
            <td data-oc-col="name">Article 2</td>
            <td data-oc-col="category">Labour</td>
            <td data-oc-col="sell" data-numeric="" data-oc-value="300.00">€ 300,00</td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 2" data-tooltip="Actions"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="art-0003" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 3"></td>
            <td data-oc-col="sku"><span class="oc-data-table-code">ART-0003</span></td>
            <td data-oc-col="name">Article 3</td>
            <td data-oc-col="category">Labour</td>
            <td data-oc-col="sell" data-numeric="" data-oc-value="1.00">€ 1,00</td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 3" data-tooltip="Actions"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="art-0004" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 4"></td>
            <td data-oc-col="sku"><span class="oc-data-table-code">ART-0004</span></td>
            <td data-oc-col="name">Article 4</td>
            <td data-oc-col="category">Materials</td>
            <td data-oc-col="sell" data-numeric="" data-oc-value="26.95">€ 26,95</td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 4" data-tooltip="Actions"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="art-0005" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 5"></td>
            <td data-oc-col="sku"><span class="oc-data-table-code">ART-0005</span></td>
            <td data-oc-col="name">Article 5</td>
            <td data-oc-col="category">Materials</td>
            <td data-oc-col="sell" data-numeric="" data-oc-value="93.75">€ 93,75</td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 5" data-tooltip="Actions"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="art-0006" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 6"></td>
            <td data-oc-col="sku"><span class="oc-data-table-code">ART-0006</span></td>
            <td data-oc-col="name">Article 6</td>
            <td data-oc-col="category">Transport</td>
            <td data-oc-col="sell" data-numeric="" data-oc-value="75.00">€ 75,00</td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 6" data-tooltip="Actions"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button></td>
          </tr>
          <tr data-oc-row="" data-oc-key="art-0007" data-oc-status="active">
            <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 7"></td>
            <td data-oc-col="sku"><span class="oc-data-table-code">ART-0007</span></td>
            <td data-oc-col="name">Article 7</td>
            <td data-oc-col="category">Labour</td>
            <td data-oc-col="sell" data-numeric="" data-oc-value="93.75">€ 93,75</td>
            <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 7" data-tooltip="Actions"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button></td>
          </tr>
        </tbody>
      </table>
      <p class="oc-data-table-empty" hidden>No articles match these filters.</p>
    </div>
  </div>
  <div class="oc-data-table-footer">
    <p class="oc-data-table-summary" data-oc-summary="Showing {from}–{to} of {total} articles">Showing 1–7 of 7 articles</p>
    <label class="oc-data-table-per-page">Rows per page
      <select class="oc-select" data-oc-page-size="" aria-label="Rows per page">
        <option value="10" selected>10</option>
        <option value="15">15</option>
        <option value="20">20</option>
        <option value="50">50</option>
        <option value="100">100</option>
      </select>
    </label>
    <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
  </div>
</div>
```

React:

```tsx
import { Button, DataTable, Webicon } from "@birdycom/omniaui-react";
import type { DataTableColumn, DataTableRow } from "@birdycom/omniaui-react";

const articles = [
  { id: "art-0001", sku: "ART-0001", name: "Article 1", category: "Labour", price: 62.5, priceLabel: "€ 62,50" },
  { id: "art-0002", sku: "ART-0002", name: "Article 2", category: "Labour", price: 300, priceLabel: "€ 300,00" },
  { id: "art-0003", sku: "ART-0003", name: "Article 3", category: "Labour", price: 1, priceLabel: "€ 1,00" },
  { id: "art-0004", sku: "ART-0004", name: "Article 4", category: "Materials", price: 26.95, priceLabel: "€ 26,95" },
  { id: "art-0005", sku: "ART-0005", name: "Article 5", category: "Materials", price: 93.75, priceLabel: "€ 93,75" },
  { id: "art-0006", sku: "ART-0006", name: "Article 6", category: "Transport", price: 75, priceLabel: "€ 75,00" },
  { id: "art-0007", sku: "ART-0007", name: "Article 7", category: "Labour", price: 93.75, priceLabel: "€ 93,75" },
];

const columns: DataTableColumn[] = [
  { key: "sku", header: "Article ID", defaultSort: "ascending" },
  { key: "name", header: "Name" },
  { key: "category", header: "Category" },
  { key: "sell", header: "Price", numeric: true },
];

const rows: DataTableRow[] = articles.map((a) => ({
  key: a.id,
  status: "active",
  cells: { sku: <span className="oc-data-table-code">{a.sku}</span>, name: a.name, category: a.category, sell: a.priceLabel },
  values: { sku: a.sku, sell: String(a.price) },
}));

export function ArticlesBordered() {
  return (
    <DataTable
      variant="bordered"
      columns={columns}
      rows={rows}
      pageSize={10}
      live
      searchPlaceholder="Search name or ID…"
      summary="Showing {from}–{to} of {total} articles"
      labels={{ noResults: "No articles match these filters." }}
      columnFilters={[
        {
          column: "category",
          label: "Category",
          icon: <Webicon name="mdi:filter-outline" />,
          options: [
            { value: "", label: "All categories" },
            { value: "Labour", label: "Labour" },
            { value: "Materials", label: "Materials" },
            { value: "Transport", label: "Transport" },
          ],
        },
      ]}
      rowActions={(row) => (
        <Button variant="outline" icon size="sm" aria-label={`Actions for ${row.cells.name}`}>
          <Webicon name="mdi:menu" />
        </Button>
      )}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcDataTable, OcWebicon } from '@birdycom/omniaui-vue'

const articles = [
  { id: 'art-0001', sku: 'ART-0001', name: 'Article 1', category: 'Labour', price: 62.5, priceLabel: '€ 62,50' },
  { id: 'art-0002', sku: 'ART-0002', name: 'Article 2', category: 'Labour', price: 300, priceLabel: '€ 300,00' },
  { id: 'art-0003', sku: 'ART-0003', name: 'Article 3', category: 'Labour', price: 1, priceLabel: '€ 1,00' },
  { id: 'art-0004', sku: 'ART-0004', name: 'Article 4', category: 'Materials', price: 26.95, priceLabel: '€ 26,95' },
  { id: 'art-0005', sku: 'ART-0005', name: 'Article 5', category: 'Materials', price: 93.75, priceLabel: '€ 93,75' },
  { id: 'art-0006', sku: 'ART-0006', name: 'Article 6', category: 'Transport', price: 75, priceLabel: '€ 75,00' },
  { id: 'art-0007', sku: 'ART-0007', name: 'Article 7', category: 'Labour', price: 93.75, priceLabel: '€ 93,75' },
]

const columns = [
  { key: 'sku', header: 'Article ID', defaultSort: 'ascending' as const },
  { key: 'name', header: 'Name' },
  { key: 'category', header: 'Category' },
  { key: 'sell', header: 'Price', numeric: true },
]

const rows = articles.map((a) => ({
  key: a.id,
  status: 'active' as const,
  cells: { sku: a.sku, name: a.name, category: a.category, sell: a.priceLabel },
  values: { sell: String(a.price) },
}))

const columnFilters = [
  {
    column: 'category',
    label: 'Category',
    icon: 'mdi:filter-outline',
    options: [
      { value: '', label: 'All categories' },
      { value: 'Labour', label: 'Labour' },
      { value: 'Materials', label: 'Materials' },
      { value: 'Transport', label: 'Transport' },
    ],
  },
]
</script>

<template>
  <OcDataTable
    variant="bordered"
    :columns="columns"
    :rows="rows"
    :page-size="10"
    live
    search-placeholder="Search name or ID…"
    summary="Showing {from}–{to} of {total} articles"
    :labels="{ noResults: 'No articles match these filters.' }"
    :column-filters="columnFilters"
  >
    <template #cell-sku="{ row }">
      <span class="oc-data-table-code">{{ row.cells.sku }}</span>
    </template>
    <template #actions="{ row }">
      <OcButton variant="outline" icon size="sm" :aria-label="`Actions for ${row.cells.name}`">
        <OcWebicon name="mdi:menu" />
      </OcButton>
    </template>
  </OcDataTable>
</template>
```

Blade:

```blade
@php
    $columns = [
        ['key' => 'sku', 'header' => 'Article ID', 'defaultSort' => 'ascending'],
        ['key' => 'name', 'header' => 'Name'],
        ['key' => 'category', 'header' => 'Category'],
        ['key' => 'sell', 'header' => 'Price', 'numeric' => true],
    ];
    $rows = [
        ['key' => 'art-0001', 'status' => 'active', 'cells' => ['sku' => 'ART-0001', 'name' => 'Article 1', 'category' => 'Labour', 'sell' => '€ 62,50'], 'values' => ['sell' => '62.50']],
        ['key' => 'art-0002', 'status' => 'active', 'cells' => ['sku' => 'ART-0002', 'name' => 'Article 2', 'category' => 'Labour', 'sell' => '€ 300,00'], 'values' => ['sell' => '300.00']],
        ['key' => 'art-0003', 'status' => 'active', 'cells' => ['sku' => 'ART-0003', 'name' => 'Article 3', 'category' => 'Labour', 'sell' => '€ 1,00'], 'values' => ['sell' => '1.00']],
        ['key' => 'art-0004', 'status' => 'active', 'cells' => ['sku' => 'ART-0004', 'name' => 'Article 4', 'category' => 'Materials', 'sell' => '€ 26,95'], 'values' => ['sell' => '26.95']],
        ['key' => 'art-0005', 'status' => 'active', 'cells' => ['sku' => 'ART-0005', 'name' => 'Article 5', 'category' => 'Materials', 'sell' => '€ 93,75'], 'values' => ['sell' => '93.75']],
        ['key' => 'art-0006', 'status' => 'active', 'cells' => ['sku' => 'ART-0006', 'name' => 'Article 6', 'category' => 'Transport', 'sell' => '€ 75,00'], 'values' => ['sell' => '75.00']],
        ['key' => 'art-0007', 'status' => 'active', 'cells' => ['sku' => 'ART-0007', 'name' => 'Article 7', 'category' => 'Labour', 'sell' => '€ 93,75'], 'values' => ['sell' => '93.75']],
    ];
@endphp
<x-oc::data-table table-id="oc-articles-v2" variant="bordered" :columns="$columns" :rows="$rows" :page-size="10" live
    search-placeholder="Search name or ID…"
    summary="Showing {from}–{to} of {total} articles"
    :labels="['noResults' => 'No articles match these filters.']"
    :column-filters="[['column' => 'category', 'label' => 'Category', 'icon' => 'mdi:filter-outline', 'options' => ['' => 'All categories', 'Labour' => 'Labour', 'Materials' => 'Materials', 'Transport' => 'Transport']]]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ArticlesBordered extends Component
{
    public array $columns = [
        ['key' => 'sku', 'header' => 'Article ID', 'defaultSort' => 'ascending'],
        ['key' => 'name', 'header' => 'Name'],
        ['key' => 'category', 'header' => 'Category'],
        ['key' => 'sell', 'header' => 'Price', 'numeric' => true],
    ];

    public array $rows = [
        ['key' => 'art-0001', 'status' => 'active', 'cells' => ['sku' => 'ART-0001', 'name' => 'Article 1', 'category' => 'Labour', 'sell' => '€ 62,50'], 'values' => ['sell' => '62.50']],
        ['key' => 'art-0002', 'status' => 'active', 'cells' => ['sku' => 'ART-0002', 'name' => 'Article 2', 'category' => 'Labour', 'sell' => '€ 300,00'], 'values' => ['sell' => '300.00']],
        ['key' => 'art-0003', 'status' => 'active', 'cells' => ['sku' => 'ART-0003', 'name' => 'Article 3', 'category' => 'Labour', 'sell' => '€ 1,00'], 'values' => ['sell' => '1.00']],
        ['key' => 'art-0004', 'status' => 'active', 'cells' => ['sku' => 'ART-0004', 'name' => 'Article 4', 'category' => 'Materials', 'sell' => '€ 26,95'], 'values' => ['sell' => '26.95']],
        ['key' => 'art-0005', 'status' => 'active', 'cells' => ['sku' => 'ART-0005', 'name' => 'Article 5', 'category' => 'Materials', 'sell' => '€ 93,75'], 'values' => ['sell' => '93.75']],
        ['key' => 'art-0006', 'status' => 'active', 'cells' => ['sku' => 'ART-0006', 'name' => 'Article 6', 'category' => 'Transport', 'sell' => '€ 75,00'], 'values' => ['sell' => '75.00']],
        ['key' => 'art-0007', 'status' => 'active', 'cells' => ['sku' => 'ART-0007', 'name' => 'Article 7', 'category' => 'Labour', 'sell' => '€ 93,75'], 'values' => ['sell' => '93.75']],
    ];

    public function render()
    {
        return view('livewire.articles-bordered');
    }
}

{{-- resources/views/livewire/articles-bordered.blade.php --}}
<div>
    {{-- client-side list (search, sort, paging in data-table.js) fed by the component; wire:ignore keeps its state --}}
    <div wire:ignore>
        <x-oc::data-table table-id="oc-articles-v2" variant="bordered" :columns="$columns" :rows="$rows" :page-size="10" live
            search-placeholder="Search name or ID…"
            summary="Showing {from}–{to} of {total} articles"
            :labels="['noResults' => 'No articles match these filters.']"
            :column-filters="[['column' => 'category', 'label' => 'Category', 'icon' => 'mdi:filter-outline', 'options' => ['' => 'All categories', 'Labour' => 'Labour', 'Materials' => 'Materials', 'Transport' => 'Transport']]]" />
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:content-duplicate mdi:export mdi:filter-outline mdi:menu mdi:trash-can-outline mdi:tune-variant --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-data-table oc-data-table--bordered" id="oc-articles-v2" data-page-size="10" data-oc-live="true">
      <div class="oc-data-table-toolbar">
        <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" popovertarget="oc-articles-v2-menu" aria-label="List actions" data-tooltip="List actions">${my_app.icons.webicon("mdi:tune-variant")}</button>
        <div class="oc-dropdown-menu" id="oc-articles-v2-menu" popover="">
          <button class="oc-dropdown-item" type="button" data-oc-export="">${my_app.icons.webicon("mdi:export")}Export CSV</button>
          <button class="oc-dropdown-item" type="button" data-oc-bulk="duplicate">${my_app.icons.webicon("mdi:content-duplicate")}Duplicate selection</button>
          <button class="oc-dropdown-item" type="button" data-oc-bulk="archive">${my_app.icons.webicon("mdi:trash-can-outline")}Move selection to trash</button>
        </div>
        <input class="oc-input oc-data-table-search" type="search" placeholder="Search name or ID…" aria-label="Search articles">
        <div class="oc-filter-pills" role="group" aria-label="Trash filter">
          <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active only</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="all">Including trash</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="deleted">Trash only</button>
        </div>
      </div>
      <div class="oc-data-table-filters">
        <label class="oc-data-table-filter">${my_app.icons.webicon("mdi:filter-outline")}<select class="oc-select" data-oc-col-filter="category" aria-label="Category">
          <option value="" selected>All categories</option>
          <option value="Labour">Labour</option>
          <option value="Materials">Materials</option>
          <option value="Transport">Transport</option>
        </select></label>
      </div>
      <div class="oc-data-table-bulk" hidden>
        <span data-oc-selected-count="">0 selected</span>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive">${my_app.icons.webicon("mdi:trash-can-outline")}Move to trash</button>
        <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button>
      </div>
      <div class="oc-data-table-frame">
        <div class="oc-data-table-scroll">
          <table class="oc-table oc-data-table-table">
            <thead>
              <tr>
                <th data-oc-col="select" class="oc-data-table-select"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
                <th data-oc-col="sku" data-oc-sort="text" aria-sort="ascending"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Article ID</button></span></th>
                <th data-oc-col="name" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Name</button></span></th>
                <th data-oc-col="category" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Category</button></span></th>
                <th data-oc-col="sell" data-oc-sort="numeric" data-numeric=""><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Price</button></span></th>
                <th data-oc-col="actions" class="w-5 oc-table-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr data-oc-row="" data-oc-key="art-0001" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 1"></td>
                <td data-oc-col="sku"><span class="oc-data-table-code">ART-0001</span></td>
                <td data-oc-col="name">Article 1</td>
                <td data-oc-col="category">Labour</td>
                <td data-oc-col="sell" data-numeric="" data-oc-value="62.50">€ 62,50</td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 1" data-tooltip="Actions">${my_app.icons.webicon("mdi:menu")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="art-0002" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 2"></td>
                <td data-oc-col="sku"><span class="oc-data-table-code">ART-0002</span></td>
                <td data-oc-col="name">Article 2</td>
                <td data-oc-col="category">Labour</td>
                <td data-oc-col="sell" data-numeric="" data-oc-value="300.00">€ 300,00</td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 2" data-tooltip="Actions">${my_app.icons.webicon("mdi:menu")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="art-0003" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 3"></td>
                <td data-oc-col="sku"><span class="oc-data-table-code">ART-0003</span></td>
                <td data-oc-col="name">Article 3</td>
                <td data-oc-col="category">Labour</td>
                <td data-oc-col="sell" data-numeric="" data-oc-value="1.00">€ 1,00</td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 3" data-tooltip="Actions">${my_app.icons.webicon("mdi:menu")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="art-0004" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 4"></td>
                <td data-oc-col="sku"><span class="oc-data-table-code">ART-0004</span></td>
                <td data-oc-col="name">Article 4</td>
                <td data-oc-col="category">Materials</td>
                <td data-oc-col="sell" data-numeric="" data-oc-value="26.95">€ 26,95</td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 4" data-tooltip="Actions">${my_app.icons.webicon("mdi:menu")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="art-0005" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 5"></td>
                <td data-oc-col="sku"><span class="oc-data-table-code">ART-0005</span></td>
                <td data-oc-col="name">Article 5</td>
                <td data-oc-col="category">Materials</td>
                <td data-oc-col="sell" data-numeric="" data-oc-value="93.75">€ 93,75</td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 5" data-tooltip="Actions">${my_app.icons.webicon("mdi:menu")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="art-0006" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 6"></td>
                <td data-oc-col="sku"><span class="oc-data-table-code">ART-0006</span></td>
                <td data-oc-col="name">Article 6</td>
                <td data-oc-col="category">Transport</td>
                <td data-oc-col="sell" data-numeric="" data-oc-value="75.00">€ 75,00</td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 6" data-tooltip="Actions">${my_app.icons.webicon("mdi:menu")}</button></td>
              </tr>
              <tr data-oc-row="" data-oc-key="art-0007" data-oc-status="active">
                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Article 7"></td>
                <td data-oc-col="sku"><span class="oc-data-table-code">ART-0007</span></td>
                <td data-oc-col="name">Article 7</td>
                <td data-oc-col="category">Labour</td>
                <td data-oc-col="sell" data-numeric="" data-oc-value="93.75">€ 93,75</td>
                <td data-oc-col="actions"><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Actions for Article 7" data-tooltip="Actions">${my_app.icons.webicon("mdi:menu")}</button></td>
              </tr>
            </tbody>
          </table>
          <p class="oc-data-table-empty" hidden>No articles match these filters.</p>
        </div>
      </div>
      <div class="oc-data-table-footer">
        <p class="oc-data-table-summary" data-oc-summary="Showing {from}–{to} of {total} articles">Showing 1–7 of 7 articles</p>
        <label class="oc-data-table-per-page">Rows per page
          <select class="oc-select" data-oc-page-size="" aria-label="Rows per page">
            <option value="10" selected>10</option>
            <option value="15">15</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </label>
        <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
      </div>
    </div>
    """
}
```

### Pro: column widths and row drag

With [OmniaUI Pro](https://omniaui.eu/ui/pro) (`data-table-pro.js` next to the free script): drag the edge of a column header to set its width, remembered per table id, and **Reset column widths** clears it; drag a row by its grip to change the order (the table fires `oc-datatable-reorder` with the new order of the keys). The column chooser in the actions header is the Pro [Column menu](./column-menu.md).

#### Data table - column widths and row drag (Pro) Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Save the new row order

After a drop the table fires `oc-datatable-reorder` with `{ keys }`: the row keys in the new order. The wrappers pass it on: `onReorder(keys, { key, server })` in React and `@reorder` in Vue. In server mode (`server`) the script does not move the row itself; the event then also carries `key` (the dragged row) and `server: true`, so you save the order and render the rows again. Blade and Livewire listen with Alpine on the window (the event bubbles). The drag itself needs [OmniaUI Pro](https://omniaui.eu/ui/pro) (`data-table-pro.js`) and `draggable`.

```html
<!-- React -->
<DataTable title="Quote lines" draggable columns={columns} rows={rows}
  onReorder={(keys, { server }) => { saveOrder(keys); if (server) reload(); }} />

<!-- Vue -->
<OcDataTable title="Quote lines" draggable :columns="columns" :rows="rows" @reorder="(keys) => saveOrder(keys)" />

<!-- Laravel Blade / Livewire (Alpine) -->
<div x-data @oc-datatable-reorder.window="$wire.saveOrder($event.detail.keys)">
    <x-oc::data-table title="Quote lines" draggable :columns="$columns" :rows="$rows" />
</div>
```

### Your own bulk actions and column widths

The selection bar has export, duplicate, move to trash, restore, delete and clear. `bulkActions` adds your own buttons (before "Clear") or changes the built-in ones: the same `key` replaces that button's label, icon or tone, `hidden` leaves it out. Each action takes `key`, `label`, an optional webicon `icon`, a `tone` (`outline`, `primary`, `destructive`, `ghost`) and `disabled`. A click fires `oc-datatable-bulk` with that key and the selected row keys: React `onBulk(action, keys)`, Vue `@bulk`, Blade/Livewire with Alpine. A column takes a `width` and a `minWidth` ("8rem", "20%") on its header; `truncate` keeps working inside it. Check a row below: "Send reminder" sits next to the built-in buttons, duplicate and restore are left out.

#### Data table - own bulk action, column widths

HTML:

```html
<div class="oc-data-table" id="oc-dt-bulk" data-page-size="0" data-oc-live="true" data-oc-no-grid=""><div class="oc-data-table-toolbar"><div class="oc-data-table-heading"><span class="oc-data-table-title">Invoices</span><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" popovertarget="oc-dt-bulk-menu" aria-label="List actions" data-tooltip="List actions"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 13c-1.86 0-3.41 1.28-3.86 3H2v2h2.14c.45 1.72 2 3 3.86 3s3.41-1.28 3.86-3H22v-2H11.86c-.45-1.72-2-3-3.86-3m0 6c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2M19.86 6c-.45-1.72-2-3-3.86-3s-3.41 1.28-3.86 3H2v2h10.14c.45 1.72 2 3 3.86 3s3.41-1.28 3.86-3H22V6zM16 9c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2" /></svg></button><div class="oc-dropdown-menu" id="oc-dt-bulk-menu" popover="auto"><button class="oc-dropdown-item" type="button" data-oc-export="">Export CSV</button><button class="oc-dropdown-item" type="button" data-oc-bulk="duplicate">Duplicate selection</button><button class="oc-dropdown-item" type="button" data-oc-bulk="archive">Move selection to trash</button><div class="oc-dropdown-separator"></div><button class="oc-dropdown-item" type="button" data-oc-density="comfortable">Comfortable rows</button><button class="oc-dropdown-item" type="button" data-oc-density="compact">Compact rows</button></div></div><input class="oc-input oc-data-table-search" type="search" placeholder="Search..." aria-label="Search Invoices"><p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p></div><div class="oc-data-table-bulk" hidden><span data-oc-selected-count="">0 selected</span><button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="export">Export selection</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive">Move to trash</button><button class="oc-btn oc-btn--destructive oc-btn--sm" type="button" data-oc-bulk="delete">Delete permanently</button><button class="oc-btn oc-btn--sm" type="button" data-oc-bulk="remind"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zm-2 0l-8 5l-8-5zm0 12H4V8l8 5l8-5z" /></svg>Send reminder</button><button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button></div><div class="oc-data-table-frame"><div class="oc-data-table-scroll"><table class="oc-table oc-data-table-table"><thead><tr><th data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th><th data-oc-col="number" data-oc-sort="text" class="w-8"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Number</button></span></th><th data-oc-col="name" data-oc-sort="text" class="min-w-12"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Customer</button></span></th><th data-oc-col="amount" data-oc-sort="numeric" data-numeric="" class="w-7"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Amount</button></span></th><th data-oc-col="actions"><span class="oc-data-table-th">Actions</span></th></tr></thead><tbody><tr data-oc-row="" data-oc-key="1" data-oc-status="active"><td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Company 1 with a long trading name"></td><td data-oc-col="number">INV-1001</td><td data-oc-col="name"><span class="oc-data-table-truncate oc-tooltip oc-data-table-truncate--16" data-tooltip="Company 1 with a long trading name">Company 1 with a long trading name</span></td><td data-oc-col="amount" data-numeric="">1 250,00</td><td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit 1" data-tooltip="Edit"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button></div></td></tr><tr data-oc-row="" data-oc-key="2" data-oc-status="active"><td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Company 2"></td><td data-oc-col="number">INV-1002</td><td data-oc-col="name"><span class="oc-data-table-truncate oc-tooltip oc-data-table-truncate--16" data-tooltip="Company 2">Company 2</span></td><td data-oc-col="amount" data-numeric="">830,50</td><td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit 2" data-tooltip="Edit"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button></div></td></tr><tr data-oc-row="" data-oc-key="3" data-oc-status="active"><td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Customer 1"></td><td data-oc-col="number">INV-1003</td><td data-oc-col="name"><span class="oc-data-table-truncate oc-tooltip oc-data-table-truncate--16" data-tooltip="Customer 1">Customer 1</span></td><td data-oc-col="amount" data-numeric="">99,00</td><td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit 3" data-tooltip="Edit"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button></div></td></tr></tbody></table></div><p class="oc-data-table-empty" hidden>No results</p></div><div class="oc-data-table-footer"><p class="oc-data-table-summary" data-oc-summary=""></p></div></div>
```

React:

```tsx
import { DataTable } from "@birdycom/omniaui-react";
import type { DataTableColumn, DataTableRow } from "@birdycom/omniaui-react";

const columns: DataTableColumn[] = [
  { key: "number", header: "Number", width: "8rem" },
  { key: "name", header: "Customer", minWidth: "12rem", truncate: "16rem" },
  { key: "amount", header: "Amount", numeric: true, width: "7rem" },
];
const rows: DataTableRow[] = [
  { key: "1", cells: { number: "INV-1001", name: "Company 1 with a long trading name", amount: "1 250,00" } },
  { key: "2", cells: { number: "INV-1002", name: "Company 2", amount: "830,50" } },
  { key: "3", cells: { number: "INV-1003", name: "Customer 1", amount: "99,00" } },
];

export function Example() {
  return (
    <DataTable title="Invoices" columns={columns} rows={rows} view={false} filters={false} bulk
      bulkActions={[
        { key: "remind", label: "Send reminder", icon: "mdi:email-outline", tone: "primary" },
        { key: "duplicate", label: "Duplicate", hidden: true },
        { key: "restore", label: "Restore", hidden: true },
      ]}
      onBulk={(action, keys) => { if (action === "remind") console.log("remind", keys); }} />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDataTable } from '@birdycom/omniaui-vue'
import type { DataTableBulkAction, DataTableColumn, DataTableRow } from '@birdycom/omniaui-vue'

const columns: DataTableColumn[] = [
  { key: 'number', header: 'Number', width: '8rem' },
  { key: 'name', header: 'Customer', minWidth: '12rem', truncate: '16rem' },
  { key: 'amount', header: 'Amount', numeric: true, width: '7rem' },
]
const rows: DataTableRow[] = [
  { key: '1', cells: { number: 'INV-1001', name: 'Company 1 with a long trading name', amount: '1 250,00' } },
  { key: '2', cells: { number: 'INV-1002', name: 'Company 2', amount: '830,50' } },
  { key: '3', cells: { number: 'INV-1003', name: 'Customer 1', amount: '99,00' } },
]
const bulkActions: DataTableBulkAction[] = [
  { key: 'remind', label: 'Send reminder', icon: 'mdi:email-outline', tone: 'primary' },
  { key: 'duplicate', label: 'Duplicate', hidden: true },
  { key: 'restore', label: 'Restore', hidden: true },
]
function onBulk(action: string, keys: string[]) {
  if (action === 'remind') console.log('remind', keys)
}
</script>

<template>
  <OcDataTable title="Invoices" :columns="columns" :rows="rows" :view="false" :filters="false" bulk :bulk-actions="bulkActions" @bulk="onBulk" />
</template>
```

Blade:

```blade
<x-oc::data-table title="Invoices" table-id="oc-dt-bulk" :view="false" :filters="false" :bulk="true"
    :columns="[
        ['key' => 'number', 'header' => 'Number', 'width' => '8rem'],
        ['key' => 'name', 'header' => 'Customer', 'minWidth' => '12rem', 'truncate' => '16rem'],
        ['key' => 'amount', 'header' => 'Amount', 'numeric' => true, 'width' => '7rem'],
    ]"
    :rows="[
        ['key' => '1', 'status' => 'active', 'cells' => ['number' => 'INV-1001', 'name' => 'Company 1 with a long trading name', 'amount' => '1 250,00']],
        ['key' => '2', 'status' => 'active', 'cells' => ['number' => 'INV-1002', 'name' => 'Company 2', 'amount' => '830,50']],
        ['key' => '3', 'status' => 'active', 'cells' => ['number' => 'INV-1003', 'name' => 'Customer 1', 'amount' => '99,00']],
    ]"
    :bulk-actions="[
        ['key' => 'remind', 'label' => 'Send reminder', 'icon' => 'mdi:email-outline', 'tone' => 'primary'],
        ['key' => 'duplicate', 'hidden' => true],
        ['key' => 'restore', 'hidden' => true],
    ]" />

{{-- the click fires oc-datatable-bulk { action: 'remind', keys } on the table --}}
<script>
    document.getElementById('oc-dt-bulk').addEventListener('oc-datatable-bulk', (e) => {
        if (e.detail.action === 'remind') console.log('remind', e.detail.keys);
    });
</script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceList extends Component
{
    public array $rows = [
        ['key' => '1', 'status' => 'active', 'cells' => ['number' => 'INV-1001', 'name' => 'Company 1 with a long trading name', 'amount' => '1 250,00']],
        ['key' => '2', 'status' => 'active', 'cells' => ['number' => 'INV-1002', 'name' => 'Company 2', 'amount' => '830,50']],
        ['key' => '3', 'status' => 'active', 'cells' => ['number' => 'INV-1003', 'name' => 'Customer 1', 'amount' => '99,00']],
    ];

    public function remind(array $keys): void
    {
        // send a reminder for every selected invoice
    }

    public function render()
    {
        return view('livewire.invoice-list');
    }
}

{{-- resources/views/livewire/invoice-list.blade.php --}}
<div x-data @oc-datatable-bulk="if ($event.detail.action === 'remind') $wire.remind($event.detail.keys)">
    <x-oc::data-table
        title="Invoices"
        table-id="oc-dt-bulk"
        :view="false"
        :filters="false"
        :bulk="true"
        :rows="$rows"
        :columns="[
            ['key' => 'number', 'header' => 'Number', 'width' => '8rem'],
            ['key' => 'name', 'header' => 'Customer', 'minWidth' => '12rem', 'truncate' => '16rem'],
            ['key' => 'amount', 'header' => 'Amount', 'numeric' => true, 'width' => '7rem'],
        ]"
        :bulk-actions="[
            ['key' => 'remind', 'label' => 'Send reminder', 'icon' => 'mdi:email-outline', 'tone' => 'primary'],
            ['key' => 'duplicate', 'hidden' => true],
            ['key' => 'restore', 'hidden' => true],
        ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-data-table" id="oc-dt-bulk" data-page-size="0" data-oc-live="true" data-oc-no-grid=""><div class="oc-data-table-toolbar"><div class="oc-data-table-heading"><span class="oc-data-table-title">Invoices</span><button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" popovertarget="oc-dt-bulk-menu" aria-label="List actions" data-tooltip="List actions"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 13c-1.86 0-3.41 1.28-3.86 3H2v2h2.14c.45 1.72 2 3 3.86 3s3.41-1.28 3.86-3H22v-2H11.86c-.45-1.72-2-3-3.86-3m0 6c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2M19.86 6c-.45-1.72-2-3-3.86-3s-3.41 1.28-3.86 3H2v2h10.14c.45 1.72 2 3 3.86 3s3.41-1.28 3.86-3H22V6zM16 9c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2" /></svg></button><div class="oc-dropdown-menu" id="oc-dt-bulk-menu" popover="auto"><button class="oc-dropdown-item" type="button" data-oc-export="">Export CSV</button><button class="oc-dropdown-item" type="button" data-oc-bulk="duplicate">Duplicate selection</button><button class="oc-dropdown-item" type="button" data-oc-bulk="archive">Move selection to trash</button><div class="oc-dropdown-separator"></div><button class="oc-dropdown-item" type="button" data-oc-density="comfortable">Comfortable rows</button><button class="oc-dropdown-item" type="button" data-oc-density="compact">Compact rows</button></div></div><input class="oc-input oc-data-table-search" type="search" placeholder="Search..." aria-label="Search Invoices"><p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p></div><div class="oc-data-table-bulk" hidden><span data-oc-selected-count="">0 selected</span><button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="export">Export selection</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive">Move to trash</button><button class="oc-btn oc-btn--destructive oc-btn--sm" type="button" data-oc-bulk="delete">Delete permanently</button><button class="oc-btn oc-btn--sm" type="button" data-oc-bulk="remind"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zm-2 0l-8 5l-8-5zm0 12H4V8l8 5l8-5z" /></svg>Send reminder</button><button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button></div><div class="oc-data-table-frame"><div class="oc-data-table-scroll"><table class="oc-table oc-data-table-table"><thead><tr><th data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th><th data-oc-col="number" data-oc-sort="text" class="w-8"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Number</button></span></th><th data-oc-col="name" data-oc-sort="text" class="min-w-12"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Customer</button></span></th><th data-oc-col="amount" data-oc-sort="numeric" data-numeric="" class="w-7"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Amount</button></span></th><th data-oc-col="actions"><span class="oc-data-table-th">Actions</span></th></tr></thead><tbody><tr data-oc-row="" data-oc-key="1" data-oc-status="active"><td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Company 1 with a long trading name"></td><td data-oc-col="number">INV-1001</td><td data-oc-col="name"><span class="oc-data-table-truncate oc-tooltip oc-data-table-truncate--16" data-tooltip="Company 1 with a long trading name">Company 1 with a long trading name</span></td><td data-oc-col="amount" data-numeric="">1 250,00</td><td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit 1" data-tooltip="Edit"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button></div></td></tr><tr data-oc-row="" data-oc-key="2" data-oc-status="active"><td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Company 2"></td><td data-oc-col="number">INV-1002</td><td data-oc-col="name"><span class="oc-data-table-truncate oc-tooltip oc-data-table-truncate--16" data-tooltip="Company 2">Company 2</span></td><td data-oc-col="amount" data-numeric="">830,50</td><td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit 2" data-tooltip="Edit"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button></div></td></tr><tr data-oc-row="" data-oc-key="3" data-oc-status="active"><td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Customer 1"></td><td data-oc-col="number">INV-1003</td><td data-oc-col="name"><span class="oc-data-table-truncate oc-tooltip oc-data-table-truncate--16" data-tooltip="Customer 1">Customer 1</span></td><td data-oc-col="amount" data-numeric="">99,00</td><td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Edit 3" data-tooltip="Edit"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button></div></td></tr></tbody></table></div><p class="oc-data-table-empty" hidden>No results</p></div><div class="oc-data-table-footer"><p class="oc-data-table-summary" data-oc-summary=""></p></div></div>
    """
}
```

### Your language, and only what a list needs

The demo below is in Dutch on purpose: it shows a list of games with every label translated through the `labels` prop. Every text of the table can be translated with `labels` (React, Vue, Blade): give any subset, the rest stays English. The texts the script writes itself (the pager, "3 selected", the sort line and the summary) go to `data-oc-labels` on the root as JSON; the components do that for you. A plain list does not need everything: `filters={false}` drops the trash pills and the selection actions (`bulk` on its own too), `view={false}` drops the table / cards switch (`data-oc-no-grid`), and `pagination={false}` shows every row on one page (`data-page-size="0"`). On paper only the table is printed: no toolbar, pager, checkboxes or actions, and no row breaks over two pages. Sort a column: the line under the toolbar is in Dutch too.

#### Data table - labels in Dutch (labels prop) and a plain list

HTML:

```html
<div class="oc-data-table" id="oc-games-nl" data-page-size="0" data-oc-no-grid data-oc-labels='{"summary":"{total} spellen","sortedBy":"Gesorteerd op {label}, {dir}","ascending":"oplopend","descending":"aflopend"}'>
  <div class="oc-data-table-toolbar">
    <div class="oc-data-table-heading">
      <span class="oc-data-table-title">Spellen</span>
      <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" popovertarget="oc-games-nl-menu" aria-label="Lijstacties" data-tooltip="Lijstacties"><iconify-icon icon="mdi:tune-variant" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-games-nl-menu" popover="">
        <button class="oc-dropdown-item" type="button" data-oc-export="">CSV exporteren</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item" type="button" data-oc-density="comfortable">Ruime rijen</button>
        <button class="oc-dropdown-item" type="button" data-oc-density="compact">Compacte rijen</button>
      </div>
    </div>
    <input class="oc-input oc-data-table-search" type="search" placeholder="Zoeken..." aria-label="Spellen zoeken">
    <p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p>
  </div>
  <div class="oc-data-table-frame">
    <div class="oc-data-table-scroll">
      <table class="oc-table oc-data-table-table">
        <thead>
          <tr>
            <th data-oc-col="name" data-oc-sort="text" aria-sort="ascending"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Naam</button></span></th>
            <th data-oc-col="date" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Datum</button></span></th>
            <th data-oc-col="players" data-hide-below="sm" data-oc-sort="numeric" data-numeric=""><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Spelers</button></span></th>
            <th data-oc-col="actions"><span class="oc-data-table-th">Acties</span></th>
          </tr>
        </thead>
        <tbody>
          <tr data-oc-row="" data-oc-key="g1" data-oc-status="active">
            <td data-oc-col="name">Route 1</td>
            <td data-oc-col="date" data-oc-value="2026-11-08">08/11/2026</td>
            <td data-oc-col="players" data-hide-below="sm" data-numeric="">42</td>
            <td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Route 1 bewerken" data-tooltip="Bewerken"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></div></td>
          </tr>
          <tr data-oc-row="" data-oc-key="g2" data-oc-status="active">
            <td data-oc-col="name">Route 2</td>
            <td data-oc-col="date" data-oc-value="2026-11-15">15/11/2026</td>
            <td data-oc-col="players" data-hide-below="sm" data-numeric="">18</td>
            <td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Route 2 bewerken" data-tooltip="Bewerken"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></div></td>
          </tr>
          <tr data-oc-row="" data-oc-key="g3" data-oc-status="active">
            <td data-oc-col="name">Route 3</td>
            <td data-oc-col="date" data-oc-value="2026-11-22">22/11/2026</td>
            <td data-oc-col="players" data-hide-below="sm" data-numeric="">27</td>
            <td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Route 3 bewerken" data-tooltip="Bewerken"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></div></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="oc-data-table-empty" hidden>Geen resultaten</p>
  </div>
  <div class="oc-data-table-footer">
    <p class="oc-data-table-summary" data-oc-summary="{total} spellen"></p>
  </div>
</div>
```

React:

```tsx
import { DataTable } from "@birdycom/omniaui-react";

const columns = [
  { key: "name", header: "Naam", defaultSort: "ascending" as const },
  { key: "date", header: "Datum" },
  { key: "players", header: "Spelers", numeric: true, hideBelow: "sm" as const },
];

const rows = [
  {
    key: "g1",
    status: "active" as const,
    cells: { name: "Route 1", date: "08/11/2026", players: "42" },
    values: { date: "2026-11-08" },
  },
  {
    key: "g2",
    status: "active" as const,
    cells: { name: "Route 2", date: "15/11/2026", players: "18" },
    values: { date: "2026-11-15" },
  },
  {
    key: "g3",
    status: "active" as const,
    cells: { name: "Route 3", date: "22/11/2026", players: "27" },
    values: { date: "2026-11-22" },
  },
];

<DataTable
  title="Spellen"
  columns={columns}
  rows={rows}
  filters={false}
  view={false}
  pagination={false}
  selectable={false}
  searchPlaceholder="Zoeken..."
  labels={{
    listActions: "Lijstacties",
    exportCsv: "CSV exporteren",
    comfortable: "Ruime rijen",
    compact: "Compacte rijen",
    search: "{name} zoeken",
    actions: "Acties",
    edit: "{name} bewerken",
    noResults: "Geen resultaten",
    summary: "{total} spellen",
    sortedBy: "Gesorteerd op {label}, {dir}",
    ascending: "oplopend",
    descending: "aflopend",
  }}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcDataTable } from "@birdycom/omniaui-vue";

const columns = [
  { key: "name", header: "Naam", defaultSort: "ascending" as const },
  { key: "date", header: "Datum" },
  { key: "players", header: "Spelers", numeric: true, hideBelow: "sm" as const },
];

const rows = [
  {
    key: "g1",
    status: "active" as const,
    cells: { name: "Route 1", date: "08/11/2026", players: "42" },
    values: { date: "2026-11-08" },
  },
  {
    key: "g2",
    status: "active" as const,
    cells: { name: "Route 2", date: "15/11/2026", players: "18" },
    values: { date: "2026-11-15" },
  },
  {
    key: "g3",
    status: "active" as const,
    cells: { name: "Route 3", date: "22/11/2026", players: "27" },
    values: { date: "2026-11-22" },
  },
];
</script>

<template>
  <OcDataTable
    title="Spellen"
    :columns="columns"
    :rows="rows"
    :filters="false"
    :view="false"
    :pagination="false"
    :selectable="false"
    search-placeholder="Zoeken..."
    :labels="{
      listActions: 'Lijstacties',
      exportCsv: 'CSV exporteren',
      comfortable: 'Ruime rijen',
      compact: 'Compacte rijen',
      search: '{name} zoeken',
      actions: 'Acties',
      edit: '{name} bewerken',
      noResults: 'Geen resultaten',
      summary: '{total} spellen',
      sortedBy: 'Gesorteerd op {label}, {dir}',
      ascending: 'oplopend',
      descending: 'aflopend',
    }"
  />
</template>
```

Blade:

```blade
@php
    $columns = [
        ['key' => 'name', 'header' => 'Naam', 'defaultSort' => 'ascending'],
        ['key' => 'date', 'header' => 'Datum'],
        ['key' => 'players', 'header' => 'Spelers', 'numeric' => true, 'hideBelow' => 'sm'],
    ];
    $rows = [
        ['key' => 'g1', 'status' => 'active', 'cells' => ['name' => 'Route 1', 'date' => '08/11/2026', 'players' => '42'], 'values' => ['date' => '2026-11-08']],
        ['key' => 'g2', 'status' => 'active', 'cells' => ['name' => 'Route 2', 'date' => '15/11/2026', 'players' => '18'], 'values' => ['date' => '2026-11-15']],
        ['key' => 'g3', 'status' => 'active', 'cells' => ['name' => 'Route 3', 'date' => '22/11/2026', 'players' => '27'], 'values' => ['date' => '2026-11-22']],
    ];
@endphp
<x-oc::data-table title="Spellen" table-id="oc-games-nl" :columns="$columns" :rows="$rows" :filters="false" :view="false" :pagination="false" :selectable="false"
    search-placeholder="Zoeken..."
    :labels="[
        'listActions' => 'Lijstacties', 'exportCsv' => 'CSV exporteren', 'comfortable' => 'Ruime rijen', 'compact' => 'Compacte rijen',
        'search' => '{name} zoeken', 'actions' => 'Acties', 'edit' => '{name} bewerken', 'noResults' => 'Geen resultaten',
        'summary' => '{total} spellen', 'sortedBy' => 'Gesorteerd op {label}, {dir}', 'ascending' => 'oplopend', 'descending' => 'aflopend',
    ]" />
{{-- in an app: :labels="__('datatable')" with lang/nl/datatable.php returning these texts --}}
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

// Client-side list fed by the component. On a server-side table (extends Omniacss\Livewire\DataTable), return the texts
// from labels() (e.g. ['actions' => 'Acties', 'rowsPerPage' => 'Rijen per pagina']) and the table look from variant() ('striped', 'compact').
class GamesList extends Component
{
    /** @var list<array{key: string, name: string, date: string, shown: string, players: int}> */
    public array $games = [
        ['key' => 'g1', 'name' => 'Route 1', 'date' => '2026-11-08', 'shown' => '08/11/2026', 'players' => 42],
        ['key' => 'g2', 'name' => 'Route 2', 'date' => '2026-11-15', 'shown' => '15/11/2026', 'players' => 18],
        ['key' => 'g3', 'name' => 'Route 3', 'date' => '2026-11-22', 'shown' => '22/11/2026', 'players' => 27],
    ];

    /** @return list<array<string, mixed>> */
    public function rows(): array
    {
        return collect($this->games)->map(fn ($g) => [
            'key' => $g['key'],
            'cells' => ['name' => $g['name'], 'date' => $g['shown'], 'players' => $g['players']],
            'values' => ['date' => $g['date']],
            'href' => url('/games/'.$g['key']),
        ])->all();
    }

    public function render()
    {
        return view('livewire.games-list');
    }
}

{{-- resources/views/livewire/games-list.blade.php --}}
<div>
    <div wire:ignore>
        <x-oc::data-table title="Spellen" table-id="oc-games-nl" :page-size="0" :rows="$this->rows()"
            :columns="[
                ['key' => 'name', 'header' => 'Naam', 'defaultSort' => 'ascending'],
                ['key' => 'date', 'header' => 'Datum'],
                ['key' => 'players', 'header' => 'Spelers', 'numeric' => true, 'hideBelow' => 'sm'],
            ]"
            :filters="false" :view="false" :pagination="false" :selectable="false"
            search-placeholder="Zoeken..."
            :labels="[
                'listActions' => 'Lijstacties', 'exportCsv' => 'CSV exporteren', 'comfortable' => 'Ruime rijen', 'compact' => 'Compacte rijen',
                'search' => '{name} zoeken', 'actions' => 'Acties', 'edit' => '{name} bewerken', 'noResults' => 'Geen resultaten',
                'summary' => '{total} spellen', 'sortedBy' => 'Gesorteerd op {label}, {dir}', 'ascending' => 'oplopend', 'descending' => 'aflopend',
            ]" />
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:pencil-outline mdi:tune-variant --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-data-table" id="oc-games-nl" data-page-size="0" data-oc-no-grid data-oc-labels='{"summary":"{total} spellen","sortedBy":"Gesorteerd op {label}, {dir}","ascending":"oplopend","descending":"aflopend"}'>
      <div class="oc-data-table-toolbar">
        <div class="oc-data-table-heading">
          <span class="oc-data-table-title">Spellen</span>
          <button class="oc-btn oc-btn--outline oc-btn--icon oc-btn--sm oc-tooltip" type="button" popovertarget="oc-games-nl-menu" aria-label="Lijstacties" data-tooltip="Lijstacties">${my_app.icons.webicon("mdi:tune-variant")}</button>
          <div class="oc-dropdown-menu" id="oc-games-nl-menu" popover="">
            <button class="oc-dropdown-item" type="button" data-oc-export="">CSV exporteren</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item" type="button" data-oc-density="comfortable">Ruime rijen</button>
            <button class="oc-dropdown-item" type="button" data-oc-density="compact">Compacte rijen</button>
          </div>
        </div>
        <input class="oc-input oc-data-table-search" type="search" placeholder="Zoeken..." aria-label="Spellen zoeken">
        <p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p>
      </div>
      <div class="oc-data-table-frame">
        <div class="oc-data-table-scroll">
          <table class="oc-table oc-data-table-table">
            <thead>
              <tr>
                <th data-oc-col="name" data-oc-sort="text" aria-sort="ascending"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Naam</button></span></th>
                <th data-oc-col="date" data-oc-sort="text"><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Datum</button></span></th>
                <th data-oc-col="players" data-hide-below="sm" data-oc-sort="numeric" data-numeric=""><span class="oc-data-table-th"><button class="oc-table-sort" type="button">Spelers</button></span></th>
                <th data-oc-col="actions"><span class="oc-data-table-th">Acties</span></th>
              </tr>
            </thead>
            <tbody>
              <tr data-oc-row="" data-oc-key="g1" data-oc-status="active">
                <td data-oc-col="name">Route 1</td>
                <td data-oc-col="date" data-oc-value="2026-11-08">08/11/2026</td>
                <td data-oc-col="players" data-hide-below="sm" data-numeric="">42</td>
                <td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Route 1 bewerken" data-tooltip="Bewerken">${my_app.icons.webicon("mdi:pencil-outline")}</button></div></td>
              </tr>
              <tr data-oc-row="" data-oc-key="g2" data-oc-status="active">
                <td data-oc-col="name">Route 2</td>
                <td data-oc-col="date" data-oc-value="2026-11-15">15/11/2026</td>
                <td data-oc-col="players" data-hide-below="sm" data-numeric="">18</td>
                <td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Route 2 bewerken" data-tooltip="Bewerken">${my_app.icons.webicon("mdi:pencil-outline")}</button></div></td>
              </tr>
              <tr data-oc-row="" data-oc-key="g3" data-oc-status="active">
                <td data-oc-col="name">Route 3</td>
                <td data-oc-col="date" data-oc-value="2026-11-22">22/11/2026</td>
                <td data-oc-col="players" data-hide-below="sm" data-numeric="">27</td>
                <td data-oc-col="actions"><div class="gap-0.3 flex justify-flex-end"><button class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" type="button" aria-label="Route 3 bewerken" data-tooltip="Bewerken">${my_app.icons.webicon("mdi:pencil-outline")}</button></div></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="oc-data-table-empty" hidden>Geen resultaten</p>
      </div>
      <div class="oc-data-table-footer">
        <p class="oc-data-table-summary" data-oc-summary="{total} spellen"></p>
      </div>
    </div>
    """
}
```

### Server-driven

For a large list the server does the work: `server` (`data-oc-server="true"`) means the rows are the current page and the table does not filter, sort or slice them. Every control asks for a new page instead: sort, search (after `searchDelay`, 300 ms), the trash pills, the column filters, the pager and rows per page fire `oc-datatable-query` with the whole query, and React and Vue turn that into callbacks (`onSortChange`, `onPageChange` …, or `onQueryChange` for one fetch). `total` drives the pager and the count, `loading` shows skeleton rows, the selection is kept over pages (`selectedKeys`), and `visibleColumns` adds a free column chooser. Drop late answers: only the newest request may fill the table. Try it: the demo has a fake API with a short delay.

#### Data table - server-driven

HTML:

```html
<div class="oc-data-table" id="oc-articles-server" data-page-size="5" data-oc-server="true" data-oc-total="0" data-oc-current-page="1" data-oc-no-grid="" aria-busy="true">
  <div class="oc-data-table-toolbar">
    <div class="oc-data-table-heading"> <span class="oc-data-table-title">Articles</span> </div>
    <input class="oc-input oc-data-table-search" type="search" placeholder="Search name, article ID or supplier..." aria-label="Search Articles">
    <div class="oc-filter-pills" role="group" aria-label="Trash filter">
      <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active only</button>
      <button class="oc-filter-pill" type="button" data-oc-filter="all">Including trash</button>
      <button class="oc-filter-pill" type="button" data-oc-filter="deleted">Trash only</button>
      <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archive only</button>
    </div>
    <p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p>
  </div>
  <div class="oc-dropdown-menu oc-data-table-colpick" id="oc-articles-server-colpick" popover="auto">
    <p class="oc-data-table-colpick-title">Columns</p>
    <label class="oc-dropdown-item">
      <input type="checkbox" data-oc-visible-col="name" checked disabled>
      Name
    </label>
    <label class="oc-dropdown-item">
      <input type="checkbox" data-oc-visible-col="sku" checked>
      Article ID
    </label>
    <label class="oc-dropdown-item"><input type="checkbox" data-oc-visible-col="price" checked=""> Price</label>
    <label class="oc-dropdown-item">
      <input type="checkbox" data-oc-visible-col="supplier" checked>
      Supplier
    </label>
  </div>
  <div class="oc-data-table-bulk" hidden>
    <span data-oc-selected-count="">0 selected</span>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive">Move to trash</button>
    <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button>
  </div>
  <div class="oc-data-table-frame">
    <div class="oc-data-table-scroll">
      <table class="oc-table oc-data-table-table">
        <thead>
          <tr>
            <th data-oc-col="select">
              <input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all">
            </th>
            <th data-oc-col="name" data-oc-sort="text">
              <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Name</button></span>
            </th>
            <th data-oc-col="sku" data-oc-sort="text" data-hide-below="sm">
              <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Article ID</button></span>
            </th>
            <th data-oc-col="price" data-oc-sort="numeric" data-numeric="" data-hide-below="md">
              <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Price</button></span>
            </th>
            <th data-oc-col="supplier" data-oc-sort="text" data-hide-below="sm">
              <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Supplier</button></span>
            </th>
            <th data-oc-col="actions">
              <span class="oc-data-table-th">
                Actions
                <button class="oc-btn oc-btn--plain oc-data-table-columns-btn oc-tooltip" type="button" popovertarget="oc-articles-server-colpick" aria-label="Columns" data-tooltip="Columns">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 5v13h17V5zm10 2v9h-3V7zM6 7h3v9H6zm13 9h-3V7h3z"></path></svg>
                </button>
              </span>
            </th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
    <p class="oc-data-table-empty" hidden="">No articles match.</p>
  </div>
  <div class="oc-data-table-footer">
    <p class="oc-data-table-summary" data-oc-summary=""></p>
    <label class="oc-data-table-per-page">
      Rows per page
      <select class="oc-select" data-oc-page-size="" aria-label="Rows per page">
        <option value="5" selected="">5</option>
        <option value="10">10</option>
        <option value="20">20</option>
      </select>
    </label>
    <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
  </div>
</div>
```

React:

```tsx
import { useEffect, useState } from "react";
import { DataTable, type DataTableColumn, type DataTableRow, type DataTableSort, type DataTableTrashed } from "@birdycom/omniaui-react";

type Article = { id: number; name: string; sku: string; price: number; supplier: string; status: "active" | "deleted" | "archived" };

const columns: DataTableColumn[] = [
  { key: "name", header: "Name", hideable: false },
  { key: "sku", header: "Article ID", hideBelow: "sm" },
  { key: "price", header: "Price", numeric: true, hideBelow: "md" },
  { key: "supplier", header: "Supplier", hideBelow: "sm" },
];
const toRow = (a: Article): DataTableRow => ({
  key: `art-${a.id}`,
  status: a.status,
  cells: { name: a.name, sku: a.sku, price: a.price.toFixed(2), supplier: a.supplier },
});

export function Example() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sort, setSort] = useState<DataTableSort | null>(null);
  const [search, setSearch] = useState("");
  const [trashed, setTrashed] = useState<DataTableTrashed>("active");
  const [visible, setVisible] = useState(["name", "sku", "price", "supplier"]);
  const [selected, setSelected] = useState<string[]>([]);
  const [data, setData] = useState<{ rows: DataTableRow[]; total: number }>({ rows: [], total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let current = true; // a newer request replaces this one: its late answer is ignored
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), per: String(pageSize), q: search, trashed, sort: sort?.key ?? "", dir: sort?.dir ?? "asc" });
    fetch(`/api/articles?${params}`)
      .then((res) => res.json())
      .then((json: { data: Article[]; total: number }) => {
        if (!current) return;
        setData({ rows: json.data.map(toRow), total: json.total });
        setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [page, pageSize, sort, search, trashed]);

  // Sort, search, trash and page size also ask for page 1 (onPageChange).
  return (
    <DataTable
      id="articles"
      title="Articles"
      server
      columns={columns}
      rows={data.rows}
      total={data.total}
      loading={loading}
      page={page}
      onPageChange={setPage}
      pageSize={pageSize}
      onPageSizeChange={setPageSize}
      sort={sort}
      onSortChange={setSort}
      search={search}
      onSearchChange={setSearch}
      trashed={trashed}
      onTrashedChange={setTrashed}
      visibleColumns={visible}
      onVisibleColumnsChange={setVisible}
      selectedKeys={selected}
      onSelectionChange={setSelected}
      searchPlaceholder="Search name, article ID or supplier..."
      emptyState="No articles match."
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref, watch } from 'vue'
import { OcDataTable, type DataTableColumn, type DataTableRow, type DataTableSort, type DataTableTrashed } from '@birdycom/omniaui-vue'

type Article = { id: number; name: string; sku: string; price: number; supplier: string; status: 'active' | 'deleted' | 'archived' }

const columns: DataTableColumn[] = [
  { key: 'name', header: 'Name', hideable: false },
  { key: 'sku', header: 'Article ID', hideBelow: 'sm' },
  { key: 'price', header: 'Price', numeric: true, hideBelow: 'md' },
  { key: 'supplier', header: 'Supplier', hideBelow: 'sm' },
]
const page = ref(1)
const pageSize = ref(5)
const sort = ref<DataTableSort | null>(null)
const search = ref('')
const trashed = ref<DataTableTrashed>('active')
const visible = ref(['name', 'sku', 'price', 'supplier'])
const selected = ref<string[]>([])
const rows = ref<DataTableRow[]>([])
const total = ref(0)
const loading = ref(true)
let ticket = 0

watch([page, pageSize, sort, search, trashed], async () => {
  const mine = ++ticket
  loading.value = true
  const params = new URLSearchParams({ page: String(page.value), per: String(pageSize.value), q: search.value, trashed: trashed.value, sort: sort.value?.key ?? '', dir: sort.value?.dir ?? 'asc' })
  const json: { data: Article[]; total: number } = await fetch(`/api/articles?${params}`).then((res) => res.json())
  if (mine !== ticket) return // a newer request is on its way: drop this late answer
  rows.value = json.data.map((a) => ({ key: `art-${a.id}`, status: a.status, cells: { name: a.name, sku: a.sku, price: a.price.toFixed(2), supplier: a.supplier } }))
  total.value = json.total
  loading.value = false
}, { immediate: true })
</script>

<template>
  <!-- Sort, search, trash and page size also ask for page 1 (update:page). -->
  <OcDataTable
    table-id="articles"
    title="Articles"
    server
    :columns="columns"
    :rows="rows"
    :total="total"
    :loading="loading"
    v-model:page="page"
    v-model:page-size="pageSize"
    v-model:sort="sort"
    v-model:search="search"
    v-model:trashed="trashed"
    v-model:visible-columns="visible"
    v-model:selected-keys="selected"
    search-placeholder="Search name, article ID or supplier..."
  >
    <template #empty>No articles match.</template>
  </OcDataTable>
</template>
```

Blade:

```blade
{{-- Controller: $paginator = Article::query()->…->paginate($request->integer('per', 5));
     $rows = the current page as rows (key, status, cells), $total = $paginator->total(). --}}
@php
    $columns = [
        ['key' => 'name', 'header' => 'Name', 'hideable' => false],
        ['key' => 'sku', 'header' => 'Article ID', 'hideBelow' => 'sm'],
        ['key' => 'price', 'header' => 'Price', 'numeric' => true, 'hideBelow' => 'md'],
        ['key' => 'supplier', 'header' => 'Supplier', 'hideBelow' => 'sm'],
    ];
@endphp
<x-oc::data-table
    table-id="articles"
    title="Articles"
    server
    search-placeholder="Search name, article ID or supplier..."
    :labels="['noResults' => 'No articles match.']"
    :total="$total ?? count($rows)"
    :page="request()->integer('page', 1)"
    :page-size="request()->integer('per', 5)"
    :sort="request('sort') ? ['key' => request('sort'), 'dir' => request('dir', 'asc')] : null"
    :trashed="request('trashed', 'active')"
    :search="request('q')"
    :columns="$columns"
    :rows="$rows"
/>
<script type="module">
    // The simplest server loop: the table asks, the page reloads with the new query string.
    // (Or fetch the rows and call updateDataTable, as in the HTML tab.)
    document.getElementById('articles').addEventListener('oc-datatable-query', ({ detail: q }) => {
        const url = new URL(location.href);
        for (const [key, value] of Object.entries({ page: q.page, per: q.pageSize, q: q.search, trashed: q.trashed, sort: q.sort ?? '', dir: q.dir })) {
            if (value === '' || value === null) url.searchParams.delete(key);
            else url.searchParams.set(key, value);
        }
        location.assign(url);
    });
</script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Database\Eloquent\Builder as EloquentBuilder;
use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\DB;
use Omniacss\Livewire\DataTable;

// Livewire is server-driven already: search, sort and pages run in the query. 0.17.0 adds the trash pills
// ($trashed, ?trashed= in the URL), the column chooser ($hidden) and skeleton rows while a request runs.
class ArticlesServerTable extends DataTable
{
    protected function title(): ?string
    {
        return 'Articles';
    }

    protected function columns(): array
    {
        return [
            'name' => ['label' => 'Name', 'hideable' => false],
            'sku' => ['label' => 'Article ID', 'hideBelow' => 'sm'],
            'price' => ['label' => 'Price', 'numeric' => true, 'searchable' => false, 'hideBelow' => 'md'],
            'supplier' => ['label' => 'Supplier', 'hideBelow' => 'sm'],
        ];
    }

    protected function query(): Builder
    {
        return DB::table('articles');
    }

    // A model with SoftDeletes gets active / including trash / trash only by itself. Here: an archive status column.
    protected function trashedOptions(): array
    {
        return ['active', 'all', 'archived'];
    }

    protected function applyTrashed(EloquentBuilder|Builder $query): EloquentBuilder|Builder
    {
        return match ($this->trashed) {
            'archived' => $query->where('status', 'Archived'),
            'all' => $query,
            default => $query->where('status', '!=', 'Archived'),
        };
    }

    protected function columnChooser(): bool
    {
        return true;
    }
}

{{-- resources/views/livewire/articles-server-table.blade.php --}}
<div class="oc-data-table" id="oc-articles-server" data-page-size="5" data-oc-server="true" data-oc-total="0" data-oc-current-page="1" data-oc-no-grid="" aria-busy="true">
    <div class="oc-data-table-toolbar">
        <div class="oc-data-table-heading">
            <span class="oc-data-table-title">Articles</span>
        </div>
        <input class="oc-input oc-data-table-search" type="search" placeholder="Search name, article ID or supplier..." aria-label="Search Articles">
        <div class="oc-filter-pills" role="group" aria-label="Trash filter">
            <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active only</button>
            <button class="oc-filter-pill" type="button" data-oc-filter="all">Including trash</button>
            <button class="oc-filter-pill" type="button" data-oc-filter="deleted">Trash only</button>
            <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archive only</button>
        </div>
        <p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p>
    </div>
    <div class="oc-dropdown-menu oc-data-table-colpick" id="oc-articles-server-colpick" popover="auto">
        <p class="oc-data-table-colpick-title">Columns</p>
        <label class="oc-dropdown-item">
            <input type="checkbox" data-oc-visible-col="name" checked disabled>
            Name
        </label>
        <label class="oc-dropdown-item">
            <input type="checkbox" data-oc-visible-col="sku" checked>
            Article ID
        </label>
        <label class="oc-dropdown-item"><input type="checkbox" data-oc-visible-col="price" checked=""> Price</label>
        <label class="oc-dropdown-item">
            <input type="checkbox" data-oc-visible-col="supplier" checked>
            Supplier
        </label>
    </div>
    <div class="oc-data-table-bulk" hidden>
        <span data-oc-selected-count="">0 selected</span>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive">Move to trash</button>
        <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button>
    </div>
    <div class="oc-data-table-frame">
        <div class="oc-data-table-scroll">
            <table class="oc-table oc-data-table-table">
                <thead>
                    <tr>
                        <th data-oc-col="select">
                            <input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all">
                        </th>
                        <th data-oc-col="name" data-oc-sort="text">
                            <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Name</button></span>
                        </th>
                        <th data-oc-col="sku" data-oc-sort="text" data-hide-below="sm">
                            <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Article ID</button></span>
                        </th>
                        <th data-oc-col="price" data-oc-sort="numeric" data-numeric="" data-hide-below="md">
                            <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Price</button></span>
                        </th>
                        <th data-oc-col="supplier" data-oc-sort="text" data-hide-below="sm">
                            <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Supplier</button></span>
                        </th>
                        <th data-oc-col="actions">
                            <span class="oc-data-table-th">
                                Actions
                                <button class="oc-btn oc-btn--plain oc-data-table-columns-btn oc-tooltip" type="button" popovertarget="oc-articles-server-colpick" aria-label="Columns" data-tooltip="Columns">
                                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 5v13h17V5zm10 2v9h-3V7zM6 7h3v9H6zm13 9h-3V7h3z"></path></svg>
                                </button>
                            </span>
                        </th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
        </div>
        <p class="oc-data-table-empty" hidden="">No articles match.</p>
    </div>
    <div class="oc-data-table-footer">
        <p class="oc-data-table-summary" data-oc-summary=""></p>
        <label class="oc-data-table-per-page">
            Rows per page
            <select class="oc-select" data-oc-page-size="" aria-label="Rows per page">
                <option value="5" selected="">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
            </select>
        </label>
        <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-data-table" id="oc-articles-server" data-page-size="5" data-oc-server="true" data-oc-total="0" data-oc-current-page="1" data-oc-no-grid="" aria-busy="true">
      <div class="oc-data-table-toolbar">
        <div class="oc-data-table-heading"> <span class="oc-data-table-title">Articles</span> </div>
        <input class="oc-input oc-data-table-search" type="search" placeholder="Search name, article ID or supplier..." aria-label="Search Articles">
        <div class="oc-filter-pills" role="group" aria-label="Trash filter">
          <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active only</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="all">Including trash</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="deleted">Trash only</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archive only</button>
        </div>
        <p class="oc-data-table-sort-summary" data-oc-sort-summary="" role="status"></p>
      </div>
      <div class="oc-dropdown-menu oc-data-table-colpick" id="oc-articles-server-colpick" popover="auto">
        <p class="oc-data-table-colpick-title">Columns</p>
        <label class="oc-dropdown-item">
          <input type="checkbox" data-oc-visible-col="name" checked disabled>
          Name
        </label>
        <label class="oc-dropdown-item">
          <input type="checkbox" data-oc-visible-col="sku" checked>
          Article ID
        </label>
        <label class="oc-dropdown-item"><input type="checkbox" data-oc-visible-col="price" checked=""> Price</label>
        <label class="oc-dropdown-item">
          <input type="checkbox" data-oc-visible-col="supplier" checked>
          Supplier
        </label>
      </div>
      <div class="oc-data-table-bulk" hidden>
        <span data-oc-selected-count="">0 selected</span>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="archive">Move to trash</button>
        <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button" data-oc-bulk="clear">Clear</button>
      </div>
      <div class="oc-data-table-frame">
        <div class="oc-data-table-scroll">
          <table class="oc-table oc-data-table-table">
            <thead>
              <tr>
                <th data-oc-col="select">
                  <input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all">
                </th>
                <th data-oc-col="name" data-oc-sort="text">
                  <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Name</button></span>
                </th>
                <th data-oc-col="sku" data-oc-sort="text" data-hide-below="sm">
                  <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Article ID</button></span>
                </th>
                <th data-oc-col="price" data-oc-sort="numeric" data-numeric="" data-hide-below="md">
                  <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Price</button></span>
                </th>
                <th data-oc-col="supplier" data-oc-sort="text" data-hide-below="sm">
                  <span class="oc-data-table-th"><button class="oc-table-sort" type="button">Supplier</button></span>
                </th>
                <th data-oc-col="actions">
                  <span class="oc-data-table-th">
                    Actions
                    <button class="oc-btn oc-btn--plain oc-data-table-columns-btn oc-tooltip" type="button" popovertarget="oc-articles-server-colpick" aria-label="Columns" data-tooltip="Columns">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 5v13h17V5zm10 2v9h-3V7zM6 7h3v9H6zm13 9h-3V7h3z"></path></svg>
                    </button>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody></tbody>
          </table>
        </div>
        <p class="oc-data-table-empty" hidden="">No articles match.</p>
      </div>
      <div class="oc-data-table-footer">
        <p class="oc-data-table-summary" data-oc-summary=""></p>
        <label class="oc-data-table-per-page">
          Rows per page
          <select class="oc-select" data-oc-page-size="" aria-label="Rows per page">
            <option value="5" selected="">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </label>
        <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
      </div>
    </div>
    """
}
```

## Reference

Put `.oc-data-table` around the toolbar, the table and the footer. Load `data-table.js` once. The script wires every table on the page. Plain HTML or Blade: `npx omniaui copy-js data-table` puts it in `public/js/oc-data-table.js`, which starts on its own from `<script type="module">`.

| Piece | What it does |
| --- | --- |
| `.oc-data-table--bordered` | Version 2: tinted header row, lines between the columns, sort chevrons always visible, the filter icon in its own zone. |
| `.oc-data-table--plain` | No stripes (rows are striped by default, in both versions). |
| `th[aria-sort]` | The column sorted when the page opens (`ascending` or `descending`); the sorted column shows a sort icon and a bold label. |
| `.oc-data-table-code` | Monospace cell for article numbers and other codes. |
| `.oc-data-table-search` | Filters rows as you type. Enter fires `oc-datatable-search` (barcode scanners). |
| `[data-oc-filter]` | Active only, including trash, trash only, archive only. Reads `data-oc-status` on the row. In the toolbar the chosen pill is filled. |
| `[data-oc-col-filter]` | Filters one column: on a `<select>` (its value) or on tab buttons with `data-oc-value` (`aria-selected` marks the chosen tab). A row passes when that cell's `data-oc-value` (or text) equals the value; `""` means all. |
| `.oc-data-table-tabs` + `.oc-data-table-tab-count` | Tabs above the toolbar (All, Customers, Companies …) with an icon and a count; the chosen tab is in the primary color. |
| `.oc-data-table-filters` / `.oc-data-table-filter` | Row of filter selects with a leading webicon. `data-oc-filters-toggle` on a button shows or hides the row. |
| `.oc-data-table-columns-btn` (Pro) | The column chooser in the actions header: a large plain icon that opens the `.oc-column-menu` ("Reset column widths" on top, then the columns). The sliders button next to the title opens the list actions (export, duplicate, trash, row density). Every control is 2rem high, also rows per page and the pager. |
| `.oc-data-table-tab-count--success` / `--info` / `--warning` | A tab count in the color of its type, the same tone as the type badge in the table. |
| `.oc-data-table-name` | Name cell: `.oc-avatar`, `.oc-data-table-name-line` (name + badge) and `.oc-data-table-name-sub` (VAT number, e-mail). Cards reuse it as their title. |
| `.oc-data-table-truncate` | One line with an ellipsis at `--oc-data-table-truncate` (18rem); put the full text in `title`. Cells stay on one line and the frame scrolls sideways; `td.oc-data-table-wrap` lets a cell wrap. |
| `[data-hide-below="sm \| md \| lg"]` | On a `th` and its `td`s: hides that column when the table is narrower than 24, 32 or 48rem (the wrappers: `hideBelow` on a column). The rest stays readable on a phone instead of scrolling sideways. |
| `.oc-data-table-count[data-count]` | A count button (projects, invoices); muted while `data-count="0"`. |
| `.oc-table-sort` | Sorts the column. Numeric columns use `data-oc-sort="numeric"` and `data-oc-value`. |
| `[data-oc-page-size]` / `[data-oc-pager]` | Rows per page and the numbered pager. The count is `[data-oc-summary]`; give it a template to translate it: `data-oc-summary="Toont {from} t/m {to} van {total} resultaten"`. |
| `.oc-column-menu` | OmniaUI Pro ([Column menu](./column-menu.md)): show or hide columns; the checkbox `data-col` is the column number. |
| `.oc-data-table-resize` | OmniaUI Pro: with `data-table-pro.js`, drag to set the column width (remembered per table id; `[data-oc-reset-widths]` clears it). |
| `.oc-sortable-row-grip` | OmniaUI Pro: with `data-table-pro.js`, drag a row by the grip (fires `oc-datatable-reorder` { keys }; in server mode also `key` and `server: true`, and the row stays put until you render again). React `onReorder`, Vue `@reorder` . |
| `[data-oc-view]` | `table` or `grid`. Cards are built from the rows on the current page: the name cell as title, the other visible columns as label and value, and the row actions. |
| `[data-oc-density]` | `comfortable` or `compact` (tighter rows). |
| `[data-oc-bulk]` | `export`, `duplicate`, `archive`, `restore`, `delete`, `clear`, or any key of your own. Fires `oc-datatable-bulk` with that key and the selected keys. The wrappers: `bulkActions` / `bulk-actions` . |
| `th[style="width / min-width"]` | A column width: `width` and `minWidth` on a column in React, Vue and Blade (Blade also `min-width`). |
| `[data-oc-export]` / `[data-oc-import]` | Download the filtered rows as CSV, or pick a file (`oc-datatable-import`). The wrappers only offer import with `importable`; the demos on this page have none. |
| `[data-oc-row-action]` + `data-oc-when` | Per-row `restore` or `delete` (fires `oc-datatable-row` with the action and the key). Put `data-oc-when="active"` on edit/view and `data-oc-when="deleted"` on restore/delete: each row shows the buttons of its status, also in the cards. |
| `data-oc-href` | Click the row to open that URL. Clicks on buttons and inputs stay on the control. Ctrl-click opens a new tab. |
| `data-oc-live="true"` | The demo updates rows in the page. Leave it off in an app and handle the event yourself. |
| `data-oc-server="true"` | Server mode: the rows are the current page (no local filter, sort or slice). `data-oc-total` = all matches, `data-oc-current-page` = the page (1-based), `data-oc-search-delay` = ms before a search query (300). Every control fires `oc-datatable-query` { reason, sort, dir, page, pageSize, search, trashed, filters }. Answer with `updateDataTable(root, { total, page, sort, dir, trashed, loading, selected })` after you put the new rows in, or set the attributes and dispatch `oc-datatable-refresh`. |
| `aria-busy="true"` + `tr.oc-data-table-skeleton` | Loading: skeleton rows (`.oc-skeleton.oc-data-table-skeleton-bar` per cell), the empty text stays hidden. The wrappers do it with `loading`; Livewire with `wire:loading`. |
| `.oc-data-table-colpick` + `[data-oc-visible-col]` | Free column chooser: a dropdown with a checkbox per column key; a change fires `oc-datatable-columns` { visible }. The app renders only those columns (React/Vue `visibleColumns`, Blade `visible-columns`, Livewire `columnChooser()`). |
| `oc-datatable-selection` | Fires with { keys } on every selection change; the selection is kept by key over pages and filters. `getDataTableSelection(root)` / `setDataTableSelection(root, keys)`. |

## React, Vue and Laravel

The wrappers render this markup and start the same script. All three take `tabs` (with a `tone` per tab), `columnFilters`, `summary`, `archive`, `importable`, `selectable`, `draggable` a `truncate` width and a `hideBelow` breakpoint (`sm`, `md`, `lg`) per column. Rich cells: React passes nodes (with `<DataTableName>`), Vue fills the `cell-<key>` slot (with `<OcDataTableName>`), Blade takes an `HtmlString` (or `<x-oc::data-table-name>`). Give a rich cell a plain `values[key]` for sorting, filtering and search. `onBulk` in React receives the action and the selected keys. Livewire: `Omniacss\Livewire\DataTable` renders the actions of `actions()` as soft icon buttons when they have an `icon` (and a `tone`).

```html
<!-- React -->
<DataTable title="Customers" columns={columns} rows={rows} onBulk={onBulk}
  summary="Showing {from}–{to} of {total} customers"
  tabs={{ column: "type", items: [{ value: "", label: "All", count: 11 }, { value: "company", label: "Companies", count: 4 }] }}
  columnFilters={[{ column: "region", label: "Region", options: [{ value: "", label: "All regions" }, { value: "Antwerp", label: "Antwerp" }] }]}
  rowActions={(row) => <Button variant="soft-primary" icon size="sm" aria-label="Edit">…</Button>} />
// a row: { key: "company-1", cells: { name: <DataTableName name="Company 1" sub="BE0000.000.001" badge={<Badge>Company</Badge>} /> },
//          values: { name: "Company 1", type: "company", region: "Antwerp" } }

<!-- Vue -->
<OcDataTable title="Customers" :columns="columns" :rows="rows" :tabs="tabs" :column-filters="filters">
  <template #cell-name="{ row }"><OcDataTableName :name="row.cells.name" :sub="row.cells.vat" /></template>
  <template #actions="{ row }"><OcButton variant="soft-primary" icon size="sm" aria-label="Edit">…</OcButton></template>
</OcDataTable>

<!-- Laravel Blade -->
<x-oc::data-table title="Customers" :columns="$columns" :rows="$rows" :tabs="$tabs" :column-filters="$filters"
  summary="Showing {from}–{to} of {total} customers" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/data-table.json` (also in the npm package).

### React

#### `<DataTable>`

List table for business apps. The script in

| Prop | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |
| `title` | `string` |  |
| `columns` _required_ | `DataTableColumn[]` |  |
| `rows` _required_ | `DataTableRow[]` |  |
| `pageSize` | `number` |  |
| `searchPlaceholder` | `string` |  |
| `selectable` | `boolean` |  |
| `draggable` | `boolean` | Grip column to drag rows. The drag itself is OmniaUI Pro (data-table-pro.js). Default false. |
| `resizable` | `boolean` | Handles to drag a column width. The resize itself is OmniaUI Pro (data-table-pro.js). Default false. |
| `columnMenu` | `boolean` | Column chooser in the actions header (show or hide columns). Needs the OmniaUI Pro CSS. Default false. |
| `filters` | `boolean` | Trash pills (active / including trash / trash only). Default true. |
| `archive` | `boolean` | Also an "Archive only" pill. Default true. |
| `tabs` | `DataTableTabs` |  |
| `columnFilters` | `DataTableColumnFilter[]` |  |
| `rowActions` | `(row: DataTableRow) => ReactNode` | The buttons in the actions column of a row. Default: one soft edit button. |
| `summary` | `string` | Footer count, e.g. "Showing {from}–{to} of {total} customers". |
| `importable` | `boolean` | Offer "Import CSV" in the settings (fires oc-datatable-import with the file). Default false. |
| `variant` | `"default" \| "bordered"` | "bordered" = version 2: tinted header, lines between the columns, sort chevrons always visible. |
| `striped` | `boolean` | Striped rows. Default true. |
| `live` | `boolean` | Demo mode: trash, restore, duplicate and delete change the rows in the page. |
| `actions` | `ReactNode` | Page actions on the right of the toolbar (New article, …). |
| `onBulk` | `(action: string, keys: string[]) => void` | A selection bar button was clicked: its key (built-in or from `bulkActions`) and the selected row keys. |
| `bulkActions` | `DataTableBulkAction[]` | Your own selection bar buttons (0.17.2), or changes to the built-in ones (same key = replace, `hidden` = leave out). |
| `onReorder` | `(keys: string[], detail: { key?: string; server?: boolean }) => void` | A row was dropped in a new place (v0.17.1): `keys` are the row keys in the new order, `detail.key` the dragged row. The drag itself is OmniaUI Pro (data-table-pro.js) with `draggable`. In server mode (`detail.server`) the script does not move the row: save the order and render the rows again. |
| `labels` | `Partial<DataTableLabels>` | Texts in another language (any subset; the rest stays English). |
| `view` | `boolean` | false: no table / cards switch, the table only. |
| `pagination` | `boolean` | false: every row on one page, no pager and no rows-per-page (a report to print). |
| `bulk` | `boolean` | The selection bar and the selection items of the list menu (default: as `filters`). |
| `server` | `boolean` | Server mode (0.17.0): `rows` is the current page from your API. The table does not filter, sort or slice them; every control (sort, search, trash pills, column filters, pager, rows per page) calls back so you can fetch the next page. |
| `total` | `number` | Server mode: the number of matches on the server (all pages), for the pager and the "Showing" line. |
| `page` | `number` | Server mode: the current page, 1-based (controlled). Without it the table keeps the page itself. |
| `onPageChange` | `(page: number) => void` |  |
| `onPageSizeChange` | `(pageSize: number) => void` |  |
| `sort` | `DataTableSort \| null` | The sorted column (controlled): `{ key, dir }`, or null for none. Without it: the columns' defaultSort. |
| `onSortChange` | `(sort: DataTableSort \| null) => void` |  |
| `search` | `string` | Text in the search field (controlled from outside, e.g. from the URL). |
| `onSearchChange` | `(search: string) => void` | Server mode: called after the typing stops (`searchDelay`). |
| `searchDelay` | `number` | Server mode: wait this long after the last key before onSearchChange. Default 300 ms. |
| `trashed` | `DataTableTrashed` | The trash pill that is on (controlled). Default "active". |
| `onTrashedChange` | `(trashed: DataTableTrashed) => void` |  |
| `onColumnFilterChange` | `(column: string, value: string) => void` | Server mode: a column filter (select or tab) changed; "" means all. |
| `onQueryChange` | `(query: DataTableQuery) => void` | Server mode: every change at once (sort, dir, page, pageSize, search, trashed, filters), handy for one fetch. |
| `loading` | `boolean` | Loading: skeleton rows instead of the rows and aria-busy on the table. |
| `skeletonRows` | `number` | Number of skeleton rows. Default: the page size (5 without pagination). |
| `emptyState` | `ReactNode` | Shown when there are no rows (default: the noResults text). |
| `visibleColumns` | `string[]` | Column chooser (free, 0.17.0): the keys of the visible columns (controlled). Setting this, defaultVisibleColumns or onVisibleColumnsChange adds a columns button to the actions header; unchecked columns are not rendered. Columns with hideable false always show. |
| `defaultVisibleColumns` | `string[]` |  |
| `onVisibleColumnsChange` | `(keys: string[]) => void` |  |
| `selectedKeys` | `string[]` | The selected row keys (controlled), kept over pages. |
| `onSelectionChange` | `(keys: string[]) => void` |  |

### Vue

#### `<OcDataTable>`

List table for business apps. Same markup as packages/ui/snippets/data-table.html. Search, column filters, sort, pages, columns, resize, drag and bulk actions come from data-table.js. Listen on the root for oc-datatable-bulk, oc-datatable-reorder, oc-datatable-search, oc-datatable-import. Slots: cell-<key> ({ row }) for a rich cell (an OcDataTableName, a badge …), actions ({ row }) for the row buttons (default: one soft edit button), page-actions for the toolbar (New customer …). @reorder (keys, { key, server }) (v0.17.1): a row was dropped; the drag itself is OmniaUI Pro (data-table-pro.js). In server mode the script does not move the row: save the order and pass the rows again. Icons of tabs and filters are webicon names (mdi:account-outline …), drawn as inline SVG (OcWebicon). Server mode (0.17.0): `server` + `total`; `rows` is the current page from your API. The table does not filter, sort or slice; every control emits instead: v-model:page (1-based), v-model:page-size, v-model:sort ({ key, dir } | null), v-model:search (after search-delay, default 300 ms), v-model:trashed, column-filter (column, value) and query (all at once, handy for one fetch). loading: skeleton rows + aria-busy. Slot empty: the text when there are no rows. bulk-actions (0.17.2): your own selection bar buttons (or replace / hide built-in ones by key); @bulk gets the key. Columns take width and min-width (0.17.2). Column chooser (free): v-model:visible-columns (keys); a columns button in the actions header, unchecked columns are not rendered (hideable false always shows). v-model:selected-keys: the selection, kept over pages.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tableId` | `string` | — |  |
| `title` | `string` | `'List'` |  |
| `columns` _required_ | `DataTableColumn[]` | — |  |
| `rows` _required_ | `DataTableRow[]` | — |  |
| `pageSize` | `number` | `15` |  |
| `searchPlaceholder` | `string` | `'Search...'` |  |
| `selectable` | `boolean` | `true` |  |
| `draggable` | `boolean` | `false` | Grip column to drag rows; the drag is OmniaUI Pro (data-table-pro.js). |
| `resizable` | `boolean` | `false` | Handles to drag a column width; the resize is OmniaUI Pro (data-table-pro.js). |
| `columnMenu` | `boolean` | `false` | Column chooser in the actions header (show or hide columns). Needs the OmniaUI Pro CSS. |
| `filters` | `boolean` | `true` |  |
| `archive` | `boolean` | `true` |  |
| `tabs` | `DataTableTabs` | — |  |
| `columnFilters` | `DataTableColumnFilter[]` | — |  |
| `summary` | `string` | `''` | Footer count, e.g. "Showing {from}–{to} of {total} customers". |
| `importable` | `boolean` | `false` | Offer "Import CSV" in the settings (fires oc-datatable-import with the file). |
| `variant` | `'default' \| 'bordered'` | `'default'` | 'bordered' = version 2: tinted header, lines between the columns, sort chevrons always visible. |
| `striped` | `boolean` | `true` | Striped rows (default true). |
| `live` | `boolean` | `false` |  |
| `labels` | `Record<string, string>` | — | Texts in another language (any subset; the rest stays English). See DataTableLabels. |
| `view` | `boolean` | `true` | false: no table / cards switch. |
| `pagination` | `boolean` | `true` | false: every row on one page, no pager (a report to print). |
| `bulk` | `boolean` | `undefined` | The selection bar and the selection items of the list menu (default: as filters). |
| `bulkActions` | `DataTableBulkAction[]` | `undefined` | Your own selection bar buttons (0.17.2), or changes to the built-in ones (same key = replace, hidden = leave out). |
| `server` | `boolean` | `false` | Server mode (0.17.0): rows is the current page; the controls emit instead of filtering, sorting and slicing. |
| `total` | `number` | `undefined` | Server mode: all matches on the server, for the pager and the "Showing" line. |
| `page` | `number` | `undefined` | Server mode: the current page, 1-based (v-model:page). |
| `sort` | `DataTableSort \| null` | `undefined` | The sorted column (v-model:sort): { key, dir } or null. Without it: the columns' defaultSort. |
| `search` | `string` | `undefined` | Text in the search field (v-model:search). |
| `searchDelay` | `number` | `undefined` | Server mode: wait this long after the last key (ms). Default 300. |
| `trashed` | `DataTableTrashed` | `undefined` | The trash pill that is on (v-model:trashed). Default "active". |
| `loading` | `boolean` | `false` | Skeleton rows instead of the rows, and aria-busy. |
| `skeletonRows` | `number` | `undefined` | Number of skeleton rows (default: the page size). |
| `visibleColumns` | `string[]` | `undefined` | Column chooser: the keys of the visible columns (v-model:visible-columns). |
| `selectedKeys` | `string[]` | `undefined` | The selected row keys (v-model:selected-keys), kept over pages. |

| Event | Arguments |
| --- | --- |
| `update:page` | page: number |
| `update:pageSize` | pageSize: number |
| `update:sort` | sort: DataTableSort \| null |
| `update:search` | search: string |
| `update:trashed` | trashed: DataTableTrashed |
| `update:visibleColumns` | keys: string[] |
| `update:selectedKeys` | keys: string[] |
| `column-filter` | column: string, value: string |
| `query` | query: DataTableQuery |
| `bulk` | action: string, keys: string[] |
| `reorder` | keys: string[], detail: { key?: string; server?: boolean } |

| Slot |
| --- |
| `page-actions` |
| `` `cell-${col.key}` `` |
| `actions` |
| `empty` |

#### `<OcDataTableName>`

Name cell of a data table: avatar (initials or image), name with a badge (slot) and a muted second line.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` _required_ | `string` | — |  |
| `initials` | `string` | — |  |
| `avatar` | `string` | — |  |
| `sub` | `string` | — |  |

| Slot |
| --- |
| `badge` |
| `sub` |

### Blade

#### `<x-oc::data-table>`

| Prop | Default |
| --- | --- |
| `title` | `'List'` |
| `tableId` | `'oc-data-table'` |
| `columns` | `[]` |
| `rows` | `[]` |
| `pageSize` | `15` |
| `live` | `false` |
| `searchPlaceholder` | `'Search...'` |
| `selectable` | `true` |
| `draggable` | `false` |
| `resizable` | `false` |
| `columnMenu` | `false` |
| `filters` | `true` |
| `archive` | `true` |
| `tabs` | `null` |
| `columnFilters` | `[]` |
| `summary` | `''` |
| `importable` | `false` |
| `variant` | `'default'` |
| `striped` | `true` |
| `pageActions` | `null` |
| `labels` | `[]` |
| `view` | `true` |
| `pagination` | `true` |
| `bulk` | `null` |
| `server` | `false` |
| `total` | `null` |
| `page` | `null` |
| `sort` | `null` |
| `sortDir` | `'asc'` |
| `search` | `null` |
| `searchDelay` | `null` |
| `trashed` | `'active'` |
| `loading` | `false` |
| `skeletonRows` | `null` |
| `visibleColumns` | `null` |
| `bulkActions` | `[]` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-datatable-bulk` | data-table |
| `oc-datatable-columns` | data-table |
| `oc-datatable-import` | data-table |
| `oc-datatable-query` | data-table |
| `oc-datatable-row` | data-table |
| `oc-datatable-search` | data-table |
| `oc-datatable-selection` | data-table |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`input type_search`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/input/search) | ✓ 5 | ✓ 12 | ✓ 4 | ✓ 5 | ✓ 10.6 | ✓ 18 | ✓ 4 | ✓ 4.2 | ✓ 1.0 | ✓ 14 |
| [`draggable`](https://developer.mozilla.org/docs/Web/API/HTMLElement/draggable) | ✓ 4 | ✓ 12 | ✓ 2 | ✓ 5 | ✓ 12 | ✓ 18 | ✓ 4 | ✓ 4 | ✓ 1.0 | ✓ 12 |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: Drag and Drop](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API) and [MDN: position](https://developer.mozilla.org/en-US/docs/Web/CSS/position) (sticky header).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-data-table.css` | Toolbar, frame, resize handle, bulk bar, cards, footer |
| `packages/ui/src/data-table.js` | Search, sort, pages, resize, drag, trash, bulk, CSV |
| `packages/ui/snippets/data-table.html` | Copy-paste markup |
| `packages/react/src/components/DataTable.tsx` / `packages/vue/src/components/OcDataTable.vue` | Wrappers |
| `resources/views/components/data-table.blade.php` | Laravel: `<x-oc::data-table>` |

### Related pages

[Table](./table.md) · [Column menu](./column-menu.md) · [Sortable row](./sortable-row.md) · [Table compact](./table-compact.md) · [Data table block](https://omniaui.eu/ui/blocks/data-table)
