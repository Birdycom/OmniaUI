# App header

Source: https://omniaui.eu/ui/blocks/app-header (version 0.19.10)

A sticky-height header bar: collapse toggle, module navigation (navmenu component), theme switch and a user menu (dropdown). [All blocks](./blocks.md).

## Examples

The top bar of an app: menu button, section links, a light/dark switch and the user avatar on one line. Snippet: `packages/blocks/blocks/app-header.html`.

### App header

#### App header

HTML:

```html
<header class="oc-block-appbar">
  <label class="oc-btn oc-btn--ghost oc-btn--icon oc-tooltip oc-tooltip--bottom" for="oc-appbar-toggle" data-tooltip="Toggle sidebar"><svg data-icon="mdi:menu" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" /></svg><span class="oc-visually-hidden">Toggle sidebar</span></label>
  <nav class="oc-block-appbar-nav" aria-label="Module navigation">
    <ul class="oc-navmenu">
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Contacts</a></li>
      <li><a class="oc-navmenu-link" href="#">Companies</a></li>
      <li><a class="oc-navmenu-link" href="#">Segments</a></li>
    </ul>
  </nav>
  <div class="oc-block-appbar-actions">
    <div class="oc-theme-switch" role="radiogroup" aria-label="Theme">
      <label><input type="radio" name="oc-appbar-theme" value="light"> Light</label>
      <label><input type="radio" name="oc-appbar-theme" value="dark"> Dark</label>
    </div>
    <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" popovertarget="oc-appbar-user" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
    <div class="oc-dropdown-menu" id="oc-appbar-user" popover="">
      <div class="oc-dropdown-label">user1@company1.example</div>
      <a class="oc-dropdown-item" href="#">Profile</a>
      <a class="oc-dropdown-item" href="#">Settings</a>
      <div class="oc-dropdown-separator"></div>
      <a class="oc-dropdown-item" href="#">Log out</a>
    </div>
  </div>
</header>
```

React:

```tsx
import { Avatar, BlockAppHeader, Button, Dropdown, DropdownItem, DropdownLabel, DropdownSeparator, ThemeSwitch } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockAppHeader
      toggleFor="oc-appbar-toggle"
      nav={[
        { label: "Contacts", href: "#", current: true },
        { label: "Companies", href: "#" },
        { label: "Segments", href: "#" },
      ]}
      actions={
        <>
          <ThemeSwitch as="div" modes={["light", "dark"]} name="oc-appbar-theme" aria-label="Theme" />
          {/* renderTrigger: the avatar button opens the user menu */}
          <Dropdown
            id="oc-appbar-user"
            renderTrigger={({ props }) => (
              <Button type="button" variant="ghost" icon aria-label="User menu" {...props}><Avatar size="sm">U1</Avatar></Button>
            )}
          >
            <DropdownLabel>user1@company1.example</DropdownLabel>
            <DropdownItem href="#">Profile</DropdownItem>
            <DropdownItem href="#">Settings</DropdownItem>
            <DropdownSeparator />
            <DropdownItem href="#">Log out</DropdownItem>
          </Dropdown>
        </>
      }
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAvatar, OcBlockAppHeader, OcButton, OcDropdown, OcDropdownItem, OcDropdownLabel, OcDropdownSeparator, OcThemeSwitch } from "@birdycom/omniaui-vue";

const modules = [
  { label: "Contacts", href: "#", current: true },
  { label: "Companies", href: "#" },
  { label: "Segments", href: "#" },
];
</script>

<template>
  <OcBlockAppHeader toggle-for="oc-appbar-toggle" :nav-items="modules">
    <template #actions>
      <OcThemeSwitch as="div" :options="['light', 'dark']" name="oc-appbar-theme" label="Theme" />
      <!-- the trigger slot: the avatar button opens the user menu -->
      <OcDropdown id="oc-appbar-user">
        <template #trigger="{ id }">
          <OcButton variant="ghost" icon :popovertarget="id" aria-label="User menu"><OcAvatar size="sm">U1</OcAvatar></OcButton>
        </template>
        <OcDropdownLabel>user1@company1.example</OcDropdownLabel>
        <OcDropdownItem href="#">Profile</OcDropdownItem>
        <OcDropdownItem href="#">Settings</OcDropdownItem>
        <OcDropdownSeparator />
        <OcDropdownItem href="#">Log out</OcDropdownItem>
      </OcDropdown>
    </template>
  </OcBlockAppHeader>
</template>
```

