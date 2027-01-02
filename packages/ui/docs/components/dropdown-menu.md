# Dropdown menu extras

Source: https://omniaui.eu/ui/components/dropdown-menu (version 0.19.11)

Sub-menus, checkbox items, radio items, shortcuts, destructive and disabled items for the [dropdown](./dropdown.md). The same classes work in the menubar and the context menu. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/dropdown-menu.html`.

### Sub-menu, check items and a destructive item

Check and radio items, a key hint, a sub-menu that opens on hover and focus, a disabled and a red item. As components: `DropdownSub` / `OcDropdownSub` / `<x-oc::dropdown.sub>`, and `checked`, `radio` and `destructive` on the item.

#### Dropdown menu extras

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-dd-extras">Open menu</button>
<div class="oc-dropdown-menu" id="oc-dd-extras" popover="" role="menu">
  <div class="oc-dropdown-label">Appearance</div>
  <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">Status bar <span class="oc-dropdown-shortcut">Ctrl B</span></button>
  <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="false">Activity bar</button>
  <div class="oc-dropdown-separator" role="separator"></div>
  <div class="oc-dropdown-label">Panel position</div>
  <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="false">Top</button>
  <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="true">Bottom</button>
  <div class="oc-dropdown-separator" role="separator"></div>
  <div class="oc-dropdown-sub">
    <button class="oc-dropdown-item" type="button" role="menuitem" aria-haspopup="menu">More tools</button>
    <div class="oc-dropdown-submenu" role="menu">
      <button class="oc-dropdown-item" type="button" role="menuitem">Save page as…</button>
      <button class="oc-dropdown-item" type="button" role="menuitem">Developer tools</button>
    </div>
  </div>
  <button class="oc-dropdown-item" type="button" role="menuitem" aria-disabled="true">Disabled item</button>
  <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem">Delete</button>
</div>
```

React:

```tsx
const [statusBar, setStatusBar] = useState(true);
const [activityBar, setActivityBar] = useState(false);
const [panel, setPanel] = useState<"top" | "bottom">("bottom");

<Dropdown trigger="Open menu" role="menu">
  <DropdownLabel>Appearance</DropdownLabel>
  <DropdownItem checked={statusBar} hint="Ctrl B" onClick={() => setStatusBar(!statusBar)}>Status bar</DropdownItem>
  <DropdownItem checked={activityBar} onClick={() => setActivityBar(!activityBar)}>Activity bar</DropdownItem>
  <DropdownSeparator role="separator" />
  <DropdownLabel>Panel position</DropdownLabel>
  <DropdownItem checked={panel === "top"} radio onClick={() => setPanel("top")}>Top</DropdownItem>
  <DropdownItem checked={panel === "bottom"} radio onClick={() => setPanel("bottom")}>Bottom</DropdownItem>
  <DropdownSeparator role="separator" />
  <DropdownSub label="More tools">
    <DropdownItem role="menuitem" onClick={savePage}>Save page as…</DropdownItem>
    <DropdownItem role="menuitem" onClick={openDevTools}>Developer tools</DropdownItem>
  </DropdownSub>
  <DropdownItem role="menuitem" aria-disabled="true">Disabled item</DropdownItem>
  <DropdownItem role="menuitem" destructive onClick={remove}>Delete</DropdownItem>
</Dropdown>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDropdown, OcDropdownItem, OcDropdownLabel, OcDropdownSeparator, OcDropdownSub } from '@birdycom/omniaui-vue'

const statusBar = ref(true)
const activityBar = ref(false)
const panel = ref<'top' | 'bottom'>('bottom')
const emit = defineEmits<{ savePage: []; devTools: []; remove: [] }>()
</script>

<template>
  <OcDropdown label="Open menu" role="menu">
    <OcDropdownLabel>Appearance</OcDropdownLabel>
    <OcDropdownItem :checked="statusBar" hint="Ctrl B" @click="statusBar = !statusBar">Status bar</OcDropdownItem>
    <OcDropdownItem :checked="activityBar" @click="activityBar = !activityBar">Activity bar</OcDropdownItem>
    <OcDropdownSeparator role="separator" />
    <OcDropdownLabel>Panel position</OcDropdownLabel>
    <OcDropdownItem :checked="panel === 'top'" radio @click="panel = 'top'">Top</OcDropdownItem>
    <OcDropdownItem :checked="panel === 'bottom'" radio @click="panel = 'bottom'">Bottom</OcDropdownItem>
    <OcDropdownSeparator role="separator" />
    <OcDropdownSub label="More tools">
      <OcDropdownItem role="menuitem" @click="emit('savePage')">Save page as…</OcDropdownItem>
      <OcDropdownItem role="menuitem" @click="emit('devTools')">Developer tools</OcDropdownItem>
    </OcDropdownSub>
    <OcDropdownItem role="menuitem" aria-disabled="true">Disabled item</OcDropdownItem>
    <OcDropdownItem role="menuitem" destructive @click="emit('remove')">Delete</OcDropdownItem>
  </OcDropdown>
</template>
```

