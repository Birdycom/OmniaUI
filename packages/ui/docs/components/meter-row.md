# Meter row

Source: https://omniaui.eu/ui/components/meter-row (version 0.19.10)

How much of a limit is used: a label, the amount as text, a bar that turns orange and red near the limit, and when it resets. One row per limit, or a list of them. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/meter-row.html`.

### Usage

Label and value above a bar, and a reset line under it. The bar turns orange and red with `data-level`.

#### Meter row

HTML:

```html
<div class="oc-meter-list inline-size-cap-28">
  <div class="oc-meter-row" style="--oc-meter: 62%">
    <span class="oc-meter-row__label">Session (5 hours)</span>
    <span class="oc-meter-row__value"><strong>62%</strong> · 31k / 50k tokens</span>
    <span class="oc-meter-row__bar" role="meter" aria-label="Session (5 hours)" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
    <span class="oc-meter-row__reset"><iconify-icon icon="mdi:timer-sand" aria-hidden="true"></iconify-icon>Resets in 2 h 14 min</span>
  </div>
  <div class="oc-meter-row" data-level="warn" style="--oc-meter: 81%">
    <span class="oc-meter-row__label">Week</span>
    <span class="oc-meter-row__value"><strong>81%</strong> · 1.6M / 2M tokens</span>
    <span class="oc-meter-row__bar" role="meter" aria-label="Week" aria-valuemin="0" aria-valuemax="100" aria-valuenow="81"></span>
    <span class="oc-meter-row__reset"><iconify-icon icon="mdi:timer-sand" aria-hidden="true"></iconify-icon>Resets Monday 09:00</span>
  </div>
  <div class="oc-meter-row" data-level="critical" style="--oc-meter: 96%">
    <span class="oc-meter-row__label">Storage</span>
    <span class="oc-meter-row__value"><strong>96%</strong> · 9.6 / 10 GB</span>
    <span class="oc-meter-row__bar" role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="96"></span>
    <span class="oc-meter-row__reset"><iconify-icon icon="mdi:timer-sand" aria-hidden="true"></iconify-icon>Upgrade or clean up to keep syncing</span>
  </div>
</div>
```

React:

```tsx
import { MeterList, MeterRow, Webicon } from "@birdycom/omniaui-react";

const meters = [
  { label: "Session (5 hours)", percent: 62, value: "31k / 50k tokens", reset: "Resets in 2 h 14 min" },
  { label: "Week", percent: 81, value: "1.6M / 2M tokens", reset: "Resets Monday 09:00" },
  { label: "Storage", percent: 96, value: "9.6 / 10 GB", reset: "Upgrade or clean up to keep syncing" },
];

