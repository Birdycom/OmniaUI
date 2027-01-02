# Site footer

Source: https://omniaui.eu/ui/blocks/site-footer (version 0.19.11)

Brand column with a short text, three link columns and a bottom bar. Collapses to two columns on tablets. Install with `npx omniaui add site-footer --kind block`. [All blocks](./blocks.md).

## Examples

The base footer: brand, a short text, link columns and a bottom line. Look at how the columns wrap when the footer gets narrower.

#### Site footer

HTML:

```html
<footer class="oc-site-footer">
  <div class="oc-container">
    <div class="oc-site-footer__grid">
      <div class="oc-site-footer__about">
        <a class="oc-site-header__brand" href="/"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</a>
        <p>Web apps, sites and tools for small companies, built and maintained in-house.</p>
      </div>
      <div>
        <h2 class="oc-site-footer__title">Software</h2>
        <ul class="oc-site-footer__list">
          <li><a href="#">ERP</a></li>
          <li><a href="#">CSS framework</a></li>
          <li><a href="#">Desktop tools</a></li>
        </ul>
      </div>
      <div>
        <h2 class="oc-site-footer__title">Company</h2>
        <ul class="oc-site-footer__list">
          <li><a href="#">Work</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">About</a></li>
        </ul>
      </div>
      <div>
        <h2 class="oc-site-footer__title">Contact</h2>
        <address class="oc-site-footer__list">
          <a href="mailto:info@company1.example">info@company1.example</a>
          <span>Street 1</span>
          <span>1000 City 1</span>
        </address>
      </div>
    </div>
    <div class="oc-site-footer__bottom">
      <span>&copy; 2026 Company 1. All rights reserved.</span>
      <span>Built with OmniaCSS</span>
    </div>
  </div>
</footer>
```

React:

```tsx
import { BlockSiteFooter } from "@birdycom/omniaui-react";

const columns = [
  { title: "Software", links: [{ label: "ERP", href: "#" }, { label: "CSS framework", href: "#" }, { label: "Desktop tools", href: "#" }] },
  { title: "Company", links: [{ label: "Work", href: "#" }, { label: "Services", href: "#" }, { label: "About", href: "#" }] },
  {
    title: "Contact",
    address: (
      <>
        <a href="mailto:info@company1.example">info@company1.example</a>
        <span>Street 1</span>
        <span>1000 City 1</span>
      </>
    ),
  },
];

export function Example() {
  return (
    <BlockSiteFooter
      brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</>}
      about="Web apps, sites and tools for small companies, built and maintained in-house."
      columns={columns}
      copyright="© 2026 Company 1. All rights reserved."
      credit="Built with OmniaCSS"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteFooter } from '@birdycom/omniaui-vue'

const columns = [
  { title: 'Software', links: [{ label: 'ERP', href: '#' }, { label: 'CSS framework', href: '#' }, { label: 'Desktop tools', href: '#' }] },
  { title: 'Company', links: [{ label: 'Work', href: '#' }, { label: 'Services', href: '#' }, { label: 'About', href: '#' }] },
]
const contact = {
  title: 'Contact',
  lines: [{ label: 'info@company1.example', href: 'mailto:info@company1.example' }, { label: 'Street 1' }, { label: '1000 City 1' }],
}
</script>

<template>
  <OcBlockSiteFooter
    about="Web apps, sites and tools for small companies, built and maintained in-house."
    :columns="columns"
    :contact="contact"
    copyright="© 2026 Company 1. All rights reserved."
    credit="Built with OmniaCSS"
  >
    <template #brand>
      <a class="oc-site-header__brand" href="/"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
    </template>
  </OcBlockSiteFooter>
</template>
```

Blade:

