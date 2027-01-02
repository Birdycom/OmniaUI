# Alert

Source: https://omniaui.eu/ui/components/alert (version 0.19.10)

A message in the flow of the page: info, success, warning or danger. Use `role="status"` for neutral news and `role="alert"` for errors that need attention now. For a message that floats over the page, use a [toast](./toast.md). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/alert.html`.

A title and a short description in a tinted box. Use `role="status"` for news and `role="alert"` for an error that must be read out at once.

#### Alert

HTML:

```html
<div class="oc-alert oc-alert--info" role="status">
  <h4 class="oc-alert-title">Heads up!</h4>
  <p class="oc-alert-description">You can add components with the OmniaUI CLI: <code>npx omniaui add alert</code>.</p>
</div>
```

React:

```tsx
import { Alert } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Alert variant="info" title="Heads up!">
      You can add components with the OmniaUI CLI: <code>npx omniaui add alert</code>.
    </Alert>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAlert } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcAlert variant="info" title="Heads up!">
    You can add components with the OmniaUI CLI: <code>npx omniaui add alert</code>.
  </OcAlert>
</template>
```

Blade:

```blade
<x-oc::alert variant="info" title="Heads up!">
    You can add components with the OmniaUI CLI: <code>npx omniaui add alert</code>.
</x-oc::alert>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Alert extends Component
{
    public function render()
    {
        return view('livewire.alert');
    }
}

{{-- resources/views/livewire/alert.blade.php --}}
<div>
    <x-oc::alert variant="info" title="Heads up!">
        You can add components with the OmniaUI CLI: <code>npx omniaui add alert</code>.
    </x-oc::alert>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-alert oc-alert--info" role="status">
      <h4 class="oc-alert-title">Heads up!</h4>
      <p class="oc-alert-description">You can add components with the OmniaUI CLI: <code>npx omniaui add alert</code>.</p>
    </div>
    """
}
```

### Variants

`--info`, `--success`, `--warning` and `--danger` color the border and the background with theme tokens, so they follow light and dark mode.

#### Alert - variants

HTML:

```html
<div class="oc-alert oc-alert--info" role="status"><h4 class="oc-alert-title">Info</h4><p class="oc-alert-description">A new version is available.</p></div>
<div class="oc-alert oc-alert--success" role="status"><h4 class="oc-alert-title">Saved</h4><p class="oc-alert-description">Your changes have been saved.</p></div>
<div class="oc-alert oc-alert--warning" role="status"><h4 class="oc-alert-title">Check before publishing</h4><p class="oc-alert-description">Two products have no price yet.</p></div>
<div class="oc-alert oc-alert--danger" role="alert"><h4 class="oc-alert-title">Payment failed</h4><p class="oc-alert-description">The card was declined. Try another payment method.</p></div>
```

React:

```tsx
import { Alert } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Alert variant="info" title="Info">A new version is available.</Alert>
      <Alert variant="success" title="Saved">Your changes have been saved.</Alert>
      <Alert variant="warning" title="Check before publishing">Two products have no price yet.</Alert>
      <Alert variant="danger" role="alert" title="Payment failed">The card was declined. Try another payment method.</Alert>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAlert } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcAlert variant="info" title="Info">A new version is available.</OcAlert>
  <OcAlert variant="success" title="Saved">Your changes have been saved.</OcAlert>
  <OcAlert variant="warning" title="Check before publishing">Two products have no price yet.</OcAlert>
  <OcAlert variant="danger" role="alert" title="Payment failed">The card was declined. Try another payment method.</OcAlert>
</template>
```

Blade:

```blade
{{-- danger gets role="alert", the other tones role="status" --}}
<x-oc::alert variant="info" title="Info">A new version is available.</x-oc::alert>
<x-oc::alert variant="success" title="Saved">Your changes have been saved.</x-oc::alert>
<x-oc::alert variant="warning" title="Check before publishing">Two products have no price yet.</x-oc::alert>
<x-oc::alert variant="danger" title="Payment failed">The card was declined. Try another payment method.</x-oc::alert>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AlertVariants extends Component
{
    public function render()
    {
        return view('livewire.alert-variants');
    }
}

{{-- resources/views/livewire/alert-variants.blade.php --}}
<div>
    {{-- danger gets role="alert", the other tones role="status" --}}
    <x-oc::alert variant="info" title="Info">A new version is available.</x-oc::alert>
    <x-oc::alert variant="success" title="Saved">Your changes have been saved.</x-oc::alert>
    <x-oc::alert variant="warning" title="Check before publishing">Two products have no price yet.</x-oc::alert>
    <x-oc::alert variant="danger" title="Payment failed">The card was declined. Try another payment method.</x-oc::alert>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-alert oc-alert--info" role="status"><h4 class="oc-alert-title">Info</h4><p class="oc-alert-description">A new version is available.</p></div>
    <div class="oc-alert oc-alert--success" role="status"><h4 class="oc-alert-title">Saved</h4><p class="oc-alert-description">Your changes have been saved.</p></div>
    <div class="oc-alert oc-alert--warning" role="status"><h4 class="oc-alert-title">Check before publishing</h4><p class="oc-alert-description">Two products have no price yet.</p></div>
    <div class="oc-alert oc-alert--danger" role="alert"><h4 class="oc-alert-title">Payment failed</h4><p class="oc-alert-description">The card was declined. Try another payment method.</p></div>
    """
}
```

### Inline

`--inline` is a short tinted message right under a field or a form: an error or a hint, without the box spacing. With `--danger` the text takes the danger color too.

#### Alert - inline

HTML:

```html
<form class="oc-field inline-size-cap-22" onsubmit="return false">
  <label class="oc-label" for="alert-inline-budget">Monthly budget</label>
  <input class="oc-input" id="alert-inline-budget" value="-20" aria-invalid="true" aria-describedby="alert-inline-error">
  <div class="oc-alert oc-alert--inline oc-alert--danger" id="alert-inline-error" role="alert"><p class="oc-alert-description">Enter an amount of 0 or more.</p></div>
