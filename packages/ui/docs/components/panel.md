# Panel

Source: https://omniaui.eu/ui/components/panel (version 0.19.10)

A panel frames one important part of a page: a contact form, a call to action, a feature with a list. It has the card background, the strong border and a large radius, and keeps room above it when a link jumps to it (`#form`). `--glow` adds a soft radial light in a corner. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/panel.html`.

### Panel with a glow

A framed block with a soft light in one corner, for the one form or message that matters on a page.

#### Panel - panel with a glow

HTML:

```html
<div class="oc-panel oc-panel--glow inline-size-cap-34">
  <h2 class="mh-0 font-1.35 mb-0.5 mt-0">Send us a message</h2>
  <p class="oc-text-muted m-0">We usually answer within one working day.</p>
</div>
```

React:

```tsx
import { Panel } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Panel glow="start" className="inline-size-cap-34">
      <h2 className="mh-0 font-1.35 mb-0.5 mt-0">Send us a message</h2>
      <p className="oc-text-muted m-0">We usually answer within one working day.</p>
    </Panel>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPanel } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcPanel glow="start" class="inline-size-cap-34">
    <h2 class="mh-0 font-1.35 mb-0.5 mt-0">Send us a message</h2>
    <p class="oc-text-muted m-0">We usually answer within one working day.</p>
  </OcPanel>
</template>
```

Blade:

```blade
<x-oc::panel glow="start" class="inline-size-cap-34">
  <h2 class="mh-0 font-1.35 mb-0.5 mt-0">Send us a message</h2>
  <p class="oc-text-muted m-0">We usually answer within one working day.</p>
</x-oc::panel>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PanelPanelWithAGlow extends Component
{
    public function render()
    {
        return view('livewire.panel-panel-with-a-glow');
    }
}

{{-- resources/views/livewire/panel-panel-with-a-glow.blade.php --}}
<div>
    <x-oc::panel glow="start" class="inline-size-cap-34">
      <h2 class="mh-0 font-1.35 mb-0.5 mt-0">Send us a message</h2>
      <p class="oc-text-muted m-0">We usually answer within one working day.</p>
    </x-oc::panel>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-panel oc-panel--glow inline-size-cap-34">
      <h2 class="mh-0 font-1.35 mb-0.5 mt-0">Send us a message</h2>
      <p class="oc-text-muted m-0">We usually answer within one working day.</p>
    </div>
    """
}
```

### Glow positions

The same panel without a light, with the light at the start or the end, and with two lights.

#### Panel - glow positions

HTML:

```html
<div class="oc-panel"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></div>
<div class="oc-panel oc-panel--glow"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></div>
<div class="oc-panel oc-panel--glow oc-panel--glow-end"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></div>
<div class="oc-panel oc-panel--glow-both"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></div>
```

React:

```tsx
import { Panel } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Panel><strong>Contact</strong><p className="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></Panel>
      <Panel glow="start"><strong>Contact</strong><p className="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></Panel>
      <Panel glow="end"><strong>Contact</strong><p className="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></Panel>
      <Panel glow="both"><strong>Contact</strong><p className="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></Panel>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPanel } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcPanel><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></OcPanel>
  <OcPanel glow="start"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></OcPanel>
  <OcPanel glow="end"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></OcPanel>
  <OcPanel glow="both"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></OcPanel>
</template>
```

Blade:

```blade
<x-oc::panel><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></x-oc::panel>
<x-oc::panel glow="start"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></x-oc::panel>
<x-oc::panel glow="end"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></x-oc::panel>
<x-oc::panel glow="both"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></x-oc::panel>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PanelGlowPositions extends Component
{
    public function render()
    {
        return view('livewire.panel-glow-positions');
    }
}

{{-- resources/views/livewire/panel-glow-positions.blade.php --}}
<div>
    <x-oc::panel><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></x-oc::panel>
    <x-oc::panel glow="start"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></x-oc::panel>
    <x-oc::panel glow="end"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></x-oc::panel>
    <x-oc::panel glow="both"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></x-oc::panel>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-panel"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></div>
    <div class="oc-panel oc-panel--glow"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></div>
    <div class="oc-panel oc-panel--glow oc-panel--glow-end"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></div>
    <div class="oc-panel oc-panel--glow-both"><strong>Contact</strong><p class="oc-text-muted mh-0 mb-0 mt-0.35">We answer within a day.</p></div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-panel` | The panel: padding `clamp(1.5rem, 4vw, 2.5rem)` (`--oc-panel-padding`), `--oc-border-strong`, radius 1.2 × `--oc-radius-lg`, `scroll-margin-top` from `--oc-scroll-offset` (6rem). |
| `.oc-panel--glow` | A soft light in the top start corner in `--oc-panel-glow-color` (brand 1); `--oc-panel-glow-at` moves it. |
| `.oc-panel--glow-end` | The light in the top end corner. |
| `.oc-panel--glow-both` | Two lights: brand 1 top start and brand 3 bottom end (call to action). |

The [contact form block](https://omniaui.eu/ui/blocks/contact-form) puts its form in a panel with a glow.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Panel } from "@birdycom/omniaui-react";
<Panel />
<!-- Vue -->
import { OcPanel } from "@birdycom/omniaui-vue";
<OcPanel />
<!-- Laravel Blade -->
<x-oc::panel />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/panel.json` (also in the npm package).

### React

#### `<Panel>`

Framed panel for a form, a call to action or a feature (`.oc-panel`).

| Prop | Type | Description |
| --- | --- | --- |
| `glow` | `"start" \| "end" \| "both"` | Soft light in a corner: start (top start), end (top end) or both (two lights). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcPanel>`

Framed panel for a form, a call to action or a feature (same markup as snippets/panel.html). glow: start | end | both.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `glow` | `'start' \| 'end' \| 'both'` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::panel>`

| Prop | Default |
| --- | --- |
| `glow` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`scroll-margin-top`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-margin-top) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 14.1 (earlier ◐ 11) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 14.5 (earlier ◐ 11) | ✓ 10.0 | ✓ 48 |
| `corner` | ✓ 160 | ✓ 160 | ✕ | ✕ | ✓ 143 | ✓ 160 | ✕ | ✕ | ✕ | ✕ |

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
| `packages/ui/src/parts/site-panel.css` | Styles |
| `packages/ui/snippets/panel.html` | Copy-paste markup |
| `packages/react/src/components/Panel.tsx` / `packages/vue/src/components/OcPanel.vue` | Wrappers |
| `resources/views/components/panel.blade.php` | Laravel: `<x-oc::panel>` |
