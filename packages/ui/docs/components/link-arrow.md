# Link arrow

Source: https://omniaui.eu/ui/components/link-arrow (version 0.19.10)

A text link with an arrow that slides on hover and keyboard focus. For "Read more", "All projects" or back links. The arrow is a CSS pseudo-element, so the link text stays clean. [All components](../components.md).

## Examples

Hover or tab to the links. Snippet: `packages/ui/snippets/link-arrow.html`.

#### Forward, back and external

HTML:

```html
<a class="oc-link-arrow" href="/projects/project-1">Read the case study</a>

<a class="oc-link-arrow oc-link-arrow--back oc-link-arrow--muted" href="/projects">All projects</a>

<a class="oc-link-arrow oc-link-arrow--external" href="https://docs.example/app-1" rel="noopener">Documentation</a>
```

React:

```tsx
import { LinkArrow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <LinkArrow href="/projects/project-1">Read the case study</LinkArrow>
      <LinkArrow href="/projects" direction="back" tone="muted">All projects</LinkArrow>
      <LinkArrow href="https://docs.example/app-1" direction="external" rel="noopener">Documentation</LinkArrow>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLinkArrow } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcLinkArrow href="/projects/project-1">Read the case study</OcLinkArrow>

  <OcLinkArrow href="/projects" direction="back" tone="muted">All projects</OcLinkArrow>

  <OcLinkArrow href="https://docs.example/app-1" direction="external" rel="noopener">Documentation</OcLinkArrow>
</template>
```

Blade:

```blade
<x-oc::link-arrow href="/projects/project-1">Read the case study</x-oc::link-arrow>

<x-oc::link-arrow href="/projects" direction="back" tone="muted">All projects</x-oc::link-arrow>

<x-oc::link-arrow href="https://docs.example/app-1" direction="external" rel="noopener">Documentation</x-oc::link-arrow>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LinkArrowForwardBackAndExternal extends Component
{
    public function render()
    {
        return view('livewire.link-arrow-forward-back-and-external');
    }
}

{{-- resources/views/livewire/link-arrow-forward-back-and-external.blade.php --}}
<div class="flex flex-wrap align-items-center gap-2">
    <x-oc::link-arrow href="/projects/project-1">Read the case study</x-oc::link-arrow>
    <x-oc::link-arrow href="/projects" direction="back" tone="muted">All projects</x-oc::link-arrow>
    <x-oc::link-arrow href="https://docs.example/app-1" direction="external" rel="noopener">Documentation</x-oc::link-arrow>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-link-arrow" href="/projects/project-1">Read the case study</a>

    <a class="oc-link-arrow oc-link-arrow--back oc-link-arrow--muted" href="/projects">All projects</a>

    <a class="oc-link-arrow oc-link-arrow--external" href="https://docs.example/app-1" rel="noopener">Documentation</a>
    """
}
```

#### Accent color and sizes

HTML:

```html
<a class="oc-link-arrow oc-link-arrow--sm" href="/news">Small</a>

<a class="oc-link-arrow oc-link-arrow--accent oc-accent--orange" href="/offers">Accent orange</a>

<a class="oc-link-arrow oc-link-arrow--lg oc-link-arrow--accent oc-accent--violet" href="/pricing">Large violet</a>
```

React:

```tsx
import { LinkArrow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <LinkArrow href="/news" size="sm">Small</LinkArrow>
      <LinkArrow href="/offers" tone="accent" className="oc-accent--orange">Accent orange</LinkArrow>
      <LinkArrow href="/pricing" size="lg" tone="accent" className="oc-accent--violet">Large violet</LinkArrow>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLinkArrow } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcLinkArrow href="/news" size="sm">Small</OcLinkArrow>

  <OcLinkArrow href="/offers" tone="accent" class="oc-accent--orange">Accent orange</OcLinkArrow>

  <OcLinkArrow href="/pricing" size="lg" tone="accent" class="oc-accent--violet">Large violet</OcLinkArrow>
</template>
```

Blade:

```blade
<x-oc::link-arrow href="/news" size="sm">Small</x-oc::link-arrow>

<x-oc::link-arrow href="/offers" tone="accent" class="oc-accent--orange">Accent orange</x-oc::link-arrow>

<x-oc::link-arrow href="/pricing" size="lg" tone="accent" class="oc-accent--violet">Large violet</x-oc::link-arrow>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LinkArrowAccentColorAndSizes extends Component
{
    public function render()
    {
        return view('livewire.link-arrow-accent-color-and-sizes');
    }
}

{{-- resources/views/livewire/link-arrow-accent-color-and-sizes.blade.php --}}
<div class="flex flex-wrap align-items-center gap-2">
    <x-oc::link-arrow href="/news" size="sm">Small</x-oc::link-arrow>
    <x-oc::link-arrow href="/offers" tone="accent" class="oc-accent--orange">Accent orange</x-oc::link-arrow>
    <x-oc::link-arrow href="/pricing" size="lg" tone="accent" class="oc-accent--violet">Large violet</x-oc::link-arrow>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-link-arrow oc-link-arrow--sm" href="/news">Small</a>

    <a class="oc-link-arrow oc-link-arrow--accent oc-accent--orange" href="/offers">Accent orange</a>

    <a class="oc-link-arrow oc-link-arrow--lg oc-link-arrow--accent oc-accent--violet" href="/pricing">Large violet</a>
    """
}
```

## Reference

Base style in `showcase.css`, modifiers in `packages/ui/src/parts/site-link-arrow.css`. Slot: link text.

| Class / attribute | Description |
| --- | --- |
| `.oc-link-arrow` | Link with `→` after the text, brand color |
| `--back` | `←` before the text, moves left |
| `--external` | `↗`, moves up-right |
| `--accent / --muted` | Element accent color / muted text that brightens on hover |
| `--sm / --lg` | Font sizes |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { LinkArrow } from "@birdycom/omniaui-react";
<LinkArrow />
<!-- Vue -->
import { OcLinkArrow } from "@birdycom/omniaui-vue";
<OcLinkArrow />
<!-- Laravel Blade -->
<x-oc::link-arrow />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/link-arrow.json` (also in the npm package).

### React

#### `<LinkArrow>`

`<a class="oc-link-arrow">`: text link with an arrow that moves on hover and focus.

| Prop | Type | Description |
| --- | --- | --- |
| `direction` | `LinkArrowDirection` |  |
| `tone` | `"default" \| "accent" \| "muted"` |  |
| `size` | `"sm" \| "default" \| "lg"` |  |

Also accepts the attributes of `AnchorHTMLAttributes<HTMLAnchorElement>`.

### Vue

#### `<OcLinkArrow>`

Text link with a moving arrow. Classes: .oc-link-arrow + --back/--external, --accent/--muted, --sm/--lg

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` _required_ | `string` | — |  |
| `direction` | `'forward' \| 'back' \| 'external'` | `'forward'` |  |
| `tone` | `'default' \| 'accent' \| 'muted'` | `'default'` |  |
| `size` | `'sm' \| 'default' \| 'lg'` | `'default'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::link-arrow>`

| Prop | Default |
| --- | --- |
| `href` | `null` |
| `direction` | `'forward'` |
| `tone` | `'default'` |
| `size` | `'default'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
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
| `packages/ui/src/parts/site-link-arrow.css` | Styles |
| `packages/ui/snippets/link-arrow.html` | Copy-paste markup |
| `packages/react/src/components/LinkArrow.tsx` / `packages/vue/src/components/OcLinkArrow.vue` | Wrappers |
| `resources/views/components/link-arrow.blade.php` | Laravel: `<x-oc::link-arrow>` |