// The level (warn from 75%, critical from 90%) follows from the percentage.
export function Example() {
  return (
    <MeterList className="inline-size-cap-28">
      {meters.map((m) => (
        <MeterRow key={m.label} label={m.label} percent={m.percent} value={m.value} reset={<><Webicon name="mdi:timer-sand" />{m.reset}</>} />
      ))}
    </MeterList>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMeterList, OcMeterRow } from '@birdycom/omniaui-vue'

const meters = [
  { label: 'Session (5 hours)', percent: 62, value: '31k / 50k tokens', reset: 'Resets in 2 h 14 min' },
  { label: 'Week', percent: 81, value: '1.6M / 2M tokens', reset: 'Resets Monday 09:00' },
  { label: 'Storage', percent: 96, value: '9.6 / 10 GB', reset: 'Upgrade or clean up to keep syncing' },
]
</script>

<template>
  <!-- The level (warn from 75%, critical from 90%) follows from the percentage. -->
  <OcMeterList class="inline-size-cap-28">
    <OcMeterRow v-for="m in meters" :key="m.label" :label="m.label" :percent="m.percent" :value="m.value" :reset="m.reset" />
  </OcMeterList>
</template>
```

Blade:

```blade
<x-oc::meter-list class="inline-size-cap-28">
    <x-oc::meter-row label="Session (5 hours)" :percent="62" value="31k / 50k tokens" reset="Resets in 2 h 14 min" />
    <x-oc::meter-row label="Week" :percent="81" value="1.6M / 2M tokens" reset="Resets Monday 09:00" />
    <x-oc::meter-row label="Storage" :percent="96" value="9.6 / 10 GB" reset="Upgrade or clean up to keep syncing" />
</x-oc::meter-list>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class UsageMeters extends Component
{
    public array $meters = [
        ['label' => 'Session (5 hours)', 'percent' => 62, 'value' => '31k / 50k tokens', 'reset' => 'Resets in 2 h 14 min'],
        ['label' => 'Week', 'percent' => 81, 'value' => '1.6M / 2M tokens', 'reset' => 'Resets Monday 09:00'],
        ['label' => 'Storage', 'percent' => 96, 'value' => '9.6 / 10 GB', 'reset' => 'Upgrade or clean up to keep syncing'],
    ];

    public function render()
    {
        return view('livewire.usage-meters');
    }
}

{{-- resources/views/livewire/usage-meters.blade.php --}}
<x-oc::meter-list class="inline-size-cap-28">
    @foreach ($meters as $meter)
        <x-oc::meter-row :label="$meter['label']" :percent="$meter['percent']" :value="$meter['value']" :reset="$meter['reset']" />
    @endforeach
</x-oc::meter-list>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:timer-sand --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-meter-list inline-size-cap-28">
      <div class="oc-meter-row" style="--oc-meter: 62%">
        <span class="oc-meter-row__label">Session (5 hours)</span>
        <span class="oc-meter-row__value"><strong>62%</strong> · 31k / 50k tokens</span>
        <span class="oc-meter-row__bar" role="meter" aria-label="Session (5 hours)" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
        <span class="oc-meter-row__reset">${my_app.icons.webicon("mdi:timer-sand")}Resets in 2 h 14 min</span>
      </div>
      <div class="oc-meter-row" data-level="warn" style="--oc-meter: 81%">
        <span class="oc-meter-row__label">Week</span>
        <span class="oc-meter-row__value"><strong>81%</strong> · 1.6M / 2M tokens</span>
        <span class="oc-meter-row__bar" role="meter" aria-label="Week" aria-valuemin="0" aria-valuemax="100" aria-valuenow="81"></span>
        <span class="oc-meter-row__reset">${my_app.icons.webicon("mdi:timer-sand")}Resets Monday 09:00</span>
      </div>
      <div class="oc-meter-row" data-level="critical" style="--oc-meter: 96%">
        <span class="oc-meter-row__label">Storage</span>
        <span class="oc-meter-row__value"><strong>96%</strong> · 9.6 / 10 GB</span>
        <span class="oc-meter-row__bar" role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="96"></span>
        <span class="oc-meter-row__reset">${my_app.icons.webicon("mdi:timer-sand")}Upgrade or clean up to keep syncing</span>
      </div>
    </div>
    """
}
```

### Sub-line and dense list

A muted second reading under the bar with its own thin bar (`.oc-meter-row__sub`, `.oc-meter-row__subbar`), and `.oc-meter-list--dense` for a tray widget. A meter that updates every few seconds can carry its own fill element (`.oc-meter-row__fill`) and patch its inline width in place. The temperatures are [readings](./reading.md).

#### Meter row - sub-line and dense

HTML:

```html
<div class="oc-meter-list oc-meter-list--dense inline-size-cap-24">
  <div class="oc-meter-row" style="--oc-meter: 34%">
    <span class="oc-meter-row__label">CPU</span>
    <span class="oc-meter-row__value"><strong>34%</strong><span class="oc-reading">52 °C</span></span>
    <span class="oc-meter-row__bar" role="meter" aria-label="CPU" aria-valuemin="0" aria-valuemax="100" aria-valuenow="34"></span>
  </div>
  <div class="oc-meter-row" data-level="warn" style="--oc-meter: 81%">
    <span class="oc-meter-row__label">GPU</span>
    <span class="oc-meter-row__value"><strong>81%</strong><span class="oc-reading oc-reading--warm">74 °C</span></span>
    <span class="oc-meter-row__bar" role="meter" aria-label="GPU" aria-valuemin="0" aria-valuemax="100" aria-valuenow="81"></span>
    <span class="oc-meter-row__sub">VRAM 2.7 / 8.0 GB<span class="oc-meter-row__subbar" style="--oc-meter: 34%"></span></span>
  </div>
  <div class="oc-meter-row" style="--oc-meter: 58%">
    <span class="oc-meter-row__label">Memory</span>
    <span class="oc-meter-row__value"><strong>58%</strong> · 18.6 / 32 GB</span>
    <span class="oc-meter-row__bar" role="meter" aria-label="Memory" aria-valuemin="0" aria-valuemax="100" aria-valuenow="58"><span class="oc-meter-row__fill" style="--oc-meter-fill: 58%"></span></span>
    <span class="oc-meter-row__sub">Swap 1.2 / 4 GB<span class="oc-meter-row__subbar"><span class="oc-meter-row__fill" style="--oc-meter-fill: 30%"></span></span></span>
  </div>
</div>
```

React:

```tsx
import { MeterList, MeterRow, Reading } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <MeterList variant="dense" className="inline-size-cap-24">
      <MeterRow label="CPU" percent={34} value={<Reading>52 °C</Reading>} />
      <MeterRow label="GPU" percent={81} value={<Reading level="warm">74 °C</Reading>} sub="VRAM 2.7 / 8.0 GB" subPercent={34} />
      <MeterRow label="Memory" percent={58} value="18.6 / 32 GB" sub="Swap 1.2 / 4 GB" subPercent={30} />
    </MeterList>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMeterList, OcMeterRow, OcReading } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcMeterList variant="dense" class="inline-size-cap-24">
    <OcMeterRow label="CPU" :percent="34">
      <template #value><OcReading>52 °C</OcReading></template>
    </OcMeterRow>
    <OcMeterRow label="GPU" :percent="81" sub="VRAM 2.7 / 8.0 GB" :sub-percent="34">
      <template #value><OcReading level="warm">74 °C</OcReading></template>
    </OcMeterRow>
    <OcMeterRow label="Memory" :percent="58" value="18.6 / 32 GB" sub="Swap 1.2 / 4 GB" :sub-percent="30" />
  </OcMeterList>
</template>
```

Blade:

```blade
<x-oc::meter-list variant="dense" class="inline-size-cap-24">
    <x-oc::meter-row label="CPU" :percent="34">
        <x-slot:value><x-oc::reading>52 °C</x-oc::reading></x-slot:value>
    </x-oc::meter-row>
    <x-oc::meter-row label="GPU" :percent="81" sub="VRAM 2.7 / 8.0 GB" :sub-percent="34">
        <x-slot:value><x-oc::reading level="warm">74 °C</x-oc::reading></x-slot:value>
    </x-oc::meter-row>
    <x-oc::meter-row label="Memory" :percent="58" value="18.6 / 32 GB" sub="Swap 1.2 / 4 GB" :sub-percent="30" />
</x-oc::meter-list>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SystemMeters extends Component
{
    public int $cpu = 34;

    public int $gpu = 81;

    public int $memory = 58;

    public function render()
    {
        // Fill the numbers from your monitoring here; wire:poll asks for them again every 5 seconds.
        return view('livewire.system-meters');
    }
}

{{-- resources/views/livewire/system-meters.blade.php --}}
<x-oc::meter-list wire:poll.5s variant="dense" class="inline-size-cap-24">
    <x-oc::meter-row label="CPU" :percent="$cpu">
        <x-slot:value><x-oc::reading>52 °C</x-oc::reading></x-slot:value>
    </x-oc::meter-row>
    <x-oc::meter-row label="GPU" :percent="$gpu" sub="VRAM 2.7 / 8.0 GB" :sub-percent="34">
        <x-slot:value><x-oc::reading level="warm">74 °C</x-oc::reading></x-slot:value>
    </x-oc::meter-row>
    <x-oc::meter-row label="Memory" :percent="$memory" value="18.6 / 32 GB" sub="Swap 1.2 / 4 GB" :sub-percent="30" />
</x-oc::meter-list>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-meter-list oc-meter-list--dense inline-size-cap-24">
      <div class="oc-meter-row" style="--oc-meter: 34%">
        <span class="oc-meter-row__label">CPU</span>
        <span class="oc-meter-row__value"><strong>34%</strong><span class="oc-reading">52 °C</span></span>
        <span class="oc-meter-row__bar" role="meter" aria-label="CPU" aria-valuemin="0" aria-valuemax="100" aria-valuenow="34"></span>
      </div>
      <div class="oc-meter-row" data-level="warn" style="--oc-meter: 81%">
        <span class="oc-meter-row__label">GPU</span>
        <span class="oc-meter-row__value"><strong>81%</strong><span class="oc-reading oc-reading--warm">74 °C</span></span>
        <span class="oc-meter-row__bar" role="meter" aria-label="GPU" aria-valuemin="0" aria-valuemax="100" aria-valuenow="81"></span>
        <span class="oc-meter-row__sub">VRAM 2.7 / 8.0 GB<span class="oc-meter-row__subbar" style="--oc-meter: 34%"></span></span>
      </div>
      <div class="oc-meter-row" style="--oc-meter: 58%">
        <span class="oc-meter-row__label">Memory</span>
        <span class="oc-meter-row__value"><strong>58%</strong> · 18.6 / 32 GB</span>
        <span class="oc-meter-row__bar" role="meter" aria-label="Memory" aria-valuemin="0" aria-valuemax="100" aria-valuenow="58"><span class="oc-meter-row__fill" style="--oc-meter-fill: 58%"></span></span>
        <span class="oc-meter-row__sub">Swap 1.2 / 4 GB<span class="oc-meter-row__subbar"><span class="oc-meter-row__fill" style="--oc-meter-fill: 30%"></span></span></span>
      </div>
    </div>
    """
}
```

### Meter list component

The list has its own wrapper: `<MeterList>` in React, `<OcMeterList>` in Vue and `<x-oc::meter-list>` in Blade. `variant` is `compact`, `dense` or `live`; the separate `live` switch adds `--live` next to another variant, here a compact list whose values change every few seconds.

#### Meter row - compact live list

HTML:

```html
<div class="oc-meter-list oc-meter-list--compact oc-meter-list--live inline-size-cap-24">
  <div class="oc-meter-row" style="--oc-meter: 42%">
    <span class="oc-meter-row__label">Uploads</span>
    <span class="oc-meter-row__value"><strong>42%</strong> · 21 / 50 files</span>
    <span class="oc-meter-row__bar" role="meter" aria-label="Uploads" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42"></span>
  </div>
  <div class="oc-meter-row" data-level="warn" style="--oc-meter: 78%">
    <span class="oc-meter-row__label">Queue</span>
    <span class="oc-meter-row__value"><strong>78%</strong> · 78 / 100 jobs</span>
    <span class="oc-meter-row__bar" role="meter" aria-label="Queue" aria-valuemin="0" aria-valuemax="100" aria-valuenow="78"></span>
  </div>
