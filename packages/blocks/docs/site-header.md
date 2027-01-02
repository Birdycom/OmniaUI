# Site header [Free + Pro](https://omniaui.eu/ui/pro)

Source: https://omniaui.eu/ui/blocks/site-header (version 0.19.11)

Sticky header that turns into frosted glass once you scroll (scroll-driven animation) with a gradient call-to-action, in several styles: centred with actions, a mega menu with photos, dark, floating and glass. On small screens the menu opens as a native popover - no JavaScript. Install with `npx omniaui add site-header --kind block`. [All blocks](./blocks.md).

## Examples

The base header: brand, menu and a call to action on one line. On a narrow screen the menu folds into a button that opens it.

#### Site header

HTML:

```html
<header class="oc-site-header oc-site-header--container">
  <div class="oc-container oc-site-header__inner">
    <a class="oc-site-header__brand" href="/"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span class="oc-text-gradient">1</span></a>
    <button class="oc-site-header__toggle" popovertarget="site-nav" aria-label="Menu">&#9776;</button>
    <nav class="oc-site-header__nav" id="site-nav" popover aria-label="Main">
      <a href="#software" aria-current="page">Software</a>
      <a href="#work">Work</a>
      <a href="#services">Services</a>
      <a href="#about">About</a>
      <a class="oc-btn oc-btn--gradient oc-btn--sm" href="#contact">Start a project</a>
    </nav>
  </div>
</header>
```

React:

```tsx
import { BlockSiteHeader, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockSiteHeader
      container
      brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span className="oc-text-gradient">1</span></>}
      links={[
        { label: "Software", href: "#software", current: true },
        { label: "Work", href: "#work" },
        { label: "Services", href: "#services" },
        { label: "About", href: "#about" },
      ]}
      cta={<ButtonLink variant="gradient" size="sm" href="#contact">Start a project</ButtonLink>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteHeader, OcButton } from "@birdycom/omniaui-vue";

const links = [
  { label: "Software", href: "#software", current: true },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
];
</script>

<template>
  <OcBlockSiteHeader container :items="links">
    <template #brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span class="oc-text-gradient">1</span></template>
    <template #cta><OcButton variant="gradient" size="sm" href="#contact">Start a project</OcButton></template>
  </OcBlockSiteHeader>
</template>
```

Blade:

```blade
<x-oc::block.site-header class="oc-site-header--container">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span class="oc-text-gradient">1</span></x-slot:brand>
    <x-slot:nav>
        <a href="#software" aria-current="page">Software</a>
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <x-oc::button variant="gradient" size="sm" href="#contact">Start a project</x-oc::button>
    </x-slot:nav>
</x-oc::block.site-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeader extends Component
{
    public function render()
    {
        return view('livewire.site-header');
    }
}

{{-- resources/views/livewire/site-header.blade.php --}}
<x-oc::block.site-header class="oc-site-header--container">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span class="oc-text-gradient">1</span></x-slot:brand>
    <x-slot:nav>
        <a href="#software" aria-current="page">Software</a>
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <x-oc::button variant="gradient" size="sm" href="#contact">Start a project</x-oc::button>
    </x-slot:nav>
</x-oc::block.site-header>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-site-header oc-site-header--container">
      <div class="oc-container oc-site-header__inner">
        <a class="oc-site-header__brand" href="/"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span class="oc-text-gradient">1</span></a>
        <button class="oc-site-header__toggle" popovertarget="site-nav" aria-label="Menu">&#9776;</button>
        <nav class="oc-site-header__nav" id="site-nav" popover aria-label="Main">
          <a href="#software" aria-current="page">Software</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a class="oc-btn oc-btn--gradient oc-btn--sm" href="#contact">Start a project</a>
        </nav>
      </div>
    </header>
    """
}
```

### Folds at its own width

By default the menu folds into the menu button when the _window_ is narrower than 860px. With `.oc-site-header--container` it folds when the _header itself_ is narrower than 860px (53.75rem): for a header in a narrow column, a card, a preview or a side panel. The open menu opens right under that header and is as wide as the header. Below: the same header in a wide box of 56rem (full menu; scroll sideways when this page is narrower) and in a box of 24rem (menu button); open the menu in the narrow one. React `<BlockSiteHeader container>`, Vue `<OcBlockSiteHeader container>`, Blade `<x-oc::block.site-header class="oc-site-header--container">` (the class merges onto the header).

#### Site header - container

HTML:

