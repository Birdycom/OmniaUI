# Link row

Source: https://omniaui.eu/ui/components/link-row (version 0.19.11)

A row of links under a feature or product card: the docs, a store page, the source. Links to another site get an arrow by themselves, links to GitHub the GitHub mark, links on your own site no icon. Plain CSS. For one "Read more" link see the [link arrow](./link-arrow.md). [All components](../components.md).

## Examples

Under a product card. The icons come from the href: no extra markup. The links in these examples do not open; on your page they do.

#### Under a card

HTML:

```html
<article class="oc-card w-full max-inline-size-30">
  <div class="oc-card-header">
    <h3 class="oc-card-title">App 1</h3>
    <p class="oc-card-description">Plan shifts and leave for a team of any size.</p>
  </div>
  <div class="oc-card-content">
    <ul class="oc-link-row">
      <li><a href="#">Documentation</a></li>
      <li><a href="https://store.example/app-1" rel="noopener">Store page</a></li>
      <li><a href="https://github.com/company1/app-1" rel="noopener">Source</a></li>
    </ul>
  </div>
</article>
```

React:

```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle, LinkRow } from "@birdycom/omniaui-react";

const links = [{ href: "#", label: "Documentation" }, { href: "https://store.example/app-1", label: "Store page" }, { href: "https://github.com/company1/app-1", label: "Source" }];

export function Example() {
  return (
    <Card className="w-full max-inline-size-30">
      <CardHeader>
        <CardTitle>App 1</CardTitle>
        <CardDescription>Plan shifts and leave for a team of any size.</CardDescription>
      </CardHeader>
      <CardContent>
        <LinkRow links={links} />
      </CardContent>
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard, OcLinkRow } from '@birdycom/omniaui-vue'

const links = [{ href: '#', label: 'Documentation' }, { href: 'https://store.example/app-1', label: 'Store page' }, { href: 'https://github.com/company1/app-1', label: 'Source' }]
</script>

<template>
  <OcCard class="w-full max-inline-size-30" title="App 1" description="Plan shifts and leave for a team of any size.">
    <OcLinkRow :links="links" />
  </OcCard>
</template>
```

Blade:

```blade
<x-oc::card class="w-full max-inline-size-30" title="App 1" description="Plan shifts and leave for a team of any size.">
    <x-oc::link-row :links="[['href' => '#', 'label' => 'Documentation'], ['href' => 'https://store.example/app-1', 'label' => 'Store page'], ['href' => 'https://github.com/company1/app-1', 'label' => 'Source']]" />
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AppCardLinks extends Component
{
    public function render()
    {
        return view('livewire.app-card-links');
    }
}

{{-- resources/views/livewire/app-card-links.blade.php --}}
<div>
    <x-oc::card class="w-full max-inline-size-30" title="App 1" description="Plan shifts and leave for a team of any size.">
        <x-oc::link-row :links="[['href' => '#', 'label' => 'Documentation'], ['href' => 'https://store.example/app-1', 'label' => 'Store page'], ['href' => 'https://github.com/company1/app-1', 'label' => 'Source']]" />
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-card w-full max-inline-size-30">
      <div class="oc-card-header">
        <h3 class="oc-card-title">App 1</h3>
        <p class="oc-card-description">Plan shifts and leave for a team of any size.</p>
      </div>
      <div class="oc-card-content">
        <ul class="oc-link-row">
          <li><a href="#">Documentation</a></li>
          <li><a href="https://store.example/app-1" rel="noopener">Store page</a></li>
          <li><a href="https://github.com/company1/app-1" rel="noopener">Source</a></li>
        </ul>
      </div>
    </article>
    """
}
```

### Tones and sizes

`--accent` takes the color of an `.oc-accent--*` parent (as on the product cards), `--muted` is quieter; `--sm` and `--lg` set the size.

#### Link row - tones and sizes

HTML:

```html
<ul class="oc-link-row oc-link-row--accent oc-accent--violet"><li><a href="#">Pricing</a></li><li><a href="https://github.com/company1/app-1" rel="noopener">GitHub</a></li><li><a href="https://registry.example/app-1" rel="noopener">Package</a></li></ul>

<ul class="oc-link-row oc-link-row--muted oc-link-row--sm"><li><a href="#">Terms</a></li><li><a href="#">Privacy</a></li><li><a href="https://github.com/company1/app-1/issues" rel="noopener">Report a problem</a></li></ul>

<ul class="oc-link-row oc-link-row--lg"><li><a href="#">Components</a></li><li><a href="https://docs.example/app-1" rel="noopener">Docs</a></li></ul>
```

React:

```tsx
import { LinkRow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <LinkRow tone="accent" className="oc-accent--violet" links={[{ href: "#", label: "Pricing" }, { href: "https://github.com/company1/app-1", label: "GitHub" }, { href: "https://registry.example/app-1", label: "Package" }]} />
      <LinkRow tone="muted" size="sm" links={[{ href: "#", label: "Terms" }, { href: "#", label: "Privacy" }, { href: "https://github.com/company1/app-1/issues", label: "Report a problem" }]} />
      <LinkRow size="lg" links={[{ href: "#", label: "Components" }, { href: "https://docs.example/app-1", label: "Docs" }]} />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLinkRow } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcLinkRow tone="accent" class="oc-accent--violet" :links="[{ href: '#', label: 'Pricing' }, { href: 'https://github.com/company1/app-1', label: 'GitHub' }, { href: 'https://registry.example/app-1', label: 'Package' }]" />
  <OcLinkRow tone="muted" size="sm" :links="[{ href: '#', label: 'Terms' }, { href: '#', label: 'Privacy' }, { href: 'https://github.com/company1/app-1/issues', label: 'Report a problem' }]" />
  <OcLinkRow size="lg" :links="[{ href: '#', label: 'Components' }, { href: 'https://docs.example/app-1', label: 'Docs' }]" />
</template>
```

