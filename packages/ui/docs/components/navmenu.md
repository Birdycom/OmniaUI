# Navigation menu

Source: https://omniaui.eu/ui/components/navmenu (version 0.19.10)

Header navigation. Items with children combine `.oc-navmenu-link--caret` with the dropdown component (popover + anchor positioning). [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/navmenu.html`.

Hover the links, and click Sales for its dropdown. Overview is the current page.

#### Navigation menu

HTML:

```html
<nav aria-label="Module navigation">
  <ul class="oc-navmenu">
    <li><a class="oc-navmenu-link" href="#overview" aria-current="page">Overview</a></li>
    <li><a class="oc-navmenu-link" href="#contacts">Contacts</a></li>
    <li>
      <button class="oc-navmenu-link oc-navmenu-link--caret" type="button" popovertarget="oc-navmenu-sales">Sales</button>
      <div class="oc-dropdown-menu" id="oc-navmenu-sales" popover="">
        <div class="oc-dropdown-label">Documents</div>
        <a class="oc-dropdown-item" href="#quotes">Quotes</a>
        <a class="oc-dropdown-item" href="#orders">Orders</a>
        <a class="oc-dropdown-item" href="#invoices">Invoices</a>
      </div>
    </li>
    <li><a class="oc-navmenu-link" href="#reports">Reports</a></li>
  </ul>
</nav>
```

React:

```tsx
<Navmenu label="Module navigation">
  <NavmenuItem><NavmenuLink href="#overview" current>Overview</NavmenuLink></NavmenuItem>
  <NavmenuItem><NavmenuLink href="#contacts">Contacts</NavmenuLink></NavmenuItem>
  <NavmenuDropdown label="Sales">
    <DropdownLabel>Documents</DropdownLabel>
    <DropdownItem href="#quotes">Quotes</DropdownItem>
    <DropdownItem href="#orders">Orders</DropdownItem>
    <DropdownItem href="#invoices">Invoices</DropdownItem>
  </NavmenuDropdown>
  <NavmenuItem><NavmenuLink href="#reports">Reports</NavmenuLink></NavmenuItem>
</Navmenu>
```

Vue:

```vue
<!-- children may hold { group } headings: the "Documents" label in the Sales dropdown -->
<OcNavmenu label="Module navigation" :items="[
  { label: 'Overview', href: '#overview', current: true },
  { label: 'Contacts', href: '#contacts' },
  { label: 'Sales', children: [
    { group: 'Documents' },
    { label: 'Quotes', href: '#quotes' },
    { label: 'Orders', href: '#orders' },
    { label: 'Invoices', href: '#invoices' },
  ] },
  { label: 'Reports', href: '#reports' },
]" />
```

Blade:

```blade
<x-oc::navmenu label="Module navigation" :items="[
    ['label' => 'Overview', 'href' => '#overview', 'current' => true],
    ['label' => 'Contacts', 'href' => '#contacts'],
    ['label' => 'Sales', 'children' => [
        ['group' => 'Documents'],
        ['label' => 'Quotes', 'href' => '#quotes'],
        ['label' => 'Orders', 'href' => '#orders'],
        ['label' => 'Invoices', 'href' => '#invoices'],
    ]],
    ['label' => 'Reports', 'href' => '#reports'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ModuleNav extends Component
{
    public string $current = 'overview';

    /** @return list<array<string, mixed>> */
    public function items(): array
    {
        return [
            ['label' => 'Overview', 'href' => '/overview', 'current' => $this->current === 'overview'],
            ['label' => 'Contacts', 'href' => '/contacts', 'current' => $this->current === 'contacts'],
            ['label' => 'Sales', 'children' => [
                ['group' => 'Documents'],
                ['label' => 'Quotes', 'href' => '/quotes'],
                ['label' => 'Orders', 'href' => '/orders'],
                ['label' => 'Invoices', 'href' => '/invoices'],
            ]],
            ['label' => 'Reports', 'href' => '/reports', 'current' => $this->current === 'reports'],
        ];
    }

    public function render()
    {
        return view('livewire.module-nav');
    }
}

{{-- resources/views/livewire/module-nav.blade.php --}}
<div>
    <x-oc::navmenu label="Module navigation" :items="$this->items()" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav aria-label="Module navigation">
      <ul class="oc-navmenu">
        <li><a class="oc-navmenu-link" href="#overview" aria-current="page">Overview</a></li>
        <li><a class="oc-navmenu-link" href="#contacts">Contacts</a></li>
        <li>
          <button class="oc-navmenu-link oc-navmenu-link--caret" type="button" popovertarget="oc-navmenu-sales">Sales</button>
          <div class="oc-dropdown-menu" id="oc-navmenu-sales" popover="">
            <div class="oc-dropdown-label">Documents</div>
            <a class="oc-dropdown-item" href="#quotes">Quotes</a>
            <a class="oc-dropdown-item" href="#orders">Orders</a>
            <a class="oc-dropdown-item" href="#invoices">Invoices</a>
          </div>
        </li>
        <li><a class="oc-navmenu-link" href="#reports">Reports</a></li>
      </ul>
    </nav>
    """
}
```

### Site variant: `.oc-navmenu--site`

The menu in the header of this site: outlined pills with the current section marked by a primary colored border. Use it inside a [Site header](./site-header.md) or any toolbar. In React, Vue and Blade it is `variant="site"` on the menu.

#### Site navigation

HTML:

```html
<nav aria-label="Site">
  <ul class="oc-navmenu oc-navmenu--site">
    <li><a class="oc-navmenu-link" href="#home">Home</a></li>
    <li><a class="oc-navmenu-link" href="#docs" aria-current="page">Docs</a></li>
    <li><a class="oc-navmenu-link" href="#components">Components</a></li>
    <li><a class="oc-navmenu-link" href="#blocks">Blocks</a></li>
  </ul>
</nav>
```

React:

```tsx
<Navmenu label="Site" variant="site">
  <NavmenuItem><NavmenuLink href="#home">Home</NavmenuLink></NavmenuItem>
  <NavmenuItem><NavmenuLink href="#docs" current>Docs</NavmenuLink></NavmenuItem>
  <NavmenuItem><NavmenuLink href="#components">Components</NavmenuLink></NavmenuItem>
  <NavmenuItem><NavmenuLink href="#blocks">Blocks</NavmenuLink></NavmenuItem>
</Navmenu>
```

Vue:

```vue
<OcNavmenu label="Site" variant="site" :items="[
  { label: 'Home', href: '#home' },
  { label: 'Docs', href: '#docs', current: true },
  { label: 'Components', href: '#components' },
  { label: 'Blocks', href: '#blocks' },
]" />
```

Blade:

```blade
<x-oc::navmenu label="Site" variant="site" :items="[
    ['label' => 'Home', 'href' => '#home'],
    ['label' => 'Docs', 'href' => '#docs', 'current' => true],
    ['label' => 'Components', 'href' => '#components'],
    ['label' => 'Blocks', 'href' => '#blocks'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteNav extends Component
{
    /** @var array<string, string> label => url */
    public array $links = ['Home' => '/', 'Docs' => '/docs', 'Components' => '/components', 'Blocks' => '/blocks'];

    /** The links as navmenu items; the one for the current URL is marked. */
    public function items(): array
    {
        return collect($this->links)
            ->map(fn (string $href, string $label) => ['label' => $label, 'href' => $href, 'current' => request()->is(ltrim($href, '/') ?: '/')])
            ->values()
            ->all();
    }

    public function render()
    {
        return view('livewire.site-nav');
    }
}

{{-- resources/views/livewire/site-nav.blade.php --}}
<div>
    <x-oc::navmenu label="Site" variant="site" :items="$this->items()" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav aria-label="Site">
      <ul class="oc-navmenu oc-navmenu--site">
        <li><a class="oc-navmenu-link" href="#home">Home</a></li>
        <li><a class="oc-navmenu-link" href="#docs" aria-current="page">Docs</a></li>
        <li><a class="oc-navmenu-link" href="#components">Components</a></li>
        <li><a class="oc-navmenu-link" href="#blocks">Blocks</a></li>
      </ul>
    </nav>
    """
}
```

Keyboard: Tab through the links, Enter to follow. The list wraps onto more lines on narrow screens; for a collapsing menu use `.oc-topbar--collapsible` (CSS only, see Site header).

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-navmenu` | `ul` row of items |
| `.oc-navmenu--site` | Modifier on `.oc-navmenu`: outlined pill links (site header style) |
| `.oc-navmenu-link` | Link or button. State: `aria-current="page"` or `.is-active` |
| `.oc-navmenu-link--caret` | Adds a chevron (trigger of a dropdown) |
| `.oc-dropdown-menu[popover]` | Child menu, from the dropdown component |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Navmenu } from "@birdycom/omniaui-react";
<Navmenu />
<!-- Vue -->
import { OcNavmenu } from "@birdycom/omniaui-vue";
<OcNavmenu />
<!-- Laravel Blade -->
<x-oc::navmenu />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/navmenu.json` (also in the npm package).

### React

#### `<Navmenu>`

`<nav><ul class="oc-navmenu">`: horizontal navigation links.

| Prop | Type | Description |
| --- | --- | --- |
| `label` | `string` | `aria-label` of the wrapping <nav>. |
| `navClassName` | `string` | Class for the wrapping <nav> (e.g. `oc-block-appbar-nav`). |
| `variant` | `"site"` | `site`: outlined pill links, the current one with a primary border (`oc-navmenu--site`, the site header menu). |

Also accepts the attributes of `HTMLAttributes<HTMLUListElement>`.

### Vue

#### `<OcNavmenu>`

Horizontal navigation links with optional dropdown children, wrapped in a <nav>. Pass `items` (see OcNavmenuList) or put your own <li> elements in the default slot. variant="site": outlined pill links (.oc-navmenu--site). Dropdown children may hold { group } headings.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `NavmenuItem[]` | `() => []` |  |
| `label` | `string` | `'Navigation'` |  |
| `variant` | `'site'` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcNavmenuList>`

The <ul class="oc-navmenu"> of the navigation menu, without the surrounding <nav> (used by OcNavmenu and by blocks that provide their own <nav>). Pass `items`, or put your own <li> elements in the default slot. variant="site": outlined pill links (.oc-navmenu--site, the site header menu). Classes: .oc-navmenu(--site), .oc-navmenu-link(--caret) with aria-current="page"

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `NavmenuItem[]` | `() => []` |  |
| `variant` | `'site'` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::navmenu>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `label` | `'Navigation'` |
| `variant` | `null` |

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/navmenu.html` | Copy-paste markup |
| `packages/react/src/components/Navmenu.tsx` / `packages/vue/src/components/OcNavmenu.vue` | Wrappers |
| `resources/views/components/navmenu.blade.php` | Laravel: `<x-oc::navmenu>` |