</div>
```

React:

```tsx
import { MeterList, MeterRow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <MeterList variant="compact" live className="inline-size-cap-24">
      <MeterRow label="Uploads" percent={42} value="21 / 50 files" />
      <MeterRow label="Queue" percent={78} value="78 / 100 jobs" />
    </MeterList>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMeterList, OcMeterRow } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcMeterList variant="compact" live class="inline-size-cap-24">
    <OcMeterRow label="Uploads" :percent="42" value="21 / 50 files" />
    <OcMeterRow label="Queue" :percent="78" value="78 / 100 jobs" />
  </OcMeterList>
</template>
```

Blade:

```blade
<x-oc::meter-list variant="compact" live class="inline-size-cap-24">
    <x-oc::meter-row label="Uploads" :percent="42" value="21 / 50 files" />
    <x-oc::meter-row label="Queue" :percent="78" value="78 / 100 jobs" />
</x-oc::meter-list>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class QueueMeters extends Component
{
    public int $uploads = 42;

    public int $queue = 78;

    public function render()
    {
        // Fill the numbers from your app here; wire:poll asks for them again every 5 seconds.
        return view('livewire.queue-meters');
    }
}

{{-- resources/views/livewire/queue-meters.blade.php --}}
<x-oc::meter-list wire:poll.5s variant="compact" live class="inline-size-cap-24">
    <x-oc::meter-row label="Uploads" :percent="$uploads" value="{{ $uploads * 50 / 100 }} / 50 files" />
    <x-oc::meter-row label="Queue" :percent="$queue" value="{{ $queue }} / 100 jobs" />
