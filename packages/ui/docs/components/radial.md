# Radial

Source: https://omniaui.eu/ui/components/radial (version 0.19.11)

Several readings in one glance: a ring per value, one inside the other, with a number in the middle and a legend. The arcs animate when a value changes. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/radial.html`.

### Rings

Three values, three rings. The first ring is the outermost; the legend repeats the values as text.

#### Radial

HTML:

```html
<figure class="oc-radial" aria-label="Resource 1 72%, Resource 2 48%, Resource 3 31%">
  <div class="oc-radial__plot">
    <svg class="oc-radial__svg" viewBox="0 0 100 100" aria-hidden="true">
      <g class="oc-radial__ring" style="--oc-radial-value: 72"><circle class="oc-radial__track" cx="50" cy="50" r="46" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="46" pathLength="100" /></g>
      <g class="oc-radial__ring" style="--oc-radial-value: 48"><circle class="oc-radial__track" cx="50" cy="50" r="37" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="37" pathLength="100" /></g>
      <g class="oc-radial__ring" style="--oc-radial-value: 31"><circle class="oc-radial__track" cx="50" cy="50" r="28" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="28" pathLength="100" /></g>
    </svg>
    <div class="oc-radial__center"><span class="oc-radial__value">72%</span><span class="oc-radial__caption">Resource 1</span></div>
  </div>
  <ul class="oc-radial__legend">
    <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 1</span><span class="oc-radial__amount">72%</span></li>
    <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 2</span><span class="oc-radial__amount">48%</span></li>
    <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 3</span><span class="oc-radial__amount">31%</span></li>
  </ul>
</figure>
```

React:

```tsx
import { Radial } from "@birdycom/omniaui-react";

const rings = [{ label: "Resource 1", value: 72 }, { label: "Resource 2", value: 48 }, { label: "Resource 3", value: 31 }];

export function Example() {
  return <Radial rings={rings} center="72%" caption="Resource 1" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcRadial } from '@birdycom/omniaui-vue'

const rings = [{ label: 'Resource 1', value: 72 }, { label: 'Resource 2', value: 48 }, { label: 'Resource 3', value: 31 }]
</script>

<template>
  <OcRadial :rings="rings" center="72%" caption="Resource 1" />
