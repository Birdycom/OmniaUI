# Toggle field

Source: https://omniaui.eu/ui/components/toggle-field (version 0.19.11)

A settings row: title, description and a [switch](./toggle.md). The whole row is a `<label>`, so clicking the text flips the switch. Inside it, the switch is a `<span class="oc-switch">`, because a label inside a label is not valid HTML. No JavaScript. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/toggle-field.html`.

#### Toggle field

HTML:

```html
<div class="max-inline-size-md">
  <label class="oc-toggle-field">
    <span class="oc-toggle-field-text">
      <span class="oc-toggle-field-label">Email notifications</span>
      <span class="oc-toggle-field-description" id="oc-tf-1">Get a message when a receipt is processed.</span>
    </span>
    <span class="oc-switch"><input type="checkbox" role="switch" name="notify_email" checked aria-describedby="oc-tf-1"><span class="oc-switch-track"></span></span>
  </label>
  <label class="oc-toggle-field">
    <span class="oc-toggle-field-text">
      <span class="oc-toggle-field-label">Weekly summary</span>
      <span class="oc-toggle-field-description" id="oc-tf-2">A short overview every Monday.</span>
    </span>
    <span class="oc-switch"><input type="checkbox" role="switch" name="weekly" aria-describedby="oc-tf-2"><span class="oc-switch-track"></span></span>
  </label>
</div>
```

React:

```tsx
<ToggleField label="Email notifications" description="Get a message when a receipt is processed." name="notify_email" checked={email} onChange={(e) => setEmail(e.target.checked)} />
<ToggleField label="Weekly summary" description="A short overview every Monday." name="weekly" checked={weekly} onChange={(e) => setWeekly(e.target.checked)} />
```

Vue:

```vue
<OcToggleField v-model="email" label="Email notifications" description="Get a message when a receipt is processed." />
<OcToggleField v-model="weekly" label="Weekly summary" description="A short overview every Monday." />
```

Blade:

```blade
<x-oc::toggle-field name="notify_email" value="1" label="Email notifications" description="Get a message when a receipt is processed." checked />
<x-oc::toggle-field name="weekly" value="1" label="Weekly summary" description="A short overview every Monday." />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class NotificationSettings extends Component
{
    public bool $notifyEmail = true;

    public bool $weekly = false;

    public function updated(string $property): void
    {
        // store the preference right away
    }

    public function render()
    {
        return view('livewire.notification-settings');
    }
}

