# Stat card

Source: https://omniaui.eu/ui/components/stat-card (version 0.19.11)

A compact KPI tile for a dashboard strip: an icon tile, a big number and a small label, with an optional trend chip. Make the card an `<a>` to link to the list behind the number. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### KPI row

`.oc-stat-card-grid` fits as many cards per row as there is room for (at least 12rem each). The third card is a link with `--accent`: "needs attention". Snippet: `packages/ui/snippets/stat-card.html`.

#### Stat cards

HTML:

```html
<div class="oc-stat-card-grid w-full">
  <div class="oc-stat-card">
    <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg></span>
    <div class="oc-stat-card-body"><span class="oc-stat-card-value">248</span><span class="oc-stat-card-label">Active customers</span></div>
  </div>
  <div class="oc-stat-card oc-stat-card--success">
    <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:trending-up" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m16 6l2.29 2.29l-4.88 4.88l-4-4L2 16.59L3.41 18l6-6l4 4l6.3-6.29L22 12V6z" /></svg></span>
    <div class="oc-stat-card-body"><span class="oc-stat-card-value">€18.4k<span class="oc-stat-card-trend oc-stat-card-trend--up">+12%</span></span><span class="oc-stat-card-label">Revenue this month</span></div>
  </div>
  <a class="oc-stat-card oc-stat-card--accent oc-stat-card--stripe" href="#demo">
    <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:package-variant-closed" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18s-.41-.06-.57-.18l-7.9-4.44A.99.99 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18s.41.06.57.18l7.9 4.44c.32.17.53.5.53.88zM12 4.15l-1.89 1.07L16 8.61l1.96-1.11zM6.04 7.5L12 10.85l1.96-1.1l-5.88-3.4zM5 15.91l6 3.38v-6.71L5 9.21zm14 0v-6.7l-6 3.37v6.71z" /></svg></span>
    <span class="oc-stat-card-body"><span class="oc-stat-card-value">7</span><span class="oc-stat-card-label">Open orders - needs attention</span></span>
  </a>
</div>
```

React:

```tsx
<StatCardGrid className="w-full">
  <StatCard icon={<Webicon name="mdi:account-outline" bare />} value="248" label="Active customers" />
  <StatCard tone="success" icon={<Webicon name="mdi:trending-up" bare />} value="€18.4k" trend="+12%" label="Revenue this month" />
  <StatCard tone="accent" stripe href="/orders" icon={<Webicon name="mdi:package-variant-closed" bare />} value="7" label="Open orders - needs attention" />
</StatCardGrid>
```

Vue:

```vue
<OcStatCardGrid class="w-full">
  <OcStatCard value="248" label="Active customers">
    <template #icon><OcWebicon name="mdi:account-outline" bare /></template>
  </OcStatCard>
  <OcStatCard tone="success" value="€18.4k" trend="+12%" label="Revenue this month">
    <template #icon><OcWebicon name="mdi:trending-up" bare /></template>
  </OcStatCard>
  <OcStatCard tone="accent" stripe href="/orders" value="7" label="Open orders - needs attention">
    <template #icon><OcWebicon name="mdi:package-variant-closed" bare /></template>
  </OcStatCard>
</OcStatCardGrid>
```

Blade:

```blade
<x-oc::stat-card-grid class="w-full">
    <x-oc::stat-card value="248" label="Active customers">
        <x-slot:icon><x-oc::webicon name="mdi:account-outline" bare /></x-slot:icon>
    </x-oc::stat-card>
    <x-oc::stat-card tone="success" value="€18.4k" trend="+12%" label="Revenue this month">
        <x-slot:icon><x-oc::webicon name="mdi:trending-up" bare /></x-slot:icon>
    </x-oc::stat-card>
    <x-oc::stat-card tone="accent" stripe href="/orders" value="7" label="Open orders - needs attention">
        <x-slot:icon><x-oc::webicon name="mdi:package-variant-closed" bare /></x-slot:icon>
    </x-oc::stat-card>
</x-oc::stat-card-grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DashboardStats extends Component
{
    public int $customers = 248;

    public string $revenue = '€18.4k';

    public int $openOrders = 7;

    public function render()
    {
        return view('livewire.dashboard-stats');
    }
}

{{-- resources/views/livewire/dashboard-stats.blade.php --}}
<x-oc::stat-card-grid class="w-full">
    <x-oc::stat-card :value="$customers" label="Active customers">
        <x-slot:icon><x-oc::webicon name="mdi:account-outline" bare /></x-slot:icon>
    </x-oc::stat-card>
    <x-oc::stat-card tone="success" :value="$revenue" trend="+12%" label="Revenue this month">
        <x-slot:icon><x-oc::webicon name="mdi:trending-up" bare /></x-slot:icon>
    </x-oc::stat-card>
    <x-oc::stat-card tone="accent" stripe href="/orders" wire:navigate :value="$openOrders" label="Open orders - needs attention">
        <x-slot:icon><x-oc::webicon name="mdi:package-variant-closed" bare /></x-slot:icon>
    </x-oc::stat-card>
</x-oc::stat-card-grid>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-stat-card-grid w-full">
      <div class="oc-stat-card">
        <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg></span>
        <div class="oc-stat-card-body"><span class="oc-stat-card-value">248</span><span class="oc-stat-card-label">Active customers</span></div>
      </div>
      <div class="oc-stat-card oc-stat-card--success">
        <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:trending-up" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m16 6l2.29 2.29l-4.88 4.88l-4-4L2 16.59L3.41 18l6-6l4 4l6.3-6.29L22 12V6z" /></svg></span>
        <div class="oc-stat-card-body"><span class="oc-stat-card-value">€18.4k<span class="oc-stat-card-trend oc-stat-card-trend--up">+12%</span></span><span class="oc-stat-card-label">Revenue this month</span></div>
      </div>
      <a class="oc-stat-card oc-stat-card--accent oc-stat-card--stripe" href="#demo">
        <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:package-variant-closed" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18s-.41-.06-.57-.18l-7.9-4.44A.99.99 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18s.41.06.57.18l7.9 4.44c.32.17.53.5.53.88zM12 4.15l-1.89 1.07L16 8.61l1.96-1.11zM6.04 7.5L12 10.85l1.96-1.1l-5.88-3.4zM5 15.91l6 3.38v-6.71L5 9.21zm14 0v-6.7l-6 3.37v6.71z" /></svg></span>
        <span class="oc-stat-card-body"><span class="oc-stat-card-value">7</span><span class="oc-stat-card-label">Open orders - needs attention</span></span>
      </a>
    </div>
    """
}
```

### Tones and trends

`--warning` and `--success` recolor the icon tile; `--stripe` adds a colored start edge. Trend chips: `--up` (green) and `--down` (red). A `<button>` card works too, e.g. to set a filter.

#### Tones

HTML:

```html
<div class="oc-stat-card-grid w-full">
  <button class="oc-stat-card oc-stat-card--warning oc-stat-card--stripe" type="button">
    <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:alert-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L1 21h22M12 6l7.53 13H4.47M11 10v4h2v-4m-2 6v2h2v-2" /></svg></span>
    <span class="oc-stat-card-body"><span class="oc-stat-card-value">3</span><span class="oc-stat-card-label">Invoices overdue</span></span>
  </button>
  <div class="oc-stat-card">
    <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:trending-up" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m16 6l2.29 2.29l-4.88 4.88l-4-4L2 16.59L3.41 18l6-6l4 4l6.3-6.29L22 12V6z" /></svg></span>
    <div class="oc-stat-card-body"><span class="oc-stat-card-value">41<span class="oc-stat-card-trend oc-stat-card-trend--down">-8%</span></span><span class="oc-stat-card-label">New leads</span></div>
  </div>
</div>
```

React:

```tsx
<StatCardGrid className="w-full">
  <StatCard tone="warning" stripe onClick={() => setFilter("overdue")} icon={<Webicon name="mdi:alert-outline" bare />} value="3" label="Invoices overdue" />
  <StatCard icon={<Webicon name="mdi:trending-up" bare />} value="41" trend="-8%" trendDirection="down" label="New leads" />
</StatCardGrid>
```

Vue:

```vue
<OcStatCardGrid class="w-full">
  <OcStatCard tone="warning" stripe button value="3" label="Invoices overdue" @click="filter = 'overdue'">
    <template #icon><OcWebicon name="mdi:alert-outline" bare /></template>
  </OcStatCard>
  <OcStatCard value="41" trend="-8%" trend-direction="down" label="New leads">
    <template #icon><OcWebicon name="mdi:trending-up" bare /></template>
  </OcStatCard>
</OcStatCardGrid>
```

Blade:

```blade
{{-- button: the card is a <button type="button">; add onclick, wire:click or popovertarget as attributes --}}
<x-oc::stat-card-grid class="w-full">
    <x-oc::stat-card tone="warning" stripe button value="3" label="Invoices overdue">
        <x-slot:icon><x-oc::webicon name="mdi:alert-outline" bare /></x-slot:icon>
    </x-oc::stat-card>
    <x-oc::stat-card value="41" trend="-8%" down label="New leads">
        <x-slot:icon><x-oc::webicon name="mdi:trending-up" bare /></x-slot:icon>
    </x-oc::stat-card>
</x-oc::stat-card-grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceStats extends Component
{
    public int $overdue = 3;

    public int $leads = 41;

    public ?string $filter = null;

    public function showOverdue(): void
    {
        $this->filter = 'overdue';
    }

    public function render()
    {
        return view('livewire.invoice-stats');
    }
}

{{-- resources/views/livewire/invoice-stats.blade.php --}}
<x-oc::stat-card-grid class="w-full">
    {{-- button: the card is a <button type="button"> and wire:click goes on it --}}
    <x-oc::stat-card tone="warning" stripe button :value="$overdue" label="Invoices overdue" wire:click="showOverdue">
        <x-slot:icon><x-oc::webicon name="mdi:alert-outline" bare /></x-slot:icon>
    </x-oc::stat-card>
    <x-oc::stat-card :value="$leads" trend="-8%" down label="New leads">
        <x-slot:icon><x-oc::webicon name="mdi:trending-up" bare /></x-slot:icon>
    </x-oc::stat-card>
</x-oc::stat-card-grid>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-stat-card-grid w-full">
      <button class="oc-stat-card oc-stat-card--warning oc-stat-card--stripe" type="button">
        <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:alert-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L1 21h22M12 6l7.53 13H4.47M11 10v4h2v-4m-2 6v2h2v-2" /></svg></span>
        <span class="oc-stat-card-body"><span class="oc-stat-card-value">3</span><span class="oc-stat-card-label">Invoices overdue</span></span>
      </button>
      <div class="oc-stat-card">
        <span class="oc-stat-card-icon" aria-hidden="true"><svg data-icon="mdi:trending-up" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m16 6l2.29 2.29l-4.88 4.88l-4-4L2 16.59L3.41 18l6-6l4 4l6.3-6.29L22 12V6z" /></svg></span>
        <div class="oc-stat-card-body"><span class="oc-stat-card-value">41<span class="oc-stat-card-trend oc-stat-card-trend--down">-8%</span></span><span class="oc-stat-card-label">New leads</span></div>
      </div>
    </div>
    """
}
```

### Grid as a component

The grid has a wrapper in every framework: `<StatCardGrid>` in React, `<OcStatCardGrid>` in Vue and `<x-oc::stat-card-grid>` in Blade. Extra classes and attributes go on the grid; the cards stay equally high.

#### Stat cards - grid component

HTML:

```html
<div class="oc-stat-card-grid w-full">
  <div class="oc-stat-card">
    <div class="oc-stat-card-body"><span class="oc-stat-card-value">12</span><span class="oc-stat-card-label">Open invoices</span></div>
  </div>
  <div class="oc-stat-card">
    <div class="oc-stat-card-body"><span class="oc-stat-card-value">€4.2k<span class="oc-stat-card-trend oc-stat-card-trend--up">+6%</span></span><span class="oc-stat-card-label">Paid this week</span></div>
  </div>
</div>
```

React:

```tsx
import { StatCard, StatCardGrid } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <StatCardGrid className="w-full">
      <StatCard value="12" label="Open invoices" />
      <StatCard value="€4.2k" trend="+6%" label="Paid this week" />
    </StatCardGrid>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStatCard, OcStatCardGrid } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcStatCardGrid class="w-full">
    <OcStatCard value="12" label="Open invoices" />
    <OcStatCard value="€4.2k" trend="+6%" label="Paid this week" />
  </OcStatCardGrid>
</template>
```

Blade:

```blade
<x-oc::stat-card-grid class="w-full">
    <x-oc::stat-card value="12" label="Open invoices" />
    <x-oc::stat-card value="€4.2k" trend="+6%" label="Paid this week" />
</x-oc::stat-card-grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceSummary extends Component
{
    public int $open = 12;

    public string $paid = '€4.2k';

    public function render()
    {
        return view('livewire.invoice-summary');
    }
}

{{-- resources/views/livewire/invoice-summary.blade.php --}}
<x-oc::stat-card-grid class="w-full">
    <x-oc::stat-card :value="$open" label="Open invoices" />
    <x-oc::stat-card :value="$paid" trend="+6%" label="Paid this week" />
</x-oc::stat-card-grid>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-stat-card-grid w-full">
      <div class="oc-stat-card">
        <div class="oc-stat-card-body"><span class="oc-stat-card-value">12</span><span class="oc-stat-card-label">Open invoices</span></div>
      </div>
      <div class="oc-stat-card">
        <div class="oc-stat-card-body"><span class="oc-stat-card-value">€4.2k<span class="oc-stat-card-trend oc-stat-card-trend--up">+6%</span></span><span class="oc-stat-card-label">Paid this week</span></div>
      </div>
    </div>
    """
}
```