```html
<!-- The header folds at its own width: here in a column of 24rem, also on a wide screen. -->
<div class="gap-1.5 grid inline-size-full">
  <div class="round-theme border-solid border border-border cq-inline overflow-x-auto">
    <div class="min-inline-size-4xl">
      <header class="oc-site-header oc-site-header--container">
        <div class="oc-container oc-site-header__inner">
          <a class="oc-site-header__brand" href="#">
            <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
            Company 1
          </a>
          <button class="oc-site-header__toggle" popovertarget="site-nav-wide" aria-label="Menu">
            <iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon>
          </button>
          <nav class="oc-site-header__nav" id="site-nav-wide" popover="" aria-label="Main (wide box)">
            <a href="#product" aria-current="page">Product</a>
            <a href="#pricing">Pricing</a>
            <a href="#customers">Customers</a>
            <a href="#about">About</a>
            <a class="oc-btn oc-btn--gradient oc-btn--sm oc-site-header__cta" href="#contact">Contact</a>
          </nav>
        </div>
      </header>
    </div>
  </div>
  <div class="round-theme border-solid border border-border inline-size-sm max-inline-full">
    <header class="oc-site-header oc-site-header--container">
      <div class="oc-container oc-site-header__inner">
        <a class="oc-site-header__brand" href="#">
          <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
          Company 1
        </a>
        <button class="oc-site-header__toggle" popovertarget="site-nav-narrow" aria-label="Menu">
          <iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon>
        </button>
        <nav class="oc-site-header__nav" id="site-nav-narrow" popover="" aria-label="Main (narrow box)">
          <a href="#product" aria-current="page">Product</a>
          <a href="#pricing">Pricing</a>
          <a href="#customers">Customers</a>
          <a href="#about">About</a>
          <a class="oc-btn oc-btn--gradient oc-btn--sm oc-site-header__cta" href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  </div>
</div>
```

React:

```tsx
import { BlockSiteHeader, ButtonLink } from "@birdycom/omniaui-react";

// The header folds at its own width: here in a column of 24rem, also on a wide screen.
<div className="gap-1.5 grid inline-size-full">
  <div className="round-theme border-solid border border-border cq-inline overflow-x-auto">
    <div className="min-inline-size-4xl">
      <BlockSiteHeader
        container
        brand="Company 1"
        links={[
          { label: "Product", href: "#product", current: true },
          { label: "Pricing", href: "#pricing" },
          { label: "Customers", href: "#customers" },
          { label: "About", href: "#about" },
        ]}
        cta={
          <ButtonLink
            href="#contact"
            variant="gradient"
            size="sm"
            className="oc-site-header__cta"
          >
            Contact
          </ButtonLink>
        }
      />
    </div>
  </div>
  <div className="round-theme border-solid border border-border inline-size-sm max-inline-full">
    <BlockSiteHeader
      container
      brand="Company 1"
      links={[
        { label: "Product", href: "#product", current: true },
        { label: "Pricing", href: "#pricing" },
        { label: "Customers", href: "#customers" },
        { label: "About", href: "#about" },
      ]}
      cta={
        <ButtonLink
          href="#contact"
          variant="gradient"
          size="sm"
          className="oc-site-header__cta"
        >
          Contact
        </ButtonLink>
      }
    />
  </div>
</div>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteHeader, OcButton } from "@birdycom/omniaui-vue";

const items = [
  { label: "Product", href: "#product", current: true },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
  { label: "About", href: "#about" },
];
</script>

<template>
  <!-- The header folds at its own width: here in a column of 24rem, also on a wide screen. -->
  <div class="gap-1.5 grid inline-size-full">
    <div class="round-theme border-solid border border-border cq-inline overflow-x-auto">
      <div class="min-inline-size-4xl">
        <OcBlockSiteHeader container :items="items">
          <template #brand>Company 1</template>
          <template #cta>
            <OcButton href="#contact" variant="gradient" size="sm" class="oc-site-header__cta">
              Contact
            </OcButton>
          </template>
        </OcBlockSiteHeader>
      </div>
    </div>
    <div class="round-theme border-solid border border-border inline-size-sm max-inline-full">
      <OcBlockSiteHeader container :items="items">
        <template #brand>Company 1</template>
        <template #cta>
          <OcButton href="#contact" variant="gradient" size="sm" class="oc-site-header__cta">
            Contact
          </OcButton>
        </template>
      </OcBlockSiteHeader>
    </div>
  </div>
</template>
```

Blade:

