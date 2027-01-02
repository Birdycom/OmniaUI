# Reading

Source: https://omniaui.eu/ui/components/reading (version 0.19.10)

A small measured value (`57 °C`, `1.2 GHz`) in tabular numbers, as a pill next to another value. The level colors it: cool (muted), warm (warning) or hot (destructive). Your code picks the level, for example warm from 70 °C and hot from 85 °C. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/reading.html`.

### Three levels

A small value pill that changes color with the level: normal, warm and hot.

#### Reading - three levels

HTML:

```html
<span class="oc-reading">41 °C</span>
<span class="oc-reading oc-reading--warm">72 °C</span>
<span class="oc-reading oc-reading--hot">88 °C</span>
```

React:

```tsx
import { Reading } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Reading>41 °C</Reading>{" "}
      <Reading level="warm">72 °C</Reading>{" "}
      <Reading level="hot">88 °C</Reading>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcReading } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcReading>41 °C</OcReading>
  <OcReading level="warm">72 °C</OcReading>
  <OcReading level="hot">88 °C</OcReading>
</template>
```

Blade:

```blade
<x-oc::reading>41 °C</x-oc::reading>
<x-oc::reading level="warm">72 °C</x-oc::reading>
<x-oc::reading level="hot">88 °C</x-oc::reading>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ReadingThreeLevels extends Component
{
    public function render()
    {
        return view('livewire.reading-three-levels');
    }
}

