# Stats Block

Source: https://omniaui.eu/ui/blocks/stats (version 0.19.10)

Responsive grid of key metric cards. [All blocks](./blocks.md).

## Examples

Four stat cards. Live block with the HTML that builds it (HTML tab). Colors come from the theme tokens, so it follows light and dark mode.

#### Stats

HTML:

```html
<div class="oc-block-stats">
  <div class="oc-block-stat">
    <div class="oc-block-stat-value">12</div>
    <div class="oc-block-stat-label">Years in business</div>
  </div>
  <div class="oc-block-stat">
    <div class="oc-block-stat-value">140</div>
    <div class="oc-block-stat-label">Customers</div>
  </div>
  <div class="oc-block-stat">
    <div class="oc-block-stat-value">35</div>
    <div class="oc-block-stat-label">Apps in production</div>
  </div>
  <div class="oc-block-stat">
    <div class="oc-block-stat-value">4 h</div>
    <div class="oc-block-stat-label">Average response time</div>
  </div>
</div>
```

React:

```tsx
import { BlockStats } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockStats
      stats={[
        { value: "12", label: "Years in business" },
        { value: "140", label: "Customers" },
        { value: "35", label: "Apps in production" },
        { value: "4 h", label: "Average response time" },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockStats } from "@birdycom/omniaui-vue";

const stats = [
  { value: "12", label: "Years in business" },
  { value: "140", label: "Customers" },
  { value: "35", label: "Apps in production" },
  { value: "4 h", label: "Average response time" },
];
</script>

<template>
  <OcBlockStats :items="stats" />
</template>
```

Blade:

```blade
<x-oc::block.stats>
    <div class="oc-block-stat">
        <div class="oc-block-stat-value">12</div>
        <div class="oc-block-stat-label">Years in business</div>
    </div>
    <div class="oc-block-stat">
        <div class="oc-block-stat-value">140</div>
        <div class="oc-block-stat-label">Customers</div>
    </div>
    <div class="oc-block-stat">
        <div class="oc-block-stat-value">35</div>
        <div class="oc-block-stat-label">Apps in production</div>
    </div>
    <div class="oc-block-stat">
        <div class="oc-block-stat-value">4 h</div>
        <div class="oc-block-stat-label">Average response time</div>
    </div>
</x-oc::block.stats>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Stats extends Component
{
    /** Label => figure; fill it from your own data in mount(). */
    public array $stats = [
        'Years in business' => '12',
        'Customers' => '140',
        'Apps in production' => '35',
        'Average response time' => '4 h',
    ];

    public function render()
    {
        return view('livewire.stats');
    }
}

{{-- resources/views/livewire/stats.blade.php --}}
<x-oc::block.stats>
    @foreach ($stats as $label => $value)
        <div class="oc-block-stat">
            <div class="oc-block-stat-value">{{ $value }}</div>
            <div class="oc-block-stat-label">{{ $label }}</div>
        </div>
    @endforeach
</x-oc::block.stats>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-stats">
      <div class="oc-block-stat">
        <div class="oc-block-stat-value">12</div>
        <div class="oc-block-stat-label">Years in business</div>
      </div>
      <div class="oc-block-stat">
        <div class="oc-block-stat-value">140</div>
        <div class="oc-block-stat-label">Customers</div>
      </div>
      <div class="oc-block-stat">
        <div class="oc-block-stat-value">35</div>
        <div class="oc-block-stat-label">Apps in production</div>
      </div>
      <div class="oc-block-stat">
        <div class="oc-block-stat-value">4 h</div>
        <div class="oc-block-stat-label">Average response time</div>
      </div>
    </div>
    """
}
```

### Counting up

