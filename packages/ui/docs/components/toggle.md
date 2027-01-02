# Toggle and toggle group

Source: https://omniaui.eu/ui/components/toggle (version 0.19.11)

A two-state button, or a connected group of them (text formatting, view mode, filters). The zero-JavaScript form wraps a checkbox or radio in a label; a `<button aria-pressed>` works with your own click handler. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/toggle.html`.

### As a React component

#### Toggle and toggle group

HTML:

```html
<div class="oc-toggle-group" role="group" aria-label="Text formatting">
  <label class="oc-toggle oc-toggle--outline oc-toggle--icon oc-tooltip" data-tooltip="Bold"><input type="checkbox" name="fmt" value="bold" aria-label="Bold" checked><svg data-icon="mdi:format-bold" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M13.5 15.5H10v-3h3.5A1.5 1.5 0 0 1 15 14a1.5 1.5 0 0 1-1.5 1.5m-3.5-9h3A1.5 1.5 0 0 1 14.5 8A1.5 1.5 0 0 1 13 9.5h-3m5.6 1.29c.97-.68 1.65-1.79 1.65-2.79c0-2.26-1.75-4-4-4H7v14h7.04c2.1 0 3.71-1.7 3.71-3.79c0-1.52-.86-2.82-2.15-3.42" /></svg></label>
  <label class="oc-toggle oc-toggle--outline oc-toggle--icon oc-tooltip" data-tooltip="Italic"><input type="checkbox" name="fmt" value="italic" aria-label="Italic"><svg data-icon="mdi:format-italic" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z" /></svg></label>
  <label class="oc-toggle oc-toggle--outline oc-toggle--icon oc-tooltip" data-tooltip="Underline"><input type="checkbox" name="fmt" value="underline" aria-label="Underline"><svg data-icon="mdi:format-underline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M5 21h14v-2H5zm7-4a6 6 0 0 0 6-6V3h-2.5v8a3.5 3.5 0 0 1-3.5 3.5A3.5 3.5 0 0 1 8.5 11V3H6v8a6 6 0 0 0 6 6" /></svg></label>
