# Empty state

Source: https://omniaui.eu/ui/components/empty-state (version 0.19.11)

Shown inside a table cell, card or panel when there is nothing to list yet. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/empty-state.html`.

#### Empty state

HTML:

```html
<div class="oc-empty">
  <span class="oc-empty-icon" aria-hidden="true">+</span>
  <h3 class="oc-empty-title">No contacts yet</h3>
  <p class="oc-empty-text">Add your first contact to start tracking conversations and invoices.</p>
  <div class="oc-empty-actions">
    <button class="oc-btn" type="button">New contact</button>
    <button class="oc-btn oc-btn--outline" type="button">Import</button>
  </div>
</div>
```

React:

```tsx
<EmptyState
  icon="+"
  title="No contacts yet"
  description="Add your first contact to start tracking conversations and invoices."
  actions={<>
    <Button onClick={create}>New contact</Button>
    <Button variant="outline" onClick={openImport}>Import</Button>
  </>}
/>
```

Vue:

```vue
<OcEmptyState icon="+" title="No contacts yet" text="Add your first contact to start tracking conversations and invoices.">
  <template #actions>
    <OcButton @click="create">New contact</OcButton>
    <OcButton variant="outline" @click="openImport">Import</OcButton>
  </template>
</OcEmptyState>
```

Blade:

```blade
<x-oc::empty-state title="No contacts yet" text="Add your first contact to start tracking conversations and invoices.">
    <x-oc::button href="/contacts/create">New contact</x-oc::button>
    <x-oc::button variant="outline" href="/contacts/import">Import</x-oc::button>
</x-oc::empty-state>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactList extends Component
{
    /** @var list<array{name: string}> */
    public array $contacts = [];

    public function create(): void
    {
        $this->redirect('/contacts/create', navigate: true);
    }

    public function import(): void
    {
        $this->redirect('/contacts/import', navigate: true);
    }

    public function render()
    {
        return view('livewire.contact-list');
    }
}

