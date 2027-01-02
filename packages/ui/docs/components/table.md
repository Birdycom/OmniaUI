# Table

Source: https://omniaui.eu/ui/components/table (version 0.19.11)

Semantic HTML tables styled with the OmniaCSS theme tokens: borders, header background and a row hover, in light and dark mode. Use `.oc-table` for data tables and the **expandable table** to show a few rows with a CSS-only "Show more" toggle.

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Data table

Add `.oc-table` to a `<table>`. Wrap it in `.oc-table-wrap` when it can be wider than the screen: the wrapper scrolls horizontally instead of the page.

#### Data table

HTML:

```html
<div class="oc-table-wrap">
  <table class="oc-table">
    <caption>Team members</caption>
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Role</th>
        <th scope="col">Status</th>
        <th scope="col" class="text-right">Projects</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>User 1</td>
        <td>Admin</td>
        <td><span class="oc-badge oc-badge--success">Active</span></td>
        <td class="text-right">12</td>
      </tr>
      <tr>
        <td>User 2</td>
        <td>Editor</td>
        <td><span class="oc-badge oc-badge--success">Active</span></td>
        <td class="text-right">7</td>
      </tr>
      <tr>
        <td>User 3</td>
        <td>Viewer</td>
        <td><span class="oc-badge oc-badge--secondary">Inactive</span></td>
        <td class="text-right">2</td>
      </tr>
    </tbody>
  </table>
</div>
```

React:

```tsx
<Table caption="Team members">
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Role</th>
      <th scope="col">Status</th>
      <th scope="col" className="text-right">Projects</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>User 1</td>
      <td>Admin</td>
      <td><Badge variant="success">Active</Badge></td>
      <td className="text-right">12</td>
    </tr>
    <tr>
      <td>User 2</td>
      <td>Editor</td>
      <td><Badge variant="success">Active</Badge></td>
      <td className="text-right">7</td>
    </tr>
    <tr>
      <td>User 3</td>
      <td>Viewer</td>
      <td><Badge variant="secondary">Inactive</Badge></td>
      <td className="text-right">2</td>
    </tr>
  </tbody>
</Table>
```

Vue:

```vue
<OcTable caption="Team members">
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Role</th>
      <th scope="col">Status</th>
      <th scope="col" class="text-right">Projects</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>User 1</td>
      <td>Admin</td>
      <td><OcBadge variant="success">Active</OcBadge></td>
      <td class="text-right">12</td>
    </tr>
    <tr>
      <td>User 2</td>
      <td>Editor</td>
      <td><OcBadge variant="success">Active</OcBadge></td>
      <td class="text-right">7</td>
    </tr>
    <tr>
      <td>User 3</td>
      <td>Viewer</td>
      <td><OcBadge variant="secondary">Inactive</OcBadge></td>
      <td class="text-right">2</td>
    </tr>
  </tbody>
</OcTable>
```

Blade:

