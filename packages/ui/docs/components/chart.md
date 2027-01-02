# Chart tokens

Source: https://omniaui.eu/ui/components/chart (version 0.19.10)

Five categorical series colors from the Omnia palette, defined once with `light-dark()` as `--oc-chart-1` to `--oc-chart-5`, plus helpers for a legend, simple CSS bars and a pie/donut. Use the tokens as `fill`/`stroke` in SVG charts or in any chart library. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/chart.html`.

Bars, a pie and a donut, all colored with the five `--oc-chart-*` tokens. Switch to dark mode: every color changes with the theme.

#### Chart tokens

HTML:

```html
<div class="inline-size-full">
  <ul class="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
    <li style="--oc-bar:40%"></li>
    <li style="--oc-bar:65%"></li>
    <li style="--oc-bar:50%"></li>
    <li style="--oc-bar:85%"></li>
  </ul>
  <ul class="oc-chart-legend oc-chart-legend--mt-0.75">
    <li><span class="oc-chart-swatch"></span>Q1</li>
    <li><span class="oc-chart-swatch"></span>Q2</li>
    <li><span class="oc-chart-swatch"></span>Q3</li>
    <li><span class="oc-chart-swatch"></span>Q4</li>
  </ul>
</div>
<div class="oc-chart-pie" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
<div class="oc-chart-pie oc-chart-pie--donut" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
```

React:

```tsx
import type { CSSProperties } from "react";

export function Example() {
  return (
    <>
      <div>
        <ul className="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
          <li style={{ "--oc-bar": "40%" } as CSSProperties} /><li style={{ "--oc-bar": "65%" } as CSSProperties} /><li style={{ "--oc-bar": "50%" } as CSSProperties} /><li style={{ "--oc-bar": "85%" } as CSSProperties} />
        </ul>
        <ul className="oc-chart-legend oc-chart-legend--mt-0.75">
          <li><span className="oc-chart-swatch" />Q1</li><li><span className="oc-chart-swatch" />Q2</li><li><span className="oc-chart-swatch" />Q3</li><li><span className="oc-chart-swatch" />Q4</li>
        </ul>
      </div>
      <div className="oc-chart-pie" style={{ "--oc-pie-stops": "var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" } as CSSProperties} role="img" aria-label="Share: 40, 25, 17, 18 percent" />
      <div className="oc-chart-pie oc-chart-pie--donut" style={{ "--oc-pie-stops": "var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" } as CSSProperties} role="img" aria-label="Share: 40, 25, 17, 18 percent" />
    </>
  );
}
```

Vue:

```vue
<template>
  <div>
    <ul class="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
      <li style="--oc-bar:40%"></li><li style="--oc-bar:65%"></li><li style="--oc-bar:50%"></li><li style="--oc-bar:85%"></li>
    </ul>
    <ul class="oc-chart-legend oc-chart-legend--mt-0.75">
      <li><span class="oc-chart-swatch"></span>Q1</li><li><span class="oc-chart-swatch"></span>Q2</li><li><span class="oc-chart-swatch"></span>Q3</li><li><span class="oc-chart-swatch"></span>Q4</li>
    </ul>
  </div>
  <div class="oc-chart-pie" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
  <div class="oc-chart-pie oc-chart-pie--donut" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
</template>
```

Blade:

```blade
<div>
  <ul class="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
    <li style="--oc-bar:40%"></li><li style="--oc-bar:65%"></li><li style="--oc-bar:50%"></li><li style="--oc-bar:85%"></li>
  </ul>
  <ul class="oc-chart-legend oc-chart-legend--mt-0.75">
    <li><span class="oc-chart-swatch"></span>Q1</li><li><span class="oc-chart-swatch"></span>Q2</li><li><span class="oc-chart-swatch"></span>Q3</li><li><span class="oc-chart-swatch"></span>Q4</li>
  </ul>
</div>
<div class="oc-chart-pie" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
<div class="oc-chart-pie oc-chart-pie--donut" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ChartTokens extends Component
{
    public function render()
    {
        return view('livewire.chart-tokens');
    }
}