{{-- resources/views/livewire/reading-three-levels.blade.php --}}
<div>
    <x-oc::reading>41 °C</x-oc::reading>
    <x-oc::reading level="warm">72 °C</x-oc::reading>
    <x-oc::reading level="hot">88 °C</x-oc::reading>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-reading">41 °C</span>
    <span class="oc-reading oc-reading--warm">72 °C</span>
    <span class="oc-reading oc-reading--hot">88 °C</span>
    """
}
```

### In a meter row

A reading next to the percentage in a meter row.

#### Reading - in a meter row

HTML:

```html
<div class="oc-meter-list inline-size-cap-26">
  <div class="oc-meter-row" style="--oc-meter: 38%">
    <span class="oc-meter-row__label">CPU</span>
    <span class="oc-meter-row__value"><strong>38%</strong><span class="oc-reading">57 °C</span></span>
    <span class="oc-meter-row__bar" role="meter" aria-label="CPU" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38"></span>
  </div>
  <div class="oc-meter-row" data-level="warn" style="--oc-meter: 84%">
    <span class="oc-meter-row__label">GPU</span>
    <span class="oc-meter-row__value"><strong>84%</strong><span class="oc-reading oc-reading--hot">86 °C</span></span>
    <span class="oc-meter-row__bar" role="meter" aria-label="GPU" aria-valuemin="0" aria-valuemax="100" aria-valuenow="84"></span>
  </div>
</div>
```

React:

```tsx
import { MeterList, MeterRow, Reading } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <MeterList className="inline-size-cap-26">
      {/* the value goes after the percentage, e.g. "38% · 57 °C" */}
      <MeterRow label="CPU" percent={38} value={<Reading>57 °C</Reading>} />
      <MeterRow label="GPU" percent={84} value={<Reading level="hot">86 °C</Reading>} />
    </MeterList>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMeterList, OcMeterRow, OcReading } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcMeterList class="inline-size-cap-26">
    <!-- the value slot goes after the percentage, e.g. "38% · 57 °C" -->
    <OcMeterRow label="CPU" :percent="38">
      <template #value><OcReading>57 °C</OcReading></template>
    </OcMeterRow>
    <OcMeterRow label="GPU" :percent="84">
      <template #value><OcReading level="hot">86 °C</OcReading></template>
    </OcMeterRow>
  </OcMeterList>
</template>
```

Blade:

```blade
<x-oc::meter-list class="inline-size-cap-26">
    {{-- the value slot goes after the percentage, e.g. "38% · 57 °C" --}}
    <x-oc::meter-row label="CPU" :percent="38">
        <x-slot:value><x-oc::reading>57 °C</x-oc::reading></x-slot:value>
    </x-oc::meter-row>
    <x-oc::meter-row label="GPU" :percent="84">
        <x-slot:value><x-oc::reading level="hot">86 °C</x-oc::reading></x-slot:value>
    </x-oc::meter-row>
</x-oc::meter-list>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ReadingInAMeterRow extends Component
{
    /** @var list<array{label: string, percent: int, temp: int, level: ?string}> */
    public array $chips = [
        ['label' => 'CPU', 'percent' => 38, 'temp' => 57, 'level' => null],
        ['label' => 'GPU', 'percent' => 84, 'temp' => 86, 'level' => 'hot'],
    ];

    public function render()
    {
        return view('livewire.reading-in-a-meter-row');
    }
}

{{-- resources/views/livewire/reading-in-a-meter-row.blade.php --}}
<x-oc::meter-list class="inline-size-cap-26">
    {{-- the value slot goes after the percentage, e.g. "38% · 57 °C" --}}
    @foreach ($chips as $chip)
        <x-oc::meter-row wire:key="chip-{{ $chip['label'] }}" :label="$chip['label']" :percent="$chip['percent']">
            <x-slot:value><x-oc::reading :level="$chip['level']">{{ $chip['temp'] }} °C</x-oc::reading></x-slot:value>
        </x-oc::meter-row>
    @endforeach
</x-oc::meter-list>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-meter-list inline-size-cap-26">
      <div class="oc-meter-row" style="--oc-meter: 38%">
        <span class="oc-meter-row__label">CPU</span>
        <span class="oc-meter-row__value"><strong>38%</strong><span class="oc-reading">57 °C</span></span>
        <span class="oc-meter-row__bar" role="meter" aria-label="CPU" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38"></span>
      </div>
      <div class="oc-meter-row" data-level="warn" style="--oc-meter: 84%">
        <span class="oc-meter-row__label">GPU</span>
        <span class="oc-meter-row__value"><strong>84%</strong><span class="oc-reading oc-reading--hot">86 °C</span></span>
        <span class="oc-meter-row__bar" role="meter" aria-label="GPU" aria-valuemin="0" aria-valuemax="100" aria-valuenow="84"></span>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-reading` | The pill: small, bold, tabular numbers, muted by default. |
| `.oc-reading--cool / --warm / --hot` | Muted, warning or destructive color. |
| `--oc-reading-color` | Any other color token. |
| `.oc-meter-row__value .oc-reading` | Inside the value of a meter row it gets a little room on its left. |

React `<Reading level="warm">`, Vue `<OcReading level="warm">`, Blade `<x-oc::reading level="warm">`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Reading } from "@birdycom/omniaui-react";
<Reading />
<!-- Vue -->
import { OcReading } from "@birdycom/omniaui-vue";
<OcReading />
<!-- Laravel Blade -->
<x-oc::reading />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/reading.json` (also in the npm package).

### React

#### `<Reading>`

A small measured value ("57 °C") in tabular numbers (`.oc-reading`).

| Prop | Type | Description |
| --- | --- | --- |
| `level` | `"cool" \| "warm" \| "hot"` | cool (muted, default), warm (warning) or hot (destructive). |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcReading>`

A small measured value ("57 °C") in tabular numbers. level: cool (default), warm, hot.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `'cool' \| 'warm' \| 'hot'` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::reading>`

| Prop | Default |
| --- | --- |
| `level` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- display: flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.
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
| `packages/ui/src/parts/data-reading.css` | Styles |
| `packages/ui/snippets/reading.html` | Copy-paste markup |
| `packages/react/src/components/Reading.tsx` / `packages/vue/src/components/OcReading.vue` | Wrappers |
| `resources/views/components/reading.blade.php` | Laravel: `<x-oc::reading>` |