```blade
<x-oc::table caption="Team members">
    <thead>
        <tr>
            <th scope="col">Name</th>
            <th scope="col">Role</th>
            <th scope="col">Status</th>
            <th scope="col" class="text-right">Projects</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>User 1</td>
            <td>Admin</td>
            <td><x-oc::badge variant="success">Active</x-oc::badge></td>
            <td class="text-right">12</td>
        </tr>
        <tr>
            <td>User 2</td>
            <td>Editor</td>
            <td><x-oc::badge variant="success">Active</x-oc::badge></td>
            <td class="text-right">7</td>
        </tr>
        <tr>
            <td>User 3</td>
            <td>Viewer</td>
            <td><x-oc::badge variant="secondary">Inactive</x-oc::badge></td>
            <td class="text-right">2</td>
        </tr>
    </tbody>
</x-oc::table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TeamMembers extends Component
{
    /** @var list<array{name: string, role: string, active: bool, projects: int}> */
    public array $members = [
        ['name' => 'User 1', 'role' => 'Admin', 'active' => true, 'projects' => 12],
        ['name' => 'User 2', 'role' => 'Editor', 'active' => true, 'projects' => 7],
        ['name' => 'User 3', 'role' => 'Viewer', 'active' => false, 'projects' => 2],
    ];

    public function render()
    {
        return view('livewire.team-members');
    }
}

{{-- resources/views/livewire/team-members.blade.php --}}
<div>
    <x-oc::table caption="Team members">
        <thead>
            <tr>
                <th scope="col">Name</th>
                <th scope="col">Role</th>
                <th scope="col">Status</th>
                <th scope="col" class="text-right">Projects</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($members as $member)
                <tr wire:key="member-{{ $loop->index }}">
                    <td>{{ $member['name'] }}</td>
                    <td>{{ $member['role'] }}</td>
                    <td><x-oc::badge :variant="$member['active'] ? 'success' : 'secondary'">{{ $member['active'] ? 'Active' : 'Inactive' }}</x-oc::badge></td>
                    <td class="text-right">{{ $member['projects'] }}</td>
                </tr>
            @empty
                <x-oc::table.empty :colspan="4" title="No team members yet" />
            @endforelse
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
        <caption>Team members</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Role</th>
            <th scope="col">Status</th>
            <th scope="col" class="text-right">Projects</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>User 1</td>
            <td>Admin</td>
            <td><span class="oc-badge oc-badge--success">Active</span></td>
            <td class="text-right">12</td>
          </tr>
          <tr>
            <td>User 2</td>
            <td>Editor</td>
            <td><span class="oc-badge oc-badge--success">Active</span></td>
            <td class="text-right">7</td>
          </tr>
          <tr>
            <td>User 3</td>
            <td>Viewer</td>
            <td><span class="oc-badge oc-badge--secondary">Inactive</span></td>
            <td class="text-right">2</td>
          </tr>
        </tbody>
      </table>
    </div>
    """
}
```

### Column widths

`.oc-table` uses `table-layout: fixed`, so a width utility on a header cell fixes that column (`.w-10`, `.w-perc-1/3`, …); the other columns share the rest.

#### Column widths

HTML:

```html
<div class="oc-table-wrap">
  <table class="oc-table">
    <thead>
      <tr><th class="w-6">#</th><th class="w-perc-1/3">Name (1/3)</th><th>Role (rest)</th><th>Status (rest)</th></tr>
    </thead>
    <tbody>
      <tr><td>1</td><td>User 1</td><td>Admin</td><td>Active</td></tr>
      <tr><td>2</td><td>User 2</td><td>Editor</td><td>Active</td></tr>
      <tr><td>3</td><td>User 3</td><td>Viewer</td><td>Inactive</td></tr>
    </tbody>
  </table>
</div>
```

React:

```tsx
<Table>
  <thead>
    <tr><th className="w-6">#</th><th className="w-perc-1/3">Name (1/3)</th><th>Role (rest)</th><th>Status (rest)</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>User 1</td><td>Admin</td><td>Active</td></tr>
    <tr><td>2</td><td>User 2</td><td>Editor</td><td>Active</td></tr>
    <tr><td>3</td><td>User 3</td><td>Viewer</td><td>Inactive</td></tr>
  </tbody>
</Table>
```

Vue:

```vue
<!-- width: a CSS width per column; columns without one share the rest -->
<OcTable :columns="[
  { key: 'id', label: '#', width: '1.5rem' },
  { key: 'name', label: 'Name (1/3)', width: '33.333%' },
  { key: 'role', label: 'Role (rest)' },
  { key: 'status', label: 'Status (rest)' },
]" :rows="[
  { id: 1, name: 'User 1', role: 'Admin', status: 'Active' },
  { id: 2, name: 'User 2', role: 'Editor', status: 'Active' },
  { id: 3, name: 'User 3', role: 'Viewer', status: 'Inactive' },
]" />
```

Blade:

