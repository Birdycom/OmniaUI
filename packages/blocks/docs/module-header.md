# Module header

Source: https://omniaui.eu/ui/blocks/module-header (version 0.19.11)

The title band of a module page (CRM, Finance, Inventory...). The tint follows the theme primary token. [All blocks](./blocks.md).

## Examples

The header of one app module: icon, title, a line of text and status badges, then a back link and the main action. Snippet: `packages/blocks/blocks/module-header.html`.

### Module header

#### Module header

HTML:

```html
<header class="oc-block-modulehead">
  <div class="oc-block-modulehead-band">
    <span class="oc-block-modulehead-icon" aria-hidden="true"><svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg></span>
    <div class="oc-block-modulehead-body">
      <h2 class="oc-block-modulehead-title">Contacts</h2>
      <p class="oc-block-modulehead-intro">Manage customers, suppliers and the people who work there.</p>
      <div class="oc-block-modulehead-meta"><span class="oc-badge oc-badge--info">Pro</span><span class="oc-badge oc-badge--success">Synced</span></div>
    </div>
  </div>
  <div class="oc-block-modulehead-actions">
    <a class="oc-back-link" href="#">Back to CRM</a>
    <button class="oc-btn" type="button">New contact</button>
  </div>
</header>
```

React:

```tsx
<BlockModuleHeader headingLevel={2}
  icon={<Webicon name="mdi:account-outline" bare />}
  title="Contacts"
  intro="Manage customers, suppliers and the people who work there."
  meta={<><Badge variant="info">Pro</Badge><Badge variant="success">Synced</Badge></>}
  actions={<>
    <BackLink href="/crm">Back to CRM</BackLink>
    <Button onClick={newContact}>New contact</Button>
  </>}
/>
```

Vue:

```vue
<OcBlockModuleHeader :heading-level="2" title="Contacts" intro="Manage customers, suppliers and the people who work there.">
  <template #icon><OcWebicon name="mdi:account-outline" bare /></template>
  <template #meta><OcBadge variant="info">Pro</OcBadge><OcBadge variant="success">Synced</OcBadge></template>
  <template #actions>
    <OcBackLink href="/crm">Back to CRM</OcBackLink>
    <OcButton @click="newContact">New contact</OcButton>
  </template>
</OcBlockModuleHeader>
```

Blade:

```blade
<x-oc::block.module-header heading-level="2" title="Contacts" intro="Manage customers, suppliers and the people who work there.">
    <x-slot:icon><x-oc::webicon name="mdi:account-outline" bare /></x-slot:icon>
    <x-slot:meta><x-oc::badge variant="info">Pro</x-oc::badge><x-oc::badge variant="success">Synced</x-oc::badge></x-slot:meta>
    <x-slot:actions>
        <x-oc::back-link href="/crm">Back to CRM</x-oc::back-link>
        <x-oc::button href="/contacts/create">New contact</x-oc::button>
    </x-slot:actions>
</x-oc::block.module-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactsHeader extends Component
{
    public bool $synced = true;

    public function newContact(): void
    {
        $this->redirect('/contacts/create', navigate: true);
    }

    public function render()
    {
        return view('livewire.contacts-header');
    }
}

{{-- resources/views/livewire/contacts-header.blade.php --}}
<div>
    <x-oc::block.module-header heading-level="2" title="Contacts" intro="Manage customers, suppliers and the people who work there.">
        <x-slot:icon><x-oc::webicon name="mdi:account-outline" bare /></x-slot:icon>
        <x-slot:meta>
            <x-oc::badge variant="info">Pro</x-oc::badge>
            <x-oc::badge :variant="$synced ? 'success' : 'warning'">{{ $synced ? 'Synced' : 'Not synced' }}</x-oc::badge>
        </x-slot:meta>
        <x-slot:actions>
            <x-oc::back-link href="/crm" wire:navigate>Back to CRM</x-oc::back-link>
            <x-oc::button wire:click="newContact">New contact</x-oc::button>
        </x-slot:actions>
    </x-oc::block.module-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-block-modulehead">
      <div class="oc-block-modulehead-band">
        <span class="oc-block-modulehead-icon" aria-hidden="true"><svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg></span>
        <div class="oc-block-modulehead-body">
          <h2 class="oc-block-modulehead-title">Contacts</h2>
          <p class="oc-block-modulehead-intro">Manage customers, suppliers and the people who work there.</p>
          <div class="oc-block-modulehead-meta"><span class="oc-badge oc-badge--info">Pro</span><span class="oc-badge oc-badge--success">Synced</span></div>
        </div>
      </div>
      <div class="oc-block-modulehead-actions">
        <a class="oc-back-link" href="#">Back to CRM</a>
        <button class="oc-btn" type="button">New contact</button>
      </div>
    </header>
    """
}
```

### Module colour, eyebrow and fixed height

