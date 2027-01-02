# Particle field

Source: https://omniaui.eu/ui/components/particle-field (version 0.19.11)

A background canvas with slowly drifting points and thin lines between neighbours, like a network. The colors come from CSS (the accent colors), so a theme switch recolors it. It pauses when the tab is hidden; with _reduce motion_ it draws one still frame. [All components](../components.md).

## Example

HTML and CSS, with a small script. The markup is also available as the snippet `packages/ui/snippets/particle-field.html`.

### Behind a hero

Points drift slowly and draw lines to their neighbours, behind the text of a hero. With reduced motion they stand still.

#### Particle field - behind a hero

HTML:

```html
<div class="round-theme gap-0.5 overflow-hidden place-items-center grid relative inline-size-full align-center isolate min-block-size-18 bg-card">
  <canvas class="oc-particles oc-particles--local" data-count="70" aria-hidden="true"></canvas>
  <p class="m-0 text-foreground font-1.6 font-extrabold">See what is out there</p>
  <p class="m-0 text-muted-foreground">Points and lines in the accent colors.</p>
</div>
```

React:

```tsx
import { ParticleField } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="round-theme gap-0.5 overflow-hidden place-items-center grid relative inline-size-full align-center isolate min-block-size-18 bg-card">
      {/* local: fills the positioned parent instead of the viewport */}
      <ParticleField local count={70} />
      <p className="m-0 text-foreground font-1.6 font-extrabold">See what is out there</p>
      <p className="m-0 text-muted-foreground">Points and lines in the accent colors.</p>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcParticleField } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="round-theme gap-0.5 overflow-hidden place-items-center grid relative inline-size-full align-center isolate min-block-size-18 bg-card">
    <!-- local: fills the positioned parent instead of the viewport -->
    <OcParticleField local :count="70" />
    <p class="m-0 text-foreground font-1.6 font-extrabold">See what is out there</p>
    <p class="m-0 text-muted-foreground">Points and lines in the accent colors.</p>
  </div>
</template>
```

Blade:

```blade
<div class="round-theme gap-0.5 overflow-hidden place-items-center grid relative inline-size-full align-center isolate min-block-size-18 bg-card">
    {{-- local: fills the positioned parent; needs oc-particles.js (npx omniaui copy-js particles) --}}
    <x-oc::particle-field local :count="70" />
    <p class="m-0 text-foreground font-1.6 font-extrabold">See what is out there</p>
    <p class="m-0 text-muted-foreground">Points and lines in the accent colors.</p>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ParticleFieldBehindAHero extends Component
{
    public function render()
    {
        return view('livewire.particle-field-behind-a-hero');
    }
}

{{-- resources/views/livewire/particle-field-behind-a-hero.blade.php --}}
<div>
    <div class="round-theme gap-0.5 overflow-hidden place-items-center grid relative inline-size-full align-center isolate min-block-size-18 bg-card">
        {{-- local: fills the positioned parent; needs oc-particles.js (npx omniaui copy-js particles) --}}
        <x-oc::particle-field local :count="70" />
        <p class="m-0 text-foreground font-1.6 font-extrabold">See what is out there</p>
        <p class="m-0 text-muted-foreground">Points and lines in the accent colors.</p>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="round-theme gap-0.5 overflow-hidden place-items-center grid relative inline-size-full align-center isolate min-block-size-18 bg-card">
      <canvas class="oc-particles oc-particles--local" data-count="70" aria-hidden="true"></canvas>
      <p class="m-0 text-foreground font-1.6 font-extrabold">See what is out there</p>
      <p class="m-0 text-muted-foreground">Points and lines in the accent colors.</p>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `canvas.oc-particles` | Fixed behind the page (z-index -1). `color` = points and lines, `border-color` = a second point color. |
| `.oc-particles--local` | Fills a positioned parent instead of the viewport. |
| `data-count / data-speed / data-link` | Number of points (110), drift speed (0.35) and the line distance in px (115). |
| `initParticles(canvas, options)` | From `@birdycom/omniaui/particles.js`; returns a stop function. |

React `<ParticleField local count={70} />`, Vue `<OcParticleField local :count="70" />`, Blade `<x-oc::particle-field local />` (with the script).

Script: `npx omniaui copy-js particles` puts `oc-particles.js` in `public/js`; load it with `<script type="module" src="/js/oc-particles.js"></script>`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ParticleField } from "@birdycom/omniaui-react";
<ParticleField />
<!-- Vue -->
import { OcParticleField } from "@birdycom/omniaui-vue";
<OcParticleField />
<!-- Laravel Blade -->
<x-oc::particle-field />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/particle-field.json` (also in the npm package).

### React

#### `<ParticleField>`

Background canvas with drifting points and lines (`canvas.oc-particles`); one still frame with reduced motion.

| Prop | Type | Description |
| --- | --- | --- |
| `count` | `number` | Number of points (110). |
| `speed` | `number` | Speed of the drift (0.35). |
| `link` | `number` | Distance in px under which two points get a line (115). |
| `local` | `boolean` | Fill the positioned parent instead of the viewport. |

Also accepts the attributes of `CanvasHTMLAttributes<HTMLCanvasElement>`.

### Vue

#### `<OcParticleField>`

Background canvas with drifting points and lines; one still frame with reduced motion. local = fill the positioned parent.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | — |  |
| `speed` | `number` | — |  |
| `link` | `number` | — |  |
| `local` | `boolean` | — |  |

### Blade

#### `<x-oc::particle-field>`

| Prop | Default |
| --- | --- |
| `count` | `null` |
| `speed` | `null` |
| `link` | `null` |
| `local` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`border-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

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
| `packages/ui/snippets/particle-field.html` | Copy-paste markup |
| `packages/react/src/components/ParticleField.tsx` / `packages/vue/src/components/OcParticleField.vue` | Wrappers |
| `resources/views/components/particle-field.blade.php` | Laravel: `<x-oc::particle-field>` |