```blade
<x-oc::table>
    <thead>
        <tr><th class="w-6">#</th><th class="w-perc-1/3">Name (1/3)</th><th>Role (rest)</th><th>Status (rest)</th></tr>
    </thead>
    <tbody>
        <tr><td>1</td><td>User 1</td><td>Admin</td><td>Active</td></tr>
        <tr><td>2</td><td>User 2</td><td>Editor</td><td>Active</td></tr>
        <tr><td>3</td><td>User 3</td><td>Viewer</td><td>Inactive</td></tr>
    </tbody>
</x-oc::table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class UserTable extends Component
{
    /** @var list<array{name: string, role: string, status: string}> */
    public array $users = [
        ['name' => 'User 1', 'role' => 'Admin', 'status' => 'Active'],
        ['name' => 'User 2', 'role' => 'Editor', 'status' => 'Active'],
        ['name' => 'User 3', 'role' => 'Viewer', 'status' => 'Inactive'],
    ];

    public function render()
    {
        return view('livewire.user-table');
    }
}

{{-- resources/views/livewire/user-table.blade.php --}}
<div>
    <x-oc::table>
        <thead>
            <tr><th class="w-6">#</th><th class="w-perc-1/3">Name (1/3)</th><th>Role (rest)</th><th>Status (rest)</th></tr>
        </thead>
        <tbody>
            @foreach ($users as $user)
                <tr wire:key="user-{{ $loop->index }}"><td>{{ $loop->iteration }}</td><td>{{ $user['name'] }}</td><td>{{ $user['role'] }}</td><td>{{ $user['status'] }}</td></tr>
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
        <thead>
          <tr><th class="w-6">#</th><th class="w-perc-1/3">Name (1/3)</th><th>Role (rest)</th><th>Status (rest)</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>User 1</td><td>Admin</td><td>Active</td></tr>
          <tr><td>2</td><td>User 2</td><td>Editor</td><td>Active</td></tr>
          <tr><td>3</td><td>User 3</td><td>Viewer</td><td>Inactive</td></tr>
        </tbody>
      </table>
    </div>
    """
}
```

### Footer row

A `<tfoot>` row for totals. It reads as the end of the table and follows the column alignment: a cell with `data-numeric` lines up with the figures above it. In the Vue table pass `footer` (one value per column key); the other layers write the `tfoot` themselves.

#### Footer row

HTML:

```html
<div class="oc-table-wrap">
  <table class="oc-table">
    <thead>
      <tr><th>Item</th><th data-numeric="">Quantity</th><th data-numeric="">Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>Item 1</td><td data-numeric="">2</td><td data-numeric="">€ 40,00</td></tr>
      <tr><td>Item 2</td><td data-numeric="">5</td><td data-numeric="">€ 125,50</td></tr>
      <tr><td>Item 3</td><td data-numeric="">1</td><td data-numeric="">€ 9,95</td></tr>
    </tbody>
    <tfoot>
      <tr><th scope="row">Total</th><td data-numeric="">8</td><td data-numeric="">€ 175,45</td></tr>
    </tfoot>
  </table>
</div>
```

React:

```tsx
<Table>
  <thead>
    <tr><th>Item</th><th data-numeric>Quantity</th><th data-numeric>Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Item 1</td><td data-numeric>2</td><td data-numeric>€ 40,00</td></tr>
    <tr><td>Item 2</td><td data-numeric>5</td><td data-numeric>€ 125,50</td></tr>
    <tr><td>Item 3</td><td data-numeric>1</td><td data-numeric>€ 9,95</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td data-numeric>8</td><td data-numeric>€ 175,45</td></tr>
  </tfoot>
</Table>
```

Vue:

```vue
<!-- footer: one value per column key; numeric columns line up on the right -->
<OcTable :columns="[
  { key: 'item', label: 'Item' },
  { key: 'qty', label: 'Quantity', numeric: true },
  { key: 'amount', label: 'Amount', numeric: true },
]" :rows="[
  { id: 1, item: 'Item 1', qty: 2, amount: '€ 40,00' },
  { id: 2, item: 'Item 2', qty: 5, amount: '€ 125,50' },
  { id: 3, item: 'Item 3', qty: 1, amount: '€ 9,95' },
]" :footer="{ item: 'Total', qty: 8, amount: '€ 175,45' }" />
```

Blade:

```blade
<x-oc::table>
    <thead>
        <tr><th>Item</th><th data-numeric>Quantity</th><th data-numeric>Amount</th></tr>
    </thead>
    <tbody>
        <tr><td>Item 1</td><td data-numeric>2</td><td data-numeric>€ 40,00</td></tr>
        <tr><td>Item 2</td><td data-numeric>5</td><td data-numeric>€ 125,50</td></tr>
        <tr><td>Item 3</td><td data-numeric>1</td><td data-numeric>€ 9,95</td></tr>
    </tbody>
    <tfoot>
        <tr><th scope="row">Total</th><td data-numeric>8</td><td data-numeric>€ 175,45</td></tr>
    </tfoot>
</x-oc::table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class OrderLines extends Component
{
    public array $lines = [
        ['id' => 1, 'item' => 'Item 1', 'qty' => '2', 'amount' => '€ 20.00'],
        ['id' => 2, 'item' => 'Item 2', 'qty' => '1', 'amount' => '€ 15.00'],
    ];

    public string $totalQty = '3';

    public string $totalAmount = '€ 35.00';

    public function render()
    {
        return view('livewire.order-lines');
    }
}

{{-- resources/views/livewire/order-lines.blade.php --}}
<div>
    <x-oc::table>
        <thead>
            <tr><th>Item</th><th data-numeric>Quantity</th><th data-numeric>Amount</th></tr>
        </thead>
        <tbody>
            @foreach ($lines as $line)
                <tr wire:key="line-{{ $line['id'] }}"><td>{{ $line['item'] }}</td><td data-numeric>{{ $line['qty'] }}</td><td data-numeric>{{ $line['amount'] }}</td></tr>
            @endforeach
        </tbody>
        <tfoot>
            <tr><th scope="row">Total</th><td data-numeric>{{ $totalQty }}</td><td data-numeric>{{ $totalAmount }}</td></tr>
        </tfoot>
    </x-oc::table>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-table-wrap">
      <table class="oc-table">
        <thead>
          <tr><th>Item</th><th data-numeric="">Quantity</th><th data-numeric="">Amount</th></tr>
        </thead>
        <tbody>
          <tr><td>Item 1</td><td data-numeric="">2</td><td data-numeric="">€ 40,00</td></tr>
          <tr><td>Item 2</td><td data-numeric="">5</td><td data-numeric="">€ 125,50</td></tr>
          <tr><td>Item 3</td><td data-numeric="">1</td><td data-numeric="">€ 9,95</td></tr>
        </tbody>
        <tfoot>
          <tr><th scope="row">Total</th><td data-numeric="">8</td><td data-numeric="">€ 175,45</td></tr>
        </tfoot>
      </table>
    </div>
    """
}
```

### Columns by their content, fewer on a narrow screen

`.oc-table--auto` sizes the columns by what is in them: the actions stay narrow and the name gets the room (the default `fixed` layout shares the width equally). `data-hide-below="md"` on a `th` and its `td`s hides that column when the table area is narrower than 32rem (`sm` 24rem, `lg` 48rem); such a table gets narrower instead of scrolling; it measures the table, not the window, so it also works in a side panel. `.oc-table-action-label` next to an action icon shows the text on a wide table and only the icon on a narrow one (or always with `.oc-table-actions--compact`); the title stays as tooltip. Use the tablet and phone buttons above the demo.

#### Table - auto widths and hidden columns

HTML:

```html
<div class="oc-table-wrap">
  <table class="oc-table oc-table--auto">
    <thead>
      <tr><th>Name</th><th data-hide-below="md">Date</th><th data-hide-below="sm" data-numeric>Players</th><th><span class="oc-visually-hidden">Actions</span></th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Route 1 through the old town</td>
        <td data-hide-below="md">8 November 2026</td>
        <td data-hide-below="sm" data-numeric>42</td>
        <td class="oc-table-actions oc-table-actions--icons"><button class="oc-table-actions-icon oc-table-actions-icon--primary oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon><span class="oc-table-action-label">Edit</span></button><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Copy" data-tooltip="Copy"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon><span class="oc-table-action-label">Copy</span></button></td>
      </tr>
      <tr>
        <td>Route 2</td>
        <td data-hide-below="md">15 November 2026</td>
        <td data-hide-below="sm" data-numeric>18</td>
        <td class="oc-table-actions oc-table-actions--icons"><button class="oc-table-actions-icon oc-table-actions-icon--primary oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon><span class="oc-table-action-label">Edit</span></button><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Copy" data-tooltip="Copy"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon><span class="oc-table-action-label">Copy</span></button></td>
      </tr>
    </tbody>
  </table>
</div>
```

React:

```tsx
<Table layout="auto">
  <thead><tr><th>Name</th><th data-hide-below="md">Date</th><th data-hide-below="sm" data-numeric>Players</th><th /></tr></thead>
  <tbody>
    <tr>
      <td>Route 1</td><td data-hide-below="md">8 November 2026</td><td data-hide-below="sm" data-numeric>42</td>
      <TableActions className="oc-table-actions--icons">
        <TableActionIcon label="Edit" tone="primary" showLabel><Webicon name="mdi:pencil-outline" /></TableActionIcon>
      </TableActions>
    </tr>
  </tbody>
</Table>
```

Vue:

```vue
<OcTable layout="auto" :columns="[
  { key: 'name', label: 'Name' },
  { key: 'date', label: 'Date', hideBelow: 'md' },
  { key: 'players', label: 'Players', numeric: true, hideBelow: 'sm' },
]" :rows="games" />
```

Blade:

```blade
<x-oc::table layout="auto">
    <thead><tr><th>Name</th><th data-hide-below="md">Date</th><th></th></tr></thead>
    …
</x-oc::table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RouteTable extends Component
{
    /** @var list<array{id: int, name: string, date: string, players: int}> */
    public array $routes = [
        ['id' => 1, 'name' => 'Route 1 through the old town', 'date' => '8 November 2026', 'players' => 42],
        ['id' => 2, 'name' => 'Route 2', 'date' => '15 November 2026', 'players' => 18],
    ];

    public function edit(int|string $id): void
    {
        $this->redirect('/routes/'.$id.'/edit', navigate: true);
    }

    public function copy(int|string $id): void
    {
        $route = collect($this->routes)->firstWhere('id', (int) $id);
        if ($route) {
            $this->routes[] = ['id' => count($this->routes) + 1, 'name' => $route['name'].' (copy)', 'date' => $route['date'], 'players' => 0];
        }
    }

    public function render()
    {
        return view('livewire.route-table');
    }
}

{{-- resources/views/livewire/route-table.blade.php --}}
<div>
    <x-oc::table layout="auto">
        <thead>
            <tr><th>Name</th><th data-hide-below="md">Date</th><th data-hide-below="sm" data-numeric>Players</th><th><span class="oc-visually-hidden">Actions</span></th></tr>
        </thead>
        <tbody>
            @foreach ($routes as $route)
                <tr wire:key="route-{{ $route['id'] }}">
                    <td>{{ $route['name'] }}</td>
                    <td data-hide-below="md">{{ $route['date'] }}</td>
                    <td data-hide-below="sm" data-numeric>{{ $route['players'] }}</td>
                    <x-oc::table-actions>
                        <button class="oc-table-actions-icon oc-table-actions-icon--primary oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit" wire:click="edit({{ $route['id'] }})"><x-oc::webicon name="mdi:pencil-outline" /><span class="oc-table-action-label">Edit</span></button>
                        <button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Copy" data-tooltip="Copy" wire:click="copy({{ $route['id'] }})"><x-oc::webicon name="mdi:content-copy" /><span class="oc-table-action-label">Copy</span></button>
                    </x-oc::table-actions>
                </tr>
            @endforeach
        </tbody>
    </x-oc::table>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:content-copy mdi:pencil-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-table-wrap">
      <table class="oc-table oc-table--auto">
        <thead>
          <tr><th>Name</th><th data-hide-below="md">Date</th><th data-hide-below="sm" data-numeric>Players</th><th><span class="oc-visually-hidden">Actions</span></th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Route 1 through the old town</td>
            <td data-hide-below="md">8 November 2026</td>
            <td data-hide-below="sm" data-numeric>42</td>
            <td class="oc-table-actions oc-table-actions--icons"><button class="oc-table-actions-icon oc-table-actions-icon--primary oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}<span class="oc-table-action-label">Edit</span></button><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Copy" data-tooltip="Copy">${my_app.icons.webicon("mdi:content-copy")}<span class="oc-table-action-label">Copy</span></button></td>
          </tr>
          <tr>
            <td>Route 2</td>
            <td data-hide-below="md">15 November 2026</td>
            <td data-hide-below="sm" data-numeric>18</td>
            <td class="oc-table-actions oc-table-actions--icons"><button class="oc-table-actions-icon oc-table-actions-icon--primary oc-tooltip" type="button" aria-label="Edit" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}<span class="oc-table-action-label">Edit</span></button><button class="oc-table-actions-icon oc-tooltip" type="button" aria-label="Copy" data-tooltip="Copy">${my_app.icons.webicon("mdi:content-copy")}<span class="oc-table-action-label">Copy</span></button></td>
          </tr>
        </tbody>
      </table>
    </div>
    """
}
```

