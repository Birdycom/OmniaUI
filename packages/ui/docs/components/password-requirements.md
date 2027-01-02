# Password requirements

Source: https://omniaui.eu/ui/components/password-requirements (version 0.19.11)

A live checklist under a "new password" field. Each rule turns green with a check mark when it is met. The list has `aria-live="polite"` and is linked to the field with `aria-describedby`, so screen readers hear the rules. Without JavaScript it is a static hint; a tiny script or the framework wrapper updates it while typing. [All components](../components.md).

## Examples

Type in the field: the optional script below re-checks each rule. The markup is also available as the snippet `packages/ui/snippets/password-requirements.html`.

Type in the field: each rule turns green with a check as soon as the password meets it.

#### Password requirements

HTML:

```html
<div class="oc-field max-inline-size-xs">
  <label class="oc-field-label" for="oc-password-rules-demo">New password</label>
  <input class="oc-input" id="oc-password-rules-demo" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-demo-list" value="Secret1">
  <ul class="oc-password-requirements" id="oc-password-rules-demo-list" aria-live="polite" data-oc-password-for="oc-password-rules-demo">
    <li class="oc-password-requirement" data-min="8">At least 8 characters</li>
    <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[A-Z]">One uppercase letter</li>
    <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[0-9]">One number</li>
    <li class="oc-password-requirement" data-pattern="[^A-Za-z0-9]">One symbol</li>
  </ul>
</div>
```

React:

```tsx
import { useState } from "react";
import { FormField, Input, PasswordRequirements } from "@birdycom/omniaui-react";

export function Example() {
  const [password, setPassword] = useState("Secret1");
  return (
    <FormField label="New password" htmlFor="oc-password-rules-demo" className="max-inline-size-xs">
      <Input id="oc-password-rules-demo" type="password" autoComplete="new-password" aria-describedby="oc-password-rules-demo-list" value={password} onChange={(e) => setPassword(e.target.value)} />
      {/* default rules: 8 characters, uppercase, number, symbol */}
      <PasswordRequirements id="oc-password-rules-demo-list" password={password} />
    </FormField>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcFormField, OcInput, OcPasswordRequirements } from "@birdycom/omniaui-vue";

const password = ref("Secret1");
</script>

<template>
  <OcFormField label="New password" for="oc-password-rules-demo" class="max-inline-size-xs">
    <OcInput id="oc-password-rules-demo" v-model="password" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-demo-list" />
    <!-- default rules: 8 characters, uppercase, number, symbol -->
    <OcPasswordRequirements id="oc-password-rules-demo-list" :password="password" />
  </OcFormField>
</template>
```

Blade:

```blade
<x-oc::form-field label="New password" for="oc-password-rules-demo" class="max-inline-size-xs">
    <x-oc::input id="oc-password-rules-demo" name="password" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-demo-list" />
    {{-- default rules; the list follows the field as the user types --}}
    <x-oc::password-requirements for="oc-password-rules-demo" id="oc-password-rules-demo-list" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Validation\Rules\Password;
use Livewire\Component;

class ChangePassword extends Component
{
    public string $password = '';

    public function save(): void
    {
        $this->validate(['password' => ['required', Password::min(8)->mixedCase()->numbers()->symbols()]]);
        // auth()->user()->update(['password' => Hash::make($this->password)]);
    }

    public function render()
    {
        return view('livewire.change-password');
    }
}

{{-- resources/views/livewire/change-password.blade.php --}}
<form wire:submit="save">
    <x-oc::form-field label="New password" for="oc-password-rules-demo" class="max-inline-size-xs">
        <x-oc::wire.input id="oc-password-rules-demo" model="password" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-demo-list" />
        {{-- the list checks in the browser while typing; the server rule above is the real check --}}
        <x-oc::password-requirements for="oc-password-rules-demo" id="oc-password-rules-demo-list" wire:ignore />
    </x-oc::form-field>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field max-inline-size-xs">
      <label class="oc-field-label" for="oc-password-rules-demo">New password</label>
      <input class="oc-input" id="oc-password-rules-demo" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-demo-list" value="Secret1">
      <ul class="oc-password-requirements" id="oc-password-rules-demo-list" aria-live="polite" data-oc-password-for="oc-password-rules-demo">
        <li class="oc-password-requirement" data-min="8">At least 8 characters</li>
        <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[A-Z]">One uppercase letter</li>
        <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[0-9]">One number</li>
        <li class="oc-password-requirement" data-pattern="[^A-Za-z0-9]">One symbol</li>
      </ul>
    </div>
    """
}
```

### Inline

`--inline` puts short rules side by side. Here all states are static (set by the server).