</div>
```

React:

```tsx
import { useState } from "react";
import { Toggle, ToggleGroup, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  const [formats, setFormats] = useState<string | string[]>(["bold"]);
  return (
    <ToggleGroup value={formats} onValueChange={setFormats} label="Text formatting" name="fmt">
      <Toggle value="bold" variant="outline" icon title="Bold" aria-label="Bold"><Webicon name="mdi:format-bold" /></Toggle>
      <Toggle value="italic" variant="outline" icon title="Italic" aria-label="Italic"><Webicon name="mdi:format-italic" /></Toggle>
      <Toggle value="underline" variant="outline" icon title="Underline" aria-label="Underline"><Webicon name="mdi:format-underline" /></Toggle>
    </ToggleGroup>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcToggle, OcToggleGroup, OcWebicon } from '@birdycom/omniaui-vue'

const formats = ref(['bold'])
</script>

<template>
  <OcToggleGroup v-model="formats" label="Text formatting" name="fmt">
    <OcToggle value="bold" variant="outline" icon title="Bold" aria-label="Bold"><OcWebicon name="mdi:format-bold" /></OcToggle>
    <OcToggle value="italic" variant="outline" icon title="Italic" aria-label="Italic"><OcWebicon name="mdi:format-italic" /></OcToggle>
    <OcToggle value="underline" variant="outline" icon title="Underline" aria-label="Underline"><OcWebicon name="mdi:format-underline" /></OcToggle>
  </OcToggleGroup>
</template>
```

Blade:

```blade
<x-oc::toggle.group label="Text formatting">
    <x-oc::toggle variant="outline" icon title="Bold" name="fmt[]" value="bold" aria-label="Bold" pressed><x-oc::webicon name="mdi:format-bold" /></x-oc::toggle>
    <x-oc::toggle variant="outline" icon title="Italic" name="fmt[]" value="italic" aria-label="Italic"><x-oc::webicon name="mdi:format-italic" /></x-oc::toggle>
    <x-oc::toggle variant="outline" icon title="Underline" name="fmt[]" value="underline" aria-label="Underline"><x-oc::webicon name="mdi:format-underline" /></x-oc::toggle>
</x-oc::toggle.group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TextFormatting extends Component
{
    public array $formats = ['bold'];

    public function render()
    {
        return view('livewire.text-formatting');
    }
}

{{-- resources/views/livewire/text-formatting.blade.php --}}
<div>
    <x-oc::toggle.group label="Text formatting">
        <x-oc::toggle variant="outline" icon title="Bold" wire:model.live="formats" value="bold" aria-label="Bold"><x-oc::webicon name="mdi:format-bold" /></x-oc::toggle>
        <x-oc::toggle variant="outline" icon title="Italic" wire:model.live="formats" value="italic" aria-label="Italic"><x-oc::webicon name="mdi:format-italic" /></x-oc::toggle>
        <x-oc::toggle variant="outline" icon title="Underline" wire:model.live="formats" value="underline" aria-label="Underline"><x-oc::webicon name="mdi:format-underline" /></x-oc::toggle>
    </x-oc::toggle.group>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-toggle-group" role="group" aria-label="Text formatting">
      <label class="oc-toggle oc-toggle--outline oc-toggle--icon oc-tooltip" data-tooltip="Bold"><input type="checkbox" name="fmt" value="bold" aria-label="Bold" checked><svg data-icon="mdi:format-bold" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M13.5 15.5H10v-3h3.5A1.5 1.5 0 0 1 15 14a1.5 1.5 0 0 1-1.5 1.5m-3.5-9h3A1.5 1.5 0 0 1 14.5 8A1.5 1.5 0 0 1 13 9.5h-3m5.6 1.29c.97-.68 1.65-1.79 1.65-2.79c0-2.26-1.75-4-4-4H7v14h7.04c2.1 0 3.71-1.7 3.71-3.79c0-1.52-.86-2.82-2.15-3.42" /></svg></label>
      <label class="oc-toggle oc-toggle--outline oc-toggle--icon oc-tooltip" data-tooltip="Italic"><input type="checkbox" name="fmt" value="italic" aria-label="Italic"><svg data-icon="mdi:format-italic" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z" /></svg></label>
      <label class="oc-toggle oc-toggle--outline oc-toggle--icon oc-tooltip" data-tooltip="Underline"><input type="checkbox" name="fmt" value="underline" aria-label="Underline"><svg data-icon="mdi:format-underline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M5 21h14v-2H5zm7-4a6 6 0 0 0 6-6V3h-2.5v8a3.5 3.5 0 0 1-3.5 3.5A3.5 3.5 0 0 1 8.5 11V3H6v8a6 6 0 0 0 6 6" /></svg></label>
    </div>
    """
}
```

### Single choice

Radio inputs sharing one `name` give a single-select group, the arrow keys included.

#### Single choice

HTML:

```html
<div class="oc-toggle-group" role="radiogroup" aria-label="Alignment">
  <label class="oc-toggle oc-toggle--icon"><input type="radio" name="oc-align" value="left" aria-label="Left" checked><svg data-icon="mdi:format-align-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M3 3h18v2H3zm0 4h12v2H3zm0 4h18v2H3zm0 4h12v2H3zm0 4h18v2H3z" /></svg></label>
  <label class="oc-toggle oc-toggle--icon"><input type="radio" name="oc-align" value="center" aria-label="Center"><svg data-icon="mdi:format-align-center" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M3 3h18v2H3zm4 4h10v2H7zm-4 4h18v2H3zm4 4h10v2H7zm-4 4h18v2H3z" /></svg></label>
  <label class="oc-toggle oc-toggle--icon"><input type="radio" name="oc-align" value="right" aria-label="Right"><svg data-icon="mdi:format-align-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M3 3h18v2H3zm6 4h12v2H9zm-6 4h18v2H3zm6 4h12v2H9zm-6 4h18v2H3z" /></svg></label>
</div>
```

React:

```tsx
import { useState } from "react";
import { Toggle, ToggleGroup, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  const [align, setAlign] = useState<string | string[]>("left");
  return (
    <ToggleGroup type="single" value={align} onValueChange={setAlign} label="Alignment" name="oc-align">
      <Toggle value="left" icon aria-label="Left"><Webicon name="mdi:format-align-left" /></Toggle>
      <Toggle value="center" icon aria-label="Center"><Webicon name="mdi:format-align-center" /></Toggle>
      <Toggle value="right" icon aria-label="Right"><Webicon name="mdi:format-align-right" /></Toggle>
    </ToggleGroup>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcToggle, OcToggleGroup, OcWebicon } from '@birdycom/omniaui-vue'

const align = ref('left')
</script>

<template>
  <OcToggleGroup v-model="align" type="single" label="Alignment" name="oc-align">
    <OcToggle value="left" icon aria-label="Left"><OcWebicon name="mdi:format-align-left" /></OcToggle>
    <OcToggle value="center" icon aria-label="Center"><OcWebicon name="mdi:format-align-center" /></OcToggle>
    <OcToggle value="right" icon aria-label="Right"><OcWebicon name="mdi:format-align-right" /></OcToggle>
  </OcToggleGroup>
</template>
```

Blade:

```blade
<x-oc::toggle.group label="Alignment" single>
    <x-oc::toggle icon radio name="align" value="left" aria-label="Left" pressed><x-oc::webicon name="mdi:format-align-left" /></x-oc::toggle>
    <x-oc::toggle icon radio name="align" value="center" aria-label="Center"><x-oc::webicon name="mdi:format-align-center" /></x-oc::toggle>
    <x-oc::toggle icon radio name="align" value="right" aria-label="Right"><x-oc::webicon name="mdi:format-align-right" /></x-oc::toggle>
</x-oc::toggle.group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TextAlignment extends Component
{
    public string $align = 'left';

    public function render()
    {
        return view('livewire.text-alignment');
    }
}

{{-- resources/views/livewire/text-alignment.blade.php --}}
<div>
    <x-oc::toggle.group label="Alignment" single>
        <x-oc::toggle icon radio wire:model.live="align" value="left" aria-label="Left"><x-oc::webicon name="mdi:format-align-left" /></x-oc::toggle>
        <x-oc::toggle icon radio wire:model.live="align" value="center" aria-label="Center"><x-oc::webicon name="mdi:format-align-center" /></x-oc::toggle>
        <x-oc::toggle icon radio wire:model.live="align" value="right" aria-label="Right"><x-oc::webicon name="mdi:format-align-right" /></x-oc::toggle>
    </x-oc::toggle.group>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-toggle-group" role="radiogroup" aria-label="Alignment">
      <label class="oc-toggle oc-toggle--icon"><input type="radio" name="oc-align" value="left" aria-label="Left" checked><svg data-icon="mdi:format-align-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M3 3h18v2H3zm0 4h12v2H3zm0 4h18v2H3zm0 4h12v2H3zm0 4h18v2H3z" /></svg></label>
      <label class="oc-toggle oc-toggle--icon"><input type="radio" name="oc-align" value="center" aria-label="Center"><svg data-icon="mdi:format-align-center" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M3 3h18v2H3zm4 4h10v2H7zm-4 4h18v2H3zm4 4h10v2H7zm-4 4h18v2H3z" /></svg></label>
      <label class="oc-toggle oc-toggle--icon"><input type="radio" name="oc-align" value="right" aria-label="Right"><svg data-icon="mdi:format-align-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M3 3h18v2H3zm6 4h12v2H9zm-6 4h18v2H3zm6 4h12v2H9zm-6 4h18v2H3z" /></svg></label>
    </div>
    """
}
```

### Standalone, sizes and button

A single toggle can be a checkbox in a label or a button with `aria-pressed` (flip it in your click handler).

#### Standalone, sizes and button

HTML:

```html
<label class="oc-toggle oc-toggle--outline oc-toggle--sm"><input type="checkbox" checked> Small</label>
<label class="oc-toggle oc-toggle--outline"><input type="checkbox"> Italic</label>
<label class="oc-toggle oc-toggle--outline oc-toggle--lg"><input type="checkbox"> Large</label>
<button class="oc-toggle oc-toggle--outline" type="button" aria-pressed="true">Pressed button</button>
<div class="oc-toggle-group oc-toggle-group--spaced" role="group" aria-label="Spaced">
  <label class="oc-toggle oc-toggle--outline"><input type="checkbox" checked> A</label>
  <label class="oc-toggle oc-toggle--outline"><input type="checkbox"> B</label>
