# Breadcrumb

Source: https://omniaui.eu/ui/components/breadcrumb (version 0.19.10)

A trail of links that shows where the page sits in the site. A `<nav>` with links; the separators come from CSS and the current page is marked with `aria-current="page"`, so screen readers announce it. Items can carry a webicon, and `--chevron` puts a › between them. No JavaScript. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/breadcrumb.html`.

Each level links to its page; the last one is the current page (`aria-current="page"`) and is not a link. In this preview the links go nowhere.

#### Breadcrumb

HTML:

```html
<nav class="oc-breadcrumb" aria-label="Breadcrumb">
  <a class="oc-breadcrumb-item" href="/">Home</a>
  <a class="oc-breadcrumb-item" href="/docs">Docs</a>
  <span class="oc-breadcrumb-item" aria-current="page">Components</span>
</nav>
```

React:

```tsx
<Breadcrumb items={[
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Components" },
]} />
```

Vue:

```vue
<OcBreadcrumb :items="[
  { label: 'Home', href: '/' },
  { label: 'Docs', href: '/docs' },
  { label: 'Components' },
]" />
```

Blade:

```blade
<x-oc::breadcrumb :items="[
    ['label' => 'Home', 'href' => '/'],
    ['label' => 'Docs', 'href' => '/docs'],
    ['label' => 'Components'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DocsTrail extends Component
{
    public array $trail = [
        ['label' => 'Home', 'href' => '/'],
        ['label' => 'Docs', 'href' => '/docs'],
        ['label' => 'Components'],
    ];

    public function render()
    {
        return view('livewire.docs-trail');
    }
}

{{-- resources/views/livewire/docs-trail.blade.php --}}
<div>
    <x-oc::breadcrumb :items="$trail" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-breadcrumb" aria-label="Breadcrumb">
      <a class="oc-breadcrumb-item" href="/">Home</a>
      <a class="oc-breadcrumb-item" href="/docs">Docs</a>
      <span class="oc-breadcrumb-item" aria-current="page">Components</span>
    </nav>
    """
}
```

### With icons and chevrons

A webicon (or SVG) before the label of each level, and `.oc-breadcrumb--chevron` for a › between the items: the trail of an app, where every module has its own icon.

#### Breadcrumb - icons

HTML:

```html
<nav class="oc-breadcrumb oc-breadcrumb--chevron" aria-label="Breadcrumb">
  <a class="oc-breadcrumb-item" href="/"><iconify-icon icon="mdi:home-outline" aria-hidden="true"></iconify-icon>Dashboard</a>
  <a class="oc-breadcrumb-item" href="/relations"><iconify-icon icon="mdi:card-account-details-outline" aria-hidden="true"></iconify-icon>Relations</a>
  <span class="oc-breadcrumb-item" aria-current="page"><iconify-icon icon="mdi:account-multiple-outline" aria-hidden="true"></iconify-icon>Customers</span>
</nav>
```

React:

```tsx
<Breadcrumb separator="chevron" items={[
  { label: "Dashboard", href: "/", icon: "mdi:home-outline" },
  { label: "Relations", href: "/relations", icon: "mdi:card-account-details-outline" },
  { label: "Customers", icon: "mdi:account-multiple-outline" },
]} />
```

Vue:

```vue
<OcBreadcrumb separator="chevron" :items="[
  { label: 'Dashboard', href: '/', icon: 'mdi:home-outline' },
  { label: 'Relations', href: '/relations', icon: 'mdi:card-account-details-outline' },
  { label: 'Customers', icon: 'mdi:account-multiple-outline' },
]" />
```

Blade:

```blade
<x-oc::breadcrumb separator="chevron" :items="[
    ['label' => 'Dashboard', 'href' => '/', 'icon' => 'mdi:home-outline'],
    ['label' => 'Relations', 'href' => '/relations', 'icon' => 'mdi:card-account-details-outline'],
    ['label' => 'Customers', 'icon' => 'mdi:account-multiple-outline'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomersTrail extends Component
{
    public array $trail = [
        ['label' => 'Dashboard', 'href' => '/', 'icon' => 'mdi:home-outline'],
        ['label' => 'Relations', 'href' => '/relations', 'icon' => 'mdi:card-account-details-outline'],
        ['label' => 'Customers', 'icon' => 'mdi:account-multiple-outline'],
    ];

    public function render()
    {
        return view('livewire.customers-trail');
    }
}

{{-- resources/views/livewire/customers-trail.blade.php --}}
<div>
    <x-oc::breadcrumb separator="chevron" :items="$trail" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:account-multiple-outline mdi:card-account-details-outline mdi:home-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-breadcrumb oc-breadcrumb--chevron" aria-label="Breadcrumb">
      <a class="oc-breadcrumb-item" href="/">${my_app.icons.webicon("mdi:home-outline")}Dashboard</a>
      <a class="oc-breadcrumb-item" href="/relations">${my_app.icons.webicon("mdi:card-account-details-outline")}Relations</a>
      <span class="oc-breadcrumb-item" aria-current="page">${my_app.icons.webicon("mdi:account-multiple-outline")}Customers</span>
    </nav>
    """
}
```

### Collapsed trail

For deep pages keep the first and the last levels and fold the middle into `.oc-breadcrumb-ellipsis`, a button that opens a [dropdown menu](./dropdown-menu.md) with the hidden levels. Click the three dots: the hidden levels open in a menu under them (a popover, no script). Escape or a click outside closes it.

#### Breadcrumb - collapsed

HTML:

```html
<nav class="oc-breadcrumb oc-breadcrumb--chevron" aria-label="Breadcrumb">
  <a class="oc-breadcrumb-item" href="/"><iconify-icon icon="mdi:home-outline" aria-hidden="true"></iconify-icon>Dashboard</a>
  <span class="oc-breadcrumb-item"><button type="button" class="oc-breadcrumb-ellipsis" popovertarget="oc-bc-more" aria-label="Show 3 more levels"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg></button>
    <div class="oc-dropdown-menu" id="oc-bc-more" popover role="menu">
      <a class="oc-dropdown-item" role="menuitem" href="/relations">Relations</a>
      <a class="oc-dropdown-item" role="menuitem" href="/customers">Customers</a>
      <a class="oc-dropdown-item" role="menuitem" href="/customers/1">Company 1</a>
    </div>
  </span>
  <a class="oc-breadcrumb-item" href="/projects"><iconify-icon icon="mdi:folder-outline" aria-hidden="true"></iconify-icon>Projects</a>
  <span class="oc-breadcrumb-item" aria-current="page"><iconify-icon icon="mdi:file-document-outline" aria-hidden="true"></iconify-icon>Kitchen – ground floor</span>