```blade
{{-- The class merges onto the <header> of the block. --}}
{{-- The header folds at its own width: here in a column of 24rem, also on a wide screen. --}}
<div class="gap-1.5 grid inline-size-full">
  <div class="round-theme border-solid border border-border cq-inline overflow-x-auto">
    <div class="min-inline-size-4xl">
      <x-oc::block.site-header class="oc-site-header--container" nav-id="site-nav-wide" nav-label="Main (wide box)">
        <x-slot:brand>Company 1</x-slot:brand>
        <x-slot:nav>
          <a href="#product" aria-current="page">Product</a>
          <a href="#pricing">Pricing</a>
          <a href="#customers">Customers</a>
          <a href="#about">About</a>
          <x-oc::button href="#contact" variant="gradient" size="sm" class="oc-site-header__cta">
            Contact
          </x-oc::button>
        </x-slot:nav>
      </x-oc::block.site-header>
    </div>
  </div>
  <div class="round-theme border-solid border border-border inline-size-sm max-inline-full">
    <x-oc::block.site-header class="oc-site-header--container" nav-id="site-nav-narrow" nav-label="Main (narrow box)">
      <x-slot:brand>Company 1</x-slot:brand>
      <x-slot:nav>
        <a href="#product" aria-current="page">Product</a>
        <a href="#pricing">Pricing</a>
        <a href="#customers">Customers</a>
        <a href="#about">About</a>
        <x-oc::button href="#contact" variant="gradient" size="sm" class="oc-site-header__cta">
          Contact
        </x-oc::button>
      </x-slot:nav>
    </x-oc::block.site-header>
  </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderContainer extends Component
{
    public function render()
    {
        return view('livewire.site-header-container');
    }
}

{{-- resources/views/livewire/site-header-container.blade.php --}}
<div class="inline-size-sm max-inline-full">
    <x-oc::block.site-header class="oc-site-header--container">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
        <x-slot:nav>
            <a href="#product" aria-current="page">Product</a>
            <a href="#pricing">Pricing</a>
            <a href="#customers">Customers</a>
            <a href="#about">About</a>
            <x-oc::button variant="gradient" size="sm" class="oc-site-header__cta" href="#contact">Contact</x-oc::button>
        </x-slot:nav>
    </x-oc::block.site-header>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:menu --out icons.blood
pub fn example() -> html.Html {
    html"""
    <!-- The header folds at its own width: here in a column of 24rem, also on a wide screen. -->
    <div class="gap-1.5 grid inline-size-full">
      <div class="round-theme border-solid border border-border cq-inline overflow-x-auto">
        <div class="min-inline-size-4xl">
          <header class="oc-site-header oc-site-header--container">
            <div class="oc-container oc-site-header__inner">
              <a class="oc-site-header__brand" href="#">
                <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
                Company 1
              </a>
              <button class="oc-site-header__toggle" popovertarget="site-nav-wide" aria-label="Menu">
                ${my_app.icons.webicon("mdi:menu")}
              </button>
              <nav class="oc-site-header__nav" id="site-nav-wide" popover="" aria-label="Main (wide box)">
                <a href="#product" aria-current="page">Product</a>
                <a href="#pricing">Pricing</a>
                <a href="#customers">Customers</a>
                <a href="#about">About</a>
                <a class="oc-btn oc-btn--gradient oc-btn--sm oc-site-header__cta" href="#contact">Contact</a>
              </nav>
            </div>
          </header>
        </div>
      </div>
      <div class="round-theme border-solid border border-border inline-size-sm max-inline-full">
        <header class="oc-site-header oc-site-header--container">
          <div class="oc-container oc-site-header__inner">
            <a class="oc-site-header__brand" href="#">
              <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>
              Company 1
            </a>
            <button class="oc-site-header__toggle" popovertarget="site-nav-narrow" aria-label="Menu">
              ${my_app.icons.webicon("mdi:menu")}
            </button>
            <nav class="oc-site-header__nav" id="site-nav-narrow" popover="" aria-label="Main (narrow box)">
              <a href="#product" aria-current="page">Product</a>
              <a href="#pricing">Pricing</a>
              <a href="#customers">Customers</a>
              <a href="#about">About</a>
              <a class="oc-btn oc-btn--gradient oc-btn--sm oc-site-header__cta" href="#contact">Contact</a>
            </nav>
          </div>
        </header>
      </div>
    </div>
    """
}
```

### With a brand mark