</div>
```

React:

```tsx
import { Toggle, ToggleGroup } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Toggle variant="outline" size="sm" defaultPressed> Small</Toggle>
      <Toggle variant="outline"> Italic</Toggle>
      <Toggle variant="outline" size="lg"> Large</Toggle>
      <Toggle variant="outline" button defaultPressed>Pressed button</Toggle>
      <ToggleGroup label="Spaced" spaced defaultValue={["a"]}>
        <Toggle value="a" variant="outline"> A</Toggle>
        <Toggle value="b" variant="outline"> B</Toggle>
      </ToggleGroup>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcToggle, OcToggleGroup } from '@birdycom/omniaui-vue'

const small = ref(true)
const italic = ref(false)
const large = ref(false)
const pinned = ref(true)
const letters = ref(['a'])
</script>

<template>
  <OcToggle v-model="small" variant="outline" size="sm"> Small</OcToggle>
  <OcToggle v-model="italic" variant="outline"> Italic</OcToggle>
  <OcToggle v-model="large" variant="outline" size="lg"> Large</OcToggle>
  <OcToggle v-model="pinned" variant="outline" button>Pressed button</OcToggle>
  <OcToggleGroup v-model="letters" label="Spaced" spaced>
    <OcToggle value="a" variant="outline"> A</OcToggle>
    <OcToggle value="b" variant="outline"> B</OcToggle>
  </OcToggleGroup>