```blade
<x-oc::block.site-footer about="Web apps, sites and tools for small companies, built and maintained in-house."
    copyright="© 2026 Company 1. All rights reserved." credit="Built with OmniaCSS" :columns="[
        ['title' => 'Software', 'links' => [['label' => 'ERP', 'href' => '#'], ['label' => 'CSS framework', 'href' => '#'], ['label' => 'Desktop tools', 'href' => '#']]],
        ['title' => 'Company', 'links' => [['label' => 'Work', 'href' => '#'], ['label' => 'Services', 'href' => '#'], ['label' => 'About', 'href' => '#']]],
        ['title' => 'Contact', 'lines' => [['label' => 'info@company1.example', 'href' => 'mailto:info@company1.example'], ['label' => 'Street 1'], ['label' => '1000 City 1']]],
    ]">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
</x-oc::block.site-footer>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteFooter extends Component
{
    public string $email = 'info@company1.example';

    public int $year = 2026;

    /** The columns of the footer: two link lists and the contact address. */
    public function columns(): array
    {
        return [
            ['title' => 'Software', 'links' => [['label' => 'ERP', 'href' => '/erp'], ['label' => 'CSS framework', 'href' => '/css'], ['label' => 'Desktop tools', 'href' => '/tools']]],
            ['title' => 'Company', 'links' => [['label' => 'Work', 'href' => '/work'], ['label' => 'Services', 'href' => '/services'], ['label' => 'About', 'href' => '/about']]],
            ['title' => 'Contact', 'lines' => [['label' => $this->email, 'href' => 'mailto:'.$this->email], ['label' => 'Street 1'], ['label' => '1000 City 1']]],
        ];
    }

    public function render()
    {
        return view('livewire.site-footer');
    }
}

{{-- resources/views/livewire/site-footer.blade.php --}}
<div>
    <x-oc::block.site-footer about="Web apps, sites and tools for small companies, built and maintained in-house."
        :copyright="'© '.$year.' Company 1. All rights reserved.'" credit="Built with OmniaCSS" :columns="$this->columns()">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
    </x-oc::block.site-footer>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <footer class="oc-site-footer">
      <div class="oc-container">
        <div class="oc-site-footer__grid">
          <div class="oc-site-footer__about">
            <a class="oc-site-header__brand" href="/"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</a>
            <p>Web apps, sites and tools for small companies, built and maintained in-house.</p>
          </div>
          <div>
            <h2 class="oc-site-footer__title">Software</h2>
            <ul class="oc-site-footer__list">
              <li><a href="#">ERP</a></li>
              <li><a href="#">CSS framework</a></li>
              <li><a href="#">Desktop tools</a></li>
            </ul>
          </div>
          <div>
            <h2 class="oc-site-footer__title">Company</h2>
            <ul class="oc-site-footer__list">
              <li><a href="#">Work</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">About</a></li>
            </ul>
          </div>
          <div>
            <h2 class="oc-site-footer__title">Contact</h2>
            <address class="oc-site-footer__list">
              <a href="mailto:info@company1.example">info@company1.example</a>
              <span>Street 1</span>
              <span>1000 City 1</span>
            </address>
          </div>
        </div>
        <div class="oc-site-footer__bottom">
          <span>&copy; 2026 Company 1. All rights reserved.</span>
          <span>Built with OmniaCSS</span>
        </div>
      </div>
    </footer>
    """
}
```

### Five columns with a legal row

The columns are tokens: `--oc-footer-cols` (here `1.5fr repeat(4, 1fr)`) and `--oc-footer-cols-md`, the number of columns when the footer is narrower than 66rem (here 4; the about column then spans the row); narrower than 54rem there are two. These are container queries on the footer. A second title in a column (`__subtitle`), the legal links in the bottom bar (`__legal`) and the build number (`__build`); `--oc-footer-bg` and `--oc-footer-bottom-color` set the background and the bottom bar.

#### Site footer - five columns

HTML:

```html
            <div class="oc-block-stage">
<footer class="oc-site-footer oc-site-footer--cols-5">
  <div class="oc-container">
    <div class="oc-site-footer__grid">
      <div class="oc-site-footer__about">
        <a class="oc-brand-mark oc-brand-mark--sm" href="#" aria-label="Company 1, home">
          <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><lineargradient id="oc-ftr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)" /><stop offset="1" stop-color="var(--oc-brand-2)" /></lineargradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-ftr-brand)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>
          <span class="oc-brand-mark__text"><span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span><span class="oc-brand-mark__tagline">Software &amp; IT</span></span>
        </a>
        <p>Business apps, websites and IT support from one team.</p>
        <ul class="oc-site-footer__social" aria-label="Social media"><li><a href="#" aria-label="LinkedIn"><iconify-icon icon="mdi:linkedin" aria-hidden="true"></iconify-icon></a></li></ul>
      </div>
      <div><h2 class="oc-site-footer__title">Software</h2><ul class="oc-site-footer__list"><li><a href="#">Product 1</a></li><li><a href="#">Product 2</a></li><li><a href="#">Product 3</a></li></ul></div>
      <div><h2 class="oc-site-footer__title">Projects</h2><ul class="oc-site-footer__list"><li><a href="#">Customer 1</a></li><li><a href="#">Customer 2</a></li></ul><h2 class="oc-site-footer__title oc-site-footer__subtitle">Tools</h2><ul class="oc-site-footer__list"><li><a href="#">Tool 1</a></li></ul></div>
      <div><h2 class="oc-site-footer__title">Contact</h2><address class="oc-site-footer__list"><a href="mailto:info@company1.example">info@company1.example</a><a href="tel:+3230000000">+32 3 000 00 00</a></address></div>
      <div><h2 class="oc-site-footer__title">Helpdesk</h2><ul class="oc-site-footer__list"><li><a href="mailto:support@company1.example">support@company1.example</a></li><li><a href="#">Remote support</a></li></ul></div>
    </div>
    <div class="oc-site-footer__bottom">
      <span>© 2026 Company 1</span>
      <ul class="oc-site-footer__legal"><li><a href="#">Terms</a></li><li><a href="#">Privacy</a></li><li><a href="#">Cookies</a></li><li class="oc-site-footer__build">build 2026.11.02</li></ul>
    </div>
  </div>
</footer>
            </div>
```