Blade:

```blade
<x-oc::block.app-header>
    <x-slot:toggle>
        <label class="oc-btn oc-btn--ghost oc-btn--icon oc-tooltip oc-tooltip--bottom" for="oc-appbar-toggle" data-tooltip="Toggle sidebar"><x-oc::webicon name="mdi:menu" /><span class="oc-visually-hidden">Toggle sidebar</span></label>
    </x-slot:toggle>
    {{-- The block puts the nav slot in its own <nav>, so the list goes in as it is --}}
    <x-slot:nav>
        <ul class="oc-navmenu">
            <li><a class="oc-navmenu-link" href="#" aria-current="page">Contacts</a></li>
            <li><a class="oc-navmenu-link" href="#">Companies</a></li>
            <li><a class="oc-navmenu-link" href="#">Segments</a></li>
        </ul>
    </x-slot:nav>
    <x-slot:actions>
        {{-- options: only light and dark --}}
        <x-oc::theme-switch name="oc-appbar-theme" label="Theme" :options="['light', 'dark']" />
        <x-oc::dropdown id="oc-appbar-user" :items="[
            ['group' => 'user1@company1.example'],
            ['label' => 'Profile', 'href' => '#'],
            ['label' => 'Settings', 'href' => '#'],
            ['separator' => true],
            ['label' => 'Log out', 'href' => '#'],
        ]">
            <x-slot:trigger>
                <x-oc::button variant="ghost" icon popovertarget="oc-appbar-user" aria-label="User menu"><x-oc::avatar size="sm">U1</x-oc::avatar></x-oc::button>
            </x-slot:trigger>
        </x-oc::dropdown>
    </x-slot:actions>
</x-oc::block.app-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AppHeader extends Component
{
    public array $modules = [
        ['label' => 'Contacts', 'href' => '#', 'current' => true],
        ['label' => 'Companies', 'href' => '#', 'current' => false],
        ['label' => 'Segments', 'href' => '#', 'current' => false],
    ];

    public string $email = 'user1@company1.example';

    public function logout()
    {
        auth()->logout();

        return redirect('/');
    }

    public function render()
    {
        return view('livewire.app-header');
    }
}

{{-- resources/views/livewire/app-header.blade.php --}}
<x-oc::block.app-header>
    <x-slot:toggle>
        <label class="oc-btn oc-btn--ghost oc-btn--icon oc-tooltip oc-tooltip--bottom" for="oc-appbar-toggle" data-tooltip="Toggle sidebar"><x-oc::webicon name="mdi:menu" /><span class="oc-visually-hidden">Toggle sidebar</span></label>
    </x-slot:toggle>
    <x-slot:nav>
        <ul class="oc-navmenu">
            @foreach ($modules as $module)
                <li><a class="oc-navmenu-link" href="{{ $module['href'] }}" @if ($module['current']) aria-current="page" @endif>{{ $module['label'] }}</a></li>
            @endforeach
        </ul>
    </x-slot:nav>
    <x-slot:actions>
        <x-oc::theme-switch name="oc-appbar-theme" label="Theme" :options="['light', 'dark']" />
        <x-oc::dropdown id="oc-appbar-user" :items="[
            ['group' => $email],
            ['label' => 'Profile', 'href' => '#'],
            ['label' => 'Settings', 'href' => '#'],
            ['separator' => true],
        ]">
            <x-slot:trigger>
                <x-oc::button variant="ghost" icon popovertarget="oc-appbar-user" aria-label="User menu"><x-oc::avatar size="sm">U1</x-oc::avatar></x-oc::button>
            </x-slot:trigger>
            <x-oc::dropdown.item wire:click="logout">Log out</x-oc::dropdown.item>
        </x-oc::dropdown>
    </x-slot:actions>
</x-oc::block.app-header>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-block-appbar">
      <label class="oc-btn oc-btn--ghost oc-btn--icon oc-tooltip oc-tooltip--bottom" for="oc-appbar-toggle" data-tooltip="Toggle sidebar"><svg data-icon="mdi:menu" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" /></svg><span class="oc-visually-hidden">Toggle sidebar</span></label>
      <nav class="oc-block-appbar-nav" aria-label="Module navigation">
        <ul class="oc-navmenu">
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Contacts</a></li>
          <li><a class="oc-navmenu-link" href="#">Companies</a></li>
          <li><a class="oc-navmenu-link" href="#">Segments</a></li>
        </ul>
      </nav>
      <div class="oc-block-appbar-actions">
        <div class="oc-theme-switch" role="radiogroup" aria-label="Theme">
          <label><input type="radio" name="oc-appbar-theme" value="light"> Light</label>
          <label><input type="radio" name="oc-appbar-theme" value="dark"> Dark</label>
        </div>
        <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" popovertarget="oc-appbar-user" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
        <div class="oc-dropdown-menu" id="oc-appbar-user" popover="">
          <div class="oc-dropdown-label">user1@company1.example</div>
          <a class="oc-dropdown-item" href="#">Profile</a>
          <a class="oc-dropdown-item" href="#">Settings</a>
          <div class="oc-dropdown-separator"></div>
          <a class="oc-dropdown-item" href="#">Log out</a>
        </div>
      </div>
    </header>
    """
}
```