</nav>
```

React:

```tsx
{/* Breadcrumb without items: the children are the trail; a Dropdown with renderTrigger holds the hidden levels in the middle */}
<Breadcrumb separator="chevron">
  <a className="oc-breadcrumb-item" href="/"><Webicon name="mdi:home-outline" bare />Dashboard</a>
  <span className="oc-breadcrumb-item">
    <Dropdown
      id="bc-more"
      role="menu"
      renderTrigger={({ props }) => (
        <button type="button" className="oc-breadcrumb-ellipsis" aria-label="Show 3 more levels" {...props}><Webicon name="mdi:dots-horizontal" bare /></button>
      )}
    >
      <DropdownItem href="/relations" role="menuitem">Relations</DropdownItem>
      <DropdownItem href="/customers" role="menuitem">Customers</DropdownItem>
      <DropdownItem href="/customers/1" role="menuitem">Company 1</DropdownItem>
    </Dropdown>
  </span>
  <a className="oc-breadcrumb-item" href="/projects"><Webicon name="mdi:folder-outline" bare />Projects</a>
  <span className="oc-breadcrumb-item" aria-current="page"><Webicon name="mdi:file-document-outline" bare />Kitchen – ground floor</span>
</Breadcrumb>
```

Vue:

```vue
<OcBreadcrumb separator="chevron">
  <a class="oc-breadcrumb-item" href="/"><OcWebicon name="mdi:home-outline" bare />Dashboard</a>
  <span class="oc-breadcrumb-item">
    <OcDropdown>
      <template #trigger="{ id }">
        <button type="button" class="oc-breadcrumb-ellipsis" :popovertarget="id" aria-label="Show 3 more levels"><OcWebicon name="mdi:dots-horizontal" bare /></button>
      </template>
      <OcDropdownItem href="/relations">Relations</OcDropdownItem>
      <OcDropdownItem href="/customers">Customers</OcDropdownItem>
      <OcDropdownItem href="/customers/1">Company 1</OcDropdownItem>
    </OcDropdown>
  </span>
  <a class="oc-breadcrumb-item" href="/projects"><OcWebicon name="mdi:folder-outline" bare />Projects</a>
  <span class="oc-breadcrumb-item" aria-current="page"><OcWebicon name="mdi:file-document-outline" bare />Kitchen – ground floor</span>