</x-oc::meter-list>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-meter-list oc-meter-list--compact oc-meter-list--live inline-size-cap-24">
      <div class="oc-meter-row" style="--oc-meter: 42%">
        <span class="oc-meter-row__label">Uploads</span>
        <span class="oc-meter-row__value"><strong>42%</strong> · 21 / 50 files</span>
        <span class="oc-meter-row__bar" role="meter" aria-label="Uploads" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42"></span>
      </div>
      <div class="oc-meter-row" data-level="warn" style="--oc-meter: 78%">
        <span class="oc-meter-row__label">Queue</span>
        <span class="oc-meter-row__value"><strong>78%</strong> · 78 / 100 jobs</span>
        <span class="oc-meter-row__bar" role="meter" aria-label="Queue" aria-valuemin="0" aria-valuemax="100" aria-valuenow="78"></span>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-meter-row` | Grid: label and value on the first line, the bar and the reset line below. |
| `--oc-meter` | The fill, 0–100% (inline style or your code). |
| `data-level="warn" / "critical"` | Orange / red bar (and a red value at critical). Without it the bar is green. |
| `.oc-meter-row__bar[role=meter]` | The bar; give it `aria-valuenow` and a label for screen readers. |
| `.oc-meter-list (--compact)` | A stack of rows; `--compact` for a small widget. |
| `.oc-meter-list--dense` | Tighter rows with a 5px bar and a 0.8rem label, for a tray window. No width transition (live values). |
| `.oc-meter-list--live` | No width transition on the bars, for meters that get a new value every few seconds; the bars contain their own layout. |
| `MeterList` / `OcMeterList` / `<x-oc::meter-list>` | The list as a component: `variant` (`compact`, `dense`, `live`) and `live` to add `--live` next to another variant. |
| `.oc-meter-row__sub` | Muted second line under the bar (tabular numbers). |
| `.oc-meter-row__subbar` | Thin 3px bar after the sub-line text; fill with `--oc-meter` on it, color with `data-level`. |
| `.oc-meter-row__fill` | Optional fill element inside a bar or sub-bar: set its inline `inline-size` and patch it in place (the bar then draws no fill of its own). |

Pick the level in your code, e.g. warn from 75% and critical from 90%.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { MeterRow } from "@birdycom/omniaui-react";
<MeterRow />
<!-- Vue -->
import { OcMeterRow } from "@birdycom/omniaui-vue";
<OcMeterRow />
<!-- Laravel Blade -->
<x-oc::meter-row />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/meter-row.json` (also in the npm package).

