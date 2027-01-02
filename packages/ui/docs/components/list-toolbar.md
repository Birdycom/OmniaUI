# List toolbar

Source: https://omniaui.eu/ui/components/list-toolbar (version 0.19.11)

The bar above a list: a search field, the result count, a cards / table view toggle and action buttons. The toggle is a radio group; inside `.oc-list-toolbar-scope` it switches the visible view with `:has()`, no JavaScript. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Search, count and view toggle

Click the two view icons. Each panel has `data-view="cards"` or `data-view="table"`; the checked radio's `value` decides which one shows. Search and filtering stay your app's job. Snippet: `packages/ui/snippets/list-toolbar.html`.

#### List toolbar with view switch

HTML:

```html
<div class="oc-list-toolbar-scope w-full">
  <div class="oc-list-toolbar" role="toolbar" aria-label="Products">
    <div class="oc-list-toolbar-search"><input class="oc-input" type="search" placeholder="Search products" aria-label="Search products"></div>
    <span class="oc-list-toolbar-count">3 items</span>
    <span class="oc-list-toolbar-spacer"></span>
    <div class="oc-list-toolbar-views" role="radiogroup" aria-label="View">
      <label class="oc-list-toolbar-view oc-tooltip" data-tooltip="Cards"><input type="radio" name="oc-list-view-docs" value="cards" checked aria-label="Cards"><svg data-icon="mdi:view-grid-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 11h8V3H3m2 2h4v4H5m8 12h8v-8h-8m2 2h4v4h-4M3 21h8v-8H3m2 2h4v4H5m8-16v8h8V3m-2 6h-4V5h4Z" /></svg></label>
      <label class="oc-list-toolbar-view oc-tooltip" data-tooltip="Table"><input type="radio" name="oc-list-view-docs" value="table" aria-label="Table"><svg data-icon="mdi:table" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m0 4v4h6V8zm8 0v4h6V8zm-8 6v4h6v-4zm8 0v4h6v-4z" /></svg></label>
    </div>
    <div class="oc-list-toolbar-actions"><button class="oc-btn oc-btn--sm" type="button">New product</button></div>
  </div>
  <div class="oc-list-toolbar-panel" data-view="cards">
    <div class="gap-0.7 grid grid-cols-fill-40">
      <div class="oc-card oc-card--sm"><div class="oc-card-content">Oak table</div></div>
      <div class="oc-card oc-card--sm"><div class="oc-card-content">Linen chair</div></div>
      <div class="oc-card oc-card--sm"><div class="oc-card-content">Brass lamp</div></div>
    </div>
  </div>
  <div class="oc-list-toolbar-panel" data-view="table">
    <table class="oc-table"><thead><tr><th>Product</th></tr></thead><tbody><tr><td>Oak table</td></tr><tr><td>Linen chair</td></tr><tr><td>Brass lamp</td></tr></tbody></table>
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { Button, Card, CardContent, Input, ListToolbar, Table, Webicon } from "@birdycom/omniaui-react";

const products = ["Oak table", "Linen chair", "Brass lamp"];
const views = [
  { value: "cards", label: "Cards", icon: <Webicon name="mdi:view-grid-outline" /> },
  { value: "table", label: "Table", icon: <Webicon name="mdi:table" /> },
];

export function Example() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("cards");
  const shown = products.filter((p) => p.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="w-full">
      <ListToolbar
        aria-label="Products"
        search={<Input type="search" placeholder="Search products" aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />}
        count={`${shown.length} items`}
        views={views}
        view={view}
        onViewChange={setView}
        actions={<Button size="sm">New product</Button>}
      />
      {view === "cards" ? (
        <div className="gap-0.7 grid grid-cols-fill-40">
          {shown.map((p) => <Card key={p} className="oc-card--sm"><CardContent>{p}</CardContent></Card>)}
        </div>
      ) : (
        <Table>
          <thead><tr><th>Product</th></tr></thead>
          <tbody>{shown.map((p) => <tr key={p}><td>{p}</td></tr>)}</tbody>
        </Table>
      )}
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { OcButton, OcCard, OcInput, OcListToolbar } from "@birdycom/omniaui-vue";

const products = ["Oak table", "Linen chair", "Brass lamp"];
const query = ref("");
const view = ref("cards");
const shown = computed(() => products.filter((p) => p.toLowerCase().includes(query.value.toLowerCase())));
</script>

<template>
  <div class="w-full">
    <OcListToolbar
      v-model:view="view"
      aria-label="Products"
      :count="`${shown.length} items`"
      :views="[{ value: 'cards', label: 'Cards' }, { value: 'table', label: 'Table' }]"
    >
      <template #search><OcInput v-model="query" type="search" placeholder="Search products" aria-label="Search products" /></template>
      <template #actions><OcButton size="sm">New product</OcButton></template>
    </OcListToolbar>
    <div v-if="view === 'cards'" class="gap-0.7 grid grid-cols-fill-40">
      <OcCard v-for="p in shown" :key="p" size="sm">{{ p }}</OcCard>
    </div>
    <table v-else class="oc-table">
      <thead><tr><th>Product</th></tr></thead>
      <tbody><tr v-for="p in shown" :key="p"><td>{{ p }}</td></tr></tbody>
    </table>
  </div>
</template>
```

