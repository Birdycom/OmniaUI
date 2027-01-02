# Dropdown

Source: https://omniaui.eu/ui/components/dropdown (version 0.19.10)

A menu that opens from a button. The recommended version needs **no JavaScript**: the menu is a native `popover` opened with `popovertarget`, closes on outside click or Esc, lives in the top layer (never clipped by a parent) and is placed next to its button with CSS anchor positioning.

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### CSS-first dropdown (recommended)

Button with `popovertarget="id"` + `<div class="oc-dropdown-menu" id="id" popover>`. Items are links or buttons with `.oc-dropdown-item`; group them with `.oc-dropdown-label` and `.oc-dropdown-separator`.

#### Popover + anchor positioning

HTML:

```html
<div class="flex flex-wrap gap-2">
  <button class="oc-btn oc-btn--outline" popovertarget="oc-menu-demo">Options ▾</button>
  <div class="oc-dropdown-menu" id="oc-menu-demo" popover="">
    <div class="oc-dropdown-label">My account</div>
    <a class="oc-dropdown-item" href="#css-first">Profile</a>
    <a class="oc-dropdown-item" href="#css-first">Settings</a>
    <a class="oc-dropdown-item" href="#css-first">Keyboard shortcuts</a>
    <div class="oc-dropdown-separator"></div>
    <a class="oc-dropdown-item" href="#css-first">Log out</a>
  </div>
  <button class="oc-btn" popovertarget="oc-menu-demo-2">Create ▾</button>
  <div class="oc-dropdown-menu" id="oc-menu-demo-2" popover="">
    <button class="oc-dropdown-item" popovertarget="oc-menu-demo-2" popovertargetaction="hide">New page</button>
    <button class="oc-dropdown-item" popovertarget="oc-menu-demo-2" popovertargetaction="hide">New block</button>
    <button class="oc-dropdown-item" popovertarget="oc-menu-demo-2" popovertargetaction="hide">New component</button>
  </div>
</div>
```

React:

```tsx
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Dropdown trigger="Options ▾" id="oc-menu-demo">
        <DropdownLabel>My account</DropdownLabel>
        <DropdownItem href="#css-first">Profile</DropdownItem>
        <DropdownItem href="#css-first">Settings</DropdownItem>
        <DropdownItem href="#css-first">Keyboard shortcuts</DropdownItem>
        <DropdownSeparator />
        <DropdownItem href="#css-first">Log out</DropdownItem>
      </Dropdown>
      <Dropdown trigger="Create ▾" id="oc-menu-demo-2">
        <DropdownItem>New page</DropdownItem>
        <DropdownItem>New block</DropdownItem>
        <DropdownItem>New component</DropdownItem>
      </Dropdown>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDropdown, OcDropdownItem, OcDropdownLabel, OcDropdownSeparator } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <OcDropdown label="Options ▾">
      <OcDropdownLabel>My account</OcDropdownLabel>
      <OcDropdownItem href="#css-first">Profile</OcDropdownItem>
      <OcDropdownItem href="#css-first">Settings</OcDropdownItem>
      <OcDropdownItem href="#css-first">Keyboard shortcuts</OcDropdownItem>
      <OcDropdownSeparator />
      <OcDropdownItem href="#css-first">Log out</OcDropdownItem>
    </OcDropdown>

    <OcDropdown label="Create ▾">
      <OcDropdownItem>New page</OcDropdownItem>
      <OcDropdownItem>New block</OcDropdownItem>
      <OcDropdownItem>New component</OcDropdownItem>
    </OcDropdown>
  </div>
</template>
```

Blade:

```blade
<div class="flex flex-wrap gap-2">
    <x-oc::dropdown id="account-menu" label="Options ▾" :items="[
        ['group' => 'My account'],
        ['label' => 'Profile', 'href' => '#css-first'],
        ['label' => 'Settings', 'href' => '#css-first'],
        ['label' => 'Keyboard shortcuts', 'href' => '#css-first'],
        ['separator' => true],
        ['label' => 'Log out', 'href' => '#css-first'],
    ]">
        {{-- A button inside the menu can close it without JavaScript --}}
        <x-oc::dropdown.item popovertarget="account-menu" popovertargetaction="hide">Close</x-oc::dropdown.item>
    </x-oc::dropdown>

    <x-oc::dropdown id="create-menu" label="Create ▾" variant="primary" :items="[
        ['label' => 'New page'],
        ['label' => 'New block'],
        ['label' => 'New component'],
    ]">
        {{-- Items in the Create menu close the popover on click --}}
        <x-oc::dropdown.item popovertarget="create-menu" popovertargetaction="hide">New page</x-oc::dropdown.item>
        <x-oc::dropdown.item popovertarget="create-menu" popovertargetaction="hide">New block</x-oc::dropdown.item>
        <x-oc::dropdown.item popovertarget="create-menu" popovertargetaction="hide">New component</x-oc::dropdown.item>
    </x-oc::dropdown>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AccountMenu extends Component
{
    public function logout()
    {
        auth()->logout();

        return redirect('/');
    }

    public function render()
    {
        return view('livewire.account-menu');
    }
}

{{-- resources/views/livewire/account-menu.blade.php --}}
<div class="flex flex-wrap gap-2">
    <x-oc::dropdown id="account-menu" label="Options ▾" :items="[
        ['group' => 'My account'],
        ['label' => 'Profile', 'href' => '#css-first'],
        ['label' => 'Settings', 'href' => '#css-first'],
        ['label' => 'Keyboard shortcuts', 'href' => '#css-first'],
        ['separator' => true],
        ['label' => 'Log out', 'href' => '#css-first'],
    ]">
        {{-- A button inside the menu can close it without JavaScript --}}
        <x-oc::dropdown.item popovertarget="account-menu" popovertargetaction="hide">Close</x-oc::dropdown.item>
    </x-oc::dropdown>

    <x-oc::dropdown id="create-menu" label="Create ▾" variant="primary" :items="[
        ['label' => 'New page'],
        ['label' => 'New block'],
        ['label' => 'New component'],
    ]">
        {{-- Items in the Create menu close the popover on click --}}
        <x-oc::dropdown.item popovertarget="create-menu" popovertargetaction="hide">New page</x-oc::dropdown.item>
        <x-oc::dropdown.item popovertarget="create-menu" popovertargetaction="hide">New block</x-oc::dropdown.item>
        <x-oc::dropdown.item popovertarget="create-menu" popovertargetaction="hide">New component</x-oc::dropdown.item>
    </x-oc::dropdown>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-2">
      <button class="oc-btn oc-btn--outline" popovertarget="oc-menu-demo">Options ▾</button>
      <div class="oc-dropdown-menu" id="oc-menu-demo" popover="">
        <div class="oc-dropdown-label">My account</div>
        <a class="oc-dropdown-item" href="#css-first">Profile</a>
        <a class="oc-dropdown-item" href="#css-first">Settings</a>
        <a class="oc-dropdown-item" href="#css-first">Keyboard shortcuts</a>
        <div class="oc-dropdown-separator"></div>
        <a class="oc-dropdown-item" href="#css-first">Log out</a>
      </div>
      <button class="oc-btn" popovertarget="oc-menu-demo-2">Create ▾</button>
      <div class="oc-dropdown-menu" id="oc-menu-demo-2" popover="">
        <button class="oc-dropdown-item" popovertarget="oc-menu-demo-2" popovertargetaction="hide">New page</button>
        <button class="oc-dropdown-item" popovertarget="oc-menu-demo-2" popovertargetaction="hide">New block</button>
        <button class="oc-dropdown-item" popovertarget="oc-menu-demo-2" popovertargetaction="hide">New component</button>
      </div>
    </div>
    """
}
```

