# Brand mark

Source: https://omniaui.eu/ui/components/brand-mark (version 0.19.10)

Build the logo of a site from an icon and text instead of an image: the mark (an inline SVG or an `<img>`) with a soft glow in the brand color, the word mark with one part in the brand gradient, and a small tagline under it. Three sizes, for the header, the footer and a hero or map. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/brand-mark.html`.

### In the header

Icon, word mark and tagline as one link to the home page. Tab to it to see the focus ring; in this preview it goes nowhere.

#### Brand mark - in the header

HTML:

```html
<a class="oc-brand-mark" href="/" aria-label="Company 1, home">
  <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
  <span class="oc-brand-mark__text">
    <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
    <span class="oc-brand-mark__tagline">Software &amp; IT</span>
  </span>
</a>
```

React:

```tsx
import { BrandMark } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BrandMark href="/" name="Company" accent="1" tagline="Software & IT" aria-label="Company 1, home"
      icon={<svg className="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--oc-brand-1)" /><stop offset="1" stopColor="var(--oc-brand-2)" /></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBrandMark } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBrandMark name="Company" accent="1" tagline="Software & IT" aria-label="Company 1, home">
    <template #icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></template>
  </OcBrandMark>
</template>
```

Blade:

```blade
<x-oc::brand-mark name="Company" accent="1" tagline="Software & IT" aria-label="Company 1, home">
    <x-slot:icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:icon>
</x-oc::brand-mark>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrandMarkInTheHeader extends Component
{
    public function render()
    {
        return view('livewire.brand-mark-in-the-header');
    }
}