{{-- resources/views/livewire/notification-settings.blade.php --}}
<div>
    {{-- toggle-field passes wire:model to its checkbox --}}
    <x-oc::toggle-field wire:model.live="notifyEmail" label="Email notifications" description="Get a message when a receipt is processed." />
    <x-oc::toggle-field wire:model.live="weekly" label="Weekly summary" description="A short overview every Monday." />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="max-inline-size-md">
      <label class="oc-toggle-field">
        <span class="oc-toggle-field-text">
          <span class="oc-toggle-field-label">Email notifications</span>
          <span class="oc-toggle-field-description" id="oc-tf-1">Get a message when a receipt is processed.</span>
        </span>
        <span class="oc-switch"><input type="checkbox" role="switch" name="notify_email" checked aria-describedby="oc-tf-1"><span class="oc-switch-track"></span></span>
      </label>
      <label class="oc-toggle-field">
        <span class="oc-toggle-field-text">
          <span class="oc-toggle-field-label">Weekly summary</span>
          <span class="oc-toggle-field-description" id="oc-tf-2">A short overview every Monday.</span>
        </span>
        <span class="oc-switch"><input type="checkbox" role="switch" name="weekly" aria-describedby="oc-tf-2"><span class="oc-switch-track"></span></span>
      </label>
    </div>
    """
}
```

### Card, reverse and disabled

`--card` draws a box whose border turns primary while on. `--reverse` puts the switch first (here together with `--card`). A disabled switch dims the row.

#### Toggle field - variants

HTML:

```html
<div class="gap-0.7 grid max-inline-size-md">
  <label class="oc-toggle-field oc-toggle-field--card">
    <span class="oc-toggle-field-text">
      <span class="oc-toggle-field-label">Auto backup</span>
      <span class="oc-toggle-field-description">Every night, to the cloud.</span>
    </span>
    <span class="oc-switch"><input type="checkbox" role="switch" checked><span class="oc-switch-track"></span></span>
  </label>
  <label class="oc-toggle-field oc-toggle-field--card oc-toggle-field--reverse">
    <span class="oc-toggle-field-text"><span class="oc-toggle-field-label">Remember me</span><span class="oc-toggle-field-description">Stay signed in for 30 days.</span></span>
    <span class="oc-switch"><input type="checkbox" role="switch"><span class="oc-switch-track"></span></span>
  </label>
  <label class="oc-toggle-field oc-toggle-field--card">
    <span class="oc-toggle-field-text">
      <span class="oc-toggle-field-label">Two-factor login</span>
      <span class="oc-toggle-field-description">Set by your admin.</span>
    </span>
    <span class="oc-switch"><input type="checkbox" role="switch" checked disabled><span class="oc-switch-track"></span></span>
  </label>
</div>
```

React:

```tsx
<ToggleField card label="Auto backup" description="Every night, to the cloud." defaultChecked />
<ToggleField card reverse label="Remember me" description="Stay signed in for 30 days." />
<ToggleField card label="Two-factor login" description="Set by your admin." defaultChecked disabled />
```

Vue:

```vue
<OcToggleField v-model="backup" card label="Auto backup" description="Every night, to the cloud." />
<OcToggleField v-model="remember" card reverse label="Remember me" description="Stay signed in for 30 days." />
<OcToggleField :model-value="true" card label="Two-factor login" description="Set by your admin." disabled />
```

Blade:

```blade
<x-oc::toggle-field card name="backup" value="1" label="Auto backup" description="Every night, to the cloud." checked />
<x-oc::toggle-field card reverse name="remember" value="1" label="Remember me" description="Stay signed in for 30 days." />
<x-oc::toggle-field card label="Two-factor login" description="Set by your admin." checked disabled />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SecuritySettings extends Component
{
    public bool $backup = true;

    public bool $remember = false;

    public function render()
    {
        return view('livewire.security-settings');
    }
}

{{-- resources/views/livewire/security-settings.blade.php --}}
<div class="gap-0.7 grid">
    <x-oc::toggle-field card wire:model.live="backup" label="Auto backup" description="Every night, to the cloud." />
    <x-oc::toggle-field card reverse wire:model.live="remember" label="Remember me" description="Stay signed in for 30 days." />
    <x-oc::toggle-field card label="Two-factor login" description="Set by your admin." checked disabled />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid max-inline-size-md">
      <label class="oc-toggle-field oc-toggle-field--card">
        <span class="oc-toggle-field-text">
          <span class="oc-toggle-field-label">Auto backup</span>
          <span class="oc-toggle-field-description">Every night, to the cloud.</span>
        </span>
        <span class="oc-switch"><input type="checkbox" role="switch" checked><span class="oc-switch-track"></span></span>
      </label>
      <label class="oc-toggle-field oc-toggle-field--card oc-toggle-field--reverse">
        <span class="oc-toggle-field-text"><span class="oc-toggle-field-label">Remember me</span><span class="oc-toggle-field-description">Stay signed in for 30 days.</span></span>
        <span class="oc-switch"><input type="checkbox" role="switch"><span class="oc-switch-track"></span></span>
      </label>
      <label class="oc-toggle-field oc-toggle-field--card">
        <span class="oc-toggle-field-text">
          <span class="oc-toggle-field-label">Two-factor login</span>
          <span class="oc-toggle-field-description">Set by your admin.</span>
        </span>
        <span class="oc-switch"><input type="checkbox" role="switch" checked disabled><span class="oc-switch-track"></span></span>
      </label>
    </div>
    """
}
```

### Cards in a grid: switch at the top, rows that line up

`--start` (React and Vue `align="start"`, Blade `align="start"`) puts the switch at the top, beside the title, instead of centered on a long description. In an `.oc-card-grid--subgrid` (React `<CardGrid subgrid>`, Vue `<OcCardGrid subgrid>`, Blade `<x-oc::card.grid subgrid>`) the toggle fields share a title row and a description row, so the titles, the descriptions and the switches of the cards side by side start on one line, whether a description runs one line or four. `tracks="auto 1fr"` (`--oc-card-tracks`) gives the description row the spare room, so the cards are equally high across rows too.

#### Toggle field - cards in a grid

HTML:

```html
<div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-14 oc-card-grid--gap-0.75 oc-card-grid--tracks-auto-1fr">
  <label class="oc-toggle-field oc-toggle-field--card oc-toggle-field--start">
    <span class="oc-toggle-field-text">
      <span class="oc-toggle-field-label">Auto backup</span>
      <span class="oc-toggle-field-description" id="tf-grid-desc-1">Every night, to the cloud.</span>
    </span>
    <span class="oc-switch"><input type="checkbox" role="switch" aria-describedby="tf-grid-desc-1" checked><span class="oc-switch-track"></span></span>
  </label>
  <label class="oc-toggle-field oc-toggle-field--card oc-toggle-field--start">
    <span class="oc-toggle-field-text">
      <span class="oc-toggle-field-label">Weekly report</span>
      <span class="oc-toggle-field-description" id="tf-grid-desc-2">A summary of the open invoices, the payments of the week and the quotes that are about to expire, every Monday at 8:00.</span>
    </span>
    <span class="oc-switch"><input type="checkbox" role="switch" aria-describedby="tf-grid-desc-2"><span class="oc-switch-track"></span></span>
  </label>
  <label class="oc-toggle-field oc-toggle-field--card oc-toggle-field--start">
    <span class="oc-toggle-field-text">
      <span class="oc-toggle-field-label">Two-factor login</span>
      <span class="oc-toggle-field-description" id="tf-grid-desc-3">A code from your app at every sign-in.</span>
    </span>
    <span class="oc-switch"><input type="checkbox" role="switch" aria-describedby="tf-grid-desc-3" checked><span class="oc-switch-track"></span></span>
  </label>