A [brand mark](https://omniaui.eu/ui/components/brand-mark) as the logo, a webicon in the menu button (a block, so the button is as tall as a line of text) and the call to action as `.oc-site-header__cta`: in the open mobile menu it gets room above it.

#### Site header - brand mark

HTML:

```html
            <div class="oc-block-stage">
<header class="oc-site-header oc-site-header--container">
  <div class="oc-container oc-site-header__inner">
    <a class="oc-brand-mark" href="#" aria-label="Company 1, home">
      <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><lineargradient id="oc-hdr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)" /><stop offset="1" stop-color="var(--oc-brand-2)" /></lineargradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-hdr-brand)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>
      <span class="oc-brand-mark__text"><span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span><span class="oc-brand-mark__tagline">Software &amp; IT</span></span>
    </a>
    <button class="oc-site-header__toggle" popovertarget="site-nav-brand" aria-label="Menu"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button>
    <nav class="oc-site-header__nav" id="site-nav-brand" popover="" aria-label="Main">
      <a href="#software" aria-current="page">Software</a>
      <a href="#work">Work</a>
      <a href="#services">Services</a>
      <a href="#about">About</a>
      <a class="oc-btn oc-btn--gradient oc-btn--sm oc-site-header__cta" href="#contact">Start a project</a>
    </nav>
  </div>
</header>
            </div>
```

React:

```tsx
import { BlockSiteHeader, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockSiteHeader
      container
      menuIcon="mdi:menu"
      brandMark={{
        name: "Company",
        accent: "1",
        tagline: "Software & IT",
        "aria-label": "Company 1, home",
        icon: <svg className="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-hdr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--oc-brand-1)" /><stop offset="1" stopColor="var(--oc-brand-2)" /></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-hdr-brand)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>,
      }}
      links={[
        { label: "Software", href: "#software", current: true },
        { label: "Work", href: "#work" },
        { label: "Services", href: "#services" },
        { label: "About", href: "#about" },
      ]}
      cta={<ButtonLink variant="gradient" size="sm" className="oc-site-header__cta" href="#contact">Start a project</ButtonLink>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteHeader, OcButton } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Software', href: '#software', current: true },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
]
</script>

<template>
  <OcBlockSiteHeader container menu-icon="mdi:menu" :brand-mark="{ name: 'Company', accent: '1', tagline: 'Software & IT', label: 'Company 1, home' }" :items="links">
    <template #brand-icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-hdr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-hdr-brand)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></template>
    <template #cta><OcButton variant="gradient" size="sm" class="oc-site-header__cta" href="#contact">Start a project</OcButton></template>
  </OcBlockSiteHeader>
</template>
```

Blade:

```blade
<x-oc::block.site-header class="oc-site-header--container" menu-icon="mdi:menu" nav-id="site-nav-brand" :brand-mark="['name' => 'Company', 'accent' => '1', 'tagline' => 'Software & IT', 'label' => 'Company 1, home']">
    <x-slot:brand-icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-hdr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-hdr-brand)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:brand-icon>
    <x-slot:nav>
        <a href="#software" aria-current="page">Software</a>
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <x-oc::button variant="gradient" size="sm" class="oc-site-header__cta" href="#contact">Start a project</x-oc::button>
    </x-slot:nav>
</x-oc::block.site-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderBrandMark extends Component
{
    public string $current = '#software';

    /** @var array<string, string> */
    public array $links = [
        '#software' => 'Software',
        '#work' => 'Work',
        '#services' => 'Services',
        '#about' => 'About',
    ];

    public function open(string $href): void
    {
        $this->current = $href;
    }

    public function render()
    {
        return view('livewire.site-header-brand-mark');
    }
}

{{-- resources/views/livewire/site-header-brand-mark.blade.php --}}
<div>
    <x-oc::block.site-header class="oc-site-header--container" menu-icon="mdi:menu" nav-id="site-nav-brand" :brand-mark="['name' => 'Company', 'accent' => '1', 'tagline' => 'Software & IT', 'label' => 'Company 1, home']">
        <x-slot:brand-icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-hdr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-hdr-brand)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:brand-icon>
        <x-slot:nav>
            @foreach ($links as $href => $label)
                <a href="{{ $href }}" @if ($href === $current) aria-current="page" @endif wire:click="open('{{ $href }}')">{{ $label }}</a>
            @endforeach
            <x-oc::button variant="gradient" size="sm" class="oc-site-header__cta" href="#contact">Start a project</x-oc::button>
        </x-slot:nav>
    </x-oc::block.site-header>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:menu --out icons.blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage">
    <header class="oc-site-header oc-site-header--container">
      <div class="oc-container oc-site-header__inner">
        <a class="oc-brand-mark" href="#" aria-label="Company 1, home">
          <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><lineargradient id="oc-hdr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)" /><stop offset="1" stop-color="var(--oc-brand-2)" /></lineargradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-hdr-brand)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>
          <span class="oc-brand-mark__text"><span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span><span class="oc-brand-mark__tagline">Software &amp; IT</span></span>
        </a>
        <button class="oc-site-header__toggle" popovertarget="site-nav-brand" aria-label="Menu">${my_app.icons.webicon("mdi:menu")}</button>
        <nav class="oc-site-header__nav" id="site-nav-brand" popover="" aria-label="Main">
          <a href="#software" aria-current="page">Software</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a class="oc-btn oc-btn--gradient oc-btn--sm oc-site-header__cta" href="#contact">Start a project</a>
        </nav>
      </div>
    </header>
                </div>
    """
}
```

### With reading progress

`.oc-site-header__progress` is a thin gradient line at the bottom of the header that fills while you scroll the page: a scroll-driven animation, no JavaScript. Scroll this page to see it grow. Browsers without scroll-driven animations simply hide it.

#### Site header - reading progress

HTML:

```html
            <div class="oc-block-stage">
<header class="oc-site-header oc-site-header--container">
  <div class="oc-container oc-site-header__inner">
    <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company <span class="oc-text-gradient">1</span></a>
    <button class="oc-site-header__toggle" popovertarget="site-nav-progress" aria-label="Menu"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button>
    <nav class="oc-site-header__nav" id="site-nav-progress" popover="" aria-label="Main">
      <a href="#blog" aria-current="page">Blog</a>
      <a href="#guides">Guides</a>
      <a href="#about">About</a>
      <a class="oc-btn oc-btn--gradient oc-btn--sm oc-site-header__cta" href="#contact">Subscribe</a>
    </nav>
  </div>
  <span class="oc-site-header__progress" aria-hidden="true"></span>
</header>
            </div>
```

React:

```tsx
import { BlockSiteHeader, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockSiteHeader
      container
      progress
      menuIcon="mdi:menu"
      brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span className="oc-text-gradient">1</span></>}
      links={[
        { label: "Blog", href: "#blog", current: true },
        { label: "Guides", href: "#guides" },
        { label: "About", href: "#about" },
      ]}
      cta={<ButtonLink variant="gradient" size="sm" className="oc-site-header__cta" href="#contact">Subscribe</ButtonLink>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteHeader, OcButton } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Blog', href: '#blog', current: true },
  { label: 'Guides', href: '#guides' },
  { label: 'About', href: '#about' },
]
</script>

<template>
  <OcBlockSiteHeader container progress menu-icon="mdi:menu" :items="links">
    <template #brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span class="oc-text-gradient">1</span></template>
    <template #cta><OcButton variant="gradient" size="sm" class="oc-site-header__cta" href="#contact">Subscribe</OcButton></template>
  </OcBlockSiteHeader>
</template>
```

Blade:

```blade
<x-oc::block.site-header class="oc-site-header--container" progress menu-icon="mdi:menu" nav-id="site-nav-progress">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span class="oc-text-gradient">1</span></x-slot:brand>
    <x-slot:nav>
        <a href="#blog" aria-current="page">Blog</a>
        <a href="#guides">Guides</a>
        <a href="#about">About</a>
        <x-oc::button variant="gradient" size="sm" class="oc-site-header__cta" href="#contact">Subscribe</x-oc::button>
    </x-slot:nav>
</x-oc::block.site-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderReadingProgress extends Component
{
    public string $current = '#blog';

    /** @var array<string, string> */
    public array $links = [
        '#blog' => 'Blog',
        '#guides' => 'Guides',
        '#about' => 'About',
    ];

    public function open(string $href): void
    {
        $this->current = $href;
    }

    public function render()
    {
        return view('livewire.site-header-reading-progress');
    }
}

{{-- resources/views/livewire/site-header-reading-progress.blade.php --}}
<div>
    <x-oc::block.site-header class="oc-site-header--container" progress menu-icon="mdi:menu" nav-id="site-nav-progress">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company <span class="oc-text-gradient">1</span></x-slot:brand>
        <x-slot:nav>
            @foreach ($links as $href => $label)
                <a href="{{ $href }}" @if ($href === $current) aria-current="page" @endif wire:click="open('{{ $href }}')">{{ $label }}</a>
            @endforeach
            <x-oc::button variant="gradient" size="sm" class="oc-site-header__cta" href="#contact">Subscribe</x-oc::button>
        </x-slot:nav>
    </x-oc::block.site-header>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:menu --out icons.blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage">
    <header class="oc-site-header oc-site-header--container">
      <div class="oc-container oc-site-header__inner">
        <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company <span class="oc-text-gradient">1</span></a>
        <button class="oc-site-header__toggle" popovertarget="site-nav-progress" aria-label="Menu">${my_app.icons.webicon("mdi:menu")}</button>
        <nav class="oc-site-header__nav" id="site-nav-progress" popover="" aria-label="Main">
          <a href="#blog" aria-current="page">Blog</a>
          <a href="#guides">Guides</a>
          <a href="#about">About</a>
          <a class="oc-btn oc-btn--gradient oc-btn--sm oc-site-header__cta" href="#contact">Subscribe</a>
        </nav>
      </div>
      <span class="oc-site-header__progress" aria-hidden="true"></span>
    </header>
                </div>
    """
}
```

### Centred menu with actions

`--center`: brand left, menu in the middle, `.oc-site-header__actions` right (sign in and a call to action).

#### Site header - centred menu with actions

HTML:

```html
            <div class="oc-block-stage">
<header class="oc-site-header oc-site-header--center oc-site-header--container">
  <div class="oc-container oc-site-header__inner">
    <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
    <button class="oc-site-header__toggle" popovertarget="site-nav-center" aria-label="Menu">☰</button>
    <nav class="oc-site-header__nav" id="site-nav-center" popover="" aria-label="Main">
      <a href="#product" aria-current="page">Product</a>
      <a href="#solutions">Solutions</a>
      <a href="#pricing">Pricing</a>
      <a href="#about">About</a>
    </nav>
    <div class="oc-site-header__actions"><a class="oc-btn oc-btn--ghost oc-btn--sm" href="#">Sign in</a><a class="oc-btn oc-btn--gradient oc-btn--sm" href="#">Start free</a></div>
  </div>
</header>
            </div>
```

React:

```tsx
import { BlockSiteHeader, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockSiteHeader
      container
      variant="center"
      brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</>}
      links={[
        { label: "Product", href: "#product", current: true },
        { label: "Solutions", href: "#solutions" },
        { label: "Pricing", href: "#pricing" },
        { label: "About", href: "#about" },
      ]}
      actions={<><ButtonLink variant="ghost" size="sm" href="#">Sign in</ButtonLink><ButtonLink variant="gradient" size="sm" href="#">Start free</ButtonLink></>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteHeader, OcButton } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#product', current: true },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]
</script>

<template>
  <OcBlockSiteHeader container variant="center" :items="links">
    <template #brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</template>
    <template #actions><OcButton variant="ghost" size="sm" href="#">Sign in</OcButton><OcButton variant="gradient" size="sm" href="#">Start free</OcButton></template>
  </OcBlockSiteHeader>
</template>
```

Blade:

```blade
<x-oc::block.site-header class="oc-site-header--container" variant="center" nav-id="site-nav-center">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
    <x-slot:nav>
        <a href="#product" aria-current="page">Product</a>
        <a href="#solutions">Solutions</a>
        <a href="#pricing">Pricing</a>
        <a href="#about">About</a>
    </x-slot:nav>
    <x-slot:actions><x-oc::button variant="ghost" size="sm" href="#">Sign in</x-oc::button><x-oc::button variant="gradient" size="sm" href="#">Start free</x-oc::button></x-slot:actions>
</x-oc::block.site-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderCenter extends Component
{
    public string $current = '#product';

    /** @var array<string, string> */
    public array $links = [
        '#product' => 'Product',
        '#solutions' => 'Solutions',
        '#pricing' => 'Pricing',
        '#about' => 'About',
    ];

    public function open(string $href): void
    {
        $this->current = $href;
    }

    public function render()
    {
        return view('livewire.site-header-center');
    }
}

{{-- resources/views/livewire/site-header-center.blade.php --}}
<div>
    <x-oc::block.site-header class="oc-site-header--container" variant="center" nav-id="site-nav-center">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
        <x-slot:nav>
            @foreach ($links as $href => $label)
                <a href="{{ $href }}" @if ($href === $current) aria-current="page" @endif wire:click="open('{{ $href }}')">{{ $label }}</a>
            @endforeach
        </x-slot:nav>
        <x-slot:actions><x-oc::button variant="ghost" size="sm" href="#">Sign in</x-oc::button><x-oc::button variant="gradient" size="sm" href="#">Start free</x-oc::button></x-slot:actions>
    </x-oc::block.site-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage">
    <header class="oc-site-header oc-site-header--center oc-site-header--container">
      <div class="oc-container oc-site-header__inner">
        <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
        <button class="oc-site-header__toggle" popovertarget="site-nav-center" aria-label="Menu">☰</button>
        <nav class="oc-site-header__nav" id="site-nav-center" popover="" aria-label="Main">
          <a href="#product" aria-current="page">Product</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </nav>
        <div class="oc-site-header__actions"><a class="oc-btn oc-btn--ghost oc-btn--sm" href="#">Sign in</a><a class="oc-btn oc-btn--gradient oc-btn--sm" href="#">Start free</a></div>
      </div>
    </header>
                </div>
    """
}
```

### Mega menu

The Pro component [Mega menu](https://omniaui.eu/ui/components/mega-menu) ([OmniaUI Pro](https://omniaui.eu/ui/pro)): a menu item opens a panel with link columns (icon, title, one line of text) and a feature card with a photo. `button.oc-mega-trigger[popovertarget]` + `div.oc-mega[popover]`: it closes on Escape and on a click outside, without JavaScript, and sits under the header with anchor positioning. Click Solutions or Resources. With `--container` the menu folds behind the button while the header is narrower than the menu (as in this preview at a normal window width): open the menu button first.

#### Site header - mega menu Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Dark

`--dark`: a solid dark bar; the colours do not change while scrolling.

#### Site header - dark

HTML:

```html
            <div class="oc-block-stage">
<header class="oc-site-header oc-site-header--dark oc-site-header--container">
  <div class="oc-container oc-site-header__inner">
    <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
    <button class="oc-site-header__toggle" popovertarget="site-nav-dark" aria-label="Menu">☰</button>
    <nav class="oc-site-header__nav" id="site-nav-dark" popover="" aria-label="Main">
      <a href="#product" aria-current="page">Product</a>
      <a href="#solutions">Solutions</a>
      <a href="#pricing">Pricing</a>
      <a href="#about">About</a>
    </nav>
    <div class="oc-site-header__actions"><a class="oc-btn oc-btn--secondary oc-btn--sm" href="#">Contact</a></div>
  </div>
</header>
            </div>
```

React:

```tsx
import { BlockSiteHeader, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockSiteHeader
      container
      variant="dark"
      brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</>}
      links={[
        { label: "Product", href: "#product", current: true },
        { label: "Solutions", href: "#solutions" },
        { label: "Pricing", href: "#pricing" },
        { label: "About", href: "#about" },
      ]}
      actions={<><ButtonLink variant="secondary" size="sm" href="#">Contact</ButtonLink></>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteHeader, OcButton } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#product', current: true },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]
</script>

<template>
  <OcBlockSiteHeader container variant="dark" :items="links">
    <template #brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</template>
    <template #actions><OcButton variant="secondary" size="sm" href="#">Contact</OcButton></template>
  </OcBlockSiteHeader>
</template>
```

Blade:

```blade
<x-oc::block.site-header class="oc-site-header--container" variant="dark" nav-id="site-nav-dark">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
    <x-slot:nav>
        <a href="#product" aria-current="page">Product</a>
        <a href="#solutions">Solutions</a>
        <a href="#pricing">Pricing</a>
        <a href="#about">About</a>
    </x-slot:nav>
    <x-slot:actions><x-oc::button variant="secondary" size="sm" href="#">Contact</x-oc::button></x-slot:actions>
</x-oc::block.site-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderDark extends Component
{
    public string $current = '#product';

    /** @var array<string, string> */
    public array $links = [
        '#product' => 'Product',
        '#solutions' => 'Solutions',
        '#pricing' => 'Pricing',
        '#about' => 'About',
    ];

    public function open(string $href): void
    {
        $this->current = $href;
    }

    public function render()
    {
        return view('livewire.site-header-dark');
    }
}

{{-- resources/views/livewire/site-header-dark.blade.php --}}
<div>
    <x-oc::block.site-header class="oc-site-header--container" variant="dark" nav-id="site-nav-dark">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
        <x-slot:nav>
            @foreach ($links as $href => $label)
                <a href="{{ $href }}" @if ($href === $current) aria-current="page" @endif wire:click="open('{{ $href }}')">{{ $label }}</a>
            @endforeach
        </x-slot:nav>
        <x-slot:actions><x-oc::button variant="secondary" size="sm" href="#">Contact</x-oc::button></x-slot:actions>
    </x-oc::block.site-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage">
    <header class="oc-site-header oc-site-header--dark oc-site-header--container">
      <div class="oc-container oc-site-header__inner">
        <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
        <button class="oc-site-header__toggle" popovertarget="site-nav-dark" aria-label="Menu">☰</button>
        <nav class="oc-site-header__nav" id="site-nav-dark" popover="" aria-label="Main">
          <a href="#product" aria-current="page">Product</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </nav>
        <div class="oc-site-header__actions"><a class="oc-btn oc-btn--secondary oc-btn--sm" href="#">Contact</a></div>
      </div>
    </header>
                </div>
    """
}
```

### Floating

`--floating`: the bar as a rounded card with room around it, the shadow fully visible.

#### Site header - floating

HTML:

```html
            <div class="oc-block-stage">
<header class="oc-site-header oc-site-header--floating oc-site-header--container">
  <div class="oc-container oc-site-header__inner">
    <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
    <button class="oc-site-header__toggle" popovertarget="site-nav-floating" aria-label="Menu">☰</button>
    <nav class="oc-site-header__nav" id="site-nav-floating" popover="" aria-label="Main">
      <a href="#product" aria-current="page">Product</a>
      <a href="#solutions">Solutions</a>
      <a href="#pricing">Pricing</a>
      <a href="#about">About</a>
    </nav>
    <div class="oc-site-header__actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
  </div>
</header>
            </div>
```

React:

```tsx
import { BlockSiteHeader, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockSiteHeader
      container
      variant="floating"
      brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</>}
      links={[
        { label: "Product", href: "#product", current: true },
        { label: "Solutions", href: "#solutions" },
        { label: "Pricing", href: "#pricing" },
        { label: "About", href: "#about" },
      ]}
      actions={<><ButtonLink size="sm" href="#">Get started</ButtonLink></>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteHeader, OcButton } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#product', current: true },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]
</script>

<template>
  <OcBlockSiteHeader container variant="floating" :items="links">
    <template #brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</template>
    <template #actions><OcButton size="sm" href="#">Get started</OcButton></template>
  </OcBlockSiteHeader>
</template>
```

Blade:

```blade
<x-oc::block.site-header class="oc-site-header--container" variant="floating" nav-id="site-nav-floating">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
    <x-slot:nav>
        <a href="#product" aria-current="page">Product</a>
        <a href="#solutions">Solutions</a>
        <a href="#pricing">Pricing</a>
        <a href="#about">About</a>
    </x-slot:nav>
    <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
</x-oc::block.site-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderFloating extends Component
{
    public string $current = '#product';

    /** @var array<string, string> */
    public array $links = [
        '#product' => 'Product',
        '#solutions' => 'Solutions',
        '#pricing' => 'Pricing',
        '#about' => 'About',
    ];

    public function open(string $href): void
    {
        $this->current = $href;
    }

    public function render()
    {
        return view('livewire.site-header-floating');
    }
}

{{-- resources/views/livewire/site-header-floating.blade.php --}}
<div>
    <x-oc::block.site-header class="oc-site-header--container" variant="floating" nav-id="site-nav-floating">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
        <x-slot:nav>
            @foreach ($links as $href => $label)
                <a href="{{ $href }}" @if ($href === $current) aria-current="page" @endif wire:click="open('{{ $href }}')">{{ $label }}</a>
            @endforeach
        </x-slot:nav>
        <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
    </x-oc::block.site-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage">
    <header class="oc-site-header oc-site-header--floating oc-site-header--container">
      <div class="oc-container oc-site-header__inner">
        <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
        <button class="oc-site-header__toggle" popovertarget="site-nav-floating" aria-label="Menu">☰</button>
        <nav class="oc-site-header__nav" id="site-nav-floating" popover="" aria-label="Main">
          <a href="#product" aria-current="page">Product</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </nav>
        <div class="oc-site-header__actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
      </div>
    </header>
                </div>
    """
}
```

### Glass over a photo

`--glass`: a see-through pill with blur and a light edge, over a hero photo. For a liquid glass menu bar see the [Glass component](https://omniaui.eu/ui/components/glass).

#### Site header - glass over a photo

HTML:

```html
            <div class="oc-block-stage min-block-size-20">
<img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
<header class="oc-site-header oc-site-header--glass oc-site-header--container">
  <div class="oc-container oc-site-header__inner">
    <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
    <button class="oc-site-header__toggle" popovertarget="site-nav-glass" aria-label="Menu">☰</button>
    <nav class="oc-site-header__nav" id="site-nav-glass" popover="" aria-label="Main">
      <a href="#product" aria-current="page">Product</a>
      <a href="#solutions">Solutions</a>
      <a href="#pricing">Pricing</a>
      <a href="#about">About</a>
    </nav>
    <div class="oc-site-header__actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
  </div>
</header>
            </div>
```

React:

```tsx
import { BlockSiteHeader, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="oc-block-stage min-block-size-20">
      <img className="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy" />
      <BlockSiteHeader
        container
        variant="glass"
        brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</>}
        links={[
          { label: "Product", href: "#product", current: true },
          { label: "Solutions", href: "#solutions" },
          { label: "Pricing", href: "#pricing" },
          { label: "About", href: "#about" },
        ]}
        actions={<><ButtonLink size="sm" href="#">Get started</ButtonLink></>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteHeader, OcButton } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#product', current: true },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]
</script>

<template>
  <div class="oc-block-stage min-block-size-20">
    <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
    <OcBlockSiteHeader container variant="glass" :items="links">
      <template #brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</template>
      <template #actions><OcButton size="sm" href="#">Get started</OcButton></template>
    </OcBlockSiteHeader>
  </div>
</template>
```

Blade:

```blade
<div class="oc-block-stage min-block-size-20">
    <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
    <x-oc::block.site-header class="oc-site-header--container" variant="glass" nav-id="site-nav-glass">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
        <x-slot:nav>
            <a href="#product" aria-current="page">Product</a>
            <a href="#solutions">Solutions</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
        </x-slot:nav>
        <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
    </x-oc::block.site-header>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderGlassOverAPhoto extends Component
{
    public string $current = '#product';

    /** @var array<string, string> */
    public array $links = [
        '#product' => 'Product',
        '#solutions' => 'Solutions',
        '#pricing' => 'Pricing',
        '#about' => 'About',
    ];

    public function open(string $href): void
    {
        $this->current = $href;
    }

    public function render()
    {
        return view('livewire.site-header-glass-over-a-photo');
    }
}

{{-- resources/views/livewire/site-header-glass-over-a-photo.blade.php --}}
<div>
    <div class="oc-block-stage min-block-size-20">
        <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
        <x-oc::block.site-header class="oc-site-header--container" variant="glass" nav-id="site-nav-glass">
            <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
            <x-slot:nav>
                @foreach ($links as $href => $label)
                    <a href="{{ $href }}" @if ($href === $current) aria-current="page" @endif wire:click="open('{{ $href }}')">{{ $label }}</a>
                @endforeach
            </x-slot:nav>
            <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
        </x-oc::block.site-header>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage min-block-size-20">
    <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
    <header class="oc-site-header oc-site-header--glass oc-site-header--container">
      <div class="oc-container oc-site-header__inner">
        <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
        <button class="oc-site-header__toggle" popovertarget="site-nav-glass" aria-label="Menu">☰</button>
        <nav class="oc-site-header__nav" id="site-nav-glass" popover="" aria-label="Main">
          <a href="#product" aria-current="page">Product</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </nav>
        <div class="oc-site-header__actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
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
npx omniaui add site-header
# React, Vue and Blade
npx omniaui add site-header -f react
npx omniaui add site-header -f vue
npx omniaui add site-header -f blade
```

## Reference

Styles live in `packages/ui/src/showcase.css` and `parts/site-header-variants.css`; the mega menu is in OmniaUI Pro (`parts/site-mega-menu.css`). Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-site-header` | Sticky header; glass background after 120px of scrolling |
| `.oc-site-header__inner` | Flex row inside .oc-container |
| `.oc-site-header__brand` | Logo + name |
| `.oc-site-header__nav[popover]` | Navigation: inline on desktop, popover panel on mobile |
| `.oc-site-header__toggle` | Menu button (popovertarget), only visible on mobile; an icon in it is a block (as tall as the text) |
| `.oc-site-header__cta` | The call to action in the nav: room above it in the open mobile menu |
| `.oc-site-header__actions` | Right side: sign in, call to action |
| `.oc-site-header__progress` | Reading progress: a thin gradient line at the bottom of the header that fills while you scroll the page (scroll-driven, no JS; hidden in browsers without scroll-driven animations). `<span class="oc-site-header__progress" aria-hidden="true"></span>` inside the header; options `--oc-header-progress-height` and `--oc-header-progress-color` |
| `.oc-site-header--collapse-lg` | The menu becomes a popover below 1180px instead of 860px: for a bar with a theme switch, a language select or long words. |
| `.oc-site-header--container` | The menu folds at the width of the header itself (container query, 53.75rem) instead of the window; the open menu is anchored under the header and as wide as it. React and Vue: the `container` prop; Blade: `class="oc-site-header--container"` on the block. |
| Glass after scrolling | The bar turns to glass in the page color after 120px. It follows a theme change at once. With _reduce motion_, or in a browser without scroll-driven animations, the glass is always on. |
| `--center / --dark / --floating / --glass` | Centred menu / dark bar / rounded card with room around it / see-through pill with blur |
| `button.oc-mega-trigger[popovertarget]` (Pro) | Menu item that opens a mega menu; the chevron turns while it is open |
| `div.oc-mega[popover]` (Pro) | Mega menu panel: `__cols` with `__title` and `ul.__links` (`__icon`, `b`, `small`), and an `a.__feature` (photo, `__feature-body`, `__feature-link`) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockSiteHeader } from "@birdycom/omniaui-react";
<BlockSiteHeader />
<!-- Vue -->
import { OcBlockSiteHeader } from "@birdycom/omniaui-vue";
<OcBlockSiteHeader />
<!-- Laravel Blade -->
<x-oc::block.site-header />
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
| `packages/blocks/blocks/site-header.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockSiteHeader.tsx` / `packages/vue/src/blocks/OcBlockSiteHeader.vue` | Wrappers |
| `resources/views/components/block/site-header.blade.php` | Laravel: `<x-oc::block.site-header>` |
