# Table actions

Source: https://omniaui.eu/ui/components/table-actions (version 0.19.11)

Row actions for a data table: a few small icon buttons, or one "more" button that opens a menu. Both live in the existing `td.oc-table-actions` cell. The menu is a native popover, so it needs no JavaScript. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Icon actions

Use icon actions when a row has two or three actions. Each icon needs an `aria-label` (screen readers) and a `title` (tooltip). Put `oc-table-actions--tinted` on the cell for the standard look: a light tint at rest (view = `--success` green, edit = `--info` blue, delete = `--destructive` red), stronger on hover, under a column header that reads Actions. Snippet: `packages/ui/snippets/table-actions.html`.

#### Icon actions

HTML:

```html
<div class="oc-table-wrap">
  <table class="oc-table">
    <thead><tr><th>Name</th><th>E-mail</th><th class="oc-table-actions">Actions</th></tr></thead>
    <tbody>
      <tr>
        <td>Contact 1</td><td>info@contact1.example</td>
        <td class="oc-table-actions oc-table-actions--icons oc-table-actions--tinted">
          <a class="oc-table-actions-icon oc-table-actions-icon--success oc-tooltip" href="#demo" aria-label="View Contact 1" data-tooltip="View"><svg data-icon="mdi:eye-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0" /></svg></a>
          <a class="oc-table-actions-icon oc-table-actions-icon--info oc-tooltip" href="#demo" aria-label="Edit Contact 1" data-tooltip="Edit"><svg data-icon="mdi:pencil-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a>
          <button class="oc-table-actions-icon oc-table-actions-icon--destructive oc-tooltip" type="button" aria-label="Delete Contact 1" data-tooltip="Delete"><svg data-icon="mdi:trash-can-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button>
        </td>
      </tr>
      <tr>
        <td>Contact 3</td><td>info@contact3.example</td>
        <td class="oc-table-actions oc-table-actions--icons oc-table-actions--tinted">
          <a class="oc-table-actions-icon oc-table-actions-icon--success oc-tooltip" href="#demo" aria-label="View Contact 3" data-tooltip="View"><svg data-icon="mdi:eye-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0" /></svg></a>
          <a class="oc-table-actions-icon oc-table-actions-icon--info oc-tooltip" href="#demo" aria-label="Edit Contact 3" data-tooltip="Edit"><svg data-icon="mdi:pencil-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a>
          <button class="oc-table-actions-icon oc-table-actions-icon--destructive oc-tooltip" type="button" aria-label="Delete Contact 3" data-tooltip="Delete (locked)" disabled><svg data-icon="mdi:trash-can-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

React:

```tsx
import { Table, TableActionIcon, TableActions, Webicon } from "@birdycom/omniaui-react";

const contacts = [
  { id: 1, name: "Contact 1", email: "info@contact1.example", locked: false },
  { id: 3, name: "Contact 3", email: "info@contact3.example", locked: true },
];

function remove(id: number) {
  // ask for confirmation, then delete
}