### Class toggle (for existing scripts)

If your app already toggles classes, wrap button + menu in `.oc-dropdown` and add `.is-open`. This menu is positioned inside the page, so give its container enough room (it is not in the top layer). The components do this with `mode="toggle"`: React `open` / `onOpenChange`, Vue `v-model:open`, Blade `open` plus a small script (or `:script="false"` and `trigger-attributes` for Livewire). An item click, a click outside and Esc close it.

#### Toggle .is-open

HTML:

```html
<div class="oc-dropdown" id="demo-dropdown">
  <button class="oc-btn oc-btn--outline" onclick="this.parentElement.classList.toggle('is-open')">Options ▾</button>
  <div class="oc-dropdown-menu">
    <span class="oc-dropdown-label">My Account</span>
    <button class="oc-dropdown-item">Profile</button>
    <button class="oc-dropdown-item">Settings</button>
    <div class="oc-dropdown-separator"></div>
    <button class="oc-dropdown-item">Sign out</button>
  </div>
</div>
<!-- your script: dropdown.classList.toggle("is-open") -->
```

React:

```tsx
import { useState } from "react";
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from "@birdycom/omniaui-react";

// mode="toggle": .oc-dropdown + .is-open with your own state instead of the popover attribute.
export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Dropdown
      mode="toggle"
      trigger="Options ▾"
      open={open}
      onOpenChange={setOpen}
      wrapperClassName="oc-dropdown"
    >
      <DropdownLabel>My Account</DropdownLabel>
      <DropdownItem href="/profile">Profile</DropdownItem>
      <DropdownItem href="/settings">Settings</DropdownItem>
      <DropdownSeparator />
      <DropdownItem href="/logout">Sign out</DropdownItem>
    </Dropdown>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDropdown, OcDropdownItem, OcDropdownLabel, OcDropdownSeparator } from '@birdycom/omniaui-vue'

// mode="toggle": .oc-dropdown + .is-open with your own state instead of the popover attribute.
const open = ref(false)
</script>

<template>
  <OcDropdown v-model:open="open" mode="toggle" label="Options ▾">
    <OcDropdownLabel>My Account</OcDropdownLabel>
    <OcDropdownItem href="/profile">Profile</OcDropdownItem>
    <OcDropdownItem href="/settings">Settings</OcDropdownItem>
    <OcDropdownSeparator />
    <OcDropdownItem href="/logout">Sign out</OcDropdownItem>
  </OcDropdown>
</template>
```

Blade:

```blade
{{-- mode="toggle": a small script (once per page) toggles .is-open and closes the menu on an item click, outside or Esc --}}
<x-oc::dropdown mode="toggle" label="Options ▾">
    <x-oc::dropdown.label>My Account</x-oc::dropdown.label>
    <x-oc::dropdown.item href="/profile">Profile</x-oc::dropdown.item>
    <x-oc::dropdown.item href="/settings">Settings</x-oc::dropdown.item>
    <x-oc::dropdown.separator />
    <x-oc::dropdown.item href="/logout">Sign out</x-oc::dropdown.item>
</x-oc::dropdown>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class OptionsMenu extends Component
{
    public bool $open = false;

    public function toggle(): void
    {
        $this->open = ! $this->open;
    }

    public function render()
    {
        return view('livewire.options-menu');
    }
}

{{-- resources/views/livewire/options-menu.blade.php --}}
{{-- :script="false": the open state lives in the component; the trigger calls toggle --}}
<div>
    <x-oc::dropdown mode="toggle" label="Options ▾" :open="$open" :script="false" :trigger-attributes="['wire:click' => 'toggle']">
        <x-oc::dropdown.label>My Account</x-oc::dropdown.label>
        <x-oc::dropdown.item href="/profile" wire:navigate>Profile</x-oc::dropdown.item>
        <x-oc::dropdown.item href="/settings" wire:navigate>Settings</x-oc::dropdown.item>
        <x-oc::dropdown.separator />
        <x-oc::dropdown.item href="/logout" wire:navigate>Sign out</x-oc::dropdown.item>
    </x-oc::dropdown>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-dropdown" id="demo-dropdown">
      <button class="oc-btn oc-btn--outline" onclick="this.parentElement.classList.toggle('is-open')">Options ▾</button>
      <div class="oc-dropdown-menu">
        <span class="oc-dropdown-label">My Account</span>
        <button class="oc-dropdown-item">Profile</button>
        <button class="oc-dropdown-item">Settings</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item">Sign out</button>
      </div>
    </div>
    <!-- your script: dropdown.classList.toggle("is-open") -->
    """
}
```

### Radio group

One choice out of a few (sort by, density, view). Items get `role="menuitemradio"` and `aria-checked`; the checked one shows a dot. The group keeps the value: React `DropdownRadioGroup value onValueChange` + `DropdownRadioItem value`, Vue `OcDropdownRadioGroup v-model` + `OcDropdownRadioItem`, Blade `<x-oc::dropdown.radio-group>` with `value` and `items` (or `.radio-item` with `:checked`). Like check items, radio items keep the menu open (`keepOpen={false}` closes it). The older `DropdownItem radio checked` keeps working.