`module` (`data-module`) turns the band into a flat tint of the [module colour](https://omniaui.eu/ui/components/module-color) and colours the icon tile and the eyebrow. `eyebrow` is a small line above the title (the module or section). `fixedHeight` (`.oc-block-modulehead--fixed`, Blade `fixed-height`) keeps one band height (`--oc-modulehead-height`, 7.5rem) with or without an intro, so the page below does not jump when you switch pages; the intro is cut to two lines. Both bands here are the same height.

#### Module header - module colour, eyebrow, fixed height

HTML:

```html
<div class="gap-1 grid">
  <header class="oc-block-modulehead oc-block-modulehead--fixed" data-module="green">
    <div class="oc-block-modulehead-band">
      <span class="oc-block-modulehead-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></span>
      <div class="oc-block-modulehead-body">
        <p class="oc-block-modulehead-eyebrow">Stock</p>
        <h2 class="oc-block-modulehead-title">Products</h2>
        <p class="oc-block-modulehead-intro">Everything Company 1 sells, with prices and counts per location.</p>
      </div>
    </div>
  </header>
  <header class="oc-block-modulehead oc-block-modulehead--fixed" data-module="blue">
    <div class="oc-block-modulehead-band">
      <span class="oc-block-modulehead-icon" aria-hidden="true"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"/></svg></span>
      <div class="oc-block-modulehead-body">
        <p class="oc-block-modulehead-eyebrow">Sales</p>
        <h2 class="oc-block-modulehead-title">Invoices</h2>
      </div>
    </div>
  </header>
</div>
```

React:

```tsx
import { BlockModuleHeader, Webicon } from "@birdycom/omniaui-react";

export default function ModuleHeaderDemo() {
  return (
    <div className="gap-1 grid">
      <BlockModuleHeader
        module="green"
        eyebrow="Stock"
        fixedHeight
        icon={<Webicon name="mdi:folder-outline" bare />}
        title="Products"
        intro="Everything Company 1 sells, with prices and counts per location."
      />
      <BlockModuleHeader
        module="blue"
        eyebrow="Sales"
        fixedHeight
        icon={<Webicon name="mdi:file-document-outline" bare />}
        title="Invoices"
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockModuleHeader, OcWebicon } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-1 grid">
    <OcBlockModuleHeader
      module="green"
      eyebrow="Stock"
      fixed-height
      title="Products"
      intro="Everything Company 1 sells, with prices and counts per location."
    >
      <template #icon>
        <OcWebicon name="mdi:folder-outline" bare />
      </template>
    </OcBlockModuleHeader>

    <OcBlockModuleHeader
      module="blue"
      eyebrow="Sales"
      fixed-height
      title="Invoices"
    >
      <template #icon>
        <OcWebicon name="mdi:file-document-outline" bare />
      </template>
    </OcBlockModuleHeader>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid">
    <x-oc::block.module-header module="green" eyebrow="Stock" fixed-height title="Products"
        intro="Everything Company 1 sells, with prices and counts per location.">
        <x-slot:icon><x-oc::webicon name="mdi:folder-outline" bare /></x-slot:icon>
    </x-oc::block.module-header>

    <x-oc::block.module-header module="blue" eyebrow="Sales" fixed-height title="Invoices">
        <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" bare /></x-slot:icon>
    </x-oc::block.module-header>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductsHeader extends Component
{
    public string $title = 'Products';

    public function render()
    {
        return view('livewire.products-header');
    }
}

{{-- resources/views/livewire/products-header.blade.php --}}
<div class="gap-1 grid">
    <x-oc::block.module-header module="green" eyebrow="Stock" fixed-height :title="$title"
        intro="Everything Company 1 sells, with prices and counts per location.">
        <x-slot:icon><x-oc::webicon name="mdi:folder-outline" bare /></x-slot:icon>
    </x-oc::block.module-header>

    <x-oc::block.module-header module="blue" eyebrow="Sales" fixed-height title="Invoices">
        <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" bare /></x-slot:icon>
    </x-oc::block.module-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid">
      <header class="oc-block-modulehead oc-block-modulehead--fixed" data-module="green">
        <div class="oc-block-modulehead-band">
          <span class="oc-block-modulehead-icon" aria-hidden="true"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></span>
          <div class="oc-block-modulehead-body">
            <p class="oc-block-modulehead-eyebrow">Stock</p>
            <h2 class="oc-block-modulehead-title">Products</h2>
            <p class="oc-block-modulehead-intro">Everything Company 1 sells, with prices and counts per location.</p>
          </div>
        </div>
      </header>
      <header class="oc-block-modulehead oc-block-modulehead--fixed" data-module="blue">
        <div class="oc-block-modulehead-band">
          <span class="oc-block-modulehead-icon" aria-hidden="true"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"/></svg></span>
          <div class="oc-block-modulehead-body">
            <p class="oc-block-modulehead-eyebrow">Sales</p>
            <h2 class="oc-block-modulehead-title">Invoices</h2>
          </div>
        </div>
      </header>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add module-header
# React, Vue and Blade
npx omniaui add module-header -f react
npx omniaui add module-header -f vue
npx omniaui add module-header -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: icon, title, intro, meta, actions.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-modulehead` | Wrapper |
| `.oc-block-modulehead-band` | Tinted band with icon and text |
| `.oc-block-modulehead-icon` | Icon tile |
| `.oc-block-modulehead-title / -intro` | Title and intro |
| `.oc-block-modulehead-meta` | Row for badges under the title (optional) |
| `.oc-block-modulehead-actions` | Row for buttons below the band (optional) |
| `.oc-block-modulehead-eyebrow` | Small line above the title (optional; `eyebrow`) |
| `.oc-block-modulehead--fixed` | One band height, `--oc-modulehead-height` (default 7.5rem); `fixedHeight`, Blade `fixed-height` |
| `data-module="<name>"` | Module colour for the band, icon tile and eyebrow; `module` prop (see [Module colour](https://omniaui.eu/ui/components/module-color)) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockModuleHeader } from "@birdycom/omniaui-react";
<BlockModuleHeader />
<!-- Vue -->
import { OcBlockModuleHeader } from "@birdycom/omniaui-vue";
<OcBlockModuleHeader />
<!-- Laravel Blade -->
<x-oc::block.module-header />
```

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
| `packages/blocks/src/blocks.css` | Styles |
| `packages/blocks/blocks/module-header.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockModuleHeader.tsx` / `packages/vue/src/blocks/OcBlockModuleHeader.vue` | Wrappers |
| `resources/views/components/block/module-header.blade.php` | Laravel: `<x-oc::block.module-header>` |