### Expandable table (CSS only)

Show the first rows and hide the rest behind a toggle: rows with `.oc-expandable-table__row-more` stay hidden until the checkbox inside the toggle label is checked (`:has()`). This is the table used for every class reference in these docs.

#### Expandable table

HTML:

```html
<div class="oc-expandable-table w-full">
  <table class="oc-table-ref">
    <thead><tr><th class="w-perc-1/3">Class</th><th>CSS</th></tr></thead>
    <tbody>
      <tr><td><code>.p-1</code></td><td>padding: 1rem</td></tr>
      <tr><td><code>.p-2</code></td><td>padding: 2rem</td></tr>
      <!-- the last visible row, faded -->
      <tr class="oc-expandable-table__row-dimmed"><td><code>.p-3</code></td><td>padding: 3rem</td></tr>
      <!-- hidden until "Show more" -->
      <tr class="oc-expandable-table__row-more"><td><code>.p-4</code></td><td>padding: 4rem</td></tr>
      <tr class="oc-expandable-table__row-more"><td><code>.p-5</code></td><td>padding: 5rem</td></tr>
    </tbody>
  </table>
  <div class="oc-expandable-table__wrap oc-expandable-table__wrap--full">
    <label class="oc-btn oc-btn--secondary oc-expandable-table__trigger">
      <input type="checkbox" class="oc-expandable-table__toggle">
      <span class="oc-expandable-table__more">Show more</span>
      <span class="oc-expandable-table__less">Show less</span>
    </label>
  </div>
</div>
```

React:

```tsx
import { ExpandableTable } from "@birdycom/omniaui-react";

// Your own <table> as children (for the column width); the toggle under it is CSS only.
const rows = [[".p-1", "padding: 1rem"], [".p-2", "padding: 2rem"], [".p-3", "padding: 3rem"], [".p-4", "padding: 4rem"], [".p-5", "padding: 5rem"]];
const visible = 3;

export function Example() {
  return (
    <ExpandableTable className="w-full">
      <table className="oc-table-ref">
        <thead><tr><th className="w-perc-1/3">Class</th><th>CSS</th></tr></thead>
        <tbody>
          {rows.map(([cls, css], i) => (
            <tr key={cls} className={i === visible - 1 ? "oc-expandable-table__row-dimmed" : i >= visible ? "oc-expandable-table__row-more" : undefined}>
              <td><code>{cls}</code></td><td>{css}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ExpandableTable>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcExpandableTable } from "@birdycom/omniaui-vue";

// Your own <table> in the slot (for the column width); the toggle under it is CSS only.
const rows = [['.p-1', 'padding: 1rem'], ['.p-2', 'padding: 2rem'], ['.p-3', 'padding: 3rem'], ['.p-4', 'padding: 4rem'], ['.p-5', 'padding: 5rem']]
const visible = 3
</script>

<template>
  <OcExpandableTable class="w-full">
    <table class="oc-table-ref">
      <thead><tr><th class="w-perc-1/3">Class</th><th>CSS</th></tr></thead>
      <tbody>
        <tr v-for="([cls, css], i) in rows" :key="cls" :class="{ 'oc-expandable-table__row-dimmed': i === visible - 1, 'oc-expandable-table__row-more': i >= visible }">
          <td><code>{{ cls }}</code></td><td>{{ css }}</td>
        </tr>
      </tbody>
    </table>
  </OcExpandableTable>
</template>
```

Blade:

```blade
{{-- Your own <table> in the slot (for the column width); the toggle under it is CSS only. --}}
@php($rows = ['.p-1' => 'padding: 1rem', '.p-2' => 'padding: 2rem', '.p-3' => 'padding: 3rem', '.p-4' => 'padding: 4rem', '.p-5' => 'padding: 5rem'])
<x-oc::expandable-table class="w-full">
    <table class="oc-table-ref">
        <thead><tr><th class="w-perc-1/3">Class</th><th>CSS</th></tr></thead>
        <tbody>
            @foreach ($rows as $class => $css)
                <tr @class(['oc-expandable-table__row-dimmed' => $loop->iteration === 3, 'oc-expandable-table__row-more' => $loop->iteration > 3])><td><code>{{ $class }}</code></td><td>{{ $css }}</td></tr>
            @endforeach
        </tbody>
    </table>
</x-oc::expandable-table>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SpacingReference extends Component
{
    /** @var array<string, string> class => css */
    public array $rows = ['.p-1' => 'padding: 1rem', '.p-2' => 'padding: 2rem', '.p-3' => 'padding: 3rem', '.p-4' => 'padding: 4rem', '.p-5' => 'padding: 5rem'];

    public int $visible = 3;

    public function render()
    {
        return view('livewire.spacing-reference');
    }
}

{{-- resources/views/livewire/spacing-reference.blade.php --}}
<div>
    <x-oc::expandable-table class="w-full">
        <table class="oc-table-ref">
            <thead><tr><th class="w-perc-1/3">Class</th><th>CSS</th></tr></thead>
            <tbody>
                @foreach ($rows as $class => $css)
                    <tr wire:key="row-{{ $loop->index }}" @class(['oc-expandable-table__row-dimmed' => $loop->iteration === $visible, 'oc-expandable-table__row-more' => $loop->iteration > $visible])><td><code>{{ $class }}</code></td><td>{{ $css }}</td></tr>
                @endforeach
            </tbody>
        </table>
    </x-oc::expandable-table>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-expandable-table w-full">
      <table class="oc-table-ref">
        <thead><tr><th class="w-perc-1/3">Class</th><th>CSS</th></tr></thead>
        <tbody>
          <tr><td><code>.p-1</code></td><td>padding: 1rem</td></tr>
          <tr><td><code>.p-2</code></td><td>padding: 2rem</td></tr>
          <!-- the last visible row, faded -->
          <tr class="oc-expandable-table__row-dimmed"><td><code>.p-3</code></td><td>padding: 3rem</td></tr>
          <!-- hidden until "Show more" -->
          <tr class="oc-expandable-table__row-more"><td><code>.p-4</code></td><td>padding: 4rem</td></tr>
          <tr class="oc-expandable-table__row-more"><td><code>.p-5</code></td><td>padding: 5rem</td></tr>
        </tbody>
      </table>
      <div class="oc-expandable-table__wrap oc-expandable-table__wrap--full">
        <label class="oc-btn oc-btn--secondary oc-expandable-table__trigger">
          <input type="checkbox" class="oc-expandable-table__toggle">
          <span class="oc-expandable-table__more">Show more</span>
          <span class="oc-expandable-table__less">Show less</span>
        </label>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-table` | Data table: borders, header background, row hover, fixed layout |
| `.oc-table-wrap` | Horizontal scroll container for wide tables |
| `.oc-table--auto` | Columns sized by their content (React / Vue / Blade `layout="auto"`) |
| `[data-hide-below=sm\|md\|lg]` | On a `th` and its `td`s: hidden when the table area is narrower than 24 / 32 / 48rem (Vue column `hideBelow`) |
| `.oc-table-action-label` | Text next to an action icon; hidden in a narrow table or in `.oc-table-actions--compact` (React `TableActionIcon showLabel`, `TableActions compact`) |
| `.oc-table-ref` | Compact reference table (class / value), used in the docs |
| `.oc-expandable-table` | Wrapper for a table with a "Show more" toggle |
| `.oc-expandable-table__row-more` | Row hidden until the toggle is checked |
| `.oc-expandable-table__row-dimmed` | Last visible row, faded as a hint that more follows |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Table } from "@birdycom/omniaui-react";
<Table />
<!-- Vue -->
import { OcTable } from "@birdycom/omniaui-vue";
<OcTable />
<!-- Laravel Blade -->
<x-oc::table />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/table.json` (also in the npm package).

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

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`padding`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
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
| `packages/ui/src/parts/app-data-table.css` | Styles |
| `packages/ui/snippets/table.html` | Copy-paste markup |
| `packages/react/src/components/Table.tsx` / `packages/vue/src/components/OcTable.vue` | Wrappers |
| `resources/views/components/table.blade.php` | Laravel: `<x-oc::table>` |
