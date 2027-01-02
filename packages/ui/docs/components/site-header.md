# Site header

Source: https://omniaui.eu/ui/components/site-header (version 0.19.11)

**Site header** with brand, navigation and actions, in several styles: pill or plain links, centred, dark or brand colour, floating, with a strip above. For a marketing header with a mega menu or glass see the [Site header block](https://omniaui.eu/ui/blocks/site-header). With search and actions (for example the [theme switch](./theme-switch.md)). This is the bar at the top of every OmniaCSS page: `.oc-topbar` contains the brand, a `.oc-navmenu.oc-navmenu--site` and an actions slot. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/site-header.html`.

### Default

Brand with a logo tile, the pill menu and the actions (an icon button and a call to action). The brand keeps room before the menu.

#### Site header - default

HTML:

```html
<header class="oc-topbar oc-topbar--collapsible">
  <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true"><iconify-icon icon="mdi:lightning-bolt"></iconify-icon></span>Company 1</a>
  <input type="checkbox" id="oc-topbar-default" class="oc-topbar-toggle" aria-label="Toggle menu">
  <label class="oc-topbar-burger" for="oc-topbar-default" aria-hidden="true">☰</label>
  <nav class="oc-topbar-nav" aria-label="Main">
    <ul class="oc-navmenu oc-navmenu--site">
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
      <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
      <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
      <li><a class="oc-navmenu-link" href="#">About</a></li>
    </ul>
  </nav>
  <div class="oc-topbar-actions"><a class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" href="#" aria-label="Sign in"><iconify-icon icon="mdi:account-circle-outline" aria-hidden="true"></iconify-icon></a><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
</header>
```

React:

```tsx
import { ButtonLink, Topbar, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Topbar
      brand="Company 1"
      logo="mdi:lightning-bolt"
      links={[
        { label: "Product", href: "#", current: true },
        { label: "Solutions", href: "#" },
        { label: "Pricing", href: "#" },
        { label: "About", href: "#" },
      ]}
      actions={<><ButtonLink variant="ghost" icon size="sm" href="#" aria-label="Sign in"><Webicon name="mdi:account-circle-outline" /></ButtonLink><ButtonLink size="sm" href="#">Get started</ButtonLink></>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcTopbar, OcWebicon } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#', current: true },
  { label: 'Solutions', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'About', href: '#' },
]
</script>

<template>
  <OcTopbar brand="Company 1" logo="mdi:lightning-bolt" :links="links">
    <template #actions><OcButton variant="ghost" icon size="sm" href="#" aria-label="Sign in"><OcWebicon name="mdi:account-circle-outline" /></OcButton><OcButton size="sm" href="#">Get started</OcButton></template>
  </OcTopbar>
</template>
```

Blade:

```blade
<x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" id="oc-topbar-default" :links="[['label' => 'Product', 'href' => '#', 'current' => true], ['label' => 'Solutions', 'href' => '#'], ['label' => 'Pricing', 'href' => '#'], ['label' => 'About', 'href' => '#']]">
    <x-slot:actions><x-oc::button variant="ghost" icon size="sm" href="#" aria-label="Sign in"><x-oc::webicon name="mdi:account-circle-outline" /></x-oc::button><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
</x-oc::topbar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderDefault extends Component
{
    public string $page = 'Product';

    /** @var array<string, string> */
    public array $pages = [
        'Product' => '/product',
        'Solutions' => '/solutions',
        'Pricing' => '/pricing',
        'About' => '/about',
    ];

    /** The menu of the topbar; the open page gets aria-current. */
    public function links(): array
    {
        return [
            ...collect($this->pages)->map(fn (string $href, string $label) => ['label' => $label, 'href' => $href, 'current' => $label === $this->page])->values()->all(),
        ];
    }

    public function render()
    {
        return view('livewire.site-header-default');
    }
}

{{-- resources/views/livewire/site-header-default.blade.php --}}
<div>
    <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" id="oc-topbar-default" :links="$this->links()">
        <x-slot:actions><x-oc::button variant="ghost" icon size="sm" href="#" aria-label="Sign in"><x-oc::webicon name="mdi:account-circle-outline" /></x-oc::button><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
    </x-oc::topbar>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:account-circle-outline mdi:lightning-bolt --out icons.blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-topbar oc-topbar--collapsible">
      <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true">${my_app.icons.webicon("mdi:lightning-bolt")}</span>Company 1</a>
      <input type="checkbox" id="oc-topbar-default" class="oc-topbar-toggle" aria-label="Toggle menu">
      <label class="oc-topbar-burger" for="oc-topbar-default" aria-hidden="true">☰</label>
      <nav class="oc-topbar-nav" aria-label="Main">
        <ul class="oc-navmenu oc-navmenu--site">
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
          <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
          <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
          <li><a class="oc-navmenu-link" href="#">About</a></li>
        </ul>
      </nav>
      <div class="oc-topbar-actions"><a class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" href="#" aria-label="Sign in">${my_app.icons.webicon("mdi:account-circle-outline")}</a><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
    </header>
    """
}
```

### Centred menu, plain links

`--center` puts the menu in the middle, `--plain` drops the pill frames and underlines the current page.

#### Site header - centred menu, plain links

HTML:

```html
<header class="oc-topbar oc-topbar--collapsible oc-topbar--center oc-topbar--plain">
  <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true"><iconify-icon icon="mdi:lightning-bolt"></iconify-icon></span>Company 1</a>
  <input type="checkbox" id="oc-topbar-center" class="oc-topbar-toggle" aria-label="Toggle menu">
  <label class="oc-topbar-burger" for="oc-topbar-center" aria-hidden="true">☰</label>
  <nav class="oc-topbar-nav" aria-label="Main">
    <ul class="oc-navmenu oc-navmenu--site">
      <li><a class="oc-navmenu-link" href="#">Product</a></li>
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Solutions</a></li>
      <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
      <li><a class="oc-navmenu-link" href="#">About</a></li>
    </ul>
  </nav>
  <div class="oc-topbar-actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
</header>
```

React:

```tsx
import { ButtonLink, Topbar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Topbar
      brand="Company 1"
      logo="mdi:lightning-bolt"
      center
      plain
      links={[
        { label: "Product", href: "#" },
        { label: "Solutions", href: "#", current: true },
        { label: "Pricing", href: "#" },
        { label: "About", href: "#" },
      ]}
      actions={<ButtonLink size="sm" href="#">Get started</ButtonLink>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcTopbar } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#' },
  { label: 'Solutions', href: '#', current: true },
  { label: 'Pricing', href: '#' },
  { label: 'About', href: '#' },
]
</script>

<template>
  <OcTopbar brand="Company 1" logo="mdi:lightning-bolt" center plain :links="links">
    <template #actions><OcButton size="sm" href="#">Get started</OcButton></template>
  </OcTopbar>
</template>
```

Blade:

```blade
<x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" center plain id="oc-topbar-center" :links="[['label' => 'Product', 'href' => '#'], ['label' => 'Solutions', 'href' => '#', 'current' => true], ['label' => 'Pricing', 'href' => '#'], ['label' => 'About', 'href' => '#']]">
    <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
</x-oc::topbar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderCentredPlain extends Component
{
    public string $page = 'Solutions';

    /** @var array<string, string> */
    public array $pages = [
        'Product' => '/product',
        'Solutions' => '/solutions',
        'Pricing' => '/pricing',
        'About' => '/about',
    ];

    /** The menu of the topbar; the open page gets aria-current. */
    public function links(): array
    {
        return [
            ...collect($this->pages)->map(fn (string $href, string $label) => ['label' => $label, 'href' => $href, 'current' => $label === $this->page])->values()->all(),
        ];
    }

    public function render()
    {
        return view('livewire.site-header-centred-plain');
    }
}

{{-- resources/views/livewire/site-header-centred-plain.blade.php --}}
<div>
    <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" center plain id="oc-topbar-center" :links="$this->links()">
        <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
    </x-oc::topbar>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:lightning-bolt --out icons.blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-topbar oc-topbar--collapsible oc-topbar--center oc-topbar--plain">
      <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true">${my_app.icons.webicon("mdi:lightning-bolt")}</span>Company 1</a>
      <input type="checkbox" id="oc-topbar-center" class="oc-topbar-toggle" aria-label="Toggle menu">
      <label class="oc-topbar-burger" for="oc-topbar-center" aria-hidden="true">☰</label>
      <nav class="oc-topbar-nav" aria-label="Main">
        <ul class="oc-navmenu oc-navmenu--site">
          <li><a class="oc-navmenu-link" href="#">Product</a></li>
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Solutions</a></li>
          <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
          <li><a class="oc-navmenu-link" href="#">About</a></li>
        </ul>
      </nav>
      <div class="oc-topbar-actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
    </header>
    """
}
```

### With a strip above

`.oc-topbar-strip`: a small row above the bar for contact details, language or the account.

#### Site header - with a strip above

HTML:

```html
<div class="w-full">
<div class="oc-topbar-strip"><span><a href="#">info@company1.example</a><a href="#">+32 012 34 56 71</a></span><span><a href="#">NL</a><a href="#" aria-current="true">EN</a><a href="#">Sign in</a></span></div>
<header class="oc-topbar oc-topbar--collapsible oc-topbar--plain">
  <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true"><iconify-icon icon="mdi:lightning-bolt"></iconify-icon></span>Company 1</a>
  <input type="checkbox" id="oc-topbar-strip" class="oc-topbar-toggle" aria-label="Toggle menu">
  <label class="oc-topbar-burger" for="oc-topbar-strip" aria-hidden="true">☰</label>
  <nav class="oc-topbar-nav" aria-label="Main">
    <ul class="oc-navmenu oc-navmenu--site">
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
      <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
      <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
      <li><a class="oc-navmenu-link" href="#">About</a></li>
    </ul>
  </nav>
  <div class="oc-topbar-actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
</header>
</div>
```

React:

```tsx
import { ButtonLink, Topbar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="w-full">
      <Topbar
        brand="Company 1"
        logo="mdi:lightning-bolt"
        plain
        links={[
          { label: "Product", href: "#", current: true },
          { label: "Solutions", href: "#" },
          { label: "Pricing", href: "#" },
          { label: "About", href: "#" },
        ]}
        strip={<><span><a href="#">info@company1.example</a><a href="#">+32 012 34 56 71</a></span><span><a href="#">NL</a><a href="#" aria-current="true">EN</a><a href="#">Sign in</a></span></>}
        actions={<ButtonLink size="sm" href="#">Get started</ButtonLink>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcTopbar } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#', current: true },
  { label: 'Solutions', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'About', href: '#' },
]
</script>

<template>
  <div class="w-full">
    <OcTopbar brand="Company 1" logo="mdi:lightning-bolt" plain :links="links">
      <template #strip><span><a href="#">info@company1.example</a><a href="#">+32 012 34 56 71</a></span><span><a href="#">NL</a><a href="#" aria-current="true">EN</a><a href="#">Sign in</a></span></template>
      <template #actions><OcButton size="sm" href="#">Get started</OcButton></template>
    </OcTopbar>
  </div>
</template>
```

Blade:

```blade
<div class="w-full">
    <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" plain id="oc-topbar-strip" :links="[['label' => 'Product', 'href' => '#', 'current' => true], ['label' => 'Solutions', 'href' => '#'], ['label' => 'Pricing', 'href' => '#'], ['label' => 'About', 'href' => '#']]">
        <x-slot:strip><span><a href="#">info@company1.example</a><a href="#">+32 012 34 56 71</a></span><span><a href="#">NL</a><a href="#" aria-current="true">EN</a><a href="#">Sign in</a></span></x-slot:strip>
        <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
    </x-oc::topbar>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderWithStrip extends Component
{
    public string $page = 'Product';

    /** @var array<string, string> */
    public array $pages = [
        'Product' => '/product',
        'Solutions' => '/solutions',
        'Pricing' => '/pricing',
        'About' => '/about',
    ];

    /** The menu of the topbar; the open page gets aria-current. */
    public function links(): array
    {
        return [
            ...collect($this->pages)->map(fn (string $href, string $label) => ['label' => $label, 'href' => $href, 'current' => $label === $this->page])->values()->all(),
        ];
    }

    public function render()
    {
        return view('livewire.site-header-with-strip');
    }
}

{{-- resources/views/livewire/site-header-with-strip.blade.php --}}
<div>
    <div class="w-full">
        <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" plain id="oc-topbar-strip" :links="$this->links()">
            <x-slot:strip><span><a href="#">info@company1.example</a><a href="#">+32 012 34 56 71</a></span><span><a href="#">NL</a><a href="#" aria-current="true">EN</a><a href="#">Sign in</a></span></x-slot:strip>
            <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
        </x-oc::topbar>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:lightning-bolt --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="w-full">
    <div class="oc-topbar-strip"><span><a href="#">info@company1.example</a><a href="#">+32 012 34 56 71</a></span><span><a href="#">NL</a><a href="#" aria-current="true">EN</a><a href="#">Sign in</a></span></div>
    <header class="oc-topbar oc-topbar--collapsible oc-topbar--plain">
      <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true">${my_app.icons.webicon("mdi:lightning-bolt")}</span>Company 1</a>
      <input type="checkbox" id="oc-topbar-strip" class="oc-topbar-toggle" aria-label="Toggle menu">
      <label class="oc-topbar-burger" for="oc-topbar-strip" aria-hidden="true">☰</label>
      <nav class="oc-topbar-nav" aria-label="Main">
        <ul class="oc-navmenu oc-navmenu--site">
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
          <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
          <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
          <li><a class="oc-navmenu-link" href="#">About</a></li>
        </ul>
      </nav>
      <div class="oc-topbar-actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
    </header>
    </div>
    """
}
```

### Dark and brand colour

`--dark` and `--brand` (the accent gradient; pick one with `.oc-accent--*`): light text, links as soft pills.

#### Site header - dark and brand colour

HTML:

```html
<div class="grid gap-1 w-full">
<header class="oc-topbar oc-topbar--collapsible oc-topbar--dark">
  <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true"><iconify-icon icon="mdi:lightning-bolt"></iconify-icon></span>Company 1</a>
  <input type="checkbox" id="oc-topbar-dark" class="oc-topbar-toggle" aria-label="Toggle menu">
  <label class="oc-topbar-burger" for="oc-topbar-dark" aria-hidden="true">☰</label>
  <nav class="oc-topbar-nav" aria-label="Main">
    <ul class="oc-navmenu oc-navmenu--site">
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
      <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
      <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
      <li><a class="oc-navmenu-link" href="#">About</a></li>
    </ul>
  </nav>
  <div class="oc-topbar-actions"><a class="oc-btn oc-btn--secondary oc-btn--sm" href="#">Contact</a></div>
</header>
<header class="oc-topbar oc-topbar--collapsible oc-topbar--brand oc-accent--violet">
  <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true"><iconify-icon icon="mdi:lightning-bolt"></iconify-icon></span>Company 1</a>
  <input type="checkbox" id="oc-topbar-brand" class="oc-topbar-toggle" aria-label="Toggle menu">
  <label class="oc-topbar-burger" for="oc-topbar-brand" aria-hidden="true">☰</label>
  <nav class="oc-topbar-nav" aria-label="Main">
    <ul class="oc-navmenu oc-navmenu--site">
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
      <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
      <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
      <li><a class="oc-navmenu-link" href="#">About</a></li>
    </ul>
  </nav>
  <div class="oc-topbar-actions"><a class="oc-btn oc-btn--secondary oc-btn--sm" href="#">Try for free</a></div>
</header>
</div>
```

React:

```tsx
import { ButtonLink, Topbar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="grid gap-1 w-full">
      <Topbar
        brand="Company 1"
        logo="mdi:lightning-bolt"
        variant="dark"
        links={[
          { label: "Product", href: "#", current: true },
          { label: "Solutions", href: "#" },
          { label: "Pricing", href: "#" },
          { label: "About", href: "#" },
        ]}
        actions={<ButtonLink variant="secondary" size="sm" href="#">Contact</ButtonLink>}
      />
      <Topbar
        brand="Company 1"
        logo="mdi:lightning-bolt"
        variant="brand"
        className="oc-accent--violet"
        links={[
          { label: "Product", href: "#", current: true },
          { label: "Solutions", href: "#" },
          { label: "Pricing", href: "#" },
          { label: "About", href: "#" },
        ]}
        actions={<ButtonLink variant="secondary" size="sm" href="#">Try for free</ButtonLink>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcTopbar } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#', current: true },
  { label: 'Solutions', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'About', href: '#' },
]
</script>

<template>
  <div class="grid gap-1 w-full">
    <OcTopbar brand="Company 1" logo="mdi:lightning-bolt" variant="dark" :links="links">
      <template #actions><OcButton variant="secondary" size="sm" href="#">Contact</OcButton></template>
    </OcTopbar>
    <OcTopbar brand="Company 1" logo="mdi:lightning-bolt" variant="brand" class="oc-accent--violet" :links="links">
      <template #actions><OcButton variant="secondary" size="sm" href="#">Try for free</OcButton></template>
    </OcTopbar>
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-1 w-full">
    <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" variant="dark" id="oc-topbar-dark" :links="[['label' => 'Product', 'href' => '#', 'current' => true], ['label' => 'Solutions', 'href' => '#'], ['label' => 'Pricing', 'href' => '#'], ['label' => 'About', 'href' => '#']]">
        <x-slot:actions><x-oc::button variant="secondary" size="sm" href="#">Contact</x-oc::button></x-slot:actions>
    </x-oc::topbar>
    <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" variant="brand" class="oc-accent--violet" id="oc-topbar-brand" :links="[['label' => 'Product', 'href' => '#', 'current' => true], ['label' => 'Solutions', 'href' => '#'], ['label' => 'Pricing', 'href' => '#'], ['label' => 'About', 'href' => '#']]">
        <x-slot:actions><x-oc::button variant="secondary" size="sm" href="#">Try for free</x-oc::button></x-slot:actions>
    </x-oc::topbar>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderDarkAndBrand extends Component
{
    public string $page = 'Product';

    /** @var array<string, string> */
    public array $pages = [
        'Product' => '/product',
        'Solutions' => '/solutions',
        'Pricing' => '/pricing',
        'About' => '/about',
    ];

    /** The menu of the topbar; the open page gets aria-current. */
    public function links(): array
    {
        return [
            ...collect($this->pages)->map(fn (string $href, string $label) => ['label' => $label, 'href' => $href, 'current' => $label === $this->page])->values()->all(),
        ];
    }

    public function render()
    {
        return view('livewire.site-header-dark-and-brand');
    }
}

{{-- resources/views/livewire/site-header-dark-and-brand.blade.php --}}
<div>
    <div class="grid gap-1 w-full">
        <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" variant="dark" id="oc-topbar-dark" :links="$this->links()">
            <x-slot:actions><x-oc::button variant="secondary" size="sm" href="#">Contact</x-oc::button></x-slot:actions>
        </x-oc::topbar>
        <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" variant="brand" class="oc-accent--violet" id="oc-topbar-brand" :links="$this->links()">
            <x-slot:actions><x-oc::button variant="secondary" size="sm" href="#">Try for free</x-oc::button></x-slot:actions>
        </x-oc::topbar>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:lightning-bolt --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 w-full">
    <header class="oc-topbar oc-topbar--collapsible oc-topbar--dark">
      <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true">${my_app.icons.webicon("mdi:lightning-bolt")}</span>Company 1</a>
      <input type="checkbox" id="oc-topbar-dark" class="oc-topbar-toggle" aria-label="Toggle menu">
      <label class="oc-topbar-burger" for="oc-topbar-dark" aria-hidden="true">☰</label>
      <nav class="oc-topbar-nav" aria-label="Main">
        <ul class="oc-navmenu oc-navmenu--site">
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
          <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
          <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
          <li><a class="oc-navmenu-link" href="#">About</a></li>
        </ul>
      </nav>
      <div class="oc-topbar-actions"><a class="oc-btn oc-btn--secondary oc-btn--sm" href="#">Contact</a></div>
    </header>
    <header class="oc-topbar oc-topbar--collapsible oc-topbar--brand oc-accent--violet">
      <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true">${my_app.icons.webicon("mdi:lightning-bolt")}</span>Company 1</a>
      <input type="checkbox" id="oc-topbar-brand" class="oc-topbar-toggle" aria-label="Toggle menu">
      <label class="oc-topbar-burger" for="oc-topbar-brand" aria-hidden="true">☰</label>
      <nav class="oc-topbar-nav" aria-label="Main">
        <ul class="oc-navmenu oc-navmenu--site">
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
          <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
          <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
          <li><a class="oc-navmenu-link" href="#">About</a></li>
        </ul>
      </nav>
      <div class="oc-topbar-actions"><a class="oc-btn oc-btn--secondary oc-btn--sm" href="#">Try for free</a></div>
    </header>
    </div>
    """
}
```

### Floating

`--floating`: a rounded bar with room around it and a soft shadow, for over a hero or a photo.

#### Site header - floating

HTML:

```html
<div class="w-full p-1 rounded-lg oc-demo-bg--sky">
<header class="oc-topbar oc-topbar--collapsible oc-topbar--floating oc-topbar--plain">
  <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true"><iconify-icon icon="mdi:lightning-bolt"></iconify-icon></span>Company 1</a>
  <input type="checkbox" id="oc-topbar-floating" class="oc-topbar-toggle" aria-label="Toggle menu">
  <label class="oc-topbar-burger" for="oc-topbar-floating" aria-hidden="true">☰</label>
  <nav class="oc-topbar-nav" aria-label="Main">
    <ul class="oc-navmenu oc-navmenu--site">
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
      <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
      <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
      <li><a class="oc-navmenu-link" href="#">About</a></li>
    </ul>
  </nav>
  <div class="oc-topbar-actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
</header>
</div>
```

React:

```tsx
import { ButtonLink, Topbar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="w-full p-1 rounded-lg oc-demo-bg--sky">
      <Topbar
        brand="Company 1"
        logo="mdi:lightning-bolt"
        variant="floating"
        plain
        links={[
          { label: "Product", href: "#", current: true },
          { label: "Solutions", href: "#" },
          { label: "Pricing", href: "#" },
          { label: "About", href: "#" },
        ]}
        actions={<ButtonLink size="sm" href="#">Get started</ButtonLink>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcTopbar } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Product', href: '#', current: true },
  { label: 'Solutions', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'About', href: '#' },
]
</script>

<template>
  <div class="w-full p-1 rounded-lg oc-demo-bg--sky">
    <OcTopbar brand="Company 1" logo="mdi:lightning-bolt" variant="floating" plain :links="links">
      <template #actions><OcButton size="sm" href="#">Get started</OcButton></template>
    </OcTopbar>
  </div>
</template>
```

Blade:

```blade
<div class="w-full p-1 rounded-lg oc-demo-bg--sky">
    <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" variant="floating" plain id="oc-topbar-floating" :links="[['label' => 'Product', 'href' => '#', 'current' => true], ['label' => 'Solutions', 'href' => '#'], ['label' => 'Pricing', 'href' => '#'], ['label' => 'About', 'href' => '#']]">
        <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
    </x-oc::topbar>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderFloating extends Component
{
    public string $page = 'Product';

    /** @var array<string, string> */
    public array $pages = [
        'Product' => '/product',
        'Solutions' => '/solutions',
        'Pricing' => '/pricing',
        'About' => '/about',
    ];

    /** The menu of the topbar; the open page gets aria-current. */
    public function links(): array
    {
        return [
            ...collect($this->pages)->map(fn (string $href, string $label) => ['label' => $label, 'href' => $href, 'current' => $label === $this->page])->values()->all(),
        ];
    }

    public function render()
    {
        return view('livewire.site-header-floating');
    }
}

{{-- resources/views/livewire/site-header-floating.blade.php --}}
<div>
    <div class="w-full p-1 rounded-lg oc-demo-bg--sky">
        <x-oc::topbar brand="Company 1" logo="mdi:lightning-bolt" variant="floating" plain id="oc-topbar-floating" :links="$this->links()">
            <x-slot:actions><x-oc::button size="sm" href="#">Get started</x-oc::button></x-slot:actions>
        </x-oc::topbar>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:lightning-bolt --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="w-full p-1 rounded-lg oc-demo-bg--sky">
    <header class="oc-topbar oc-topbar--collapsible oc-topbar--floating oc-topbar--plain">
      <a class="oc-topbar-brand" href="#"><span class="oc-topbar-logo" aria-hidden="true">${my_app.icons.webicon("mdi:lightning-bolt")}</span>Company 1</a>
      <input type="checkbox" id="oc-topbar-floating" class="oc-topbar-toggle" aria-label="Toggle menu">
      <label class="oc-topbar-burger" for="oc-topbar-floating" aria-hidden="true">☰</label>
      <nav class="oc-topbar-nav" aria-label="Main">
        <ul class="oc-navmenu oc-navmenu--site">
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Product</a></li>
          <li><a class="oc-navmenu-link" href="#">Solutions</a></li>
          <li><a class="oc-navmenu-link" href="#">Pricing</a></li>
          <li><a class="oc-navmenu-link" href="#">About</a></li>
        </ul>
      </nav>
      <div class="oc-topbar-actions"><a class="oc-btn oc-btn--sm" href="#">Get started</a></div>
    </header>
    </div>
    """
}
```

### With an icon link and the theme switch

The bar of the OmniaCSS pages: the pill menu, an icon link and the [theme switch](./theme-switch.md) in the actions slot.

#### Site header - docs

HTML:

```html
<header class="oc-topbar oc-topbar--collapsible">
  <a class="oc-topbar-brand" href="#">OmniaCSS <span class="oc-badge-version">v1</span></a>
  <input type="checkbox" id="oc-topbar-demo" class="oc-topbar-toggle" aria-label="Toggle menu">
  <label class="oc-topbar-burger" for="oc-topbar-demo" aria-hidden="true">☰</label>
  <nav class="oc-topbar-nav" aria-label="Main">
    <ul class="oc-navmenu oc-navmenu--site">
      <li><a class="oc-navmenu-link" href="#">Home</a></li>
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Docs</a></li>
      <li><a class="oc-navmenu-link" href="#">Components</a></li>
      <li><a class="oc-navmenu-link" href="#">Blocks</a></li>
      <li><a class="oc-navmenu-link" href="#" aria-label="GitHub"><svg class="oc-navmenu-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z" /></svg></a></li>
    </ul>
  </nav>
  <div class="oc-topbar-actions">
    <fieldset class="oc-theme-switch" aria-label="Color theme">
      <label><input type="radio" name="oc-topbar-theme" value="system" checked> System</label>
      <label><input type="radio" name="oc-topbar-theme" value="light"> Light</label>
      <label><input type="radio" name="oc-topbar-theme" value="dark"> Dark</label>
    </fieldset>
  </div>
</header>
```

React:

```tsx
import { ThemeSwitch, Topbar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Topbar
      brand={<>OmniaCSS <span className="oc-badge-version">v1</span></>}
      links={[
        { label: "Home", href: "#" },
        { label: "Docs", href: "#", current: true },
        { label: "Components", href: "#" },
        { label: "Blocks", href: "#" },
        { label: "GitHub", href: "#", icon: "mdi:github" },
      ]}
      actions={<ThemeSwitch name="oc-topbar-theme" defaultValue="system" />}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcThemeSwitch, OcTopbar } from '@birdycom/omniaui-vue'

const links = [
  { label: 'Home', href: '#' },
  { label: 'Docs', href: '#', current: true },
  { label: 'Components', href: '#' },
  { label: 'Blocks', href: '#' },
  { label: 'GitHub', href: '#', icon: 'mdi:github' },
]
</script>

<template>
  <OcTopbar :links="links">
    <template #brand>OmniaCSS <span class="oc-badge-version">v1</span></template>
    <template #actions><OcThemeSwitch name="oc-topbar-theme" /></template>
  </OcTopbar>
</template>
```

Blade:

```blade
<x-oc::topbar id="oc-topbar-demo" :links="[['label' => 'Home', 'href' => '#'], ['label' => 'Docs', 'href' => '#', 'current' => true], ['label' => 'Components', 'href' => '#'], ['label' => 'Blocks', 'href' => '#'], ['label' => 'GitHub', 'href' => '#', 'icon' => 'mdi:github']]">
    <x-slot:brand>OmniaCSS <span class="oc-badge-version">v1</span></x-slot:brand>
    <x-slot:actions><x-oc::theme-switch name="oc-topbar-theme" value="system" /></x-slot:actions>
</x-oc::topbar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteHeaderDocs extends Component
{
    public string $page = 'Docs';

    /** @var array<string, string> */
    public array $pages = [
        'Home' => '/home',
        'Docs' => '/docs',
        'Components' => '/components',
        'Blocks' => '/blocks',
    ];

    /** The menu of the topbar; the open page gets aria-current. */
    public function links(): array
    {
        return [
            ...collect($this->pages)->map(fn (string $href, string $label) => ['label' => $label, 'href' => $href, 'current' => $label === $this->page])->values()->all(),
            ['label' => 'GitHub', 'href' => 'https://github.com/', 'icon' => 'mdi:github'],
        ];
    }

    public function render()
    {
        return view('livewire.site-header-docs');
    }
}

{{-- resources/views/livewire/site-header-docs.blade.php --}}
<div>
    <x-oc::topbar id="oc-topbar-demo" :links="$this->links()">
        <x-slot:brand>OmniaCSS <span class="oc-badge-version">v1</span></x-slot:brand>
        <x-slot:actions><x-oc::theme-switch name="oc-topbar-theme" value="system" /></x-slot:actions>
    </x-oc::topbar>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-topbar oc-topbar--collapsible">
      <a class="oc-topbar-brand" href="#">OmniaCSS <span class="oc-badge-version">v1</span></a>
      <input type="checkbox" id="oc-topbar-demo" class="oc-topbar-toggle" aria-label="Toggle menu">
      <label class="oc-topbar-burger" for="oc-topbar-demo" aria-hidden="true">☰</label>
      <nav class="oc-topbar-nav" aria-label="Main">
        <ul class="oc-navmenu oc-navmenu--site">
          <li><a class="oc-navmenu-link" href="#">Home</a></li>
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Docs</a></li>
          <li><a class="oc-navmenu-link" href="#">Components</a></li>
          <li><a class="oc-navmenu-link" href="#">Blocks</a></li>
          <li><a class="oc-navmenu-link" href="#" aria-label="GitHub"><svg class="oc-navmenu-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z" /></svg></a></li>
        </ul>
      </nav>
      <div class="oc-topbar-actions">
        <fieldset class="oc-theme-switch" aria-label="Color theme">
          <label><input type="radio" name="oc-topbar-theme" value="system" checked> System</label>
          <label><input type="radio" name="oc-topbar-theme" value="light"> Light</label>
          <label><input type="radio" name="oc-topbar-theme" value="dark"> Dark</label>
        </fieldset>
      </div>
    </header>
    """
}
```

## Reference

Styles live in `packages/ui/src/docs-ui.css` and `parts/nav-topbar-variants.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-topbar` | Root `header`. Modifiers: `--fixed`, `--collapsible` |
| `.oc-topbar-brand` | Brand link |
| `.oc-topbar-nav` | Wrapper of the navigation (hidden on mobile when collapsible) |
| `.oc-navmenu--site` | Pill style navigation menu, used inside the bar |
| `.oc-navmenu-icon` | 1.25rem icon for an icon-only link |
| `.oc-topbar-logo` | Logo tile inside the brand (accent gradient; an icon or letters) |
| `--center` / `--plain` | Menu in the middle (from 761px) / links without pill frames, the current one underlined |
| `--dark` / `--brand` | Dark bar / accent gradient bar, light text |
| `--floating` | Rounded bar with margin and a shadow |
| `.oc-topbar-strip` | Small row above the bar (contact, language, account) |
| `.oc-topbar-actions` | Right side slot |
| `.oc-topbar-toggle / .oc-topbar-burger` | Hidden checkbox and its label for the CSS-only mobile menu |

### Anatomy

1. **Bar**`header.oc-topbar`: flex row with a bottom border and a translucent, blurred background (`--ocm-header-bg`). Default height`--ocm-header-height`(60px).
2. **Brand**`a.oc-topbar-brand`: logo or name, usually linking home. A`.oc-badge-version`inside shows the release.
3. **Navigation**`nav.oc-topbar-nav`>`ul.oc-navmenu.oc-navmenu--site`: the pill variant of the[navigation menu](./navmenu.md). The current section has`aria-current="page"`(primary colored border).
4. **Icon link**: put an inline SVG with`.oc-navmenu-icon`in a link and give the link an`aria-label`(GitHub, in the demo).
5. **Actions**`.oc-topbar-actions`: right-aligned slot for the theme switch, a[search](./search.md)field or a sign-in button.

### Variants

- `.oc-topbar--fixed`:`position: fixed`at the top of the viewport (the docs use it on pages with a scrolling content area). Add top padding or margin equal to`--ocm-header-height`to the content below.
- `.oc-topbar--collapsible`: below 760px the navigation is hidden and a burger button toggles it. See below.
- `.oc-navmenu--site`works on its own too, in any toolbar or footer.

Tokens: `--ocm-header-height`, `--ocm-header-bg`, `--ocm-header-border`. They are defined on `:root` by the layout module (`oc-layout-module.css`) and have defaults, so the component also works without it.

### Collapse on mobile with CSS only

The burger is a visually hidden checkbox followed by a `label`. Under 760px `.oc-topbar--collapsible` hides `.oc-topbar-nav`, and `:has(.oc-topbar-toggle:checked)` shows it again as a full-width row below the brand. No JavaScript. Resize your window to see the burger in the demo. Without `--collapsible` the bar just wraps onto two lines on a narrow screen.

```css
.oc-topbar--collapsible .oc-topbar-burger { display: inline-flex; }   /* < 760px */
.oc-topbar--collapsible .oc-topbar-nav { display: none; order: 3; inline-size: 100%; }
.oc-topbar--collapsible:has(.oc-topbar-toggle:checked) .oc-topbar-nav { display: block; }
```

### Accessibility and keyboard

- Use`<header>`for the bar and`<nav aria-label="Main">`for the menu, so both landmarks are found by assistive technology.
- `aria-current="page"`marks the current section; the border color change is not the only cue because it is also announced.
- The burger checkbox is focusable (Spacetoggles it) and shows a focus ring on its label; give it an`aria-label`.
- Icon-only links need an`aria-label`; decorative SVGs get`aria-hidden="true"`.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/site-header.json` (also in the npm package).

### React

#### `<Topbar>`

`.oc-topbar`: site bar with brand, menu (`.oc-navmenu--site`), actions and a burger menu without JavaScript.

| Prop | Type | Description |
| --- | --- | --- |
| `brand` _required_ | `ReactNode` | Brand link text (and other content after the logo). |
| `brandHref` | `string` |  |
| `logo` | `ReactNode` | Logo before the brand text in `.oc-topbar-logo`: a webicon name ("mdi:lightning-bolt") or a node. |
| `links` | `TopbarLink[]` |  |
| `actions` | `ReactNode` | Right zone `.oc-topbar-actions` (buttons, theme switch). |
| `strip` | `ReactNode` | Content of the strip above the bar (`.oc-topbar-strip`), e.g. two spans with links. |
| `variant` | `"dark" \| "brand" \| "floating"` | Colour: `dark`, `brand` (with an `oc-accent--*` class) or `floating` (rounded card). |
| `center` | `boolean` | Menu in the middle (`--center`). |
| `plain` | `boolean` | Plain links without a pill (`--plain`). |
| `fixed` | `boolean` | Fixed to the top of the window (`--fixed`). |
| `collapsible` | `boolean` | Burger menu on narrow screens (checkbox, no JavaScript). Default true. |
| `menuLabel` | `string` | Accessible name of the menu checkbox. |
| `navLabel` | `string` | Accessible name of the nav. |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcTopbar>`

Site bar with brand, menu (.oc-navmenu--site), actions and a burger menu without JavaScript (checkbox). Slots: brand (brand link content after the logo; default `brand`), default (replaces the navmenu inside the nav), actions (.oc-topbar-actions), strip (.oc-topbar-strip above the bar). Attributes go on the header. Classes: .oc-topbar, --collapsible, --dark, --brand, --floating, --center, --plain, --fixed, -brand, -logo, -toggle, -burger, -nav, -actions, -strip, .oc-navmenu, .oc-navmenu--site, .oc-navmenu-link, .oc-navmenu-icon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `string` | — |  |
| `brandHref` | `string` | `'/'` |  |
| `logo` | `string` | — | Webicon name in .oc-topbar-logo ("mdi:lightning-bolt"). |
| `links` | `TopbarLink[]` | `() => []` |  |
| `variant` | `'dark' \| 'brand' \| 'floating'` | — |  |
| `center` | `boolean` | — |  |
| `plain` | `boolean` | — |  |
| `fixed` | `boolean` | — |  |
| `collapsible` | `boolean` | `true` |  |
| `menuLabel` | `string` | `'Toggle menu'` |  |
| `navLabel` | `string` | `'Main'` |  |

| Slot |
| --- |
| `strip` |
| `brand` |
| `default` |
| `actions` |

### Blade

#### `<x-oc::topbar>`

| Prop | Default |
| --- | --- |
| `brand` | `null` |
| `brandHref` | `'/'` |
| `logo` | `null` |
| `links` | `[]` |
| `variant` | `null` |
| `center` | `false` |
| `plain` | `false` |
| `fixed` | `false` |
| `collapsible` | `true` |
| `id` | `null` |
| `menuLabel` | `'Toggle menu'` |
| `navLabel` | `'Main'` |
| `actions` | `null` |
| `strip` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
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
| `packages/ui/snippets/site-header.html` | Copy-paste markup |