</OcBreadcrumb>
```

Blade:

```blade
<x-oc::breadcrumb separator="chevron">
    <a class="oc-breadcrumb-item" href="/"><x-oc::webicon name="mdi:home-outline" bare />Dashboard</a>
    <span class="oc-breadcrumb-item">
        <x-oc::dropdown id="bc-more" role="menu" :items="[
            ['label' => 'Relations', 'href' => '/relations'],
            ['label' => 'Customers', 'href' => '/customers'],
            ['label' => 'Company 1', 'href' => '/customers/1'],
        ]">
            <x-slot:trigger>
                <button type="button" class="oc-breadcrumb-ellipsis" popovertarget="bc-more" aria-label="Show 3 more levels"><x-oc::webicon name="mdi:dots-horizontal" bare /></button>
            </x-slot:trigger>
        </x-oc::dropdown>
    </span>
    <a class="oc-breadcrumb-item" href="/projects"><x-oc::webicon name="mdi:folder-outline" bare />Projects</a>
    <span class="oc-breadcrumb-item" aria-current="page"><x-oc::webicon name="mdi:file-document-outline" bare />Kitchen – ground floor</span>
</x-oc::breadcrumb>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectTrail extends Component
{
    /** The levels between the first and the last two, shown in the menu. */
    public array $hidden = [
        ['label' => 'Relations', 'href' => '/relations'],
        ['label' => 'Customers', 'href' => '/customers'],
        ['label' => 'Company 1', 'href' => '/customers/1'],
    ];

    public string $document = 'Kitchen – ground floor';

    public function render()
    {
        return view('livewire.project-trail');
    }
}