</div>
```

React:

```tsx
import { useState } from "react";
import { CardGrid, ToggleField } from "@birdycom/omniaui-react";

export function Example() {
  const [backup, setBackup] = useState(true);
  const [report, setReport] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  return (
    <CardGrid subgrid min="14rem" gap="0.75rem" tracks="auto 1fr">
      <ToggleField card align="start" label="Auto backup" description="Every night, to the cloud." checked={backup} onChange={(e) => setBackup(e.target.checked)} />
      <ToggleField card align="start" label="Weekly report" description="A summary of the open invoices, the payments of the week and the quotes that are about to expire, every Monday at 8:00." checked={report} onChange={(e) => setReport(e.target.checked)} />
      <ToggleField card align="start" label="Two-factor login" description="A code from your app at every sign-in." checked={twoFactor} onChange={(e) => setTwoFactor(e.target.checked)} />
    </CardGrid>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcCardGrid, OcToggleField } from "@birdycom/omniaui-vue";

const backup = ref(true);
const report = ref(false);
const twoFactor = ref(true);
</script>

<template>
  <OcCardGrid subgrid min="14rem" gap="0.75rem" tracks="auto 1fr">
    <OcToggleField v-model="backup" card align="start" label="Auto backup" description="Every night, to the cloud." />
    <OcToggleField v-model="report" card align="start" label="Weekly report" description="A summary of the open invoices, the payments of the week and the quotes that are about to expire, every Monday at 8:00." />
    <OcToggleField v-model="twoFactor" card align="start" label="Two-factor login" description="A code from your app at every sign-in." />
  </OcCardGrid>
</template>
```

Blade:

```blade
<x-oc::card.grid subgrid min="14rem" gap="0.75rem" tracks="auto 1fr">
    <x-oc::toggle-field card align="start" name="backup" label="Auto backup" description="Every night, to the cloud." checked />
    <x-oc::toggle-field card align="start" name="report" label="Weekly report" description="A summary of the open invoices, the payments of the week and the quotes that are about to expire, every Monday at 8:00." />
    <x-oc::toggle-field card align="start" name="two_factor" label="Two-factor login" description="A code from your app at every sign-in." checked />
</x-oc::card.grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class NotificationSettings extends Component
{
    public bool $backup = true;

    public bool $report = false;

    public bool $twoFactor = true;

    public function render()
    {
        return view('livewire.notification-settings');
    }
}

{{-- resources/views/livewire/notification-settings.blade.php --}}
<div>
    <x-oc::card.grid subgrid min="14rem" gap="0.75rem" tracks="auto 1fr">
        <x-oc::toggle-field card align="start" wire:model.live="backup" label="Auto backup" description="Every night, to the cloud." />
        <x-oc::toggle-field card align="start" wire:model.live="report" label="Weekly report" description="A summary of the open invoices, the payments of the week and the quotes that are about to expire, every Monday at 8:00." />
        <x-oc::toggle-field card align="start" wire:model.live="twoFactor" label="Two-factor login" description="A code from your app at every sign-in." />
    </x-oc::card.grid>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-14 oc-card-grid--gap-0.75 oc-card-grid--tracks-auto-1fr">
      <label class="oc-toggle-field oc-toggle-field--card oc-toggle-field--start">
        <span class="oc-toggle-field-text">
          <span class="oc-toggle-field-label">Auto backup</span>
          <span class="oc-toggle-field-description" id="tf-grid-desc-1">Every night, to the cloud.</span>
        </span>
        <span class="oc-switch"><input type="checkbox" role="switch" aria-describedby="tf-grid-desc-1" checked><span class="oc-switch-track"></span></span>
      </label>
      <label class="oc-toggle-field oc-toggle-field--card oc-toggle-field--start">
        <span class="oc-toggle-field-text">
          <span class="oc-toggle-field-label">Weekly report</span>
          <span class="oc-toggle-field-description" id="tf-grid-desc-2">A summary of the open invoices, the payments of the week and the quotes that are about to expire, every Monday at 8:00.</span>
        </span>
        <span class="oc-switch"><input type="checkbox" role="switch" aria-describedby="tf-grid-desc-2"><span class="oc-switch-track"></span></span>
      </label>
      <label class="oc-toggle-field oc-toggle-field--card oc-toggle-field--start">
        <span class="oc-toggle-field-text">
          <span class="oc-toggle-field-label">Two-factor login</span>
          <span class="oc-toggle-field-description" id="tf-grid-desc-3">A code from your app at every sign-in.</span>
        </span>
        <span class="oc-switch"><input type="checkbox" role="switch" aria-describedby="tf-grid-desc-3" checked><span class="oc-switch-track"></span></span>
      </label>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-toggle-field.css`; the switch itself comes from `components.css`.

| Class / attribute | Description |
| --- | --- |
| `.oc-toggle-field` | The row (a `<label>`). Modifiers: `--card`, `--reverse`, `--start` (v0.18.0: the switch at the top, beside the title; prop `align="start"`). |
| `.oc-card-grid--subgrid` around toggle fields | v0.18.0: a title row and a description row shared by the cards side by side (prop `subgrid` on `CardGrid` / `OcCardGrid` / `<x-oc::card.grid>`) |
| `.oc-toggle-field-text` | Text block |
| `.oc-toggle-field-label` | Title |
| `.oc-toggle-field-description` | Muted help text; link it with `aria-describedby` |
| `span.oc-switch` | The switch (checkbox with `role="switch"` + `.oc-switch-track`) |

## Framework wrappers

The wrappers link the description with `aria-describedby` for you.

```html
<!-- React -->
<ToggleField label="Email notifications" description="Get a message..." checked={on} onChange={(e) => setOn(e.target.checked)} />
<!-- Vue -->
<OcToggleField v-model="on" label="Email notifications" description="Get a message..." card />
<!-- Laravel Blade -->
<x-oc::toggle-field name="notify" label="Email notifications" description="Get a message..." checked />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/toggle-field.json` (also in the npm package).

### React

#### `<ToggleField>`

`.oc-toggle-field`: the whole row is the label, so clicking the text flips the switch.

| Prop | Type | Description |
| --- | --- | --- |
| `label` _required_ | `ReactNode` |  |
| `description` | `ReactNode` |  |
| `card` | `boolean` | Bordered box. |
| `reverse` | `boolean` | Switch first, text after it. |
| `align` | `"center" \| "start"` | 0.18.0: "start" puts the switch at the top, beside the title (`oc-toggle-field--start`); default "center". |
| `fieldClassName` | `string` | Class for the row (`className` goes to the input). |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "role">`.

### Vue

#### `<OcToggleField>`

Settings row: title, description and a switch. v-model: boolean. Slots `label` / `description` override the props. Same markup as packages/ui/snippets/toggle-field.html. class/style on the row, other attributes on the checkbox.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `description` | `string` | — |  |
| `card` | `boolean` | — |  |
| `reverse` | `boolean` | — |  |
| `align` | `'center' \| 'start'` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `boolean` | `false` |

| Slot |
| --- |
| `label` |
| `description` |

### Blade

#### `<x-oc::toggle-field>`

| Prop | Default |
| --- | --- |
| `label` | `null` |
| `description` | `null` |
| `card` | `false` |
| `reverse` | `false` |
| `align` | `'center'` |
| `id` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::checked`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:checked) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3.1 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`input type_checkbox`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/input/checkbox) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- ::checked, Chrome: On macOS, styling <option> elements has no effect.
- ::checked, Edge: On macOS, styling <option> elements has no effect.
- ::checked, Firefox: From Firefox 56, <option> elements cannot be styled.; On macOS, styling <option> elements has no effect.
- ::checked, Safari: Styling <option> elements has no effect.
- ::checked, Opera: On macOS, styling <option> elements has no effect.
- ::checked, Firefox Android: From Firefox 56, <option> elements cannot be styled.
- ::checked, Safari iOS: Styling <option> elements has no effect.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: ARIA switch role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/switch_role) and [MDN: label](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-toggle-field.css` | Styles |
| `packages/ui/snippets/toggle-field.html` | Copy-paste markup |
| `packages/react/src/components/ToggleField.tsx` / `packages/vue/src/components/OcToggleField.vue` | Wrappers |
| `resources/views/components/toggle-field.blade.php` | Laravel: `<x-oc::toggle-field>` |

### Related pages

[Toggle](./toggle.md) · [Forms](./forms.md) · [Item](./item.md)