</template>
```

Blade:

```blade
<x-oc::toggle variant="outline" size="sm" pressed> Small</x-oc::toggle>
<x-oc::toggle variant="outline"> Italic</x-oc::toggle>
<x-oc::toggle variant="outline" size="lg"> Large</x-oc::toggle>
<x-oc::toggle variant="outline" button pressed>Pressed button</x-oc::toggle>
<x-oc::toggle.group label="Spaced" spaced>
    <x-oc::toggle variant="outline" pressed> A</x-oc::toggle>
    <x-oc::toggle variant="outline"> B</x-oc::toggle>
</x-oc::toggle.group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ToggleOptions extends Component
{
    public bool $small = true;

    public bool $italic = false;

    public bool $large = false;

    public bool $pinned = true;

    public array $letters = ['a'];

    public function togglePinned(): void
    {
        $this->pinned = ! $this->pinned;
    }

    public function render()
    {
        return view('livewire.toggle-options');
    }
}

{{-- resources/views/livewire/toggle-options.blade.php --}}
<div>
    <x-oc::toggle variant="outline" size="sm" wire:model.live="small"> Small</x-oc::toggle>
    <x-oc::toggle variant="outline" wire:model.live="italic"> Italic</x-oc::toggle>
    <x-oc::toggle variant="outline" size="lg" wire:model.live="large"> Large</x-oc::toggle>
    <x-oc::toggle variant="outline" button :pressed="$pinned" wire:click="togglePinned">Pressed button</x-oc::toggle>
    <x-oc::toggle.group label="Spaced" spaced>
        <x-oc::toggle variant="outline" wire:model.live="letters" value="a"> A</x-oc::toggle>
        <x-oc::toggle variant="outline" wire:model.live="letters" value="b"> B</x-oc::toggle>
    </x-oc::toggle.group>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <label class="oc-toggle oc-toggle--outline oc-toggle--sm"><input type="checkbox" checked> Small</label>
    <label class="oc-toggle oc-toggle--outline"><input type="checkbox"> Italic</label>
    <label class="oc-toggle oc-toggle--outline oc-toggle--lg"><input type="checkbox"> Large</label>
    <button class="oc-toggle oc-toggle--outline" type="button" aria-pressed="true">Pressed button</button>
    <div class="oc-toggle-group oc-toggle-group--spaced" role="group" aria-label="Spaced">
      <label class="oc-toggle oc-toggle--outline"><input type="checkbox" checked> A</label>
      <label class="oc-toggle oc-toggle--outline"><input type="checkbox"> B</label>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-toggle` | The control |
| `.oc-toggle--outline / --sm / --lg / --icon` | Variant, sizes, square icon button |
| `.oc-toggle-group` | Connected toggles |
| `.oc-toggle-group--spaced` | Separate toggles with a gap |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `background` | On state mixes the primary color into transparent with color-mix() |

### Anatomy

- **Toggle**`label.oc-toggle`wrapping a visually covered input, or`button.oc-toggle`.
- **On state**a tint of the primary color via`:has(input:checked)`,`[aria-pressed="true"]`or`[data-state="on"]`.
- **Group**`.oc-toggle-group`joins the radius and (for`--outline`) the borders.

### Accessibility and keyboard

### Accessibility

- Icon-only toggles need an accessible name (`aria-label`on the input or button).
- Group related toggles with`role="group"`(multiple) or`role="radiogroup"`(single) and a label.
- Do not use a toggle for navigation or for a setting that applies immediately and is persistent: use the[switch](./forms.md).

### Keyboard

- Tabfocuses,Spacetoggles. In a radio-based group the arrow keys move the selection.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Toggle } from "@birdycom/omniaui-react";
<Toggle />
<!-- Vue -->
import { OcToggle } from "@birdycom/omniaui-vue";
<OcToggle />
<!-- Laravel Blade -->
<x-oc::toggle />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/toggle.json` (also in the npm package).

