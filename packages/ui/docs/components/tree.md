# Tree

Source: https://omniaui.eu/ui/components/tree (version 0.19.10)

A nested list of folders and items. Folders are native `<details>`, so they open and close without JavaScript. Long names scroll sideways (or end in an ellipsis with `--ellipsis`), while the action column stays pinned to the end edge with `position: sticky`. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Tree with sticky actions

The box is 18rem high (`--oc-tree-height`) and scrolls. `.oc-tree--ellipsis` (prop `ellipsis`) ends a long name in an ellipsis, with the full name in its title; without it the name scrolls sideways under the pinned rename button. The current item has `aria-current="true"` on its link. Snippet: `packages/ui/snippets/tree.html`.

#### Tree

HTML:

```html
<div class="oc-tree oc-tree--ellipsis max-inline-size-22 oc-tree--h-18" aria-label="Projects">
  <div class="oc-tree-row oc-tree-head"><span class="oc-tree-label oc-tooltip" data-tooltip="All projects">All projects</span><span class="oc-tree-actions"><button class="oc-btn oc-btn--ghost oc-btn--xs" type="button">New</button></span></div>
  <ul class="oc-tree-list">
    <li>
      <details class="oc-tree-node" open>
        <summary class="oc-tree-row">
          <span class="oc-tree-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2" /></svg></span>
          <span class="oc-tree-label oc-tooltip" data-tooltip="Kitchen renovation - Main street 12">Kitchen renovation - Main street 12</span><span class="oc-tree-count">2</span>
          <span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Add to Kitchen renovation" data-tooltip="Add">+</button></span>
        </summary>
        <ul class="oc-tree-list">
          <li><div class="oc-tree-row"><span class="oc-tree-icon" aria-hidden="true"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg></span><a class="oc-tree-label" href="#demo" aria-current="true">Quote v2.pdf</a><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Quote v2.pdf" data-tooltip="Rename">✎</button></span></div></li>
          <li><div class="oc-tree-row"><span class="oc-tree-icon" aria-hidden="true"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg></span><a class="oc-tree-label oc-tooltip" href="#demo" data-tooltip="Floor plan with a very long file name for the ground floor.dwg">Floor plan with a very long file name for the ground floor.dwg</a><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Floor plan" data-tooltip="Rename">✎</button></span></div></li>
        </ul>
      </details>
    </li>
    <li>
      <details class="oc-tree-node">
        <summary class="oc-tree-row"><span class="oc-tree-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2" /></svg></span><span class="oc-tree-label oc-tooltip" data-tooltip="Bathroom">Bathroom</span><span class="oc-tree-count">1</span></summary>
        <ul class="oc-tree-list">
          <li><div class="oc-tree-row is-muted"><span class="oc-tree-label oc-tooltip" data-tooltip="Photos (archived)">Photos (archived)</span></div></li>
        </ul>
      </details>
    </li>
  </ul>
</div>
```

React:

```tsx
import { Button, TableActionIcon, Tree, Webicon } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

const folder = <Webicon name="mdi:folder-outline" />;
const file = <Webicon name="mdi:file-document-outline" />;

export function Example() {
  return (
    <Tree
      aria-label="Projects"
      className="max-inline-size-22 oc-tree--h-18"
      head="All projects"
      ellipsis
      headActions={<Button type="button" variant="ghost" size="xs">New</Button>}
      items={[
        {
          label: "Kitchen renovation - Main street 12", icon: folder, count: 2, open: true,
          actions: <TableActionIcon label="Add to Kitchen renovation">+</TableActionIcon>,
          children: [
            { label: "Quote v2.pdf", href: "#demo", icon: file, current: true, actions: <TableActionIcon label="Rename Quote v2.pdf">✎</TableActionIcon> },
            { label: "Floor plan with a very long file name for the ground floor.dwg", href: "#demo", icon: file, actions: <TableActionIcon label="Rename Floor plan">✎</TableActionIcon> },
          ],
        },
        { label: "Bathroom", icon: folder, count: 1, children: [{ label: "Photos (archived)", muted: true }] },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcButton, OcTree } from "@birdycom/omniaui-vue";
import type { OcTreeAction, OcTreeItem } from "@birdycom/omniaui-vue";

const folder = "mdi:folder-outline";
const file = "mdi:file-document-outline";

const items: OcTreeItem[] = [
  {
    label: "Kitchen renovation - Main street 12", icon: folder, count: 2, open: true,
    actions: [{ label: "Add to Kitchen renovation", text: "+", name: "add" }],
    children: [
      { label: "Quote v2.pdf", href: "#demo", icon: file, current: true, actions: [{ label: "Rename Quote v2.pdf", text: "✎", name: "rename" }] },
      { label: "Floor plan with a very long file name for the ground floor.dwg", href: "#demo", icon: file, actions: [{ label: "Rename Floor plan", text: "✎", name: "rename" }] },
    ],
  },
  { label: "Bathroom", icon: folder, count: 1, children: [{ label: "Photos (archived)", muted: true }] },
];

// A button in a folder row does not open or close the folder; the tree reports it with @action.
const status = ref("");
function onAction(action: OcTreeAction, item: OcTreeItem) {
  status.value = `${action.name}: ${item.label}`;
}
</script>

<template>
  <OcTree :items="items" head="All projects" ellipsis aria-label="Projects" class="max-inline-size-22 oc-tree--h-18" @action="onAction">
    <template #head-actions><OcButton variant="ghost" size="xs">New</OcButton></template>
  </OcTree>
  <p class="oc-note" aria-live="polite">{{ status }}</p>
</template>
```