{{-- resources/views/livewire/brand-mark-in-the-header.blade.php --}}
<div>
    <x-oc::brand-mark name="Company" accent="1" tagline="Software & IT" aria-label="Company 1, home">
        <x-slot:icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:icon>
    </x-oc::brand-mark>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-brand-mark" href="/" aria-label="Company 1, home">
      <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
      <span class="oc-brand-mark__text">
        <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
        <span class="oc-brand-mark__tagline">Software &amp; IT</span>
      </span>
    </a>
    """
}
```

### Sizes

The three sizes. Each one scales the icon, the word and the tagline together.

#### Brand mark - sizes

HTML:

```html
<a class="oc-brand-mark oc-brand-mark--sm" href="/" aria-label="Company 1, home">
  <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-sm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-sm)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
  <span class="oc-brand-mark__text">
    <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
    <span class="oc-brand-mark__tagline">Software &amp; IT</span>
  </span>
</a>
<a class="oc-brand-mark" href="/" aria-label="Company 1, home">
  <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-md" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-md)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
  <span class="oc-brand-mark__text">
    <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
    <span class="oc-brand-mark__tagline">Software &amp; IT</span>
  </span>
</a>
<a class="oc-brand-mark oc-brand-mark--lg" href="/" aria-label="Company 1, home">
  <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-lg)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
  <span class="oc-brand-mark__text">
    <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
    <span class="oc-brand-mark__tagline">Software &amp; IT</span>
  </span>
</a>
```

React:

```tsx
import { BrandMark } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="flex flex-wrap align-items-center gap-2">
      <BrandMark href="/" name="Company" accent="1" tagline="Software & IT" size="sm" aria-label="Company 1, home"
        icon={<svg className="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-sm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--oc-brand-1)" /><stop offset="1" stopColor="var(--oc-brand-2)" /></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-sm)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>}
      />
      <BrandMark href="/" name="Company" accent="1" tagline="Software & IT" aria-label="Company 1, home"
        icon={<svg className="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-md" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--oc-brand-1)" /><stop offset="1" stopColor="var(--oc-brand-2)" /></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-md)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>}
      />
      <BrandMark href="/" name="Company" accent="1" tagline="Software & IT" size="lg" aria-label="Company 1, home"
        icon={<svg className="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--oc-brand-1)" /><stop offset="1" stopColor="var(--oc-brand-2)" /></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-lg)" /><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)" /></svg>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBrandMark } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="flex flex-wrap align-items-center gap-2">
    <OcBrandMark name="Company" accent="1" tagline="Software & IT" size="sm" aria-label="Company 1, home">
      <template #icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-sm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-sm)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></template>
    </OcBrandMark>
    <OcBrandMark name="Company" accent="1" tagline="Software & IT" aria-label="Company 1, home">
      <template #icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-md" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-md)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></template>
    </OcBrandMark>
    <OcBrandMark name="Company" accent="1" tagline="Software & IT" size="lg" aria-label="Company 1, home">
      <template #icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-lg)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></template>
    </OcBrandMark>
  </div>
</template>
```

Blade:

```blade
<div class="flex flex-wrap align-items-center gap-2">
    <x-oc::brand-mark name="Company" accent="1" tagline="Software & IT" size="sm" aria-label="Company 1, home">
        <x-slot:icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-sm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-sm)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:icon>
    </x-oc::brand-mark>
    <x-oc::brand-mark name="Company" accent="1" tagline="Software & IT" aria-label="Company 1, home">
        <x-slot:icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-md" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-md)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:icon>
    </x-oc::brand-mark>
    <x-oc::brand-mark name="Company" accent="1" tagline="Software & IT" size="lg" aria-label="Company 1, home">
        <x-slot:icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-lg)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:icon>
    </x-oc::brand-mark>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrandMarkSizes extends Component
{
    public function render()
    {
        return view('livewire.brand-mark-sizes');
    }
}

{{-- resources/views/livewire/brand-mark-sizes.blade.php --}}
<div class="flex flex-wrap align-items-center gap-2">
    <x-oc::brand-mark name="Company" accent="1" tagline="Software & IT" size="sm" aria-label="Company 1, home">
        <x-slot:icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-sm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-sm)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:icon>
    </x-oc::brand-mark>
    <x-oc::brand-mark name="Company" accent="1" tagline="Software & IT" aria-label="Company 1, home">
        <x-slot:icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-md" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-md)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:icon>
    </x-oc::brand-mark>
    <x-oc::brand-mark name="Company" accent="1" tagline="Software & IT" size="lg" aria-label="Company 1, home">
        <x-slot:icon><svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-lg)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg></x-slot:icon>
    </x-oc::brand-mark>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-brand-mark oc-brand-mark--sm" href="/" aria-label="Company 1, home">
      <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-sm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-sm)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
      <span class="oc-brand-mark__text">
        <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
        <span class="oc-brand-mark__tagline">Software &amp; IT</span>
      </span>
    </a>
    <a class="oc-brand-mark" href="/" aria-label="Company 1, home">
      <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-md" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-md)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
      <span class="oc-brand-mark__text">
        <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
        <span class="oc-brand-mark__tagline">Software &amp; IT</span>
      </span>
    </a>
    <a class="oc-brand-mark oc-brand-mark--lg" href="/" aria-label="Company 1, home">
      <svg class="oc-brand-mark__icon" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="oc-brand-grad-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--oc-brand-1)"/><stop offset="1" stop-color="var(--oc-brand-2)"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#oc-brand-grad-lg)"/><path d="M12 27V13h9a5 5 0 0 1 0 10h-5v4z" fill="var(--oc-background)"/></svg>
      <span class="oc-brand-mark__text">
        <span class="oc-brand-mark__word">Company<span class="oc-brand-mark__accent">1</span></span>
        <span class="oc-brand-mark__tagline">Software &amp; IT</span>
      </span>
    </a>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-brand-mark` | The logo: a link or a span with the icon and the text side by side. |
| `.oc-brand-mark__icon` | The mark (svg or img), 2.25rem, with a drop shadow in brand 1. |
| `.oc-brand-mark__text` | Word mark and tagline stacked. |
| `.oc-brand-mark__word` | The name: `--oc-font-display`, 800, tight letter spacing. |
| `.oc-brand-mark__accent` | The part of the name in the gradient brand 1 → brand 2. |
| `.oc-brand-mark__tagline` | Mono, uppercase, wide letter spacing, muted. |
| `.oc-brand-mark--sm / --lg` | Smaller (footer) or larger (hero, ecosystem map). The sizes are tokens: `--oc-brand-mark-icon`, `--oc-brand-mark-word`, `--oc-brand-mark-tagline`. |

Give the link an `aria-label` with the name, so a screen reader does not read the name and the tagline as one word. In a [site header](https://omniaui.eu/ui/blocks/site-header) it takes the place of `.oc-site-header__brand`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BrandMark } from "@birdycom/omniaui-react";
<BrandMark />
<!-- Vue -->
import { OcBrandMark } from "@birdycom/omniaui-vue";
<OcBrandMark />
<!-- Laravel Blade -->
<x-oc::brand-mark />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/brand-mark.json` (also in the npm package).

### React

#### `<BrandMark>`

Logo from an icon and text (`.oc-brand-mark`): word mark with a gradient part and a tagline.

| Prop | Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | The mark: an <svg className="oc-brand-mark__icon"> or <img className="oc-brand-mark__icon">. |
| `name` _required_ | `ReactNode` | The name before the accent part. |
| `accent` | `ReactNode` | Part of the name in the brand gradient. |
| `tagline` | `ReactNode` |  |
| `size` | `"sm" \| "md" \| "lg"` |  |

Also accepts the attributes of `AnchorHTMLAttributes<HTMLAnchorElement>`.

### Vue

#### `<OcBrandMark>`

Logo from an icon and text (snippets/brand-mark.html). Slot icon: an <svg class="oc-brand-mark__icon"> or <img>.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` _required_ | `string` | — |  |
| `accent` | `string` | — |  |
| `tagline` | `string` | — |  |
| `href` | `string` | `'/'` |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |

| Slot |
| --- |
| `icon` |

### Blade

#### `<x-oc::brand-mark>`

| Prop | Default |
| --- | --- |
| `name` | `''` |
| `accent` | `null` |
| `tagline` | `null` |
| `href` | `'/'` |
| `size` | `'md'` |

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
| `packages/ui/src/parts/site-brand-mark.css` | Styles |
| `packages/ui/snippets/brand-mark.html` | Copy-paste markup |
| `packages/react/src/components/BrandMark.tsx` / `packages/vue/src/components/OcBrandMark.vue` | Wrappers |
| `resources/views/components/brand-mark.blade.php` | Laravel: `<x-oc::brand-mark>` |
