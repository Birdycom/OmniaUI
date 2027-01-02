# Line and area chart

Source: https://omniaui.eu/ui/components/chart-line (version 0.19.10)

Line, area and sparkline charts for the [chart](./chart.md) family, in inline SVG and CSS only. Hover a month (or Tab to it) to see a tooltip with every series, a cursor line and dots, the way dashboard charts do it, but without a chart library or a script. Colors are the `--oc-chart-1` to `--oc-chart-5` tokens, so light and dark mode work by themselves. Install with `npx omniaui add chart-line`. [All components](../components.md).

## Examples

Two series with dots (`--dots`). Move the pointer over the chart, or tab through the months; the tooltip slides from left to right with the data point, so it never leaves the plot.

#### Line chart

HTML:

```html
<figure class="oc-chart-line oc-chart-line--dots max-inline-size-40">
  <figcaption class="oc-chart-line__head">
    <span class="oc-chart-line__title">Visitors</span>
    <span class="oc-chart-line__sub">January – June 2026</span>
  </figcaption>
  <div class="oc-chart-line__body">
    <ul class="oc-chart-line__y" aria-hidden="true"><li>320</li><li>240</li><li>160</li><li>80</li><li>0</li></ul>
    <div class="oc-chart-line__plot">
      <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <g class="oc-chart-line__series">
          <path class="oc-chart-line__area" d="M0 41.87 C3.33 35.68 13.33 7.34 20 4.69 C26.67 4.69 33.33 13.85 40 25.94 C46.67 38.02 53.33 75.73 60 77.19 C66.67 77.19 73.33 42.03 80 34.69 C86.67 33.13 96.67 33.39 100 33.13 L100 100 L0 100 Z" />
          <path class="oc-chart-line__path" d="M0 41.87 C3.33 35.68 13.33 7.34 20 4.69 C26.67 4.69 33.33 13.85 40 25.94 C46.67 38.02 53.33 75.73 60 77.19 C66.67 77.19 73.33 42.03 80 34.69 C86.67 33.13 96.67 33.39 100 33.13" />
        </g>
        <g class="oc-chart-line__series">
          <path class="oc-chart-line__area" d="M0 75 C3.33 68.75 13.33 39.58 20 37.5 C26.67 37.5 33.33 61.98 40 62.5 C46.67 62.5 53.33 41.15 60 40.63 C66.67 40.63 73.33 56.77 80 59.38 C86.67 59.38 96.67 56.77 100 56.25 L100 100 L0 100 Z" />
          <path class="oc-chart-line__path" d="M0 75 C3.33 68.75 13.33 39.58 20 37.5 C26.67 37.5 33.33 61.98 40 62.5 C46.67 62.5 53.33 41.15 60 40.63 C66.67 40.63 73.33 56.77 80 59.38 C86.67 59.38 96.67 56.77 100 56.25" />
        </g>
      </svg>
      <ul class="oc-chart-line__cols" style="--n:6" aria-label="Visitors per month">
        <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="January: Desktop 186, Mobile 80"><i class="oc-chart-line__dot" style="--y:58.13%"></i><i class="oc-chart-line__dot" style="--y:25%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>January</strong><span class="oc-chart-line__row">Desktop<b>186</b></span><span class="oc-chart-line__row">Mobile<b>80</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="February: Desktop 305, Mobile 200"><i class="oc-chart-line__dot" style="--y:95.31%"></i><i class="oc-chart-line__dot" style="--y:62.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>February</strong><span class="oc-chart-line__row">Desktop<b>305</b></span><span class="oc-chart-line__row">Mobile<b>200</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="March: Desktop 237, Mobile 120"><i class="oc-chart-line__dot" style="--y:74.06%"></i><i class="oc-chart-line__dot" style="--y:37.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>March</strong><span class="oc-chart-line__row">Desktop<b>237</b></span><span class="oc-chart-line__row">Mobile<b>120</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="April: Desktop 73, Mobile 190"><i class="oc-chart-line__dot" style="--y:22.81%"></i><i class="oc-chart-line__dot" style="--y:59.38%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>April</strong><span class="oc-chart-line__row">Desktop<b>73</b></span><span class="oc-chart-line__row">Mobile<b>190</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:4" tabindex="0" aria-label="May: Desktop 209, Mobile 130"><i class="oc-chart-line__dot" style="--y:65.31%"></i><i class="oc-chart-line__dot" style="--y:40.63%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>May</strong><span class="oc-chart-line__row">Desktop<b>209</b></span><span class="oc-chart-line__row">Mobile<b>130</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:5" tabindex="0" aria-label="June: Desktop 214, Mobile 140"><i class="oc-chart-line__dot" style="--y:66.88%"></i><i class="oc-chart-line__dot" style="--y:43.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>June</strong><span class="oc-chart-line__row">Desktop<b>214</b></span><span class="oc-chart-line__row">Mobile<b>140</b></span></span></li>
      </ul>
    </div>
    <ol class="oc-chart-line__x" aria-hidden="true"><li>Jan</li><li>Feb</li><li>Mar</li><li>Apr</li><li>May</li><li>Jun</li></ol>
  </div>
  <ul class="oc-chart-legend"><li><span class="oc-chart-swatch"></span>Desktop</li><li><span class="oc-chart-swatch"></span>Mobile</li></ul>
</figure>
```

React:

```tsx
import { ChartLine } from "@birdycom/omniaui-react";

const series = [
  { name: "Desktop", values: [186, 305, 237, 73, 209, 214] },
  { name: "Mobile", values: [80, 200, 120, 190, 130, 140] },
];

export function Example() {
  return (
    <ChartLine
      title="Visitors"
      sub="January – June 2026"
      series={series}
      labels={["January", "February", "March", "April", "May", "June"]}
      xLabels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
      label="Visitors per month"
      dots
      className="max-inline-size-40"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcChartLine } from '@birdycom/omniaui-vue'

const series = [
  { name: 'Desktop', values: [186, 305, 237, 73, 209, 214] },
  { name: 'Mobile', values: [80, 200, 120, 190, 130, 140] },
]
const labels = ['January', 'February', 'March', 'April', 'May', 'June']
const xLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
</script>

<template>
  <OcChartLine title="Visitors" sub="January – June 2026" :series="series" :labels="labels" :x-labels="xLabels" label="Visitors per month" dots class="max-inline-size-40" />
</template>
```

Blade:

```blade
<x-oc::chart-line
    title="Visitors"
    sub="January – June 2026"
    :series="[
        ['name' => 'Desktop', 'values' => [186, 305, 237, 73, 209, 214]],
        ['name' => 'Mobile', 'values' => [80, 200, 120, 190, 130, 140]],
    ]"
    :labels="['January', 'February', 'March', 'April', 'May', 'June']"
    :x-labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
    label="Visitors per month"
    dots
    class="max-inline-size-40"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class VisitorsChart extends Component
{
    public function render()
    {
        return view('livewire.visitors-chart');
    }
}

{{-- resources/views/livewire/visitors-chart.blade.php --}}
<div>
    <x-oc::chart-line
        title="Visitors"
        sub="January – June 2026"
        :series="[
            ['name' => 'Desktop', 'values' => [186, 305, 237, 73, 209, 214]],
            ['name' => 'Mobile', 'values' => [80, 200, 120, 190, 130, 140]],
        ]"
        :labels="['January', 'February', 'March', 'April', 'May', 'June']"
        :x-labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
        label="Visitors per month"
        dots
        class="max-inline-size-40"
    />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="oc-chart-line oc-chart-line--dots max-inline-size-40">
      <figcaption class="oc-chart-line__head">
        <span class="oc-chart-line__title">Visitors</span>
        <span class="oc-chart-line__sub">January – June 2026</span>
      </figcaption>
      <div class="oc-chart-line__body">
        <ul class="oc-chart-line__y" aria-hidden="true"><li>320</li><li>240</li><li>160</li><li>80</li><li>0</li></ul>
        <div class="oc-chart-line__plot">
          <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <g class="oc-chart-line__series">
              <path class="oc-chart-line__area" d="M0 41.87 C3.33 35.68 13.33 7.34 20 4.69 C26.67 4.69 33.33 13.85 40 25.94 C46.67 38.02 53.33 75.73 60 77.19 C66.67 77.19 73.33 42.03 80 34.69 C86.67 33.13 96.67 33.39 100 33.13 L100 100 L0 100 Z" />
              <path class="oc-chart-line__path" d="M0 41.87 C3.33 35.68 13.33 7.34 20 4.69 C26.67 4.69 33.33 13.85 40 25.94 C46.67 38.02 53.33 75.73 60 77.19 C66.67 77.19 73.33 42.03 80 34.69 C86.67 33.13 96.67 33.39 100 33.13" />
            </g>
            <g class="oc-chart-line__series">
              <path class="oc-chart-line__area" d="M0 75 C3.33 68.75 13.33 39.58 20 37.5 C26.67 37.5 33.33 61.98 40 62.5 C46.67 62.5 53.33 41.15 60 40.63 C66.67 40.63 73.33 56.77 80 59.38 C86.67 59.38 96.67 56.77 100 56.25 L100 100 L0 100 Z" />
              <path class="oc-chart-line__path" d="M0 75 C3.33 68.75 13.33 39.58 20 37.5 C26.67 37.5 33.33 61.98 40 62.5 C46.67 62.5 53.33 41.15 60 40.63 C66.67 40.63 73.33 56.77 80 59.38 C86.67 59.38 96.67 56.77 100 56.25" />
            </g>
          </svg>
          <ul class="oc-chart-line__cols" style="--n:6" aria-label="Visitors per month">
            <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="January: Desktop 186, Mobile 80"><i class="oc-chart-line__dot" style="--y:58.13%"></i><i class="oc-chart-line__dot" style="--y:25%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>January</strong><span class="oc-chart-line__row">Desktop<b>186</b></span><span class="oc-chart-line__row">Mobile<b>80</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="February: Desktop 305, Mobile 200"><i class="oc-chart-line__dot" style="--y:95.31%"></i><i class="oc-chart-line__dot" style="--y:62.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>February</strong><span class="oc-chart-line__row">Desktop<b>305</b></span><span class="oc-chart-line__row">Mobile<b>200</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="March: Desktop 237, Mobile 120"><i class="oc-chart-line__dot" style="--y:74.06%"></i><i class="oc-chart-line__dot" style="--y:37.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>March</strong><span class="oc-chart-line__row">Desktop<b>237</b></span><span class="oc-chart-line__row">Mobile<b>120</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="April: Desktop 73, Mobile 190"><i class="oc-chart-line__dot" style="--y:22.81%"></i><i class="oc-chart-line__dot" style="--y:59.38%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>April</strong><span class="oc-chart-line__row">Desktop<b>73</b></span><span class="oc-chart-line__row">Mobile<b>190</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:4" tabindex="0" aria-label="May: Desktop 209, Mobile 130"><i class="oc-chart-line__dot" style="--y:65.31%"></i><i class="oc-chart-line__dot" style="--y:40.63%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>May</strong><span class="oc-chart-line__row">Desktop<b>209</b></span><span class="oc-chart-line__row">Mobile<b>130</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:5" tabindex="0" aria-label="June: Desktop 214, Mobile 140"><i class="oc-chart-line__dot" style="--y:66.88%"></i><i class="oc-chart-line__dot" style="--y:43.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>June</strong><span class="oc-chart-line__row">Desktop<b>214</b></span><span class="oc-chart-line__row">Mobile<b>140</b></span></span></li>
          </ul>
        </div>
        <ol class="oc-chart-line__x" aria-hidden="true"><li>Jan</li><li>Feb</li><li>Mar</li><li>Apr</li><li>May</li><li>Jun</li></ol>
      </div>
      <ul class="oc-chart-legend"><li><span class="oc-chart-swatch"></span>Desktop</li><li><span class="oc-chart-swatch"></span>Mobile</li></ul>
    </figure>
    """
}
```

### Area chart

Add `--area` to fill under each line. The second series is dashed (`.oc-chart-line__path--dashed`) to compare with last year; five gridline rows via `--oc-chart-line-rows`.

#### Area chart

HTML:

```html
<figure class="oc-chart-line oc-chart-line--area max-inline-size-40">
  <figcaption class="oc-chart-line__head">
    <span class="oc-chart-line__title">Revenue per month</span>
    <span class="oc-chart-line__value">€ 24.0k</span>
  </figcaption>
  <div class="oc-chart-line__body">
    <ul class="oc-chart-line__y" aria-hidden="true"><li>25k</li><li>20k</li><li>15k</li><li>10k</li><li>5k</li><li>0</li></ul>
    <div class="oc-chart-line__plot" style="--oc-chart-line-rows:5">
      <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <g class="oc-chart-line__series">
          <path class="oc-chart-line__area" d="M0 50.4 C2.38 49.27 9.52 44.13 14.29 43.6 C19.05 43.6 23.81 47.2 28.57 47.2 C33.33 45.4 38.1 36.6 42.86 32.8 C47.62 29 52.38 24.93 57.14 24.4 C61.9 24.4 66.67 29.6 71.43 29.6 C76.19 28 80.95 19.07 85.71 14.8 C90.48 10.53 97.62 5.8 100 4 L100 100 L0 100 Z" />
          <path class="oc-chart-line__path" d="M0 50.4 C2.38 49.27 9.52 44.13 14.29 43.6 C19.05 43.6 23.81 47.2 28.57 47.2 C33.33 45.4 38.1 36.6 42.86 32.8 C47.62 29 52.38 24.93 57.14 24.4 C61.9 24.4 66.67 29.6 71.43 29.6 C76.19 28 80.95 19.07 85.71 14.8 C90.48 10.53 97.62 5.8 100 4" />
        </g>
        <g class="oc-chart-line__series">
          <path class="oc-chart-line__area" d="M0 67.6 C2.38 67 9.52 65.53 14.29 64 C19.05 62.47 23.81 58.93 28.57 58.4 C33.33 58.4 38.1 60.8 42.86 60.8 C47.62 60.27 52.38 57.27 57.14 55.2 C61.9 53.13 66.67 49 71.43 48.4 C76.19 48.4 80.95 51.6 85.71 51.6 C90.48 50.47 97.62 43.27 100 41.6 L100 100 L0 100 Z" />
          <path class="oc-chart-line__path oc-chart-line__path--dashed" d="M0 67.6 C2.38 67 9.52 65.53 14.29 64 C19.05 62.47 23.81 58.93 28.57 58.4 C33.33 58.4 38.1 60.8 42.86 60.8 C47.62 60.27 52.38 57.27 57.14 55.2 C61.9 53.13 66.67 49 71.43 48.4 C76.19 48.4 80.95 51.6 85.71 51.6 C90.48 50.47 97.62 43.27 100 41.6" />
        </g>
      </svg>
      <ul class="oc-chart-line__cols" style="--n:8" aria-label="Data points">
        <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="March: 2026 € 12.4k, 2025 € 8.1k"><i class="oc-chart-line__dot" style="--y:49.6%"></i><i class="oc-chart-line__dot" style="--y:32.4%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>March</strong><span class="oc-chart-line__row">2026<b>€ 12.4k</b></span><span class="oc-chart-line__row">2025<b>€ 8.1k</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="April: 2026 € 14.1k, 2025 € 9k"><i class="oc-chart-line__dot" style="--y:56.4%"></i><i class="oc-chart-line__dot" style="--y:36%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>April</strong><span class="oc-chart-line__row">2026<b>€ 14.1k</b></span><span class="oc-chart-line__row">2025<b>€ 9k</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="May: 2026 € 13.2k, 2025 € 10.4k"><i class="oc-chart-line__dot" style="--y:52.8%"></i><i class="oc-chart-line__dot" style="--y:41.6%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>May</strong><span class="oc-chart-line__row">2026<b>€ 13.2k</b></span><span class="oc-chart-line__row">2025<b>€ 10.4k</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="June: 2026 € 16.8k, 2025 € 9.8k"><i class="oc-chart-line__dot" style="--y:67.2%"></i><i class="oc-chart-line__dot" style="--y:39.2%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>June</strong><span class="oc-chart-line__row">2026<b>€ 16.8k</b></span><span class="oc-chart-line__row">2025<b>€ 9.8k</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:4" tabindex="0" aria-label="July: 2026 € 18.9k, 2025 € 11.2k"><i class="oc-chart-line__dot" style="--y:75.6%"></i><i class="oc-chart-line__dot" style="--y:44.8%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>July</strong><span class="oc-chart-line__row">2026<b>€ 18.9k</b></span><span class="oc-chart-line__row">2025<b>€ 11.2k</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:5" tabindex="0" aria-label="August: 2026 € 17.6k, 2025 € 12.9k"><i class="oc-chart-line__dot" style="--y:70.4%"></i><i class="oc-chart-line__dot" style="--y:51.6%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>August</strong><span class="oc-chart-line__row">2026<b>€ 17.6k</b></span><span class="oc-chart-line__row">2025<b>€ 12.9k</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:6" tabindex="0" aria-label="September: 2026 € 21.3k, 2025 € 12.1k"><i class="oc-chart-line__dot" style="--y:85.2%"></i><i class="oc-chart-line__dot" style="--y:48.4%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>September</strong><span class="oc-chart-line__row">2026<b>€ 21.3k</b></span><span class="oc-chart-line__row">2025<b>€ 12.1k</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:7" tabindex="0" aria-label="October: 2026 € 24k, 2025 € 14.6k"><i class="oc-chart-line__dot" style="--y:96%"></i><i class="oc-chart-line__dot" style="--y:58.4%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>October</strong><span class="oc-chart-line__row">2026<b>€ 24k</b></span><span class="oc-chart-line__row">2025<b>€ 14.6k</b></span></span></li>
      </ul>
    </div>
    <ol class="oc-chart-line__x" aria-hidden="true"><li>Mar</li><li>Apr</li><li>May</li><li>Jun</li><li>Jul</li><li>Aug</li><li>Sep</li><li>Oct</li></ol>
  </div>
  <ul class="oc-chart-legend"><li><span class="oc-chart-swatch"></span>2026</li><li><span class="oc-chart-swatch"></span>2025</li></ul>
</figure>
```