Blade:

```blade
<x-oc::tree head="All projects" ellipsis aria-label="Projects" class="max-inline-size-22 oc-tree--h-18" :items="[
    [
        'label' => 'Kitchen renovation - Main street 12', 'icon' => 'mdi:folder-outline', 'count' => 2, 'open' => true,
        'actions' => [['label' => 'Add to Kitchen renovation', 'text' => '+']],
        'children' => [
            ['label' => 'Quote v2.pdf', 'href' => '#demo', 'icon' => 'mdi:file-document-outline', 'current' => true, 'actions' => [['label' => 'Rename Quote v2.pdf', 'text' => '✎']]],
            ['label' => 'Floor plan with a very long file name for the ground floor.dwg', 'href' => '#demo', 'icon' => 'mdi:file-document-outline', 'actions' => [['label' => 'Rename Floor plan', 'text' => '✎']]],
        ],
    ],
    ['label' => 'Bathroom', 'icon' => 'mdi:folder-outline', 'count' => 1, 'children' => [['label' => 'Photos (archived)', 'muted' => true]]],
]">
    {{-- the slot: actions in the head row --}}
    <x-oc::button variant="ghost" size="xs">New</x-oc::button>
</x-oc::tree>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Tree extends Component
{
    public string $status = '';

    public function items(): array
    {
        // 'attributes' go on the action button; a button in a folder row does not open or close the folder.
        $rename = fn (string $file, string $label) => [['label' => $label, 'text' => '✎', 'attributes' => ['wire:click' => "rename('{$file}')"]]];

        return [
            [
                'label' => 'Kitchen renovation - Main street 12', 'icon' => 'mdi:folder-outline', 'count' => 2, 'open' => true,
                'actions' => [['label' => 'Add to Kitchen renovation', 'text' => '+', 'attributes' => ['wire:click' => "add('Kitchen renovation')"]]],
                'children' => [
                    ['label' => 'Quote v2.pdf', 'href' => '#demo', 'icon' => 'mdi:file-document-outline', 'current' => true, 'actions' => $rename('Quote v2.pdf', 'Rename Quote v2.pdf')],
                    ['label' => 'Floor plan with a very long file name for the ground floor.dwg', 'href' => '#demo', 'icon' => 'mdi:file-document-outline', 'actions' => $rename('Floor plan.dwg', 'Rename Floor plan')],
                ],
            ],
            ['label' => 'Bathroom', 'icon' => 'mdi:folder-outline', 'count' => 1, 'children' => [['label' => 'Photos (archived)', 'muted' => true]]],
        ];
    }

    public function newProject(): void
    {
        $this->status = 'New project';
    }

    public function add(string $folder): void
    {
        $this->status = "Add a file to {$folder}";
    }

    public function rename(string $file): void
    {
        $this->status = "Rename {$file}";
    }

    public function render()
    {
        return view('livewire.tree');
    }
}

{{-- resources/views/livewire/tree.blade.php --}}
<div>
    <x-oc::tree head="All projects" ellipsis aria-label="Projects" class="max-inline-size-22 oc-tree--h-18" :items="$this->items()">
        <x-oc::button variant="ghost" size="xs" wire:click="newProject">New</x-oc::button>
    </x-oc::tree>
    <p class="oc-note" aria-live="polite">{{ $status }}</p>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tree oc-tree--ellipsis max-inline-size-22 oc-tree--h-18" aria-label="Projects">
      <div class="oc-tree-row oc-tree-head"><span class="oc-tree-label oc-tooltip" data-tooltip="All projects">All projects</span><span class="oc-tree-actions"><button class="oc-btn oc-btn--ghost oc-btn--xs" type="button">New</button></span></div>
      <ul class="oc-tree-list">
        <li>
          <details class="oc-tree-node" open>
            <summary class="oc-tree-row">
              <span class="oc-tree-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2" /></svg></span>
              <span class="oc-tree-label oc-tooltip" data-tooltip="Kitchen renovation - Main street 12">Kitchen renovation - Main street 12</span><span class="oc-tree-count">2</span>
              <span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Add to Kitchen renovation" data-tooltip="Add">+</button></span>
            </summary>
            <ul class="oc-tree-list">
              <li><div class="oc-tree-row"><span class="oc-tree-icon" aria-hidden="true"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg></span><a class="oc-tree-label" href="#demo" aria-current="true">Quote v2.pdf</a><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Quote v2.pdf" data-tooltip="Rename">✎</button></span></div></li>
              <li><div class="oc-tree-row"><span class="oc-tree-icon" aria-hidden="true"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg></span><a class="oc-tree-label oc-tooltip" href="#demo" data-tooltip="Floor plan with a very long file name for the ground floor.dwg">Floor plan with a very long file name for the ground floor.dwg</a><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Floor plan" data-tooltip="Rename">✎</button></span></div></li>
            </ul>
          </details>
        </li>
        <li>
          <details class="oc-tree-node">
            <summary class="oc-tree-row"><span class="oc-tree-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2" /></svg></span><span class="oc-tree-label oc-tooltip" data-tooltip="Bathroom">Bathroom</span><span class="oc-tree-count">1</span></summary>
            <ul class="oc-tree-list">
              <li><div class="oc-tree-row is-muted"><span class="oc-tree-label oc-tooltip" data-tooltip="Photos (archived)">Photos (archived)</span></div></li>
            </ul>
          </details>
        </li>
      </ul>
    </div>
    """
}
```