### Overflow and search

With many modules the links no longer scroll sideways: with `overflow` the links that do not fit move into a **More** menu at the end of the navigation (a ResizeObserver measures again when the bar gets wider or narrower). When the current page sits in that menu, the More button is marked current too. `moreLabel` sets its text. The `search` slot puts a field between the navigation and the actions. Blade: `:overflow="true"` with the script `oc-nav-overflow.js` (`npx omniaui copy-js nav-overflow`) and `<x-slot:search>`; Vue: `overflow` and `#search`. Make the window narrower to see links move into More.

#### App header - overflow and search

HTML:

```html
<header class="oc-block-appbar">
  <nav class="oc-block-appbar-nav" aria-label="Module navigation" data-oc-nav-overflow="" data-more-label="More">
    <ul class="oc-navmenu">
      <li><a class="oc-navmenu-link" href="#">Contacts</a></li>
      <li><a class="oc-navmenu-link" href="#">Companies</a></li>
      <li><a class="oc-navmenu-link" href="#">Quotes</a></li>
      <li><a class="oc-navmenu-link" href="#">Invoices</a></li>
      <li><a class="oc-navmenu-link" href="#">Products</a></li>
      <li><a class="oc-navmenu-link" href="#">Stock</a></li>
      <li><a class="oc-navmenu-link" href="#" aria-current="page">Reports</a></li>
      <li><a class="oc-navmenu-link" href="#">Settings</a></li>
    </ul>
  </nav>
  <div class="oc-block-appbar-search"><input class="oc-input" type="search" placeholder="Search" aria-label="Search"></div>
  <div class="oc-block-appbar-actions">
    <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
  </div>
</header>
```

React:

```tsx
import { Avatar, BlockAppHeader, Button, Input } from "@birdycom/omniaui-react";

const modules = ["Contacts", "Companies", "Quotes", "Invoices", "Products", "Stock", "Reports", "Settings"];

export function Example() {
  return (
    <BlockAppHeader
      overflow
      moreLabel="More"
      nav={modules.map((label) => ({ label, href: "#", current: label === "Reports" }))}
      search={<Input type="search" placeholder="Search" aria-label="Search" />}
      actions={<Button variant="ghost" icon aria-label="User menu"><Avatar size="sm">U1</Avatar></Button>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAvatar, OcBlockAppHeader, OcButton, OcInput } from "@birdycom/omniaui-vue";

const query = ref("");
const modules = ["Contacts", "Companies", "Quotes", "Invoices", "Products", "Stock", "Reports", "Settings"].map((label) => ({ label, href: "#", current: label === "Reports" }));
</script>

<template>
  <OcBlockAppHeader overflow more-label="More" :nav-items="modules">
    <template #search>
      <OcInput v-model="query" type="search" placeholder="Search" aria-label="Search" />
    </template>
    <template #actions>
      <OcButton variant="ghost" icon aria-label="User menu"><OcAvatar size="sm">U1</OcAvatar></OcButton>
    </template>
  </OcBlockAppHeader>
</template>
```

Blade:

```blade
{{-- :overflow="true" + oc-nav-overflow.js: the links that do not fit go into the More menu. --}}
<x-oc::block.app-header :overflow="true" more-label="More">
    <x-slot:nav>
        <ul class="oc-navmenu">
            @foreach (['Contacts', 'Companies', 'Quotes', 'Invoices', 'Products', 'Stock', 'Reports', 'Settings'] as $label)
                <li><a class="oc-navmenu-link" href="#" @if ($label === 'Reports') aria-current="page" @endif>{{ $label }}</a></li>
            @endforeach
        </ul>
    </x-slot:nav>
    <x-slot:search>
        <x-oc::input type="search" name="q" placeholder="Search" aria-label="Search" />
    </x-slot:search>
    <x-slot:actions>
        <x-oc::button variant="ghost" icon aria-label="User menu"><x-oc::avatar size="sm">U1</x-oc::avatar></x-oc::button>
    </x-slot:actions>
</x-oc::block.app-header>

<script type="module" src="/js/oc-nav-overflow.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AppHeaderSearch extends Component
{
    public string $query = '';

    public array $modules = ['Contacts', 'Companies', 'Quotes', 'Invoices', 'Products', 'Stock', 'Reports', 'Settings'];

    public string $current = 'Reports';

    public function render()
    {
        return view('livewire.app-header-search');
    }
}

{{-- resources/views/livewire/app-header-search.blade.php --}}
<div>
    {{-- wire:ignore on the nav keeps the More menu that oc-nav-overflow.js built when Livewire redraws the search. --}}
    <x-oc::block.app-header :overflow="true" more-label="More">
        <x-slot:nav>
            <ul class="oc-navmenu" wire:ignore>
                @foreach ($modules as $label)
                    <li><a class="oc-navmenu-link" href="#" @if ($label === $current) aria-current="page" @endif>{{ $label }}</a></li>
                @endforeach
            </ul>
        </x-slot:nav>
        <x-slot:search>
            <x-oc::wire.input model="query" type="search" placeholder="Search" aria-label="Search" />
        </x-slot:search>
        <x-slot:actions>
            <x-oc::button variant="ghost" icon aria-label="User menu"><x-oc::avatar size="sm">U1</x-oc::avatar></x-oc::button>
        </x-slot:actions>
    </x-oc::block.app-header>
    <script type="module" src="/js/oc-nav-overflow.js"></script>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-block-appbar">
      <nav class="oc-block-appbar-nav" aria-label="Module navigation" data-oc-nav-overflow="" data-more-label="More">
        <ul class="oc-navmenu">
          <li><a class="oc-navmenu-link" href="#">Contacts</a></li>
          <li><a class="oc-navmenu-link" href="#">Companies</a></li>
          <li><a class="oc-navmenu-link" href="#">Quotes</a></li>
          <li><a class="oc-navmenu-link" href="#">Invoices</a></li>
          <li><a class="oc-navmenu-link" href="#">Products</a></li>
          <li><a class="oc-navmenu-link" href="#">Stock</a></li>
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Reports</a></li>
          <li><a class="oc-navmenu-link" href="#">Settings</a></li>
        </ul>
      </nav>
      <div class="oc-block-appbar-search"><input class="oc-input" type="search" placeholder="Search" aria-label="Search"></div>
      <div class="oc-block-appbar-actions">
        <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
      </div>
    </header>
    """
}
```

### Search that folds away on a phone

On a narrow bar (below 40rem, measured on the bar itself) a search field takes the room the title and the actions need. `searchCollapse` (Blade `search-collapse`) shrinks it to a magnifier; a tap or Tab opens it over the whole bar and leaving the field folds it again. No script: the field is the button. Click the magnifier below.

#### App header - collapsible search

HTML:

```html
<div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-64">
  <div class="round-theme border-solid border border-border gap-0.5 overflow-hidden grid max-inline-size-22">
    <header class="oc-block-appbar">
      <span class="oc-block-appbar-title">Invoices</span>
      <div class="oc-block-appbar-search oc-block-appbar-search--collapse">
        <input class="oc-input" type="search" placeholder="Search invoices" aria-label="Search invoices">
      </div>
      <div class="oc-block-appbar-actions">
        <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="User menu">
          <span class="oc-avatar oc-avatar--sm">U1</span>
        </button>
      </div>
    </header>
  </div>
</div>
```

React:

```tsx
import { Avatar, BlockAppHeader, Button, Input } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockAppHeader
      title="Invoices"
      searchCollapse
      search={<Input type="search" placeholder="Search invoices" aria-label="Search invoices" />}
      actions={<Button variant="ghost" icon aria-label="User menu"><Avatar size="sm">U1</Avatar></Button>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAvatar, OcBlockAppHeader, OcButton, OcInput } from "@birdycom/omniaui-vue";

const query = ref("");
</script>

<template>
  <OcBlockAppHeader title="Invoices" search-collapse>
    <template #search>
      <OcInput v-model="query" type="search" placeholder="Search invoices" aria-label="Search invoices" />
    </template>
    <template #actions>
      <OcButton variant="ghost" icon aria-label="User menu"><OcAvatar size="sm">U1</OcAvatar></OcButton>
    </template>
  </OcBlockAppHeader>
</template>
```

