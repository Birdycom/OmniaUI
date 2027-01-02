# Checklist

Source: https://omniaui.eu/ui/components/checklist (version 0.19.10)

Compact rule list (password requirements) or a card variant with rows that hold actions (onboarding). State per item: `.is-done` or `aria-checked="true"`. Add a visually hidden text for screen readers if the state changes live. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/checklist.html`.

Password rules under a password field: `.is-done` on an item gives it a check and the success color. Your code sets it while the user types; `aria-live` reads the change out.

#### Checklist

HTML:

```html
<ul class="oc-checklist" aria-live="polite" aria-label="Password requirements">
  <li class="oc-checklist-item is-done">At least 12 characters</li>
  <li class="oc-checklist-item is-done">One uppercase letter</li>
  <li class="oc-checklist-item">One number</li>
  <li class="oc-checklist-item">One symbol</li>
</ul>
```

React:

```tsx
import { Checklist, ChecklistItem } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Checklist aria-live="polite" aria-label="Password requirements">
      <ChecklistItem done>At least 12 characters</ChecklistItem>
      <ChecklistItem done>One uppercase letter</ChecklistItem>
      <ChecklistItem>One number</ChecklistItem>
      <ChecklistItem>One symbol</ChecklistItem>
    </Checklist>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcChecklist } from "@birdycom/omniaui-vue";

const rules = [
  { title: "At least 12 characters", done: true },
  { title: "One uppercase letter", done: true },
  { title: "One number", done: false },
  { title: "One symbol", done: false },
];
</script>

<template>
  <OcChecklist label="Password requirements" :items="rules" />
</template>
```

Blade:

```blade
<x-oc::checklist label="Password requirements" :items="[
    ['label' => 'At least 12 characters', 'done' => true],
    ['label' => 'One uppercase letter', 'done' => true],
    ['label' => 'One number', 'done' => false],
    ['label' => 'One symbol', 'done' => false],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Checklist extends Component
{
    public array $rules = [
        ['label' => 'At least 12 characters', 'done' => true],
        ['label' => 'One uppercase letter', 'done' => true],
        ['label' => 'One number', 'done' => false],
        ['label' => 'One symbol', 'done' => false],
    ];

    public function render()
    {
        return view('livewire.checklist');
    }
}

{{-- resources/views/livewire/checklist.blade.php --}}
<div>
    <x-oc::checklist label="Password requirements" :items="$rules" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ul class="oc-checklist" aria-live="polite" aria-label="Password requirements">
      <li class="oc-checklist-item is-done">At least 12 characters</li>
      <li class="oc-checklist-item is-done">One uppercase letter</li>
      <li class="oc-checklist-item">One number</li>
      <li class="oc-checklist-item">One symbol</li>
    </ul>
    """
}
```

### Card with actions

`--card` turns every item into a row with a title, a hint and an action, for onboarding and setup steps.

#### Checklist - card

HTML:

```html
<ul class="oc-checklist oc-checklist--card">
  <li class="oc-checklist-item is-done">
    <span class="oc-checklist-text"><span class="oc-checklist-title">Add company details</span><span class="oc-checklist-hint">Name, VAT number, address</span></span>
    <a class="oc-btn oc-btn--outline oc-btn--sm" href="/settings/company">Open</a>
  </li>
  <li class="oc-checklist-item">
    <span class="oc-checklist-text"><span class="oc-checklist-title">Connect your bank</span><span class="oc-checklist-hint">Import transactions automatically</span></span>
    <a class="oc-btn oc-btn--outline oc-btn--sm" href="/settings/bank">Open</a>
  </li>
</ul>
```

React:

```tsx
import { ButtonLink, Checklist, ChecklistItem } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Checklist card>
      <ChecklistItem
        done
        title="Add company details"
        hint="Name, VAT number, address"
        action={<ButtonLink variant="outline" size="sm" href="/settings/company">Open</ButtonLink>}
      />
      <ChecklistItem
        title="Connect your bank"
        hint="Import transactions automatically"
        action={<ButtonLink variant="outline" size="sm" href="/settings/bank">Open</ButtonLink>}
      />
    </Checklist>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcChecklist } from "@birdycom/omniaui-vue";

const steps = [
  { title: "Add company details", hint: "Name, VAT number, address", done: true },
  { title: "Connect your bank", hint: "Import transactions automatically", done: false },
];
const links: Record<string, string> = {
  "Add company details": "/settings/company",
  "Connect your bank": "/settings/bank",
};
</script>

<template>
  <OcChecklist card :items="steps">
    <template #action="{ item }">
      <OcButton variant="outline" size="sm" :href="links[item.title]">Open</OcButton>
    </template>
  </OcChecklist>
</template>
```

Blade:

```blade
<x-oc::checklist card :items="[
    ['title' => 'Add company details', 'hint' => 'Name, VAT number, address', 'done' => true, 'href' => '/settings/company'],
    ['title' => 'Connect your bank', 'hint' => 'Import transactions automatically', 'done' => false, 'href' => '/settings/bank'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ChecklistCard extends Component
{
    public array $steps = [
        ['title' => 'Add company details', 'hint' => 'Name, VAT number, address', 'done' => true, 'href' => '/settings/company'],
        ['title' => 'Connect your bank', 'hint' => 'Import transactions automatically', 'done' => false, 'href' => '/settings/bank'],
    ];

    public function render()
    {
        return view('livewire.checklist-card');
    }
}

{{-- resources/views/livewire/checklist-card.blade.php --}}
<div>
    <x-oc::checklist card :items="$steps" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ul class="oc-checklist oc-checklist--card">
      <li class="oc-checklist-item is-done">
        <span class="oc-checklist-text"><span class="oc-checklist-title">Add company details</span><span class="oc-checklist-hint">Name, VAT number, address</span></span>
        <a class="oc-btn oc-btn--outline oc-btn--sm" href="/settings/company">Open</a>
      </li>
      <li class="oc-checklist-item">
        <span class="oc-checklist-text"><span class="oc-checklist-title">Connect your bank</span><span class="oc-checklist-hint">Import transactions automatically</span></span>
        <a class="oc-btn oc-btn--outline oc-btn--sm" href="/settings/bank">Open</a>
      </li>
    </ul>
    """
}
```

### Check marks for selling points

`variant="check"` renders the short list from the [showcase](./showcase.md#lists) (`ul.oc-check-list`): a check mark in the brand color before every line, no state. For product pages and feature blocks.

#### Checklist - check marks

HTML:

```html
<ul class="oc-check-list w-full">
  <li>No JavaScript needed</li>
  <li>Light and dark mode</li>
  <li>Omnia colors only</li>