</template>
```

Blade:

```blade
<x-oc::radial :rings="[['label' => 'Resource 1', 'value' => 72], ['label' => 'Resource 2', 'value' => 48], ['label' => 'Resource 3', 'value' => 31]]" center="72%" caption="Resource 1" />
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="oc-radial" aria-label="Resource 1 72%, Resource 2 48%, Resource 3 31%">
      <div class="oc-radial__plot">
        <svg class="oc-radial__svg" viewBox="0 0 100 100" aria-hidden="true">
          <g class="oc-radial__ring" style="--oc-radial-value: 72"><circle class="oc-radial__track" cx="50" cy="50" r="46" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="46" pathLength="100" /></g>
          <g class="oc-radial__ring" style="--oc-radial-value: 48"><circle class="oc-radial__track" cx="50" cy="50" r="37" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="37" pathLength="100" /></g>
          <g class="oc-radial__ring" style="--oc-radial-value: 31"><circle class="oc-radial__track" cx="50" cy="50" r="28" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="28" pathLength="100" /></g>
        </svg>
        <div class="oc-radial__center"><span class="oc-radial__value">72%</span><span class="oc-radial__caption">Resource 1</span></div>
      </div>
      <ul class="oc-radial__legend">
        <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 1</span><span class="oc-radial__amount">72%</span></li>
        <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 2</span><span class="oc-radial__amount">48%</span></li>
        <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 3</span><span class="oc-radial__amount">31%</span></li>
      </ul>
    </figure>
    """
}
```

### Live

`oc-radial--live` shortens the transition for a value that changes every few seconds.

#### Radial - live

HTML:

```html
<figure class="oc-radial oc-radial--live" aria-label="Resource 1 91%, Resource 2 64%, Resource 3 38%, Resource 4 12%">
  <div class="oc-radial__plot">
    <svg class="oc-radial__svg" viewBox="0 0 100 100" aria-hidden="true">
      <g class="oc-radial__ring" style="--oc-radial-value: 91"><circle class="oc-radial__track" cx="50" cy="50" r="46" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="46" pathLength="100" /></g>
      <g class="oc-radial__ring" style="--oc-radial-value: 64"><circle class="oc-radial__track" cx="50" cy="50" r="37" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="37" pathLength="100" /></g>
      <g class="oc-radial__ring" style="--oc-radial-value: 38"><circle class="oc-radial__track" cx="50" cy="50" r="28" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="28" pathLength="100" /></g>
      <g class="oc-radial__ring" style="--oc-radial-value: 12"><circle class="oc-radial__track" cx="50" cy="50" r="19" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="19" pathLength="100" /></g>
    </svg>
    <div class="oc-radial__center"><span class="oc-radial__value">91%</span><span class="oc-radial__caption">Resource 1</span></div>
  </div>
  <ul class="oc-radial__legend">
    <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 1</span><span class="oc-radial__amount">91%</span></li>
    <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 2</span><span class="oc-radial__amount">64%</span></li>
    <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 3</span><span class="oc-radial__amount">38%</span></li>
    <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 4</span><span class="oc-radial__amount">12%</span></li>
  </ul>
</figure>
```

React:

```tsx
import { Radial } from "@birdycom/omniaui-react";

const rings = [{ label: "Resource 1", value: 91 }, { label: "Resource 2", value: 64 }, { label: "Resource 3", value: 38 }, { label: "Resource 4", value: 12 }];

export function Example() {
  return <Radial rings={rings} center="91%" caption="Resource 1" live />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcRadial } from '@birdycom/omniaui-vue'

const rings = [{ label: 'Resource 1', value: 91 }, { label: 'Resource 2', value: 64 }, { label: 'Resource 3', value: 38 }, { label: 'Resource 4', value: 12 }]
</script>

<template>
  <OcRadial :rings="rings" center="91%" caption="Resource 1" live />
</template>
```

Blade:

```blade
<x-oc::radial :rings="[['label' => 'Resource 1', 'value' => 91], ['label' => 'Resource 2', 'value' => 64], ['label' => 'Resource 3', 'value' => 38], ['label' => 'Resource 4', 'value' => 12]]" center="91%" caption="Resource 1" live />
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="oc-radial oc-radial--live" aria-label="Resource 1 91%, Resource 2 64%, Resource 3 38%, Resource 4 12%">
      <div class="oc-radial__plot">
        <svg class="oc-radial__svg" viewBox="0 0 100 100" aria-hidden="true">
          <g class="oc-radial__ring" style="--oc-radial-value: 91"><circle class="oc-radial__track" cx="50" cy="50" r="46" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="46" pathLength="100" /></g>
          <g class="oc-radial__ring" style="--oc-radial-value: 64"><circle class="oc-radial__track" cx="50" cy="50" r="37" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="37" pathLength="100" /></g>
          <g class="oc-radial__ring" style="--oc-radial-value: 38"><circle class="oc-radial__track" cx="50" cy="50" r="28" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="28" pathLength="100" /></g>
          <g class="oc-radial__ring" style="--oc-radial-value: 12"><circle class="oc-radial__track" cx="50" cy="50" r="19" pathLength="100" /><circle class="oc-radial__arc" cx="50" cy="50" r="19" pathLength="100" /></g>
        </svg>
        <div class="oc-radial__center"><span class="oc-radial__value">91%</span><span class="oc-radial__caption">Resource 1</span></div>
      </div>
      <ul class="oc-radial__legend">
        <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 1</span><span class="oc-radial__amount">91%</span></li>
        <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 2</span><span class="oc-radial__amount">64%</span></li>
        <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 3</span><span class="oc-radial__amount">38%</span></li>
        <li><span class="oc-radial__swatch"></span><span class="oc-radial__label">Resource 4</span><span class="oc-radial__amount">12%</span></li>
      </ul>
    </figure>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are the chart tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-radial` | The figure. `--oc-radial-size` sets the diameter (default 11rem). |
| `.oc-radial__plot` | Square box around the rings and the center text. |
| `.oc-radial__svg` | The SVG (viewBox 0 0 100 100), rotated so the arcs start at the top. |
| `.oc-radial__ring` | One group per ring (radius 46, 37, 28, 19, 10), colored by position with `--oc-chart-1` to `--oc-chart-5`. |
| `--oc-radial-value` | The value of a ring, 0–100, on the ring group. `data-empty` hides the round cap of a ring at 0. |
| `.oc-radial__track / __arc` | The background circle and the value arc (`pathLength="100"`, so the arc length is the value). |
| `.oc-radial__center` | Optional text in the middle: `.oc-radial__value` and `.oc-radial__caption`. |
| `.oc-radial__legend` | One line per ring: `__swatch`, `__label`, `__amount`. |
| `.oc-radial--live` | Short transition, for a value every few seconds. |
| `Radial` / `OcRadial` / `<x-oc::radial>` | The component: `rings` (`{ label, value, text? }[]`, first = outermost, at most five), `center`, `caption`, `live`, `size`, `legend`. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Radial } from "@birdycom/omniaui-react";
<Radial />
<!-- Vue -->
import { OcRadial } from "@birdycom/omniaui-vue";
<OcRadial />
<!-- Laravel Blade -->
<x-oc::radial />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/radial.json` (also in the npm package).

### React

#### `<Radial>`

`figure.oc-radial`: radial meter with up to five concentric rings, a center text and a legend.

| Prop | Type | Description |
| --- | --- | --- |
| `rings` | `RadialRing[]` | One ring per item, the first is the outermost; at most five are drawn. Nothing is drawn without it. |
| `center` | `ReactNode` | Big text in the middle (e.g. the first value); the middle stays empty without it. |
| `caption` | `ReactNode` | Small caption under the big text. |
| `live` | `boolean` | Short transition, for a value every few seconds. |
| `size` | `number \| string` | Diameter: a number is pixels, a string any CSS length ("12rem"). Default 11rem. |
| `legend` | `boolean` | Hide the legend (the rings alone, with their labels in the aria-label). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcRadial>`

Radial meter: up to five concentric rings, one arc per value (0-100), a center text and a legend (same markup as snippets/radial.html). The arc is drawn by CSS from --oc-radial-value. rings: { label, value, text? }[]; the first ring is the outermost. Slots: center (big text), caption. Nothing is drawn without rings. Classes: .oc-radial(--live) __plot __svg __ring __track __arc __center __value __caption __legend __swatch __label __amount

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rings` | `RadialRing[]` | `() => []` |  |
| `center` | `string \| number` | — | Big text in the middle (or the center slot). |
| `caption` | `string` | — |  |
| `live` | `boolean` | — | Short transition, for a value every few seconds. |
| `size` | `number \| string` | — | Diameter: a number is pixels, a string a CSS length. Default 11rem. |
| `legend` | `boolean` | `true` |  |

| Slot |
| --- |
| `center` |

### Blade

#### `<x-oc::radial>`

| Prop | Default |
| --- | --- |
| `rings` | `[]` |
| `center` | `null` |
| `caption` | `null` |
| `live` | `false` |
| `size` | `null` |
| `legend` | `true` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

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
| `packages/ui/src/parts/data-radial.css` | Styles |
| `packages/ui/snippets/radial.html` | Copy-paste markup |
| `packages/react/src/components/Radial.tsx` / `packages/vue/src/components/OcRadial.vue` | Wrappers |
| `resources/views/components/radial.blade.php` | Laravel: `<x-oc::radial>` |