The same cards with figures that count up once they scroll into view: CSS only, with the [counter](https://omniaui.eu/ui/components/counter). Add it with `npx omniaui add stats-counter`.

#### Stats - counting up

HTML:

```html
<div class="oc-block-stats">
  <div class="oc-block-stat">
    <strong class="oc-block-stat-value oc-counter oc-counter--on-view" style="--oc-counter-to: 12"></strong>
    <span class="oc-block-stat-label">Years in business</span>
  </div>
  <div class="oc-block-stat">
    <strong class="oc-block-stat-value oc-counter oc-counter--on-view" style="--oc-counter-to: 140; --oc-counter-suffix: '+'"></strong>
    <span class="oc-block-stat-label">Customers</span>
  </div>
  <div class="oc-block-stat">
    <strong class="oc-block-stat-value oc-counter oc-counter--on-view" style="--oc-counter-to: 98; --oc-counter-suffix: '%'"></strong>
    <span class="oc-block-stat-label">Projects on time</span>
  </div>
</div>
```

React:

```tsx
import { BlockStatsCounter } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockStatsCounter
      stats={[
        { to: 12, label: "Years in business" },
        { to: 140, suffix: "+", label: "Customers" },
        { to: 98, suffix: "%", label: "Projects on time" },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockStatsCounter } from "@birdycom/omniaui-vue";

const stats = [
  { to: 12, label: "Years in business" },
  { to: 140, suffix: "+", label: "Customers" },
  { to: 98, suffix: "%", label: "Projects on time" },
];
</script>

<template>
  <OcBlockStatsCounter :items="stats" />
</template>
```

Blade:

```blade
<x-oc::block.stats-counter>
    <div class="oc-block-stat">
        <x-oc::counter class="oc-block-stat-value" :to="12" />
        <span class="oc-block-stat-label">Years in business</span>
    </div>
    <div class="oc-block-stat">
        <x-oc::counter class="oc-block-stat-value" :to="140" suffix="+" />
        <span class="oc-block-stat-label">Customers</span>
    </div>
    <div class="oc-block-stat">
        <x-oc::counter class="oc-block-stat-value" :to="98" suffix="%" />
        <span class="oc-block-stat-label">Projects on time</span>
    </div>
</x-oc::block.stats-counter>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StatsCounter extends Component
{
    /** Figures that count up; fill them from your own data in mount(). */
    public array $stats = [
        ['to' => 12, 'suffix' => '', 'label' => 'Years in business'],
        ['to' => 140, 'suffix' => '+', 'label' => 'Customers'],
        ['to' => 98, 'suffix' => '%', 'label' => 'Projects on time'],
    ];

    public function render()
    {
        return view('livewire.stats-counter');
    }
}

{{-- resources/views/livewire/stats-counter.blade.php --}}
<x-oc::block.stats-counter>
    @foreach ($stats as $stat)
        <div class="oc-block-stat">
            <x-oc::counter class="oc-block-stat-value" :to="$stat['to']" :suffix="$stat['suffix']" />
            <span class="oc-block-stat-label">{{ $stat['label'] }}</span>
        </div>
    @endforeach
</x-oc::block.stats-counter>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-stats">
      <div class="oc-block-stat">
        <strong class="oc-block-stat-value oc-counter oc-counter--on-view" style="--oc-counter-to: 12"></strong>
        <span class="oc-block-stat-label">Years in business</span>
      </div>
      <div class="oc-block-stat">
        <strong class="oc-block-stat-value oc-counter oc-counter--on-view" style="--oc-counter-to: 140; --oc-counter-suffix: '+'"></strong>
        <span class="oc-block-stat-label">Customers</span>
      </div>
      <div class="oc-block-stat">
        <strong class="oc-block-stat-value oc-counter oc-counter--on-view" style="--oc-counter-to: 98; --oc-counter-suffix: '%'"></strong>
        <span class="oc-block-stat-label">Projects on time</span>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add stats
# React, Vue and Blade
npx omniaui add stats -f react
npx omniaui add stats -f vue
npx omniaui add stats -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-block-stats` | Auto-fit grid wrapper |
| `.oc-block-stat` | Single stat card |
| `.oc-block-stat-value` | Large accent-colored metric |
| `.oc-block-stat-label` | Muted label below value |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockStats } from "@birdycom/omniaui-react";
<BlockStats />
<!-- Vue -->
import { OcBlockStats } from "@birdycom/omniaui-vue";
<OcBlockStats />
<!-- Laravel Blade -->
<x-oc::block.stats />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`counter()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/counter) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9.2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`@property`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@property) | ✓ 85 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 71 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 14.0 | ✓ 60 |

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
| `packages/blocks/blocks/stats-counter.html` | Copy-paste markup |
| `packages/blocks/blocks/stats.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockStats.tsx` / `packages/vue/src/blocks/OcBlockStats.vue` | Wrappers |
| `resources/views/components/block/stats.blade.php` | Laravel: `<x-oc::block.stats>` |