{{-- resources/views/livewire/project-trail.blade.php --}}
<div>
    <x-oc::breadcrumb separator="chevron">
        <a class="oc-breadcrumb-item" href="/" wire:navigate><x-oc::webicon name="mdi:home-outline" bare />Dashboard</a>
        <span class="oc-breadcrumb-item">
            <x-oc::dropdown id="bc-more" role="menu" :items="$hidden">
                <x-slot:trigger>
                    <button type="button" class="oc-breadcrumb-ellipsis" popovertarget="bc-more" aria-label="Show {{ count($hidden) }} more levels"><x-oc::webicon name="mdi:dots-horizontal" bare /></button>
                </x-slot:trigger>
            </x-oc::dropdown>
        </span>
        <a class="oc-breadcrumb-item" href="/projects" wire:navigate><x-oc::webicon name="mdi:folder-outline" bare />Projects</a>
        <span class="oc-breadcrumb-item" aria-current="page"><x-oc::webicon name="mdi:file-document-outline" bare />{{ $document }}</span>
    </x-oc::breadcrumb>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:file-document-outline mdi:folder-outline mdi:home-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-breadcrumb oc-breadcrumb--chevron" aria-label="Breadcrumb">
      <a class="oc-breadcrumb-item" href="/">${my_app.icons.webicon("mdi:home-outline")}Dashboard</a>
      <span class="oc-breadcrumb-item"><button type="button" class="oc-breadcrumb-ellipsis" popovertarget="oc-bc-more" aria-label="Show 3 more levels"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg></button>
        <div class="oc-dropdown-menu" id="oc-bc-more" popover role="menu">
          <a class="oc-dropdown-item" role="menuitem" href="/relations">Relations</a>
          <a class="oc-dropdown-item" role="menuitem" href="/customers">Customers</a>
          <a class="oc-dropdown-item" role="menuitem" href="/customers/1">Company 1</a>
        </div>
      </span>
      <a class="oc-breadcrumb-item" href="/projects">${my_app.icons.webicon("mdi:folder-outline")}Projects</a>
      <span class="oc-breadcrumb-item" aria-current="page">${my_app.icons.webicon("mdi:file-document-outline")}Kitchen – ground floor</span>
    </nav>
    """
}
```

### Above a page title

The usual place: small, right above the heading of the page. Long trails wrap to a new line.

#### Breadcrumb - page header

HTML:

```html
<header class="d-grid gap-0.5">
  <nav class="oc-breadcrumb" aria-label="Breadcrumb">
    <a class="oc-breadcrumb-item" href="/customers">Customers</a>
    <a class="oc-breadcrumb-item" href="/customers/1">Company 1</a>
    <a class="oc-breadcrumb-item" href="/customers/1/invoices">Invoices</a>
    <span class="oc-breadcrumb-item" aria-current="page">INV-2026-0142</span>
  </nav>
  <h2 class="m-var-0 font-1.5 font-bold text-foreground">Invoice INV-2026-0142</h2>
</header>
```

React:

```tsx
<header className="d-grid gap-0.5">
  <Breadcrumb items={[
    { label: "Customers", href: "/customers" },
    { label: "Company 1", href: "/customers/1" },
    { label: "Invoices", href: "/customers/1/invoices" },
    { label: "INV-2026-0142" },
  ]} />
  <h2 className="m-var-0 font-1.5 font-bold text-foreground">Invoice INV-2026-0142</h2>
</header>
```

Vue:

```vue
<header class="d-grid gap-0.5">
  <OcBreadcrumb :items="[
    { label: 'Customers', href: '/customers' },
    { label: 'Company 1', href: '/customers/1' },
    { label: 'Invoices', href: '/customers/1/invoices' },
    { label: 'INV-2026-0142' },
  ]" />
  <h2 class="m-var-0 font-1.5 font-bold text-foreground">Invoice INV-2026-0142</h2>
</header>
```

Blade:

```blade
<header class="d-grid gap-0.5">
    <x-oc::breadcrumb :items="[
        ['label' => 'Customers', 'href' => '/customers'],
        ['label' => 'Company 1', 'href' => '/customers/1'],
        ['label' => 'Invoices', 'href' => '/customers/1/invoices'],
        ['label' => 'INV-2026-0142'],
    ]" />
    <h2 class="m-var-0 font-1.5 font-bold text-foreground">Invoice INV-2026-0142</h2>
</header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceHeader extends Component
{
    public string $customer = 'Company 1';

    public string $number = 'INV-2026-0142';

    public function trail(): array
    {
        return [
            ['label' => 'Customers', 'href' => '/customers'],
            ['label' => $this->customer, 'href' => '/customers/1'],
            ['label' => 'Invoices', 'href' => '/customers/1/invoices'],
            ['label' => $this->number],
        ];
    }

    public function render()
    {
        return view('livewire.invoice-header');
    }
}

{{-- resources/views/livewire/invoice-header.blade.php --}}
<header class="d-grid gap-0.5">
    <x-oc::breadcrumb :items="$this->trail()" />
    <h2 class="m-var-0 font-1.5 font-bold text-foreground">Invoice {{ $number }}</h2>
</header>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="d-grid gap-0.5">
      <nav class="oc-breadcrumb" aria-label="Breadcrumb">
        <a class="oc-breadcrumb-item" href="/customers">Customers</a>
        <a class="oc-breadcrumb-item" href="/customers/1">Company 1</a>
        <a class="oc-breadcrumb-item" href="/customers/1/invoices">Invoices</a>
        <span class="oc-breadcrumb-item" aria-current="page">INV-2026-0142</span>
      </nav>
      <h2 class="m-var-0 font-1.5 font-bold text-foreground">Invoice INV-2026-0142</h2>
    </header>
    """
}
```

### Long trail with maxItems

Give the wrappers the whole trail and `maxItems`: when it is longer, the middle folds into the "…" button with a menu of the hidden levels (a native popover, no script). `itemsBefore` (1) and `itemsAfter` (2, the current page included) say how many levels stay; `ellipsisLabel` names the button (`{count}` is the number of hidden levels). The HTML is what the wrappers write.

#### Breadcrumb - maxItems

HTML:

```html
<nav class="oc-breadcrumb oc-breadcrumb--chevron" aria-label="Breadcrumb">
  <a class="oc-breadcrumb-item" tabindex="0"><iconify-icon icon="mdi:home-outline" aria-hidden="true"></iconify-icon>Dashboard</a>
  <span class="oc-breadcrumb-item"><button type="button" class="oc-breadcrumb-ellipsis" popovertarget="oc-bc-long" aria-label="Show 3 more levels"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg></button>
    <div class="oc-dropdown-menu" id="oc-bc-long" popover="auto" role="menu">
      <a class="oc-dropdown-item" role="menuitem" href="/relations">Relations</a>
      <a class="oc-dropdown-item" role="menuitem" href="/customers">Customers</a>
      <a class="oc-dropdown-item" role="menuitem" href="/customers/1">Company 1</a>
    </div>
  </span>
  <a class="oc-breadcrumb-item" href="/customers/1/projects">Projects</a>
  <span class="oc-breadcrumb-item" aria-current="page">Kitchen – ground floor</span>
</nav>
```

React:

```tsx
import { Breadcrumb } from "@birdycom/omniaui-react";

const trail = [
  { label: "Dashboard", href: "/", icon: "mdi:home-outline" },
  { label: "Relations", href: "/relations" },
  { label: "Customers", href: "/customers" },
  { label: "Company 1", href: "/customers/1" },
  { label: "Projects", href: "/customers/1/projects" },
  { label: "Kitchen – ground floor" },
];

export function Example() {
  return <Breadcrumb items={trail} maxItems={4} separator="chevron" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBreadcrumb } from "@birdycom/omniaui-vue";

const trail = [
  { label: "Dashboard", href: "/", icon: "mdi:home-outline" },
  { label: "Relations", href: "/relations" },
  { label: "Customers", href: "/customers" },
  { label: "Company 1", href: "/customers/1" },
  { label: "Projects", href: "/customers/1/projects" },
  { label: "Kitchen – ground floor" },
];
</script>

