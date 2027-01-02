# Native select

Source: https://omniaui.eu/ui/components/native-select (version 0.19.10)

The real `<select>`, themed. `.oc-select` styles the closed control in every browser; add `.oc-select--custom` and browsers with `appearance: base-select` also theme the picker popup (rounded panel, hover color, check mark) while keeping all native behaviour. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/native-select.html`.

A real `<select>` with the OmniaUI look. Open it: the list is the one of your browser and system.

#### Native select

HTML:

```html
<div class="oc-field inline-size-cap-16">
  <label class="oc-field-label" for="oc-ns-fruit">Fruit</label>
  <select class="oc-select oc-select--custom" id="oc-ns-fruit">
    <option>Apple</option>
    <option selected>Banana</option>
    <option>Blueberry</option>
    <option>Grapes</option>
    <option>Pineapple</option>
  </select>
</div>
```

React:

```tsx
<FormField label="Fruit">
  <Select className="oc-select--custom" options={["Apple", "Banana", "Blueberry", "Grapes", "Pineapple"]} value={fruit} onChange={(e) => setFruit(e.target.value)} />
</FormField>
```

Vue:

```vue
<OcFormField label="Fruit" v-slot="f">
  <OcSelect :id="f.id" v-model="fruit" class="oc-select--custom" :options="['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']" />
</OcFormField>
```

Blade:

```blade
<x-oc::form-field label="Fruit" for="fruit" name="fruit">
    <x-oc::select id="fruit" name="fruit" class="oc-select--custom" value="banana"
        :options="['apple' => 'Apple', 'banana' => 'Banana', 'blueberry' => 'Blueberry', 'grapes' => 'Grapes', 'pineapple' => 'Pineapple']" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FruitPicker extends Component
{
    public string $fruit = 'banana';

    public function render()
    {
        return view('livewire.fruit-picker');
    }
}

{{-- resources/views/livewire/fruit-picker.blade.php --}}
<div>
    <x-oc::form-field label="Fruit" for="fruit" name="fruit">
        <x-oc::wire.select id="fruit" model="fruit" live class="oc-select--custom"
            :options="['apple' => 'Apple', 'banana' => 'Banana', 'blueberry' => 'Blueberry', 'grapes' => 'Grapes', 'pineapple' => 'Pineapple']" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field inline-size-cap-16">
      <label class="oc-field-label" for="oc-ns-fruit">Fruit</label>
      <select class="oc-select oc-select--custom" id="oc-ns-fruit">
        <option>Apple</option>
        <option selected>Banana</option>
        <option>Blueberry</option>
        <option>Grapes</option>
        <option>Pineapple</option>
      </select>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `select.oc-select` | Closed control |
| `select.oc-select--custom` | Styled picker where supported |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `appearance` | base-select unlocks the picker pseudo-elements |
| `interpolate-size` | Not required; picker uses opacity transition with @starting-style |

### Anatomy

- **Closed control**`.oc-select`: border, radius, chevron.
- **Picker**with`@supports (appearance: base-select)`the`::picker(select)`popup becomes stylable: panel,`option:hover`,`option::checkmark`and`::picker-icon`.
- **Fallback**unsupported browsers ignore the block and show the platform picker; the select keeps working.

### Accessibility and keyboard

### Accessibility

- A native select keeps keyboard, type-ahead, mobile pickers and form integration. Prefer it to custom listboxes whenever the options are plain text.
- Always pair with a`<label>`.

### Keyboard

- Space/Enter/↓open; arrow keys and type-ahead choose;Esccloses.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/native-select.json` (also in the npm package).

### React

#### `<Select>`

`<select class="oc-select">`

| Prop | Type | Description |
| --- | --- | --- |
| `options` | `Array<SelectOption \| string>` | Shortcut for `<option>` children. |
| `variant` | `"ledger"` | Compact bookkeeping look (`oc-select--ledger`). |
| `module` | `string` | Module colour name: sets `data-module` (the focus colour follows `--oc-module`). |

Also accepts the attributes of `SelectHTMLAttributes<HTMLSelectElement>`.

### Vue

#### `<OcSelect>`

Native select. v-model. Pass `options` (strings or { value, label }) or <option> elements in the default slot. 0.17.0: `variant="ledger"` (.oc-select--ledger) and `module` (data-module).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `(string \| SelectOption)[]` | — |  |
| `variant` | `'ledger'` | — |  |
| `module` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `any` | — |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::select>`

| Prop | Default |
| --- | --- |
| `options` | `[]` |
| `value` | `null` |
| `placeholder` | `null` |
| `error` | `null` |
| `variant` | `null` |
| `module` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`interpolate-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size) | ✓ 129 | ✓ 129 | ✕ | ✕ | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |
| [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 24.0 | ✓ 78 |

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
| `packages/ui/snippets/native-select.html` | Copy-paste markup |