#### Sort by

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" popovertarget="demo-dropdown-radio">Sort by</button>
<div class="oc-dropdown-menu" id="demo-dropdown-radio" popover="">
  <span class="oc-dropdown-label">Sort by</span>
  <div class="oc-dropdown-radio-group" role="group" onclick="const i=event.target.closest('[role=menuitemradio]');if(i)for(const b of this.querySelectorAll('[role=menuitemradio]'))b.setAttribute('aria-checked',String(b===i))">
    <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="true" data-value="name">
      <span class="oc-dropdown-check" aria-hidden="true"></span>
      Name
    </button>
    <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="false" data-value="date">
      <span class="oc-dropdown-check" aria-hidden="true"></span>
      Date added
    </button>
    <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="false" data-value="amount">
      <span class="oc-dropdown-check" aria-hidden="true"></span>
      Amount
    </button>
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { Dropdown, DropdownLabel, DropdownRadioGroup, DropdownRadioItem } from "@birdycom/omniaui-react";

export function Example() {
  const [sort, setSort] = useState("name");
  return (
    <Dropdown trigger="Sort by">
      <DropdownLabel>Sort by</DropdownLabel>
      <DropdownRadioGroup value={sort} onValueChange={setSort}>
        <DropdownRadioItem value="name">Name</DropdownRadioItem>
        <DropdownRadioItem value="date">Date added</DropdownRadioItem>
        <DropdownRadioItem value="amount">Amount</DropdownRadioItem>
      </DropdownRadioGroup>
    </Dropdown>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDropdown, OcDropdownLabel, OcDropdownRadioGroup, OcDropdownRadioItem } from '@birdycom/omniaui-vue'

const sort = ref('name')
</script>

<template>
  <OcDropdown label="Sort by">
    <OcDropdownLabel>Sort by</OcDropdownLabel>
    <OcDropdownRadioGroup v-model="sort">
      <OcDropdownRadioItem value="name">Name</OcDropdownRadioItem>
      <OcDropdownRadioItem value="date">Date added</OcDropdownRadioItem>
      <OcDropdownRadioItem value="amount">Amount</OcDropdownRadioItem>
    </OcDropdownRadioGroup>
  </OcDropdown>
</template>
```

Blade:

```blade
<x-oc::dropdown label="Sort by">
    <x-oc::dropdown.label>Sort by</x-oc::dropdown.label>
    <x-oc::dropdown.radio-group value="name" :items="[
        ['value' => 'name', 'label' => 'Name'],
        ['value' => 'date', 'label' => 'Date added'],
        ['value' => 'amount', 'label' => 'Amount'],
    ]" />
</x-oc::dropdown>

{{-- or item by item (:checked="$sort === 'name'") --}}
<x-oc::dropdown.radio-group>
    <x-oc::dropdown.radio-item value="name" :checked="true">Name</x-oc::dropdown.radio-item>
    <x-oc::dropdown.radio-item value="date">Date added</x-oc::dropdown.radio-item>
</x-oc::dropdown.radio-group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SortMenu extends Component
{
    public string $sort = 'name';

    public function render()
    {
        return view('livewire.sort-menu');
    }
}

