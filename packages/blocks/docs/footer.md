# Footer Block

Source: https://omniaui.eu/ui/blocks/footer (version 0.19.11)

Multi-column footer with link groups and bottom bar. [All blocks](./blocks.md).

## Example

Four-column footer with link groups and bottom bar. Live block with the HTML that builds it (HTML tab). Colors come from the theme tokens, so it follows light and dark mode.

#### Footer

HTML:

```html
<div class="oc-block-footer">
  <div class="oc-block-footer-grid">
    <div class="oc-block-footer-col">
      <h4>Product</h4>
      <ul>
        <li><a href="#">Features</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Changelog</a></li>
      </ul>
    </div>
    <div class="oc-block-footer-col">
      <h4>Docs</h4>
      <ul>
        <li><a href="#">Getting started</a></li>
        <li><a href="#">Components</a></li>
        <li><a href="#">Blocks</a></li>
      </ul>
    </div>
    <div class="oc-block-footer-col">
      <h4>Community</h4>
      <ul>
        <li><a href="#">GitHub</a></li>
        <li><a href="#">Discord</a></li>
        <li><a href="#">Twitter</a></li>
      </ul>
    </div>
    <div class="oc-block-footer-col">
      <h4>Legal</h4>
      <ul>
        <li><a href="#">Privacy</a></li>
        <li><a href="#">Terms</a></li>
        <li><a href="#">License</a></li>
      </ul>
    </div>
  </div>
  <div class="oc-block-footer-bottom">
    <span>© 2026 Company 1. All rights reserved.</span>
    <span>Built with OmniaCSS</span>
  </div>
</div>
```

React:

```tsx
import { BlockFooter } from "@birdycom/omniaui-react";

const columns = [
  {
    title: "Product",
    links: [{ label: "Features", href: "#" }, { label: "Pricing", href: "#" }, { label: "Changelog", href: "#" }],
  },
  {
    title: "Docs",
    links: [{ label: "Getting started", href: "#" }, { label: "Components", href: "#" }, { label: "Blocks", href: "#" }],
  },
  {
    title: "Community",
    links: [{ label: "GitHub", href: "#" }, { label: "Discord", href: "#" }, { label: "Twitter", href: "#" }],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }, { label: "License", href: "#" }],
  },
];

export function Example() {
  return <BlockFooter columns={columns} copyright="© 2026 Company 1. All rights reserved." credit="Built with OmniaCSS" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockFooter } from '@birdycom/omniaui-vue'

const columns = [
  {
    title: 'Product',
    links: [{ label: 'Features', href: '#' }, { label: 'Pricing', href: '#' }, { label: 'Changelog', href: '#' }],
  },
  {
    title: 'Docs',
    links: [{ label: 'Getting started', href: '#' }, { label: 'Components', href: '#' }, { label: 'Blocks', href: '#' }],
  },
  {
    title: 'Community',
    links: [{ label: 'GitHub', href: '#' }, { label: 'Discord', href: '#' }, { label: 'Twitter', href: '#' }],
  },
  {
    title: 'Legal',
    links: [{ label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }, { label: 'License', href: '#' }],
  },
]
</script>

<template>
  <OcBlockFooter :columns="columns" copyright="© 2026 Company 1. All rights reserved." credit="Built with OmniaCSS" />
</template>
```

Blade:

```blade
@php
    $columns = [
        'Product' => ['Features' => '#', 'Pricing' => '#', 'Changelog' => '#'],
        'Docs' => ['Getting started' => '#', 'Components' => '#', 'Blocks' => '#'],
        'Community' => ['GitHub' => '#', 'Discord' => '#', 'Twitter' => '#'],
        'Legal' => ['Privacy' => '#', 'Terms' => '#', 'License' => '#'],
    ];
@endphp

<x-oc::block.footer>
    <div class="oc-block-footer-grid">
        @foreach ($columns as $title => $links)
            <div class="oc-block-footer-col">
                <h4>{{ $title }}</h4>
                <ul>
                    @foreach ($links as $label => $href)
                        <li><a href="{{ $href }}">{{ $label }}</a></li>
                    @endforeach
                </ul>
            </div>
        @endforeach
    </div>
    <div class="oc-block-footer-bottom">
        <span>&copy; {{ date('Y') }} Company 1. All rights reserved.</span>
        <span>Built with OmniaCSS</span>
    </div>
</x-oc::block.footer>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Footer extends Component
{
    public array $columns = [
        'Product' => ['Features' => '#', 'Pricing' => '#', 'Changelog' => '#'],
        'Docs' => ['Getting started' => '#', 'Components' => '#', 'Blocks' => '#'],
        'Community' => ['GitHub' => '#', 'Discord' => '#', 'Twitter' => '#'],
        'Legal' => ['Privacy' => '#', 'Terms' => '#', 'License' => '#'],
    ];

    public function render()
    {
        return view('livewire.footer');
    }
}

{{-- resources/views/livewire/footer.blade.php --}}
<div>
    <x-oc::block.footer>
        <div class="oc-block-footer-grid">
            @foreach ($columns as $title => $links)
                <div class="oc-block-footer-col">
                    <h4>{{ $title }}</h4>
                    <ul>
                        @foreach ($links as $label => $href)
                            <li><a href="{{ $href }}">{{ $label }}</a></li>
                        @endforeach
                    </ul>
                </div>
            @endforeach
        </div>
        <div class="oc-block-footer-bottom">
            <span>&copy; {{ date('Y') }} Company 1. All rights reserved.</span>
            <span>Built with OmniaCSS</span>
        </div>
    </x-oc::block.footer>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-footer">
      <div class="oc-block-footer-grid">
        <div class="oc-block-footer-col">
          <h4>Product</h4>
          <ul>
            <li><a href="#">Features</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Changelog</a></li>
          </ul>
        </div>
        <div class="oc-block-footer-col">
          <h4>Docs</h4>
          <ul>
            <li><a href="#">Getting started</a></li>
            <li><a href="#">Components</a></li>
            <li><a href="#">Blocks</a></li>
          </ul>
        </div>
        <div class="oc-block-footer-col">
          <h4>Community</h4>
          <ul>
            <li><a href="#">GitHub</a></li>
            <li><a href="#">Discord</a></li>
            <li><a href="#">Twitter</a></li>
          </ul>
        </div>
        <div class="oc-block-footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
            <li><a href="#">License</a></li>
          </ul>
        </div>
      </div>
      <div class="oc-block-footer-bottom">
        <span>© 2026 Company 1. All rights reserved.</span>
        <span>Built with OmniaCSS</span>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add footer
# React, Vue and Blade
npx omniaui add footer -f react
npx omniaui add footer -f vue
npx omniaui add footer -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-block-footer` | Footer wrapper |
| `.oc-block-footer-grid` | Auto-fit grid for link columns |
| `.oc-block-footer-col` | Single link column with heading and list |
| `.oc-block-footer-bottom` | Bottom bar |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockFooter } from "@birdycom/omniaui-react";
<BlockFooter />
<!-- Vue -->
import { OcBlockFooter } from "@birdycom/omniaui-vue";
<OcBlockFooter />
<!-- Laravel Blade -->
<x-oc::block.footer />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- display: grid, Samsung Internet: Samsung Browser added this earlier than the corresponding Chrome version would indicate.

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
| `packages/blocks/src/blocks.css` | Styles |
| `packages/blocks/blocks/footer.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockFooter.tsx` / `packages/vue/src/blocks/OcBlockFooter.vue` | Wrappers |
| `resources/views/components/block/footer.blade.php` | Laravel: `<x-oc::block.footer>` |