<template>
  <OcBreadcrumb :items="trail" :max-items="4" separator="chevron" />
</template>
```

Blade:

```blade
<x-oc::breadcrumb separator="chevron" :max-items="4" :items="[
    ['label' => 'Dashboard', 'href' => '/', 'icon' => 'mdi:home-outline'],
    ['label' => 'Relations', 'href' => '/relations'],
    ['label' => 'Customers', 'href' => '/customers'],
    ['label' => 'Company 1', 'href' => '/customers/1'],
    ['label' => 'Projects', 'href' => '/customers/1/projects'],
    ['label' => 'Kitchen – ground floor'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectHeader extends Component
{
    public string $project = 'Kitchen – ground floor';

    public function trail(): array
    {
        return [
            ['label' => 'Dashboard', 'href' => '/', 'icon' => 'mdi:home-outline'],
            ['label' => 'Relations', 'href' => '/relations'],
            ['label' => 'Customers', 'href' => '/customers'],
            ['label' => 'Company 1', 'href' => '/customers/1'],
            ['label' => 'Projects', 'href' => '/customers/1/projects'],
            ['label' => $this->project],
        ];
    }

    public function render()
    {
        return view('livewire.project-header');
    }
}

{{-- resources/views/livewire/project-header.blade.php --}}
<div>
    <x-oc::breadcrumb separator="chevron" :max-items="4" :items="$this->trail()" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:home-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-breadcrumb oc-breadcrumb--chevron" aria-label="Breadcrumb">
      <a class="oc-breadcrumb-item" tabindex="0">${my_app.icons.webicon("mdi:home-outline")}Dashboard</a>
      <span class="oc-breadcrumb-item"><button type="button" class="oc-breadcrumb-ellipsis" popovertarget="oc-bc-long" aria-label="Show 3 more levels"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg></button>
        <div class="oc-dropdown-menu" id="oc-bc-long" popover="auto" role="menu">
          <a class="oc-dropdown-item" role="menuitem" href="/relations">Relations</a>
          <a class="oc-dropdown-item" role="menuitem" href="/customers">Customers</a>
          <a class="oc-dropdown-item" role="menuitem" href="/customers/1">Company 1</a>
        </div>
      </span>
      <a class="oc-breadcrumb-item" href="/customers/1/projects">Projects</a>
      <span class="oc-breadcrumb-item" aria-current="page">Kitchen – ground floor</span>
    </nav>
    """
}
```

### Compound parts

For a trail you build yourself (router links, your own separator, a menu with your own items) use the parts: `BreadcrumbList` (the `<ol>`), `BreadcrumbItem`, `BreadcrumbLink` (React `asChild` for your router link, Vue `as`), `BreadcrumbPage`, `BreadcrumbSeparator` and `BreadcrumbEllipsis`. The list takes no room of its own, so the items line up as before; without separators the items get "/" or › from the CSS. Blade: `<x-oc::breadcrumb.list>`, `.item`, `.link`, `.page`, `.separator`, `.ellipsis`.

#### Breadcrumb - compound parts

HTML:

```html
<nav class="oc-breadcrumb" aria-label="Breadcrumb">
  <ol class="oc-breadcrumb-list">
    <li class="oc-breadcrumb-item"><a class="oc-breadcrumb-link" href="/"><iconify-icon icon="mdi:home-outline" aria-hidden="true"></iconify-icon>Dashboard</a></li>
    <li class="oc-breadcrumb-separator" role="presentation" aria-hidden="true"><iconify-icon icon="mdi:chevron-double-right" aria-hidden="true"></iconify-icon></li>
    <li class="oc-breadcrumb-item"><button type="button" class="oc-breadcrumb-ellipsis" popovertarget="oc-bc-compound" aria-label="Show 2 more levels"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg></button>
      <div class="oc-dropdown-menu" id="oc-bc-compound" popover="auto" role="menu">
        <a class="oc-dropdown-item" role="menuitem" href="/sales">Sales</a>
        <a class="oc-dropdown-item" role="menuitem" href="/sales/invoices">Invoices</a>
      </div>
    </li>
    <li class="oc-breadcrumb-separator" role="presentation" aria-hidden="true"><iconify-icon icon="mdi:chevron-double-right" aria-hidden="true"></iconify-icon></li>
    <li class="oc-breadcrumb-item"><span class="oc-breadcrumb-page" aria-current="page"><iconify-icon icon="mdi:file-document-outline" aria-hidden="true"></iconify-icon>INV-2026-0142</span></li>
  </ol>
</nav>
```

React:

```tsx
import {
  Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Webicon,
} from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          {/* asChild: your router link (Inertia Link, Next Link) gets the props */}
          <BreadcrumbLink asChild>
            <a href="/"><Webicon name="mdi:home-outline" bare />Dashboard</a>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator><Webicon name="mdi:chevron-double-right" bare /></BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbEllipsis items={[{ label: "Sales", href: "/sales" }, { label: "Invoices", href: "/sales/invoices" }]} />
        </BreadcrumbItem>
        <BreadcrumbSeparator><Webicon name="mdi:chevron-double-right" bare /></BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage icon="mdi:file-document-outline">INV-2026-0142</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import {
  OcBreadcrumb, OcBreadcrumbEllipsis, OcBreadcrumbItem, OcBreadcrumbLink, OcBreadcrumbList, OcBreadcrumbPage, OcBreadcrumbSeparator, OcWebicon,
} from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBreadcrumb>
    <OcBreadcrumbList>
      <OcBreadcrumbItem>
        <!-- as: your router link (RouterLink, Inertia Link) with its own props, e.g. :as="RouterLink" to="/" -->
        <OcBreadcrumbLink href="/" icon="mdi:home-outline">Dashboard</OcBreadcrumbLink>
      </OcBreadcrumbItem>
      <OcBreadcrumbSeparator><OcWebicon name="mdi:chevron-double-right" bare /></OcBreadcrumbSeparator>
      <OcBreadcrumbItem>
        <OcBreadcrumbEllipsis :items="[{ label: 'Sales', href: '/sales' }, { label: 'Invoices', href: '/sales/invoices' }]" />
      </OcBreadcrumbItem>
      <OcBreadcrumbSeparator><OcWebicon name="mdi:chevron-double-right" bare /></OcBreadcrumbSeparator>
      <OcBreadcrumbItem>
        <OcBreadcrumbPage icon="mdi:file-document-outline">INV-2026-0142</OcBreadcrumbPage>
      </OcBreadcrumbItem>
    </OcBreadcrumbList>
  </OcBreadcrumb>
</template>
```

Blade:

```blade
<x-oc::breadcrumb>
    <x-oc::breadcrumb.list>
        <x-oc::breadcrumb.item><x-oc::breadcrumb.link href="/" icon="mdi:home-outline">Dashboard</x-oc::breadcrumb.link></x-oc::breadcrumb.item>
        <x-oc::breadcrumb.separator><x-oc::webicon name="mdi:chevron-double-right" bare /></x-oc::breadcrumb.separator>
        <x-oc::breadcrumb.item>
            <x-oc::breadcrumb.ellipsis :items="[['label' => 'Sales', 'href' => '/sales'], ['label' => 'Invoices', 'href' => '/sales/invoices']]" />
        </x-oc::breadcrumb.item>
        <x-oc::breadcrumb.separator><x-oc::webicon name="mdi:chevron-double-right" bare /></x-oc::breadcrumb.separator>
        <x-oc::breadcrumb.item><x-oc::breadcrumb.page icon="mdi:file-document-outline">INV-2026-0142</x-oc::breadcrumb.page></x-oc::breadcrumb.item>
    </x-oc::breadcrumb.list>
</x-oc::breadcrumb>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceTrail extends Component
{
    public string $number = 'INV-2026-0142';

    public function render()
    {
        return view('livewire.invoice-trail');
    }
}

{{-- resources/views/livewire/invoice-trail.blade.php --}}
<div>
    <x-oc::breadcrumb>
        <x-oc::breadcrumb.list>
            <x-oc::breadcrumb.item><x-oc::breadcrumb.link href="/" icon="mdi:home-outline" wire:navigate>Dashboard</x-oc::breadcrumb.link></x-oc::breadcrumb.item>
            <x-oc::breadcrumb.item><x-oc::breadcrumb.link href="/sales/invoices" wire:navigate>Invoices</x-oc::breadcrumb.link></x-oc::breadcrumb.item>
            <x-oc::breadcrumb.item><x-oc::breadcrumb.page icon="mdi:file-document-outline">{{ $number }}</x-oc::breadcrumb.page></x-oc::breadcrumb.item>
        </x-oc::breadcrumb.list>
    </x-oc::breadcrumb>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:chevron-double-right mdi:file-document-outline mdi:home-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-breadcrumb" aria-label="Breadcrumb">
      <ol class="oc-breadcrumb-list">
        <li class="oc-breadcrumb-item"><a class="oc-breadcrumb-link" href="/">${my_app.icons.webicon("mdi:home-outline")}Dashboard</a></li>
        <li class="oc-breadcrumb-separator" role="presentation" aria-hidden="true">${my_app.icons.webicon("mdi:chevron-double-right")}</li>
        <li class="oc-breadcrumb-item"><button type="button" class="oc-breadcrumb-ellipsis" popovertarget="oc-bc-compound" aria-label="Show 2 more levels"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg></button>
          <div class="oc-dropdown-menu" id="oc-bc-compound" popover="auto" role="menu">
            <a class="oc-dropdown-item" role="menuitem" href="/sales">Sales</a>
            <a class="oc-dropdown-item" role="menuitem" href="/sales/invoices">Invoices</a>
          </div>
        </li>
        <li class="oc-breadcrumb-separator" role="presentation" aria-hidden="true">${my_app.icons.webicon("mdi:chevron-double-right")}</li>
        <li class="oc-breadcrumb-item"><span class="oc-breadcrumb-page" aria-current="page">${my_app.icons.webicon("mdi:file-document-outline")}INV-2026-0142</span></li>
      </ol>
    </nav>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so the trail follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `nav.oc-breadcrumb` | The trail. Give it `aria-label="Breadcrumb"`. |
| `a.oc-breadcrumb-item` | A link in the trail (muted, darker on hover). A "/" separator is added before every item but the first. |
| `span.oc-breadcrumb-item[aria-current="page"]` | The current page: not a link, full text color and medium weight. |
| `.oc-breadcrumb--chevron` | A › chevron between the items instead of "/". |
| `<iconify-icon>` / `<svg>` in an item | An icon before the label (1.1em, muted on links, full color on the current page). |
| `button.oc-breadcrumb-ellipsis` | "…" for the collapsed middle of a long trail; opens a menu with the hidden levels. |
| `nav.oc-breadcrumb > ol` | Compound markup (0.17.1): the list takes no room of its own (`display: contents`), its `li.oc-breadcrumb-item` line up like the flat items. |
| `.oc-breadcrumb-item > [aria-current="page"]` | The current page inside an item (BreadcrumbPage). |
| `.oc-breadcrumb-separator` | An explicit separator between two items (your own icon); `role="presentation"`, `aria-hidden="true"`. |
| `maxItems`, `itemsBefore`, `itemsAfter`, `ellipsisLabel` | Wrappers: fold the middle of a long `items` trail into the "…" menu. Blade: `max-items`, `items-before`, `items-after`, `ellipsis-label`. |
| `li.oc-breadcrumb-item > a` | Older list markup (`<ol class="oc-breadcrumb">`) keeps working; there the last item is the current page. |
| `.oc-breadcrumb-ellipsis` icon (0.18.0) | The "…" of the ellipsis and the chevron of `separator="chevron"` are inline SVG (the `mdi:dots-horizontal` and `mdi:chevron-right` paths) in React, Vue and Blade: no icon runtime or icon set needed. |

## Framework wrappers

Pass the items; the last one becomes the current page (no link, `aria-current="page"`). An item takes an optional `icon` (React: any node; Vue and Blade: a webicon name) and `separator="chevron"` switches to chevrons.

```html
<!-- React -->
<Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Docs", href: "/docs" }, { label: "Components" }]} />
<!-- Vue -->
<OcBreadcrumb :items="[{ label: 'Home', href: '/' }, { label: 'Docs', href: '/docs' }, { label: 'Components' }]" />
<!-- Laravel Blade -->
<x-oc::breadcrumb :items="[['label' => 'Home', 'href' => '/'], ['label' => 'Docs', 'href' => '/docs'], ['label' => 'Components']]" />

<!-- With icons and chevrons -->
<Breadcrumb separator="chevron" items={[
  { label: "Dashboard", href: "/", icon: <iconify-icon icon="mdi:home-outline" /> },
  { label: "Customers", icon: <iconify-icon icon="mdi:account-multiple-outline" /> },
]} />
<OcBreadcrumb separator="chevron" :items="[{ label: 'Dashboard', href: '/', icon: 'mdi:home-outline' }, { label: 'Customers', icon: 'mdi:account-multiple-outline' }]" />
<x-oc::breadcrumb separator="chevron" :items="[['label' => 'Dashboard', 'href' => '/', 'icon' => 'mdi:home-outline'], ['label' => 'Customers', 'icon' => 'mdi:account-multiple-outline']]" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/breadcrumb.json` (also in the npm package).

### React

#### `<Breadcrumb>`

`<nav class="oc-breadcrumb">` with links and a final `aria-current="page"` item; or the compound parts as children.

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `BreadcrumbItemData[]` |  |
| `separator` | `Separator` | `"slash"` (default) or `"chevron"` (›) between the items. |
| `maxItems` | `number` | 0.17.1: a longer trail folds its middle into a "…" button with a menu of the hidden levels. Keeps `itemsBefore` levels at the start and `itemsAfter` at the end (the current page included). |
| `itemsBefore` | `number` | Levels kept before the "…" (default 1). |
| `itemsAfter` | `number` | Levels kept after the "…", the current page included (default 2). |
| `ellipsisLabel` | `string` | Accessible name of the "…" button; `{count}` is the number of hidden levels. Default "Show {count} more levels". |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcBreadcrumb>`

Breadcrumb. Pass `items` (the last one is the current page) or use the default slot: plain .oc-breadcrumb-item markup or the compound parts (0.17.1: OcBreadcrumbList, OcBreadcrumbItem, OcBreadcrumbLink, OcBreadcrumbPage, OcBreadcrumbSeparator, OcBreadcrumbEllipsis). `icon` per item is a webicon name (mdi:home-outline …), drawn as inline SVG (OcWebicon); separator="chevron" puts › between. maxItems (0.17.1): a longer trail folds its middle into a "…" button with a menu of the hidden levels; itemsBefore (1) and itemsAfter (2, the current page included) say how many levels stay. ellipsisLabel: name of the button ({count}).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | `() => []` |  |
| `label` | `string` | `'Breadcrumb'` |  |
| `separator` | `'slash' \| 'chevron'` | `'slash'` |  |
| `maxItems` | `number` | — |  |
| `itemsBefore` | `number` | `1` |  |
| `itemsAfter` | `number` | `2` |  |
| `ellipsisLabel` | `string` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcBreadcrumbEllipsis>`

Compound breadcrumb (0.17.1): the folded middle of a long trail. items: the hidden levels, in a menu under the "…" button (a native popover, no script); or your own menu content in the default slot (.oc-dropdown-item links). Without items or slot it is only a "…" mark. label: accessible name, {count} = number of hidden levels. Put it in an OcBreadcrumbItem. 0.18.0: the "…" is inline SVG (no icon runtime needed).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `BreadcrumbEllipsisItem[]` | — |  |
| `label` | `string` | — |  |
| `id` | `string` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcBreadcrumbItem>`

Compound breadcrumb (0.17.1): one level, .oc-breadcrumb-item (<li> inside OcBreadcrumbList, else <span>). Holds a link, the page or the ellipsis.

| Slot |
| --- |
| `default` |

#### `<OcBreadcrumbLink>`

Compound breadcrumb (0.17.1): a level you can go back to. An <a> by default; `as` renders your router link (RouterLink, Inertia Link …) with the same attributes (to, …). href: the link. icon: a webicon name before the label.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `'a'` |  |
| `href` | `string` | — |  |
| `icon` | `string` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcBreadcrumbList>`

Compound breadcrumb (0.17.1): the <ol> inside OcBreadcrumb; its OcBreadcrumbItem / OcBreadcrumbSeparator become <li>.

| Slot |
| --- |
| `default` |

#### `<OcBreadcrumbPage>`

Compound breadcrumb (0.17.1): the current page (aria-current="page"), not a link. icon: a webicon name before the label.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `string` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcBreadcrumbSeparator>`

Compound breadcrumb (0.17.1): an explicit separator (.oc-breadcrumb-separator), e.g. your own icon in the slot. Without it the items get "/" or › by CSS.

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::breadcrumb>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `label` | `'Breadcrumb'` |
| `separator` | `'slash'` |
| `maxItems` | `null` |
| `itemsBefore` | `1` |
| `itemsAfter` | `2` |
| `ellipsisLabel` | `null` |

#### `<x-oc::breadcrumb.ellipsis>`

| Prop | Default |
| --- | --- |
| `items` | `null` |
| `label` | `null` |
| `id` | `null` |

#### `<x-oc::breadcrumb.item>`

| Prop | Default |
| --- | --- |
| `as` | `'li'` |

#### `<x-oc::breadcrumb.link>`

| Prop | Default |
| --- | --- |
| `href` | `null` |
| `icon` | `null` |

#### `<x-oc::breadcrumb.list>`

#### `<x-oc::breadcrumb.page>`

| Prop | Default |
| --- | --- |
| `icon` | `null` |

#### `<x-oc::breadcrumb.separator>`

| Prop | Default |
| --- | --- |
| `as` | `'li'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`nav`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/nav) | ✓ 5 | ✓ 12 | ✓ 4 | ✓ 5 | ✓ 11.1 | ✓ 18 | ✓ 4 | ✓ 4.2 | ✓ 1.0 | ✓ 11.1 |
| [`::next-sibling`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`flex-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 28 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current) and [WAI-ARIA: Breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/breadcrumb.html` | Copy-paste markup |
| `packages/react/src/components/Breadcrumb.tsx` / `packages/vue/src/components/OcBreadcrumb.vue` | Wrappers |
| `resources/views/components/breadcrumb.blade.php` | Laravel: `<x-oc::breadcrumb>` |

### Related pages

[Pagination](./pagination.md) · [Page header](./page-header.md) · [Nav menu](./navmenu.md)