</form>
```

React:

```tsx
import { useState } from "react";
import { Alert, Input, Label } from "@birdycom/omniaui-react";

export function Example() {
  const [budget, setBudget] = useState("-20");
  const invalid = Number(budget) < 0;
  return (
    <form className="oc-field inline-size-cap-22" onSubmit={(e) => e.preventDefault()}>
      <Label htmlFor="alert-inline-budget">Monthly budget</Label>
      <Input id="alert-inline-budget" value={budget} onChange={(e) => setBudget(e.target.value)} error={invalid} aria-describedby={invalid ? "alert-inline-error" : undefined} />
      {invalid && <Alert inline variant="danger" id="alert-inline-error" role="alert">Enter an amount of 0 or more.</Alert>}
    </form>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { OcAlert, OcInput, OcLabel } from "@birdycom/omniaui-vue";

const budget = ref("-20");
const invalid = computed(() => Number(budget.value) < 0);
</script>

<template>
  <form class="oc-field inline-size-cap-22" @submit.prevent>
    <OcLabel for="alert-inline-budget">Monthly budget</OcLabel>
    <OcInput id="alert-inline-budget" v-model="budget" :error="invalid" :aria-describedby="invalid ? 'alert-inline-error' : undefined" />
    <OcAlert v-if="invalid" inline variant="danger" id="alert-inline-error" role="alert">Enter an amount of 0 or more.</OcAlert>
  </form>
</template>
```

Blade:

```blade
{{-- In your view the message comes from the validator: wrap the alert in @error('budget') … @enderror and use $message --}}
<form class="oc-field inline-size-cap-22" method="post" action="/budget">
    @csrf
    <x-oc::label for="alert-inline-budget">Monthly budget</x-oc::label>
    <x-oc::input id="alert-inline-budget" name="budget" value="-20" error aria-describedby="alert-inline-error" />
    <x-oc::alert inline variant="danger" id="alert-inline-error">Enter an amount of 0 or more.</x-oc::alert>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class MonthlyBudget extends Component
{
    #[Validate('required|numeric|min:0', message: 'Enter an amount of 0 or more.')]
    public string $budget = '-20';

    public function save(): void
    {
        $this->validate();
        // auth()->user()->update(['budget' => $this->budget]);
    }

    public function render()
    {
        return view('livewire.monthly-budget');
    }
}

{{-- resources/views/livewire/monthly-budget.blade.php --}}
<form class="oc-field inline-size-cap-22" wire:submit="save">
    <x-oc::label for="alert-inline-budget">Monthly budget</x-oc::label>
    <x-oc::wire.input id="alert-inline-budget" model="budget" blur aria-describedby="alert-inline-error" />
    @error('budget')
        <x-oc::alert inline variant="danger" id="alert-inline-error">{{ $message }}</x-oc::alert>
    @enderror
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <form class="oc-field inline-size-cap-22" onsubmit="return false">
      <label class="oc-label" for="alert-inline-budget">Monthly budget</label>
      <input class="oc-input" id="alert-inline-budget" value="-20" aria-invalid="true" aria-describedby="alert-inline-error">
      <div class="oc-alert oc-alert--inline oc-alert--danger" id="alert-inline-error" role="alert"><p class="oc-alert-description">Enter an amount of 0 or more.</p></div>
    </form>
    """
}
```

### Alarm: must be seen

For a message that someone has to see now, such as a team asking for help or a payment that failed. With `data-state="new"` it gets a thick edge in its tone and a slow pulsing ring, until someone presses Seen. Your app then sets `data-state="seen"`: the alarm stays, but calm, until it is closed. Give a new alarm `role="alert"`, so screen readers say it at once. `.oc-alert-icon` puts an icon in a soft circle on the left, and `.oc-alert-actions` puts the buttons on the right (under the text when there is no room). Press Seen on the first alarm. With reduced motion the ring stays still. Sound is up to your app: browsers only play it after the user has clicked something on the page.

#### Alert - alarm

HTML:

```html
<div class="d-grid gap-0.7 inline-size-full">
  <div class="oc-alert oc-alert--danger oc-alert--alarm" data-state="new" role="alert">
    <span class="oc-alert-icon" aria-hidden="true"><iconify-icon icon="mdi:lifebuoy"></iconify-icon></span>
    <div class="oc-alert-body">
      <h4 class="oc-alert-title">Team 3 asks for help</h4>
      <p class="oc-alert-description">Near the old gate · 2 minutes ago</p>
    </div>
    <div class="oc-alert-actions">
      <button type="button" class="oc-btn oc-btn--sm">Seen</button>
    </div>
  </div>
  <div class="oc-alert oc-alert--danger oc-alert--alarm" data-state="seen" role="status">
    <span class="oc-alert-icon" aria-hidden="true"><iconify-icon icon="mdi:battery-alert"></iconify-icon></span>
    <div class="oc-alert-body">
      <h4 class="oc-alert-title">Team 5: phone battery low</h4>
      <p class="oc-alert-description">Seen by Desk 1 · 9 minutes ago</p>
    </div>
    <div class="oc-alert-actions"><button type="button" class="oc-btn oc-btn--outline oc-btn--sm">Close</button></div>
  </div>
</div>
```

React:

```tsx
<Alert
  alarm={help.seen ? "seen" : "new"}
  icon="mdi:lifebuoy"
  title="Team 3 asks for help"
  actions={help.seen ? <Button size="sm" variant="outline" onClick={close}>Close</Button> : <Button size="sm" onClick={markSeen}>Seen</Button>}
>
  Near the old gate · 2 minutes ago
</Alert>
```

Vue:

```vue
<OcAlert :alarm="help.seen ? 'seen' : 'new'" icon="mdi:lifebuoy" title="Team 3 asks for help">
  Near the old gate · 2 minutes ago
  <template #actions><OcButton size="sm" @click="markSeen">Seen</OcButton></template>
</OcAlert>
```

Blade:

```blade
<x-oc::alert :alarm="$help->seen ? 'seen' : 'new'" icon="mdi:lifebuoy" title="Team 3 asks for help">
    Near the old gate · 2 minutes ago
    <x-slot:actions><x-oc::button size="sm" wire:click="markSeen">Seen</x-oc::button></x-slot:actions>
</x-oc::alert>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HelpRequests extends Component
{
    public bool $helpSeen = false;

    public bool $batteryOpen = true;

    public function markSeen(): void
    {
        $this->helpSeen = true;
    }

    public function closeBattery(): void
    {
        $this->batteryOpen = false;
    }

    public function render()
    {
        return view('livewire.help-requests');
    }
}

{{-- resources/views/livewire/help-requests.blade.php --}}
<div class="d-grid gap-0.7 inline-size-full">
    {{-- "new" pulses (role alert) until someone presses Seen --}}
    <x-oc::alert :alarm="$helpSeen ? 'seen' : 'new'" icon="mdi:lifebuoy" title="Team 3 asks for help">
        Near the old gate · 2 minutes ago
        @unless ($helpSeen)
            <x-slot:actions><x-oc::button size="sm" wire:click="markSeen">Seen</x-oc::button></x-slot:actions>
        @endunless
    </x-oc::alert>
    @if ($batteryOpen)
        <x-oc::alert alarm="seen" icon="mdi:battery-alert" title="Team 5: phone battery low">
            Seen by Desk 1 · 9 minutes ago
            <x-slot:actions><x-oc::button variant="outline" size="sm" wire:click="closeBattery">Close</x-oc::button></x-slot:actions>
        </x-oc::alert>
    @endif
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:battery-alert mdi:lifebuoy --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="d-grid gap-0.7 inline-size-full">
      <div class="oc-alert oc-alert--danger oc-alert--alarm" data-state="new" role="alert">
        <span class="oc-alert-icon" aria-hidden="true">${my_app.icons.webicon("mdi:lifebuoy")}</span>
        <div class="oc-alert-body">
          <h4 class="oc-alert-title">Team 3 asks for help</h4>
          <p class="oc-alert-description">Near the old gate · 2 minutes ago</p>
        </div>
        <div class="oc-alert-actions">
          <button type="button" class="oc-btn oc-btn--sm">Seen</button>
        </div>
      </div>
      <div class="oc-alert oc-alert--danger oc-alert--alarm" data-state="seen" role="status">
        <span class="oc-alert-icon" aria-hidden="true">${my_app.icons.webicon("mdi:battery-alert")}</span>
        <div class="oc-alert-body">
          <h4 class="oc-alert-title">Team 5: phone battery low</h4>
          <p class="oc-alert-description">Seen by Desk 1 · 9 minutes ago</p>
        </div>
        <div class="oc-alert-actions"><button type="button" class="oc-btn oc-btn--outline oc-btn--sm">Close</button></div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-alert--alarm[data-state=new\|seen]` | Urgent message: new = thick edge and a pulsing ring (role alert), seen = calm. React / Vue / Blade `alarm` |
| `.oc-alert-icon / .oc-alert-body / .oc-alert-actions` | Icon in a soft circle on the left, the text, buttons on the right. Prop `icon`, `actions` |
| `.oc-alert` | The box. Modifiers: `--info`, `--success`, `--warning`, `--danger`. |
| `--inline` | Compact message under a field or form (smaller text and padding). Link it with `aria-describedby`. |
| `.oc-alert-title` | Bold first line (any heading level that fits the page). |
| `.oc-alert-description` | The message text. |
| `role="status"` / `role="alert"` | Screen readers announce `alert` at once, `status` politely. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<Alert variant="success" title="Saved">Your changes have been saved.</Alert>
<Alert variant="danger" inline role="alert">Enter an amount of 0 or more.</Alert>
<!-- Vue -->
<OcAlert variant="success" title="Saved">Your changes have been saved.</OcAlert>
<OcAlert variant="danger" inline>Enter an amount of 0 or more.</OcAlert>
<!-- Laravel Blade -->
<x-oc::alert variant="success" title="Saved">Your changes have been saved.</x-oc::alert>
<x-oc::alert variant="danger" inline>Enter an amount of 0 or more.</x-oc::alert>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/alert.json` (also in the npm package).

### React

#### `<Alert>`

`<div class="oc-alert oc-alert--{variant}" role="status">`; children render inside `oc-alert-description`.

| Prop | Type | Description |
| --- | --- | --- |
| `variant` | `AlertVariant` |  |
| `title` | `ReactNode` | Heading (`oc-alert-title`). |
| `inline` | `boolean` | Compact message under a field or a form (an error, a hint). |
| `icon` | `ReactNode` | Icon on the left (a webicon name or any node), in a soft circle in the tone. |
| `actions` | `ReactNode` | Buttons on the right (Seen, Close). |
| `alarm` | `"new" \| "seen"` | An urgent message: "new" pulses until acknowledged (role alert), "seen" is calm. Default tone: danger. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcAlert>`

Alert. Classes: .oc-alert--info/success/warning/danger, --inline (compact, under a field). Default slot = description. Slots `icon` / `actions` (or prop `icon`, a webicon name) add an icon on the left and buttons on the right. alarm ('new' | 'seen'): an urgent message, 'new' pulses until acknowledged (role alert); the tone defaults to danger.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'info' \| 'success' \| 'warning' \| 'danger'` | — |  |
| `title` | `string` | — |  |
| `inline` | `boolean` | — |  |
| `icon` | `string` | — |  |
| `alarm` | `'new' \| 'seen'` | — |  |

| Slot |
| --- |
| `icon` |
| `title` |
| `default` |
| `actions` |

### Blade

#### `<x-oc::alert>`

| Prop | Default |
| --- | --- |
| `variant` | `null` |
| `title` | `null` |
| `inline` | `false` |
| `icon` | `null` |
| `alarm` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`border-radius`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius) | ✓ 4 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 | ✓ 4 | ✓ 4.2 (earlier ◐ -webkit- 1) | ✓ 1.0 | ✓ 11 |

Notes:

- border-radius, Chrome: Chrome ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Firefox: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.; To conform to the CSS3 standard, Firefox 4 changes the handling of <percentage> values to match the specification. You can specify an ellipse as a border on an arbitrary sized element with border-radius: 50%;. Firefox 4 also makes rounded corners clip content and images if overflow: visible is not set.
- border-radius, Safari: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Opera: Before Opera 11.60, replaced elements with border-radius do not have rounded corners.
- border-radius, Firefox Android: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.
- border-radius, Safari iOS: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: ARIA alert role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role) and [MDN: ARIA status role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/alert.html` | Copy-paste markup |
| `packages/react/src/components/Alert.tsx` / `packages/vue/src/components/OcAlert.vue` | Wrappers |
| `resources/views/components/alert.blade.php` | Laravel: `<x-oc::alert>` |

### Related pages

[Toast](./toast.md) · [Alert dialog](./alert-dialog.md) · [Upgrade banner](./upgrade-banner.md) · [Version banner](./version-banner.md)
