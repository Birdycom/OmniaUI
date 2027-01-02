# Separator

Source: https://omniaui.eu/ui/components/separator (version 0.19.10)

A visual divider between content. `.oc-separator` works on `<hr>` or a `<div>`, horizontally or vertically, and `.oc-separator-text` puts a label in the middle (“or”). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/separator.html`.

### As a React component

A horizontal line splits content above and below; `--strong` makes it darker.

#### Separator

HTML:

```html
<div class="inline-size-full">
  <p class="m-var-0 font-0.8">Content above</p>
  <hr class="oc-separator">
  <p class="m-var-0 font-0.8">Content below</p>
</div>
<div class="inline-size-full">
  <p class="m-var-0 font-0.8">Order details</p>
  <hr class="oc-separator oc-separator--strong">
  <p class="m-var-0 font-0.8">Payment</p>
</div>
```

React:

```tsx
import { Separator } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <div className="inline-size-full">
        <p className="m-var-0 font-0.8">Content above</p>
        <Separator />
        <p className="m-var-0 font-0.8">Content below</p>
      </div>
      <div className="inline-size-full">
        <p className="m-var-0 font-0.8">Order details</p>
        <Separator strong />
        <p className="m-var-0 font-0.8">Payment</p>
      </div>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSeparator } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="inline-size-full">
    <p class="m-var-0 font-0.8">Content above</p>
    <OcSeparator />
    <p class="m-var-0 font-0.8">Content below</p>
  </div>
  <div class="inline-size-full">
    <p class="m-var-0 font-0.8">Order details</p>
    <OcSeparator strong />
    <p class="m-var-0 font-0.8">Payment</p>
  </div>
</template>
```

Blade:

```blade
<div class="inline-size-full">
  <p class="m-var-0 font-0.8">Content above</p>
  <x-oc::separator />
  <p class="m-var-0 font-0.8">Content below</p>
</div>
<div class="inline-size-full">
  <p class="m-var-0 font-0.8">Order details</p>
  <x-oc::separator strong />
  <p class="m-var-0 font-0.8">Payment</p>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Separator extends Component
{
    public function render()
    {
        return view('livewire.separator');
    }
}