#### Password requirements - inline

HTML:

```html
<div class="oc-field inline-size-cap-22">
  <label class="oc-field-label" for="oc-password-rules-inline">Password</label>
  <input class="oc-input" id="oc-password-rules-inline" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-inline-list" value="Omnia2026">
  <ul class="oc-password-requirements oc-password-requirements--inline" id="oc-password-rules-inline-list" aria-live="polite" data-oc-password-for="oc-password-rules-inline">
    <li class="oc-password-requirement oc-password-requirement--met" data-min="8">8+ characters</li>
    <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[A-Z]">A-Z</li>
    <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[0-9]">0-9</li>
    <li class="oc-password-requirement" data-pattern="[^A-Za-z0-9]">Symbol</li>
  </ul>
</div>
```

React:

```tsx
import { useState } from "react";
import { FormField, Input, PasswordRequirements } from "@birdycom/omniaui-react";

const rules = [
  { label: "8+ characters", test: (p: string) => p.length >= 8 },
  { label: "A-Z", test: (p: string) => /[A-Z]/.test(p) },
  { label: "0-9", test: (p: string) => /[0-9]/.test(p) },
  { label: "Symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export function Example() {
  const [password, setPassword] = useState("Omnia2026");
  return (
    <FormField label="Password" htmlFor="oc-password-rules-inline" className="inline-size-cap-22">
      <Input id="oc-password-rules-inline" type="password" autoComplete="new-password" aria-describedby="oc-password-rules-inline-list" value={password} onChange={(e) => setPassword(e.target.value)} />
      <PasswordRequirements inline id="oc-password-rules-inline-list" password={password} rules={rules} />
    </FormField>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcFormField, OcInput, OcPasswordRequirements } from "@birdycom/omniaui-vue";

const rules = [
  { label: "8+ characters", test: (p: string) => p.length >= 8 },
  { label: "A-Z", test: (p: string) => /[A-Z]/.test(p) },
  { label: "0-9", test: (p: string) => /[0-9]/.test(p) },
  { label: "Symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];
const password = ref("Omnia2026");
</script>

<template>
  <OcFormField label="Password" for="oc-password-rules-inline" class="inline-size-cap-22">
    <OcInput id="oc-password-rules-inline" v-model="password" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-inline-list" />
    <OcPasswordRequirements inline id="oc-password-rules-inline-list" :password="password" :rules="rules" />
  </OcFormField>
</template>
```

Blade:

```blade
<x-oc::form-field label="Password" for="oc-password-rules-inline" class="inline-size-cap-22">
    <x-oc::input id="oc-password-rules-inline" name="password" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-inline-list" />
    <x-oc::password-requirements inline for="oc-password-rules-inline" id="oc-password-rules-inline-list" :rules="[
        ['label' => '8+ characters', 'min' => 8],
        ['label' => 'A-Z', 'pattern' => '[A-Z]'],
        ['label' => '0-9', 'pattern' => '[0-9]'],
        ['label' => 'Symbol', 'pattern' => '[^A-Za-z0-9]'],
    ]" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PasswordRequirementsInline extends Component
{
    public function render()
    {
        return view('livewire.password-requirements-inline');
    }
}

{{-- resources/views/livewire/password-requirements-inline.blade.php --}}
<div>
    <x-oc::form-field label="Password" for="oc-password-rules-inline" class="inline-size-cap-22">
        <x-oc::input id="oc-password-rules-inline" name="password" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-inline-list" />
        <x-oc::password-requirements inline for="oc-password-rules-inline" id="oc-password-rules-inline-list" :rules="[
            ['label' => '8+ characters', 'min' => 8],
            ['label' => 'A-Z', 'pattern' => '[A-Z]'],
            ['label' => '0-9', 'pattern' => '[0-9]'],
            ['label' => 'Symbol', 'pattern' => '[^A-Za-z0-9]'],
        ]" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field inline-size-cap-22">
      <label class="oc-field-label" for="oc-password-rules-inline">Password</label>
      <input class="oc-input" id="oc-password-rules-inline" type="password" autocomplete="new-password" aria-describedby="oc-password-rules-inline-list" value="Omnia2026">
      <ul class="oc-password-requirements oc-password-requirements--inline" id="oc-password-rules-inline-list" aria-live="polite" data-oc-password-for="oc-password-rules-inline">
        <li class="oc-password-requirement oc-password-requirement--met" data-min="8">8+ characters</li>
        <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[A-Z]">A-Z</li>
        <li class="oc-password-requirement oc-password-requirement--met" data-pattern="[0-9]">0-9</li>
        <li class="oc-password-requirement" data-pattern="[^A-Za-z0-9]">Symbol</li>
      </ul>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-password-requirements.css`. Colors are theme tokens (`--oc-success`, `--oc-muted-foreground`).