</ul>
```

React:

```tsx
import { Checklist } from "@birdycom/omniaui-react";

export function Example() {
  return <Checklist variant="check" items={["No JavaScript needed", "Light and dark mode", "Omnia colors only"]} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcChecklist } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcChecklist variant="check" :items="['No JavaScript needed', 'Light and dark mode', 'Omnia colors only']" />
</template>
```

Blade:

```blade
<x-oc::checklist variant="check" :items="['No JavaScript needed', 'Light and dark mode', 'Omnia colors only']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ChecklistCheckVariant extends Component
{
    /** @var list<string> */
    public array $points = ['No JavaScript needed', 'Light and dark mode', 'Omnia colors only'];

    public function render()
    {
        return view('livewire.checklist-check-variant');
    }
}

{{-- resources/views/livewire/checklist-check-variant.blade.php --}}
<div>
    <x-oc::checklist variant="check" :items="$points" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ul class="oc-check-list w-full">
      <li>No JavaScript needed</li>
      <li>Light and dark mode</li>
      <li>Omnia colors only</li>
    </ul>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-checklist` | `ul` wrapper (use `aria-live="polite"` for live rules). Modifier: `--card` (bordered rows with action slot). |
| `.oc-checklist-item` | Row. State: `.is-done` / `aria-checked="true"` |
| `.oc-checklist-text / -title / -hint` | Text column, title and hint (card variant) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Checklist } from "@birdycom/omniaui-react";
<Checklist />
<!-- Vue -->
import { OcChecklist } from "@birdycom/omniaui-vue";
<OcChecklist />
<!-- Laravel Blade -->
<x-oc::checklist />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/checklist.json` (also in the npm package).

### React

#### `<Checklist>`

`<ul class="oc-checklist">`, or `<ul class="oc-check-list">` with `variant="check"`.

| Prop | Type | Description |
| --- | --- | --- |
| `card` | `boolean` | Bordered rows with an action slot. |
| `variant` | `"default" \| "check"` | default: rules / steps with a met and unmet state (`ul.oc-checklist`). check (0.17.0): the short showcase list with a check mark before every line (`ul.oc-check-list`), for selling points; pass the lines as `items` or as `<li>` children. |
| `items` | `ReactNode[]` | Check variant: the lines. |

Also accepts the attributes of `HTMLAttributes<HTMLUListElement>`.

### Vue

#### `<OcChecklist>`

Rule / step list with met and unmet states. Classes: .oc-checklist(--card), .oc-checklist-item.is-done Slots: default (replaces all rows), action (scoped: item) in the card variant. variant="check" (0.17.0): the short showcase list with a check mark before every line (ul.oc-check-list); items may then also be plain strings.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `(ChecklistItem \| string)[]` | `() => []` |  |
| `card` | `boolean` | — |  |
| `label` | `string` | — |  |
| `variant` | `'default' \| 'check'` | `'default'` |  |

| Slot |
| --- |
| `default` |
| `action` |

### Blade

#### `<x-oc::checklist>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `card` | `false` |
| `label` | `null` |
| `variant` | `'default'` |

#### `<x-oc::checklist.item>`

| Prop | Default |
| --- | --- |
| `done` | `false` |
| `title` | `null` |
| `hint` | `null` |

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
| `packages/ui/snippets/checklist.html` | Copy-paste markup |
| `packages/react/src/components/Checklist.tsx` / `packages/vue/src/components/OcChecklist.vue` | Wrappers |
| `resources/views/components/checklist.blade.php` | Laravel: `<x-oc::checklist>` |
