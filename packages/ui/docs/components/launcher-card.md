# Launcher card

Source: https://omniaui.eu/ui/components/launcher-card (version 0.19.11)

Use an `<a>` for navigation or a `<button>` for in-page switching. The active section uses `aria-current="true"`, a module you cannot open `aria-disabled="true"`. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/launcher-card.html`.

#### Launcher card

HTML:

```html
<a class="oc-launcher" href="/contacts">
  <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1"/></svg></span>
  <h3 class="oc-launcher-title">Contacts <span class="oc-badge oc-badge--success">Active</span></h3>
  <p class="oc-launcher-description">Customers, suppliers and the people who work there.</p>
</a>

<a class="oc-launcher" href="/invoices" aria-current="true">
  <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"/></svg></span>
  <h3 class="oc-launcher-title">Invoices</h3>
  <p class="oc-launcher-description">Quotes, invoices and credit notes.</p>
</a>

<a class="oc-launcher" aria-disabled="true">
  <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></span>
  <h3 class="oc-launcher-title">Reports</h3>
  <p class="oc-launcher-description">Sales and hours per month.</p>
  <p class="oc-launcher-footer">Ask your administrator for access.</p>
</a>
```

React:

```tsx
import { Badge, LauncherCard, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <LauncherCard
        href="/contacts"
        icon={<Webicon name="mdi:account-outline" />}
        title="Contacts"
        badge={<Badge variant="success">Active</Badge>}
        description="Customers, suppliers and the people who work there."
      />
      <LauncherCard href="/invoices" active icon={<Webicon name="mdi:file-document-outline" />} title="Invoices" description="Quotes, invoices and credit notes." />
      <LauncherCard
        disabled
        icon={<Webicon name="mdi:folder-outline" />}
        title="Reports"
        description="Sales and hours per month."
        footer="Ask your administrator for access."
      />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcLauncherCard, OcWebicon } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcLauncherCard href="/contacts" description="Customers, suppliers and the people who work there.">
    <template #icon><OcWebicon name="mdi:account-outline" /></template>
    <template #title>Contacts <OcBadge variant="success">Active</OcBadge></template>
  </OcLauncherCard>
  <OcLauncherCard href="/invoices" current title="Invoices" description="Quotes, invoices and credit notes.">
    <template #icon><OcWebicon name="mdi:file-document-outline" /></template>
  </OcLauncherCard>
  <OcLauncherCard disabled title="Reports" description="Sales and hours per month." footer="Ask your administrator for access.">
    <template #icon><OcWebicon name="mdi:folder-outline" /></template>
  </OcLauncherCard>
</template>
```

Blade:

```blade
<x-oc::launcher-card href="/contacts" title="Contacts" description="Customers, suppliers and the people who work there.">
    <x-slot:icon><x-oc::webicon name="mdi:account-outline" /></x-slot:icon>
    <x-slot:badge><x-oc::badge variant="success">Active</x-oc::badge></x-slot:badge>
</x-oc::launcher-card>

<x-oc::launcher-card href="/invoices" title="Invoices" description="Quotes, invoices and credit notes." active>
    <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" /></x-slot:icon>
</x-oc::launcher-card>

<x-oc::launcher-card title="Reports" description="Sales and hours per month." disabled>
    <x-slot:icon><x-oc::webicon name="mdi:folder-outline" /></x-slot:icon>
    <x-slot:footer>Ask your administrator for access.</x-slot:footer>
</x-oc::launcher-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AppLaunchers extends Component
{
    public function render()
    {
        return view('livewire.app-launchers');
    }
}