Blade:

```blade
<x-oc::dropdown label="Open menu" id="dd-extras" role="menu">
    <x-oc::dropdown.label>Appearance</x-oc::dropdown.label>
    <x-oc::dropdown.item :checked="true" hint="Ctrl B">Status bar</x-oc::dropdown.item>
    <x-oc::dropdown.item :checked="false">Activity bar</x-oc::dropdown.item>
    <x-oc::dropdown.separator />
    <x-oc::dropdown.label>Panel position</x-oc::dropdown.label>
    <x-oc::dropdown.item :checked="false" radio>Top</x-oc::dropdown.item>
    <x-oc::dropdown.item :checked="true" radio>Bottom</x-oc::dropdown.item>
    <x-oc::dropdown.separator />
    <x-oc::dropdown.sub label="More tools">
        <x-oc::dropdown.item role="menuitem" href="/page/save">Save page as…</x-oc::dropdown.item>
        <x-oc::dropdown.item role="menuitem" href="/tools/developer">Developer tools</x-oc::dropdown.item>
    </x-oc::dropdown.sub>
    <x-oc::dropdown.item role="menuitem" disabled>Disabled item</x-oc::dropdown.item>
    <x-oc::dropdown.item role="menuitem" destructive>Delete</x-oc::dropdown.item>
</x-oc::dropdown>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ViewMenu extends Component
{
    public bool $statusBar = true;

    public bool $activityBar = false;

    public string $panel = 'bottom';

    public function toggleStatusBar(): void
    {
        $this->statusBar = ! $this->statusBar;
    }

    public function toggleActivityBar(): void
    {
        $this->activityBar = ! $this->activityBar;
    }

    public function setPanel(string $position): void
    {
        $this->panel = in_array($position, ['top', 'bottom'], true) ? $position : 'bottom';
    }

    public function delete(): void
    {
        // delete the item, then redirect or toast
    }

    public function render()
    {
        return view('livewire.view-menu');
    }
}

{{-- resources/views/livewire/view-menu.blade.php --}}
<div>
    <x-oc::dropdown label="Open menu" id="dd-extras" role="menu">
        <x-oc::dropdown.label>Appearance</x-oc::dropdown.label>
        <x-oc::dropdown.item :checked="$statusBar" hint="Ctrl B" wire:click="toggleStatusBar">Status bar</x-oc::dropdown.item>
        <x-oc::dropdown.item :checked="$activityBar" wire:click="toggleActivityBar">Activity bar</x-oc::dropdown.item>
        <x-oc::dropdown.separator />
        <x-oc::dropdown.label>Panel position</x-oc::dropdown.label>
        <x-oc::dropdown.item :checked="$panel === 'top'" radio wire:click="setPanel('top')">Top</x-oc::dropdown.item>
        <x-oc::dropdown.item :checked="$panel === 'bottom'" radio wire:click="setPanel('bottom')">Bottom</x-oc::dropdown.item>
        <x-oc::dropdown.separator />
        <x-oc::dropdown.sub label="More tools">
            <x-oc::dropdown.item role="menuitem" href="/page/save" wire:navigate>Save page as…</x-oc::dropdown.item>
            <x-oc::dropdown.item role="menuitem" href="/tools/developer" wire:navigate>Developer tools</x-oc::dropdown.item>
        </x-oc::dropdown.sub>
        <x-oc::dropdown.item role="menuitem" disabled>Disabled item</x-oc::dropdown.item>
        <x-oc::dropdown.item role="menuitem" destructive wire:click="delete" wire:confirm="Delete this item?">Delete</x-oc::dropdown.item>
    </x-oc::dropdown>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-dd-extras">Open menu</button>
    <div class="oc-dropdown-menu" id="oc-dd-extras" popover="" role="menu">
      <div class="oc-dropdown-label">Appearance</div>
      <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="true">Status bar <span class="oc-dropdown-shortcut">Ctrl B</span></button>
      <button class="oc-dropdown-item" type="button" role="menuitemcheckbox" aria-checked="false">Activity bar</button>
      <div class="oc-dropdown-separator" role="separator"></div>
      <div class="oc-dropdown-label">Panel position</div>
      <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="false">Top</button>
      <button class="oc-dropdown-item" type="button" role="menuitemradio" aria-checked="true">Bottom</button>
      <div class="oc-dropdown-separator" role="separator"></div>
      <div class="oc-dropdown-sub">
        <button class="oc-dropdown-item" type="button" role="menuitem" aria-haspopup="menu">More tools</button>
        <div class="oc-dropdown-submenu" role="menu">
          <button class="oc-dropdown-item" type="button" role="menuitem">Save page as…</button>
          <button class="oc-dropdown-item" type="button" role="menuitem">Developer tools</button>
        </div>
      </div>
      <button class="oc-dropdown-item" type="button" role="menuitem" aria-disabled="true">Disabled item</button>
      <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem">Delete</button>
    </div>
    """
}
```