React:

```tsx
import { ChartLine } from "@birdycom/omniaui-react";

// Values in thousands of euro.
const series = [
  { name: "2026", values: [12.4, 14.1, 13.2, 16.8, 18.9, 17.6, 21.3, 24] },
  { name: "2025", values: [8.1, 9, 10.4, 9.8, 11.2, 12.9, 12.1, 14.6], dashed: true },
];

export function Example() {
  return (
    <ChartLine
      variant="area"
      title="Revenue per month"
      value="€ 24.0k"
      series={series}
      labels={["March", "April", "May", "June", "July", "August", "September", "October"]}
      xLabels={["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"]}
      max={25}
      rows={5}
      dots={false}
      label="Data points"
      format={(v) => `€ ${v}k`}
      className="max-inline-size-40"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcChartLine } from '@birdycom/omniaui-vue'

// Values in thousands of euro.
const series = [
  { name: '2026', values: [12.4, 14.1, 13.2, 16.8, 18.9, 17.6, 21.3, 24] },
  { name: '2025', values: [8.1, 9, 10.4, 9.8, 11.2, 12.9, 12.1, 14.6], dashed: true },
]
const labels = ['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October']
const xLabels = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']
</script>

<template>
  <OcChartLine
    variant="area"
    title="Revenue per month"
    value="€ 24.0k"
    :series="series"
    :labels="labels"
    :x-labels="xLabels"
    :max="25"
    :rows="5"
    :dots="false"
    label="Data points"
    class="max-inline-size-40"
  />
</template>
```

Blade:

```blade
{{-- Values in thousands of euro --}}
<x-oc::chart-line
    variant="area"
    title="Revenue per month"
    value="€ 24.0k"
    :series="[
        ['name' => '2026', 'values' => [12.4, 14.1, 13.2, 16.8, 18.9, 17.6, 21.3, 24]],
        ['name' => '2025', 'values' => [8.1, 9, 10.4, 9.8, 11.2, 12.9, 12.1, 14.6], 'dashed' => true],
    ]"
    :labels="['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October']"
    :x-labels="['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']"
    :max="25"
    :rows="5"
    :dots="false"
    label="Data points"
    class="max-inline-size-40"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RevenueChart extends Component
{
    public function render()
    {
        return view('livewire.revenue-chart');
    }
}

{{-- resources/views/livewire/revenue-chart.blade.php --}}
<div>
    <x-oc::chart-line
        variant="area"
        title="Revenue per month"
        value="€ 24.0k"
        :series="[
            ['name' => '2026', 'values' => [12.4, 14.1, 13.2, 16.8, 18.9, 17.6, 21.3, 24]],
            ['name' => '2025', 'values' => [8.1, 9, 10.4, 9.8, 11.2, 12.9, 12.1, 14.6], 'dashed' => true],
        ]"
        :labels="['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October']"
        :x-labels="['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']"
        :max="25"
        :rows="5"
        :dots="false"
        label="Data points"
        class="max-inline-size-40"
    />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="oc-chart-line oc-chart-line--area max-inline-size-40">
      <figcaption class="oc-chart-line__head">
        <span class="oc-chart-line__title">Revenue per month</span>
        <span class="oc-chart-line__value">€ 24.0k</span>
      </figcaption>
      <div class="oc-chart-line__body">
        <ul class="oc-chart-line__y" aria-hidden="true"><li>25k</li><li>20k</li><li>15k</li><li>10k</li><li>5k</li><li>0</li></ul>
        <div class="oc-chart-line__plot" style="--oc-chart-line-rows:5">
          <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <g class="oc-chart-line__series">
              <path class="oc-chart-line__area" d="M0 50.4 C2.38 49.27 9.52 44.13 14.29 43.6 C19.05 43.6 23.81 47.2 28.57 47.2 C33.33 45.4 38.1 36.6 42.86 32.8 C47.62 29 52.38 24.93 57.14 24.4 C61.9 24.4 66.67 29.6 71.43 29.6 C76.19 28 80.95 19.07 85.71 14.8 C90.48 10.53 97.62 5.8 100 4 L100 100 L0 100 Z" />
              <path class="oc-chart-line__path" d="M0 50.4 C2.38 49.27 9.52 44.13 14.29 43.6 C19.05 43.6 23.81 47.2 28.57 47.2 C33.33 45.4 38.1 36.6 42.86 32.8 C47.62 29 52.38 24.93 57.14 24.4 C61.9 24.4 66.67 29.6 71.43 29.6 C76.19 28 80.95 19.07 85.71 14.8 C90.48 10.53 97.62 5.8 100 4" />
            </g>
            <g class="oc-chart-line__series">
              <path class="oc-chart-line__area" d="M0 67.6 C2.38 67 9.52 65.53 14.29 64 C19.05 62.47 23.81 58.93 28.57 58.4 C33.33 58.4 38.1 60.8 42.86 60.8 C47.62 60.27 52.38 57.27 57.14 55.2 C61.9 53.13 66.67 49 71.43 48.4 C76.19 48.4 80.95 51.6 85.71 51.6 C90.48 50.47 97.62 43.27 100 41.6 L100 100 L0 100 Z" />
              <path class="oc-chart-line__path oc-chart-line__path--dashed" d="M0 67.6 C2.38 67 9.52 65.53 14.29 64 C19.05 62.47 23.81 58.93 28.57 58.4 C33.33 58.4 38.1 60.8 42.86 60.8 C47.62 60.27 52.38 57.27 57.14 55.2 C61.9 53.13 66.67 49 71.43 48.4 C76.19 48.4 80.95 51.6 85.71 51.6 C90.48 50.47 97.62 43.27 100 41.6" />
            </g>
          </svg>
          <ul class="oc-chart-line__cols" style="--n:8" aria-label="Data points">
            <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="March: 2026 € 12.4k, 2025 € 8.1k"><i class="oc-chart-line__dot" style="--y:49.6%"></i><i class="oc-chart-line__dot" style="--y:32.4%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>March</strong><span class="oc-chart-line__row">2026<b>€ 12.4k</b></span><span class="oc-chart-line__row">2025<b>€ 8.1k</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="April: 2026 € 14.1k, 2025 € 9k"><i class="oc-chart-line__dot" style="--y:56.4%"></i><i class="oc-chart-line__dot" style="--y:36%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>April</strong><span class="oc-chart-line__row">2026<b>€ 14.1k</b></span><span class="oc-chart-line__row">2025<b>€ 9k</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="May: 2026 € 13.2k, 2025 € 10.4k"><i class="oc-chart-line__dot" style="--y:52.8%"></i><i class="oc-chart-line__dot" style="--y:41.6%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>May</strong><span class="oc-chart-line__row">2026<b>€ 13.2k</b></span><span class="oc-chart-line__row">2025<b>€ 10.4k</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="June: 2026 € 16.8k, 2025 € 9.8k"><i class="oc-chart-line__dot" style="--y:67.2%"></i><i class="oc-chart-line__dot" style="--y:39.2%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>June</strong><span class="oc-chart-line__row">2026<b>€ 16.8k</b></span><span class="oc-chart-line__row">2025<b>€ 9.8k</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:4" tabindex="0" aria-label="July: 2026 € 18.9k, 2025 € 11.2k"><i class="oc-chart-line__dot" style="--y:75.6%"></i><i class="oc-chart-line__dot" style="--y:44.8%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>July</strong><span class="oc-chart-line__row">2026<b>€ 18.9k</b></span><span class="oc-chart-line__row">2025<b>€ 11.2k</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:5" tabindex="0" aria-label="August: 2026 € 17.6k, 2025 € 12.9k"><i class="oc-chart-line__dot" style="--y:70.4%"></i><i class="oc-chart-line__dot" style="--y:51.6%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>August</strong><span class="oc-chart-line__row">2026<b>€ 17.6k</b></span><span class="oc-chart-line__row">2025<b>€ 12.9k</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:6" tabindex="0" aria-label="September: 2026 € 21.3k, 2025 € 12.1k"><i class="oc-chart-line__dot" style="--y:85.2%"></i><i class="oc-chart-line__dot" style="--y:48.4%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>September</strong><span class="oc-chart-line__row">2026<b>€ 21.3k</b></span><span class="oc-chart-line__row">2025<b>€ 12.1k</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:7" tabindex="0" aria-label="October: 2026 € 24k, 2025 € 14.6k"><i class="oc-chart-line__dot" style="--y:96%"></i><i class="oc-chart-line__dot" style="--y:58.4%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>October</strong><span class="oc-chart-line__row">2026<b>€ 24k</b></span><span class="oc-chart-line__row">2025<b>€ 14.6k</b></span></span></li>
          </ul>
        </div>
        <ol class="oc-chart-line__x" aria-hidden="true"><li>Mar</li><li>Apr</li><li>May</li><li>Jun</li><li>Jul</li><li>Aug</li><li>Sep</li><li>Oct</li></ol>
      </div>
      <ul class="oc-chart-legend"><li><span class="oc-chart-swatch"></span>2026</li><li><span class="oc-chart-swatch"></span>2025</li></ul>
    </figure>
    """
}
```