{{-- resources/views/livewire/separator.blade.php --}}
<div>
    <div class="inline-size-full">
        <p class="m-var-0 font-0.8">Content above</p>
        <x-oc::separator />
        <p class="m-var-0 font-0.8">Content below</p>
    </div>

    <div class="inline-size-full">
        <p class="m-var-0 font-0.8">Order details</p>
        <x-oc::separator strong />
        <p class="m-var-0 font-0.8">Payment</p>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="inline-size-full">
      <p class="m-var-0 font-0.8">Content above</p>
      <hr class="oc-separator">
      <p class="m-var-0 font-0.8">Content below</p>
    </div>
    <div class="inline-size-full">
      <p class="m-var-0 font-0.8">Order details</p>
      <hr class="oc-separator oc-separator--strong">
      <p class="m-var-0 font-0.8">Payment</p>
    </div>
    """
}
```

### Vertical and with label

A vertical separator stretches to the height of a flex row.

#### Vertical and with label

HTML:

```html
<div class="d-flex align-items-center block-size-1.5 font-0.8">
  <span>Blog</span>
  <span class="oc-separator oc-separator--vertical" role="separator" aria-orientation="vertical"></span>
  <span>Docs</span>
  <span class="oc-separator oc-separator--vertical" role="separator" aria-orientation="vertical"></span>
  <span>Source</span>
</div>

<div class="oc-separator-text inline-size-full" role="separator"><span>or continue with</span></div>
```

React:

```tsx
import { Separator } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <div className="d-flex align-items-center block-size-1.5">
        <span>Blog</span>
        <Separator vertical />
        <span>Docs</span>
        <Separator vertical />
        <span>Source</span>
      </div>

      <Separator label="or continue with" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSeparator } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="d-flex align-items-center block-size-1.5">
    <span>Blog</span>
    <OcSeparator vertical />
    <span>Docs</span>
    <OcSeparator vertical />
    <span>Source</span>
  </div>

  <OcSeparator label="or continue with" />
</template>
```

Blade:

```blade
<div class="d-flex align-items-center block-size-1.5">
    <span>Blog</span>
    <x-oc::separator vertical />
    <span>Docs</span>
    <x-oc::separator vertical />
    <span>Source</span>
</div>

<x-oc::separator label="or continue with" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SeparatorVerticalAndWithLabel extends Component
{
    public function render()
    {
        return view('livewire.separator-vertical-and-with-label');
    }
}

{{-- resources/views/livewire/separator-vertical-and-with-label.blade.php --}}
<div>
    <div class="d-flex align-items-center block-size-1.5">
        <span>Blog</span>
        <x-oc::separator vertical />
        <span>Docs</span>
        <x-oc::separator vertical />
        <span>Source</span>
    </div>

    <x-oc::separator label="or continue with" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="d-flex align-items-center block-size-1.5 font-0.8">
      <span>Blog</span>
      <span class="oc-separator oc-separator--vertical" role="separator" aria-orientation="vertical"></span>
      <span>Docs</span>
      <span class="oc-separator oc-separator--vertical" role="separator" aria-orientation="vertical"></span>
      <span>Source</span>
    </div>

    <div class="oc-separator-text inline-size-full" role="separator"><span>or continue with</span></div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css` (extensions) and `components.css` (base). Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-separator` | 1px line, 16px vertical margin |
| `.oc-separator--vertical` | Vertical line that stretches in a flex row |
| `.oc-separator--strong` | Stronger border color |
| `.oc-separator-text` | Line, label, line |
| `--oc-separator-space` | Space above and below a horizontal separator (16px). |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `align-self` | The vertical separator stretches to the row height |

### Anatomy

- **Plain**`hr.oc-separator`: a 1px line in`--oc-border`.
- **Vertical**`--vertical`on an inline element inside a flex row.
- **Labeled**`.oc-separator-text`draws a line on both sides of its text with`::before`/`::after`.

### Accessibility and keyboard

### Accessibility

- `<hr>`has the separator role already. For purely decorative lines use`role="none"`or a CSS border instead.
- Set`aria-orientation="vertical"`on vertical separators that carry the role.

### Keyboard

- Separators are not interactive and not focusable.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Separator } from "@birdycom/omniaui-react";
<Separator />
<!-- Vue -->
import { OcSeparator } from "@birdycom/omniaui-vue";
<OcSeparator />
<!-- Laravel Blade -->
<x-oc::separator />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/separator.json` (also in the npm package).

### React

#### `<Separator>`

Divider. Default `<hr class="oc-separator">`; `vertical` an inline separator; `label` (or children) the line-text-line form (`.oc-separator-text`).

| Prop | Type | Description |
| --- | --- | --- |
| `vertical` | `boolean` | Inline separator for flex rows (`oc-separator--vertical`). |
| `strong` | `boolean` | Stronger line (`oc-separator--strong`). |
| `label` | `ReactNode` | Text between two lines (`.oc-separator-text`); children do the same. |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcSeparator>`

Divider. Default = <hr>. `vertical` = inline separator for flex rows. `label` (or the default slot) renders the line-text-line form. Classes: .oc-separator(--vertical/--strong), .oc-separator-text

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `vertical` | `boolean` | — |  |
| `strong` | `boolean` | — |  |
| `label` | `string` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::separator>`

| Prop | Default |
| --- | --- |
| `vertical` | `false` |
| `strong` | `false` |
| `label` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`align-self`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-self) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 |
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
| `packages/ui/snippets/separator.html` | Copy-paste markup |
| `packages/react/src/components/Separator.tsx` / `packages/vue/src/components/OcSeparator.vue` | Wrappers |
| `resources/views/components/separator.blade.php` | Laravel: `<x-oc::separator>` |