Blade:

```blade
{{-- the scope + panels switch with CSS only: the checked view radio shows its panel --}}
<div class="oc-list-toolbar-scope w-full">
    <x-oc::list-toolbar label="Products" count="3 items" :views="['cards' => 'Cards', 'table' => 'Table']" view="cards" name="oc-list-view-docs">
        <x-slot:search><x-oc::input type="search" name="q" placeholder="Search products" aria-label="Search products" /></x-slot:search>
        <x-slot:actions><x-oc::button size="sm">New product</x-oc::button></x-slot:actions>
    </x-oc::list-toolbar>
    <div class="oc-list-toolbar-panel" data-view="cards">
        <div class="gap-0.7 grid grid-cols-fill-40">
            @foreach (['Oak table', 'Linen chair', 'Brass lamp'] as $product)
                <x-oc::card size="sm">{{ $product }}</x-oc::card>
            @endforeach
        </div>
    </div>
    <div class="oc-list-toolbar-panel" data-view="table">
        <table class="oc-table">
            <thead><tr><th>Product</th></tr></thead>
            <tbody>
                @foreach (['Oak table', 'Linen chair', 'Brass lamp'] as $product)
                    <tr><td>{{ $product }}</td></tr>
                @endforeach
            </tbody>
        </table>
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductList extends Component
{
    public string $search = '';

    public array $products = ['Oak table', 'Linen chair', 'Brass lamp'];

    public function create(): void
    {
        // $this->redirect(route('products.create'));
    }

    public function render()
    {
        $shown = array_values(array_filter($this->products, fn ($p) => str_contains(strtolower($p), strtolower($this->search))));

        return view('livewire.product-list', ['shown' => $shown]);
    }
}

{{-- resources/views/livewire/product-list.blade.php --}}
<div class="oc-list-toolbar-scope w-full">
    {{-- the view radios switch the panels with CSS; wire:ignore keeps the chosen view between requests --}}
    <x-oc::list-toolbar label="Products" :count="count($shown).' items'" :views="['cards' => 'Cards', 'table' => 'Table']" view="cards" name="oc-list-view-docs" wire:ignore.self>
        <x-slot:search><x-oc::wire.input type="search" model="search" live placeholder="Search products" aria-label="Search products" /></x-slot:search>
        <x-slot:actions><x-oc::button size="sm" wire:click="create">New product</x-oc::button></x-slot:actions>
    </x-oc::list-toolbar>
    <div class="oc-list-toolbar-panel" data-view="cards">
        <div class="gap-0.7 grid grid-cols-fill-40">
            @foreach ($shown as $product)
                <x-oc::card size="sm" wire:key="card-{{ $product }}">{{ $product }}</x-oc::card>
            @endforeach
        </div>
    </div>
    <div class="oc-list-toolbar-panel" data-view="table">
        <table class="oc-table">
            <thead><tr><th>Product</th></tr></thead>
            <tbody>
                @foreach ($shown as $product)
                    <tr wire:key="row-{{ $product }}"><td>{{ $product }}</td></tr>
                @endforeach
            </tbody>
        </table>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-list-toolbar-scope w-full">
      <div class="oc-list-toolbar" role="toolbar" aria-label="Products">
        <div class="oc-list-toolbar-search"><input class="oc-input" type="search" placeholder="Search products" aria-label="Search products"></div>
        <span class="oc-list-toolbar-count">3 items</span>
        <span class="oc-list-toolbar-spacer"></span>
        <div class="oc-list-toolbar-views" role="radiogroup" aria-label="View">
          <label class="oc-list-toolbar-view oc-tooltip" data-tooltip="Cards"><input type="radio" name="oc-list-view-docs" value="cards" checked aria-label="Cards"><svg data-icon="mdi:view-grid-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 11h8V3H3m2 2h4v4H5m8 12h8v-8h-8m2 2h4v4h-4M3 21h8v-8H3m2 2h4v4H5m8-16v8h8V3m-2 6h-4V5h4Z" /></svg></label>
          <label class="oc-list-toolbar-view oc-tooltip" data-tooltip="Table"><input type="radio" name="oc-list-view-docs" value="table" aria-label="Table"><svg data-icon="mdi:table" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m0 4v4h6V8zm8 0v4h6V8zm-8 6v4h6v-4zm8 0v4h6v-4z" /></svg></label>
        </div>
        <div class="oc-list-toolbar-actions"><button class="oc-btn oc-btn--sm" type="button">New product</button></div>
      </div>
      <div class="oc-list-toolbar-panel" data-view="cards">
        <div class="gap-0.7 grid grid-cols-fill-40">
          <div class="oc-card oc-card--sm"><div class="oc-card-content">Oak table</div></div>
          <div class="oc-card oc-card--sm"><div class="oc-card-content">Linen chair</div></div>
          <div class="oc-card oc-card--sm"><div class="oc-card-content">Brass lamp</div></div>
        </div>
      </div>
      <div class="oc-list-toolbar-panel" data-view="table">
        <table class="oc-table"><thead><tr><th>Product</th></tr></thead><tbody><tr><td>Oak table</td></tr><tr><td>Linen chair</td></tr><tr><td>Brass lamp</td></tr></tbody></table>
      </div>
    </div>
    """
}
```