{{-- resources/views/livewire/app-launchers.blade.php --}}
<div>
    <x-oc::launcher-card href="/contacts" title="Contacts" description="Customers, suppliers and the people who work there.">
        <x-slot:icon><x-oc::webicon name="mdi:account-outline" /></x-slot:icon>
        <x-slot:badge><x-oc::badge variant="success">Active</x-oc::badge></x-slot:badge>
    </x-oc::launcher-card>

    <x-oc::launcher-card href="/invoices" title="Invoices" description="Quotes, invoices and credit notes." active>
        <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" /></x-slot:icon>
    </x-oc::launcher-card>

    <x-oc::launcher-card title="Reports" description="Sales and hours per month." disabled>
        <x-slot:icon><x-oc::webicon name="mdi:folder-outline" /></x-slot:icon>
        <x-slot:footer>Ask your administrator for access.</x-slot:footer>
    </x-oc::launcher-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-launcher" href="/contacts">
      <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1"/></svg></span>
      <h3 class="oc-launcher-title">Contacts <span class="oc-badge oc-badge--success">Active</span></h3>
      <p class="oc-launcher-description">Customers, suppliers and the people who work there.</p>
    </a>

    <a class="oc-launcher" href="/invoices" aria-current="true">
      <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"/></svg></span>
      <h3 class="oc-launcher-title">Invoices</h3>
      <p class="oc-launcher-description">Quotes, invoices and credit notes.</p>
    </a>

    <a class="oc-launcher" aria-disabled="true">
      <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></span>
      <h3 class="oc-launcher-title">Reports</h3>
      <p class="oc-launcher-description">Sales and hours per month.</p>
      <p class="oc-launcher-footer">Ask your administrator for access.</p>
    </a>
    """
}
```

### A footer only while disabled

The same card can be open for one user and closed for another. `disabledFooter` is the footer that shows only while the card is disabled (why it is off), in place of the normal `footer`, so one card in your code covers both states. Left: open, right: disabled. Blade: `disabled-footer` or the slot `disabledFooter`; Vue also the slot `disabled-footer`.

#### Launcher card - disabled footer

HTML:

```html
<!-- open -->
<div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
  <a class="oc-launcher" href="#disabled-footer">
    <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></span>
    <h3 class="oc-launcher-title">Reports</h3>
    <p class="oc-launcher-description">Sales and hours per month.</p>
    <span class="oc-launcher-footer">Updated every night</span>
  </a>

  <!-- disabled: the footer says why -->
  <span class="oc-launcher" aria-disabled="true">
    <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></span>
    <h3 class="oc-launcher-title">Reports</h3>
    <p class="oc-launcher-description">Sales and hours per month.</p>
    <span class="oc-launcher-footer">Ask your administrator for access.</span>
  </span>
</div>
```

React:

```tsx
import { LauncherCard, Webicon } from "@birdycom/omniaui-react";

export function Example({ canSeeReports }: { canSeeReports: boolean }) {
  return (
    <LauncherCard
      href="/reports"
      icon={<Webicon name="mdi:folder-outline" />}
      title="Reports"
      description="Sales and hours per month."
      footer="Updated every night"
      disabled={!canSeeReports}
      disabledFooter="Ask your administrator for access."
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLauncherCard, OcWebicon } from "@birdycom/omniaui-vue";

defineProps<{ canSeeReports: boolean }>();
</script>

<template>
  <OcLauncherCard
    href="/reports"
    title="Reports"
    description="Sales and hours per month."
    footer="Updated every night"
    :disabled="!canSeeReports"
    disabled-footer="Ask your administrator for access."
  >
    <template #icon><OcWebicon name="mdi:folder-outline" /></template>
  </OcLauncherCard>
</template>
```

Blade:

```blade
<x-oc::launcher-card href="/reports" title="Reports" description="Sales and hours per month." :disabled="! auth()->user()?->can('view-reports')"
    disabled-footer="Ask your administrator for access.">
    <x-slot:icon><x-oc::webicon name="mdi:folder-outline" /></x-slot:icon>
    <x-slot:footer>Updated every night</x-slot:footer>
</x-oc::launcher-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ReportsLauncher extends Component
{
    public bool $canSeeReports = false;

    public function render()
    {
        return view('livewire.reports-launcher');
    }
}

{{-- resources/views/livewire/reports-launcher.blade.php --}}
<div>
    <x-oc::launcher-card href="/reports" title="Reports" description="Sales and hours per month." :disabled="! $canSeeReports"
        disabled-footer="Ask your administrator for access.">
        <x-slot:icon><x-oc::webicon name="mdi:folder-outline" /></x-slot:icon>
        <x-slot:footer>Updated every night</x-slot:footer>
    </x-oc::launcher-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- open -->
    <div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
      <a class="oc-launcher" href="#disabled-footer">
        <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></span>
        <h3 class="oc-launcher-title">Reports</h3>
        <p class="oc-launcher-description">Sales and hours per month.</p>
        <span class="oc-launcher-footer">Updated every night</span>
      </a>

      <!-- disabled: the footer says why -->
      <span class="oc-launcher" aria-disabled="true">
        <span class="oc-launcher-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></span>
        <h3 class="oc-launcher-title">Reports</h3>
        <p class="oc-launcher-description">Sales and hours per month.</p>
        <span class="oc-launcher-footer">Ask your administrator for access.</span>
      </span>
    </div>
    """
}
```

### Module colour

On a hub every card can carry the colour of its module: `module` (`data-module`) tints the icon tile, and the hover and current border (`aria-current`, middle card) take the [module colour](./module-color.md). Cards inside a `data-module` wrapper follow without the prop.

#### Launcher card - module colour

HTML:

```html
<div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
  <a class="oc-launcher" href="#module" data-module="blue">
    <span class="oc-launcher-icon" aria-hidden="true">
      <svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"></path></svg>
    </span>
    <h3 class="oc-launcher-title">Sales</h3>
    <p class="oc-launcher-description">Quotes, orders and invoices.</p>
  </a>
  <a class="oc-launcher" href="#module" data-module="green" aria-current="true">
    <span class="oc-launcher-icon" aria-hidden="true">
      <svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"></path></svg>
    </span>
    <h3 class="oc-launcher-title">Stock</h3>
    <p class="oc-launcher-description">Products, locations and counts.</p>
  </a>
  <a class="oc-launcher" href="#module" data-module="purple">
    <span class="oc-launcher-icon" aria-hidden="true">
      <svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1"></path></svg>
    </span>
    <h3 class="oc-launcher-title">Contacts</h3>
    <p class="oc-launcher-description">Customers and suppliers.</p>
  </a>