## Reference

Slots: icon, value, label, trend. Tone color: `--oc-stat-card-color`.

| Class / attribute | Description |
| --- | --- |
| `.oc-stat-card-grid` | Responsive grid for a row of cards (`StatCardGrid` / `OcStatCardGrid` / `<x-oc::stat-card-grid>`) |
| `.oc-stat-card` | Card (`div`, or `a` / `button` with hover lift) |
| `.oc-stat-card--accent / --success / --warning` | Tone (accent = needs attention) |
| `.oc-stat-card--stripe` | Colored start edge |
| `.oc-stat-card-icon` | Tinted icon tile |
| `.oc-stat-card-body / -value / -label` | Text column, big number, label |
| `.oc-stat-card-trend--up / --down` | Trend chip after the value |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { StatCard } from "@birdycom/omniaui-react";
<StatCard />
<!-- Vue -->
import { OcStatCard } from "@birdycom/omniaui-vue";
<OcStatCard />
<!-- Laravel Blade -->
<x-oc::stat-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/stat-card.json` (also in the npm package).

### React

#### `<StatCard>`

`.oc-stat-card`: compact KPI tile.

| Prop | Type | Description |
| --- | --- | --- |
| `value` _required_ | `ReactNode` |  |
| `label` _required_ | `ReactNode` |  |
| `icon` | `ReactNode` |  |
| `trend` | `ReactNode` | Trend chip text after the value, e.g. "+12%". |
| `trendDirection` | `"up" \| "down"` |  |
| `tone` | `"default" \| "accent" \| "success" \| "warning"` |  |
| `stripe` | `boolean` | Colored start edge. |
| `href` | `string` |  |
| `onClick` | `() => void` |  |
| `button` | `boolean` | A button also without `onClick` (e.g. a popover trigger through `popoverTarget`, or your own data attributes). |
| `popoverTarget` | `string` | With a button: popover to open. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "onClick">`.

### Vue

#### `<OcStatCard>`

Compact KPI tile. With `href` it is a link, with `button` a button (listen to @click), otherwise a div. Put several in a <div class="oc-stat-card-grid">. Slots: icon. Classes: .oc-stat-card(--accent/--success/--warning/--stripe), -icon, -body, -value, -label, -trend(--up/--down)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` _required_ | `string \| number` | — |  |
| `label` _required_ | `string` | — |  |
| `trend` | `string` | — |  |
| `trendDirection` | `'up' \| 'down'` | `'up'` |  |
| `tone` | `'default' \| 'accent' \| 'success' \| 'warning'` | `'default'` |  |
| `stripe` | `boolean` | — |  |
| `href` | `string` | — |  |
| `button` | `boolean` | — |  |

| Slot |
| --- |
| `icon` |

#### `<OcStatCardGrid>`

Responsive grid for a row of stat cards (equal height). Put OcStatCard inside. Class: .oc-stat-card-grid

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::stat-card>`

| Prop | Default |
| --- | --- |
| `value` | `null` |
| `label` | `null` |
| `trend` | `null` |
| `down` | `false` |
| `tone` | `null` |
| `stripe` | `false` |
| `href` | `null` |
| `icon` | `null` |
| `button` | `false` |

## Browser support

Tints use relative color syntax (`oklch(from ...)`) on top of the theme tokens.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`oklch()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklch) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 15.4 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-stat-card.css`. Wrappers: React `StatCard`, Vue `OcStatCard`, Blade `<x-oc::stat-card>`. For a full KPI section see the dashboard stats block.

- [Dashboard stats block](https://omniaui.eu/ui/blocks/dashboard-stats)
- [Card](./card.md)
- [Greeting](./greeting.md)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-stat-card.css` | Styles |
| `packages/ui/snippets/stat-card.html` | Copy-paste markup |
| `packages/react/src/components/StatCard.tsx` / `packages/vue/src/components/OcStatCard.vue` | Wrappers |
| `resources/views/components/stat-card.blade.php` | Laravel: `<x-oc::stat-card>` |