{{-- resources/views/livewire/chart-tokens.blade.php --}}
<div>
    <div>
      <ul class="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
        <li style="--oc-bar:40%"></li><li style="--oc-bar:65%"></li><li style="--oc-bar:50%"></li><li style="--oc-bar:85%"></li>
      </ul>
      <ul class="oc-chart-legend oc-chart-legend--mt-0.75">
        <li><span class="oc-chart-swatch"></span>Q1</li><li><span class="oc-chart-swatch"></span>Q2</li><li><span class="oc-chart-swatch"></span>Q3</li><li><span class="oc-chart-swatch"></span>Q4</li>
      </ul>
    </div>
    <div class="oc-chart-pie" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
    <div class="oc-chart-pie oc-chart-pie--donut" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="inline-size-full">
      <ul class="oc-chart-bars" role="img" aria-label="Revenue by quarter: 40, 65, 50, 85 percent of target">
        <li style="--oc-bar:40%"></li>
        <li style="--oc-bar:65%"></li>
        <li style="--oc-bar:50%"></li>
        <li style="--oc-bar:85%"></li>
      </ul>
      <ul class="oc-chart-legend oc-chart-legend--mt-0.75">
        <li><span class="oc-chart-swatch"></span>Q1</li>
        <li><span class="oc-chart-swatch"></span>Q2</li>
        <li><span class="oc-chart-swatch"></span>Q3</li>
        <li><span class="oc-chart-swatch"></span>Q4</li>
      </ul>
    </div>
    <div class="oc-chart-pie" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
    <div class="oc-chart-pie oc-chart-pie--donut" style="--oc-pie-stops:var(--oc-chart-1) 0 40%, var(--oc-chart-2) 0 65%, var(--oc-chart-3) 0 82%, var(--oc-chart-4) 0 100%" role="img" aria-label="Share: 40, 25, 17, 18 percent"></div>
    """
}
```

### In SVG

Tokens work as paint in inline SVG, so charts follow light and dark mode automatically.

#### In SVG

HTML:

```html
<div class="gap-0.7 grid inline-size-cap-40">
  <svg viewBox="0 0 220 80" class="inline-size-full block-size-auto" role="img" aria-label="Line chart with three series">
    <path d="M0 78 H220" stroke="var(--oc-chart-grid)" />
    <path d="M0 60 L40 45 L80 50 L120 25 L160 30 L220 10" fill="none" stroke="var(--oc-chart-1)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M0 70 L40 65 L80 55 L120 58 L160 40 L220 35" fill="none" stroke="var(--oc-chart-2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M0 74 L40 72 L80 68 L120 66 L160 60 L220 56" fill="none" stroke="var(--oc-chart-3)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <ul class="oc-chart-legend">
    <li><span class="oc-chart-swatch"></span>2026</li><li><span class="oc-chart-swatch"></span>2025</li><li><span class="oc-chart-swatch"></span>2024</li>
  </ul>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="gap-0.7 grid inline-size-cap-40">
      <svg viewBox="0 0 220 80" className="inline-size-full block-size-auto" role="img" aria-label="Line chart with three series">
        <path d="M0 78 H220" stroke="var(--oc-chart-grid)" />
        <path d="M0 60 L40 45 L80 50 L120 25 L160 30 L220 10" fill="none" stroke="var(--oc-chart-1)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 70 L40 65 L80 55 L120 58 L160 40 L220 35" fill="none" stroke="var(--oc-chart-2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 74 L40 72 L80 68 L120 66 L160 60 L220 56" fill="none" stroke="var(--oc-chart-3)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <ul className="oc-chart-legend">
        <li><span className="oc-chart-swatch" />2026</li><li><span className="oc-chart-swatch" />2025</li><li><span className="oc-chart-swatch" />2024</li>
      </ul>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="gap-0.7 grid inline-size-cap-40">
    <svg viewBox="0 0 220 80" class="inline-size-full block-size-auto" role="img" aria-label="Line chart with three series">
      <path d="M0 78 H220" stroke="var(--oc-chart-grid)" />
      <path d="M0 60 L40 45 L80 50 L120 25 L160 30 L220 10" fill="none" stroke="var(--oc-chart-1)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M0 70 L40 65 L80 55 L120 58 L160 40 L220 35" fill="none" stroke="var(--oc-chart-2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M0 74 L40 72 L80 68 L120 66 L160 60 L220 56" fill="none" stroke="var(--oc-chart-3)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <ul class="oc-chart-legend">
      <li><span class="oc-chart-swatch"></span>2026</li><li><span class="oc-chart-swatch"></span>2025</li><li><span class="oc-chart-swatch"></span>2024</li>
    </ul>
  </div>
</template>
```

Blade:

```blade
<div class="gap-0.7 grid inline-size-cap-40">
  <svg viewBox="0 0 220 80" class="inline-size-full block-size-auto" role="img" aria-label="Line chart with three series">
    <path d="M0 78 H220" stroke="var(--oc-chart-grid)" />
    <path d="M0 60 L40 45 L80 50 L120 25 L160 30 L220 10" fill="none" stroke="var(--oc-chart-1)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M0 70 L40 65 L80 55 L120 58 L160 40 L220 35" fill="none" stroke="var(--oc-chart-2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M0 74 L40 72 L80 68 L120 66 L160 60 L220 56" fill="none" stroke="var(--oc-chart-3)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <ul class="oc-chart-legend">
    <li><span class="oc-chart-swatch"></span>2026</li><li><span class="oc-chart-swatch"></span>2025</li><li><span class="oc-chart-swatch"></span>2024</li>
  </ul>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ChartInSvg extends Component
{
    public function render()
    {
        return view('livewire.chart-in-svg');
    }
}

{{-- resources/views/livewire/chart-in-svg.blade.php --}}
<div class="gap-0.7 grid inline-size-cap-40">
  <svg viewBox="0 0 220 80" class="inline-size-full block-size-auto" role="img" aria-label="Line chart with three series">
    <path d="M0 78 H220" stroke="var(--oc-chart-grid)" />
    <path d="M0 60 L40 45 L80 50 L120 25 L160 30 L220 10" fill="none" stroke="var(--oc-chart-1)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M0 70 L40 65 L80 55 L120 58 L160 40 L220 35" fill="none" stroke="var(--oc-chart-2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M0 74 L40 72 L80 68 L120 66 L160 60 L220 56" fill="none" stroke="var(--oc-chart-3)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <ul class="oc-chart-legend">
    <li><span class="oc-chart-swatch"></span>2026</li><li><span class="oc-chart-swatch"></span>2025</li><li><span class="oc-chart-swatch"></span>2024</li>
  </ul>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid inline-size-cap-40">
      <svg viewBox="0 0 220 80" class="inline-size-full block-size-auto" role="img" aria-label="Line chart with three series">
        <path d="M0 78 H220" stroke="var(--oc-chart-grid)" />
        <path d="M0 60 L40 45 L80 50 L120 25 L160 30 L220 10" fill="none" stroke="var(--oc-chart-1)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M0 70 L40 65 L80 55 L120 58 L160 40 L220 35" fill="none" stroke="var(--oc-chart-2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M0 74 L40 72 L80 68 L120 66 L160 60 L220 56" fill="none" stroke="var(--oc-chart-3)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <ul class="oc-chart-legend">
        <li><span class="oc-chart-swatch"></span>2026</li><li><span class="oc-chart-swatch"></span>2025</li><li><span class="oc-chart-swatch"></span>2024</li>
      </ul>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `--oc-chart-1 ... --oc-chart-5` | Categorical series colors |
| `--oc-chart-grid / --oc-chart-axis` | Gridline and axis colors |
| `.oc-chart-legend / .oc-chart-swatch` | Legend |
| `.oc-chart-bars` | Bar chart helper |
| `.oc-chart-pie / --donut` + `--oc-pie-stops` | Pie chart helper; the stops are the slices (empty muted disc without them) |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `background` | conic-gradient pie and repeating gridlines |
| `mask` | Donut hole |

### Anatomy

- **Tokens**defined on`:root`next to the other theme tokens:`light-dark(var(--color-vividblue-95), var(--color-vividblue-50))`and so on, so every series stays readable in both schemes.
- **Bars**a grid with one child per bar;`--oc-bar`is the height, the series color comes from`:nth-child`.
- **Pie**`conic-gradient()`with the stops you set in`--oc-pie-stops`(without them the pie is an empty muted disc, never sample slices); the donut cuts a hole with a radial mask.

### Accessibility and keyboard

### Accessibility

- Charts are images to assistive technology: give each one`role="img"`and an`aria-label`that states the data, or provide a table.
- Do not rely on color alone: label series directly or use the legend and a data table.

### Keyboard

- Not interactive.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/chart.json` (also in the npm package).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| [`mask-image`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-image) | ✓ 120 (earlier ◐ -webkit- 1) | ✓ 120 (earlier ◐ -webkit- 79) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 4) | ◐ 15 | ✓ 120 (earlier ◐ -webkit- 18) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 3.2) | ✓ 25.0 (earlier ◐ -webkit- 1.0) | ✓ 80 (earlier ◐ -webkit- 14) |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- mask-image, Opera: with -webkit- prefix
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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/chart.html` | Copy-paste markup |