Blade:

```blade
<x-oc::link-row tone="accent" class="oc-accent--violet" :links="[['href' => '#', 'label' => 'Pricing'], ['href' => 'https://github.com/company1/app-1', 'label' => 'GitHub'], ['href' => 'https://registry.example/app-1', 'label' => 'Package']]" />
<x-oc::link-row tone="muted" size="sm" :links="[['href' => '#', 'label' => 'Terms'], ['href' => '#', 'label' => 'Privacy'], ['href' => 'https://github.com/company1/app-1/issues', 'label' => 'Report a problem']]" />
<x-oc::link-row size="lg" :links="[['href' => '#', 'label' => 'Components'], ['href' => 'https://docs.example/app-1', 'label' => 'Docs']]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LinkRows extends Component
{
    public function render()
    {
        return view('livewire.link-rows');
    }
}

{{-- resources/views/livewire/link-rows.blade.php --}}
<div>
    <x-oc::link-row tone="accent" class="oc-accent--violet" :links="[['href' => '#', 'label' => 'Pricing'], ['href' => 'https://github.com/company1/app-1', 'label' => 'GitHub'], ['href' => 'https://registry.example/app-1', 'label' => 'Package']]" />
    <x-oc::link-row tone="muted" size="sm" :links="[['href' => '#', 'label' => 'Terms'], ['href' => '#', 'label' => 'Privacy'], ['href' => 'https://github.com/company1/app-1/issues', 'label' => 'Report a problem']]" />
    <x-oc::link-row size="lg" :links="[['href' => '#', 'label' => 'Components'], ['href' => 'https://docs.example/app-1', 'label' => 'Docs']]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ul class="oc-link-row oc-link-row--accent oc-accent--violet"><li><a href="#">Pricing</a></li><li><a href="https://github.com/company1/app-1" rel="noopener">GitHub</a></li><li><a href="https://registry.example/app-1" rel="noopener">Package</a></li></ul>

    <ul class="oc-link-row oc-link-row--muted oc-link-row--sm"><li><a href="#">Terms</a></li><li><a href="#">Privacy</a></li><li><a href="https://github.com/company1/app-1/issues" rel="noopener">Report a problem</a></li></ul>

    <ul class="oc-link-row oc-link-row--lg"><li><a href="#">Components</a></li><li><a href="https://docs.example/app-1" rel="noopener">Docs</a></li></ul>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-link-row.css`. The icons are CSS masks in the text color.

| Class / attribute | Description |
| --- | --- |
| `.oc-link-row` | A `<ul>` of links that wraps, in the primary color |
| `a[href^="https://"]` | Gets the arrow: a link to another site |
| `a[href*="github.com"]` | Gets the GitHub mark instead of the arrow |
| `--accent / --muted` | Accent of an `.oc-accent--*` parent / muted text that brightens on hover |
| `--sm / --lg` | Sizes |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<LinkRow tone="accent" links={[{ href: "/docs", label: "Docs" }, { href: "https://github.com/company1/app", label: "Source" }]} />
<!-- Vue -->
<OcLinkRow :links="[{ href: '/docs', label: 'Docs' }, { href: 'https://github.com/company1/app', label: 'Source' }]" />
<!-- Blade -->
<x-oc::link-row :links="[['href' => '/docs', 'label' => 'Docs'], ['href' => 'https://github.com/company1/app', 'label' => 'Source']]" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/link-row.json` (also in the npm package).

### React

#### `<LinkRow>`

`<ul class="oc-link-row">`: a row of links under a card, icons by the href.

| Prop | Type | Description |
| --- | --- | --- |
| `links` | `LinkRowLink[]` | The links; external ones get an arrow and github.com links the GitHub mark (CSS, by the href). Or pass <li> children. |
| `tone` | `"default" \| "accent" \| "muted"` |  |
| `size` | `"sm" \| "default" \| "lg"` |  |
| `children` | `ReactNode` |  |

Also accepts the attributes of `HTMLAttributes<HTMLUListElement>`.

### Vue

#### `<OcLinkRow>`

A row of links under a card; external links get an arrow, github.com links the GitHub mark (CSS, by the href). Classes: .oc-link-row + --accent/--muted, --sm/--lg

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `links` | `{ href: string; label: string }[]` | — |  |
| `tone` | `'default' \| 'accent' \| 'muted'` | `'default'` |  |
| `size` | `'sm' \| 'default' \| 'lg'` | `'default'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::link-row>`

| Prop | Default |
| --- | --- |
| `links` | `null` |
| `tone` | `'default'` |
| `size` | `'default'` |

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
| `packages/ui/src/parts/site-link-row.css` | Styles |
| `packages/ui/snippets/link-row.html` | Copy-paste markup |
| `packages/react/src/components/LinkRow.tsx` / `packages/vue/src/components/OcLinkRow.vue` | Wrappers |
| `resources/views/components/link-row.blade.php` | Laravel: `<x-oc::link-row>` |