export function Example() {
  return (
    <Table>
      <thead><tr><th>Name</th><th>E-mail</th><th className="oc-table-actions">Actions</th></tr></thead>
      <tbody>
        {contacts.map((c) => (
          <tr key={c.id}>
            <td>{c.name}</td><td>{c.email}</td>
            <TableActions tinted className="oc-table-actions--icons">
              <TableActionIcon label={`View ${c.name}`} tone="success" href={`/contacts/${c.id}`}><Webicon name="mdi:eye-outline" /></TableActionIcon>
              <TableActionIcon label={`Edit ${c.name}`} tone="info" href={`/contacts/${c.id}/edit`}><Webicon name="mdi:pencil-outline" /></TableActionIcon>
              <TableActionIcon label={`Delete ${c.name}`} tone="destructive" disabled={c.locked} onClick={() => remove(c.id)}><Webicon name="mdi:trash-can-outline" /></TableActionIcon>
            </TableActions>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTableActions, OcWebicon } from "@birdycom/omniaui-vue";

const contacts = [
  { id: 1, name: "Contact 1", email: "info@contact1.example", locked: false },
  { id: 3, name: "Contact 3", email: "info@contact3.example", locked: true },
];

function remove(id: number) {
  // ask for confirmation, then delete
}
</script>

<template>
  <div class="oc-table-wrap">
    <table class="oc-table">
      <thead><tr><th>Name</th><th>E-mail</th><th class="oc-table-actions">Actions</th></tr></thead>
      <tbody>
        <tr v-for="c in contacts" :key="c.id">
          <td>{{ c.name }}</td><td>{{ c.email }}</td>
          <OcTableActions tinted>
            <a class="oc-table-actions-icon oc-table-actions-icon--success oc-tooltip" :href="`/contacts/${c.id}`" :aria-label="`View ${c.name}`" data-tooltip="View"><OcWebicon name="mdi:eye-outline" /></a>
            <a class="oc-table-actions-icon oc-table-actions-icon--info oc-tooltip" :href="`/contacts/${c.id}/edit`" :aria-label="`Edit ${c.name}`" data-tooltip="Edit"><OcWebicon name="mdi:pencil-outline" /></a>
            <button class="oc-table-actions-icon oc-table-actions-icon--destructive oc-tooltip" type="button" :aria-label="`Delete ${c.name}`" data-tooltip="Delete" :disabled="c.locked" @click="remove(c.id)"><OcWebicon name="mdi:trash-can-outline" /></button>
          </OcTableActions>
        </tr>
      </tbody>
    </table>
  </div>
</template>
```

Blade:

```blade
<x-oc::table>
    <thead><tr><th>Name</th><th>E-mail</th><th class="oc-table-actions">Actions</th></tr></thead>
    <tbody>
        <tr>
            <td>Contact 1</td><td>info@contact1.example</td>
            <x-oc::table-actions tinted>
                <a class="oc-table-actions-icon oc-table-actions-icon--success oc-tooltip" href="#demo" aria-label="View Contact 1" data-tooltip="View"><x-oc::webicon name="mdi:eye-outline" /></a>
                <a class="oc-table-actions-icon oc-table-actions-icon--info oc-tooltip" href="#demo" aria-label="Edit Contact 1" data-tooltip="Edit"><x-oc::webicon name="mdi:pencil-outline" /></a>
                <button class="oc-table-actions-icon oc-table-actions-icon--destructive oc-tooltip" type="button" aria-label="Delete Contact 1" data-tooltip="Delete"><x-oc::webicon name="mdi:trash-can-outline" /></button>
            </x-oc::table-actions>
        </tr>
        <tr>
            <td>Contact 3</td><td>info@contact3.example</td>
            <x-oc::table-actions tinted>
                <a class="oc-table-actions-icon oc-table-actions-icon--success oc-tooltip" href="#demo" aria-label="View Contact 3" data-tooltip="View"><x-oc::webicon name="mdi:eye-outline" /></a>
                <a class="oc-table-actions-icon oc-table-actions-icon--info oc-tooltip" href="#demo" aria-label="Edit Contact 3" data-tooltip="Edit"><x-oc::webicon name="mdi:pencil-outline" /></a>
                <button class="oc-table-actions-icon oc-table-actions-icon--destructive oc-tooltip" type="button" aria-label="Delete Contact 3" data-tooltip="Delete (locked)" disabled><x-oc::webicon name="mdi:trash-can-outline" /></button>
            </x-oc::table-actions>
        </tr>
    </tbody>
</x-oc::table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TableActionsIconActions extends Component
{
    public array $contacts = [
        ['id' => 1, 'name' => 'Contact 1', 'email' => 'info@contact1.example', 'locked' => false],
        ['id' => 3, 'name' => 'Contact 3', 'email' => 'info@contact3.example', 'locked' => true],
    ];

    public function delete($id): void
    {
        $this->contacts = array_values(array_filter($this->contacts, fn ($c) => $c['id'] !== (int) $id || $c['locked']));
    }

    public function render()
    {
        return view('livewire.table-actions-icon-actions');
    }
}

{{-- resources/views/livewire/table-actions-icon-actions.blade.php --}}
<div>
    <x-oc::table>
        <thead><tr><th>Name</th><th>E-mail</th><th class="oc-table-actions">Actions</th></tr></thead>
        <tbody>
            @foreach ($contacts as $contact)
                <tr wire:key="contact-{{ $contact['id'] }}">
                    <td>{{ $contact['name'] }}</td><td>{{ $contact['email'] }}</td>
                    <x-oc::table-actions tinted>
                        <a class="oc-table-actions-icon oc-table-actions-icon--success oc-tooltip" href="/contacts/{{ $contact['id'] }}" aria-label="View {{ $contact['name'] }}" data-tooltip="View"><x-oc::webicon name="mdi:eye-outline" /></a>
                        <a class="oc-table-actions-icon oc-table-actions-icon--info oc-tooltip" href="/contacts/{{ $contact['id'] }}/edit" aria-label="Edit {{ $contact['name'] }}" data-tooltip="Edit"><x-oc::webicon name="mdi:pencil-outline" /></a>
                        <button class="oc-table-actions-icon oc-table-actions-icon--destructive oc-tooltip" type="button" aria-label="Delete {{ $contact['name'] }}" data-tooltip="Delete" @disabled($contact['locked']) wire:click="delete({{ $contact['id'] }})" wire:confirm="Delete {{ $contact['name'] }}?"><x-oc::webicon name="mdi:trash-can-outline" /></button>
                    </x-oc::table-actions>
                </tr>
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
        <thead><tr><th>Name</th><th>E-mail</th><th class="oc-table-actions">Actions</th></tr></thead>
        <tbody>
          <tr>
            <td>Contact 1</td><td>info@contact1.example</td>
            <td class="oc-table-actions oc-table-actions--icons oc-table-actions--tinted">
              <a class="oc-table-actions-icon oc-table-actions-icon--success oc-tooltip" href="#demo" aria-label="View Contact 1" data-tooltip="View"><svg data-icon="mdi:eye-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0" /></svg></a>
              <a class="oc-table-actions-icon oc-table-actions-icon--info oc-tooltip" href="#demo" aria-label="Edit Contact 1" data-tooltip="Edit"><svg data-icon="mdi:pencil-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a>
              <button class="oc-table-actions-icon oc-table-actions-icon--destructive oc-tooltip" type="button" aria-label="Delete Contact 1" data-tooltip="Delete"><svg data-icon="mdi:trash-can-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button>
            </td>
          </tr>
          <tr>
            <td>Contact 3</td><td>info@contact3.example</td>
            <td class="oc-table-actions oc-table-actions--icons oc-table-actions--tinted">
              <a class="oc-table-actions-icon oc-table-actions-icon--success oc-tooltip" href="#demo" aria-label="View Contact 3" data-tooltip="View"><svg data-icon="mdi:eye-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0" /></svg></a>
              <a class="oc-table-actions-icon oc-table-actions-icon--info oc-tooltip" href="#demo" aria-label="Edit Contact 3" data-tooltip="Edit"><svg data-icon="mdi:pencil-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></a>
              <button class="oc-table-actions-icon oc-table-actions-icon--destructive oc-tooltip" type="button" aria-label="Delete Contact 3" data-tooltip="Delete (locked)" disabled><svg data-icon="mdi:trash-can-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    """
}
```

### Overflow menu

With more actions, or on narrow screens, use one `.oc-table-actions-more` trigger and a `.oc-dropdown-menu[popover]`. The menu opens toward the start edge, because the column sits at the end of the row. The trigger stays highlighted while the menu is open.

#### Overflow menu

HTML:

```html
<div class="oc-table-wrap">
  <table class="oc-table">
    <thead><tr><th>Name</th><th>E-mail</th><th class="w-4"><span class="oc-visually-hidden">Actions</span></th></tr></thead>
    <tbody>
      <tr>
        <td>Contact 2</td><td>info@contact2.example</td>
        <td class="oc-table-actions">
          <button class="oc-table-actions-more" type="button" popovertarget="oc-table-actions-docs-menu" aria-label="Actions for Alan"></button>
          <div class="oc-dropdown-menu" id="oc-table-actions-docs-menu" popover="">
            <a class="oc-dropdown-item" href="#overflow-menu">View</a>
            <a class="oc-dropdown-item" href="#overflow-menu">Edit</a>
            <button class="oc-dropdown-item" type="button">Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button">Delete</button>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

React:

```tsx
import { Table, TableActions, TableActionsMenu } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Table>
      <thead><tr><th>Name</th><th>E-mail</th><th className="w-4"><span className="oc-visually-hidden">Actions</span></th></tr></thead>
      <tbody>
        <tr>
          <td>Contact 2</td><td>info@contact2.example</td>
          <TableActions>
            <TableActionsMenu label="Actions for Contact 2" id="oc-table-actions-docs-menu">
              <a className="oc-dropdown-item" href="#overflow-menu">View</a>
              <a className="oc-dropdown-item" href="#overflow-menu">Edit</a>
              <button className="oc-dropdown-item" type="button">Duplicate</button>
              <div className="oc-dropdown-separator" />
              <button className="oc-dropdown-item oc-dropdown-item--destructive" type="button">Delete</button>
            </TableActionsMenu>
          </TableActions>
        </tr>
      </tbody>
    </Table>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTableActions } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-table-wrap">
    <table class="oc-table">
      <thead><tr><th>Name</th><th>E-mail</th><th class="w-4"><span class="oc-visually-hidden">Actions</span></th></tr></thead>
      <tbody>
        <tr>
          <td>Contact 2</td><td>info@contact2.example</td>
          <OcTableActions menu-label="Actions for Contact 2">
            <a class="oc-dropdown-item" href="#overflow-menu">View</a>
            <a class="oc-dropdown-item" href="#overflow-menu">Edit</a>
            <button class="oc-dropdown-item" type="button">Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button">Delete</button>
          </OcTableActions>
        </tr>
      </tbody>
    </table>
  </div>
</template>
```

Blade:

```blade
<x-oc::table>
    <thead><tr><th>Name</th><th>E-mail</th><th class="w-4"><span class="oc-visually-hidden">Actions</span></th></tr></thead>
    <tbody>
        <tr>
            <td>Contact 2</td><td>info@contact2.example</td>
            <x-oc::table-actions menu="Actions for Contact 2" id="oc-table-actions-docs-menu">
                <a class="oc-dropdown-item" href="#overflow-menu">View</a>
                <a class="oc-dropdown-item" href="#overflow-menu">Edit</a>
                <button class="oc-dropdown-item" type="button">Duplicate</button>
                <div class="oc-dropdown-separator"></div>
                <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button">Delete</button>
            </x-oc::table-actions>
        </tr>
    </tbody>
</x-oc::table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TableActionsOverflowMenu extends Component
{
    public function duplicate(int $id): void
    {
        // Copy contact $id.
    }

    public function delete(int $id): void
    {
        // Delete contact $id.
    }

    public function render()
    {
        return view('livewire.table-actions-overflow-menu');
    }
}

{{-- resources/views/livewire/table-actions-overflow-menu.blade.php --}}
<div>
    <x-oc::table>
        <thead><tr><th>Name</th><th>E-mail</th><th class="w-4"><span class="oc-visually-hidden">Actions</span></th></tr></thead>
        <tbody>
            <tr>
                <td>Contact 2</td><td>info@contact2.example</td>
                <x-oc::table-actions menu="Actions for Contact 2" id="oc-table-actions-docs-menu">
                    <a class="oc-dropdown-item" href="#overflow-menu">View</a>
                    <a class="oc-dropdown-item" href="#overflow-menu">Edit</a>
                    <button class="oc-dropdown-item" type="button" wire:click="duplicate(2)">Duplicate</button>
                    <div class="oc-dropdown-separator"></div>
                    <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" wire:click="delete(2)">Delete</button>
                </x-oc::table-actions>
            </tr>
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
        <thead><tr><th>Name</th><th>E-mail</th><th class="w-4"><span class="oc-visually-hidden">Actions</span></th></tr></thead>
        <tbody>
          <tr>
            <td>Contact 2</td><td>info@contact2.example</td>
            <td class="oc-table-actions">
              <button class="oc-table-actions-more" type="button" popovertarget="oc-table-actions-docs-menu" aria-label="Actions for Alan"></button>
              <div class="oc-dropdown-menu" id="oc-table-actions-docs-menu" popover="">
                <a class="oc-dropdown-item" href="#overflow-menu">View</a>
                <a class="oc-dropdown-item" href="#overflow-menu">Edit</a>
                <button class="oc-dropdown-item" type="button">Duplicate</button>
                <div class="oc-dropdown-separator"></div>
                <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button">Delete</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    """
}
```

## Reference

Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: icon actions, or the trigger plus menu items.

| Class / attribute | Description |
| --- | --- |
| `td.oc-table-actions` | Actions cell from the table component (end aligned, no wrap) |
| `.oc-table-actions--icons` | Tighter gap for a row of icon actions |
| `.oc-table-actions-icon` | Square icon action (`a` or `button`). State: `disabled` / `aria-disabled="true"` |
| `.oc-table-actions-icon--primary / --success / --destructive` | Tone of the action |
| `.oc-table-actions-more[popovertarget]` | Overflow trigger with three CSS dots |
| `.oc-dropdown-menu[popover]` | The overflow menu (dropdown component) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { TableActions } from "@birdycom/omniaui-react";
<TableActions />
<!-- Vue -->
import { OcTableActions } from "@birdycom/omniaui-vue";
<OcTableActions />
<!-- Laravel Blade -->
<x-oc::table-actions />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/table-actions.json` (also in the npm package).

### React

#### `<Table>`

`div.oc-table-wrap > table.oc-table`

| Prop | Type | Description |
| --- | --- | --- |
| `striped` | `boolean` |  |
| `compact` | `boolean` |  |
| `borderless` | `boolean` |  |
| `sticky` | `boolean` |  |
| `caption` | `ReactNode` | `<caption>` text. |
| `wrapClassName` | `string` | Class for the `oc-table-wrap` scroll container. |
| `layout` | `"fixed" \| "auto"` | "auto": columns sized by their content (`.oc-table--auto`); default "fixed". |

Also accepts the attributes of `TableHTMLAttributes<HTMLTableElement>`.

#### `<TableActions>`

### Vue

#### `<OcTable>`

Data table: sortable header (v-model:sort), row selection (v-model:selected), row actions, empty state, density modifiers. Slots: `cell-<key>` (scoped: { row, value }), `actions` (scoped: { row }), `empty`, `footer-<key>` (0.19.1: one per column key, with the `footer` prop for a totals row). Free slot (0.17.0): without `columns` the default slot is the inside of the table (your own thead / tbody / rows, e.g. OcSortableRow), with the same wrapper and modifiers. Classes: .oc-table-wrap > .oc-table(--striped/--compact/--borderless/--sticky), .oc-table-sort, .oc-table-actions, .oc-table-empty; aria-sort / aria-selected / data-numeric attributes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `TableColumn[]` | `() => []` |  |
| `rows` | `Record<string, any>[]` | `() => []` |  |
| `rowKey` | `string` | `'id'` |  |
| `caption` | `string` | — |  |
| `striped` | `boolean` | — |  |
| `compact` | `boolean` | — |  |
| `borderless` | `boolean` | — |  |
| `sticky` | `boolean` | — |  |
| `selectable` | `boolean` | — |  |
| `actionsLabel` | `string` | `'Actions'` |  |
| `selectAllLabel` | `string` | `'Select all'` |  |
| `layout` | `'fixed' \| 'auto'` | — | 'auto': columns sized by their content. |
| `footer` | `Record<string, any>` | — | Footer row (totals): one value per column key, rendered in a <tfoot> that follows the column alignment (numeric columns right). Slots footer-<key> override a cell. |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:selected` | `(string \| number)[]` | `() => []` |
| `v-model:sort` | `TableSort \| null` | `null` |

| Slot |
| --- |
| `default` |
| `` `cell-${col.key}` `` |
| `actions` |
| `empty` |
| `` `footer-${col.key}` `` |

#### `<OcTableActions>`

Row actions cell. Two modes: - no `menuLabel`: the default slot holds icon actions (`a` / `button` with class oc-table-actions-icon(--primary/--info/--success/--destructive)). - with `menuLabel`: a three dots trigger opens a native popover; the default slot holds `.oc-dropdown-item`s. Classes: td.oc-table-actions(--icons/--tinted), .oc-table-actions-icon, .oc-table-actions-more, .oc-dropdown-menu[popover]

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `menuLabel` | `string` | — | Accessible name of the overflow trigger, e.g. "Actions for Ada". Turns on menu mode. |
| `compact` | `boolean` | — | Icons only: the labels (.oc-table-action-label) stay hidden. |
| `tinted` | `boolean` | — | 0.19.1: light tint at rest per tone; a stronger one on hover. |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::table>`

| Prop | Default |
| --- | --- |
| `caption` | `null` |
| `striped` | `false` |
| `compact` | `false` |
| `borderless` | `false` |
| `sticky` | `false` |
| `layout` | `null` |

#### `<x-oc::table.empty>`

| Prop | Default |
| --- | --- |
| `colspan` | `1` |
| `title` | `'Nothing here yet'` |
| `text` | `null` |

#### `<x-oc::table.sort>`

| Prop | Default |
| --- | --- |
| `href` | `'#'` |
| `direction` | `null` |
| `numeric` | `false` |

## Browser support

The menu needs the popover attribute. Anchor positioning places it next to the trigger; without it the menu still opens.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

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

## Source & further reading

CSS: `packages/ui/src/parts/app-table-actions.css`. Wrappers: React `TableActionIcon` / `TableActionsMenu`, Vue `OcTableActions`, Blade `<x-oc::table-actions>`.

- [Table](./table.md)
- [Dropdown](./dropdown.md)
- [MDN: popover](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-table-actions.css` | Styles |
| `packages/ui/snippets/table-actions.html` | Copy-paste markup |
| `packages/react/src/components/TableActions.tsx` / `packages/vue/src/components/OcTableActions.vue` | Wrappers |
| `resources/views/components/table-actions.blade.php` | Laravel: `<x-oc::table-actions>` |