</div>
```

React:

```tsx
import { LauncherCard, Webicon } from "@birdycom/omniaui-react";

const modules = [
  { href: "/sales", module: "blue", icon: "mdi:file-document-outline", title: "Sales", description: "Quotes, orders and invoices." },
  { href: "/stock", module: "green", icon: "mdi:folder-outline", title: "Stock", description: "Products, locations and counts." },
  { href: "/contacts", module: "purple", icon: "mdi:account-outline", title: "Contacts", description: "Customers and suppliers." },
];

export function Example({ current }: { current: string }) {
  return (
    <div className="grid gap-4">
      {modules.map((m) => (
        <LauncherCard key={m.href} href={m.href} module={m.module} active={m.href === current}
          icon={<Webicon name={m.icon} />} title={m.title} description={m.description} />
      ))}
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLauncherCard, OcWebicon } from "@birdycom/omniaui-vue";

defineProps<{ current: string }>();
const modules = [
  { href: "/sales", module: "blue", icon: "mdi:file-document-outline", title: "Sales", description: "Quotes, orders and invoices." },
  { href: "/stock", module: "green", icon: "mdi:folder-outline", title: "Stock", description: "Products, locations and counts." },
  { href: "/contacts", module: "purple", icon: "mdi:account-outline", title: "Contacts", description: "Customers and suppliers." },
];
</script>

<template>
  <div class="grid gap-4">
    <OcLauncherCard v-for="m in modules" :key="m.href" :href="m.href" :module="m.module" :current="m.href === current"
      :title="m.title" :description="m.description">
      <template #icon><OcWebicon :name="m.icon" /></template>
    </OcLauncherCard>
  </div>
</template>
```

Blade:

```blade
<x-oc::launcher-card href="/sales" module="blue" title="Sales" description="Quotes, orders and invoices.">
    <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" /></x-slot:icon>
</x-oc::launcher-card>
<x-oc::launcher-card href="/stock" module="green" :active="request()->is('stock*')" title="Stock" description="Products, locations and counts.">
    <x-slot:icon><x-oc::webicon name="mdi:folder-outline" /></x-slot:icon>
</x-oc::launcher-card>
<x-oc::launcher-card href="/contacts" module="purple" title="Contacts" description="Customers and suppliers.">
    <x-slot:icon><x-oc::webicon name="mdi:account-outline" /></x-slot:icon>
</x-oc::launcher-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ModuleHub extends Component
{
    public array $modules = [
        ['href' => '/sales', 'module' => 'blue', 'icon' => 'mdi:file-document-outline', 'title' => 'Sales', 'description' => 'Quotes, orders and invoices.', 'active' => false],
        ['href' => '/stock', 'module' => 'green', 'icon' => 'mdi:folder-outline', 'title' => 'Stock', 'description' => 'Products, locations and counts.', 'active' => true],
        ['href' => '/contacts', 'module' => 'purple', 'icon' => 'mdi:account-outline', 'title' => 'Contacts', 'description' => 'Customers and suppliers.', 'active' => false],
    ];

    public function render()
    {
        return view('livewire.module-hub');
    }
}

{{-- resources/views/livewire/module-hub.blade.php --}}
<div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
    @foreach ($modules as $m)
        <x-oc::launcher-card :href="$m['href']" :module="$m['module']" :title="$m['title']" :description="$m['description']" :active="$m['active']">
            <x-slot:icon><x-oc::webicon :name="$m['icon']" /></x-slot:icon>
        </x-oc::launcher-card>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-cols-fit-56 align-items-stretch">
      <a class="oc-launcher" href="#module" data-module="blue">
        <span class="oc-launcher-icon" aria-hidden="true">
          <svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"></path></svg>
        </span>
        <h3 class="oc-launcher-title">Sales</h3>
        <p class="oc-launcher-description">Quotes, orders and invoices.</p>
      </a>
      <a class="oc-launcher" href="#module" data-module="green" aria-current="true">
        <span class="oc-launcher-icon" aria-hidden="true">
          <svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"></path></svg>
        </span>
        <h3 class="oc-launcher-title">Stock</h3>
        <p class="oc-launcher-description">Products, locations and counts.</p>
      </a>
      <a class="oc-launcher" href="#module" data-module="purple">
        <span class="oc-launcher-icon" aria-hidden="true">
          <svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1"></path></svg>
        </span>
        <h3 class="oc-launcher-title">Contacts</h3>
        <p class="oc-launcher-description">Customers and suppliers.</p>
      </a>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: icon, title (+ trailing badge), description, footer.

| Class / attribute | Description |
| --- | --- |
| `.oc-launcher` | Card (link or button). State: `aria-current="true"` / `.is-active`, `aria-disabled="true"`. |
| `.oc-launcher-icon` | Tinted icon tile |
| `.oc-launcher-title` | Title (may contain a badge) |
| `.oc-launcher-description` | Muted description |
| `.oc-launcher-footer` | Optional footer text (e.g. why it is disabled) |
| `disabledFooter` (Blade `disabled-footer`) | Footer shown only while the card is disabled, in place of `footer`: why it is off. Vue and Blade also as a slot. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { LauncherCard } from "@birdycom/omniaui-react";
<LauncherCard />
<!-- Vue -->
import { OcLauncherCard } from "@birdycom/omniaui-vue";
<OcLauncherCard />
<!-- Laravel Blade -->
<x-oc::launcher-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/launcher-card.json` (also in the npm package).

### React

#### `<LauncherCard>`

`.oc-launcher`: an `<a>` (with `href`), a `<button>` (with `onClick`), or a `<span>` when disabled.

| Prop | Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | Tinted icon tile content (inline SVG). |
| `title` _required_ | `ReactNode` |  |
| `badge` | `ReactNode` | Trailing badge inside the title. |
| `description` | `ReactNode` |  |
| `footer` | `ReactNode` | Footer text, e.g. why the card is disabled. |
| `active` | `boolean` | Current card (`aria-current="true"`). |
| `disabled` | `boolean` | Not clickable (`aria-disabled`); renders a <span>. |
| `disabledFooter` | `ReactNode` | Footer shown only while the card is disabled (why it is off, e.g. "Ask your admin"); replaces `footer` then. |
| `module` | `string` | 0.17.0: module colour (`data-module`): blue, green, purple, gold, cyan, pink, red, orange, teal, slate, or your own name. |

Also accepts the attributes of `Omit<AnchorHTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcLauncherCard>`

Large clickable card with icon, title and description. Renders <a> with `href`, <span> when disabled, otherwise <button>. State: `current` (aria-current), `disabled` (aria-disabled). Slots: icon, title (+ trailing badge), description, footer. disabledFooter (or slot `disabled-footer`): the footer while the card is disabled (why it is off), in place of `footer`. module (0.17.0): data-module (blue, green, purple, gold, cyan, pink, red, orange, teal, slate, or your own name).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — |  |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `footer` | `string` | — |  |
| `current` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `disabledFooter` | `string` | — |  |
| `module` | `string` | — |  |

| Slot |
| --- |
| `icon` |
| `title` |
| `description` |
| `disabled-footer` |
| `footer` |

### Blade

#### `<x-oc::launcher-card>`

| Prop | Default |
| --- | --- |
| `href` | `null` |
| `title` | `null` |
| `description` | `null` |
| `active` | `false` |
| `disabled` | `false` |
| `disabledFooter` | `null` |
| `module` | `null` |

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
| `packages/ui/snippets/launcher-card.html` | Copy-paste markup |
| `packages/react/src/components/LauncherCard.tsx` / `packages/vue/src/components/OcLauncherCard.vue` | Wrappers |
| `resources/views/components/launcher-card.blade.php` | Laravel: `<x-oc::launcher-card>` |