### Sparkline

`--spark` drops the axes, the grid and the legend and stays inside a narrow stat card or a table cell. The tooltip opens above the line.

#### Sparkline

HTML:

```html
<div class="oc-card oc-card--py-1 oc-card--px-1.25 inline-size-full max-inline-size-xs">
  <figure class="oc-chart-line oc-chart-line--spark oc-chart-line--area">
    <figcaption class="oc-chart-line__head"><span class="oc-chart-line__sub">Weekly sign-ups</span><span class="oc-chart-line__value">74</span></figcaption>
    <div class="oc-chart-line__body">
      <div class="oc-chart-line__plot">
        <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <g class="oc-chart-line__series">
            <path class="oc-chart-line__area" d="M0 47.5 C1.85 46.25 7.41 40.63 11.11 40 C14.81 40 18.52 43.75 22.22 43.75 C25.93 43.13 29.63 38.96 33.33 36.25 C37.04 33.54 40.74 28.33 44.44 27.5 C48.15 27.5 51.85 31.25 55.56 31.25 C59.26 30.21 62.96 22.5 66.67 21.25 C70.37 21.25 74.07 23.75 77.78 23.75 C81.48 22.29 85.19 15.21 88.89 12.5 C92.59 9.79 98.15 8.33 100 7.5 L100 100 L0 100 Z" />
            <path class="oc-chart-line__path" d="M0 47.5 C1.85 46.25 7.41 40.63 11.11 40 C14.81 40 18.52 43.75 22.22 43.75 C25.93 43.13 29.63 38.96 33.33 36.25 C37.04 33.54 40.74 28.33 44.44 27.5 C48.15 27.5 51.85 31.25 55.56 31.25 C59.26 30.21 62.96 22.5 66.67 21.25 C70.37 21.25 74.07 23.75 77.78 23.75 C81.48 22.29 85.19 15.21 88.89 12.5 C92.59 9.79 98.15 8.33 100 7.5" />
          </g>
        </svg>
      <ul class="oc-chart-line__cols" style="--n:10" aria-label="Data points">
        <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="Week 34: Sign-ups 42"><i class="oc-chart-line__dot" style="--y:52.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 34</strong><span class="oc-chart-line__row">Sign-ups<b>42</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="Week 35: Sign-ups 48"><i class="oc-chart-line__dot" style="--y:60%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 35</strong><span class="oc-chart-line__row">Sign-ups<b>48</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="Week 36: Sign-ups 45"><i class="oc-chart-line__dot" style="--y:56.25%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 36</strong><span class="oc-chart-line__row">Sign-ups<b>45</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="Week 37: Sign-ups 51"><i class="oc-chart-line__dot" style="--y:63.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 37</strong><span class="oc-chart-line__row">Sign-ups<b>51</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:4" tabindex="0" aria-label="Week 38: Sign-ups 58"><i class="oc-chart-line__dot" style="--y:72.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 38</strong><span class="oc-chart-line__row">Sign-ups<b>58</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:5" tabindex="0" aria-label="Week 39: Sign-ups 55"><i class="oc-chart-line__dot" style="--y:68.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 39</strong><span class="oc-chart-line__row">Sign-ups<b>55</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:6" tabindex="0" aria-label="Week 40: Sign-ups 63"><i class="oc-chart-line__dot" style="--y:78.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 40</strong><span class="oc-chart-line__row">Sign-ups<b>63</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:7" tabindex="0" aria-label="Week 41: Sign-ups 61"><i class="oc-chart-line__dot" style="--y:76.25%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 41</strong><span class="oc-chart-line__row">Sign-ups<b>61</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:8" tabindex="0" aria-label="Week 42: Sign-ups 70"><i class="oc-chart-line__dot" style="--y:87.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 42</strong><span class="oc-chart-line__row">Sign-ups<b>70</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:9" tabindex="0" aria-label="Week 43: Sign-ups 74"><i class="oc-chart-line__dot" style="--y:92.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 43</strong><span class="oc-chart-line__row">Sign-ups<b>74</b></span></span></li>
      </ul>
      </div>
    </div>
  </figure>
</div>
```

React:

```tsx
import { Card, ChartLine } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Card className="pv-1 ph-1.2 inline-size-full max-inline-size-xs">
      <ChartLine
        variant="spark"
        className="oc-chart-line--area"
        sub="Weekly sign-ups"
        value="74"
        series={[{ name: "Sign-ups", values: [42, 48, 45, 51, 58, 55, 63, 61, 70, 74] }]}
        labels={["Week 34", "Week 35", "Week 36", "Week 37", "Week 38", "Week 39", "Week 40", "Week 41", "Week 42", "Week 43"]}
        max={80}
        dots={false}
        label="Data points"
      />
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard, OcChartLine } from '@birdycom/omniaui-vue'

const series = [{ name: 'Sign-ups', values: [42, 48, 45, 51, 58, 55, 63, 61, 70, 74] }]
const labels = ['Week 34', 'Week 35', 'Week 36', 'Week 37', 'Week 38', 'Week 39', 'Week 40', 'Week 41', 'Week 42', 'Week 43']
</script>

<template>
  <OcCard class="oc-card--py-1 oc-card--px-1.25 inline-size-full max-inline-size-xs">
    <OcChartLine
      variant="spark"
      class="oc-chart-line--area"
      sub="Weekly sign-ups"
      value="74"
      :series="series"
      :labels="labels"
      :max="80"
      :dots="false"
      label="Data points"
    />
  </OcCard>
</template>
```

Blade:

```blade
<x-oc::card class="oc-card--py-1 oc-card--px-1.25 inline-size-full max-inline-size-xs">
    <x-oc::chart-line
        variant="spark"
        class="oc-chart-line--area"
        sub="Weekly sign-ups"
        value="74"
        :series="[['name' => 'Sign-ups', 'values' => [42, 48, 45, 51, 58, 55, 63, 61, 70, 74]]]"
        :labels="['Week 34', 'Week 35', 'Week 36', 'Week 37', 'Week 38', 'Week 39', 'Week 40', 'Week 41', 'Week 42', 'Week 43']"
        :max="80"
        :dots="false"
        label="Data points"
    />
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SignupSparkline extends Component
{
    public function render()
    {
        return view('livewire.signup-sparkline');
    }
}

{{-- resources/views/livewire/signup-sparkline.blade.php --}}
<div>
    <x-oc::card class="oc-card--py-1 oc-card--px-1.25 inline-size-full max-inline-size-xs">
        <x-oc::chart-line
            variant="spark"
            class="oc-chart-line--area"
            sub="Weekly sign-ups"
            value="74"
            :series="[['name' => 'Sign-ups', 'values' => [42, 48, 45, 51, 58, 55, 63, 61, 70, 74]]]"
            :labels="['Week 34', 'Week 35', 'Week 36', 'Week 37', 'Week 38', 'Week 39', 'Week 40', 'Week 41', 'Week 42', 'Week 43']"
            :max="80"
            :dots="false"
            label="Data points"
        />
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card oc-card--py-1 oc-card--px-1.25 inline-size-full max-inline-size-xs">
      <figure class="oc-chart-line oc-chart-line--spark oc-chart-line--area">
        <figcaption class="oc-chart-line__head"><span class="oc-chart-line__sub">Weekly sign-ups</span><span class="oc-chart-line__value">74</span></figcaption>
        <div class="oc-chart-line__body">
          <div class="oc-chart-line__plot">
            <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <g class="oc-chart-line__series">
                <path class="oc-chart-line__area" d="M0 47.5 C1.85 46.25 7.41 40.63 11.11 40 C14.81 40 18.52 43.75 22.22 43.75 C25.93 43.13 29.63 38.96 33.33 36.25 C37.04 33.54 40.74 28.33 44.44 27.5 C48.15 27.5 51.85 31.25 55.56 31.25 C59.26 30.21 62.96 22.5 66.67 21.25 C70.37 21.25 74.07 23.75 77.78 23.75 C81.48 22.29 85.19 15.21 88.89 12.5 C92.59 9.79 98.15 8.33 100 7.5 L100 100 L0 100 Z" />
                <path class="oc-chart-line__path" d="M0 47.5 C1.85 46.25 7.41 40.63 11.11 40 C14.81 40 18.52 43.75 22.22 43.75 C25.93 43.13 29.63 38.96 33.33 36.25 C37.04 33.54 40.74 28.33 44.44 27.5 C48.15 27.5 51.85 31.25 55.56 31.25 C59.26 30.21 62.96 22.5 66.67 21.25 C70.37 21.25 74.07 23.75 77.78 23.75 C81.48 22.29 85.19 15.21 88.89 12.5 C92.59 9.79 98.15 8.33 100 7.5" />
              </g>
            </svg>
          <ul class="oc-chart-line__cols" style="--n:10" aria-label="Data points">
            <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="Week 34: Sign-ups 42"><i class="oc-chart-line__dot" style="--y:52.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 34</strong><span class="oc-chart-line__row">Sign-ups<b>42</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="Week 35: Sign-ups 48"><i class="oc-chart-line__dot" style="--y:60%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 35</strong><span class="oc-chart-line__row">Sign-ups<b>48</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="Week 36: Sign-ups 45"><i class="oc-chart-line__dot" style="--y:56.25%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 36</strong><span class="oc-chart-line__row">Sign-ups<b>45</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="Week 37: Sign-ups 51"><i class="oc-chart-line__dot" style="--y:63.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 37</strong><span class="oc-chart-line__row">Sign-ups<b>51</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:4" tabindex="0" aria-label="Week 38: Sign-ups 58"><i class="oc-chart-line__dot" style="--y:72.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 38</strong><span class="oc-chart-line__row">Sign-ups<b>58</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:5" tabindex="0" aria-label="Week 39: Sign-ups 55"><i class="oc-chart-line__dot" style="--y:68.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 39</strong><span class="oc-chart-line__row">Sign-ups<b>55</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:6" tabindex="0" aria-label="Week 40: Sign-ups 63"><i class="oc-chart-line__dot" style="--y:78.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 40</strong><span class="oc-chart-line__row">Sign-ups<b>63</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:7" tabindex="0" aria-label="Week 41: Sign-ups 61"><i class="oc-chart-line__dot" style="--y:76.25%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 41</strong><span class="oc-chart-line__row">Sign-ups<b>61</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:8" tabindex="0" aria-label="Week 42: Sign-ups 70"><i class="oc-chart-line__dot" style="--y:87.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 42</strong><span class="oc-chart-line__row">Sign-ups<b>70</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:9" tabindex="0" aria-label="Week 43: Sign-ups 74"><i class="oc-chart-line__dot" style="--y:92.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>Week 43</strong><span class="oc-chart-line__row">Sign-ups<b>74</b></span></span></li>
          </ul>
          </div>
        </div>
      </figure>
    </div>
    """
}
```