### React

#### `<MeterRow>`

Usage line: label, percentage and amount, a colored bar and the reset line (`.oc-meter-row`).

| Prop | Type | Description |
| --- | --- | --- |
| `label` _required_ | `ReactNode` |  |
| `percent` _required_ | `number` | 0–100. |
| `value` | `ReactNode` | The amount as text after the percentage ("31k / 50k tokens"). |
| `reset` | `ReactNode` | When it resets ("Resets in 2 h"). |
| `level` | `"ok" \| "warn" \| "critical"` | Color; default from the percentage: warn from 75, critical from 90. |
| `sub` | `ReactNode` | Muted second reading under the bar ("VRAM 2.7 / 8.0 GB"). |
| `subPercent` | `number` | 0–100: a thin bar after the sub-line text. |
| `subLevel` | `"warn" \| "critical"` | Color of the thin bar (default muted). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcMeterList>`

Stack of meter rows. variant: compact (tighter, thinner bar), dense (small widget or tray window, no transition), live (no width transition). `live` adds --live next to another variant (e.g. compact + live). Put OcMeterRow inside. Classes: .oc-meter-list(--compact|--dense|--live)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'compact' \| 'dense' \| 'live'` | — |  |
| `live` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcMeterRow>`

Usage line: label, percentage and amount, a colored bar (warn from 75, critical from 90), a sub-line (sub, subPercent) and the reset line. Slot `value`: rich amount after the percentage (replaces the value prop, e.g. a link or <strong>).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` _required_ | `string` | — |  |
| `percent` _required_ | `number` | — |  |
| `value` | `string` | — |  |
| `reset` | `string` | — |  |
| `level` | `'ok' \| 'warn' \| 'critical'` | — |  |
| `sub` | `string` | — |  |
| `subPercent` | `number` | — |  |
| `subLevel` | `'warn' \| 'critical'` | — |  |

| Slot |
| --- |
| `value` |

### Blade

#### `<x-oc::meter-list>`

| Prop | Default |
| --- | --- |
| `variant` | `null` |
| `live` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size) | ✓ 57 (earlier ◐ 8) | ✓ 79 (earlier ◐ 79) | ✓ 41 | ✓ 12.1 (earlier ◐ 5.1) | ✓ 44 (earlier ◐ 15) | ✓ 57 (earlier ◐ 18) | ✓ 41 | ✓ 12.2 (earlier ◐ 5) | ✓ 7.0 (earlier ◐ 1.0) | ✓ 43 (earlier ◐ 14) |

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
| `packages/ui/src/parts/data-meter-row.css` | Styles |
| `packages/ui/snippets/meter-row.html` | Copy-paste markup |
| `packages/react/src/components/MeterRow.tsx` / `packages/vue/src/components/OcMeterRow.vue` | Wrappers |
| `resources/views/components/meter-row.blade.php` | Laravel: `<x-oc::meter-row>` |