### Quiet and flush

`.oc-tree--quiet` shows the actions only on hover or keyboard focus. `.oc-tree--flush` drops the frame, for use inside a card or sidebar. A row can also carry `.is-selected`.

#### Quiet, flush tree in a card

HTML:

```html
<div class="oc-card max-w-xs">
  <div class="oc-tree oc-tree--quiet oc-tree--flush" aria-label="Categories">
    <ul class="oc-tree-list">
      <li>
        <details class="oc-tree-node" open>
          <summary class="oc-tree-row"><span class="oc-tree-label">Furniture</span><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Add to Furniture" data-tooltip="Add">+</button></span></summary>
          <ul class="oc-tree-list">
            <li><div class="oc-tree-row is-selected"><span class="oc-tree-label">Tables</span><span class="oc-tree-count">12</span><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Tables" data-tooltip="Rename">✎</button></span></div></li>
            <li><div class="oc-tree-row"><span class="oc-tree-label">Chairs</span><span class="oc-tree-count">8</span><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Chairs" data-tooltip="Rename">✎</button></span></div></li>
          </ul>
        </details>
      </li>
      <li><div class="oc-tree-row"><span class="oc-tree-label">Lighting</span><span class="oc-tree-count">5</span><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Lighting" data-tooltip="Rename">✎</button></span></div></li>
    </ul>
  </div>
</div>
```

React:

