# Command

Source: https://omniaui.eu/ui/components/command (version 0.19.10)

Styling for a search field plus grouped, selectable results. Put it in a `dialog.oc-modal` for a palette. Filtering and `aria-selected` are driven by the wrapper component (set `hidden` on non-matching items). [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/command.html`.

The look of a command palette: a search field and grouped results, with the selected row, a shortcut and a disabled item. Typing does not filter here; the wrapper component hides the items that do not match.

#### Command

HTML:

```html
<div class="oc-command inline-size-cap-22">
  <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-1-list" aria-autocomplete="list" aria-activedescendant="oc-command-1-1" placeholder="Type a command or search..." aria-label="Search commands">
  <ul class="oc-command-list" role="listbox" id="oc-command-1-list">
    <li class="oc-command-group-label" role="presentation">Suggestions</li>
    <li class="oc-command-item" id="oc-command-1-1" role="option" aria-selected="true">New invoice <span class="oc-command-shortcut">Ctrl N</span></li>
    <li class="oc-command-item" id="oc-command-1-2" role="option">Open contacts</li>
    <li class="oc-command-separator" role="presentation" aria-hidden="true"></li>
    <li class="oc-command-group-label" role="presentation">Settings</li>
    <li class="oc-command-item" id="oc-command-1-3" role="option">Appearance</li>
    <li class="oc-command-item" id="oc-command-1-4" role="option" aria-disabled="true">Billing</li>
  </ul>
  <div class="oc-command-empty" hidden>No results found.</div>
</div>
```

React:

```tsx
import { Command } from "@birdycom/omniaui-react";

const groups = [
  { label: "Suggestions", items: [{ id: "invoice", label: "New invoice", shortcut: "Ctrl N" }, { id: "contacts", label: "Open contacts" }] },
  { label: "Settings", items: [{ id: "appearance", label: "Appearance" }, { id: "billing", label: "Billing", disabled: true }] },
];

function run(id: string) {
  // open the page or action behind the command
}

export function Example() {
  return (
    <Command groups={groups} onSelect={(item) => run(item.id)} />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCommand } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const query = ref("");
const items = [
  { label: "New invoice", value: "invoice", group: "Suggestions", shortcut: "Ctrl N" },
  { label: "Open contacts", value: "contacts", group: "Suggestions" },
  { label: "Appearance", value: "appearance", group: "Settings" },
  { label: "Billing", value: "billing", group: "Settings", disabled: true },
];

function run(item: { value?: string }) {
  // open the page or action behind the command
}
</script>

<template>
  <OcCommand v-model:query="query" :items="items" @select="run" />
</template>
```

Blade:

```blade
<x-oc::command :items="[
    ['group' => 'Suggestions'],
    ['label' => 'New invoice', 'shortcut' => 'Ctrl N', 'selected' => true],
    ['label' => 'Open contacts'],
    ['separator' => true],
    ['group' => 'Settings'],
    ['label' => 'Appearance'],
    ['label' => 'Billing', 'disabled' => true],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Command extends Component
{
    public function render()
    {
        return view('livewire.command');
    }
}

{{-- resources/views/livewire/command.blade.php --}}
<div>
    <x-oc::command :items="[
        ['group' => 'Suggestions'],
        ['label' => 'New invoice', 'shortcut' => 'Ctrl N', 'selected' => true],
        ['label' => 'Open contacts'],
        ['separator' => true],
        ['group' => 'Settings'],
        ['label' => 'Appearance'],
        ['label' => 'Billing', 'disabled' => true],
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-command inline-size-cap-22">
      <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-1-list" aria-autocomplete="list" aria-activedescendant="oc-command-1-1" placeholder="Type a command or search..." aria-label="Search commands">
      <ul class="oc-command-list" role="listbox" id="oc-command-1-list">
        <li class="oc-command-group-label" role="presentation">Suggestions</li>
        <li class="oc-command-item" id="oc-command-1-1" role="option" aria-selected="true">New invoice <span class="oc-command-shortcut">Ctrl N</span></li>
        <li class="oc-command-item" id="oc-command-1-2" role="option">Open contacts</li>
        <li class="oc-command-separator" role="presentation" aria-hidden="true"></li>
        <li class="oc-command-group-label" role="presentation">Settings</li>
        <li class="oc-command-item" id="oc-command-1-3" role="option">Appearance</li>
        <li class="oc-command-item" id="oc-command-1-4" role="option" aria-disabled="true">Billing</li>
      </ul>
      <div class="oc-command-empty" hidden>No results found.</div>
    </div>
    """
}
```

### Why it changed: onSelect and onQueryChange details

0.19.0: `onSelect(item, details)` and `onQueryChange(query, details)` in React, and the `select` and `query-change` events in Vue, get `{ reason, source }` as their second argument: `reason` is `"select"`, `"input"` or `"clear"`, `source` is `"user"`, `"api"` or `"system"`. Existing handlers with one argument keep working. In plain HTML the script in the HTML tab gives the same details.

#### Command - select and query details

HTML:

```html
<div class="grid gap-0.7 inline-size-cap-22">
  <div class="oc-command" id="oc-command-why">
    <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-why-list" aria-autocomplete="list" aria-activedescendant="oc-command-why-1" placeholder="Search customers..." aria-label="Search customers">
    <ul class="oc-command-list" role="listbox" id="oc-command-why-list">
      <li class="oc-command-group-label" role="presentation">Customers</li>
      <li class="oc-command-item" id="oc-command-why-1" role="option" aria-selected="true">Customer 1</li>
      <li class="oc-command-item" id="oc-command-why-2" role="option">Customer 2</li>
      <li class="oc-command-item" id="oc-command-why-3" role="option">Customer 3</li>
    </ul>
    <div class="oc-command-empty" hidden>No results found.</div>
  </div>
  <p class="oc-text-muted m-0" id="oc-command-why-log" role="status">Type, clear the search, use the arrow keys and Enter or click a row: the details show here.</p>
</div>
<script>
  {
    // Plain HTML: the same details as onQueryChange / onSelect (React) and query-change / select (Vue).
    // Keyboard as in the wrappers: arrow up/down move the active row (aria-activedescendant), Enter selects it.
    const command = document.getElementById("oc-command-why");
    const input = command.querySelector(".oc-command-input");
    const items = [...command.querySelectorAll(".oc-command-item")];
    const label = command.querySelector(".oc-command-group-label");
    const log = document.getElementById("oc-command-why-log");
    const visible = () => items.filter((item) => !item.hidden && item.getAttribute("aria-disabled") !== "true");
    const activate = (item) => {
      for (const other of items) other.setAttribute("aria-selected", String(other === item));
      if (item) input.setAttribute("aria-activedescendant", item.id);
      else input.removeAttribute("aria-activedescendant");
    };
    const select = (item) => {
      activate(item);
      log.textContent = `select: "${item.textContent}", reason "select", source "user"`;
    };
    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      for (const item of items) item.hidden = !item.textContent.toLowerCase().includes(query);
      const shown = visible();
      // No rows left: the group label goes too, only "No results found." stays.
      label.hidden = !items.some((item) => !item.hidden);
      command.querySelector(".oc-command-empty").hidden = !label.hidden;
      activate(shown[0]);
      log.textContent = `query-change: "${input.value}", reason "${input.value ? "input" : "clear"}", source "user"`;
    });
    input.addEventListener("keydown", (event) => {
      const shown = visible();
      const current = shown.findIndex((item) => item.getAttribute("aria-selected") === "true");
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!shown.length) return;
        const step = event.key === "ArrowDown" ? 1 : -1;
        activate(shown[current < 0 ? (step > 0 ? 0 : shown.length - 1) : (current + step + shown.length) % shown.length]);
      } else if (event.key === "Enter" && current >= 0) {
        event.preventDefault();
        select(shown[current]);
      }
    });
    for (const item of items) item.addEventListener("click", () => select(item));
  }
</script>
```

React:

```tsx
import { useState } from "react";
import { Command } from "@birdycom/omniaui-react";

const groups = [
  { label: "Customers", items: [{ id: "customer-1", label: "Customer 1" }, { id: "customer-2", label: "Customer 2" }, { id: "customer-3", label: "Customer 3" }] },
];

export function Example() {
  const [log, setLog] = useState("");
  return (
    <div className="grid gap-0.7 inline-size-cap-22">
      <Command
        groups={groups}
        placeholder="Search customers..."
        label="Search customers"
        onQueryChange={(query, details) => setLog(`query-change: "${query}", reason "${details.reason}", source "${details.source}"`)}
        onSelect={(item, details) => setLog(`select: "${item.label}", reason "${details.reason}", source "${details.source}"`)}
      />
      <p className="oc-text-muted m-0" role="status">{log}</p>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCommand } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const query = ref("");
const log = ref("");
const items = [
  { label: "Customer 1", value: "customer-1", group: "Customers" },
  { label: "Customer 2", value: "customer-2", group: "Customers" },
  { label: "Customer 3", value: "customer-3", group: "Customers" },
];
type Details = { reason: string; source: string };
function onQuery(value: string, details: Details) {
  log.value = `query-change: "${value}", reason "${details.reason}", source "${details.source}"`;
}
function onSelect(item: { label: string }, details: Details) {
  log.value = `select: "${item.label}", reason "${details.reason}", source "${details.source}"`;
}
</script>

<template>
  <div class="grid gap-0.7 inline-size-cap-22">
    <OcCommand v-model:query="query" :items="items" placeholder="Search customers..." label="Search customers"
      @query-change="onQuery" @select="onSelect" />
    <p class="oc-text-muted m-0" role="status">{{ log }}</p>
  </div>
</template>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-0.7 inline-size-cap-22">
      <div class="oc-command" id="oc-command-why">
        <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-why-list" aria-autocomplete="list" aria-activedescendant="oc-command-why-1" placeholder="Search customers..." aria-label="Search customers">
        <ul class="oc-command-list" role="listbox" id="oc-command-why-list">
          <li class="oc-command-group-label" role="presentation">Customers</li>
          <li class="oc-command-item" id="oc-command-why-1" role="option" aria-selected="true">Customer 1</li>
          <li class="oc-command-item" id="oc-command-why-2" role="option">Customer 2</li>
          <li class="oc-command-item" id="oc-command-why-3" role="option">Customer 3</li>
        </ul>
        <div class="oc-command-empty" hidden>No results found.</div>
      </div>
      <p class="oc-text-muted m-0" id="oc-command-why-log" role="status">Type, clear the search, use the arrow keys and Enter or click a row: the details show here.</p>
    </div>
    <script>
      {
        // Plain HTML: the same details as onQueryChange / onSelect (React) and query-change / select (Vue).
        // Keyboard as in the wrappers: arrow up/down move the active row (aria-activedescendant), Enter selects it.
        const command = document.getElementById("oc-command-why");
        const input = command.querySelector(".oc-command-input");
        const items = [...command.querySelectorAll(".oc-command-item")];
        const label = command.querySelector(".oc-command-group-label");
        const log = document.getElementById("oc-command-why-log");
        const visible = () => items.filter((item) => !item.hidden && item.getAttribute("aria-disabled") !== "true");
        const activate = (item) => {
          for (const other of items) other.setAttribute("aria-selected", String(other === item));
          if (item) input.setAttribute("aria-activedescendant", item.id);
          else input.removeAttribute("aria-activedescendant");
        };
        const select = (item) => {
          activate(item);
          log.textContent = `select: "$${item.textContent}", reason "select", source "user"`;
        };
        input.addEventListener("input", () => {
          const query = input.value.trim().toLowerCase();
          for (const item of items) item.hidden = !item.textContent.toLowerCase().includes(query);
          const shown = visible();
          // No rows left: the group label goes too, only "No results found." stays.
          label.hidden = !items.some((item) => !item.hidden);
          command.querySelector(".oc-command-empty").hidden = !label.hidden;
          activate(shown[0]);
          log.textContent = `query-change: "$${input.value}", reason "$${input.value ? "input" : "clear"}", source "user"`;
        });
        input.addEventListener("keydown", (event) => {
          const shown = visible();
          const current = shown.findIndex((item) => item.getAttribute("aria-selected") === "true");
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!shown.length) return;
            const step = event.key === "ArrowDown" ? 1 : -1;
            activate(shown[current < 0 ? (step > 0 ? 0 : shown.length - 1) : (current + step + shown.length) % shown.length]);
          } else if (event.key === "Enter" && current >= 0) {
            event.preventDefault();
            select(shown[current]);
          }
        });
        for (const item of items) item.addEventListener("click", () => select(item));
      }
    </script>
    """
}
```

### Items as children

Next to the `groups` / `items` data, the rows can be written as children: `<CommandGroup>` with `<CommandItem>` in React, `<OcCommandGroup>` / `<OcCommandItem>` in Vue. A row shows its own content (text, `<strong>`, an icon), is searched by its text (or `label`, `keywords`) and may have its own `onSelect` / `@select`. Filtering and the arrow keys and Enter work as before. The rows are read from the children as you write them (also inside fragments, `.map()` and `v-for`); a row inside your own wrapper component is not found, see [Items in your own component](./command.md#children-wrapper). Blade: `<x-oc::command.group>` and `<x-oc::command.item>` (markup only). A row is a flex line with a gap after a leading icon: React and Vue put the text after the icon in one `<span>` for you; in HTML and Blade wrap mixed text such as `<strong>New</strong> invoice` in a `<span>` yourself. Every row has an id (the input points at the active one with `aria-activedescendant`): `<palette id>-option-<value or label>`. In Blade the palette id is your `id` attribute, or a page-unique one; inside a Livewire component that one follows the component, but give the palette its own `id` when it is updated on its own.

#### Command - items as children

HTML:

```html
<div class="oc-command inline-size-cap-24">
  <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-2-list" aria-autocomplete="list" aria-activedescendant="oc-command-2-1" placeholder="Type a command or search..." aria-label="Search commands">
  <ul class="oc-command-list" role="listbox" id="oc-command-2-list">
    <li class="oc-command-group-label" role="presentation">Invoices</li>
    <li class="oc-command-item" id="oc-command-2-1" role="option" aria-selected="true"><span><strong>New</strong> invoice</span> <span class="oc-command-shortcut">Ctrl N</span></li>
    <li class="oc-command-item" id="oc-command-2-2" role="option">All invoices</li>
    <li class="oc-command-separator" role="presentation" aria-hidden="true"></li>
    <li class="oc-command-group-label" role="presentation">Customers</li>
    <li class="oc-command-item" id="oc-command-2-3" role="option">Customer 1</li>
    <li class="oc-command-item" id="oc-command-2-4" role="option">Customer 2</li>
  </ul>
  <div class="oc-command-empty" hidden>No results found.</div>
</div>
```

React:

```tsx
import { Command, CommandGroup, CommandItem } from "@birdycom/omniaui-react";

export function Example({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <Command className="max-inline-size-sm" onSelect={(item) => onOpen(item.id)}>
      <CommandGroup label="Invoices">
        <CommandItem value="new" shortcut="Ctrl N"><strong>New</strong> invoice</CommandItem>
        <CommandItem value="list" keywords={["overview"]}>All invoices</CommandItem>
      </CommandGroup>
      <CommandGroup label="Customers">
        {["Customer 1", "Customer 2"].map((name) => (
          <CommandItem key={name}>{name}</CommandItem>
        ))}
      </CommandGroup>
    </Command>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCommand, OcCommandGroup, OcCommandItem } from "@birdycom/omniaui-vue";

const customers = ["Customer 1", "Customer 2"];
function open(item: { label: string; value?: string }) {
  console.log(item.value ?? item.label);
}
</script>

<template>
  <OcCommand class="max-inline-size-sm" @select="open">
    <OcCommandGroup label="Invoices">
      <OcCommandItem value="new" shortcut="Ctrl N"><strong>New</strong> invoice</OcCommandItem>
      <OcCommandItem value="list">All invoices</OcCommandItem>
    </OcCommandGroup>
    <OcCommandGroup label="Customers">
      <OcCommandItem v-for="name in customers" :key="name">{{ name }}</OcCommandItem>
    </OcCommandGroup>
  </OcCommand>
</template>
```

Blade:

```blade
<x-oc::command class="max-inline-size-sm">
    <x-oc::command.group label="Invoices">
        <x-oc::command.item value="new" shortcut="Ctrl N" selected><span><strong>New</strong> invoice</span></x-oc::command.item>
        <x-oc::command.item value="list">All invoices</x-oc::command.item>
    </x-oc::command.group>
    <x-oc::command.group label="Customers" separator>
        <x-oc::command.item>Customer 1</x-oc::command.item>
        <x-oc::command.item>Customer 2</x-oc::command.item>
    </x-oc::command.group>
</x-oc::command>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CommandChildren extends Component
{
    public string $search = '';

    /** @var list<string> */
    public array $customers = ['Customer 1', 'Customer 2'];

    public function open(string $value): void
    {
        $this->redirect('/'.$value);
    }

    public function render()
    {
        return view('livewire.command-children');
    }
}

{{-- resources/views/livewire/command-children.blade.php --}}
<div>
    <x-oc::command class="max-inline-size-sm" wire:model.live="search">
        <x-oc::command.group label="Invoices">
            <x-oc::command.item value="new" shortcut="Ctrl N" wire:click="open('invoices/new')"><span><strong>New</strong> invoice</span></x-oc::command.item>
        </x-oc::command.group>
        <x-oc::command.group label="Customers" separator>
            @foreach ($customers as $customer)
                <x-oc::command.item wire:key="customer-{{ $loop->index }}" wire:click="open('customers/{{ $loop->iteration }}')">{{ $customer }}</x-oc::command.item>
            @endforeach
        </x-oc::command.group>
    </x-oc::command>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-command inline-size-cap-24">
      <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-2-list" aria-autocomplete="list" aria-activedescendant="oc-command-2-1" placeholder="Type a command or search..." aria-label="Search commands">
      <ul class="oc-command-list" role="listbox" id="oc-command-2-list">
        <li class="oc-command-group-label" role="presentation">Invoices</li>
        <li class="oc-command-item" id="oc-command-2-1" role="option" aria-selected="true"><span><strong>New</strong> invoice</span> <span class="oc-command-shortcut">Ctrl N</span></li>
        <li class="oc-command-item" id="oc-command-2-2" role="option">All invoices</li>
        <li class="oc-command-separator" role="presentation" aria-hidden="true"></li>
        <li class="oc-command-group-label" role="presentation">Customers</li>
        <li class="oc-command-item" id="oc-command-2-3" role="option">Customer 1</li>
        <li class="oc-command-item" id="oc-command-2-4" role="option">Customer 2</li>
      </ul>
      <div class="oc-command-empty" hidden>No results found.</div>
    </div>
    """
}
```

### Items in your own component

React `Command` and Vue `OcCommand` read their rows statically from the children as you write them: the direct children of the Command and of each group, also inside fragments (`<>…</>`, `<template>`), arrays from `.map()`, `v-for` and conditions (`{open && …}`, `v-if`). They look at the element type only and do not render your own components to see what comes out. So a `CommandItem` (or `CommandGroup`) inside your own wrapper component, such as `<CustomerItem>` that returns a `<CommandItem>`, is **not found**: the row is missing, cannot be searched and cannot be chosen, without an error. Keep `CommandItem` / `OcCommandItem` directly in the Command or group (in a `.map()` or `v-for`) and pass the data as props, call a helper as a function (`{customers.map(customerItem)}`, not `<CustomerItem />`), or hand the rows over as data: React `groups`, Vue `items` with `group`. Blade is not affected: `<x-oc::command.item>` is plain markup, so your own Blade component around it works.

#### Command - own wrapper component

HTML:

```html
<!-- What the right version renders: every row is an li.oc-command-item in the list -->
<div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
  <div class="gap-0.5 grid grid-rows-auto-1fr">
    <span class="oc-badge oc-badge--destructive justify-self-start">Wrong: own wrapper, customers missing</span>
    <div class="oc-command block-size-full">
      <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-3-list" aria-autocomplete="list" aria-activedescendant="oc-command-3-1" placeholder="Type a command or search..." aria-label="Search commands">
      <ul class="oc-command-list" role="listbox" id="oc-command-3-list">
        <li class="oc-command-group-label" role="presentation">Invoices</li>
        <li class="oc-command-item" id="oc-command-3-1" role="option" aria-selected="true">New invoice</li>
      </ul>
      <div class="oc-command-empty" hidden="">No results found.</div>
    </div>
  </div>
  <div class="gap-0.5 grid grid-rows-auto-1fr">
    <span class="oc-badge oc-badge--success justify-self-start">Right: CommandItem in .map()</span>
    <div class="oc-command block-size-full">
      <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-4-list" aria-autocomplete="list" aria-activedescendant="oc-command-4-1" placeholder="Type a command or search..." aria-label="Search commands">
      <ul class="oc-command-list" role="listbox" id="oc-command-4-list">
        <li class="oc-command-group-label" role="presentation">Invoices</li>
        <li class="oc-command-item" id="oc-command-4-1" role="option" aria-selected="true">New invoice</li>
        <li class="oc-command-separator" role="presentation" aria-hidden="true"></li>
        <li class="oc-command-group-label" role="presentation">Customers</li>
        <li class="oc-command-item" id="oc-command-4-2" role="option">Customer 1</li>
        <li class="oc-command-item" id="oc-command-4-3" role="option">Customer 2</li>
      </ul>
      <div class="oc-command-empty" hidden="">No results found.</div>
    </div>
  </div>
</div>
```

React:

```tsx
import { Command, CommandGroup, CommandItem, Badge } from "@birdycom/omniaui-react";

type Customer = { id: string; name: string };
const customers: Customer[] = [
  { id: "customer-1", name: "Customer 1" },
  { id: "customer-2", name: "Customer 2" },
];

// Does NOT work: Command only sees <CustomerItem>, never the <CommandItem> it returns.
function CustomerItem({ customer }: { customer: Customer }) {
  return <CommandItem value={customer.id}>{customer.name}</CommandItem>;
}

export function Wrong() {
  return (
    <div className="gap-0.5 grid grid-rows-auto-1fr">
      <Badge variant="destructive" className="justify-self-start">
        Wrong: own wrapper, customers missing
      </Badge>
      <div className="block-size-full">
        <Command>
          <CommandGroup label="Invoices">
            <CommandItem value="new">New invoice</CommandItem>
          </CommandGroup>
          <CommandGroup label="Customers">
            {customers.map((c) => <CustomerItem key={c.id} customer={c} />)}
          </CommandGroup>
        </Command>
      </div>
    </div>
  );
}

// Works: CommandItem directly in .map(), the data as props.
export function Right() {
  return (
    <div className="gap-0.5 grid grid-rows-auto-1fr">
      <Badge variant="success" className="justify-self-start">
        Right: CommandItem in .map()
      </Badge>
      <div className="block-size-full">
        <Command>
          <CommandGroup label="Invoices">
            <CommandItem value="new">New invoice</CommandItem>
          </CommandGroup>
          <CommandGroup label="Customers">
            {customers.map((c) => (
              <CommandItem key={c.id} value={c.id}>{c.name}</CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </div>
    </div>
  );
}

// Also works: a helper you call as a function (it returns the CommandItem element itself).
const customerItem = (c: Customer) => <CommandItem key={c.id} value={c.id}>{c.name}</CommandItem>;

export function WithHelper() {
  return (
    <Command>
      <CommandGroup label="Customers">{customers.map(customerItem)}</CommandGroup>
    </Command>
  );
}

// Also works: the rows as data.
export function AsData() {
  return <Command groups={[{ label: "Customers", items: customers.map((c) => ({ id: c.id, label: c.name })) }]} />;
}

export function Demo() {
  return (
    <div className="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
      <Wrong />
      <Right />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { defineComponent, h } from "vue";
import { OcCommand, OcCommandGroup, OcCommandItem, OcBadge } from "@birdycom/omniaui-vue";

const customers = [
  { id: "customer-1", name: "Customer 1" },
  { id: "customer-2", name: "Customer 2" },
];

// Does NOT work: your own component around OcCommandItem (usually its own CustomerItem.vue).
// OcCommand only sees CustomerItem, never the OcCommandItem it renders.
const CustomerItem = defineComponent({
  props: { id: { type: String, required: true }, name: { type: String, required: true } },
  setup: (props) => () => h(OcCommandItem, { value: props.id }, () => props.name),
});
</script>

<template>
  <div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
    <!-- Wrong: the customers are missing -->
    <div class="gap-0.5 grid grid-rows-auto-1fr">
      <OcBadge variant="destructive" class="justify-self-start">Wrong: own wrapper, customers missing</OcBadge>
      <div class="block-size-full">
        <OcCommand>
          <OcCommandGroup label="Invoices">
            <OcCommandItem value="new">New invoice</OcCommandItem>
          </OcCommandGroup>
          <OcCommandGroup label="Customers">
            <CustomerItem v-for="c in customers" :id="c.id" :key="c.id" :name="c.name" />
          </OcCommandGroup>
        </OcCommand>
      </div>
    </div>

    <!-- Right: OcCommandItem directly in v-for, the data as props -->
    <div class="gap-0.5 grid grid-rows-auto-1fr">
      <OcBadge variant="success" class="justify-self-start">Right: CommandItem in .map()</OcBadge>
      <div class="block-size-full">
        <OcCommand>
          <OcCommandGroup label="Invoices">
            <OcCommandItem value="new">New invoice</OcCommandItem>
          </OcCommandGroup>
          <OcCommandGroup label="Customers">
            <OcCommandItem v-for="c in customers" :key="c.id" :value="c.id">{{ c.name }}</OcCommandItem>
          </OcCommandGroup>
        </OcCommand>
      </div>
    </div>
  </div>
</template>
```

Blade:

```blade
{{-- Blade renders markup, so your own component around <x-oc::command.item> works here --}}
{{-- resources/views/components/customer-item.blade.php --}}
@props(['customer'])
<x-oc::command.item value="customer-{{ $customer }}">Customer {{ $customer }}</x-oc::command.item>

{{-- your page --}}
<div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
    <div class="gap-0.5 grid grid-rows-auto-1fr">
        <x-oc::badge variant="destructive" class="justify-self-start">Wrong: own wrapper, customers missing</x-oc::badge>
        <div class="block-size-full">
            <x-oc::command>
                <x-oc::command.group label="Invoices">
                    <x-oc::command.item value="new" selected>New invoice</x-oc::command.item>
                </x-oc::command.group>
                <x-oc::command.group label="Customers">
                    {{-- Wrong: Using a custom wrapper component means the command palette doesn't see the items directly --}}
                    {{-- <x-customer-item :customer="1" /> --}}
                    {{-- <x-customer-item :customer="2" /> --}}
                </x-oc::command.group>
            </x-oc::command>
        </div>
    </div>

    <div class="gap-0.5 grid grid-rows-auto-1fr">
        <x-oc::badge variant="success" class="justify-self-start">Right: CommandItem in .map()</x-oc::badge>
        <div class="block-size-full">
            <x-oc::command>
                <x-oc::command.group label="Invoices">
                    <x-oc::command.item value="new" selected>New invoice</x-oc::command.item>
                </x-oc::command.group>
                <x-oc::command.group label="Customers" separator>
                    {{-- Right: Using the component directly in the loop --}}
                    <x-oc::command.item value="customer-1">Customer 1</x-oc::command.item>
                    <x-oc::command.item value="customer-2">Customer 2</x-oc::command.item>
                </x-oc::command.group>
            </x-oc::command>
        </div>
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CommandCustomers extends Component
{
    /** @var list<int> */
    public array $customers = [1, 2];

    public function open(string $path): void
    {
        $this->redirect('/'.$path);
    }

    public function render()
    {
        return view('livewire.command-customers');
    }
}

{{-- resources/views/livewire/command-customers.blade.php --}}
{{-- Server-rendered markup: an own Blade component around <x-oc::command.item> (here x-customer-item) works too --}}
<div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
    <div class="gap-0.5 grid grid-rows-auto-1fr">
        <x-oc::badge variant="destructive" class="justify-self-start">Wrong: own wrapper, customers missing</x-oc::badge>
        <div class="block-size-full">
            <x-oc::command>
                <x-oc::command.group label="Invoices">
                    <x-oc::command.item value="new" selected wire:click="open('invoices/new')">New invoice</x-oc::command.item>
                </x-oc::command.group>
            </x-oc::command>
        </div>
    </div>

    <div class="gap-0.5 grid grid-rows-auto-1fr">
        <x-oc::badge variant="success" class="justify-self-start">Right: CommandItem in .map()</x-oc::badge>
        <div class="block-size-full">
            <x-oc::command>
                <x-oc::command.group label="Invoices">
                    <x-oc::command.item value="new" selected wire:click="open('invoices/new')">New invoice</x-oc::command.item>
                </x-oc::command.group>
                <x-oc::command.group label="Customers" separator>
                    @foreach ($customers as $customer)
                        <x-oc::command.item wire:key="customer-{{ $customer }}" wire:click="open('customers/{{ $customer }}')">Customer {{ $customer }}</x-oc::command.item>
                    @endforeach
                </x-oc::command.group>
            </x-oc::command>
        </div>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- What the right version renders: every row is an li.oc-command-item in the list -->
    <div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
      <div class="gap-0.5 grid grid-rows-auto-1fr">
        <span class="oc-badge oc-badge--destructive justify-self-start">Wrong: own wrapper, customers missing</span>
        <div class="oc-command block-size-full">
          <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-3-list" aria-autocomplete="list" aria-activedescendant="oc-command-3-1" placeholder="Type a command or search..." aria-label="Search commands">
          <ul class="oc-command-list" role="listbox" id="oc-command-3-list">
            <li class="oc-command-group-label" role="presentation">Invoices</li>
            <li class="oc-command-item" id="oc-command-3-1" role="option" aria-selected="true">New invoice</li>
          </ul>
          <div class="oc-command-empty" hidden="">No results found.</div>
        </div>
      </div>
      <div class="gap-0.5 grid grid-rows-auto-1fr">
        <span class="oc-badge oc-badge--success justify-self-start">Right: CommandItem in .map()</span>
        <div class="oc-command block-size-full">
          <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="oc-command-4-list" aria-autocomplete="list" aria-activedescendant="oc-command-4-1" placeholder="Type a command or search..." aria-label="Search commands">
          <ul class="oc-command-list" role="listbox" id="oc-command-4-list">
            <li class="oc-command-group-label" role="presentation">Invoices</li>
            <li class="oc-command-item" id="oc-command-4-1" role="option" aria-selected="true">New invoice</li>
            <li class="oc-command-separator" role="presentation" aria-hidden="true"></li>
            <li class="oc-command-group-label" role="presentation">Customers</li>
            <li class="oc-command-item" id="oc-command-4-2" role="option">Customer 1</li>
            <li class="oc-command-item" id="oc-command-4-3" role="option">Customer 2</li>
          </ul>
          <div class="oc-command-empty" hidden="">No results found.</div>
        </div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-command` | Root |
| `.oc-command-input` | Search input |
| `.oc-command-list` | Results `ul` |
| `.oc-command-group-label` | Group heading |
| `.oc-command-item` | Result. State: `aria-selected="true"`, `aria-disabled="true"`, `hidden` |
| `.oc-command-shortcut` | Keyboard hint on the right |
| `.oc-command-separator` | Divider |
| `.oc-command-empty` | Shown when nothing matches |
| `CommandGroup` / `CommandItem` | React (and Vue `OcCommandGroup` / `OcCommandItem`): the rows as children next to `groups` / `items`. Item props: `value`, `label` (searched text, default the children's text), `shortcut`, `disabled`, `keywords`, `onSelect`. Blade: `<x-oc::command.group label separator>`, `<x-oc::command.item shortcut selected disabled value>`. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Command } from "@birdycom/omniaui-react";
<Command />
<!-- Vue -->
import { OcCommand } from "@birdycom/omniaui-vue";
<OcCommand />
<!-- Laravel Blade -->
<x-oc::command />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/command.json` (also in the npm package).

### React

#### `<Command>`

Command palette. The list is filtered by the search input (non-matching rows get `hidden`), the active row carries `aria-selected="true"`; arrow keys move it and Enter selects. Rows come from `groups` and/or `<CommandGroup>` / `<CommandItem>` children (0.18.0). 0.19.0: onSelect and onQueryChange get a second argument { reason, source }.

| Prop | Type | Description |
| --- | --- | --- |
| `groups` | `CommandGroupData[]` | The rows as data. 0.18.0: optional; `<CommandGroup>` / `<CommandItem>` children work too (after these groups). |
| `placeholder` | `string` |  |
| `emptyText` | `ReactNode` |  |
| `query` | `string` | Search value (controlled). |
| `onQueryChange` | `(query: string, details: CommandChangeDetails) => void` |  |
| `onSelect` | `(item: CommandItemData, details: CommandChangeDetails) => void` |  |
| `label` | `string` | 0.18.1: accessible name of the search input (default "Search commands"); an `aria-label` on the Command goes there too. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onSelect">`.

### Vue

#### `<OcCommand>`

Command palette / searchable list. Filtering, aria-selected and keyboard navigation (ArrowUp/ArrowDown/Enter) are handled here (the CSS only styles the markup). v-model:query is the search text. Emits `select` with the chosen item. Emits select (item, details) and query-change (query, details) (0.19.0: details = { reason, source }). Classes: .oc-command, -input, -list, -group-label, -item, -shortcut, -separator, -empty 0.18.0: the rows can also come from the default slot: <OcCommandGroup label="…"><OcCommandItem value="…">…</OcCommandItem> </OcCommandGroup> (after `items`); an OcCommandItem shows its own slot content and may have its own @select.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `CommandItem[]` | `() => []` |  |
| `placeholder` | `string` | `'Type a command or search...'` |  |
| `label` | `string` | `undefined` |  |
| `emptyText` | `string` | `'No results found.'` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:query` | `string` | `''` |

| Event | Arguments |
| --- | --- |
| `select` | item: CommandItem, details: CommandChangeDetails |
| `query-change` | query: string, details: CommandChangeDetails |

#### `<OcCommandGroup>`

0.18.0: a group of OcCommandItems with an optional heading (`label`), in the slot of an OcCommand. OcCommand reads it; on its own it renders nothing.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcCommandItem>`

0.18.0: one row of an OcCommand written in its slot (<OcCommandItem value="new" shortcut="Ctrl N">New invoice</OcCommandItem>). OcCommand reads it and renders the li.oc-command-item; on its own it renders nothing. label: the searched text (default: the text of the slot); value: what `select` reports (default: the label). Emits `select` with the item when this row is chosen (before the `select` of the OcCommand). 0.19.0: the `select` also carries details = { reason, source }.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — |  |
| `label` | `string` | — |  |
| `shortcut` | `string` | — |  |
| `disabled` | `boolean` | — |  |
| `group` | `string` | — |  |

| Event | Arguments |
| --- | --- |
| `select` | item: { label: string; value?: string; group?: string; shortcut?: string; disabled?: boolean }, details: CommandChangeDetails |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::command>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `placeholder` | `'Type a command or search...'` |
| `empty` | `'No results found.'` |
| `label` | `null` |

#### `<x-oc::command.group>`

| Prop | Default |
| --- | --- |
| `label` | `null` |
| `separator` | `false` |

#### `<x-oc::command.item>`

| Prop | Default |
| --- | --- |
| `shortcut` | `null` |
| `selected` | `false` |
| `disabled` | `false` |
| `value` | `null` |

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
| `packages/ui/snippets/command.html` | Copy-paste markup |
| `packages/react/src/components/Command.tsx` / `packages/vue/src/components/OcCommand.vue` | Wrappers |
| `resources/views/components/command.blade.php` | Laravel: `<x-oc::command>` |