React:

```tsx
import { BlockSiteFooter } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <BlockSiteFooter
      brandMark={{
        name: "Company",
        accent: "1",
        tagline: "Software & IT",
        "aria-label": "Company 1, home",
        icon: <svg className="oc-brand-mark__icon oc-site-footer--cols-5" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-ftr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--oc-brand-1)" /><stop offset="1" stopColor="var(--oc-brand-2)" /></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-ftr-brand)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>,
      }}
      about="Business apps, websites and IT support from one team."
      social={[{ label: "LinkedIn", href: "#", icon: "mdi:linkedin" }]}
      columns={[
        { title: "Software", links: [{ label: "Product 1", href: "#" }, { label: "Product 2", href: "#" }, { label: "Product 3", href: "#" }] },
        { title: "Projects", links: [{ label: "Customer 1", href: "#" }, { label: "Customer 2", href: "#" }], more: [{ title: "Tools", links: [{ label: "Tool 1", href: "#" }] }] },
        { title: "Contact", address: <><a href="mailto:info@company1.example">info@company1.example</a><a href="tel:+3230000000">+32 3 000 00 00</a></> },
        { title: "Helpdesk", links: [{ label: "support@company1.example", href: "mailto:support@company1.example" }, { label: "Remote support", href: "#" }] },
      ]}
      copyright="© 2026 Company 1"
      legal={[{ label: "Terms", href: "#" }, { label: "Privacy", href: "#" }, { label: "Cookies", href: "#" }]}
      build="build 2026.11.02"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteFooter } from '@birdycom/omniaui-vue'

const columns = [
  { title: 'Software', links: [{ label: 'Product 1', href: '#' }, { label: 'Product 2', href: '#' }, { label: 'Product 3', href: '#' }] },
  { title: 'Projects', links: [{ label: 'Customer 1', href: '#' }, { label: 'Customer 2', href: '#' }], more: [{ title: 'Tools', links: [{ label: 'Tool 1', href: '#' }] }] },
  { title: 'Contact', lines: [{ label: 'info@company1.example', href: 'mailto:info@company1.example' }, { label: '+32 3 000 00 00', href: 'tel:+3230000000' }] },
  { title: 'Helpdesk', links: [{ label: 'support@company1.example', href: 'mailto:support@company1.example' }, { label: 'Remote support', href: '#' }] },
]
</script>

<template>
  <OcBlockSiteFooter
    class="oc-site-footer--cols-5"
    :brand-mark="{ name: 'Company', accent: '1', tagline: 'Software & IT', label: 'Company 1, home' }"
    about="Business apps, websites and IT support from one team."
    :social="[{ label: 'LinkedIn', href: '#', icon: 'mdi:linkedin' }]"
    :columns="columns"
    copyright="© 2026 Company 1"
    :legal="[{ label: 'Terms', href: '#' }, { label: 'Privacy', href: '#' }, { label: 'Cookies', href: '#' }]"
    build="build 2026.11.02"
  >
    <template #brand-icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-ftr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-ftr-brand)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></template>
  </OcBlockSiteFooter>
</template>
```

Blade:

```blade
<x-oc::block.site-footer class="oc-site-footer--cols-5"
    :brand-mark="['name' => 'Company', 'accent' => '1', 'tagline' => 'Software & IT', 'label' => 'Company 1, home']"
    about="Business apps, websites and IT support from one team."
    :social="[['label' => 'LinkedIn', 'href' => '#', 'icon' => 'mdi:linkedin']]"
    :columns="[
        ['title' => 'Software', 'links' => [['label' => 'Product 1', 'href' => '#'], ['label' => 'Product 2', 'href' => '#'], ['label' => 'Product 3', 'href' => '#']]],
        ['title' => 'Projects', 'links' => [['label' => 'Customer 1', 'href' => '#'], ['label' => 'Customer 2', 'href' => '#']], 'more' => [['title' => 'Tools', 'links' => [['label' => 'Tool 1', 'href' => '#']]]]],
        ['title' => 'Contact', 'lines' => [['label' => 'info@company1.example', 'href' => 'mailto:info@company1.example'], ['label' => '+32 3 000 00 00', 'href' => 'tel:+3230000000']]],
        ['title' => 'Helpdesk', 'links' => [['label' => 'support@company1.example', 'href' => 'mailto:support@company1.example'], ['label' => 'Remote support', 'href' => '#']]],
    ]"
    copyright="© 2026 Company 1"
    :legal="[['label' => 'Terms', 'href' => '#'], ['label' => 'Privacy', 'href' => '#'], ['label' => 'Cookies', 'href' => '#']]"
    build="build 2026.11.02">
    <x-slot:brand-icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-ftr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-ftr-brand)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:brand-icon>
</x-oc::block.site-footer>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteFooterFiveColumns extends Component
{
    public string $build = '2026.11.02';

    /** @var list<array{label: string, href: string}> */
    public array $products = [
        ['label' => 'Product 1', 'href' => '/products/1'],
        ['label' => 'Product 2', 'href' => '/products/2'],
        ['label' => 'Product 3', 'href' => '/products/3'],
    ];

    public function columns(): array
    {
        return [
            ['title' => 'Software', 'links' => $this->products],
            ['title' => 'Projects', 'links' => [['label' => 'Customer 1', 'href' => '/work/1'], ['label' => 'Customer 2', 'href' => '/work/2']], 'more' => [['title' => 'Tools', 'links' => [['label' => 'Tool 1', 'href' => '/tools/1']]]]],
            ['title' => 'Contact', 'lines' => [['label' => 'info@company1.example', 'href' => 'mailto:info@company1.example'], ['label' => '+32 3 000 00 00', 'href' => 'tel:+3230000000']]],
            ['title' => 'Helpdesk', 'links' => [['label' => 'support@company1.example', 'href' => 'mailto:support@company1.example'], ['label' => 'Remote support', 'href' => '/support']]],
        ];
    }

    public function render()
    {
        return view('livewire.site-footer-five-columns');
    }
}

{{-- resources/views/livewire/site-footer-five-columns.blade.php --}}
<div>
    <x-oc::block.site-footer class="oc-site-footer--cols-5"
        :brand-mark="['name' => 'Company', 'accent' => '1', 'tagline' => 'Software & IT', 'label' => 'Company 1, home']"
        about="Business apps, websites and IT support from one team."
        :social="[['label' => 'LinkedIn', 'href' => '#', 'icon' => 'mdi:linkedin']]"
        :columns="$this->columns()" copyright="© 2026 Company 1"
        :legal="[['label' => 'Terms', 'href' => '/terms'], ['label' => 'Privacy', 'href' => '/privacy'], ['label' => 'Cookies', 'href' => '/cookies']]"
        :build="'build '.$build">
        <x-slot:brand-icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-ftr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-ftr-brand)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:brand-icon>
    </x-oc::block.site-footer>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:linkedin --out icons.blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage">
    <footer class="oc-site-footer oc-site-footer--cols-5">
      <div class="oc-container">
        <div class="oc-site-footer__grid">
          <div class="oc-site-footer__about">
            <a class="oc-brand-mark oc-brand-mark--sm" href="#" aria-label="Company 1, home">
              <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><lineargradient id="oc-ftr-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)" /><stop offset="1" stop-color="var(--oc-brand-2)" /></lineargradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-ftr-brand)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>
              <span class="oc-brand-mark__text"><span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span><span class="oc-brand-mark__tagline">Software &amp; IT</span></span>
            </a>
            <p>Business apps, websites and IT support from one team.</p>
            <ul class="oc-site-footer__social" aria-label="Social media"><li><a href="#" aria-label="LinkedIn">${my_app.icons.webicon("mdi:linkedin")}</a></li></ul>
          </div>
          <div><h2 class="oc-site-footer__title">Software</h2><ul class="oc-site-footer__list"><li><a href="#">Product 1</a></li><li><a href="#">Product 2</a></li><li><a href="#">Product 3</a></li></ul></div>
          <div><h2 class="oc-site-footer__title">Projects</h2><ul class="oc-site-footer__list"><li><a href="#">Customer 1</a></li><li><a href="#">Customer 2</a></li></ul><h2 class="oc-site-footer__title oc-site-footer__subtitle">Tools</h2><ul class="oc-site-footer__list"><li><a href="#">Tool 1</a></li></ul></div>
          <div><h2 class="oc-site-footer__title">Contact</h2><address class="oc-site-footer__list"><a href="mailto:info@company1.example">info@company1.example</a><a href="tel:+3230000000">+32 3 000 00 00</a></address></div>
          <div><h2 class="oc-site-footer__title">Helpdesk</h2><ul class="oc-site-footer__list"><li><a href="mailto:support@company1.example">support@company1.example</a></li><li><a href="#">Remote support</a></li></ul></div>
        </div>
        <div class="oc-site-footer__bottom">
          <span>© 2026 Company 1</span>
          <ul class="oc-site-footer__legal"><li><a href="#">Terms</a></li><li><a href="#">Privacy</a></li><li><a href="#">Cookies</a></li><li class="oc-site-footer__build">build 2026.11.02</li></ul>
        </div>
      </div>
    </footer>
                </div>
    """
}
```

