# Neon border and button

Source: https://omniaui.eu/ui/components/neon (version 0.19.10)

A border that slowly glows from one accent color to the other, for the one form or card that matters on a page, and a button with a neon gradient. The colors are `--oc-accent-from` and `--oc-accent-to` (the brand colors, or an `.oc-accent--*` preset). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/neon.html`.

### Glowing form

Watch the border: its glow moves slowly from one accent color to the other. Hover the button to see it light up.

#### Neon border and button - glowing form

HTML:

```html
<form class="oc-card oc-glow-border oc-card--p-1.25 gap-0.7 grid inline-size-cap-24" onsubmit="return false">
  <label class="oc-field"><span class="oc-field-label">Email address</span><input class="oc-input" type="email" placeholder="info@company1.example"></label>
  <button type="submit" class="oc-btn oc-btn--neon">START SCAN</button>
</form>
```

React:

```tsx
import { Button, Input } from "@birdycom/omniaui-react";
import { useState } from "react";

function startScan(email: string) {
  // call your API
}

export function Example() {
  const [email, setEmail] = useState("");

  return (
    <form
      className="oc-card oc-glow-border oc-card--p-1.25 gap-0.7 grid inline-size-cap-24"
      onSubmit={(e) => { e.preventDefault(); startScan(email); }}
    >
      <label className="oc-field">
        <span className="oc-field-label">Email address</span>
        <Input type="email" placeholder="info@company1.example" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <Button type="submit" variant="neon">START SCAN</Button>
    </form>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcInput } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const email = ref("");

function startScan() {
  // call your API with email.value
}
</script>

<template>
  <form class="oc-card oc-glow-border oc-card--p-1.25 gap-0.7 grid inline-size-cap-24" @submit.prevent="startScan">
    <label class="oc-field">
      <span class="oc-field-label">Email address</span>
      <OcInput v-model="email" type="email" placeholder="info@company1.example" />
    </label>
    <OcButton type="submit" variant="neon">START SCAN</OcButton>
  </form>
</template>
```

Blade:

```blade
<form class="oc-card oc-glow-border oc-card--p-1.25 gap-0.7 grid inline-size-cap-24" method="post" action="{{ route('newsletter.subscribe') }}">
    @csrf
    <label class="oc-field">
        <span class="oc-field-label">Email address</span>
        <x-oc::input type="email" name="email" placeholder="info@company1.example" />
    </label>
    <x-oc::button type="submit" variant="neon">START SCAN</x-oc::button>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class NeonBorderAndButtonGlowingForm extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    public function startScan(): void
    {
        $this->validate();
        // Start the scan for $this->email.
    }

    public function render()
    {
        return view('livewire.neon-border-and-button-glowing-form');
    }
}

{{-- resources/views/livewire/neon-border-and-button-glowing-form.blade.php --}}
<form class="oc-card oc-glow-border oc-card--p-1.25 gap-0.7 grid inline-size-cap-24" wire:submit="startScan">
    <label class="oc-field">
        <span class="oc-field-label">Email address</span>
        <x-oc::wire.input model="email" type="email" placeholder="info@company1.example" />
    </label>
    <x-oc::button type="submit" variant="neon">START SCAN</x-oc::button>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <form class="oc-card oc-glow-border oc-card--p-1.25 gap-0.7 grid inline-size-cap-24" onsubmit="return false">
      <label class="oc-field"><span class="oc-field-label">Email address</span><input class="oc-input" type="email" placeholder="info@company1.example"></label>
      <button type="submit" class="oc-btn oc-btn--neon">START SCAN</button>
    </form>
    """
}
```

### Other colors

Add an `.oc-accent--*` preset to pick other colors. Hover the buttons to compare their glow.

#### Neon border and button - other colors

HTML:

```html
<button type="button" class="oc-btn oc-btn--neon oc-accent--green">Green</button>
<button type="button" class="oc-btn oc-btn--neon oc-accent--orange">Orange</button>
<button type="button" class="oc-btn oc-btn--neon" disabled>Disabled</button>
<div class="oc-card oc-glow-border oc-accent--violet oc-card--py-1 oc-card--px-1.25">Violet border</div>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Button type="button" variant="neon" className="oc-accent--green">Green</Button>
      <Button type="button" variant="neon" className="oc-accent--orange">Orange</Button>
      <Button type="button" variant="neon" disabled>Disabled</Button>
      <div className="oc-card oc-glow-border oc-accent--violet oc-card--py-1 oc-card--px-1.25">Violet border</div>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcButton variant="neon" class="oc-accent--green">Green</OcButton>
  <OcButton variant="neon" class="oc-accent--orange">Orange</OcButton>
  <OcButton variant="neon" disabled>Disabled</OcButton>
  <div class="oc-card oc-glow-border oc-accent--violet oc-card--py-1 oc-card--px-1.25">Violet border</div>
</template>
```

Blade:

```blade
<x-oc::button variant="neon" class="oc-accent--green">Green</x-oc::button>
<x-oc::button variant="neon" class="oc-accent--orange">Orange</x-oc::button>
<x-oc::button variant="neon" disabled>Disabled</x-oc::button>
<div class="oc-card oc-glow-border oc-accent--violet oc-card--py-1 oc-card--px-1.25">Violet border</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class NeonBorderAndButtonOtherColors extends Component
{
    public function render()
    {
        return view('livewire.neon-border-and-button-other-colors');
    }
}

{{-- resources/views/livewire/neon-border-and-button-other-colors.blade.php --}}
<div class="flex flex-wrap align-items-center gap-2">
    <x-oc::button variant="neon" class="oc-accent--green">Green</x-oc::button>
    <x-oc::button variant="neon" class="oc-accent--orange">Orange</x-oc::button>
    <x-oc::button variant="neon" disabled>Disabled</x-oc::button>
    <div class="oc-card oc-glow-border oc-accent--violet oc-card--py-1 oc-card--px-1.25">Violet border</div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button type="button" class="oc-btn oc-btn--neon oc-accent--green">Green</button>
    <button type="button" class="oc-btn oc-btn--neon oc-accent--orange">Orange</button>
    <button type="button" class="oc-btn oc-btn--neon" disabled>Disabled</button>
    <div class="oc-card oc-glow-border oc-accent--violet oc-card--py-1 oc-card--px-1.25">Violet border</div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-glow-border` | Border and glow move from `--oc-accent-from` to `--oc-accent-to` and back (3s); works on any element with a border, glass included. |
| `--oc-glow-border-duration` | Length of one round (3s). |
| `.oc-btn--neon` | Gradient from one accent to the other with a glow, bold with a little letter spacing; muted when disabled. |
| `--oc-btn-neon-ink` | Text color on the gradient (white in light mode, near black in dark mode). |

With _reduce motion_ on, the border stays in the first color. React and Vue: `variant="neon"` on the button; Blade `<x-oc::button variant="neon">`.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/neon.json` (also in the npm package).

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
| `packages/ui/src/parts/site-neon.css` | Styles |
| `packages/ui/snippets/neon.html` | Copy-paste markup |
