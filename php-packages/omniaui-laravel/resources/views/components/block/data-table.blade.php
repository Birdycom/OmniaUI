{{-- OmniaUI block: data-table - Card with title, actions, search toolbar, sortable table, bulk bar and pagination footer. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/data-table.html | Map: card header -> toolbar (search, status pills) -> bulk bar -> table -> footer
     Works in the browser with @birdycom/omniaui/data-table.js (data-oc-data-table on the card): search, status filter,
     sort, selection, bulk export/delete, row delete, rows per page and pages. Server side (Livewire) leave the
     data-oc-* hooks out and render links instead.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-card.oc-block-datatable[data-oc-data-table]: Card root (data-oc-live="true": the demo changes its own rows)
       .oc-block-datatable-head / -title / -description: Card header area
       .oc-block-datatable-body: Padded body
       .oc-table-toolbar: Search (.oc-data-table-search) + status pills (data-oc-filter="active|all|archived")
       .oc-block-datatable-bulk.oc-data-table-bulk: Selection bar (shown while rows are selected)
       .oc-table-wrap > .oc-table: Table; th[data-oc-col] with button.oc-table-sort, rows tr[data-oc-row][data-oc-key][data-oc-status]
       .oc-table-footer: Count (data-oc-summary), page size (data-oc-page-size) and pages (data-oc-pager)
     Slots: title, description, header actions, toolbar, table, footer
     Blade: <x-oc::block.data-table> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): title, description, actions, toolbar, bulk, table, footer.
     0.18.0: each region only when you pass it; bulk (0.18.0: the bulk bar, e.g. the hidden .oc-data-table-bulk) is a slot too; the
       root no longer carries the demo id oc-block-contacts.
--}}
@props(['title' => null, 'description' => null, 'actions' => null, 'toolbar' => null, 'bulk' => null, 'table' => null, 'footer' => null])
<section {{ $attributes->merge(['class' => 'oc-card oc-block-datatable', 'data-oc-data-table' => '', 'data-oc-live' => 'true']) }}>
  <header class="oc-block-datatable-head">
    <div>
      @if (isset($title) && trim((string) $title) !== '')
      <h2 class="oc-block-datatable-title">{{ $title }}</h2>
      @endif
      @if (isset($description) && trim((string) $description) !== '')
      <p class="oc-block-datatable-description">{{ $description }}</p>
      @endif
    </div>
    @if (isset($actions) && trim((string) $actions) !== '')
    <div>{{ $actions }}</div>
    @endif
  </header>
  <div class="oc-block-datatable-body">
    @if (isset($toolbar) && trim((string) $toolbar) !== '')
    <div class="oc-table-toolbar">{{ $toolbar }}</div>
    @endif
    @if (isset($bulk) && trim((string) $bulk) !== '')
        {{ $bulk }}
    @endif
    @if (isset($table) && trim((string) $table) !== '')
    <div class="oc-table-wrap">{{ $table }}</div>
    @endif
    @if (isset($footer) && trim((string) $footer) !== '')
    <div class="oc-table-footer">{{ $footer }}</div>
    @endif
  </div>
</section>