### Centred with social icons

`--center`: brand, one row of links (`__row`), social icons (`__social`) and the bottom line, all centred.

#### Site footer - centred with social icons

HTML:

```html
            <div class="oc-block-stage">
<footer class="oc-site-footer oc-site-footer--center">
  <div class="oc-container">
    <div class="oc-site-footer__about">
      <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
      <p>Web apps, sites and tools for small companies.</p>
    </div>
    <ul class="oc-site-footer__row"><li><a href="#">Product</a></li><li><a href="#">Pricing</a></li><li><a href="#">Blog</a></li><li><a href="#">About</a></li><li><a href="#">Contact</a></li></ul>
    <ul class="oc-site-footer__social" aria-label="Social media"><li><a href="#" aria-label="LinkedIn"><iconify-icon icon="mdi:linkedin" aria-hidden="true"></iconify-icon></a></li><li><a href="#" aria-label="GitHub"><iconify-icon icon="mdi:github" aria-hidden="true"></iconify-icon></a></li><li><a href="#" aria-label="YouTube"><iconify-icon icon="mdi:youtube" aria-hidden="true"></iconify-icon></a></li><li><a href="#" aria-label="Instagram"><iconify-icon icon="mdi:instagram" aria-hidden="true"></iconify-icon></a></li></ul>
    <div class="oc-site-footer__bottom"><span>© 2026 Company 1. All rights reserved.</span></div>
  </div>
</footer>
            </div>
```

React:

```tsx
import { BlockSiteFooter } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockSiteFooter
      variant="center"
      brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</>}
      about="Web apps, sites and tools for small companies."
      row={[
        { label: "Product", href: "#" },
        { label: "Pricing", href: "#" },
        { label: "Blog", href: "#" },
        { label: "About", href: "#" },
        { label: "Contact", href: "#" },
      ]}
      social={[
        { label: "LinkedIn", href: "#", icon: "mdi:linkedin" },
        { label: "GitHub", href: "#", icon: "mdi:github" },
        { label: "YouTube", href: "#", icon: "mdi:youtube" },
        { label: "Instagram", href: "#", icon: "mdi:instagram" },
      ]}
      copyright="© 2026 Company 1. All rights reserved."
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteFooter } from '@birdycom/omniaui-vue'

const row = [
  { label: 'Product', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' },
]
const social = [
  { label: 'LinkedIn', href: '#', icon: 'mdi:linkedin' },
  { label: 'GitHub', href: '#', icon: 'mdi:github' },
  { label: 'YouTube', href: '#', icon: 'mdi:youtube' },
  { label: 'Instagram', href: '#', icon: 'mdi:instagram' },
]
</script>

<template>
  <OcBlockSiteFooter variant="center" about="Web apps, sites and tools for small companies." :row="row" :social="social" copyright="© 2026 Company 1. All rights reserved.">
    <template #brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</template>
  </OcBlockSiteFooter>
</template>
```

Blade:

```blade
<x-oc::block.site-footer variant="center" about="Web apps, sites and tools for small companies." copyright="© 2026 Company 1. All rights reserved."
    :row="[['label' => 'Product', 'href' => '#'], ['label' => 'Pricing', 'href' => '#'], ['label' => 'Blog', 'href' => '#'], ['label' => 'About', 'href' => '#'], ['label' => 'Contact', 'href' => '#']]"
    :social="[
        ['label' => 'LinkedIn', 'href' => '#', 'icon' => 'mdi:linkedin'],
        ['label' => 'GitHub', 'href' => '#', 'icon' => 'mdi:github'],
        ['label' => 'YouTube', 'href' => '#', 'icon' => 'mdi:youtube'],
        ['label' => 'Instagram', 'href' => '#', 'icon' => 'mdi:instagram'],
    ]">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
</x-oc::block.site-footer>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteFooterCentred extends Component
{
    /** @var list<array{label: string, href: string}> */
    public array $row = [
        ['label' => 'Product', 'href' => '/product'],
        ['label' => 'Pricing', 'href' => '/pricing'],
        ['label' => 'Blog', 'href' => '/blog'],
        ['label' => 'About', 'href' => '/about'],
        ['label' => 'Contact', 'href' => '/contact'],
    ];

    /** @var list<array{label: string, href: string, icon: string}> */
    public array $social = [
        ['label' => 'LinkedIn', 'href' => 'https://www.linkedin.com/', 'icon' => 'mdi:linkedin'],
        ['label' => 'GitHub', 'href' => 'https://github.com/', 'icon' => 'mdi:github'],
        ['label' => 'YouTube', 'href' => 'https://www.youtube.com/', 'icon' => 'mdi:youtube'],
        ['label' => 'Instagram', 'href' => 'https://www.instagram.com/', 'icon' => 'mdi:instagram'],
    ];

    public function render()
    {
        return view('livewire.site-footer-centred');
    }
}

{{-- resources/views/livewire/site-footer-centred.blade.php --}}
<div>
    <x-oc::block.site-footer variant="center" about="Web apps, sites and tools for small companies." copyright="© 2026 Company 1. All rights reserved." :row="$row" :social="$social">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
    </x-oc::block.site-footer>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:github mdi:instagram mdi:linkedin mdi:youtube --out icons.blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage">
    <footer class="oc-site-footer oc-site-footer--center">
      <div class="oc-container">
        <div class="oc-site-footer__about">
          <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
          <p>Web apps, sites and tools for small companies.</p>
        </div>
        <ul class="oc-site-footer__row"><li><a href="#">Product</a></li><li><a href="#">Pricing</a></li><li><a href="#">Blog</a></li><li><a href="#">About</a></li><li><a href="#">Contact</a></li></ul>
        <ul class="oc-site-footer__social" aria-label="Social media"><li><a href="#" aria-label="LinkedIn">${my_app.icons.webicon("mdi:linkedin")}</a></li><li><a href="#" aria-label="GitHub">${my_app.icons.webicon("mdi:github")}</a></li><li><a href="#" aria-label="YouTube">${my_app.icons.webicon("mdi:youtube")}</a></li><li><a href="#" aria-label="Instagram">${my_app.icons.webicon("mdi:instagram")}</a></li></ul>
        <div class="oc-site-footer__bottom"><span>© 2026 Company 1. All rights reserved.</span></div>
      </div>
    </footer>
                </div>
    """
}
```

### Dark with newsletter

`--dark` with a sign-up field (`__signup`) and social icons in the brand column.

#### Site footer - dark with newsletter

HTML:

```html
            <div class="oc-block-stage">
<footer class="oc-site-footer oc-site-footer--dark">
  <div class="oc-container">
    <div class="oc-site-footer__grid">
      <div class="oc-site-footer__about">
        <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
        <p>News about new blocks and components, once a month.</p>
        <form class="oc-site-footer__signup" onsubmit="event.preventDefault()"><label class="oc-visually-hidden" for="ft-mail">E-mail</label><input class="oc-input" id="ft-mail" type="email" placeholder="info@company1.example" autocomplete="email" required><button class="oc-btn" type="submit">Subscribe</button></form>
        <div class="m-block-start-1.2"><ul class="oc-site-footer__social" aria-label="Social media"><li><a href="#" aria-label="LinkedIn"><iconify-icon icon="mdi:linkedin" aria-hidden="true"></iconify-icon></a></li><li><a href="#" aria-label="GitHub"><iconify-icon icon="mdi:github" aria-hidden="true"></iconify-icon></a></li><li><a href="#" aria-label="YouTube"><iconify-icon icon="mdi:youtube" aria-hidden="true"></iconify-icon></a></li><li><a href="#" aria-label="Instagram"><iconify-icon icon="mdi:instagram" aria-hidden="true"></iconify-icon></a></li></ul></div>
      </div>
      <div><h2 class="oc-site-footer__title">Product</h2><ul class="oc-site-footer__list"><li><a href="#">Features</a></li><li><a href="#">Pricing</a></li><li><a href="#">Changelog</a></li></ul></div>
      <div><h2 class="oc-site-footer__title">Company</h2><ul class="oc-site-footer__list"><li><a href="#">About</a></li><li><a href="#">Careers</a></li><li><a href="#">Contact</a></li></ul></div>
      <div><h2 class="oc-site-footer__title">Legal</h2><ul class="oc-site-footer__list"><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li><li><a href="#">Cookies</a></li></ul></div>
    </div>
    <div class="oc-site-footer__bottom"><span>© 2026 Company 1. All rights reserved.</span><span>Built with OmniaCSS</span></div>
  </div>
</footer>
            </div>
```

React:

```tsx
import { BlockSiteFooter } from "@birdycom/omniaui-react";
import type { FormEvent } from "react";

export function Example({ onSubscribe }: { onSubscribe: (email: string) => void }) {
  const subscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubscribe(String(new FormData(e.currentTarget).get("email")));
  };

  return (
    <BlockSiteFooter
      variant="dark"
      brand={<><span className="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</>}
      about="News about new blocks and components, once a month."
      newsletter={{ placeholder: "info@company1.example", button: "Subscribe", onSubmit: subscribe }}
      social={[
        { label: "LinkedIn", href: "#", icon: "mdi:linkedin" },
        { label: "GitHub", href: "#", icon: "mdi:github" },
        { label: "YouTube", href: "#", icon: "mdi:youtube" },
        { label: "Instagram", href: "#", icon: "mdi:instagram" },
      ]}
      columns={[
        { title: "Product", links: [{ label: "Features", href: "#" }, { label: "Pricing", href: "#" }, { label: "Changelog", href: "#" }] },
        { title: "Company", links: [{ label: "About", href: "#" }, { label: "Careers", href: "#" }, { label: "Contact", href: "#" }] },
        { title: "Legal", links: [{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }, { label: "Cookies", href: "#" }] },
      ]}
      copyright="© 2026 Company 1. All rights reserved."
      credit="Built with OmniaCSS"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSiteFooter } from '@birdycom/omniaui-vue'

const columns = [
  { title: 'Product', links: [{ label: 'Features', href: '#' }, { label: 'Pricing', href: '#' }, { label: 'Changelog', href: '#' }] },
  { title: 'Company', links: [{ label: 'About', href: '#' }, { label: 'Careers', href: '#' }, { label: 'Contact', href: '#' }] },
  { title: 'Legal', links: [{ label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }, { label: 'Cookies', href: '#' }] },
]
const social = [
  { label: 'LinkedIn', href: '#', icon: 'mdi:linkedin' },
  { label: 'GitHub', href: '#', icon: 'mdi:github' },
  { label: 'YouTube', href: '#', icon: 'mdi:youtube' },
  { label: 'Instagram', href: '#', icon: 'mdi:instagram' },
]
const emit = defineEmits<{ subscribe: [email: string] }>()
</script>

<template>
  <!-- without an action the block emits subscribe with the e-mail -->
  <OcBlockSiteFooter variant="dark" about="News about new blocks and components, once a month."
    :newsletter="{ placeholder: 'info@company1.example', button: 'Subscribe' }" :social="social" :columns="columns"
    copyright="© 2026 Company 1. All rights reserved." credit="Built with OmniaCSS" @subscribe="(email) => emit('subscribe', email)">
    <template #brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</template>
  </OcBlockSiteFooter>
</template>
```

Blade:

```blade
<x-oc::block.site-footer variant="dark" about="News about new blocks and components, once a month."
    :newsletter="['action' => route('newsletter.subscribe'), 'placeholder' => 'info@company1.example', 'button' => 'Subscribe', 'id' => 'ft-mail']"
    :social="[
        ['label' => 'LinkedIn', 'href' => '#', 'icon' => 'mdi:linkedin'],
        ['label' => 'GitHub', 'href' => '#', 'icon' => 'mdi:github'],
        ['label' => 'YouTube', 'href' => '#', 'icon' => 'mdi:youtube'],
        ['label' => 'Instagram', 'href' => '#', 'icon' => 'mdi:instagram'],
    ]"
    :columns="[
        ['title' => 'Product', 'links' => [['label' => 'Features', 'href' => '#'], ['label' => 'Pricing', 'href' => '#'], ['label' => 'Changelog', 'href' => '#']]],
        ['title' => 'Company', 'links' => [['label' => 'About', 'href' => '#'], ['label' => 'Careers', 'href' => '#'], ['label' => 'Contact', 'href' => '#']]],
        ['title' => 'Legal', 'links' => [['label' => 'Privacy', 'href' => '#'], ['label' => 'Terms', 'href' => '#'], ['label' => 'Cookies', 'href' => '#']]],
    ]"
    copyright="© 2026 Company 1. All rights reserved." credit="Built with OmniaCSS">
    <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
</x-oc::block.site-footer>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class SiteFooterNewsletter extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    public bool $subscribed = false;

    public function subscribe(): void
    {
        $this->validate();
        // store $this->email in your mailing list here
        $this->subscribed = true;
        $this->reset('email');
    }

    public function render()
    {
        return view('livewire.site-footer-newsletter');
    }
}

{{-- resources/views/livewire/site-footer-newsletter.blade.php --}}
<div>
    <x-oc::block.site-footer variant="dark"
        :about="$subscribed ? 'Thanks: the next letter is on its way to you.' : 'News about new blocks and components, once a month.'"
        :newsletter="['placeholder' => 'info@company1.example', 'button' => 'Subscribe', 'id' => 'ft-mail', 'attributes' => ['wire:submit' => 'subscribe'], 'inputAttributes' => ['wire:model' => 'email']]"
        :social="[
            ['label' => 'LinkedIn', 'href' => '#', 'icon' => 'mdi:linkedin'],
            ['label' => 'GitHub', 'href' => '#', 'icon' => 'mdi:github'],
            ['label' => 'YouTube', 'href' => '#', 'icon' => 'mdi:youtube'],
            ['label' => 'Instagram', 'href' => '#', 'icon' => 'mdi:instagram'],
        ]"
        :columns="[
            ['title' => 'Product', 'links' => [['label' => 'Features', 'href' => '/features'], ['label' => 'Pricing', 'href' => '/pricing'], ['label' => 'Changelog', 'href' => '/changelog']]],
            ['title' => 'Company', 'links' => [['label' => 'About', 'href' => '/about'], ['label' => 'Careers', 'href' => '/careers'], ['label' => 'Contact', 'href' => '/contact']]],
            ['title' => 'Legal', 'links' => [['label' => 'Privacy', 'href' => '/privacy'], ['label' => 'Terms', 'href' => '/terms'], ['label' => 'Cookies', 'href' => '/cookies']]],
        ]"
        copyright="© 2026 Company 1. All rights reserved." credit="Built with OmniaCSS">
        <x-slot:brand><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">&#9670;</span>Company 1</x-slot:brand>
    </x-oc::block.site-footer>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:github mdi:instagram mdi:linkedin mdi:youtube --out icons.blood
pub fn example() -> html.Html {
    html"""
                <div class="oc-block-stage">
    <footer class="oc-site-footer oc-site-footer--dark">
      <div class="oc-container">
        <div class="oc-site-footer__grid">
          <div class="oc-site-footer__about">
            <a class="oc-site-header__brand" href="#"><span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">◆</span>Company 1</a>
            <p>News about new blocks and components, once a month.</p>
            <form class="oc-site-footer__signup" onsubmit="event.preventDefault()"><label class="oc-visually-hidden" for="ft-mail">E-mail</label><input class="oc-input" id="ft-mail" type="email" placeholder="info@company1.example" autocomplete="email" required><button class="oc-btn" type="submit">Subscribe</button></form>
            <div class="m-block-start-1.2"><ul class="oc-site-footer__social" aria-label="Social media"><li><a href="#" aria-label="LinkedIn">${my_app.icons.webicon("mdi:linkedin")}</a></li><li><a href="#" aria-label="GitHub">${my_app.icons.webicon("mdi:github")}</a></li><li><a href="#" aria-label="YouTube">${my_app.icons.webicon("mdi:youtube")}</a></li><li><a href="#" aria-label="Instagram">${my_app.icons.webicon("mdi:instagram")}</a></li></ul></div>
          </div>
          <div><h2 class="oc-site-footer__title">Product</h2><ul class="oc-site-footer__list"><li><a href="#">Features</a></li><li><a href="#">Pricing</a></li><li><a href="#">Changelog</a></li></ul></div>
          <div><h2 class="oc-site-footer__title">Company</h2><ul class="oc-site-footer__list"><li><a href="#">About</a></li><li><a href="#">Careers</a></li><li><a href="#">Contact</a></li></ul></div>
          <div><h2 class="oc-site-footer__title">Legal</h2><ul class="oc-site-footer__list"><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li><li><a href="#">Cookies</a></li></ul></div>
        </div>
        <div class="oc-site-footer__bottom"><span>© 2026 Company 1. All rights reserved.</span><span>Built with OmniaCSS</span></div>
      </div>
    </footer>
                </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add site-footer
# React, Vue and Blade
npx omniaui add site-footer -f react
npx omniaui add site-footer -f vue
npx omniaui add site-footer -f blade
```

## Reference

Styles live in `packages/ui/src/showcase.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-site-footer` | Footer with top border and soft gradient |
| `.oc-site-footer__grid` | Brand column + link columns (`--oc-footer-cols`) |
| `.oc-site-footer__title` | Column heading |
| `.oc-site-footer__list` | Link list (also on address) |
| `.oc-site-footer__bottom` | Copyright bar |
| `--oc-footer-cols` / `--oc-footer-cols-md` | Columns of the grid (`1.6fr repeat(3, 1fr)`) and their number when the footer is narrower than 66rem (3; the about column spans the row) |
| `--oc-footer-bg` / `--oc-footer-bottom-color` | Background of the footer and text color of the bottom bar |
| `.oc-site-footer__subtitle` | A second title further down in a column |
| `.oc-site-footer__about p` | Text under the logo (1rem above, max 22rem); a single link under it (a social profile) goes in a `<p>` too, so it gets the same spacing |
| `.oc-site-footer__legal` / `__build` | Legal links in the bottom bar and the build number (tabular figures) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockSiteFooter } from "@birdycom/omniaui-react";
<BlockSiteFooter />
<!-- Vue -->
import { OcBlockSiteFooter } from "@birdycom/omniaui-vue";
<OcBlockSiteFooter />
<!-- Laravel Blade -->
<x-oc::block.site-footer />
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
| `packages/blocks/blocks/site-footer.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockSiteFooter.tsx` / `packages/vue/src/blocks/OcBlockSiteFooter.vue` | Wrappers |
| `resources/views/components/block/site-footer.blade.php` | Laravel: `<x-oc::block.site-footer>` |