```tsx
import { Card, TableActionIcon, Tree } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Card className="max-w-xs">
      <Tree
        quiet
        flush
        aria-label="Categories"
        items={[
          {
            label: "Furniture", open: true,
            actions: <TableActionIcon label="Add to Furniture">+</TableActionIcon>,
            children: [
              { label: "Tables", count: 12, current: true, actions: <TableActionIcon label="Rename Tables">✎</TableActionIcon> },
              { label: "Chairs", count: 8, actions: <TableActionIcon label="Rename Chairs">✎</TableActionIcon> },
            ],
          },
          { label: "Lighting", count: 5, actions: <TableActionIcon label="Rename Lighting">✎</TableActionIcon> },
        ]}
      />
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard, OcTree } from "@birdycom/omniaui-vue";
import type { OcTreeItem } from "@birdycom/omniaui-vue";

const items: OcTreeItem[] = [
  {
    label: "Furniture", open: true,
    actions: [{ label: "Add to Furniture", text: "+" }],
    children: [
      { label: "Tables", count: 12, current: true, actions: [{ label: "Rename Tables", text: "✎" }] },
      { label: "Chairs", count: 8, actions: [{ label: "Rename Chairs", text: "✎" }] },
    ],
  },
  { label: "Lighting", count: 5, actions: [{ label: "Rename Lighting", text: "✎" }] },
];
</script>

<template>
  <OcCard class="max-w-xs">
    <OcTree quiet flush aria-label="Categories" :items="items" />
  </OcCard>
</template>
```

Blade:

```blade
<x-oc::card class="max-w-xs">
    <x-oc::tree quiet flush aria-label="Categories" :items="[
        [
            'label' => 'Furniture', 'open' => true,
            'actions' => [['label' => 'Add to Furniture', 'text' => '+']],
            'children' => [
                ['label' => 'Tables', 'count' => 12, 'current' => true, 'actions' => [['label' => 'Rename Tables', 'text' => '✎']]],
                ['label' => 'Chairs', 'count' => 8, 'actions' => [['label' => 'Rename Chairs', 'text' => '✎']]],
            ],
        ],
        ['label' => 'Lighting', 'count' => 5, 'actions' => [['label' => 'Rename Lighting', 'text' => '✎']]],
    ]" />
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TreeQuietFlushTreeInACard extends Component
{
    /** @var array<string, int> category => number of products */
    public array $furniture = ['Tables' => 12, 'Chairs' => 8];

    public string $current = 'Tables';

    public function items(): array
    {
        $rename = fn (string $name) => [['label' => "Rename {$name}", 'text' => '✎', 'attributes' => ['wire:click' => "rename('{$name}')"]]];
        $children = [];
        foreach ($this->furniture as $name => $count) {
            $children[] = ['label' => $name, 'count' => $count, 'current' => $name === $this->current, 'actions' => $rename($name)];
        }

        return [
            ['label' => 'Furniture', 'open' => true, 'actions' => [['label' => 'Add to Furniture', 'text' => '+']], 'children' => $children],
            ['label' => 'Lighting', 'count' => 5, 'current' => $this->current === 'Lighting', 'actions' => $rename('Lighting')],
        ];
    }

    /** The row you rename becomes the current one (open your rename form here). */
    public function rename(string $name): void
    {
        $this->current = $name;
    }

    public function render()
    {
        return view('livewire.tree-quiet-flush-tree-in-a-card');
    }
}

{{-- resources/views/livewire/tree-quiet-flush-tree-in-a-card.blade.php --}}
<div>
    <x-oc::card class="max-w-xs">
        <x-oc::tree quiet flush aria-label="Categories" :items="$this->items()" />
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card max-w-xs">
      <div class="oc-tree oc-tree--quiet oc-tree--flush" aria-label="Categories">
        <ul class="oc-tree-list">
          <li>
            <details class="oc-tree-node" open>
              <summary class="oc-tree-row"><span class="oc-tree-label">Furniture</span><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Add to Furniture" data-tooltip="Add">+</button></span></summary>
              <ul class="oc-tree-list">
                <li><div class="oc-tree-row is-selected"><span class="oc-tree-label">Tables</span><span class="oc-tree-count">12</span><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Tables" data-tooltip="Rename">✎</button></span></div></li>
                <li><div class="oc-tree-row"><span class="oc-tree-label">Chairs</span><span class="oc-tree-count">8</span><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Chairs" data-tooltip="Rename">✎</button></span></div></li>
              </ul>
            </details>
          </li>
          <li><div class="oc-tree-row"><span class="oc-tree-label">Lighting</span><span class="oc-tree-count">5</span><span class="oc-tree-actions"><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Rename Lighting" data-tooltip="Rename">✎</button></span></div></li>
        </ul>
      </div>
    </div>
    """
}
```

## Reference

