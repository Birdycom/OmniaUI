# Label

Source: https://omniaui.eu/ui/components/label (version 0.19.11)

The text that names a form control. `.oc-label` is the standalone label; inside a [field](./forms.md) prefer `.oc-field-label`. Add modifiers for a required mark or an inline label around a checkbox. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/label.html`.

### As a React component

#### Label

HTML:

```html
<div class="oc-form-group">
  <label class="oc-label oc-label--required" for="oc-label-email">E-mail</label>
  <input class="oc-input" id="oc-label-email" type="email" placeholder="name@example.com" required>
</div>

<label class="oc-label oc-label--inline"><input class="oc-checkbox" type="checkbox"> Accept terms and conditions</label>

<div class="oc-form-group">
  <label class="oc-label oc-label--muted" for="oc-label-phone">Phone (optional)</label>
  <input class="oc-input" id="oc-label-phone" type="tel" placeholder="+32 3 000 00 00">
</div>
```

React:

```tsx
<FormGroup>
  <Label htmlFor="email" required>E-mail</Label>
  <Input id="email" type="email" placeholder="name@example.com" required />
</FormGroup>

<Label inline><Checkbox /> Accept terms and conditions</Label>

<FormGroup>
  <Label htmlFor="phone" muted>Phone (optional)</Label>
  <Input id="phone" type="tel" placeholder="+32 3 000 00 00" />
</FormGroup>
```

Vue:

```vue
<OcFormGroup>
  <OcLabel for="email" required>E-mail</OcLabel>
  <OcInput id="email" type="email" placeholder="name@example.com" required />
</OcFormGroup>

<OcCheckbox class="oc-label oc-label--inline" label="Accept terms and conditions" />

<OcFormGroup>
  <OcLabel for="phone" muted>Phone (optional)</OcLabel>
  <OcInput id="phone" type="tel" placeholder="+32 3 000 00 00" />
</OcFormGroup>
```

Blade:

```blade
<x-oc::form-group>
    <x-oc::label for="email" required>E-mail</x-oc::label>
    <x-oc::input id="email" name="email" type="email" placeholder="name@example.com" required />
</x-oc::form-group>

<x-oc::checkbox class="oc-label oc-label--inline" name="terms" label="Accept terms and conditions" />

<x-oc::form-group>
    <x-oc::label for="phone" muted>Phone (optional)</x-oc::label>
    <x-oc::input id="phone" name="phone" type="tel" placeholder="+32 3 000 00 00" />
</x-oc::form-group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactDetails extends Component
{
    public string $email = '';

    public bool $terms = false;

    public string $phone = '';

    public function render()
    {
        return view('livewire.contact-details');
    }
}