### Bordered and sticky

`--bordered` frames the bar (nice above a card grid). `--sticky` keeps it at the top of its scroll container. On screens below 36rem the search field takes the whole first row.

#### Bordered toolbar

HTML:

```html
<div class="oc-list-toolbar oc-list-toolbar--bordered w-full" role="toolbar" aria-label="Invoices">
  <div class="oc-list-toolbar-search"><input class="oc-input" type="search" placeholder="Search invoices" aria-label="Search invoices"></div>
  <span class="oc-list-toolbar-count">128 invoices</span>
  <span class="oc-list-toolbar-spacer"></span>
  <div class="oc-list-toolbar-actions">
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Export</button>
    <button class="oc-btn oc-btn--sm" type="button">New invoice</button>
  </div>
</div>
```

React:

```tsx
import { Button, Input, ListToolbar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <ListToolbar
      bordered
      aria-label="Invoices"
      className="w-full"
      search={<Input type="search" placeholder="Search invoices" aria-label="Search invoices" />}
      count="128 invoices"
      actions={<>
        <Button size="sm" variant="outline">Export</Button>
        <Button size="sm">New invoice</Button>
      </>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcInput, OcListToolbar } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcListToolbar bordered aria-label="Invoices" count="128 invoices" class="w-full">
    <template #search><OcInput type="search" placeholder="Search invoices" aria-label="Search invoices" /></template>
    <template #actions>
      <OcButton size="sm" variant="outline">Export</OcButton>
      <OcButton size="sm">New invoice</OcButton>
    </template>
  </OcListToolbar>
</template>
```

Blade:

```blade
<x-oc::list-toolbar bordered label="Invoices" count="128 invoices" class="w-full">
    <x-slot:search><x-oc::input type="search" name="q" placeholder="Search invoices" aria-label="Search invoices" /></x-slot:search>
    <x-slot:actions>
        <x-oc::button size="sm" variant="outline">Export</x-oc::button>
        <x-oc::button size="sm">New invoice</x-oc::button>
    </x-slot:actions>
</x-oc::list-toolbar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ListToolbarBorderedToolbar extends Component
{
    public function render()
    {
        return view('livewire.list-toolbar-bordered-toolbar');
    }
}

{{-- resources/views/livewire/list-toolbar-bordered-toolbar.blade.php --}}
<div>
    <x-oc::list-toolbar bordered label="Invoices" count="128 invoices" class="w-full">
        <x-slot:search><x-oc::input type="search" name="q" placeholder="Search invoices" aria-label="Search invoices" /></x-slot:search>
        <x-slot:actions>
            <x-oc::button size="sm" variant="outline">Export</x-oc::button>
            <x-oc::button size="sm">New invoice</x-oc::button>
        </x-slot:actions>
    </x-oc::list-toolbar>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-list-toolbar oc-list-toolbar--bordered w-full" role="toolbar" aria-label="Invoices">
      <div class="oc-list-toolbar-search"><input class="oc-input" type="search" placeholder="Search invoices" aria-label="Search invoices"></div>
      <span class="oc-list-toolbar-count">128 invoices</span>
      <span class="oc-list-toolbar-spacer"></span>
      <div class="oc-list-toolbar-actions">
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Export</button>
        <button class="oc-btn oc-btn--sm" type="button">New invoice</button>
      </div>
    </div>
    """
}
```