### React

#### `<Toggle>`

Toggle (`.oc-toggle`, `--outline/--sm/--lg/--icon`). Inside a ToggleGroup (give it a `value`) it is a label around a radio or checkbox; standalone a label + checkbox, or with `button` a `<button aria-pressed>`.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value inside a ToggleGroup (then the group decides whether it is pressed). |
| `variant` | `"default" \| "outline"` |  |
| `size` | `"sm" \| "md" \| "lg"` |  |
| `icon` | `boolean` | Square, icon-only toggle (`oc-toggle--icon`); give it an aria-label. |
| `button` | `boolean` | A `<button aria-pressed>` instead of a label + checkbox (standalone only). |
| `pressed` | `boolean` | Pressed state, standalone. |
| `defaultPressed` | `boolean` |  |
| `onPressedChange` | `(pressed: boolean) => void` |  |
| `labelClassName` | `string` | Class of the root (`className` too); `style` also goes to the root, other props to the input or button. |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value">`.

### Vue

#### `<OcToggle>`

Toggle. Inside OcToggleGroup (give it a `value`) it is a label around a radio/checkbox bound to the group's v-model. Standalone: v-model boolean on a label + checkbox, or `button` for a <button aria-pressed>. Pass an aria-label attribute for icon-only toggles (it lands on the input/button). Classes: .oc-toggle(--outline/--sm/--lg/--icon)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — |  |
| `variant` | `'default' \| 'outline'` | — |  |
| `size` | `'sm' \| 'md' \| 'lg'` | — |  |
| `icon` | `boolean` | — |  |
| `button` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `boolean` | `false` |

| Slot |
| --- |
| `default` |

#### `<OcToggleGroup>`

Connected toggles. v-model = array of pressed values (type "multiple", checkbox inputs) or a single value string (type "single", radio inputs). Put OcToggle items with a `value` inside. Classes: .oc-toggle-group(--spaced)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'single' \| 'multiple'` | `'multiple'` |  |
| `spaced` | `boolean` | — |  |
| `label` | `string` | — |  |
| `name` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string \| string[]` | — |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::toggle>`

| Prop | Default |
| --- | --- |
| `variant` | `null` |
| `size` | `null` |
| `icon` | `false` |
| `radio` | `false` |
| `button` | `false` |
| `pressed` | `false` |

#### `<x-oc::toggle.group>`

| Prop | Default |
| --- | --- |
| `label` | `null` |
| `single` | `false` |
| `spaced` | `false` |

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
| `packages/ui/snippets/toggle.html` | Copy-paste markup |
| `packages/react/src/components/Toggle.tsx` / `packages/vue/src/components/OcToggle.vue` | Wrappers |
| `resources/views/components/toggle.blade.php` | Laravel: `<x-oc::toggle>` |
