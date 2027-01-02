# Heading

Source: https://omniaui.eu/ui/components/heading (version 0.19.11)

Title and description pair for pages and settings sections. `--sm` is the compact section variant. [All components](../components.md).

## Example

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/heading.html`.

#### Heading

HTML:

```html
<div class="oc-heading">
  <h2 class="oc-heading-title">Profile</h2>
  <p class="oc-heading-description">Update your name and e-mail address.</p>
</div>

<div class="oc-heading oc-heading--sm">
  <h3 class="oc-heading-title">Password</h3>
  <p class="oc-heading-description">Use a long, random password.</p>
</div>
```

React:

```tsx
import { Heading } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Heading title="Profile" description="Update your name and e-mail address." />
      <Heading level={3} size="sm" title="Password" description="Use a long, random password." />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcHeading } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcHeading title="Profile" description="Update your name and e-mail address." />
  <OcHeading as="h3" size="sm" title="Password" description="Use a long, random password." />
</template>
```

Blade:

```blade
<x-oc::heading title="Profile" description="Update your name and e-mail address." />

<x-oc::heading :level="3" size="sm" title="Password" description="Use a long, random password." />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Heading extends Component
{
    public function render()
    {
        return view('livewire.heading');
    }
}

{{-- resources/views/livewire/heading.blade.php --}}
<div>
    <x-oc::heading title="Profile" description="Update your name and e-mail address." />

    <x-oc::heading :level="3" size="sm" title="Password" description="Use a long, random password." />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-heading">
      <h2 class="oc-heading-title">Profile</h2>
      <p class="oc-heading-description">Update your name and e-mail address.</p>
    </div>

    <div class="oc-heading oc-heading--sm">
      <h3 class="oc-heading-title">Password</h3>
      <p class="oc-heading-description">Use a long, random password.</p>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-heading` | Wrapper (title + description). Modifier: `--sm` for a section heading. |
| `.oc-heading-title` | Title (use h1-h3 as fits the outline) |
| `.oc-heading-description` | Muted description (optional) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Heading } from "@birdycom/omniaui-react";
<Heading />
<!-- Vue -->
import { OcHeading } from "@birdycom/omniaui-vue";
<OcHeading />
<!-- Laravel Blade -->
<x-oc::heading />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/heading.json` (also in the npm package).

### React

#### `<Heading>`

`<div class="oc-heading">` title + muted description.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `description` | `ReactNode` |  |
| `level` | `1 \| 2 \| 3 \| 4` | Heading element level (default 2). |
| `size` | `"md" \| "sm"` | `sm` = section heading. |
| `titleId` | `string` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcHeading>`

Page or section title with a muted description. Classes: .oc-heading(--sm). `as` picks the title tag.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |
| `as` | `'h1' \| 'h2' \| 'h3' \| 'h4'` | `'h2'` |  |

| Slot |
| --- |
| `title` |
| `default` |

### Blade

#### `<x-oc::heading>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `description` | `null` |
| `size` | `null` |
| `level` | `2` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- display: flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.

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
| `packages/ui/snippets/heading.html` | Copy-paste markup |
| `packages/react/src/components/Heading.tsx` / `packages/vue/src/components/OcHeading.vue` | Wrappers |
| `resources/views/components/heading.blade.php` | Laravel: `<x-oc::heading>` |
