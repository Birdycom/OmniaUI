# Password input

Source: https://omniaui.eu/ui/components/password-input (version 0.19.11)

Wrapper with an overlaid toggle button. The button flips the input type; the optional script below does that without a framework. Use `aria-pressed` for the state. [All components](../components.md).

## Example

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/password-input.html`.

Click Show to read what you typed, Hide to cover it again. Flipping the input type needs the few lines of script in the HTML tab (the same as the optional script below).

#### Password input

HTML:

```html
<div class="oc-field">
  <label class="oc-field-label" for="oc-password-demo">Password</label>
  <div class="oc-input-reveal">
    <input class="oc-input" id="oc-password-demo" type="password" autocomplete="current-password" value="secret-value">
    <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
  </div>
</div>
<script>
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.oc-input-reveal-button');
    if (!btn) return;
    const input = btn.parentElement.querySelector('input');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.setAttribute('aria-pressed', String(show));
    btn.textContent = show ? 'Hide' : 'Show';
  });
</script>
```

React:

```tsx
const [password, setPassword] = useState("");

<FormField label="Password">
  <PasswordInput autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
</FormField>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFormField, OcPasswordInput } from '@birdycom/omniaui-vue'

const password = ref('')
</script>

<template>
  <OcFormField label="Password" v-slot="f">
    <OcPasswordInput :id="f.id" v-model="password" autocomplete="current-password" />
  </OcFormField>
</template>
```

Blade:

```blade
<x-oc::password-input label="Password" id="password" name="password" autocomplete="current-password" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class PasswordField extends Component
{
    #[Validate('required|min:8')]
    public string $password = '';

    public function save(): void
    {
        $this->validate();
    }

    public function render()
    {
        return view('livewire.password-field');
    }
}

{{-- resources/views/livewire/password-field.blade.php --}}
<form wire:submit="save">
    <x-oc::password-input label="Password" id="password" wire:model="password" autocomplete="current-password" :error="$errors->has('password')" />
    @error('password') <p class="oc-field-error">{{ $message }}</p> @enderror
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field">
      <label class="oc-field-label" for="oc-password-demo">Password</label>
      <div class="oc-input-reveal">
        <input class="oc-input" id="oc-password-demo" type="password" autocomplete="current-password" value="secret-value">
        <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
      </div>
    </div>
    <script>
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('.oc-input-reveal-button');
        if (!btn) return;
        const input = btn.parentElement.querySelector('input');
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(show));
        btn.textContent = show ? 'Hide' : 'Show';
      });
    </script>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-input-reveal` | Wrapper (relative) |
| `.oc-input` | The password input |
| `.oc-input-reveal-button` | Toggle button (`aria-pressed` reflects the state) |

### Optional script

The only behaviour that needs JavaScript. Drop it in once per page, or implement the same in your framework wrapper.

```html
<script>
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.oc-input-reveal-button');
    if (!btn) return;
    const input = btn.parentElement.querySelector('input');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.setAttribute('aria-pressed', String(show));
    btn.textContent = show ? 'Hide' : 'Show';
  });
</script>
```

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { PasswordInput } from "@birdycom/omniaui-react";
<PasswordInput />
<!-- Vue -->
import { OcPasswordInput } from "@birdycom/omniaui-vue";
<OcPasswordInput />
<!-- Laravel Blade -->
<x-oc::password-input />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/password-input.json` (also in the npm package).

### React

#### `<PasswordInput>`

Password field with a show / hide button (`aria-pressed`), inside `.oc-input-reveal`.

| Prop | Type | Description |
| --- | --- | --- |
| `showLabel` | `string` |  |
| `hideLabel` | `string` |  |
| `toggleLabel` | `string` | Accessible name of the toggle button. |
| `error` | `boolean` |  |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type">`.

### Vue

#### `<OcPasswordInput>`

Password field with show/hide button (aria-pressed reflects the state). v-model. class/style stay on the wrapper, every other attribute (id, name, autocomplete...) goes to the input. autocomplete defaults to current-password (pass autocomplete="new-password" for a new one).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showLabel` | `string` | `'Show'` |  |
| `hideLabel` | `string` | `'Hide'` |  |
| `toggleLabel` | `string` | `'Toggle password visibility'` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `''` |

### Blade

#### `<x-oc::password-input>`

| Prop | Default |
| --- | --- |
| `label` | `null` |
| `id` | `null` |
| `name` | `'password'` |
| `error` | `false` |
| `show` | `'Show'` |
| `hide` | `'Hide'` |
| `toggleLabel` | `'Toggle password visibility'` |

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
| `packages/ui/snippets/password-input.html` | Copy-paste markup |
| `packages/react/src/components/PasswordInput.tsx` / `packages/vue/src/components/OcPasswordInput.vue` | Wrappers |
| `resources/views/components/password-input.blade.php` | Laravel: `<x-oc::password-input>` |