### With icons

Put a `.oc-dropdown-icon` first in an item: a 1rem webicon in the muted color that takes the text color on hover (and red on a destructive item). "Mark as paid" has no icon and its label still starts in the same column. Open the menu and move through it with Tab.

#### Dropdown menu - with icons

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-dd-icons">Actions</button>
<div class="oc-dropdown-menu" id="oc-dd-icons" popover="" role="menu">
  <div class="oc-dropdown-label">Invoice 1</div>
  <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></span>Edit <span class="oc-dropdown-shortcut">E</span></button>
  <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
  <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:email-outline" aria-hidden="true"></iconify-icon></span>Send to Customer 1</button>
  <button class="oc-dropdown-item" type="button" role="menuitem">Mark as paid</button>
  <div class="oc-dropdown-separator" role="separator"></div>
  <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:delete-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
</div>
```

React:

```tsx
<Dropdown trigger="Actions">
  <DropdownLabel>Invoice 1</DropdownLabel>
  <DropdownItem icon="mdi:pencil-outline" hint="E">Edit</DropdownItem>
  <DropdownItem icon="mdi:content-copy">Duplicate</DropdownItem>
  <DropdownItem icon="mdi:email-outline">Send to Customer 1</DropdownItem>
  <DropdownItem>Mark as paid</DropdownItem>
  <DropdownSeparator />
  <DropdownItem icon="mdi:delete-outline" destructive>Delete</DropdownItem>
</Dropdown>
```

Vue:

```vue
<OcDropdown label="Actions">
  <OcDropdownLabel>Invoice 1</OcDropdownLabel>
  <OcDropdownItem icon="mdi:pencil-outline" hint="E">Edit</OcDropdownItem>
  <OcDropdownItem icon="mdi:content-copy">Duplicate</OcDropdownItem>
  <OcDropdownItem icon="mdi:email-outline">Send to Customer 1</OcDropdownItem>
  <OcDropdownItem>Mark as paid</OcDropdownItem>
  <OcDropdownSeparator />
  <OcDropdownItem icon="mdi:delete-outline" destructive>Delete</OcDropdownItem>
</OcDropdown>
```

Blade:

```blade
<x-oc::dropdown label="Actions" :items="[
    ['group' => 'Invoice 1'],
    ['label' => 'Edit', 'href' => '/invoices/1/edit', 'icon' => 'mdi:pencil-outline'],
    ['label' => 'Duplicate', 'href' => '/invoices/1/copy', 'icon' => 'mdi:content-copy'],
    ['label' => 'Send to Customer 1', 'href' => '/invoices/1/send', 'icon' => 'mdi:email-outline'],
    ['label' => 'Mark as paid', 'href' => '/invoices/1/paid'],
    ['separator' => true],
]">
    <form method="POST" action="/invoices/1" class="contents">
        @csrf
        @method('DELETE')
        <x-oc::dropdown.item type="submit" icon="mdi:delete-outline" destructive>Delete</x-oc::dropdown.item>
    </form>
