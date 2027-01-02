# Data table

Source: https://omniaui.eu/ui/blocks/data-table (version 0.19.10)

The list page pattern: a card that holds a toolbar (search, status pills), a sortable table with selection and row actions, and a footer with the entry count, page size and pages. With `data-table.js` it works in the browser (try search, the pills, sorting, selecting and deleting); server side (Livewire) the same look renders links instead. Type tabs, filter selects, rich name cells and cards: the [Data table component](https://omniaui.eu/ui/components/data-table). [All blocks](./blocks.md).

## Examples

HTML and CSS plus `data-table.js`. Below: the markup that builds it, also available as the snippet `packages/blocks/blocks/data-table.html`.

### Data table

#### Data table

HTML:

```html
<section class="oc-card oc-block-datatable" id="oc-block-contacts" data-oc-data-table="" data-oc-live="true">
  <header class="oc-block-datatable-head">
    <div>
      <h2 class="oc-block-datatable-title">Contacts</h2>
      <p class="oc-block-datatable-description">All customers and suppliers.</p>
    </div>
    <div>
      <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-export=""><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 12h2v5h16v-5h2v5c0 1.11-.89 2-2 2H4a2 2 0 0 1-2-2zm10 3l5.55-5.46l-1.42-1.41L13 11.25V2h-2v9.25L7.88 8.13L6.46 9.55z" /></svg>Export</button>
      <button class="oc-btn oc-btn--sm" type="button"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z" /></svg>New contact</button>
    </div>
  </header>
  <div class="oc-block-datatable-body">
    <div class="oc-table-toolbar">
      <input class="oc-input oc-data-table-search" type="search" placeholder="Search contacts..." aria-label="Search contacts">
      <div class="oc-filter-pills" role="group" aria-label="Status filter">
        <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active</button>
        <button class="oc-filter-pill" type="button" data-oc-filter="all">Including archived</button>
        <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archived only</button>
      </div>
    </div>
    <div class="oc-block-datatable-bulk oc-data-table-bulk" hidden><span data-oc-selected-count="">0 selected</span><button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="export"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 12h2v5h16v-5h2v5c0 1.11-.89 2-2 2H4a2 2 0 0 1-2-2zm10 3l5.55-5.46l-1.42-1.41L13 11.25V2h-2v9.25L7.88 8.13L6.46 9.55z" /></svg>Export</button><button class="oc-btn oc-btn--destructive oc-btn--sm" type="button" data-oc-bulk="delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg>Delete</button></div>
    <div class="oc-table-wrap">
      <table class="oc-table">
        <thead>
          <tr>
            <th data-oc-col="select" class="w-2.5"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
            <th data-oc-col="name" aria-sort="ascending"><button class="oc-table-sort" type="button">Name</button></th>
            <th data-oc-col="email" data-hide-below="lg"><button class="oc-table-sort" type="button">E-mail</button></th>
            <th data-oc-col="status" data-hide-below="sm"><button class="oc-table-sort" type="button">Status</button></th>
            <th data-oc-col="balance" data-numeric=""><button class="oc-table-sort" type="button">Balance</button></th>
            <th data-oc-col="actions"><span class="oc-visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
        <tr data-oc-row="" data-oc-key="contact-1" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 1"></td>
          <td data-oc-col="name">Contact 1</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact1.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
          <td data-oc-col="balance" data-numeric="">420.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 1" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 1" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-2" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 2"></td>
          <td data-oc-col="name">Contact 2</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact2.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
          <td data-oc-col="balance" data-numeric="">840.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 2" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 2" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-3" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 3"></td>
          <td data-oc-col="name">Contact 3</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact3.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--warning">Pending</span></td>
          <td data-oc-col="balance" data-numeric="">1260.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 3" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 3" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-4" data-oc-status="archived">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 4"></td>
          <td data-oc-col="name">Contact 4</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact4.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--secondary">Archived</span></td>
          <td data-oc-col="balance" data-numeric="">1680.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 4" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 4" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-5" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 5"></td>
          <td data-oc-col="name">Contact 5</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact5.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
          <td data-oc-col="balance" data-numeric="">2100.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 5" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 5" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-6" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 6"></td>
          <td data-oc-col="name">Contact 6</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact6.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--warning">Pending</span></td>
          <td data-oc-col="balance" data-numeric="">310.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 6" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 6" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-7" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 7"></td>
          <td data-oc-col="name">Contact 7</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact7.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
          <td data-oc-col="balance" data-numeric="">975.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 7" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 7" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-8" data-oc-status="archived">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 8"></td>
          <td data-oc-col="name">Contact 8</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact8.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--secondary">Archived</span></td>
          <td data-oc-col="balance" data-numeric="">150.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 8" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 8" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-9" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 9"></td>
          <td data-oc-col="name">Contact 9</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact9.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
          <td data-oc-col="balance" data-numeric="">3240.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 9" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 9" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-10" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 10"></td>
          <td data-oc-col="name">Contact 10</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact10.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
          <td data-oc-col="balance" data-numeric="">560.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 10" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 10" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-11" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 11"></td>
          <td data-oc-col="name">Contact 11</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact11.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--warning">Pending</span></td>
          <td data-oc-col="balance" data-numeric="">1890.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 11" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 11" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        <tr data-oc-row="" data-oc-key="contact-12" data-oc-status="active">
          <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 12"></td>
          <td data-oc-col="name">Contact 12</td>
          <td data-oc-col="email" data-hide-below="lg">info@contact12.example</td>
          <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
          <td data-oc-col="balance" data-numeric="">720.00</td>
          <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 12" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 12" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
        </tr>
        </tbody>
      </table>
      <p class="oc-data-table-empty" hidden>No contacts found.</p>
    </div>
    <div class="oc-table-footer">
      <span data-oc-summary="Showing {from} to {to} of {total} entries">Showing 1 to 5 of 10 entries</span>
      <label>Rows per page <select class="oc-select" data-oc-page-size="" aria-label="Rows per page"><option>5</option><option>10</option><option>25</option></select></label>
      <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
    </div>
  </div>
</section>
```

React:

```tsx
import { useEffect, useRef } from "react";
import { Badge, Button, ButtonLink, Tooltip, Webicon } from "@birdycom/omniaui-react";
import { bindDataTable } from "@birdycom/omniaui/data-table.js";

// The block itself: data-table.js runs search (live, while typing), the status pills, sort, selection,
// bulk actions and paging in the browser.
type Contact = { id: number; status: "Active" | "Pending" | "Archived"; balance: number };
const contacts: Contact[] = [
  [420, "Active"], [840, "Active"], [1260, "Pending"], [1680, "Archived"], [2100, "Active"], [310, "Pending"],
  [975, "Active"], [150, "Archived"], [3240, "Active"], [560, "Active"], [1890, "Pending"], [720, "Active"],
].map(([balance, status], i) => ({ id: i + 1, balance: balance as number, status: status as Contact["status"] }));

const tone = { Active: "success", Pending: "warning", Archived: "secondary" } as const;

export function ContactsTable() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => { if (root.current) bindDataTable(root.current); }, []);
  return (
    <section ref={root} className="oc-card oc-block-datatable" id="oc-block-contacts" data-oc-data-table="" data-oc-live="true">
      <header className="oc-block-datatable-head">
        <div>
          <h2 className="oc-block-datatable-title">Contacts</h2>
          <p className="oc-block-datatable-description">All customers and suppliers.</p>
        </div>
        <div>
          <Button size="sm" variant="outline" data-oc-export=""><Webicon name="mdi:download-outline" />Export</Button>
          <Button size="sm"><Webicon name="mdi:plus" />New contact</Button>
        </div>
      </header>
      <div className="oc-block-datatable-body">
        <div className="oc-table-toolbar">
          <input className="oc-input oc-data-table-search" type="search" placeholder="Search contacts..." aria-label="Search contacts" />
          <div className="oc-filter-pills" role="group" aria-label="Status filter">
            <button className="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active</button>
            <button className="oc-filter-pill" type="button" data-oc-filter="all">Including archived</button>
            <button className="oc-filter-pill" type="button" data-oc-filter="archived">Archived only</button>
          </div>
        </div>
        <div className="oc-block-datatable-bulk oc-data-table-bulk" hidden>
          <span data-oc-selected-count="">0 selected</span>
          <Button size="sm" variant="outline" data-oc-bulk="export"><Webicon name="mdi:download-outline" />Export</Button>
          <Button size="sm" variant="destructive" data-oc-bulk="delete"><Webicon name="mdi:delete-outline" />Delete</Button>
        </div>
        <div className="oc-table-wrap">
          <table className="oc-table">
            <thead>
              <tr>
                <th data-oc-col="select" className="w-2.5"><input className="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all" /></th>
                <th data-oc-col="name" aria-sort="ascending"><button className="oc-table-sort" type="button">Name</button></th>
                <th data-oc-col="email" data-hide-below="lg"><button className="oc-table-sort" type="button">E-mail</button></th>
                <th data-oc-col="status" data-hide-below="sm"><button className="oc-table-sort" type="button">Status</button></th>
                <th data-oc-col="balance" data-numeric=""><button className="oc-table-sort" type="button">Balance</button></th>
                <th data-oc-col="actions"><span className="oc-visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c) => (
                <tr key={c.id} data-oc-row="" data-oc-key={`contact-${c.id}`} data-oc-status={c.status === "Archived" ? "archived" : "active"}>
                  <td data-oc-col="select"><input className="oc-checkbox" type="checkbox" data-oc-select="" aria-label={`Select Contact ${c.id}`} /></td>
                  <td data-oc-col="name">Contact {c.id}</td>
                  <td data-oc-col="email" data-hide-below="lg">info@contact{c.id}.example</td>
                  <td data-oc-col="status" data-hide-below="sm"><Badge variant={tone[c.status]}>{c.status}</Badge></td>
                  <td data-oc-col="balance" data-numeric="">{c.balance.toFixed(2)}</td>
                  <td className="oc-table-actions" data-oc-col="actions">
                    <Tooltip content="Edit" asChild><ButtonLink variant="soft-primary" icon size="sm" href={`/contacts/${c.id}/edit`} aria-label={`Edit Contact ${c.id}`}><Webicon name="mdi:pencil-outline" /></ButtonLink></Tooltip>
                    <Tooltip content="Delete" asChild><Button variant="soft-destructive" icon size="sm" data-oc-row-action="delete" aria-label={`Delete Contact ${c.id}`}><Webicon name="mdi:delete-outline" /></Button></Tooltip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="oc-data-table-empty" hidden>No contacts found.</p>
        </div>
        <div className="oc-table-footer">
          <span data-oc-summary="Showing {from} to {to} of {total} entries">Showing 1 to 5 of 12 entries</span>
          <label>Rows per page <select className="oc-select" data-oc-page-size="" aria-label="Rows per page" defaultValue="5"><option>5</option><option>10</option><option>25</option></select></label>
          <nav className="oc-data-table-pager" data-oc-pager="" aria-label="Pagination" />
        </div>
      </div>
    </section>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { OcBadge, OcButton, OcTooltip, OcWebicon } from '@birdycom/omniaui-vue'
import { bindDataTable } from '@birdycom/omniaui/data-table.js'

// The block itself: data-table.js runs search (live, while typing), the status pills, sort, selection,
// bulk actions and paging in the browser.
const statuses = ['Active', 'Active', 'Pending', 'Archived', 'Active', 'Pending', 'Active', 'Archived', 'Active', 'Active', 'Pending', 'Active']
const balances = [420, 840, 1260, 1680, 2100, 310, 975, 150, 3240, 560, 1890, 720]
const tone: Record<string, 'success' | 'warning' | 'secondary'> = { Active: 'success', Pending: 'warning', Archived: 'secondary' }
const contacts = balances.map((balance, i) => ({ id: i + 1, balance, status: statuses[i] }))

const root = ref<HTMLElement | null>(null)
onMounted(() => { if (root.value) bindDataTable(root.value) })
</script>

<template>
  <section ref="root" class="oc-card oc-block-datatable" id="oc-block-contacts" data-oc-data-table="" data-oc-live="true">
    <header class="oc-block-datatable-head">
      <div>
        <h2 class="oc-block-datatable-title">Contacts</h2>
        <p class="oc-block-datatable-description">All customers and suppliers.</p>
      </div>
      <div>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-export=""><OcWebicon name="mdi:download-outline" />Export</button>
        <OcButton size="sm"><OcWebicon name="mdi:plus" />New contact</OcButton>
      </div>
    </header>
    <div class="oc-block-datatable-body">
      <div class="oc-table-toolbar">
        <input class="oc-input oc-data-table-search" type="search" placeholder="Search contacts..." aria-label="Search contacts">
        <div class="oc-filter-pills" role="group" aria-label="Status filter">
          <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="all">Including archived</button>
          <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archived only</button>
        </div>
      </div>
      <div class="oc-block-datatable-bulk oc-data-table-bulk" hidden>
        <span data-oc-selected-count="">0 selected</span>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="export"><OcWebicon name="mdi:download-outline" />Export</button>
        <button class="oc-btn oc-btn--destructive oc-btn--sm" type="button" data-oc-bulk="delete"><OcWebicon name="mdi:delete-outline" />Delete</button>
      </div>
      <div class="oc-table-wrap">
        <table class="oc-table">
          <thead>
            <tr>
              <th data-oc-col="select" class="w-2.5"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
              <th data-oc-col="name" aria-sort="ascending"><button class="oc-table-sort" type="button">Name</button></th>
              <th data-oc-col="email" data-hide-below="lg"><button class="oc-table-sort" type="button">E-mail</button></th>
              <th data-oc-col="status" data-hide-below="sm"><button class="oc-table-sort" type="button">Status</button></th>
              <th data-oc-col="balance" data-numeric=""><button class="oc-table-sort" type="button">Balance</button></th>
              <th data-oc-col="actions"><span class="oc-visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in contacts" :key="c.id" data-oc-row="" :data-oc-key="`contact-${c.id}`" :data-oc-status="c.status === 'Archived' ? 'archived' : 'active'">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" :aria-label="`Select Contact ${c.id}`"></td>
              <td data-oc-col="name">Contact {{ c.id }}</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact{{ c.id }}.example</td>
              <td data-oc-col="status" data-hide-below="sm"><OcBadge :variant="tone[c.status]">{{ c.status }}</OcBadge></td>
              <td data-oc-col="balance" data-numeric="">{{ c.balance.toFixed(2) }}</td>
              <td class="oc-table-actions" data-oc-col="actions">
                <OcTooltip text="Edit" as-child><OcButton variant="soft-primary" icon size="sm" :href="`/contacts/${c.id}/edit`" :aria-label="`Edit Contact ${c.id}`"><OcWebicon name="mdi:pencil-outline" /></OcButton></OcTooltip>
                <button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" data-tooltip="Delete" :aria-label="`Delete Contact ${c.id}`"><OcWebicon name="mdi:delete-outline" /></button>
              </td>
            </tr>
          </tbody>
        </table>
        <p class="oc-data-table-empty" hidden>No contacts found.</p>
      </div>
      <div class="oc-table-footer">
        <span data-oc-summary="Showing {from} to {to} of {total} entries">Showing 1 to 5 of 12 entries</span>
        <label>Rows per page <select class="oc-select" data-oc-page-size="" aria-label="Rows per page"><option>5</option><option>10</option><option>25</option></select></label>
        <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
      </div>
    </div>
  </section>
</template>
```

Blade:

```blade
{{-- In your controller: $contacts = Contact::orderBy('name')->get(['id', 'name', 'email', 'status', 'balance']); --}}
@php
    $tone = ['Active' => 'success', 'Pending' => 'warning', 'Archived' => 'secondary'];
@endphp
{{-- The block (search, status pills, sort, selection, bulk and paging in data-table.js). Every region is a slot:
     toolbar (search + status pills), bulk (selection bar), table and footer (count, rows per page, pages). --}}
<x-oc::block.data-table>
    <x-slot:title>Contacts</x-slot:title>
    <x-slot:description>All customers and suppliers.</x-slot:description>
    <x-slot:actions>
        <x-oc::button size="sm" variant="outline" data-oc-export=""><x-oc::webicon name="mdi:download-outline" />Export</x-oc::button>
        <x-oc::button size="sm" href="/contacts/create"><x-oc::webicon name="mdi:plus" />New contact</x-oc::button>
    </x-slot:actions>
    <x-slot:toolbar>
        <input class="oc-input oc-data-table-search" type="search" placeholder="Search contacts..." aria-label="Search contacts">
        <div class="oc-filter-pills" role="group" aria-label="Status filter">
            <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active</button>
            <button class="oc-filter-pill" type="button" data-oc-filter="all">Including archived</button>
            <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archived only</button>
        </div>
    </x-slot:toolbar>
    {{-- the selection bar: data-table.js shows it while rows are selected --}}
    <x-slot:bulk>
        <div class="oc-block-datatable-bulk oc-data-table-bulk" hidden>
            <span data-oc-selected-count="">0 selected</span>
            <x-oc::button size="sm" variant="outline" data-oc-bulk="export"><x-oc::webicon name="mdi:download-outline" />Export</x-oc::button>
            <x-oc::button size="sm" variant="destructive" data-oc-bulk="delete"><x-oc::webicon name="mdi:trash-can-outline" />Delete</x-oc::button>
        </div>
    </x-slot:bulk>
    <x-slot:table>
        <table class="oc-table">
            <thead>
                <tr>
                    <th data-oc-col="select" class="w-2.5"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
                    <th data-oc-col="name" aria-sort="ascending"><button class="oc-table-sort" type="button">Name</button></th>
                    <th data-oc-col="email" data-hide-below="lg"><button class="oc-table-sort" type="button">E-mail</button></th>
                    <th data-oc-col="status" data-hide-below="sm"><button class="oc-table-sort" type="button">Status</button></th>
                    <th data-oc-col="balance" data-numeric=""><button class="oc-table-sort" type="button">Balance</button></th>
                    <th data-oc-col="actions"><span class="oc-visually-hidden">Actions</span></th>
                </tr>
            </thead>
            <tbody>
                @foreach ($contacts as $contact)
                    <tr data-oc-row="" data-oc-key="contact-{{ $contact->id }}" data-oc-status="{{ $contact->status === 'Archived' ? 'archived' : 'active' }}">
                        <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select {{ $contact->name }}"></td>
                        <td data-oc-col="name">{{ $contact->name }}</td>
                        <td data-oc-col="email" data-hide-below="lg">{{ $contact->email }}</td>
                        <td data-oc-col="status" data-hide-below="sm"><x-oc::badge :variant="$tone[$contact->status]">{{ $contact->status }}</x-oc::badge></td>
                        <td data-oc-col="balance" data-numeric="">{{ number_format($contact->balance, 2) }}</td>
                        <td class="oc-table-actions" data-oc-col="actions">
                            <x-oc::tooltip text="Edit" as="a" class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm" href="/contacts/{{ $contact->id }}/edit" aria-label="Edit {{ $contact->name }}"><x-oc::webicon name="mdi:pencil-outline" /></x-oc::tooltip>
                            <x-oc::tooltip text="Delete" as="button" type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm" data-oc-row-action="delete" aria-label="Delete {{ $contact->name }}"><x-oc::webicon name="mdi:delete-outline" /></x-oc::tooltip>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
        <p class="oc-data-table-empty" hidden>No contacts found.</p>
    </x-slot:table>
    <x-slot:footer>
        <span data-oc-summary="Showing {from} to {to} of {total} entries">Showing 1 to 5 of 10 entries</span>
        <label>Rows per page <select class="oc-select" data-oc-page-size="" aria-label="Rows per page"><option>5</option><option>10</option><option>25</option></select></label>
        <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
    </x-slot:footer>
</x-oc::block.data-table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use App\Models\Contact;
use Livewire\Component;

// Client-side list (search, status pills, sort, paging in data-table.js) fed by the component.
// For server-side search and paging on a large table, extend Omniacss\Livewire\DataTable instead (see the Data table component).
class ContactsTable extends Component
{
    public function render()
    {
        return view('livewire.contacts-table', [
            'contacts' => Contact::orderBy('name')->get(['id', 'name', 'email', 'status', 'balance']),
            'tone' => ['Active' => 'success', 'Pending' => 'warning', 'Archived' => 'secondary'],
        ]);
    }
}

{{-- resources/views/livewire/contacts-table.blade.php --}}
<div>
    {{-- wire:ignore keeps the search, the status pill, the sort and the page the user picked --}}
    <div wire:ignore>
        <x-oc::block.data-table>
            <x-slot:title>Contacts</x-slot:title>
            <x-slot:description>All customers and suppliers.</x-slot:description>
            <x-slot:actions>
                <x-oc::button size="sm" variant="outline" data-oc-export=""><x-oc::webicon name="mdi:download-outline" />Export</x-oc::button>
                <x-oc::button size="sm" href="/contacts/create"><x-oc::webicon name="mdi:plus" />New contact</x-oc::button>
            </x-slot:actions>
            <x-slot:toolbar>
                <input class="oc-input oc-data-table-search" type="search" placeholder="Search contacts..." aria-label="Search contacts">
                <div class="oc-filter-pills" role="group" aria-label="Status filter">
                    <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active</button>
                    <button class="oc-filter-pill" type="button" data-oc-filter="all">Including archived</button>
                    <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archived only</button>
                </div>
            </x-slot:toolbar>
            {{-- the selection bar: data-table.js shows it while rows are selected --}}
            <x-slot:bulk>
                <div class="oc-block-datatable-bulk oc-data-table-bulk" hidden>
                    <span data-oc-selected-count="">0 selected</span>
                    <x-oc::button size="sm" variant="outline" data-oc-bulk="export"><x-oc::webicon name="mdi:download-outline" />Export</x-oc::button>
                    <x-oc::button size="sm" variant="destructive" data-oc-bulk="delete"><x-oc::webicon name="mdi:trash-can-outline" />Delete</x-oc::button>
                </div>
            </x-slot:bulk>
            <x-slot:table>
                <table class="oc-table">
                    <thead>
                        <tr>
                            <th data-oc-col="select" class="w-2.5"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
                            <th data-oc-col="name" aria-sort="ascending"><button class="oc-table-sort" type="button">Name</button></th>
                            <th data-oc-col="email" data-hide-below="lg"><button class="oc-table-sort" type="button">E-mail</button></th>
                            <th data-oc-col="status" data-hide-below="sm"><button class="oc-table-sort" type="button">Status</button></th>
                            <th data-oc-col="balance" data-numeric=""><button class="oc-table-sort" type="button">Balance</button></th>
                            <th data-oc-col="actions"><span class="oc-visually-hidden">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($contacts as $contact)
                            <tr data-oc-row="" data-oc-key="contact-{{ $contact->id }}" data-oc-status="{{ $contact->status === 'Archived' ? 'archived' : 'active' }}">
                                <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select {{ $contact->name }}"></td>
                                <td data-oc-col="name">{{ $contact->name }}</td>
                                <td data-oc-col="email" data-hide-below="lg">{{ $contact->email }}</td>
                                <td data-oc-col="status" data-hide-below="sm"><x-oc::badge :variant="$tone[$contact->status]">{{ $contact->status }}</x-oc::badge></td>
                                <td data-oc-col="balance" data-numeric="">{{ number_format($contact->balance, 2) }}</td>
                                <td class="oc-table-actions" data-oc-col="actions">
                                    <x-oc::tooltip text="Edit" as="a" class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm" href="/contacts/{{ $contact->id }}/edit" aria-label="Edit {{ $contact->name }}"><x-oc::webicon name="mdi:pencil-outline" /></x-oc::tooltip>
                                    <x-oc::tooltip text="Delete" as="button" type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm" data-oc-row-action="delete" aria-label="Delete {{ $contact->name }}"><x-oc::webicon name="mdi:delete-outline" /></x-oc::tooltip>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
                <p class="oc-data-table-empty" hidden>No contacts found.</p>
            </x-slot:table>
            <x-slot:footer>
                <span data-oc-summary="Showing {from} to {to} of {total} entries">Showing 1 to 5 of 10 entries</span>
                <label>Rows per page <select class="oc-select" data-oc-page-size="" aria-label="Rows per page"><option>5</option><option>10</option><option>25</option></select></label>
                <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
            </x-slot:footer>
        </x-oc::block.data-table>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-card oc-block-datatable" id="oc-block-contacts" data-oc-data-table="" data-oc-live="true">
      <header class="oc-block-datatable-head">
        <div>
          <h2 class="oc-block-datatable-title">Contacts</h2>
          <p class="oc-block-datatable-description">All customers and suppliers.</p>
        </div>
        <div>
          <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-export=""><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 12h2v5h16v-5h2v5c0 1.11-.89 2-2 2H4a2 2 0 0 1-2-2zm10 3l5.55-5.46l-1.42-1.41L13 11.25V2h-2v9.25L7.88 8.13L6.46 9.55z" /></svg>Export</button>
          <button class="oc-btn oc-btn--sm" type="button"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z" /></svg>New contact</button>
        </div>
      </header>
      <div class="oc-block-datatable-body">
        <div class="oc-table-toolbar">
          <input class="oc-input oc-data-table-search" type="search" placeholder="Search contacts..." aria-label="Search contacts">
          <div class="oc-filter-pills" role="group" aria-label="Status filter">
            <button class="oc-filter-pill" type="button" data-oc-filter="active" aria-current="true">Active</button>
            <button class="oc-filter-pill" type="button" data-oc-filter="all">Including archived</button>
            <button class="oc-filter-pill" type="button" data-oc-filter="archived">Archived only</button>
          </div>
        </div>
        <div class="oc-block-datatable-bulk oc-data-table-bulk" hidden><span data-oc-selected-count="">0 selected</span><button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-bulk="export"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 12h2v5h16v-5h2v5c0 1.11-.89 2-2 2H4a2 2 0 0 1-2-2zm10 3l5.55-5.46l-1.42-1.41L13 11.25V2h-2v9.25L7.88 8.13L6.46 9.55z" /></svg>Export</button><button class="oc-btn oc-btn--destructive oc-btn--sm" type="button" data-oc-bulk="delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg>Delete</button></div>
        <div class="oc-table-wrap">
          <table class="oc-table">
            <thead>
              <tr>
                <th data-oc-col="select" class="w-2.5"><input class="oc-checkbox" type="checkbox" data-oc-select-all="" aria-label="Select all"></th>
                <th data-oc-col="name" aria-sort="ascending"><button class="oc-table-sort" type="button">Name</button></th>
                <th data-oc-col="email" data-hide-below="lg"><button class="oc-table-sort" type="button">E-mail</button></th>
                <th data-oc-col="status" data-hide-below="sm"><button class="oc-table-sort" type="button">Status</button></th>
                <th data-oc-col="balance" data-numeric=""><button class="oc-table-sort" type="button">Balance</button></th>
                <th data-oc-col="actions"><span class="oc-visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
            <tr data-oc-row="" data-oc-key="contact-1" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 1"></td>
              <td data-oc-col="name">Contact 1</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact1.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
              <td data-oc-col="balance" data-numeric="">420.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 1" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 1" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-2" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 2"></td>
              <td data-oc-col="name">Contact 2</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact2.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
              <td data-oc-col="balance" data-numeric="">840.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 2" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 2" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-3" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 3"></td>
              <td data-oc-col="name">Contact 3</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact3.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--warning">Pending</span></td>
              <td data-oc-col="balance" data-numeric="">1260.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 3" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 3" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-4" data-oc-status="archived">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 4"></td>
              <td data-oc-col="name">Contact 4</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact4.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--secondary">Archived</span></td>
              <td data-oc-col="balance" data-numeric="">1680.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 4" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 4" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-5" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 5"></td>
              <td data-oc-col="name">Contact 5</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact5.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
              <td data-oc-col="balance" data-numeric="">2100.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 5" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 5" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-6" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 6"></td>
              <td data-oc-col="name">Contact 6</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact6.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--warning">Pending</span></td>
              <td data-oc-col="balance" data-numeric="">310.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 6" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 6" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-7" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 7"></td>
              <td data-oc-col="name">Contact 7</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact7.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
              <td data-oc-col="balance" data-numeric="">975.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 7" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 7" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-8" data-oc-status="archived">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 8"></td>
              <td data-oc-col="name">Contact 8</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact8.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--secondary">Archived</span></td>
              <td data-oc-col="balance" data-numeric="">150.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 8" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 8" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-9" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 9"></td>
              <td data-oc-col="name">Contact 9</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact9.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
              <td data-oc-col="balance" data-numeric="">3240.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 9" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 9" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-10" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 10"></td>
              <td data-oc-col="name">Contact 10</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact10.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
              <td data-oc-col="balance" data-numeric="">560.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 10" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 10" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-11" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 11"></td>
              <td data-oc-col="name">Contact 11</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact11.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--warning">Pending</span></td>
              <td data-oc-col="balance" data-numeric="">1890.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 11" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 11" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            <tr data-oc-row="" data-oc-key="contact-12" data-oc-status="active">
              <td data-oc-col="select"><input class="oc-checkbox" type="checkbox" data-oc-select="" aria-label="Select Contact 12"></td>
              <td data-oc-col="name">Contact 12</td>
              <td data-oc-col="email" data-hide-below="lg">info@contact12.example</td>
              <td data-oc-col="status" data-hide-below="sm"><span class="oc-badge oc-badge--success">Active</span></td>
              <td data-oc-col="balance" data-numeric="">720.00</td>
              <td class="oc-table-actions" data-oc-col="actions"><a class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" href="#" aria-label="Edit Contact 12" data-tooltip="Edit"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a><button class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" type="button" data-oc-row-action="delete" aria-label="Delete Contact 12" data-tooltip="Delete"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></td>
            </tr>
            </tbody>
          </table>
          <p class="oc-data-table-empty" hidden>No contacts found.</p>
        </div>
        <div class="oc-table-footer">
          <span data-oc-summary="Showing {from} to {to} of {total} entries">Showing 1 to 5 of 10 entries</span>
          <label>Rows per page <select class="oc-select" data-oc-page-size="" aria-label="Rows per page"><option>5</option><option>10</option><option>25</option></select></label>
          <nav class="oc-data-table-pager" data-oc-pager="" aria-label="Pagination"></nav>
        </div>
      </div>
    </section>
    """
}
```

### Server-driven: trash pills, columns and loading

The Livewire table (`Omniacss\Livewire\DataTable`) renders this block from the server: search, sort and pages run in the query. It now also has the trash pills (`$trashed`, automatic for a model with SoftDeletes, or your own `trashedOptions()` and `applyTrashed()`), a column chooser (`columnChooser()`, the hidden keys in `$hidden`) and skeleton rows while a request runs. The preview shows the markup it renders; the button switches the loading state. The React, Vue and Blade tabs build the same block and ask the server for every page; a ready-made table with its own layout is the [server-driven Data table](https://omniaui.eu/ui/components/data-table#server) component.

#### Data table - server-driven block

HTML:

```html
<!-- What the Livewire table renders (wire: attributes left out). While a request runs, aria-busy="true" on the card
     shows the skeleton body instead of the rows. -->
<p class="mh-0 mt-0 mb-0.7">
  <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" id="oc-block-server-busy" aria-pressed="false">Show the loading state</button>
</p>
<section class="oc-card oc-block-datatable" id="oc-block-server">
  <header class="oc-block-datatable-head">
    <div>
      <h2 class="oc-block-datatable-title">Articles</h2>
      <p class="oc-block-datatable-description">Search, sort and pages run on the server.</p>
    </div>
  </header>
  <div class="oc-block-datatable-body">
    <div class="oc-table-toolbar">
      <input class="oc-input" type="search" placeholder="Search..." aria-label="Search...">
      <div class="oc-filter-pills" role="group" aria-label="Trash filter">
        <button class="oc-filter-pill" type="button" aria-current="true">Active only</button>
        <button class="oc-filter-pill" type="button">Including trash</button>
        <button class="oc-filter-pill" type="button">Archive only</button>
      </div>
      <span class="oc-table-toolbar-spacer"></span>
      <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" popovertarget="oc-block-server-columns">Columns</button>
      <div class="oc-dropdown-menu oc-data-table-colpick" id="oc-block-server-columns" popover="auto">
        <p class="oc-data-table-colpick-title">Columns</p>
        <label class="oc-dropdown-item"><input type="checkbox" checked="" disabled=""> Name</label>
        <label class="oc-dropdown-item"><input type="checkbox" checked=""> Article ID</label>
        <label class="oc-dropdown-item"><input type="checkbox" checked=""> Price</label>
        <label class="oc-dropdown-item"><input type="checkbox"> Supplier</label>
      </div>
    </div>
    <div class="oc-table-wrap">
      <table class="oc-table">
        <thead>
          <tr>
            <th aria-sort="ascending"><a class="oc-table-sort" href="#">Name</a></th>
            <th><a class="oc-table-sort" href="#">Article ID</a></th>
            <th data-numeric=""><a class="oc-table-sort" href="#">Price</a></th>
            <th><span class="oc-visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody class="oc-data-table-skeleton-body" aria-hidden="true">
          <tr class="oc-data-table-skeleton">
            <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td data-numeric=""><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td></td>
          </tr>
          <tr class="oc-data-table-skeleton">
            <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td data-numeric=""><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td></td>
          </tr>
          <tr class="oc-data-table-skeleton">
            <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td data-numeric=""><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td></td>
          </tr>
          <tr class="oc-data-table-skeleton">
            <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td data-numeric=""><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
            <td></td>
          </tr>
        </tbody>
        <tbody class="oc-block-datatable-rows">
          <tr>
            <td>Article 1</td>
            <td>ART-1000</td>
            <td data-numeric="">4.95</td>
            <td class="oc-table-actions"><a class="oc-table-row-action" href="#">Edit</a></td>
          </tr>
          <tr>
            <td>Article 2</td>
            <td>ART-1007</td>
            <td data-numeric="">41.95</td>
            <td class="oc-table-actions"><a class="oc-table-row-action" href="#">Edit</a></td>
          </tr>
          <tr>
            <td>Article 3</td>
            <td>ART-1014</td>
            <td data-numeric="">78.95</td>
            <td class="oc-table-actions"><a class="oc-table-row-action" href="#">Edit</a></td>
          </tr>
          <tr>
            <td>Article 4</td>
            <td>ART-1021</td>
            <td data-numeric="">25.95</td>
            <td class="oc-table-actions"><a class="oc-table-row-action" href="#">Edit</a></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="oc-table-footer">
      <span>Showing 1 to 4 of 4 entries</span>
      <label>
        Rows per page
        <select class="oc-select" aria-label="Rows per page">
          <option>10</option>
          <option>25</option>
          <option>50</option>
        </select>
      </label>
    </div>
  </div>
</section>
```

React:

```tsx
import { useEffect, useState } from "react";
import { Pagination } from "@birdycom/omniaui-react";

// The block itself, filled from the server: every change (search, trash pill, sort, rows per page) asks for one page.
// GET /api/articles?q=&trashed=active&sort=name&dir=asc&per=10&page=1 answers, for this preview:
//   { "total": 4, "rows": [
//     { "id": 1, "name": "Article 1", "sku": "ART-1000", "price": "4.95", "supplier": "Company 1" },
//     { "id": 2, "name": "Article 2", "sku": "ART-1007", "price": "41.95", "supplier": "Company 2" },
//     { "id": 3, "name": "Article 3", "sku": "ART-1014", "price": "78.95", "supplier": "Company 1" },
//     { "id": 4, "name": "Article 4", "sku": "ART-1021", "price": "25.95", "supplier": "Company 3" } ] }
// and the footer then reads "Showing 1 to 4 of 4 entries".
type Article = { id: number; name: string; sku: string; price: string; supplier: string };
type Key = "name" | "sku" | "price" | "supplier";
type Trashed = "active" | "all" | "archived";

const columns: { key: Key; label: string; numeric?: boolean; hideable?: boolean }[] = [
  { key: "name", label: "Name", hideable: false },
  { key: "sku", label: "Article ID" },
  { key: "price", label: "Price", numeric: true },
  { key: "supplier", label: "Supplier" },
];
const pills: { value: Trashed; label: string }[] = [
  { value: "active", label: "Active only" },
  { value: "all", label: "Including trash" },
  { value: "archived", label: "Archive only" },
];

export function ArticlesTable() {
  const [search, setSearch] = useState("");
  const [trashed, setTrashed] = useState<Trashed>("active");
  const [sort, setSort] = useState<{ key: Key; dir: "asc" | "desc" }>({ key: "name", dir: "asc" });
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [hidden, setHidden] = useState<Key[]>(["supplier"]);
  const [data, setData] = useState<{ rows: Article[]; total: number }>({ rows: [], total: 0 });
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      setBusy(true);
      const query = new URLSearchParams({ q: search, trashed, sort: sort.key, dir: sort.dir, per: String(perPage), page: String(page) });
      fetch(`/api/articles?${query}`, { signal: ctrl.signal })
        .then((res) => res.json())
        .then((json: { rows: Article[]; total: number }) => {
          setData(json);
          setBusy(false);
        })
        .catch(() => {}); // aborted: a newer query replaced this one
    }, 300); // wait until the typing stops
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [search, trashed, sort, perPage, page]);

  const shown = columns.filter((c) => c.hideable === false || !hidden.includes(c.key));
  const from = data.total ? (page - 1) * perPage + 1 : 0;
  const to = Math.min(page * perPage, data.total);
  const toggleColumn = (key: Key) => setHidden((h) => (h.includes(key) ? h.filter((k) => k !== key) : [...h, key]));
  const sortBy = (key: Key) => {
    setSort((s) => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }));
    setPage(1);
  };

  return (
    <>
      {/* Demo only: the table sets the loading state itself while a request runs. */}
      <p className="mh-0 mt-0 mb-0.7">
        <button className="oc-btn oc-btn--outline oc-btn--sm" type="button" aria-pressed={busy} onClick={() => setBusy((b) => !b)}>Show the loading state</button>
      </p>
      <section className="oc-card oc-block-datatable" id="oc-block-server" aria-busy={busy || undefined}>
        <header className="oc-block-datatable-head">
          <div>
            <h2 className="oc-block-datatable-title">Articles</h2>
            <p className="oc-block-datatable-description">Search, sort and pages run on the server.</p>
          </div>
        </header>
        <div className="oc-block-datatable-body">
          <div className="oc-table-toolbar">
            <input className="oc-input" type="search" placeholder="Search..." aria-label="Search..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
            <div className="oc-filter-pills" role="group" aria-label="Trash filter">
              {pills.map((p) => (
                <button key={p.value} className="oc-filter-pill" type="button" aria-current={trashed === p.value || undefined} onClick={() => { setTrashed(p.value); setPage(1); }}>{p.label}</button>
              ))}
            </div>
            <span className="oc-table-toolbar-spacer"></span>
            <button className="oc-btn oc-btn--outline oc-btn--sm" type="button" popoverTarget="oc-block-server-columns">Columns</button>
            <div className="oc-dropdown-menu oc-data-table-colpick" id="oc-block-server-columns" popover="auto">
              <p className="oc-data-table-colpick-title">Columns</p>
              {columns.map((c) => (
                <label key={c.key} className="oc-dropdown-item">
                  <input type="checkbox" checked={c.hideable === false || !hidden.includes(c.key)} disabled={c.hideable === false} onChange={() => toggleColumn(c.key)} /> {c.label}
                </label>
              ))}
            </div>
          </div>
          <div className="oc-table-wrap">
            <table className="oc-table">
              <thead>
                <tr>
                  {shown.map((c) => (
                    <th key={c.key} aria-sort={sort.key === c.key ? (sort.dir === "asc" ? "ascending" : "descending") : undefined} data-numeric={c.numeric || undefined}>
                      <a className="oc-table-sort" href="#" onClick={(e) => { e.preventDefault(); sortBy(c.key); }}>{c.label}</a>
                    </th>
                  ))}
                  <th><span className="oc-visually-hidden">Actions</span></th>
                </tr>
              </thead>
              <tbody className="oc-data-table-skeleton-body" aria-hidden="true">
                {Array.from({ length: Math.max(1, Math.min(data.rows.length || perPage, 10)) }, (_, i) => (
                  <tr key={i} className="oc-data-table-skeleton">
                    {shown.map((c) => (
                      <td key={c.key} data-numeric={c.numeric || undefined}><span className="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                    ))}
                    <td></td>
                  </tr>
                ))}
              </tbody>
              <tbody className="oc-block-datatable-rows">
                {data.rows.map((row) => (
                  <tr key={row.id}>
                    {shown.map((c) => (
                      <td key={c.key} data-numeric={c.numeric || undefined}>{row[c.key]}</td>
                    ))}
                    <td className="oc-table-actions"><a className="oc-table-row-action" href={`/articles/${row.id}/edit`}>Edit</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="oc-table-footer">
            <span>{data.total ? `Showing ${from} to ${to} of ${data.total} entries` : "No entries"}</span>
            <label>
              Rows per page{" "}
              <select className="oc-select" aria-label="Rows per page" value={perPage} onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1); }}>
                {[10, 25, 50].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            {data.total > perPage && <Pagination page={page} pageCount={Math.ceil(data.total / perPage)} onPageChange={setPage} />}
          </div>
        </div>
      </section>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { OcPagination } from '@birdycom/omniaui-vue'

// The block itself, filled from the server: every change (search, trash pill, sort, rows per page) asks for one page.
// GET /api/articles?q=&trashed=active&sort=name&dir=asc&per=10&page=1 answers, for this preview:
//   { "total": 4, "rows": [
//     { "id": 1, "name": "Article 1", "sku": "ART-1000", "price": "4.95", "supplier": "Company 1" },
//     { "id": 2, "name": "Article 2", "sku": "ART-1007", "price": "41.95", "supplier": "Company 2" },
//     { "id": 3, "name": "Article 3", "sku": "ART-1014", "price": "78.95", "supplier": "Company 1" },
//     { "id": 4, "name": "Article 4", "sku": "ART-1021", "price": "25.95", "supplier": "Company 3" } ] }
// and the footer then reads "Showing 1 to 4 of 4 entries".
type Article = { id: number; name: string; sku: string; price: string; supplier: string }
type Key = 'name' | 'sku' | 'price' | 'supplier'
type Trashed = 'active' | 'all' | 'archived'

const columns: { key: Key; label: string; numeric?: boolean; hideable?: boolean }[] = [
  { key: 'name', label: 'Name', hideable: false },
  { key: 'sku', label: 'Article ID' },
  { key: 'price', label: 'Price', numeric: true },
  { key: 'supplier', label: 'Supplier' },
]
const pills: { value: Trashed; label: string }[] = [
  { value: 'active', label: 'Active only' },
  { value: 'all', label: 'Including trash' },
  { value: 'archived', label: 'Archive only' },
]

const search = ref('')
const trashed = ref<Trashed>('active')
const sort = ref<{ key: Key; dir: 'asc' | 'desc' }>({ key: 'name', dir: 'asc' })
const perPage = ref(10)
const page = ref(1)
const hidden = ref<Key[]>(['supplier'])
const rows = ref<Article[]>([])
const total = ref(0)
const busy = ref(true)

const shown = computed(() => columns.filter((c) => c.hideable === false || !hidden.value.includes(c.key)))
const from = computed(() => (total.value ? (page.value - 1) * perPage.value + 1 : 0))
const to = computed(() => Math.min(page.value * perPage.value, total.value))
const skeletonRows = computed(() => Math.max(1, Math.min(rows.value.length || perPage.value, 10)))

let ctrl: AbortController | undefined
let timer: ReturnType<typeof setTimeout> | undefined
watch([search, trashed, sort, perPage, page], () => {
  clearTimeout(timer)
  timer = setTimeout(async () => { // wait until the typing stops
    ctrl?.abort() // a newer query replaces the running one
    ctrl = new AbortController()
    busy.value = true
    const query = new URLSearchParams({ q: search.value, trashed: trashed.value, sort: sort.value.key, dir: sort.value.dir, per: String(perPage.value), page: String(page.value) })
    try {
      const json: { rows: Article[]; total: number } = await fetch(`/api/articles?${query}`, { signal: ctrl.signal }).then((res) => res.json())
      rows.value = json.rows
      total.value = json.total
      busy.value = false
    } catch {
      // aborted
    }
  }, 300)
}, { immediate: true })

function sortBy(key: Key) {
  sort.value = { key, dir: sort.value.key === key && sort.value.dir === 'asc' ? 'desc' : 'asc' }
  page.value = 1
}
function toggleColumn(key: Key) {
  hidden.value = hidden.value.includes(key) ? hidden.value.filter((k) => k !== key) : [...hidden.value, key]
}
</script>

<template>
  <!-- Demo only: the table sets the loading state itself while a request runs. -->
  <p class="mh-0 mt-0 mb-0.7">
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" :aria-pressed="busy" @click="busy = !busy">Show the loading state</button>
  </p>
  <section class="oc-card oc-block-datatable" id="oc-block-server" :aria-busy="busy || undefined">
    <header class="oc-block-datatable-head">
      <div>
        <h2 class="oc-block-datatable-title">Articles</h2>
        <p class="oc-block-datatable-description">Search, sort and pages run on the server.</p>
      </div>
    </header>
    <div class="oc-block-datatable-body">
      <div class="oc-table-toolbar">
        <input v-model="search" class="oc-input" type="search" placeholder="Search..." aria-label="Search..." @input="page = 1">
        <div class="oc-filter-pills" role="group" aria-label="Trash filter">
          <button v-for="p in pills" :key="p.value" class="oc-filter-pill" type="button" :aria-current="trashed === p.value || undefined" @click="trashed = p.value; page = 1">{{ p.label }}</button>
        </div>
        <span class="oc-table-toolbar-spacer"></span>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" popovertarget="oc-block-server-columns">Columns</button>
        <div class="oc-dropdown-menu oc-data-table-colpick" id="oc-block-server-columns" popover="auto">
          <p class="oc-data-table-colpick-title">Columns</p>
          <label v-for="c in columns" :key="c.key" class="oc-dropdown-item">
            <input type="checkbox" :checked="c.hideable === false || !hidden.includes(c.key)" :disabled="c.hideable === false" @change="toggleColumn(c.key)"> {{ c.label }}
          </label>
        </div>
      </div>
      <div class="oc-table-wrap">
        <table class="oc-table">
          <thead>
            <tr>
              <th v-for="c in shown" :key="c.key" :aria-sort="sort.key === c.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined" :data-numeric="c.numeric || undefined">
                <a class="oc-table-sort" href="#" @click.prevent="sortBy(c.key)">{{ c.label }}</a>
              </th>
              <th><span class="oc-visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody class="oc-data-table-skeleton-body" aria-hidden="true">
            <tr v-for="i in skeletonRows" :key="i" class="oc-data-table-skeleton">
              <td v-for="c in shown" :key="c.key" :data-numeric="c.numeric || undefined"><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
              <td></td>
            </tr>
          </tbody>
          <tbody class="oc-block-datatable-rows">
            <tr v-for="row in rows" :key="row.id">
              <td v-for="c in shown" :key="c.key" :data-numeric="c.numeric || undefined">{{ row[c.key] }}</td>
              <td class="oc-table-actions"><a class="oc-table-row-action" :href="`/articles/${row.id}/edit`">Edit</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="oc-table-footer">
        <span>{{ total ? `Showing ${from} to ${to} of ${total} entries` : 'No entries' }}</span>
        <label>
          Rows per page
          <select v-model.number="perPage" class="oc-select" aria-label="Rows per page" @change="page = 1">
            <option v-for="n in [10, 25, 50]" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <OcPagination v-if="total > perPage" v-model="page" :pages="Math.ceil(total / perPage)" />
      </div>
    </div>
  </section>
</template>
```

Blade:

```blade
{{-- Without Livewire: the block itself in a Blade view, filled by a controller. One GET form carries search, trash pill,
     sort, rows per page and columns in the query string, so every change is one request to the server.

     Route::get('/articles', function (Illuminate\Http\Request $request) {
         $columns = ['name' => 'Name', 'sku' => 'Article ID', 'price' => 'Price', 'supplier' => 'Supplier'];
         $sort = array_key_exists($request->query('sort', ''), $columns) ? $request->query('sort') : 'name';
         $dir = $request->query('dir') === 'desc' ? 'desc' : 'asc';
         $trashed = in_array($request->query('trashed'), ['all', 'archived'], true) ? $request->query('trashed') : 'active';
         $per = in_array($request->integer('per'), [10, 25, 50], true) ? $request->integer('per') : 10;
         $shown = array_values(array_unique(['name', ...array_intersect((array) $request->query('cols', ['sku', 'price']), array_keys($columns))]));
         $articles = DB::table('articles')
             ->when($request->query('q'), fn ($q, $term) => $q->where(fn ($w) => $w->where('name', 'like', "%{$term}%")->orWhere('sku', 'like', "%{$term}%")))
             ->when($trashed === 'active', fn ($q) => $q->where('status', '!=', 'Archived'))
             ->when($trashed === 'archived', fn ($q) => $q->where('status', 'Archived'))
             ->orderBy($sort, $dir)
             ->paginate($per)
             ->withQueryString();

         return view('articles.index', compact('articles', 'columns', 'shown', 'sort', 'dir', 'trashed', 'per'));
     });

     For this preview the query returns 4 rows: Article 1 (ART-1000, 4.95), Article 2 (ART-1007, 41.95),
     Article 3 (ART-1014, 78.95) and Article 4 (ART-1021, 25.95); the footer then reads "Showing 1 to 4 of 4 entries". --}}
@php
    $pills = ['active' => 'Active only', 'all' => 'Including trash', 'archived' => 'Archive only'];
@endphp
{{-- Demo only: while the next page loads, aria-busy on the card shows the skeleton rows (the form sets it on submit). --}}
<p class="mh-0 mt-0 mb-0.7">
  <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" id="oc-block-server-busy" aria-pressed="false" onclick="const on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', on); document.getElementById('oc-block-server').toggleAttribute('aria-busy', on)">Show the loading state</button>
</p>
<form method="get" action="{{ url()->current() }}" onsubmit="document.getElementById('oc-block-server').setAttribute('aria-busy', 'true')">
  <input type="hidden" name="sort" value="{{ $sort }}">
  <input type="hidden" name="dir" value="{{ $dir }}">
  <input type="hidden" name="cols[]" value="name">
  <section class="oc-card oc-block-datatable" id="oc-block-server">
    <header class="oc-block-datatable-head">
      <div>
        <h2 class="oc-block-datatable-title">Articles</h2>
        <p class="oc-block-datatable-description">Search, sort and pages run on the server.</p>
      </div>
    </header>
    <div class="oc-block-datatable-body">
      <div class="oc-table-toolbar">
        <input class="oc-input" type="search" name="q" value="{{ request('q') }}" placeholder="Search..." aria-label="Search...">
        <div class="oc-filter-pills" role="group" aria-label="Trash filter">
          @foreach ($pills as $value => $label)
            <button class="oc-filter-pill" type="submit" name="trashed" value="{{ $value }}" @if ($trashed === $value) aria-current="true" @endif>{{ $label }}</button>
          @endforeach
        </div>
        <span class="oc-table-toolbar-spacer"></span>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" popovertarget="oc-block-server-columns">Columns</button>
        <div class="oc-dropdown-menu oc-data-table-colpick" id="oc-block-server-columns" popover="auto">
          <p class="oc-data-table-colpick-title">Columns</p>
          @foreach ($columns as $key => $label)
            <label class="oc-dropdown-item"><input type="checkbox" name="cols[]" value="{{ $key }}" onchange="this.form.requestSubmit()" @checked(in_array($key, $shown, true)) @disabled($key === 'name')> {{ $label }}</label>
          @endforeach
        </div>
      </div>
      <div class="oc-table-wrap">
        <table class="oc-table">
          <thead>
            <tr>
              @foreach ($shown as $key)
                <th @if ($sort === $key) aria-sort="{{ $dir === 'desc' ? 'descending' : 'ascending' }}" @endif @if ($key === 'price') data-numeric @endif>
                  <a class="oc-table-sort" href="{{ request()->fullUrlWithQuery(['sort' => $key, 'dir' => $sort === $key && $dir === 'asc' ? 'desc' : 'asc', 'page' => null]) }}">{{ $columns[$key] }}</a>
                </th>
              @endforeach
              <th><span class="oc-visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody class="oc-data-table-skeleton-body" aria-hidden="true">
            @foreach (range(1, max(1, min(10, $articles->count() ?: $per))) as $i)
              <tr class="oc-data-table-skeleton">
                @foreach ($shown as $key)
                  <td @if ($key === 'price') data-numeric @endif><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                @endforeach
                <td></td>
              </tr>
            @endforeach
          </tbody>
          <tbody class="oc-block-datatable-rows">
            @foreach ($articles as $article)
              <tr>
                @foreach ($shown as $key)
                  <td @if ($key === 'price') data-numeric @endif>{{ $article->{$key} }}</td>
                @endforeach
                <td class="oc-table-actions"><a class="oc-table-row-action" href="{{ url('/articles/'.$article->id.'/edit') }}">Edit</a></td>
              </tr>
            @endforeach
          </tbody>
        </table>
      </div>
      <div class="oc-table-footer">
        <span>{{ $articles->total() ? "Showing {$articles->firstItem()} to {$articles->lastItem()} of {$articles->total()} entries" : 'No entries' }}</span>
        <label>
          Rows per page
          <select class="oc-select" name="per" aria-label="Rows per page" onchange="this.form.requestSubmit()">
            @foreach ([10, 25, 50] as $n)
              <option value="{{ $n }}" @selected($per === $n)>{{ $n }}</option>
            @endforeach
          </select>
        </label>
        <x-oc::pagination :paginator="$articles" />
      </div>
    </div>
  </section>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Database\Eloquent\Builder as EloquentBuilder;
use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\DB;
use Omniacss\Livewire\DataTable;

// This class renders the block of the preview: search, sort, pages and the trash pills run in the query on the server.
// While a request runs, wire:loading sets aria-busy on the card and the skeleton rows show (the preview's
// "Show the loading state" button only switches that state by hand). For this preview the query returns 4 rows:
// Article 1 (ART-1000, 4.95), Article 2 (ART-1007, 41.95), Article 3 (ART-1014, 78.95), Article 4 (ART-1021, 25.95).
// The view of the package renders the texts: Search..., Active only / Including trash / Archive only, Columns, Actions,
// Edit (from actions()), Rows per page (10, 25, 50) and "Showing 1 to 4 of 4 entries".
class ArticlesServerTable extends DataTable
{
    // The column chooser starts with Supplier hidden.
    public array $hidden = ['supplier'];

    public function mount(): void
    {
        // Sorted by name unless the URL (?sort=) says otherwise.
        if ($this->sortBy === '') {
            $this->sortBy = 'name';
        }
    }

    protected function title(): ?string
    {
        return 'Articles';
    }

    protected function description(): ?string
    {
        return 'Search, sort and pages run on the server.';
    }

    protected function columns(): array
    {
        return [
            'name' => ['label' => 'Name', 'hideable' => false],
            'sku' => 'Article ID',
            'price' => ['label' => 'Price', 'numeric' => true, 'searchable' => false],
            'supplier' => 'Supplier',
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

    // As many skeleton rows as the list usually has (default: the page size, at most 10).
    protected function skeletonRows(): int
    {
        return 4;
    }

    protected function actions(mixed $row): array
    {
        return [['label' => 'Edit', 'href' => url('/articles/'.$row->id.'/edit')]];
    }
}

{{-- resources/views/articles/index.blade.php --}}
<livewire:articles-server-table />
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- What the Livewire table renders (wire: attributes left out). While a request runs, aria-busy="true" on the card
         shows the skeleton body instead of the rows. -->
    <p class="mh-0 mt-0 mb-0.7">
      <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" id="oc-block-server-busy" aria-pressed="false">Show the loading state</button>
    </p>
    <section class="oc-card oc-block-datatable" id="oc-block-server">
      <header class="oc-block-datatable-head">
        <div>
          <h2 class="oc-block-datatable-title">Articles</h2>
          <p class="oc-block-datatable-description">Search, sort and pages run on the server.</p>
        </div>
      </header>
      <div class="oc-block-datatable-body">
        <div class="oc-table-toolbar">
          <input class="oc-input" type="search" placeholder="Search..." aria-label="Search...">
          <div class="oc-filter-pills" role="group" aria-label="Trash filter">
            <button class="oc-filter-pill" type="button" aria-current="true">Active only</button>
            <button class="oc-filter-pill" type="button">Including trash</button>
            <button class="oc-filter-pill" type="button">Archive only</button>
          </div>
          <span class="oc-table-toolbar-spacer"></span>
          <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" popovertarget="oc-block-server-columns">Columns</button>
          <div class="oc-dropdown-menu oc-data-table-colpick" id="oc-block-server-columns" popover="auto">
            <p class="oc-data-table-colpick-title">Columns</p>
            <label class="oc-dropdown-item"><input type="checkbox" checked="" disabled=""> Name</label>
            <label class="oc-dropdown-item"><input type="checkbox" checked=""> Article ID</label>
            <label class="oc-dropdown-item"><input type="checkbox" checked=""> Price</label>
            <label class="oc-dropdown-item"><input type="checkbox"> Supplier</label>
          </div>
        </div>
        <div class="oc-table-wrap">
          <table class="oc-table">
            <thead>
              <tr>
                <th aria-sort="ascending"><a class="oc-table-sort" href="#">Name</a></th>
                <th><a class="oc-table-sort" href="#">Article ID</a></th>
                <th data-numeric=""><a class="oc-table-sort" href="#">Price</a></th>
                <th><span class="oc-visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody class="oc-data-table-skeleton-body" aria-hidden="true">
              <tr class="oc-data-table-skeleton">
                <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td data-numeric=""><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td></td>
              </tr>
              <tr class="oc-data-table-skeleton">
                <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td data-numeric=""><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td></td>
              </tr>
              <tr class="oc-data-table-skeleton">
                <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td data-numeric=""><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td></td>
              </tr>
              <tr class="oc-data-table-skeleton">
                <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td data-numeric=""><span class="oc-skeleton oc-data-table-skeleton-bar"></span></td>
                <td></td>
              </tr>
            </tbody>
            <tbody class="oc-block-datatable-rows">
              <tr>
                <td>Article 1</td>
                <td>ART-1000</td>
                <td data-numeric="">4.95</td>
                <td class="oc-table-actions"><a class="oc-table-row-action" href="#">Edit</a></td>
              </tr>
              <tr>
                <td>Article 2</td>
                <td>ART-1007</td>
                <td data-numeric="">41.95</td>
                <td class="oc-table-actions"><a class="oc-table-row-action" href="#">Edit</a></td>
              </tr>
              <tr>
                <td>Article 3</td>
                <td>ART-1014</td>
                <td data-numeric="">78.95</td>
                <td class="oc-table-actions"><a class="oc-table-row-action" href="#">Edit</a></td>
              </tr>
              <tr>
                <td>Article 4</td>
                <td>ART-1021</td>
                <td data-numeric="">25.95</td>
                <td class="oc-table-actions"><a class="oc-table-row-action" href="#">Edit</a></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="oc-table-footer">
          <span>Showing 1 to 4 of 4 entries</span>
          <label>
            Rows per page
            <select class="oc-select" aria-label="Rows per page">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
          </label>
        </div>
      </div>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add data-table
# React, Vue and Blade
npx omniaui add data-table -f react
npx omniaui add data-table -f vue
npx omniaui add data-table -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: title, description, header actions, toolbar, table, footer.

| Class / attribute | Description |
| --- | --- |
| `.oc-card.oc-block-datatable` | Card root |
| `.oc-block-datatable-head / -title / -description` | Card header area |
| `.oc-block-datatable-body` | Padded body |
| `.oc-table-toolbar` | Search + filters row (`.oc-table-toolbar-spacer` pushes items right) |
| `[data-oc-data-table]` | On the card: `data-table.js` wires search, pills, sort, selection, pages (`data-oc-live="true"` = the demo changes its own rows) |
| `.oc-filter-pills / .oc-filter-pill` | Status filter (`data-oc-filter="active\|all\|archived"`, `aria-current="true"`); links server side |
| `.oc-block-datatable-bulk` | Selection bar (appears when rows are selected) |
| `.oc-table-wrap > .oc-table` | Table with `.oc-table-sort` headers, `.oc-table-actions` cells (see Table) |
| `.oc-table-footer` | Count (`data-oc-summary`), page size (`data-oc-page-size`) and pages (`data-oc-pager`; server side `.oc-pagination`) |
| `[aria-busy="true"]` + `tbody.oc-data-table-skeleton-body` | Livewire: `wire:loading` sets `aria-busy` on the card while a request runs; the skeleton body then replaces `tbody.oc-block-datatable-rows` |
| `.oc-data-table-colpick` | Column chooser in the toolbar (a popover; it stays open while Livewire updates the table) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockDataTable } from "@birdycom/omniaui-react";
<BlockDataTable />
<!-- Vue -->
import { OcBlockDataTable } from "@birdycom/omniaui-vue";
<OcBlockDataTable />
<!-- Laravel Blade -->
<x-oc::block.data-table />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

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
| `packages/blocks/src/blocks.css` | Styles |
| `packages/blocks/blocks/data-table.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockDataTable.tsx` / `packages/vue/src/blocks/OcBlockDataTable.vue` | Wrappers |
| `resources/views/components/block/data-table.blade.php` | Laravel: `<x-oc::block.data-table>` |