### Charts side by side: one axis width

The y axis is as wide as its labels, so a chart that reads "80" starts its plot further left than one that reads "12,000". Give both the same width with `--oc-chart-line-axis-width` (on the charts or on a parent, such as the row of a dashboard) and the plots, gridlines and x labels line up. React and Vue `axisWidth` / `axis-width`, Blade `axis-width`: a number is pixels, a string any CSS length. Pick a width that fits the longest label. In an `.oc-card-grid--subgrid` the heads share a row as well, so a sub line on two lines does not push one plot down.

#### Line chart - axis width

HTML:

```html
<div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-16 oc-chart-line--axis-3">
  <figure class="oc-chart-line oc-chart-line--dots">
    <figcaption class="oc-chart-line__head">
      <span class="oc-chart-line__title">Orders</span>
      <span class="oc-chart-line__sub">Per quarter</span>
    </figcaption>
    <div class="oc-chart-line__body">
      <ul class="oc-chart-line__y" aria-hidden="true">
        <li>80</li>
        <li>60</li>
        <li>40</li>
        <li>20</li>
        <li>0</li>
      </ul>
      <div class="oc-chart-line__plot">
        <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g class="oc-chart-line__series"><path class="oc-chart-line__area" d="M0 50 C5.56 44.79 22.22 21.25 33.33 18.75 C44.44 18.75 55.56 35 66.67 35 C77.78 33.13 94.44 12.08 100 7.5 L100 100 L0 100 Z"></path><path class="oc-chart-line__path" d="M0 50 C5.56 44.79 22.22 21.25 33.33 18.75 C44.44 18.75 55.56 35 66.67 35 C77.78 33.13 94.44 12.08 100 7.5"></path></g></svg>
        <ul class="oc-chart-line__cols" style="--n:4" aria-label="Orders per quarter">
          <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="Q1: Orders 40">
            <i class="oc-chart-line__dot" style="--y:50%"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong>Q1</strong>
              <span class="oc-chart-line__row">Orders<b>40</b></span>
            </span>
          </li>
          <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="Q2: Orders 65">
            <i class="oc-chart-line__dot" style="--y:81.25%"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong>Q2</strong>
              <span class="oc-chart-line__row">Orders<b>65</b></span>
            </span>
          </li>
          <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="Q3: Orders 52">
            <i class="oc-chart-line__dot" style="--y:65%"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong>Q3</strong>
              <span class="oc-chart-line__row">Orders<b>52</b></span>
            </span>
          </li>
          <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="Q4: Orders 74">
            <i class="oc-chart-line__dot" style="--y:92.5%"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong>Q4</strong>
              <span class="oc-chart-line__row">Orders<b>74</b></span>
            </span>
          </li>
        </ul>
      </div>
      <ol class="oc-chart-line__x" aria-hidden="true">
        <li>Q1</li>
        <li>Q2</li>
        <li>Q3</li>
        <li>Q4</li>
      </ol>
    </div>
  </figure>
  <figure class="oc-chart-line oc-chart-line--dots">
    <figcaption class="oc-chart-line__head">
      <span class="oc-chart-line__title">Revenue</span>
      <span class="oc-chart-line__sub">Per quarter, in euro</span>
    </figcaption>
    <div class="oc-chart-line__body">
      <ul class="oc-chart-line__y" aria-hidden="true">
        <li>12,000</li>
        <li>9,000</li>
        <li>6,000</li>
        <li>3,000</li>
        <li>0</li>
      </ul>
      <div class="oc-chart-line__plot">
        <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g class="oc-chart-line__series"><path class="oc-chart-line__area" d="M0 31.67 C5.56 29.72 22.22 25 33.33 20 C44.44 15 55.56 2.78 66.67 1.67 C77.78 1.67 94.44 11.39 100 13.33 L100 100 L0 100 Z"></path><path class="oc-chart-line__path" d="M0 31.67 C5.56 29.72 22.22 25 33.33 20 C44.44 15 55.56 2.78 66.67 1.67 C77.78 1.67 94.44 11.39 100 13.33"></path></g></svg>
        <ul class="oc-chart-line__cols" style="--n:4" aria-label="Revenue per quarter">
          <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="Q1: Revenue 8,200">
            <i class="oc-chart-line__dot" style="--y:68.33%"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong>Q1</strong>
              <span class="oc-chart-line__row">Revenue<b>8,200</b></span>
            </span>
          </li>
          <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="Q2: Revenue 9,600">
            <i class="oc-chart-line__dot" style="--y:80%"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong>Q2</strong>
              <span class="oc-chart-line__row">Revenue<b>9,600</b></span>
            </span>
          </li>
          <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="Q3: Revenue 11,800">
            <i class="oc-chart-line__dot" style="--y:98.33%"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong>Q3</strong>
              <span class="oc-chart-line__row">Revenue<b>11,800</b></span>
            </span>
          </li>
          <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="Q4: Revenue 10,400">
            <i class="oc-chart-line__dot" style="--y:86.67%"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong>Q4</strong>
              <span class="oc-chart-line__row">Revenue<b>10,400</b></span>
            </span>
          </li>
        </ul>
      </div>
      <ol class="oc-chart-line__x" aria-hidden="true">
        <li>Q1</li>
        <li>Q2</li>
        <li>Q3</li>
        <li>Q4</li>
      </ol>
    </div>
  </figure>
</div>
<!-- or on one chart: <figure class="oc-chart-line oc-chart-line--axis-3"> -->
```

React:

```tsx
import { CardGrid, ChartLine } from "@birdycom/omniaui-react";

const quarters = ["Q1", "Q2", "Q3", "Q4"];
const euro = (n: number) => n.toLocaleString("en-US");

export function Example() {
  return (
    <CardGrid min="16rem" subgrid>
      <ChartLine title="Orders" sub="Per quarter" series={[{ name: "Orders", values: [40, 65, 52, 74] }]} labels={quarters} axisWidth="3rem" />
      <ChartLine title="Revenue" sub="Per quarter, in euro" series={[{ name: "Revenue", values: [8200, 9600, 11800, 10400] }]} labels={quarters} format={euro} axisWidth="3rem" />
    </CardGrid>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCardGrid, OcChartLine } from "@birdycom/omniaui-vue";

const quarters = ["Q1", "Q2", "Q3", "Q4"];
</script>

<template>
  <OcCardGrid min="16rem" subgrid>
    <OcChartLine title="Orders" sub="Per quarter" :series="[{ name: 'Orders', values: [40, 65, 52, 74] }]" :labels="quarters" axis-width="3rem" />
    <OcChartLine title="Revenue" sub="Per quarter, in euro" :series="[{ name: 'Revenue', values: [8200, 9600, 11800, 10400] }]" :labels="quarters" axis-width="3rem" />
  </OcCardGrid>
</template>
```

Blade:

```blade
<x-oc::card.grid min="16rem" subgrid>
    <x-oc::chart-line title="Orders" sub="Per quarter" :series="[['name' => 'Orders', 'values' => [40, 65, 52, 74]]]" :labels="['Q1', 'Q2', 'Q3', 'Q4']" axis-width="3rem" />
    <x-oc::chart-line title="Revenue" sub="Per quarter, in euro" :series="[['name' => 'Revenue', 'values' => [8200, 9600, 11800, 10400]]]" :labels="['Q1', 'Q2', 'Q3', 'Q4']" axis-width="3rem" />
</x-oc::card.grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class QuarterCharts extends Component
{
    public array $orders = [40, 65, 52, 74];

    public array $revenue = [8200, 9600, 11800, 10400];

    public function render()
    {
        return view('livewire.quarter-charts');
    }
}

{{-- resources/views/livewire/quarter-charts.blade.php --}}
<div>
    <x-oc::card.grid min="16rem" subgrid>
        <x-oc::chart-line title="Orders" sub="Per quarter" :series="[['name' => 'Orders', 'values' => $orders]]" :labels="['Q1', 'Q2', 'Q3', 'Q4']" axis-width="3rem" />
        <x-oc::chart-line title="Revenue" sub="Per quarter, in euro" :series="[['name' => 'Revenue', 'values' => $revenue]]" :labels="['Q1', 'Q2', 'Q3', 'Q4']" axis-width="3rem" />
    </x-oc::card.grid>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-16 oc-chart-line--axis-3">
      <figure class="oc-chart-line oc-chart-line--dots">
        <figcaption class="oc-chart-line__head">
          <span class="oc-chart-line__title">Orders</span>
          <span class="oc-chart-line__sub">Per quarter</span>
        </figcaption>
        <div class="oc-chart-line__body">
          <ul class="oc-chart-line__y" aria-hidden="true">
            <li>80</li>
            <li>60</li>
            <li>40</li>
            <li>20</li>
            <li>0</li>
          </ul>
          <div class="oc-chart-line__plot">
            <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g class="oc-chart-line__series"><path class="oc-chart-line__area" d="M0 50 C5.56 44.79 22.22 21.25 33.33 18.75 C44.44 18.75 55.56 35 66.67 35 C77.78 33.13 94.44 12.08 100 7.5 L100 100 L0 100 Z"></path><path class="oc-chart-line__path" d="M0 50 C5.56 44.79 22.22 21.25 33.33 18.75 C44.44 18.75 55.56 35 66.67 35 C77.78 33.13 94.44 12.08 100 7.5"></path></g></svg>
            <ul class="oc-chart-line__cols" style="--n:4" aria-label="Orders per quarter">
              <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="Q1: Orders 40">
                <i class="oc-chart-line__dot" style="--y:50%"></i>
                <span class="oc-chart-line__tip" aria-hidden="true">
                  <strong>Q1</strong>
                  <span class="oc-chart-line__row">Orders<b>40</b></span>
                </span>
              </li>
              <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="Q2: Orders 65">
                <i class="oc-chart-line__dot" style="--y:81.25%"></i>
                <span class="oc-chart-line__tip" aria-hidden="true">
                  <strong>Q2</strong>
                  <span class="oc-chart-line__row">Orders<b>65</b></span>
                </span>
              </li>
              <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="Q3: Orders 52">
                <i class="oc-chart-line__dot" style="--y:65%"></i>
                <span class="oc-chart-line__tip" aria-hidden="true">
                  <strong>Q3</strong>
                  <span class="oc-chart-line__row">Orders<b>52</b></span>
                </span>
              </li>
              <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="Q4: Orders 74">
                <i class="oc-chart-line__dot" style="--y:92.5%"></i>
                <span class="oc-chart-line__tip" aria-hidden="true">
                  <strong>Q4</strong>
                  <span class="oc-chart-line__row">Orders<b>74</b></span>
                </span>
              </li>
            </ul>
          </div>
          <ol class="oc-chart-line__x" aria-hidden="true">
            <li>Q1</li>
            <li>Q2</li>
            <li>Q3</li>
            <li>Q4</li>
          </ol>
        </div>
      </figure>
      <figure class="oc-chart-line oc-chart-line--dots">
        <figcaption class="oc-chart-line__head">
          <span class="oc-chart-line__title">Revenue</span>
          <span class="oc-chart-line__sub">Per quarter, in euro</span>
        </figcaption>
        <div class="oc-chart-line__body">
          <ul class="oc-chart-line__y" aria-hidden="true">
            <li>12,000</li>
            <li>9,000</li>
            <li>6,000</li>
            <li>3,000</li>
            <li>0</li>
          </ul>
          <div class="oc-chart-line__plot">
            <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g class="oc-chart-line__series"><path class="oc-chart-line__area" d="M0 31.67 C5.56 29.72 22.22 25 33.33 20 C44.44 15 55.56 2.78 66.67 1.67 C77.78 1.67 94.44 11.39 100 13.33 L100 100 L0 100 Z"></path><path class="oc-chart-line__path" d="M0 31.67 C5.56 29.72 22.22 25 33.33 20 C44.44 15 55.56 2.78 66.67 1.67 C77.78 1.67 94.44 11.39 100 13.33"></path></g></svg>
            <ul class="oc-chart-line__cols" style="--n:4" aria-label="Revenue per quarter">
              <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="Q1: Revenue 8,200">
                <i class="oc-chart-line__dot" style="--y:68.33%"></i>
                <span class="oc-chart-line__tip" aria-hidden="true">
                  <strong>Q1</strong>
                  <span class="oc-chart-line__row">Revenue<b>8,200</b></span>
                </span>
              </li>
              <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="Q2: Revenue 9,600">
                <i class="oc-chart-line__dot" style="--y:80%"></i>
                <span class="oc-chart-line__tip" aria-hidden="true">
                  <strong>Q2</strong>
                  <span class="oc-chart-line__row">Revenue<b>9,600</b></span>
                </span>
              </li>
              <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="Q3: Revenue 11,800">
                <i class="oc-chart-line__dot" style="--y:98.33%"></i>
                <span class="oc-chart-line__tip" aria-hidden="true">
                  <strong>Q3</strong>
                  <span class="oc-chart-line__row">Revenue<b>11,800</b></span>
                </span>
              </li>
              <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="Q4: Revenue 10,400">
                <i class="oc-chart-line__dot" style="--y:86.67%"></i>
                <span class="oc-chart-line__tip" aria-hidden="true">
                  <strong>Q4</strong>
                  <span class="oc-chart-line__row">Revenue<b>10,400</b></span>
                </span>
              </li>
            </ul>
          </div>
          <ol class="oc-chart-line__x" aria-hidden="true">
            <li>Q1</li>
            <li>Q2</li>
            <li>Q3</li>
            <li>Q4</li>
          </ol>
        </div>
      </figure>
    </div>
    <!-- or on one chart: <figure class="oc-chart-line oc-chart-line--axis-3"> -->
    """
}
```

### Fade and isolate

`oc-chart-line--fade` fades the area under every series to transparent. With `isolate` the legend items are buttons: a click shows only that series (`data-selected="2"`, the others at 8%), a second click shows all again. React and Vue handle the click; in plain HTML or Blade you set `data-selected` and `aria-pressed` yourself. Live data: pass new `series` values each tick (keep the last N points yourself).

#### Line chart - fade and isolate

HTML:

```html
<figure data-selected="2" class="oc-chart-line oc-chart-line--dots oc-chart-line--fade max-inline-size-40">
  <figcaption class="oc-chart-line__head">
    <span class="oc-chart-line__title">Visitors</span>
    <span class="oc-chart-line__sub">January – June 2026</span>
  </figcaption>
  <div class="oc-chart-line__body">
    <ul class="oc-chart-line__y" aria-hidden="true"><li>320</li><li>240</li><li>160</li><li>80</li><li>0</li></ul>
    <div class="oc-chart-line__plot">
      <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <g class="oc-chart-line__series">
          <path class="oc-chart-line__area" d="M0 41.87 C3.33 35.68 13.33 7.34 20 4.69 C26.67 4.69 33.33 13.85 40 25.94 C46.67 38.02 53.33 75.73 60 77.19 C66.67 77.19 73.33 42.03 80 34.69 C86.67 33.13 96.67 33.39 100 33.13 L100 100 L0 100 Z" />
          <path class="oc-chart-line__path" d="M0 41.87 C3.33 35.68 13.33 7.34 20 4.69 C26.67 4.69 33.33 13.85 40 25.94 C46.67 38.02 53.33 75.73 60 77.19 C66.67 77.19 73.33 42.03 80 34.69 C86.67 33.13 96.67 33.39 100 33.13" />
        </g>
        <g class="oc-chart-line__series">
          <path class="oc-chart-line__area" d="M0 75 C3.33 68.75 13.33 39.58 20 37.5 C26.67 37.5 33.33 61.98 40 62.5 C46.67 62.5 53.33 41.15 60 40.63 C66.67 40.63 73.33 56.77 80 59.38 C86.67 59.38 96.67 56.77 100 56.25 L100 100 L0 100 Z" />
          <path class="oc-chart-line__path" d="M0 75 C3.33 68.75 13.33 39.58 20 37.5 C26.67 37.5 33.33 61.98 40 62.5 C46.67 62.5 53.33 41.15 60 40.63 C66.67 40.63 73.33 56.77 80 59.38 C86.67 59.38 96.67 56.77 100 56.25" />
        </g>
      </svg>
      <ul class="oc-chart-line__cols" style="--n:6" aria-label="Visitors per month">
        <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="January: Desktop 186, Mobile 80"><i class="oc-chart-line__dot" style="--y:58.13%"></i><i class="oc-chart-line__dot" style="--y:25%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>January</strong><span class="oc-chart-line__row">Desktop<b>186</b></span><span class="oc-chart-line__row">Mobile<b>80</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="February: Desktop 305, Mobile 200"><i class="oc-chart-line__dot" style="--y:95.31%"></i><i class="oc-chart-line__dot" style="--y:62.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>February</strong><span class="oc-chart-line__row">Desktop<b>305</b></span><span class="oc-chart-line__row">Mobile<b>200</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="March: Desktop 237, Mobile 120"><i class="oc-chart-line__dot" style="--y:74.06%"></i><i class="oc-chart-line__dot" style="--y:37.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>March</strong><span class="oc-chart-line__row">Desktop<b>237</b></span><span class="oc-chart-line__row">Mobile<b>120</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="April: Desktop 73, Mobile 190"><i class="oc-chart-line__dot" style="--y:22.81%"></i><i class="oc-chart-line__dot" style="--y:59.38%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>April</strong><span class="oc-chart-line__row">Desktop<b>73</b></span><span class="oc-chart-line__row">Mobile<b>190</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:4" tabindex="0" aria-label="May: Desktop 209, Mobile 130"><i class="oc-chart-line__dot" style="--y:65.31%"></i><i class="oc-chart-line__dot" style="--y:40.63%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>May</strong><span class="oc-chart-line__row">Desktop<b>209</b></span><span class="oc-chart-line__row">Mobile<b>130</b></span></span></li>
        <li class="oc-chart-line__col" style="--x:5" tabindex="0" aria-label="June: Desktop 214, Mobile 140"><i class="oc-chart-line__dot" style="--y:66.88%"></i><i class="oc-chart-line__dot" style="--y:43.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>June</strong><span class="oc-chart-line__row">Desktop<b>214</b></span><span class="oc-chart-line__row">Mobile<b>140</b></span></span></li>
      </ul>
    </div>
    <ol class="oc-chart-line__x" aria-hidden="true"><li>Jan</li><li>Feb</li><li>Mar</li><li>Apr</li><li>May</li><li>Jun</li></ol>
  </div>
  <ul class="oc-chart-legend">
    <li><button type="button" aria-pressed="false"><span class="oc-chart-swatch"></span>Desktop</button></li>
    <li><button type="button" aria-pressed="true"><span class="oc-chart-swatch"></span>Mobile</button></li>
  </ul>
</figure>
```

React:

```tsx
import { ChartLine } from "@birdycom/omniaui-react";

const series = [
  { name: "Desktop", values: [186, 305, 237, 73, 209, 214] },
  { name: "Mobile", values: [80, 200, 120, 190, 130, 140] },
];

// Click a legend item to show only that series; `selected` / `onSelectedChange` make it controlled.
export function Example() {
  return <ChartLine title="Visitors" series={series} labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]} fade isolate defaultSelected={1} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcChartLine } from '@birdycom/omniaui-vue'

const series = [
  { name: 'Desktop', values: [186, 305, 237, 73, 209, 214] },
  { name: 'Mobile', values: [80, 200, 120, 190, 130, 140] },
]
const selected = ref<number | null>(1)
</script>

<template>
  <OcChartLine title="Visitors" :series="series" :labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']" fade isolate v-model:selected="selected" />
</template>
```

Blade:

```blade
<x-oc::chart-line title="Visitors" fade :selected="1"
    :series="[['name' => 'Desktop', 'values' => [186, 305, 237, 73, 209, 214]], ['name' => 'Mobile', 'values' => [80, 200, 120, 190, 130, 140]]]"
    :labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']" />
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure data-selected="2" class="oc-chart-line oc-chart-line--dots oc-chart-line--fade max-inline-size-40">
      <figcaption class="oc-chart-line__head">
        <span class="oc-chart-line__title">Visitors</span>
        <span class="oc-chart-line__sub">January – June 2026</span>
      </figcaption>
      <div class="oc-chart-line__body">
        <ul class="oc-chart-line__y" aria-hidden="true"><li>320</li><li>240</li><li>160</li><li>80</li><li>0</li></ul>
        <div class="oc-chart-line__plot">
          <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <g class="oc-chart-line__series">
              <path class="oc-chart-line__area" d="M0 41.87 C3.33 35.68 13.33 7.34 20 4.69 C26.67 4.69 33.33 13.85 40 25.94 C46.67 38.02 53.33 75.73 60 77.19 C66.67 77.19 73.33 42.03 80 34.69 C86.67 33.13 96.67 33.39 100 33.13 L100 100 L0 100 Z" />
              <path class="oc-chart-line__path" d="M0 41.87 C3.33 35.68 13.33 7.34 20 4.69 C26.67 4.69 33.33 13.85 40 25.94 C46.67 38.02 53.33 75.73 60 77.19 C66.67 77.19 73.33 42.03 80 34.69 C86.67 33.13 96.67 33.39 100 33.13" />
            </g>
            <g class="oc-chart-line__series">
              <path class="oc-chart-line__area" d="M0 75 C3.33 68.75 13.33 39.58 20 37.5 C26.67 37.5 33.33 61.98 40 62.5 C46.67 62.5 53.33 41.15 60 40.63 C66.67 40.63 73.33 56.77 80 59.38 C86.67 59.38 96.67 56.77 100 56.25 L100 100 L0 100 Z" />
              <path class="oc-chart-line__path" d="M0 75 C3.33 68.75 13.33 39.58 20 37.5 C26.67 37.5 33.33 61.98 40 62.5 C46.67 62.5 53.33 41.15 60 40.63 C66.67 40.63 73.33 56.77 80 59.38 C86.67 59.38 96.67 56.77 100 56.25" />
            </g>
          </svg>
          <ul class="oc-chart-line__cols" style="--n:6" aria-label="Visitors per month">
            <li class="oc-chart-line__col" style="--x:0" tabindex="0" aria-label="January: Desktop 186, Mobile 80"><i class="oc-chart-line__dot" style="--y:58.13%"></i><i class="oc-chart-line__dot" style="--y:25%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>January</strong><span class="oc-chart-line__row">Desktop<b>186</b></span><span class="oc-chart-line__row">Mobile<b>80</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:1" tabindex="0" aria-label="February: Desktop 305, Mobile 200"><i class="oc-chart-line__dot" style="--y:95.31%"></i><i class="oc-chart-line__dot" style="--y:62.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>February</strong><span class="oc-chart-line__row">Desktop<b>305</b></span><span class="oc-chart-line__row">Mobile<b>200</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:2" tabindex="0" aria-label="March: Desktop 237, Mobile 120"><i class="oc-chart-line__dot" style="--y:74.06%"></i><i class="oc-chart-line__dot" style="--y:37.5%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>March</strong><span class="oc-chart-line__row">Desktop<b>237</b></span><span class="oc-chart-line__row">Mobile<b>120</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:3" tabindex="0" aria-label="April: Desktop 73, Mobile 190"><i class="oc-chart-line__dot" style="--y:22.81%"></i><i class="oc-chart-line__dot" style="--y:59.38%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>April</strong><span class="oc-chart-line__row">Desktop<b>73</b></span><span class="oc-chart-line__row">Mobile<b>190</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:4" tabindex="0" aria-label="May: Desktop 209, Mobile 130"><i class="oc-chart-line__dot" style="--y:65.31%"></i><i class="oc-chart-line__dot" style="--y:40.63%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>May</strong><span class="oc-chart-line__row">Desktop<b>209</b></span><span class="oc-chart-line__row">Mobile<b>130</b></span></span></li>
            <li class="oc-chart-line__col" style="--x:5" tabindex="0" aria-label="June: Desktop 214, Mobile 140"><i class="oc-chart-line__dot" style="--y:66.88%"></i><i class="oc-chart-line__dot" style="--y:43.75%"></i><span class="oc-chart-line__tip" aria-hidden="true"><strong>June</strong><span class="oc-chart-line__row">Desktop<b>214</b></span><span class="oc-chart-line__row">Mobile<b>140</b></span></span></li>
          </ul>
        </div>
        <ol class="oc-chart-line__x" aria-hidden="true"><li>Jan</li><li>Feb</li><li>Mar</li><li>Apr</li><li>May</li><li>Jun</li></ol>
      </div>
      <ul class="oc-chart-legend">
        <li><button type="button" aria-pressed="false"><span class="oc-chart-swatch"></span>Desktop</button></li>
        <li><button type="button" aria-pressed="true"><span class="oc-chart-swatch"></span>Mobile</button></li>
      </ul>
    </figure>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/data-chart-line.css`; the series tokens and the legend come from the [chart](./chart.md) component. The React, Vue and Blade wrappers show only what you pass: without `title`, `sub`, `labels` or `xLabels` that part is left out, and without `series` the plot stays empty.

