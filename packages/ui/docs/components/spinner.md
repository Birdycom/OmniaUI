# Spinner

Source: https://omniaui.eu/ui/components/spinner (version 0.19.11)

A loading indicator drawn with a border ring and `currentColor`, so it matches the text or button it sits in. Respects `prefers-reduced-motion`. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/spinner.html`.

### As a React component

Four sizes; `--primary` and `--muted` change the color. Each panel shows one combination.

#### Spinner

HTML:

```html
<span class="oc-spinner oc-spinner--sm" role="status" aria-label="Loading"></span>
<span class="oc-spinner" role="status" aria-label="Loading"></span>
<span class="oc-spinner oc-spinner--lg oc-spinner--primary" role="status" aria-label="Loading"></span>
<span class="oc-spinner oc-spinner--xl oc-spinner--muted" role="status" aria-label="Loading"></span>
```

React:

```tsx
import { Spinner } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Spinner size="sm" label="Loading" />{" "}
      <Spinner label="Loading" />{" "}
      <Spinner size="lg" color="primary" label="Loading" />{" "}
      <Spinner size="xl" color="muted" label="Loading" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSpinner } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcSpinner size="sm" label="Loading" />
  <OcSpinner label="Loading" />
  <OcSpinner size="lg" color="primary" label="Loading" />
  <OcSpinner size="xl" color="muted" label="Loading" />
</template>
```

Blade:

```blade
<x-oc::spinner size="sm" />
<x-oc::spinner />
<x-oc::spinner size="lg" color="primary" />
<x-oc::spinner size="xl" color="muted" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Spinner extends Component
{
    public function render()
    {
        return view('livewire.spinner');
    }
}

{{-- resources/views/livewire/spinner.blade.php --}}
<div>
    <x-oc::spinner size="sm" />
    <x-oc::spinner />
    <x-oc::spinner size="lg" color="primary" />
    <x-oc::spinner size="xl" color="muted" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-spinner oc-spinner--sm" role="status" aria-label="Loading"></span>
    <span class="oc-spinner" role="status" aria-label="Loading"></span>
    <span class="oc-spinner oc-spinner--lg oc-spinner--primary" role="status" aria-label="Loading"></span>
    <span class="oc-spinner oc-spinner--xl oc-spinner--muted" role="status" aria-label="Loading"></span>
    """
}
```

### In a button

Mark the button `aria-busy="true"` and disable it while loading: the button draws the ring itself, in its own text color, and the label stays readable. A leading icon or `.oc-spinner` in the button is hidden then, so the ring never shows twice.

#### In a button

HTML:

```html
<button class="oc-btn" type="button" disabled aria-busy="true">Saving…</button>
<button class="oc-btn oc-btn--outline" type="button" disabled aria-busy="true">Loading</button>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

export function Example() {
  // loading = disabled + aria-busy, the spinner is drawn by the CSS
  return (
    <>
      <Button loading>Saving…</Button>{" "}
      <Button variant="outline" loading>Loading</Button>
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
  <!-- loading = disabled + aria-busy, the spinner is drawn by the CSS -->
  <OcButton loading>Saving…</OcButton>
  <OcButton variant="outline" loading>Loading</OcButton>
</template>
```

Blade:

```blade
{{-- loading = disabled + aria-busy, the spinner is drawn by the CSS --}}
<x-oc::button loading>Saving…</x-oc::button>
<x-oc::button variant="outline" loading>Loading</x-oc::button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SpinnerInAButton extends Component
{
    public function render()
    {
        return view('livewire.spinner-in-a-button');
    }
}

{{-- resources/views/livewire/spinner-in-a-button.blade.php --}}
<div>
    {{-- loading = disabled + aria-busy, the spinner is drawn by the CSS --}}
    <x-oc::button loading>Saving…</x-oc::button>
    <x-oc::button variant="outline" loading>Loading</x-oc::button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn" type="button" disabled aria-busy="true">Saving…</button>
    <button class="oc-btn oc-btn--outline" type="button" disabled aria-busy="true">Loading</button>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-spinner` | Ring, 1.25rem |
| `.oc-spinner--sm / --lg / --xl` | 0.875rem / 2rem / 3rem |
| `.oc-spinner--primary / --muted` | Theme colors |
| `--oc-spinner-size` | Custom diameter |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `animation` | Rotation, slowed under reduced motion |
| `border-block-start-color` | The solid arc of the ring |

### Anatomy

- **Ring**a single element: a translucent`currentColor`border with one solid side, rotated by`@keyframes oc-spinner-rotate`.
- **Size**`--oc-spinner-size`also scales the border width.

### Accessibility and keyboard

### Accessibility

- Give a standalone spinner`role="status"`and an`aria-label`; inside a button mark it`aria-hidden="true"`and let the button text speak.
- With`prefers-reduced-motion: reduce`the rotation slows down instead of stopping, so progress stays visible.

### Keyboard

- Not interactive.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Spinner } from "@birdycom/omniaui-react";
<Spinner />
<!-- Vue -->
import { OcSpinner } from "@birdycom/omniaui-vue";
<OcSpinner />
<!-- Laravel Blade -->
<x-oc::spinner />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/spinner.json` (also in the npm package).

### React

#### `<Spinner>`

Loading ring in currentColor (`.oc-spinner`, `--sm/--lg/--xl/--primary/--muted`).

| Prop | Type | Description |
| --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` |  |
| `color` | `"primary" \| "muted"` |  |
| `label` | `string` | With a label the spinner is a role="status"; without one it is aria-hidden (e.g. inside a button). |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcSpinner>`

Loading ring (inherits currentColor). With a `label` it is a role=status; without one it is aria-hidden (e.g. inside a button). Classes: .oc-spinner(--sm/--lg/--xl/--primary/--muted)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | — |  |
| `color` | `'primary' \| 'muted'` | — |  |
| `label` | `string` | — |  |

### Blade

#### `<x-oc::spinner>`

| Prop | Default |
| --- | --- |
| `size` | `null` |
| `color` | `null` |
| `label` | `'Loading'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-block-start-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-start-color) | ✓ 69 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 56 | ✓ 69 | ✓ 41 | ✓ 12.2 | ✓ 10.0 | ✓ 48 |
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
| `packages/ui/snippets/spinner.html` | Copy-paste markup |
| `packages/react/src/components/Spinner.tsx` / `packages/vue/src/components/OcSpinner.vue` | Wrappers |
| `resources/views/components/spinner.blade.php` | Laravel: `<x-oc::spinner>` |
