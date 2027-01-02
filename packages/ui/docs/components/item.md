# Item

Source: https://omniaui.eu/ui/components/item (version 0.19.11)

A flexible row for lists of things: media on the left, title and description in the middle, actions on the right. Use it for settings rows, file lists, notifications and search results. It can be a `div`, `li` or a link. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/item.html`.

### As a React component

#### Item

HTML:

```html
<div class="oc-item oc-item--outline">
  <div class="oc-item-media oc-item-media--icon"><svg data-icon="mdi:shield-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M21 11c0 5.55-3.84 10.74-9 12c-5.16-1.26-9-6.45-9-12V5l9-4l9 4zm-9 10c3.75-1 7-5.46 7-9.78V6.3l-7-3.12L5 6.3v4.92C5 15.54 8.25 20 12 21" /></svg></div>
  <div class="oc-item-content">
    <p class="oc-item-title">Two-factor authentication</p>
    <p class="oc-item-description">Verify sign-ins with an authenticator app.</p>
  </div>
  <div class="oc-item-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Enable</button></div>
</div>
```

React:

```tsx
import { Button, Item, Webicon } from "@birdycom/omniaui-react";

export function Example({ onEnable }: { onEnable: () => void }) {
  return (
    <Item
      variant="outline"
      icon
      media={<Webicon name="mdi:shield-outline" />}
      title="Two-factor authentication"
      description="Verify sign-ins with an authenticator app."
      actions={<Button variant="outline" size="sm" onClick={onEnable}>Enable</Button>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcItem, OcWebicon } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ enable: [] }>()
</script>

<template>
  <OcItem variant="outline" icon title="Two-factor authentication" description="Verify sign-ins with an authenticator app.">
    <template #media><OcWebicon name="mdi:shield-outline" /></template>
    <template #actions><OcButton variant="outline" size="sm" @click="emit('enable')">Enable</OcButton></template>
  </OcItem>
</template>
```

Blade:

```blade
<x-oc::item variant="outline" title="Two-factor authentication" description="Verify sign-ins with an authenticator app.">
    <x-slot:media>
        <div class="oc-item-media oc-item-media--icon"><x-oc::webicon name="mdi:shield-outline" /></div>
    </x-slot:media>
    <x-slot:actions>
        <x-oc::button variant="outline" size="sm">Enable</x-oc::button>
    </x-slot:actions>
</x-oc::item>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TwoFactorItem extends Component
{
    public function enableTwoFactor()
    {
        return redirect('/user/two-factor');
    }

    public function render()
    {
        return view('livewire.two-factor-item');
    }
}

{{-- resources/views/livewire/two-factor-item.blade.php --}}
<div>
    <x-oc::item variant="outline" title="Two-factor authentication" description="Verify sign-ins with an authenticator app.">
        <x-slot:media>
            <div class="oc-item-media oc-item-media--icon"><x-oc::webicon name="mdi:shield-outline" /></div>
        </x-slot:media>
        <x-slot:actions>
            <x-oc::button variant="outline" size="sm" wire:click="enableTwoFactor">Enable</x-oc::button>
        </x-slot:actions>
    </x-oc::item>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-item oc-item--outline">
      <div class="oc-item-media oc-item-media--icon"><svg data-icon="mdi:shield-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M21 11c0 5.55-3.84 10.74-9 12c-5.16-1.26-9-6.45-9-12V5l9-4l9 4zm-9 10c3.75-1 7-5.46 7-9.78V6.3l-7-3.12L5 6.3v4.92C5 15.54 8.25 20 12 21" /></svg></div>
      <div class="oc-item-content">
        <p class="oc-item-title">Two-factor authentication</p>
        <p class="oc-item-description">Verify sign-ins with an authenticator app.</p>
      </div>
      <div class="oc-item-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Enable</button></div>
    </div>
    """
}
```

### Group, links and sizes

Wrap items in `.oc-item-group`; a link item gets a hover background.

#### Group, links and sizes

HTML:

```html
<div class="oc-item-group oc-item--outline round-theme p-0.2 border border-solid">
  <a class="oc-item oc-item--sm" href="/files/invoice-2026-014.pdf"><div class="oc-item-media oc-item-media--icon"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"/></svg></div><div class="oc-item-content"><p class="oc-item-title">invoice-2026-014.pdf</p><p class="oc-item-description">128 KB · today</p></div><div class="oc-item-actions"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg></div></a>
  <hr class="oc-item-separator">
  <a class="oc-item oc-item--sm" href="/files/contracts"><div class="oc-item-media oc-item-media--icon"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></div><div class="oc-item-content"><p class="oc-item-title">Contracts</p><p class="oc-item-description">12 files</p></div><div class="oc-item-actions"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg></div></a>
</div>

<div class="oc-item oc-item--muted">
  <div class="oc-item-content"><p class="oc-item-title">Invoices are sent at 08:00</p><p class="oc-item-description">Change the time in the settings of your company.</p></div>
</div>
```

React:

```tsx
import { Item, ItemGroup, ItemSeparator, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <ItemGroup className="oc-item--outline round-theme p-0.2 border border-solid">
        <Item size="sm" href="/files/invoice-2026-014.pdf" icon media={<Webicon name="mdi:file-document-outline" />}
          title="invoice-2026-014.pdf" description="128 KB · today" actions={<Webicon name="mdi:chevron-right" />} />
        <ItemSeparator />
        <Item size="sm" href="/files/contracts" icon media={<Webicon name="mdi:folder-outline" />}
          title="Contracts" description="12 files" actions={<Webicon name="mdi:chevron-right" />} />
      </ItemGroup>

      <Item variant="muted" title="Invoices are sent at 08:00" description="Change the time in the settings of your company." />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcItem, OcItemGroup, OcItemSeparator, OcWebicon } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcItemGroup class="oc-item--outline round-theme p-0.2 border border-solid">
    <OcItem size="sm" href="/files/invoice-2026-014.pdf" icon title="invoice-2026-014.pdf" description="128 KB · today">
      <template #media><OcWebicon name="mdi:file-document-outline" /></template>
      <template #actions><OcWebicon name="mdi:chevron-right" /></template>
    </OcItem>
    <OcItemSeparator />
    <OcItem size="sm" href="/files/contracts" icon title="Contracts" description="12 files">
      <template #media><OcWebicon name="mdi:folder-outline" /></template>
      <template #actions><OcWebicon name="mdi:chevron-right" /></template>
    </OcItem>
  </OcItemGroup>

  <OcItem variant="muted" title="Invoices are sent at 08:00" description="Change the time in the settings of your company." />
</template>
```

Blade:

```blade
<x-oc::item.group outline>
    <x-oc::item size="sm" href="/files/invoice-2026-014.pdf" title="invoice-2026-014.pdf" description="128 KB · today">
        <x-slot:media>
            <div class="oc-item-media oc-item-media--icon"><x-oc::webicon name="mdi:file-document-outline" /></div>
        </x-slot:media>
        <x-slot:actions>
            <x-oc::webicon name="mdi:chevron-right" />
        </x-slot:actions>
    </x-oc::item>
    <x-oc::item.separator />
    <x-oc::item size="sm" href="/files/contracts" title="Contracts" description="12 files">
        <x-slot:media>
            <div class="oc-item-media oc-item-media--icon"><x-oc::webicon name="mdi:folder-outline" /></div>
        </x-slot:media>
        <x-slot:actions>
            <x-oc::webicon name="mdi:chevron-right" />
        </x-slot:actions>
    </x-oc::item>
</x-oc::item.group>

<x-oc::item variant="muted" title="Invoices are sent at 08:00" description="Change the time in the settings of your company." />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FileItems extends Component
{
    public function render()
    {
        return view('livewire.file-items');
    }
}

{{-- resources/views/livewire/file-items.blade.php --}}
<div>
    <x-oc::item.group outline>
        <x-oc::item size="sm" href="/files/invoice-2026-014.pdf" title="invoice-2026-014.pdf" description="128 KB · today">
            <x-slot:media>
                <div class="oc-item-media oc-item-media--icon"><x-oc::webicon name="mdi:file-document-outline" /></div>
            </x-slot:media>
            <x-slot:actions>
                <x-oc::webicon name="mdi:chevron-right" />
            </x-slot:actions>
        </x-oc::item>
        <x-oc::item.separator />
        <x-oc::item size="sm" href="/files/contracts" title="Contracts" description="12 files">
            <x-slot:media>
                <div class="oc-item-media oc-item-media--icon"><x-oc::webicon name="mdi:folder-outline" /></div>
            </x-slot:media>
            <x-slot:actions>
                <x-oc::webicon name="mdi:chevron-right" />
            </x-slot:actions>
        </x-oc::item>
    </x-oc::item.group>

    <x-oc::item variant="muted" title="Invoices are sent at 08:00" description="Change the time in the settings of your company." />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-item-group oc-item--outline round-theme p-0.2 border border-solid">
      <a class="oc-item oc-item--sm" href="/files/invoice-2026-014.pdf"><div class="oc-item-media oc-item-media--icon"><svg data-icon="mdi:file-document-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"/></svg></div><div class="oc-item-content"><p class="oc-item-title">invoice-2026-014.pdf</p><p class="oc-item-description">128 KB · today</p></div><div class="oc-item-actions"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg></div></a>
      <hr class="oc-item-separator">
      <a class="oc-item oc-item--sm" href="/files/contracts"><div class="oc-item-media oc-item-media--icon"><svg data-icon="mdi:folder-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg></div><div class="oc-item-content"><p class="oc-item-title">Contracts</p><p class="oc-item-description">12 files</p></div><div class="oc-item-actions"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg></div></a>
    </div>

    <div class="oc-item oc-item--muted">
      <div class="oc-item-content"><p class="oc-item-title">Invoices are sent at 08:00</p><p class="oc-item-description">Change the time in the settings of your company.</p></div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-item` | Row; --outline, --muted, --sm, --interactive |
| `.oc-item-media` | Left slot; --icon, --image |
| `.oc-item-content / -title / -description` | Text column |
| `.oc-item-actions` | Right slot |
| `.oc-item-group / .oc-item-separator` | List and divider (Blade `<x-oc::item.group>` and `<x-oc::item.separator>`) |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `flex-wrap` | Actions wrap below the text on narrow containers |
| `text-wrap` | Balanced descriptions |

### Anatomy

- **Root**`.oc-item`: wraps on narrow screens, the content basis is`14rem`.
- **Media**`.oc-item-media`with`--icon`or`--image`.
- **Content**title (weight 500) and a muted description.
- **Actions**right aligned buttons or a chevron.

### Accessibility and keyboard

### Accessibility

- Make the whole row a link (`a.oc-item`) when it navigates; do not nest interactive elements inside that link.
- For lists use`<ul>`/`<li class="oc-item">`so the count is announced.
- Decorative icons:`aria-hidden="true"`.

### Keyboard

- Link items are focusable withTaband show a focus ring; actions are ordinary buttons.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Item } from "@birdycom/omniaui-react";
<Item />
<!-- Vue -->
import { OcItem } from "@birdycom/omniaui-vue";
<OcItem />
<!-- Laravel Blade -->
<x-oc::item />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/item.json` (also in the npm package).

### React

#### `<Item>`

| Prop | Type | Description |
| --- | --- | --- |
| `checked` | `boolean` | A check column: true or false makes it a check item (role menuitemcheckbox, ✓ when true). |
| `hint` | `ReactNode` | Muted text on the right ("Ctrl+Q", "2 h"). |
| `icon` | `ReactNode` | Icon in front of the label: a webicon name ("mdi:pencil") or any node. Items without one line up with the others. |
| `keepOpen` | `boolean` | Keep the menu open after a click. Default: a check item stays open, every other item closes the menu. |
| `description` | `ReactNode` | Muted second line under the label (may wrap): what the choice does. |
| `iconTone` | `DropdownIconTone` | The icon in a soft tinted square of this color. |
| `destructive` | `boolean` | A red item for a destructive action (`oc-dropdown-item--destructive`). |
| `radio` | `boolean` | With `checked`: a radio item (role menuitemradio) instead of a check item. |
| `asChild` | `boolean` | 0.18.0: render the only child (a router `<Link>`, your own `<a>`) as the item: it gets the item class, the icon, hint and check column around its own text, and a click closes the menu. |
| `href` _required_ | `string` |  |

Also accepts the attributes of `AnchorHTMLAttributes<HTMLAnchorElement>, ButtonHTMLAttributes<HTMLButtonElement>`.

### Vue

#### `<OcItem>`

List row. Renders <a> when `href` is set. Slots: media (left; `icon` boxes it, `image` makes it an image), default (replaces title + description), actions (right), header / footer (full-width rows). Classes: .oc-item(--outline/--muted/--sm/--interactive), -media(--icon/--image), -content, -title, -description, -actions, -header, -footer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'outline' \| 'muted'` | `'default'` |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |
| `interactive` | `boolean` | — |  |
| `href` | `string` | — |  |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `icon` | `boolean` | — |  |
| `image` | `boolean` | — |  |

| Slot |
| --- |
| `header` |
| `media` |
| `default` |
| `actions` |
| `footer` |

#### `<OcItemGroup>`

Vertical list of OcItem. `separated` puts a separator between the direct children is left to OcItemSeparator. Class: .oc-item-group

| Slot |
| --- |
| `default` |

#### `<OcItemSeparator>`

Divider between items in an OcItemGroup. Class: .oc-item-separator

### Blade

#### `<x-oc::item>`

| Prop | Default |
| --- | --- |
| `variant` | `null` |
| `size` | `null` |
| `href` | `null` |
| `title` | `null` |
| `description` | `null` |

#### `<x-oc::item.group>`

| Prop | Default |
| --- | --- |
| `outline` | `false` |

#### `<x-oc::item.separator>`

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`flex-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 28 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 28 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`text-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap) | ✓ 114 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 100 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 23.0 | ✓ 76 |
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
| `packages/ui/snippets/item.html` | Copy-paste markup |
| `packages/react/src/components/Item.tsx` / `packages/vue/src/components/OcItem.vue` | Wrappers |
| `resources/views/components/item.blade.php` | Laravel: `<x-oc::item>` |