Custom properties: `--oc-tree-height`, `--oc-tree-indent` (1rem), `--oc-tree-row` (2rem). Colors are theme tokens.

| Class / attribute | Description |
| --- | --- |
| `.oc-tree` | Scroll box with a card frame. Modifiers: `--flush`, `--quiet`, `--ellipsis` (long names end in an ellipsis) |
| `.oc-tree-head` | Root row that sticks to the top |
| `ul.oc-tree-list` | List; nested lists indent one step |
| `details.oc-tree-node` + `summary.oc-tree-row` | Folder; the chevron turns when open |
| `div.oc-tree-row` | Leaf row. States: `aria-current="true"` (row or label link), `.is-selected`, `.is-muted` |
| `.oc-tree-icon / -label / -count` | Icon, name (never wraps; may be a link; the components put the full name in its title), count |
| `.oc-tree-actions` | Buttons pinned to the end edge (sticky) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Tree } from "@birdycom/omniaui-react";
<Tree />
<!-- Vue -->
import { OcTree } from "@birdycom/omniaui-vue";
<OcTree />
<!-- Laravel Blade -->
<x-oc::tree />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/tree.json` (also in the npm package).

### React

#### `<Tree>`

`.oc-tree`: nested tree list with a sticky action column.

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `TreeItem[]` |  |
| `head` | `ReactNode` | Sticky root row content (label), with optional `headActions`. |
| `headActions` | `ReactNode` |  |
| `quiet` | `boolean` | Actions only show on hover / focus. |
| `flush` | `boolean` | No card frame. |
| `ellipsis` | `boolean` | Long names end in an ellipsis (full name in the label's title) instead of scrolling sideways. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcTree>`

Nested tree list on details / summary. Renders itself recursively for child lists (`nested`). Per item: icon (webicon name) and actions ({ label, icon?, text?, href?, tone? }[]: icon buttons that emit `action`). Slots (scoped, { item }): icon, actions (replace the item props); plus `head-actions` for the head row. Classes: .oc-tree(--quiet/--flush/--ellipsis), .oc-tree-head, ul.oc-tree-list, details.oc-tree-node, .oc-tree-row(.is-muted), .oc-tree-icon, .oc-tree-label, .oc-tree-count, .oc-tree-actions, .oc-table-actions-icon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` _required_ | `OcTreeItem[]` | — |  |
| `head` | `string` | — |  |
| `quiet` | `boolean` | — |  |
| `flush` | `boolean` | — |  |
| `ellipsis` | `boolean` | — | Long names end in an ellipsis (full name in the label's title) instead of scrolling sideways. |
| `nested` | `boolean` | — | Internal: render only the list (used for child lists). |

| Event | Arguments |
| --- | --- |
| `action` | action: OcTreeAction, item: OcTreeItem |

| Slot |
| --- |
| `icon` |
| `actions` |
| `head-actions` |

### Blade

#### `<x-oc::tree>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `head` | `null` |
| `quiet` | `false` |
| `flush` | `false` |
| `ellipsis` | `false` |
| `nested` | `false` |

#### `<x-oc::tree.actions>`

| Prop | Default |
| --- | --- |
| `actions` | `[]` |

## Browser support

Everything here is widely supported; `:has()` is only used for the selected state of a leaf link.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`details`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/details) | ✓ 12 | ✓ 79 | ✓ 49 | ✓ 6 | ✓ 15 | ✓ 18 | ✓ 49 | ✓ 6 | ✓ 1.0 | ✓ 14 |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- details, Firefox: Before Firefox 57, there was a bug meaning that <details> elements can't be made open by default using the open attribute if they have a CSS animation active on them.
- details, Firefox Android: There is a bug meaning that <details> elements can't be made open by default using the open attribute if they have a CSS animation active on them.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-tree.css`. Wrappers: React `Tree`, Vue `OcTree`, Blade `<x-oc::tree>` (all take a nested `items` list).

- [Collapsible section](./collapsible.md)
- [Sidebar](./sidebar.md)
- [MDN: details](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-tree.css` | Styles |
| `packages/ui/snippets/tree.html` | Copy-paste markup |
| `packages/react/src/components/Tree.tsx` / `packages/vue/src/components/OcTree.vue` | Wrappers |
| `resources/views/components/tree.blade.php` | Laravel: `<x-oc::tree>` |