{{-- resources/views/livewire/sort-menu.blade.php --}}
{{-- model="sort": every item gets wire:click="$set('sort', '…')" --}}
<div>
    <x-oc::dropdown label="Sort by">
        <x-oc::dropdown.radio-group model="sort" :value="$sort" :items="[
            ['value' => 'name', 'label' => 'Name'],
            ['value' => 'date', 'label' => 'Date added'],
            ['value' => 'amount', 'label' => 'Amount'],
        ]" />
    </x-oc::dropdown>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="demo-dropdown-radio">Sort by</button>
    <div class="oc-dropdown-menu" id="demo-dropdown-radio" popover="">
      <span class="oc-dropdown-label">Sort by</span>
      <div class="oc-dropdown-radio-group" role="group" onclick="const i=event.target.closest('[role=menuitemradio]');if(i)for(const b of this.querySelectorAll('[role=menuitemradio]'))b.setAttribute('aria-checked',String(b===i))">
        <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="true" data-value="name">
          <span class="oc-dropdown-check" aria-hidden="true"></span>
          Name
        </button>
        <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="false" data-value="date">
          <span class="oc-dropdown-check" aria-hidden="true"></span>
          Date added
        </button>
        <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="false" data-value="amount">
          <span class="oc-dropdown-check" aria-hidden="true"></span>
          Amount
        </button>
      </div>
    </div>
    """
}
```

### Side, align and your own trigger

`side` (top, right, bottom, left) and `align` (start, center, end) place the menu, like a popover: `data-side` and `data-align` on `.oc-dropdown-menu` (default bottom start; it still flips when there is no room, and the toggle mode uses fixed places). React `triggerAsChild` and Vue `trigger-as-child` put the wiring (`popovertarget`, or the toggle click) on your own trigger element instead of an outline button. React `DropdownItem asChild` and Vue `OcDropdownItem as-child` render your router link (or `<a>`) as the item, with the icon, description and hint around its text; a click closes the menu. Blade: `side` and `align` on `<x-oc::dropdown>`; a trigger slot is your own element with `popovertarget`, and `<x-oc::dropdown.item href wire:navigate>` is already a link.

#### Dropdown - side and align

HTML:

```html
<div class="flex inline-size-full justify-flex-end p-block-start-9">
  <button class="oc-btn oc-btn--outline oc-btn--icon" type="button" popovertarget="oc-menu-side" aria-label="Customer actions"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false" data-webicon="mdi:dots-horizontal" class="font-1.2"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2" /></svg></button>
  <div class="oc-dropdown-menu" id="oc-menu-side" data-side="top" data-align="end" popover="">
    <div class="oc-dropdown-label">Customer 1</div>
    <a class="oc-dropdown-item" href="#profile">Profile<span class="oc-dropdown-hint">Ctrl P</span></a>
    <a class="oc-dropdown-item" href="#invoices">Invoices</a>
    <div class="oc-dropdown-separator"></div>
    <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button">Archive</button>
  </div>
</div>
```

React:

```tsx
import { Button, Dropdown, DropdownItem, DropdownLabel, DropdownSeparator, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Dropdown
      side="top"
      align="end"
      triggerAsChild
      trigger={<Button variant="outline" icon aria-label="Customer actions"><Webicon name="mdi:dots-horizontal" className="font-1.2" /></Button>}
    >
      <DropdownLabel>Customer 1</DropdownLabel>
      {/* asChild: your router Link works the same way */}
      <DropdownItem asChild hint="Ctrl P"><a href="#profile">Profile</a></DropdownItem>
      <DropdownItem asChild><a href="#invoices">Invoices</a></DropdownItem>
      <DropdownSeparator />
      <DropdownItem destructive>Archive</DropdownItem>
    </Dropdown>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcDropdown, OcDropdownItem, OcDropdownLabel, OcDropdownSeparator, OcWebicon } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcDropdown side="top" align="end" trigger-as-child>
    <template #trigger>
      <OcButton variant="outline" icon aria-label="Customer actions"><OcWebicon name="mdi:dots-horizontal" class="font-1.2" /></OcButton>
    </template>
    <OcDropdownLabel>Customer 1</OcDropdownLabel>
    <!-- as-child: a RouterLink works the same way -->
    <OcDropdownItem as-child hint="Ctrl P"><a href="#profile">Profile</a></OcDropdownItem>
    <OcDropdownItem as-child><a href="#invoices">Invoices</a></OcDropdownItem>
    <OcDropdownSeparator />
    <OcDropdownItem destructive>Archive</OcDropdownItem>
  </OcDropdown>
</template>
```

Blade:

```blade
<x-oc::dropdown id="oc-menu-side" side="top" align="end">
    <x-slot:trigger>
        <x-oc::button variant="outline" icon popovertarget="oc-menu-side" aria-label="Customer actions"><x-oc::webicon name="mdi:dots-horizontal" class="font-1.2" /></x-oc::button>
    </x-slot:trigger>
    <x-oc::dropdown.label>Customer 1</x-oc::dropdown.label>
    <x-oc::dropdown.item href="#profile" hint="Ctrl P">Profile</x-oc::dropdown.item>
    <x-oc::dropdown.item href="#invoices">Invoices</x-oc::dropdown.item>
    <x-oc::dropdown.separator />
    <x-oc::dropdown.item destructive>Archive</x-oc::dropdown.item>
</x-oc::dropdown>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomerActions extends Component
{
    public int $customer = 1;

    public function archive(): void
    {
        // archive the customer
    }

    public function render()
    {
        return view('livewire.customer-actions');
    }
}

{{-- resources/views/livewire/customer-actions.blade.php --}}
<div>
    <x-oc::dropdown id="oc-menu-side" side="top" align="end">
        <x-slot:trigger>
            <x-oc::button variant="outline" icon popovertarget="oc-menu-side" aria-label="Customer actions"><x-oc::webicon name="mdi:dots-horizontal" class="font-1.2" /></x-oc::button>
        </x-slot:trigger>
        <x-oc::dropdown.label>Customer {{ $customer }}</x-oc::dropdown.label>
        <x-oc::dropdown.item href="/customers/{{ $customer }}" wire:navigate hint="Ctrl P">Profile</x-oc::dropdown.item>
        <x-oc::dropdown.item href="/customers/{{ $customer }}/invoices" wire:navigate>Invoices</x-oc::dropdown.item>
        <x-oc::dropdown.separator />
        <x-oc::dropdown.item destructive wire:click="archive">Archive</x-oc::dropdown.item>
    </x-oc::dropdown>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex inline-size-full justify-flex-end p-block-start-9">
      <button class="oc-btn oc-btn--outline oc-btn--icon" type="button" popovertarget="oc-menu-side" aria-label="Customer actions"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false" data-webicon="mdi:dots-horizontal" class="font-1.2"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2" /></svg></button>
      <div class="oc-dropdown-menu" id="oc-menu-side" data-side="top" data-align="end" popover="">
        <div class="oc-dropdown-label">Customer 1</div>
        <a class="oc-dropdown-item" href="#profile">Profile<span class="oc-dropdown-hint">Ctrl P</span></a>
        <a class="oc-dropdown-item" href="#invoices">Invoices</a>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button">Archive</button>
      </div>
    </div>
    """
}
```

### Blade: your own trigger

React `triggerAsChild` and Vue `trigger-as-child` add `popovertarget` to your trigger element for you. Blade cannot: the `trigger` slot reaches `<x-oc::dropdown>` as finished HTML, so the component prints it as it is and adds or merges nothing. Without an `id` the menu also gets a new random id (`oc-menu-` and six characters) on every render, which your button cannot know. So give the dropdown a fixed `id` and put the same value in `popovertarget` on your own button (in a loop: one id per row, such as `customer-menu-1`, `customer-menu-2`; see the Livewire tab). With Livewire a fixed id also stays the same on every re-render.

`mode="toggle"` has no popover and needs no `popovertarget`: a click on any `<button>` outside the menu toggles `.is-open`. Give your button `aria-expanded="false"` and `aria-controls` so the script keeps `aria-expanded` up to date; with `:script="false"` put `wire:click` on your own button (`trigger-attributes` only reaches the default button).

#### Dropdown - Blade own trigger

HTML:

```html
<!-- Wrong: the button does not name the menu, nothing opens it -->
<div class="gap-1 grid inline-size-full align-items-stretch grid-cols-fit-52">
  <div class="gap-0.5 grid align-start justify-items-start">
    <span class="oc-badge oc-badge--destructive">Wrong: does not open</span>
    <button class="oc-btn oc-btn--outline" type="button">Customer actions ▾</button>
    <div class="oc-dropdown-menu" id="oc-menu-3f9a1c" popover="">
      <a class="oc-dropdown-item" href="#profile">Profile</a>
      <a class="oc-dropdown-item" href="#invoices">Invoices</a>
    </div>
  </div>
  <div class="gap-0.5 grid align-start justify-items-start">
    <span class="oc-badge oc-badge--success">Right: opens</span>
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-menu-own-trigger">Customer actions ▾</button>
    <div class="oc-dropdown-menu" id="oc-menu-own-trigger" popover="">
      <div class="oc-dropdown-label">Customer 1</div>
      <a class="oc-dropdown-item" href="#profile">Profile</a>
      <a class="oc-dropdown-item" href="#invoices">Invoices</a>
      <div class="oc-dropdown-separator"></div>
      <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" popovertarget="oc-menu-own-trigger" popovertargetaction="hide">Archive</button>
    </div>
  </div>