Blade:

```blade
<x-oc::block.app-header title="Invoices" search-collapse>
    <x-slot:search>
        <x-oc::input type="search" name="q" placeholder="Search invoices" aria-label="Search invoices" />
    </x-slot:search>
    <x-slot:actions>
        <x-oc::button variant="ghost" icon aria-label="User menu"><x-oc::avatar size="sm">U1</x-oc::avatar></x-oc::button>
    </x-slot:actions>
</x-oc::block.app-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoicesHeader extends Component
{
    public string $query = '';

    public function render()
    {
        return view('livewire.invoices-header');
    }
}

{{-- resources/views/livewire/invoices-header.blade.php --}}
<div>
    <x-oc::block.app-header title="Invoices" search-collapse>
        <x-slot:search>
            <x-oc::wire.input model="query" type="search" placeholder="Search invoices" aria-label="Search invoices" />
        </x-slot:search>
        <x-slot:actions>
            <x-oc::button variant="ghost" icon aria-label="User menu"><x-oc::avatar size="sm">U1</x-oc::avatar></x-oc::button>
        </x-slot:actions>
    </x-oc::block.app-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-64">
      <div class="round-theme border-solid border border-border gap-0.5 overflow-hidden grid max-inline-size-22">
        <header class="oc-block-appbar">
          <span class="oc-block-appbar-title">Invoices</span>
          <div class="oc-block-appbar-search oc-block-appbar-search--collapse">
            <input class="oc-input" type="search" placeholder="Search invoices" aria-label="Search invoices">
          </div>
          <div class="oc-block-appbar-actions">
            <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="User menu">
              <span class="oc-avatar oc-avatar--sm">U1</span>
            </button>
          </div>
        </header>
      </div>
    </div>
    """
}
```

The search slot does not have to be a plain `.oc-input`: a [Combobox](https://omniaui.eu/ui/components/combobox) (its chevron and value icon give way to the magnifier while it is folded), your own `input[type="search"]` or any field with `role="combobox"` folds the same way. Give a combobox `portal` so its list is not cut off by the bar.

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add app-header
# React, Vue and Blade
npx omniaui add app-header -f react
npx omniaui add app-header -f vue
npx omniaui add app-header -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: toggle, module nav, actions (theme switch, workspace select, user dropdown).

| Class / attribute | Description |
| --- | --- |
| `.oc-block-appbar` | Bar (flex row) |
| `.oc-block-appbar-nav` | Navigation area; contains an `.oc-navmenu` |
| `.oc-block-appbar-actions` | Right-aligned actions (theme switch, switchers, user menu) |
| `.oc-block-appbar-title` | Optional page title |
| `.oc-block-appbar-search` | Search field between the navigation and the actions (0.17.0); React `search`, Vue `#search`, Blade `<x-slot:search>`. |
| `[data-oc-nav-overflow]` on `.oc-block-appbar-nav` | Links that do not fit move into a More menu (0.17.0): React and Vue `overflow` (+ `moreLabel` / `more-label`), Blade `:overflow="true"` with `oc-nav-overflow.js`. Hidden links keep `data-oc-hidden` so they can be measured again; event `oc-nav-overflow` ({ visible, hidden }). |
| `.oc-block-appbar-more` | The More button (`li[data-oc-nav-more]` with an `.oc-dropdown-menu[popover]`); `aria-current="page"` when the current page is in the menu. Styles in `packages/blocks/src/parts/app-appbar-overflow.css`. |
| `data-module` | Module color of the bar (0.17.0): React and Vue `module`, Blade `module`. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockAppHeader } from "@birdycom/omniaui-react";
<BlockAppHeader />
<!-- Vue -->
import { OcBlockAppHeader } from "@birdycom/omniaui-vue";
<OcBlockAppHeader />
<!-- Laravel Blade -->
<x-oc::block.app-header />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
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
| `packages/blocks/blocks/app-header.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockAppHeader.tsx` / `packages/vue/src/blocks/OcBlockAppHeader.vue` | Wrappers |
| `resources/views/components/block/app-header.blade.php` | Laravel: `<x-oc::block.app-header>` |