| Class / attribute | Description |
| --- | --- |
| `.oc-password-requirements` | The list (`aria-live="polite"`). Modifier: `--inline`. |
| `.oc-password-requirement` | One rule. Modifier: `--met`. |
| `data-oc-password-for` | Script only: id of the password input to watch |
| `data-min` / `data-pattern` | Script only: minimum length, or a regular expression that must match |

### Optional script

One listener for every linked list on the page.

```html
<script>
  document.addEventListener('input', (e) => {
    const list = e.target.id && document.querySelector(`[data-oc-password-for="${e.target.id}"]`);
    if (!list) return;
    for (const rule of list.querySelectorAll('.oc-password-requirement')) {
      const value = e.target.value;
      const met = rule.dataset.min ? value.length >= Number(rule.dataset.min) : new RegExp(rule.dataset.pattern).test(value);
      rule.classList.toggle('oc-password-requirement--met', met);
    }
  });
</script>
```

## Framework wrappers

Pass the password; the wrapper checks the default rules (or your own `rules`: `{ label, test }`).

```html
<!-- React -->
<PasswordRequirements password={password} />
<!-- Vue -->
<OcPasswordRequirements :password="password" />
<!-- Laravel Blade (static, plus the script) -->
<x-oc::password-requirements for="password" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/password-requirements.json` (also in the npm package).

### React

#### `<PasswordRequirements>`

`.oc-password-requirements`: each rule turns green (--met) as soon as it passes.

| Prop | Type | Description |
| --- | --- | --- |
| `password` _required_ | `string` |  |
| `rules` | `PasswordRule[]` |  |
| `inline` | `boolean` | Rules side by side. |
| `hideWhenEmpty` | `boolean` | Render nothing until the user types. |

Also accepts the attributes of `HTMLAttributes<HTMLUListElement>`.

### Vue

#### `<OcPasswordRequirements>`

Live password rule checklist. Pass the password; each rule turns green (--met) when it passes. Same markup as packages/ui/snippets/password-requirements.html.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `password` _required_ | `string` | — |  |
| `rules` | `PasswordRequirementRule[]` | `() => [ { label: 'At least 8 characters', test: (p: string) => p.length >= 8 }, { label: 'One uppercase letter', test: (p: string) => /[A-Z]/.test(p) }, { label: 'One number', test: (p: string) => /[0-9]/.test(p) }, { label: 'One symbol', test: (p: string) => /[^A-Za-z0-9]/.test(p) }, ]` |  |
| `inline` | `boolean` | — |  |
| `hideWhenEmpty` | `boolean` | — |  |

### Blade

#### `<x-oc::password-requirements>`

| Prop | Default |
| --- | --- |
| `for` | `null` |
| `inline` | `false` |
| `rules` | `[ ['label' => 'At least 8 characters', 'min' => 8], ['label' => 'One uppercase letter', 'pattern' => '[A-Z]'], ['label' => 'One number', 'pattern' => '[0-9]'], ['label' => 'One symbol', 'pattern' => '[^A-Za-z0-9]'], ]` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`input autocomplete`](https://developer.mozilla.org/docs/Web/HTML/Reference/Attributes/autocomplete) | ✓ 14 | ✓ 12 | ✓ 4 | ✓ 6 | ✓ ≤ 12.1 | ✓ 18 | ✓ 4 | ✓ 6 | ✓ 1.0 | ✓ ≤ 12.1 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: aria-live](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live) and [MDN: autocomplete="new-password"](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-password-requirements.css` | Styles |
| `packages/ui/snippets/password-requirements.html` | Markup + optional script |
| `packages/react/src/components/PasswordRequirements.tsx` / `packages/vue/src/components/OcPasswordRequirements.vue` | Wrappers with rule checks |
| `resources/views/components/password-requirements.blade.php` | Laravel: `<x-oc::password-requirements>` |

### Related pages

[Password input](./password-input.md) · [Checklist](./checklist.md) · [Forms](./forms.md)

/* Demo behaviour: the same listener as the optional script above. */ document.addEventListener('input', (e) => { const list = e.target.id && document.querySelector(`[data-oc-password-for="${e.target.id}"]`); if (!list) return; for (const rule of list.querySelectorAll('.oc-password-requirement')) { const value = e.target.value; const met = rule.dataset.min ? value.length >= Number(rule.dataset.min) : new RegExp(rule.dataset.pattern).test(value); rule.classList.toggle('oc-password-requirement--met', met); } });