{{-- resources/views/livewire/contact-details.blade.php --}}
<div>
    <x-oc::form-group>
        <x-oc::label for="email" required>E-mail</x-oc::label>
        <x-oc::wire.input id="email" model="email" type="email" placeholder="name@example.com" required />
    </x-oc::form-group>

    <x-oc::wire.checkbox class="oc-label oc-label--inline" model="terms" label="Accept terms and conditions" />

    <x-oc::form-group>
        <x-oc::label for="phone" muted>Phone (optional)</x-oc::label>
        <x-oc::wire.input id="phone" model="phone" type="tel" placeholder="+32 3 000 00 00" />
    </x-oc::form-group>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-form-group">
      <label class="oc-label oc-label--required" for="oc-label-email">E-mail</label>
      <input class="oc-input" id="oc-label-email" type="email" placeholder="name@example.com" required>
    </div>

    <label class="oc-label oc-label--inline"><input class="oc-checkbox" type="checkbox"> Accept terms and conditions</label>

    <div class="oc-form-group">
      <label class="oc-label oc-label--muted" for="oc-label-phone">Phone (optional)</label>
      <input class="oc-input" id="oc-label-phone" type="tel" placeholder="+32 3 000 00 00">
    </div>
    """
}
```

### Form group (legacy)

`.oc-form-group` is the older block for a label, a control and a helper line with space below it. It now has a wrapper: `<FormGroup>` in React, `<OcFormGroup>` in Vue and `<x-oc::form-group>` in Blade. It stays for existing forms; **prefer `oc-field`** ([FormField](./forms.md)) for new forms, which also links the helper and error text to the control.

#### Label - form group (legacy)

HTML:

```html
<div class="oc-form-group inline-size-cap-22">
  <label class="oc-label" for="oc-form-group-company">Company</label>
  <input class="oc-input" id="oc-form-group-company" type="text" value="Company 1">
  <p class="oc-helper">As it appears on the invoice.</p>
</div>
```

React:

```tsx
import { FormGroup, Input, Label } from "@birdycom/omniaui-react";

// Legacy: prefer FormField (.oc-field) for new forms.
export function Example() {
  return (
    <FormGroup className="inline-size-cap-22">
      <Label htmlFor="company">Company</Label>
      <Input id="company" defaultValue="Company 1" />
      <p className="oc-helper">As it appears on the invoice.</p>
    </FormGroup>
  );
}
```

Vue:

```vue
<script setup lang="ts">
// Legacy: prefer OcFormField (.oc-field) for new forms.
import { ref } from 'vue'
import { OcFormGroup, OcInput, OcLabel } from '@birdycom/omniaui-vue'

const company = ref('Company 1')
</script>

<template>
  <OcFormGroup class="inline-size-cap-22">
    <OcLabel for="company">Company</OcLabel>
    <OcInput id="company" v-model="company" />
    <p class="oc-helper">As it appears on the invoice.</p>
  </OcFormGroup>
</template>
```

Blade:

```blade
{{-- Legacy: prefer <x-oc::form-field> (.oc-field) for new forms. --}}
<x-oc::form-group class="inline-size-cap-22">
    <x-oc::label for="company">Company</x-oc::label>
    <x-oc::input id="company" name="company" value="Company 1" />
    <p class="oc-helper">As it appears on the invoice.</p>
</x-oc::form-group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CompanyName extends Component
{
    public string $company = 'Company 1';

    public function render()
    {
        return view('livewire.company-name');
    }
}

{{-- resources/views/livewire/company-name.blade.php --}}
{{-- Legacy: prefer <x-oc::form-field> (.oc-field) for new forms. --}}
<x-oc::form-group class="inline-size-cap-22">
    <x-oc::label for="company">Company</x-oc::label>
    <x-oc::wire.input id="company" model="company" />
    <p class="oc-helper">As it appears on the invoice.</p>
</x-oc::form-group>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-form-group inline-size-cap-22">
      <label class="oc-label" for="oc-form-group-company">Company</label>
      <input class="oc-input" id="oc-form-group-company" type="text" value="Company 1">
      <p class="oc-helper">As it appears on the invoice.</p>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css` (extensions) and `components.css` (base). Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-label` | Block label, 0.875rem, weight 500 |
| `.oc-label--required` | Adds a destructive-colored asterisk |
| `.oc-label--inline` | Inline-flex label that wraps a checkbox or radio |
| `.oc-label--muted` | Secondary text color, normal weight |
| `.oc-form-group` | Legacy block with space below (`FormGroup` / `OcFormGroup` / `<x-oc::form-group>`); prefer `.oc-field` |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `color` | Theme tokens, so light and dark mode follow |

### Anatomy

- **Label**`label.oc-label`with a`for`that matches the control's`id`, or wrapping the control.
- **Required mark**`--required`draws an asterisk with`::after`; the control still needs the`required`attribute.

### Accessibility and keyboard

### Accessibility

- A visible`<label>`is the most robust accessible name; clicking it focuses or toggles the control.
- The asterisk is decorative; set`required`or`aria-required="true"`on the control.

### Keyboard

- Labels are not focusable; clicking one forwards focus (or the toggle) to its control.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Label } from "@birdycom/omniaui-react";
<Label />
<!-- Vue -->
import { OcLabel } from "@birdycom/omniaui-vue";
<OcLabel />
<!-- Laravel Blade -->
<x-oc::label />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/label.json` (also in the npm package).

### React

#### `<Label>`

Form label (`.oc-label`); `htmlFor` links it to a control.

| Prop | Type | Description |
| --- | --- | --- |
| `required` | `boolean` | Asterisk after the text (`oc-label--required`). |
| `inline` | `boolean` | Wraps a checkbox or radio on one line (`oc-label--inline`). |
| `muted` | `boolean` | Muted text (`oc-label--muted`). |

Also accepts the attributes of `LabelHTMLAttributes<HTMLLabelElement>`.

### Vue

#### `<OcLabel>`

Form label. `for` links it to a control. Classes: .oc-label(--required/--inline/--muted)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `for` | `string` | — |  |
| `required` | `boolean` | — |  |
| `inline` | `boolean` | — |  |
| `muted` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::label>`

| Prop | Default |
| --- | --- |
| `required` | `false` |
| `inline` | `false` |
| `muted` | `false` |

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
| `packages/ui/snippets/label.html` | Copy-paste markup |
| `packages/react/src/components/Label.tsx` / `packages/vue/src/components/OcLabel.vue` | Wrappers |
| `resources/views/components/label.blade.php` | Laravel: `<x-oc::label>` |