</div>
```

React:

```tsx
import { Button, Dropdown, DropdownItem, DropdownLabel, DropdownSeparator, Badge } from "@birdycom/omniaui-react";

// React wires your own trigger itself: triggerAsChild adds popovertarget (and the id) to the Button.
export function Example() {
  return (
    <div className="gap-1 grid inline-size-full align-items-stretch grid-cols-fit-52">
      <div className="gap-0.5 grid align-start justify-items-start">
        <Badge variant="destructive">Wrong: does not open</Badge>
        <Button variant="outline">Customer actions ▾</Button>
        <div className="oc-dropdown-menu" id="oc-menu-3f9a1c" popover="">
          <a className="oc-dropdown-item" href="#profile">Profile</a>
          <a className="oc-dropdown-item" href="#invoices">Invoices</a>
        </div>
      </div>
      <div className="gap-0.5 grid align-start justify-items-start">
        <Badge variant="success">Right: opens</Badge>
        <Dropdown triggerAsChild trigger={<Button variant="outline">Customer actions ▾</Button>}>
          <DropdownLabel>Customer 1</DropdownLabel>
          <DropdownItem href="#profile">Profile</DropdownItem>
          <DropdownItem href="#invoices">Invoices</DropdownItem>
          <DropdownSeparator />
          <DropdownItem destructive>Archive</DropdownItem>
        </Dropdown>
      </div>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcButton, OcDropdown, OcDropdownItem, OcDropdownLabel, OcDropdownSeparator } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="gap-1 grid inline-size-full align-items-stretch grid-cols-fit-52">
    <!-- Wrong: the button does not name the menu, nothing opens it -->
    <div class="gap-0.5 grid align-start justify-items-start">
      <OcBadge variant="destructive">Wrong: does not open</OcBadge>
      <OcButton variant="outline">Customer actions ▾</OcButton>
      <div class="oc-dropdown-menu" id="oc-menu-3f9a1c" popover="">
        <a class="oc-dropdown-item" href="#profile">Profile</a>
        <a class="oc-dropdown-item" href="#invoices">Invoices</a>
      </div>
    </div>

    <!-- Vue wires your own trigger itself: trigger-as-child adds popovertarget to the button -->
    <div class="gap-0.5 grid align-start justify-items-start">
      <OcBadge variant="success">Right: opens</OcBadge>
      <OcDropdown trigger-as-child>
        <template #trigger>
          <OcButton variant="outline">Customer actions ▾</OcButton>
        </template>
        <OcDropdownLabel>Customer 1</OcDropdownLabel>
        <OcDropdownItem href="#profile">Profile</OcDropdownItem>
        <OcDropdownItem href="#invoices">Invoices</OcDropdownItem>
        <OcDropdownSeparator />
        <OcDropdownItem destructive>Archive</OcDropdownItem>
      </OcDropdown>
    </div>
  </div>
</template>
```

Blade:

```blade
{{-- Wrong: no id and no popovertarget. The menu gets a random id and nothing opens it. --}}
<div class="gap-1 grid inline-size-full align-items-stretch grid-cols-fit-52">
    <div class="gap-0.5 grid align-start justify-items-start">
        <x-oc::badge variant="destructive">Wrong: does not open</x-oc::badge>
        <x-oc::button variant="outline">Customer actions ▾</x-oc::button>
        <div class="oc-dropdown-menu" id="oc-menu-3f9a1c" popover="">
            <a class="oc-dropdown-item" href="#profile">Profile</a>
            <a class="oc-dropdown-item" href="#invoices">Invoices</a>
        </div>
    </div>

    {{-- Right: a fixed id on the dropdown and the same value in popovertarget on your button --}}
    <div class="gap-0.5 grid align-start justify-items-start">
        <x-oc::badge variant="success">Right: opens</x-oc::badge>
        <x-oc::dropdown id="oc-menu-own-trigger">
            <x-slot:trigger>
                <x-oc::button variant="outline" popovertarget="oc-menu-own-trigger">Customer actions ▾</x-oc::button>
            </x-slot:trigger>
            <x-oc::dropdown.label>Customer 1</x-oc::dropdown.label>
            <x-oc::dropdown.item href="#profile">Profile</x-oc::dropdown.item>
            <x-oc::dropdown.item href="#invoices">Invoices</x-oc::dropdown.item>
            <x-oc::dropdown.separator />
            <x-oc::dropdown.item destructive>Archive</x-oc::dropdown.item>
        </x-oc::dropdown>
    </div>
</div>

{{-- Toggle mode: no popovertarget; a click on your button toggles .is-open --}}
<x-oc::dropdown mode="toggle" id="customer-menu-inline">
    <x-slot:trigger>
        <x-oc::button variant="outline" aria-expanded="false" aria-controls="customer-menu-inline">Customer actions</x-oc::button>
    </x-slot:trigger>
    <x-oc::dropdown.item href="/customers/1">Profile</x-oc::dropdown.item>
</x-oc::dropdown>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DropdownBladeOwnTrigger extends Component
{
    public function render()
    {
        return view('livewire.dropdown-blade-own-trigger');
    }
}

{{-- resources/views/livewire/dropdown-blade-own-trigger.blade.php --}}
{{-- One fixed id per row: the same value on the dropdown and in popovertarget, the same on every re-render --}}
<div class="gap-1 grid inline-size-full align-items-stretch grid-cols-fit-52">
    {{-- Wrong: no id and no popovertarget. The menu gets a random id and nothing opens it. --}}
    <div class="gap-0.5 grid align-start justify-items-start">
        <x-oc::badge variant="destructive">Wrong: does not open</x-oc::badge>
        <x-oc::button variant="outline">Customer actions ▾</x-oc::button>
        <div class="oc-dropdown-menu" id="oc-menu-3f9a1c" popover="">
            <a class="oc-dropdown-item" href="#profile">Profile</a>
            <a class="oc-dropdown-item" href="#invoices">Invoices</a>
        </div>
    </div>

    {{-- Right: a fixed id on the dropdown and the same value in popovertarget on your button --}}
    <div class="gap-0.5 grid align-start justify-items-start">
        <x-oc::badge variant="success">Right: opens</x-oc::badge>
        <x-oc::dropdown id="oc-menu-own-trigger">
            <x-slot:trigger>
                <x-oc::button variant="outline" popovertarget="oc-menu-own-trigger">Customer actions ▾</x-oc::button>
            </x-slot:trigger>
            <x-oc::dropdown.label>Customer 1</x-oc::dropdown.label>
            <x-oc::dropdown.item href="#profile">Profile</x-oc::dropdown.item>
            <x-oc::dropdown.item href="#invoices">Invoices</x-oc::dropdown.item>
            <x-oc::dropdown.separator />
            <x-oc::dropdown.item destructive>Archive</x-oc::dropdown.item>
        </x-oc::dropdown>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Wrong: the button does not name the menu, nothing opens it -->
    <div class="gap-1 grid inline-size-full align-items-stretch grid-cols-fit-52">
      <div class="gap-0.5 grid align-start justify-items-start">
        <span class="oc-badge oc-badge--destructive">Wrong: does not open</span>
        <button class="oc-btn oc-btn--outline" type="button">Customer actions ▾</button>
        <div class="oc-dropdown-menu" id="oc-menu-3f9a1c" popover="">
          <a class="oc-dropdown-item" href="#profile">Profile</a>
          <a class="oc-dropdown-item" href="#invoices">Invoices</a>
        </div>
      </div>
      <div class="gap-0.5 grid align-start justify-items-start">
        <span class="oc-badge oc-badge--success">Right: opens</span>
        <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-menu-own-trigger">Customer actions ▾</button>
        <div class="oc-dropdown-menu" id="oc-menu-own-trigger" popover="">
          <div class="oc-dropdown-label">Customer 1</div>
          <a class="oc-dropdown-item" href="#profile">Profile</a>
          <a class="oc-dropdown-item" href="#invoices">Invoices</a>
          <div class="oc-dropdown-separator"></div>
          <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" popovertarget="oc-menu-own-trigger" popovertargetaction="hide">Archive</button>
        </div>
      </div>
    </div>
    """
}
```

### Keyboard: the menu pattern

The dropdown follows the WAI-ARIA menu button pattern. The menu has `role="menu"`, every item `role="menuitem"` (check and radio items `menuitemcheckbox` / `menuitemradio`), the trigger `aria-haspopup="menu"` and `aria-expanded`. On open the first item gets the focus. ↓ / ↑ move to the next or previous item and go round at the ends, Home / End jump to the first and last, a letter jumps to the next item that starts with it. →, Enter or Space on an item with a sub-menu open it on its first item, ← goes back. Esc closes the menu and puts the focus back on the trigger, Tab closes it and goes on. ↓ / ↑ on the trigger open the menu on the first or last item. React and Vue do this on their own; for plain HTML and Blade load `oc-menu.js` (`npx omniaui copy-js menu`, or `import { installMenus } from "@birdycom/omniaui/menu.js"`), which works for the popover and the toggle version and for menus Livewire redraws. A site or navigation menu with plain links inside `<nav>` keeps its own semantics (no `role="menu"` is forced on it); `data-oc-menu="off"` turns the pattern off for one menu.

#### Dropdown - keyboard

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" popovertarget="actions" aria-haspopup="menu">Actions</button>
<div class="oc-dropdown-menu" id="actions" role="menu" popover>
  <button class="oc-dropdown-item" type="button" role="menuitem">Edit</button>
  <button class="oc-dropdown-item" type="button" role="menuitem">Duplicate</button>
  <div class="oc-dropdown-sub">
    <button class="oc-dropdown-item" type="button" role="menuitem" aria-haspopup="menu" aria-expanded="false">Share</button>
    <div class="oc-dropdown-submenu" role="menu">
      <button class="oc-dropdown-item" type="button" role="menuitem">Copy link</button>
      <button class="oc-dropdown-item" type="button" role="menuitem">Send by email</button>
    </div>
  </div>
  <div class="oc-dropdown-separator" role="separator"></div>
  <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">
    <span class="oc-dropdown-check" aria-hidden="true"></span>Show archived
  </button>
  <div class="oc-dropdown-separator" role="separator"></div>
  <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem">Delete</button>
</div>
<!-- arrow keys, Home/End, type-ahead, sub-menus, Esc and Tab -->
<script type="module" src="/js/oc-menu.js"></script>
```

React:

```tsx
import { useState } from "react";
import { Dropdown, DropdownItem, DropdownSeparator, DropdownSub } from "@birdycom/omniaui-react";

// Roles, aria-haspopup and the keyboard come with the component.
export function Example() {
  const [archived, setArchived] = useState(true);
  return (
    <Dropdown trigger="Actions">
      <DropdownItem>Edit</DropdownItem>
      <DropdownItem>Duplicate</DropdownItem>
      <DropdownSub label="Share">
        <DropdownItem>Copy link</DropdownItem>
        <DropdownItem>Send by email</DropdownItem>
      </DropdownSub>
      <DropdownSeparator />
      <DropdownItem checked={archived} onClick={() => setArchived(!archived)}>Show archived</DropdownItem>
      <DropdownSeparator />
      <DropdownItem destructive>Delete</DropdownItem>
    </Dropdown>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDropdown, OcDropdownItem, OcDropdownSeparator, OcDropdownSub } from '@birdycom/omniaui-vue'

const archived = ref(true)
</script>

<template>
  <!-- Roles, aria-haspopup and the keyboard come with the component. -->
  <OcDropdown label="Actions">
    <OcDropdownItem>Edit</OcDropdownItem>
    <OcDropdownItem>Duplicate</OcDropdownItem>
    <OcDropdownSub label="Share">
      <OcDropdownItem>Copy link</OcDropdownItem>
      <OcDropdownItem>Send by email</OcDropdownItem>
    </OcDropdownSub>
    <OcDropdownSeparator />
    <OcDropdownItem :checked="archived" @click="archived = !archived">Show archived</OcDropdownItem>
    <OcDropdownSeparator />
    <OcDropdownItem destructive>Delete</OcDropdownItem>
  </OcDropdown>
</template>
```

Blade:

```blade
{{-- Roles and aria-haspopup come with the component; oc-menu.js adds the keyboard. --}}
<x-oc::dropdown label="Actions">
    <x-oc::dropdown.item>Edit</x-oc::dropdown.item>
    <x-oc::dropdown.item>Duplicate</x-oc::dropdown.item>
    <x-oc::dropdown.sub label="Share">
        <x-oc::dropdown.item>Copy link</x-oc::dropdown.item>
        <x-oc::dropdown.item>Send by email</x-oc::dropdown.item>
    </x-oc::dropdown.sub>
    <x-oc::dropdown.separator />
    <x-oc::dropdown.item :checked="true">Show archived</x-oc::dropdown.item>
    <x-oc::dropdown.separator />
    <x-oc::dropdown.item destructive>Delete</x-oc::dropdown.item>
</x-oc::dropdown>
<script type="module" src="/js/oc-menu.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ActionsMenu extends Component
{
    public bool $archived = true;

    public function edit(): void
    {
        // open the edit form
    }

    public function duplicate(): void
    {
        // copy the record
    }

    public function delete(): void
    {
        // ask first, then delete
    }

    public function render()
    {
        return view('livewire.actions-menu');
    }
}

{{-- resources/views/livewire/actions-menu.blade.php --}}
{{-- oc-menu.js (in your layout) keeps working after every Livewire update: it listens on the document. --}}
<div>
    <x-oc::dropdown label="Actions" id="actions-menu">
        <x-oc::dropdown.item wire:click="edit">Edit</x-oc::dropdown.item>
        <x-oc::dropdown.item wire:click="duplicate">Duplicate</x-oc::dropdown.item>
        <x-oc::dropdown.separator />
        <x-oc::dropdown.item :checked="$archived" wire:click="$toggle('archived')">Show archived</x-oc::dropdown.item>
        <x-oc::dropdown.separator />
        <x-oc::dropdown.item destructive wire:click="delete">Delete</x-oc::dropdown.item>
    </x-oc::dropdown>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="actions" aria-haspopup="menu">Actions</button>
    <div class="oc-dropdown-menu" id="actions" role="menu" popover>
      <button class="oc-dropdown-item" type="button" role="menuitem">Edit</button>
      <button class="oc-dropdown-item" type="button" role="menuitem">Duplicate</button>
      <div class="oc-dropdown-sub">
        <button class="oc-dropdown-item" type="button" role="menuitem" aria-haspopup="menu" aria-expanded="false">Share</button>
        <div class="oc-dropdown-submenu" role="menu">
          <button class="oc-dropdown-item" type="button" role="menuitem">Copy link</button>
          <button class="oc-dropdown-item" type="button" role="menuitem">Send by email</button>
        </div>
      </div>
      <div class="oc-dropdown-separator" role="separator"></div>
      <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">
        <span class="oc-dropdown-check" aria-hidden="true"></span>Show archived
      </button>
      <div class="oc-dropdown-separator" role="separator"></div>
      <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem">Delete</button>
    </div>
    <!-- arrow keys, Home/End, type-ahead, sub-menus, Esc and Tab -->
    <script type="module" src="/js/oc-menu.js"></script>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-dropdown-menu[popover]` | Menu panel in the top layer, anchored under its button (position-area), fades in with @starting-style |
| `popovertarget` | On the button: opens/closes the menu with that id |
| `.oc-dropdown-item` | Menu item (link or button) |
| `.oc-dropdown-label` | Small group heading |
| `.oc-dropdown-separator` | Divider line |
| `.oc-dropdown` + `.is-open` | Class-toggle variant (inline, needs a script). Components: `mode="toggle"` |
| `.oc-dropdown-radio-group[role="group"]` + `.oc-dropdown-item[role="menuitemradio"]` | Radio group: one item with `aria-checked="true"`. Components: `DropdownRadioGroup` / `DropdownRadioItem`, `OcDropdownRadioGroup` / `OcDropdownRadioItem`, `<x-oc::dropdown.radio-group>` / `.radio-item` (v0.17.2) |
| `[data-side]` / `[data-align]` | Position of the menu (v0.18.0): `top`, `right`, `bottom` (default), `left`; `start` (default), `center`, `end`. Props `side` / `align` in React, Vue and Blade. Styles in `parts/app-compound-overlays.css`. |
| React `triggerAsChild`, `DropdownItem asChild` | v0.18.0: the trigger wiring goes onto your own `trigger` element; an item renders its only child (a router link) as the item and closes the menu on a click. Vue: `trigger-as-child` (trigger slot), `OcDropdownItem as-child`. |
| `role="menu"` / `menuitem`, `aria-haspopup="menu"`, `oc-menu.js` | v0.18.0: the WAI-ARIA menu button pattern; focus on open, arrows (round), Home / End, type-ahead, sub-menus, Esc and Tab. Built into React and Vue; plain HTML and Blade load `oc-menu.js`. `data-oc-menu="off"` opts a menu out; menus without a role inside `<nav>` are left alone. |
| Blade `<x-oc::dropdown.item>`, `.label`, `.separator`, `.sub` | Menu parts as components; attributes such as `wire:click` go to the item |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Dropdown } from "@birdycom/omniaui-react";
<Dropdown />
<!-- Vue -->
import { OcDropdown } from "@birdycom/omniaui-vue";
<OcDropdown />
<!-- Laravel Blade -->
<x-oc::dropdown />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/dropdown.json` (also in the npm package).

### React

#### `<Dropdown>`

Trigger button + `<div class="oc-dropdown-menu" popover>`, wired with `popoverTarget` (native popover and anchor positioning, no state needed). `mode="toggle"`: `.oc-dropdown` + `.is-open` with state. 0.18.0: the WAI-ARIA menu button pattern (`menu.js`): role="menu" / "menuitem", aria-haspopup on the trigger; the first item gets the focus on open, ArrowDown / ArrowUp (round), Home / End and a letter move between the items, ArrowRight / ArrowLeft open and leave a sub-menu, Escape closes and focuses the trigger, Tab closes.

| Prop | Type | Description |
| --- | --- | --- |
| `trigger` | `ReactNode` | Content of the trigger button. |
| `triggerProps` | `ButtonProps` | Props for the trigger button (default variant `outline`). |
| `renderTrigger` | `(args: DropdownTriggerArgs) => ReactNode` | Your own trigger instead of the outline button (an icon button, a breadcrumb ellipsis, an avatar): `renderTrigger={({ props }) => <button className="oc-breadcrumb-ellipsis" {...props}>…</button>}`. |
| `mode` | `"popover" \| "toggle"` | `popover` (default): native popover in the top layer, no state. `toggle`: your own open state on a wrapper (`.oc-dropdown.is-open`), the menu stays in the page; it closes on an item click, an outside click and Esc. |
| `open` | `boolean` | Toggle mode: open state (controlled); with `onOpenChange`. |
| `defaultOpen` | `boolean` | Toggle mode: open on the first render (uncontrolled). |
| `onOpenChange` | `(open: boolean) => void` | Toggle mode: called with the new open state. |
| `wrapperClassName` | `string` | Toggle mode: class of the `.oc-dropdown` wrapper (`className` goes to the menu). |
| `triggerAsChild` | `boolean` | 0.18.0: merge the trigger props (`popoverTarget`, or the toggle props) into the `trigger` element itself (an icon button, an avatar button) instead of wrapping it in an outline Button. `trigger` must then be one element. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | 0.18.0: side of the trigger the menu opens on (`data-side`; default bottom, flips when there is no room). |
| `align` | `"start" \| "center" \| "end"` | 0.18.0: alignment along that side (`data-align`; default start). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcDropdown>`

Dropdown menu on the popover attribute + anchor positioning. The trigger is the `trigger` slot (scoped: { id }) or a default outline button showing `label`. Default slot = menu content (OcDropdownLabel / OcDropdownItem / OcDropdownSeparator / OcDropdownSub). Attributes land on the menu element. mode="toggle": your own state instead of the popover (.oc-dropdown + .is-open, v-model:open); the menu stays in the page and closes on an item click, an outside click and Esc. The trigger slot then gets { id, open, toggle }. 0.18.0: side (top | right | bottom | left) and align (start | center | end) place the menu (data-side / data-align); trigger-as-child merges popovertarget (or the toggle click) into the only element of the trigger slot, so the slot needs no wiring of its own. 0.18.0: the WAI-ARIA menu button pattern (menu.js): role="menu", aria-haspopup on the default trigger; the first item gets the focus on open, arrows (round), Home / End and a letter move between the items, ArrowRight / ArrowLeft open and leave a sub-menu, Escape closes and focuses the trigger, Tab closes. Your own trigger slot: add aria-haspopup="menu" to it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `mode` | `'popover' \| 'toggle'` | `'popover'` |  |
| `wrapperClass` | `string` | — |  |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | — | 0.18.0: side of the trigger the menu opens on (default bottom) |
| `align` | `'start' \| 'center' \| 'end'` | — | 0.18.0: alignment along that side (default start) |
| `triggerAsChild` | `boolean` | — | 0.18.0: merge the trigger wiring into the only element of the trigger slot |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Slot |
| --- |
| `trigger` |
| `default` |

#### `<OcDropdownItem>`

Menu item: <a> with `href`, otherwise <button>. checked (true/false) adds a check column, hint a muted text on the right, icon a webicon name ("mdi:pencil") in front of the label (slot `icon` for any other icon), icon-tone puts it in a soft tinted square, description (or slot `description`) a muted second line under the label. A click closes the popover menu around it; `keep-open` stops that (a check item stays open by default). destructive: a red item (.oc-dropdown-item--destructive); radio (with checked): role menuitemradio. 0.18.0: as-child renders the only slot element (a RouterLink, your own <a>) as the item: it gets the item class, the check column, icon, description and hint around its own text, and a click closes the menu. Every item has a menu role (menuitem, or menuitemcheckbox / menuitemradio); a role attribute of your own wins.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — |  |
| `checked` | `boolean` | `undefined` |  |
| `hint` | `string` | — |  |
| `icon` | `string` | — |  |
| `keepOpen` | `boolean` | `undefined` |  |
| `description` | `string` | — |  |
| `iconTone` | `'primary' \| 'success' \| 'warning' \| 'destructive' \| 'muted'` | — |  |
| `destructive` | `boolean` | — |  |
| `radio` | `boolean` | — |  |
| `asChild` | `boolean` | — |  |

| Event | Arguments |
| --- | --- |
| `click` | event: MouseEvent |

| Slot |
| --- |
| `default` |
| `icon` |
| `description` |

#### `<OcDropdownLabel>`

Heading inside a dropdown menu.

| Slot |
| --- |
| `default` |

#### `<OcDropdownRadioGroup>`

role="group" around OcDropdownRadioItem's (0.17.2): v-model is the chosen value; the item with that value is checked (role menuitemradio). A click on an item sets the v-model; like every check item it keeps the menu open.

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string \| undefined` | `undefined` |

| Slot |
| --- |
| `default` |

#### `<OcDropdownRadioItem>`

Radio item inside OcDropdownRadioGroup (0.17.2): an OcDropdownItem with radio and checked from the group's v-model. value: what this item stands for. Other props (icon, hint, description, keep-open, href ...) pass through to OcDropdownItem.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` _required_ | `string` | — |  |

| Event | Arguments |
| --- | --- |
| `click` | event: MouseEvent |

| Slot |
| --- |
| `icon` |
| `description` |
| `default` |

#### `<OcDropdownSeparator>`

Divider inside a dropdown menu.

### Blade

#### `<x-oc::dropdown>`

| Prop | Default |
| --- | --- |
| `label` | `'Options'` |
| `variant` | `'outline'` |
| `id` | `null` |
| `items` | `[]` |
| `mode` | `'popover'` |
| `open` | `false` |
| `triggerAttributes` | `[]` |
| `script` | `true` |
| `side` | `null` |
| `align` | `null` |

#### `<x-oc::dropdown.item>`

| Prop | Default |
| --- | --- |
| `href` | `null` |
| `icon` | `null` |
| `tone` | `null` |
| `description` | `null` |
| `hint` | `null` |
| `checked` | `null` |
| `radio` | `false` |
| `destructive` | `false` |
| `disabled` | `false` |

#### `<x-oc::dropdown.label>`

#### `<x-oc::dropdown.radio-group>`

| Prop | Default |
| --- | --- |
| `value` | `null` |
| `items` | `[]` |
| `model` | `null` |

#### `<x-oc::dropdown.radio-item>`

| Prop | Default |
| --- | --- |
| `value` | `null` |
| `checked` | `false` |
| `href` | `null` |
| `icon` | `null` |
| `tone` | `null` |
| `description` | `null` |
| `hint` | `null` |
| `destructive` | `false` |
| `disabled` | `false` |

#### `<x-oc::dropdown.separator>`

#### `<x-oc::dropdown.sub>`

| Prop | Default |
| --- | --- |
| `label` | `''` |
| `icon` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 24.0 | ✓ 78 |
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
| `packages/ui/snippets/dropdown.html` | Copy-paste markup |
| `packages/react/src/components/Dropdown.tsx` / `packages/vue/src/components/OcDropdown.vue` | Wrappers |
| `resources/views/components/dropdown.blade.php` | Laravel: `<x-oc::dropdown>` |