## Reference

Slots: search, count, views, actions, panels. Colors are theme tokens.

| Class / attribute | Description |
| --- | --- |
| `.oc-list-toolbar` | Toolbar row (wraps). Modifiers: `--sticky`, `--bordered` |
| `.oc-list-toolbar-search` | Search area with an `.oc-input` |
| `.oc-list-toolbar-count / -spacer / -actions` | Count, flexible gap, end buttons |
| `.oc-list-toolbar-views` | Radio group frame |
| `.oc-list-toolbar-view` | `label` + radio (`value` cards / table / list) + icon |
| `.oc-list-toolbar-scope` + `.oc-list-toolbar-panel[data-view]` | CSS-only view switch |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ListToolbar } from "@birdycom/omniaui-react";
<ListToolbar />
<!-- Vue -->
import { OcListToolbar } from "@birdycom/omniaui-vue";
<OcListToolbar />
<!-- Laravel Blade -->
<x-oc::list-toolbar />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/list-toolbar.json` (also in the npm package).

### React

#### `<ListToolbar>`

`.oc-list-toolbar`: search, count, view toggle and actions above a list.

| Prop | Type | Description |
| --- | --- | --- |
| `search` | `ReactNode` | Search area content, e.g. `<input class="oc-input" type="search">`. |
| `count` | `ReactNode` | Result count text, e.g. "3 items". |
| `views` | `ListToolbarView[]` |  |
| `view` | `string` |  |
| `defaultView` | `string` |  |
| `onViewChange` | `(view: string) => void` |  |
| `viewsLabel` | `string` |  |
| `actions` | `ReactNode` |  |
| `sticky` | `boolean` |  |
| `bordered` | `boolean` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange">`.

### Vue

#### `<OcListToolbar>`

Toolbar above a list. v-model:view picks the view ("cards", "table" or "list"); render the matching view yourself. Slots: search, actions, view-icon (scoped { view } to replace the built-in icons). Classes: .oc-list-toolbar(--sticky/--bordered), -search, -count, -spacer, -views, -view, -actions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `string` | — |  |
| `views` | `Array<{ value: string; label: string }>` | `() => []` |  |
| `viewsLabel` | `string` | `'View'` |  |
| `sticky` | `boolean` | — |  |
| `bordered` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:view` | `string` | `'cards'` |

| Slot |
| --- |
| `search` |
| `view-icon` |
| `actions` |

### Blade

#### `<x-oc::list-toolbar>`

| Prop | Default |
| --- | --- |
| `label` | `'List'` |
| `count` | `null` |
| `views` | `[]` |
| `view` | `null` |
| `name` | `'oc-list-view'` |
| `sticky` | `false` |
| `bordered` | `false` |
| `search` | `null` |
| `actions` | `null` |

## Browser support

Without `:has()` both panels show; the toolbar itself works everywhere.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`position`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-list-toolbar.css`. Wrappers: React `ListToolbar`, Vue `OcListToolbar`, Blade `<x-oc::list-toolbar>`.

- [Segmented control](./segmented.md)
- [Alpha tabs](./alpha-tabs.md)
- [MDN: toolbar role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/toolbar_role)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-list-toolbar.css` | Styles |
| `packages/ui/snippets/list-toolbar.html` | Copy-paste markup |
| `packages/react/src/components/ListToolbar.tsx` / `packages/vue/src/components/OcListToolbar.vue` | Wrappers |
| `resources/views/components/list-toolbar.blade.php` | Laravel: `<x-oc::list-toolbar>` |