</x-oc::dropdown>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceActions extends Component
{
    public int $invoice = 1;

    public string $customer = 'Customer 1';

    public function duplicate(): void
    {
        // copy the invoice, then redirect to the copy
    }

    public function send(): void
    {
        // mail the invoice to the customer
    }

    public function markPaid(): void
    {
        // set the payment date
    }

    public function delete(): void
    {
        // delete the invoice
    }

    public function render()
    {
        return view('livewire.invoice-actions');
    }
}

{{-- resources/views/livewire/invoice-actions.blade.php --}}
<div>
    <x-oc::dropdown label="Actions" role="menu">
        <x-oc::dropdown.label>Invoice {{ $invoice }}</x-oc::dropdown.label>
        <x-oc::dropdown.item role="menuitem" href="/invoices/{{ $invoice }}/edit" icon="mdi:pencil-outline" hint="E" wire:navigate>Edit</x-oc::dropdown.item>
        <x-oc::dropdown.item role="menuitem" icon="mdi:content-copy" wire:click="duplicate">Duplicate</x-oc::dropdown.item>
        <x-oc::dropdown.item role="menuitem" icon="mdi:email-outline" wire:click="send">Send to {{ $customer }}</x-oc::dropdown.item>
        <x-oc::dropdown.item role="menuitem" wire:click="markPaid">Mark as paid</x-oc::dropdown.item>
        <x-oc::dropdown.separator />
        <x-oc::dropdown.item role="menuitem" icon="mdi:delete-outline" destructive wire:click="delete" wire:confirm="Delete invoice {{ $invoice }}?">Delete</x-oc::dropdown.item>
    </x-oc::dropdown>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:content-copy mdi:delete-outline mdi:email-outline mdi:pencil-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-dd-icons">Actions</button>
    <div class="oc-dropdown-menu" id="oc-dd-icons" popover="" role="menu">
      <div class="oc-dropdown-label">Invoice 1</div>
      <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:pencil-outline")}</span>Edit <span class="oc-dropdown-shortcut">E</span></button>
      <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:content-copy")}</span>Duplicate</button>
      <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:email-outline")}</span>Send to Customer 1</button>
      <button class="oc-dropdown-item" type="button" role="menuitem">Mark as paid</button>
      <div class="oc-dropdown-separator" role="separator"></div>
      <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" role="menuitem"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:delete-outline")}</span>Delete</button>
    </div>
    """
}
```

### With a description and a tinted icon

For a menu where each choice needs a word of explanation: wrap the label in `.oc-dropdown-text` and add a `.oc-dropdown-desc` under it, a muted second line that may wrap (the menu stays at most 22rem wide). `.oc-dropdown-icon--primary`, `--success`, `--warning`, `--destructive` or `--muted` put the icon in a soft tinted square of that color, so the kinds are easy to tell apart. React and Vue: `description` and `iconTone` on the item; Blade: `'description'` and `'tone'`.

#### Dropdown menu - with a description

HTML:

```html
<button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-dd-desc">New step</button>
<div class="oc-dropdown-menu" id="oc-dd-desc" popover="" role="menu">
  <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon oc-dropdown-icon--primary" aria-hidden="true"><iconify-icon icon="mdi:map-marker-outline" aria-hidden="true"></iconify-icon></span><span class="oc-dropdown-text"><span>Location</span><span class="oc-dropdown-desc">Reached when the visitor is near the spot</span></span></button>
  <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon oc-dropdown-icon--success" aria-hidden="true"><iconify-icon icon="mdi:qrcode" aria-hidden="true"></iconify-icon></span><span class="oc-dropdown-text"><span>Scan</span><span class="oc-dropdown-desc">Unlocked by scanning a printed code</span></span></button>
  <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon oc-dropdown-icon--warning" aria-hidden="true"><iconify-icon icon="mdi:help-circle-outline" aria-hidden="true"></iconify-icon></span><span class="oc-dropdown-text"><span>Question</span><span class="oc-dropdown-desc">A question with one or more right answers</span></span></button>
  <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon oc-dropdown-icon--muted" aria-hidden="true"><iconify-icon icon="mdi:text" aria-hidden="true"></iconify-icon></span><span class="oc-dropdown-text"><span>Text only</span><span class="oc-dropdown-desc">Information without a task</span></span></button>
</div>
```

React:

```tsx
<Dropdown trigger="New step">
  <DropdownItem icon="mdi:map-marker-outline" iconTone="primary" description="Reached when the visitor is near the spot">Location</DropdownItem>
  <DropdownItem icon="mdi:qrcode" iconTone="success" description="Unlocked by scanning a printed code">Scan</DropdownItem>
  <DropdownItem icon="mdi:help-circle-outline" iconTone="warning" description="A question with one or more right answers">Question</DropdownItem>
  <DropdownItem icon="mdi:text" iconTone="muted" description="Information without a task">Text only</DropdownItem>
</Dropdown>
```

Vue:

```vue
<OcDropdown label="New step">
  <OcDropdownItem icon="mdi:map-marker-outline" icon-tone="primary" description="Reached when the visitor is near the spot">Location</OcDropdownItem>
  <OcDropdownItem icon="mdi:qrcode" icon-tone="success" description="Unlocked by scanning a printed code">Scan</OcDropdownItem>
  <OcDropdownItem icon="mdi:help-circle-outline" icon-tone="warning" description="A question with one or more right answers">Question</OcDropdownItem>
  <OcDropdownItem icon="mdi:text" icon-tone="muted" description="Information without a task">Text only</OcDropdownItem>
</OcDropdown>
```

Blade:

```blade
<x-oc::dropdown label="New step" :items="[
    ['label' => 'Location', 'href' => '/steps/new/location', 'icon' => 'mdi:map-marker-outline', 'tone' => 'primary', 'description' => 'Reached when the visitor is near the spot'],
    ['label' => 'Scan', 'href' => '/steps/new/scan', 'icon' => 'mdi:qrcode', 'tone' => 'success', 'description' => 'Unlocked by scanning a printed code'],
    ['label' => 'Question', 'href' => '/steps/new/question', 'icon' => 'mdi:help-circle-outline', 'tone' => 'warning', 'description' => 'A question with one or more right answers'],
    ['label' => 'Text only', 'href' => '/steps/new/text', 'icon' => 'mdi:text', 'tone' => 'muted', 'description' => 'Information without a task'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class NewStepMenu extends Component
{
    /** @var array<string, array{icon: string, tone: string, label: string, description: string}> */
    public array $types = [
        'location' => ['icon' => 'mdi:map-marker-outline', 'tone' => 'primary', 'label' => 'Location', 'description' => 'Reached when the visitor is near the spot'],
        'scan' => ['icon' => 'mdi:qrcode', 'tone' => 'success', 'label' => 'Scan', 'description' => 'Unlocked by scanning a printed code'],
        'question' => ['icon' => 'mdi:help-circle-outline', 'tone' => 'warning', 'label' => 'Question', 'description' => 'A question with one or more right answers'],
        'text' => ['icon' => 'mdi:text', 'tone' => 'muted', 'label' => 'Text only', 'description' => 'Information without a task'],
    ];

    public ?string $added = null;

    public function add(string $type): void
    {
        $this->added = array_key_exists($type, $this->types) ? $type : null;
    }

    public function render()
    {
        return view('livewire.new-step-menu');
    }
}

{{-- resources/views/livewire/new-step-menu.blade.php --}}
<div>
    <x-oc::dropdown label="New step" role="menu">
        @foreach ($types as $type => $step)
            <x-oc::dropdown.item role="menuitem" :icon="$step['icon']" :tone="$step['tone']" :description="$step['description']" wire:click="add('{{ $type }}')">{{ $step['label'] }}</x-oc::dropdown.item>
        @endforeach
    </x-oc::dropdown>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:help-circle-outline mdi:map-marker-outline mdi:qrcode mdi:text --out icons.blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" type="button" popovertarget="oc-dd-desc">New step</button>
    <div class="oc-dropdown-menu" id="oc-dd-desc" popover="" role="menu">
      <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon oc-dropdown-icon--primary" aria-hidden="true">${my_app.icons.webicon("mdi:map-marker-outline")}</span><span class="oc-dropdown-text"><span>Location</span><span class="oc-dropdown-desc">Reached when the visitor is near the spot</span></span></button>
      <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon oc-dropdown-icon--success" aria-hidden="true">${my_app.icons.webicon("mdi:qrcode")}</span><span class="oc-dropdown-text"><span>Scan</span><span class="oc-dropdown-desc">Unlocked by scanning a printed code</span></span></button>
      <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon oc-dropdown-icon--warning" aria-hidden="true">${my_app.icons.webicon("mdi:help-circle-outline")}</span><span class="oc-dropdown-text"><span>Question</span><span class="oc-dropdown-desc">A question with one or more right answers</span></span></button>
      <button class="oc-dropdown-item" type="button" role="menuitem"><span class="oc-dropdown-icon oc-dropdown-icon--muted" aria-hidden="true">${my_app.icons.webicon("mdi:text")}</span><span class="oc-dropdown-text"><span>Text only</span><span class="oc-dropdown-desc">Information without a task</span></span></button>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-dropdown-sub / .oc-dropdown-submenu` | Nested menu |
| `[role=menuitemcheckbox\|menuitemradio][aria-checked]` | Items with a mark |
| `.oc-dropdown-shortcut` | Key hint |
| `.oc-dropdown-item--destructive` | Red item |
| `.oc-dropdown-icon` | Icon in front of the label (svg, `iconify-icon` or img, 1rem). Plain items without one line up with the others. React / Vue: `icon="mdi:…"` on the item; Blade: `'icon'` in an item |
| `.oc-dropdown-icon--primary\|success\|warning\|destructive\|muted` | The icon in a soft tinted square (1.75rem). React / Vue: `iconTone`; Blade: `'tone'` |
| `.oc-dropdown-text > span + .oc-dropdown-desc` | Label with a muted second line under it. React / Vue: `description`; Blade: `'description'` |
| React `<DropdownItem>`, Vue `<OcDropdownItem>` | A click closes the menu around the item (`hidePopover()`). `keepOpen` / `keep-open` keeps it open; a check item (`checked`) stays open by default, and `event.preventDefault()` in your click handler also keeps it open. |
| `.oc-dropdown-item[aria-disabled=true]` | Disabled item |
| Components (0.17.0) | React `<DropdownSub label>`, Vue `<OcDropdownSub>`, Blade `<x-oc::dropdown.sub>` for a sub-menu; `destructive` and `radio` (with `checked`) on the item. Blade `<x-oc::dropdown.item>` takes `href`, `icon`, `tone`, `description`, `hint`, `checked`, `radio`, `destructive` and `disabled`; other attributes (`wire:click`) go to the item |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `translate` | Sub-menu slides in |
| `visibility` | Sub-menu hidden until hover or focus |

### Anatomy

- **Check / radio items**the indicator is a pseudo-element shown when`aria-checked="true"`, so state and visual cannot drift apart. Your click handler flips the attribute.
- **Sub-menu**a`.oc-dropdown-sub`wrapper (position: relative) with a trigger item and an absolutely positioned`.oc-dropdown-submenu`; opens with`:hover`and`:focus-within`.
- **Shortcut**push key hints right with`.oc-dropdown-shortcut`(can contain`kbd.oc-kbd`).

### Accessibility and keyboard

### Accessibility

- Use`role="menu"`on the panel and`menuitem`,`menuitemcheckbox`,`menuitemradio`on items; set`aria-haspopup="menu"`on sub-menu triggers.
- Sub-menus open on focus-within, so keyboard users reach them withTab; full roving arrow-key handling is wrapper responsibility.

### Keyboard

- Enter/Spaceactivates an item,Esccloses the popover. Wrapper:→opens a sub-menu,←closes it.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/dropdown-menu.json` (also in the npm package).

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

#### `<OcDropdownSub>`

An item that opens a nested menu on hover and focus (.oc-dropdown-sub > item + .oc-dropdown-submenu). label (or slot `label`): text of the item; icon: a webicon name in front of it. Default slot = the items of the sub-menu.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `icon` | `string` | — |  |

| Slot |
| --- |
| `label` |
| `default` |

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
| `packages/ui/snippets/dropdown-menu.html` | Copy-paste markup |