| Class / attribute | Description |
| --- | --- |
| `figure.oc-chart-line` | Chart; height from `--oc-chart-line-height` (12rem) |
| `--fade` | 0.19.2: a soft fade to transparent under every series (works on line and area) |
| `data-selected="1".."5"` | 0.19.2: on the figure: only that series stays at full strength, the others sit at 8%. Legend items can be `button[aria-pressed]` (React / Vue prop `isolate`, `selected`, `onSelectedChange`) |
| `--area / --dots / --spark` | Filled areas, dots always visible, compact without axes, grid or legend |
| `.oc-chart-line__head / __title / __sub / __value` | Caption row with a title, a sub line and a big number |
| `.oc-chart-line__body / __y / __x` | Grid with the y labels (top to bottom), the plot and the x labels |
| `--oc-chart-line-axis-width` | v0.18.0: width of the y axis column (default: as wide as its labels); on a parent it lines up the plots of charts side by side. Prop `axisWidth` (React, Vue `axis-width`, Blade `axis-width`) |
| `.oc-chart-line__plot` + `--oc-chart-line-rows` | Plot with gridlines (4 rows by default) |
| `svg.oc-chart-line__svg > g.oc-chart-line__series` | One group per series, colored by position |
| `path.oc-chart-line__path (--dashed) / __area` | The line and the closed area under it |
| `ul.oc-chart-line__cols` + `--n` | Hover layer; `--n` is the number of points |
| `li.oc-chart-line__col` + `--x` | One point (index); `tabindex="0"` and an `aria-label` |
| `i.oc-chart-line__dot` + `--y` | Dot per series at value / max |
| `.oc-chart-line__tip > strong + .oc-chart-line__row > b` | Tooltip: label, one row per series with its value |

### Platform features used

| Feature | Role |
| --- | --- |
| `vector-effect: non-scaling-stroke` | Even line width in a stretched SVG |
| `calc()` with custom properties | Point and tooltip positions from the index |
| `:focus-visible` | Keyboard tooltips |
| `translate` / `scale` | Tooltip placement and dot animation |

### How it works without JavaScript

- **One coordinate system**: the SVG has`viewBox="0 0 100 100"`and`preserveAspectRatio="none"`, so it stretches to any plot size. A point is at`x = index / (count - 1) × 100`and`y = 100 - value / max × 100`.`vector-effect: non-scaling-stroke`keeps the line width even when the chart is stretched.
- **Smooth lines**: the paths are cubic curves; generate them where the data lives (server, build step) with any monotone curve function. Straight segments (`L`) work too.
- **Hover columns**:`.oc-chart-line__cols`is an HTML list laid over the plot. Each column sits at`--x / (--n - 1)`; its dots sit at`--y`(value / max in percent). HTML dots stay round, unlike circles in a stretched SVG.
- **Tooltip**: shown with`:hover`and`:focus-visible`on the column. It moves by`translate: calc(var(--x) / (var(--n) - 1) * -100%)`: left-aligned at the first point, right-aligned at the last.
- **Colors**: series, dots and tooltip rows pick`--oc-chart-1..5`by position, the same order as`.oc-chart-legend`.

### Accessibility and keyboard

- The SVG, the axis labels and the tooltips are`aria-hidden`. Each column has`tabindex="0"`and an`aria-label`with all its values ("March: Desktop 237, Mobile 120"), so a screen reader gets the data point by point.
- Tabmoves from point to point and shows the tooltip, with a solid cursor line as focus indicator. For long series, offer a data table instead and leave out the`tabindex`.
- Do not rely on color alone: the legend names the series and the tooltip lists them in the same order. Dashes can tell two series apart.
- Dot and tooltip transitions are off under`prefers-reduced-motion: reduce`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ChartLine } from "@birdycom/omniaui-react";
<ChartLine />
<!-- Vue -->
import { OcChartLine } from "@birdycom/omniaui-vue";
<OcChartLine />
<!-- Laravel Blade -->
<x-oc::chart-line />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/chart-line.json` (also in the npm package).

### React

#### `<ChartLine>`

`figure.oc-chart-line`: line / area chart in inline SVG with axes, legend and tooltips. Only what is passed is shown (no demo defaults).

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` |  |
| `sub` | `ReactNode` |  |
| `value` | `ReactNode` | Big number in the head (`oc-chart-line__value`). |
| `series` | `ChartLineSeries[]` | The data; nothing is drawn without it (no demo data). |
| `labels` | `string[]` | One label per point, used in the tooltips (e.g. "January"); without it the tooltip shows only the values. |
| `xLabels` | `string[]` | Short x axis labels (default: labels; no x axis without either). |
| `max` | `number` | Top of the y axis (default: a round number above the highest value). |
| `min` | `number` | 0.18.0: bottom of the y axis (default 0, or a round number below the lowest negative value). |
| `rows` | `number` | Gridline rows (default 4). |
| `variant` | `"line" \| "area" \| "spark"` | "area" fills the series, "spark" draws only the line: no axes, grid or legend. |
| `dots` | `boolean` | Dots always visible. |
| `label` | `string` | aria-label of the point columns. |
| `format` | `(value: number) => string` |  |
| `axisWidth` | `number \| string` | 0.18.0: width of the y axis column (`--oc-chart-line-axis-width`): a number is pixels, a string any CSS length ("3rem"). Give charts side by side the same width and their plots start on the same line. Default: as wide as the labels. |
| `fade` | `boolean` | 0.19.2: a soft fade to transparent under every series (`oc-chart-line--fade`; works on line and area). |
| `isolate` | `boolean` | 0.19.2: the legend items become buttons: a click shows only that series (the others at 8 %), a second click shows all again. |
| `selected` | `number \| null` | 0.19.2: the isolated series (index in `series`, or null for all); controlled. |
| `defaultSelected` | `number \| null` |  |
| `onSelectedChange` | `(index: number \| null) => void` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcChartLine>`

Line / area chart in inline SVG (same markup as snippets/chart-line.html); tooltips open on :hover / :focus-visible (CSS only). series: { name, values, dashed? }[]; labels = one per point (tooltips), xLabels = short axis labels. max defaults to a round number above the data. variant: line | area | spark (spark: no axes, grid or legend); dots = always visible. Only what is passed is shown: no demo title, labels or data. Classes: .oc-chart-line(--area/--dots/--spark) __head __title __sub __value __body __y __plot __svg __series __area __path(--dashed) __cols __col __dot __tip __row __x; .oc-chart-legend

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string \| number` | — |  |
| `sub` | `string \| number` | — |  |
| `value` | `string \| number` | — |  |
| `series` | `ChartLineSeries[]` | `() => []` |  |
| `labels` | `string[]` | — |  |
| `xLabels` | `string[]` | — |  |
| `max` | `number` | — |  |
| `min` | `number` | — | 0.18.0: bottom of the y axis (default 0, or a round number below the lowest negative value). |
| `rows` | `number` | `4` |  |
| `variant` | `'line' \| 'area' \| 'spark'` | `'line'` |  |
| `dots` | `boolean` | `true` |  |
| `label` | `string` | — |  |
| `axisWidth` | `number \| string` | — | 0.18.0: width of the y axis column (--oc-chart-line-axis-width): a number is pixels, a string a CSS length. |
| `fade` | `boolean` | — | 0.19.2: a soft fade to transparent under every series (oc-chart-line--fade). |
| `isolate` | `boolean` | — | 0.19.2: legend items become buttons: a click shows only that series (the others at 8 %), a second click shows all again. |
| `selected` | `number \| null` | — | 0.19.2: the isolated series (index in series, or null for all); v-model:selected. |

| Event | Arguments |
| --- | --- |
| `update:selected` | index: number \| null |

### Blade

#### `<x-oc::chart-line>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `sub` | `null` |
| `value` | `null` |
| `series` | `[]` |
| `labels` | `null` |
| `xLabels` | `null` |
| `max` | `null` |
| `min` | `null` |
| `rows` | `4` |
| `variant` | `'line'` |
| `dots` | `true` |
| `label` | `null` |
| `axisWidth` | `null` |
| `fade` | `false` |
| `selected` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`vector-effect`](https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/vector-effect) | ✓ ≤ 80 | ✓ ≤ 80 | ✓ ≤ 72 | ✓ ≤ 13.1 | ✓ ≤ 67 | ✓ ≤ 80 | ✓ ≤ 79 | ✓ ≤ 13.4 | ✓ ≤ 13.0 | ✓ ≤ 57 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| [`translate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |
| [`scale`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale) | ✓ 104 | ✓ 104 | ✓ 72 | ✓ 14.1 | ✓ 90 | ✓ 104 | ✓ 79 | ✓ 14.5 | ✓ 20.0 | ✓ 71 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

A chart container and tooltip for dashboards (series colors per key, a tooltip with a label and a colored indicator per series), rebuilt without a chart library. See [MDN: vector-effect](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/vector-effect) and [MDN: preserveAspectRatio](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/preserveAspectRatio).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/data-chart-line.css` | Styles |
| `packages/ui/snippets/chart-line.html` | Markup |