{{-- resources/views/livewire/contact-list.blade.php --}}
<div>
    @forelse ($contacts as $contact)
        <p wire:key="contact-{{ $loop->index }}">{{ $contact['name'] }}</p>
    @empty
        <x-oc::empty-state title="No contacts yet" text="Add your first contact to start tracking conversations and invoices.">
            <x-oc::button wire:click="create">New contact</x-oc::button>
            <x-oc::button variant="outline" wire:click="import">Import</x-oc::button>
        </x-oc::empty-state>
    @endforelse
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-empty">
      <span class="oc-empty-icon" aria-hidden="true">+</span>
      <h3 class="oc-empty-title">No contacts yet</h3>
      <p class="oc-empty-text">Add your first contact to start tracking conversations and invoices.</p>
      <div class="oc-empty-actions">
        <button class="oc-btn" type="button">New contact</button>
        <button class="oc-btn oc-btn--outline" type="button">Import</button>
      </div>
    </div>
    """
}
```

### Locked: opens later

For content that opens later: when you are in a zone, after you scan a code, at a set time. `.oc-empty--locked` gives a dashed frame and puts the icon in the brand color, `.oc-empty-meta` says what is left, and the buttons offer another way in. React and Vue: `locked` (a lock icon unless you pass one) and `meta`; Blade the same.

#### Empty state - locked

HTML:

```html
<div class="oc-card-grid oc-card-grid--fit oc-card-grid--subgrid w-full oc-card-grid--min-16 oc-card-grid--gap-1">
  <div class="oc-empty oc-empty--locked">
    <span class="oc-empty-icon" aria-hidden="true"><iconify-icon icon="mdi:lock-outline"></iconify-icon></span>
    <h3 class="oc-empty-title">Walk into the zone</h3>
    <p class="oc-empty-text">Step 3 opens when you are near the old gate.</p>
    <span class="oc-empty-meta">120 m to go</span>
    <div class="oc-empty-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Scan the code instead</button></div>
  </div>
  <div class="oc-empty oc-empty--locked">
    <span class="oc-empty-icon" aria-hidden="true"><iconify-icon icon="mdi:clock-outline"></iconify-icon></span>
    <h3 class="oc-empty-title">Opens at 14:00</h3>
    <p class="oc-empty-text">The final question is shown to every team at the same time.</p>
    <span class="oc-empty-meta">in 25 minutes</span>
    <div class="oc-empty-actions"><button class="oc-btn oc-btn--ghost oc-btn--sm" type="button">Remind me</button></div>
  </div>
</div>
```

React:

```tsx
<EmptyState locked title="Walk into the zone" description="Step 3 opens when you are near the old gate."
  meta={`${distance} m to go`} actions={<Button variant="outline" size="sm" onClick={scan}>Scan the code instead</Button>} />
```

Vue:

```vue
<OcEmptyState locked title="Walk into the zone" text="Step 3 opens when you are near the old gate." :meta="`${distance} m to go`">
  <template #actions><OcButton variant="outline" size="sm" @click="scan">Scan the code instead</OcButton></template>
</OcEmptyState>
```

Blade:

```blade
<x-oc::empty-state locked title="Walk into the zone" text="Step 3 opens when you are near the old gate." :meta="$distance.' m to go'">
    <x-oc::button variant="outline" size="sm">Scan the code instead</x-oc::button>
</x-oc::empty-state>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LockedSteps extends Component
{
    public int $distance = 120;

    public int $minutesLeft = 25;

    public bool $reminder = false;

    public function scan(): void
    {
        $this->redirect('/scan', navigate: true);
    }

    public function remind(): void
    {
        $this->reminder = true;
    }

    public function render()
    {
        return view('livewire.locked-steps');
    }
}

{{-- resources/views/livewire/locked-steps.blade.php --}}
<div class="oc-card-grid oc-card-grid--fit oc-card-grid--subgrid w-full oc-card-grid--min-16 oc-card-grid--gap-1">
    <x-oc::empty-state locked title="Walk into the zone" text="Step 3 opens when you are near the old gate." :meta="$distance.' m to go'">
        <x-oc::button variant="outline" size="sm" wire:click="scan">Scan the code instead</x-oc::button>
    </x-oc::empty-state>
    <x-oc::empty-state locked icon="mdi:clock-outline" title="Opens at 14:00" text="The final question is shown to every team at the same time." :meta="'in '.$minutesLeft.' minutes'">
        <x-oc::button variant="ghost" size="sm" wire:click="remind" :disabled="$reminder">{{ $reminder ? 'We will remind you' : 'Remind me' }}</x-oc::button>
    </x-oc::empty-state>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:clock-outline mdi:lock-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--fit oc-card-grid--subgrid w-full oc-card-grid--min-16 oc-card-grid--gap-1">
      <div class="oc-empty oc-empty--locked">
        <span class="oc-empty-icon" aria-hidden="true">${my_app.icons.webicon("mdi:lock-outline")}</span>
        <h3 class="oc-empty-title">Walk into the zone</h3>
        <p class="oc-empty-text">Step 3 opens when you are near the old gate.</p>
        <span class="oc-empty-meta">120 m to go</span>
        <div class="oc-empty-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Scan the code instead</button></div>
      </div>
      <div class="oc-empty oc-empty--locked">
        <span class="oc-empty-icon" aria-hidden="true">${my_app.icons.webicon("mdi:clock-outline")}</span>
        <h3 class="oc-empty-title">Opens at 14:00</h3>
        <p class="oc-empty-text">The final question is shown to every team at the same time.</p>
        <span class="oc-empty-meta">in 25 minutes</span>
        <div class="oc-empty-actions"><button class="oc-btn oc-btn--ghost oc-btn--sm" type="button">Remind me</button></div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-empty--locked` + `.oc-empty-meta` | Content that opens later: dashed frame, the icon in the brand color, a pill with what is left. Prop `locked`, `meta` |
| `.oc-empty` | Centered column wrapper |
| `.oc-empty-icon` | Round icon holder (glyph, emoji or inline SVG) |
| `.oc-empty-title` | Heading |
| `.oc-empty-text` | Explanation |
| `.oc-empty-actions` | Row for buttons (optional) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { EmptyState } from "@birdycom/omniaui-react";
<EmptyState />
<!-- Vue -->
import { OcEmptyState } from "@birdycom/omniaui-vue";
<OcEmptyState />
<!-- Laravel Blade -->
<x-oc::empty-state />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/empty-state.json` (also in the npm package).

### React

#### `<EmptyState>`

`<div class="oc-empty">` for lists without data.

| Prop | Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` |  |
| `title` _required_ | `ReactNode` |  |
| `description` | `ReactNode` | Explanation (`oc-empty-text`). |
| `actions` | `ReactNode` | Buttons row (`oc-empty-actions`). |
| `locked` | `boolean` | Content that opens later (a zone, a code, a time): dashed frame and a lock icon (unless you pass `icon`). |
| `meta` | `ReactNode` | A short line of what is left ("120 m to go"), in a pill. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcEmptyState>`

Icon, title, text and actions for lists without data. Slots: icon, title, default (text), actions. locked: content that opens later (dashed frame, a lock icon); meta: what is left ("120 m to go").

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `string` | — |  |
| `title` | `string` | — |  |
| `text` | `string` | — |  |
| `locked` | `boolean` | — |  |
| `meta` | `string` | — |  |

| Slot |
| --- |
| `icon` |
| `title` |
| `default` |
| `actions` |

### Blade

#### `<x-oc::empty-state>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `text` | `null` |
| `icon` | `null` |
| `locked` | `false` |
| `meta` | `null` |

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
| `packages/ui/snippets/empty-state.html` | Copy-paste markup |
| `packages/react/src/components/EmptyState.tsx` / `packages/vue/src/components/OcEmptyState.vue` | Wrappers |
| `resources/views/components/empty-state.blade.php` | Laravel: `<x-oc::empty-state>` |
