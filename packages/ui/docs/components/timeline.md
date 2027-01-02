# Timeline

Source: https://omniaui.eu/ui/components/timeline (version 0.19.11)

A vertical timeline for company history, release notes or a project log. Every entry gets a dot on the line; the latest one can be marked as current. Pure CSS, colors from the element accent. [All components](../components.md).

## Examples

Plain HTML and CSS. Below each demo: the markup that builds it, also available as the snippet `packages/ui/snippets/timeline.html`.

### Timeline with title and text

#### Timeline with title and text

HTML:

```html
<ol class="oc-timeline">
  <li class="oc-timeline__item">
    <time class="oc-timeline__date" datetime="2012">2012</time>
    <h3 class="oc-timeline__title">Company 1 is founded</h3>
    <p class="oc-timeline__text">Two developers start building websites for local shops.</p>
  </li>
  <li class="oc-timeline__item">
    <time class="oc-timeline__date" datetime="2019">2019</time>
    <h3 class="oc-timeline__title">First own product</h3>
    <p class="oc-timeline__text">A small invoicing app grows into a modular business suite.</p>
  </li>
  <li class="oc-timeline__item oc-timeline__item--current">
    <span class="oc-timeline__date">Today</span>
    <h3 class="oc-timeline__title">Products and custom work</h3>
    <p class="oc-timeline__text">Web apps, desktop tools and plugins for clients across Europe.</p>
  </li>
</ol>
```

React:

```tsx
import { Timeline } from "@birdycom/omniaui-react";

const items = [
  { date: "2012", dateTime: "2012", title: "Company 1 is founded", text: "Two developers start building websites for local shops." },
  { date: "2019", dateTime: "2019", title: "First own product", text: "A small invoicing app grows into a modular business suite." },
  { date: "Today", title: "Products and custom work", text: "Web apps, desktop tools and plugins for clients across Europe.", current: true },
];

export function Example() {
  return <Timeline items={items} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTimeline } from '@birdycom/omniaui-vue'

const items = [
  { date: '2012', dateTime: '2012', title: 'Company 1 is founded', text: 'Two developers start building websites for local shops.' },
  { date: '2019', dateTime: '2019', title: 'First own product', text: 'A small invoicing app grows into a modular business suite.' },
  { date: 'Today', title: 'Products and custom work', text: 'Web apps, desktop tools and plugins for clients across Europe.', current: true },
]
</script>

<template>
  <OcTimeline :items="items" />
</template>
```

Blade:

```blade
<x-oc::timeline :items="[
    ['date' => '2012', 'datetime' => '2012', 'title' => 'Company 1 is founded', 'text' => 'Two developers start building websites for local shops.'],
    ['date' => '2019', 'datetime' => '2019', 'title' => 'First own product', 'text' => 'A small invoicing app grows into a modular business suite.'],
    ['date' => 'Today', 'title' => 'Products and custom work', 'text' => 'Web apps, desktop tools and plugins for clients across Europe.', 'current' => true],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CompanyHistory extends Component
{
    public array $items = [
        ['date' => '2012', 'datetime' => '2012', 'title' => 'Company 1 is founded', 'text' => 'Two developers start building websites for local shops.'],
        ['date' => '2019', 'datetime' => '2019', 'title' => 'First own product', 'text' => 'A small invoicing app grows into a modular business suite.'],
        ['date' => 'Today', 'title' => 'Products and custom work', 'text' => 'Web apps, desktop tools and plugins for clients across Europe.', 'current' => true],
    ];

    public function render()
    {
        return view('livewire.company-history');
    }
}

{{-- resources/views/livewire/company-history.blade.php --}}
<div>
    <x-oc::timeline :items="$items" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ol class="oc-timeline">
      <li class="oc-timeline__item">
        <time class="oc-timeline__date" datetime="2012">2012</time>
        <h3 class="oc-timeline__title">Company 1 is founded</h3>
        <p class="oc-timeline__text">Two developers start building websites for local shops.</p>
      </li>
      <li class="oc-timeline__item">
        <time class="oc-timeline__date" datetime="2019">2019</time>
        <h3 class="oc-timeline__title">First own product</h3>
        <p class="oc-timeline__text">A small invoicing app grows into a modular business suite.</p>
      </li>
      <li class="oc-timeline__item oc-timeline__item--current">
        <span class="oc-timeline__date">Today</span>
        <h3 class="oc-timeline__title">Products and custom work</h3>
        <p class="oc-timeline__text">Web apps, desktop tools and plugins for clients across Europe.</p>
      </li>
    </ol>
    """
}
```

#### Compact, accent line, large spacing

HTML:

```html
<div class="oc-split w-full align-items-start">
  <ol class="oc-timeline">
    <li><strong>2012</strong><span>Company founded</span></li>
    <li><strong>2019</strong><span>First own product</span></li>
    <li><strong>2026</strong><span>Version 2.0</span></li>
  </ol>
  <ol class="oc-timeline oc-timeline--accent oc-timeline--lg oc-accent--green">
    <li class="oc-timeline__item"><span class="oc-timeline__date">v1.0</span><p class="oc-timeline__text">Public release.</p></li>
    <li class="oc-timeline__item"><span class="oc-timeline__date">v1.4</span><p class="oc-timeline__text">Dark mode and exports.</p></li>
    <li class="oc-timeline__item oc-timeline__item--current"><span class="oc-timeline__date">v2.0</span><p class="oc-timeline__text">New editor, in beta.</p></li>
  </ol>
</div>
```

React:

```tsx
import { Timeline } from "@birdycom/omniaui-react";

const history = [
  { date: "2012", text: "Company founded" },
  { date: "2019", text: "First own product" },
  { date: "2026", text: "Version 2.0" },
];
const releases = [
  { date: "v1.0", text: "Public release." },
  { date: "v1.4", text: "Dark mode and exports." },
  { date: "v2.0", text: "New editor, in beta.", current: true },
];

export function Example() {
  return (
    <div className="oc-split w-full align-items-start">
      {/* compact: one row per item (date in strong, text in a span), no dot and no title */}
      <Timeline compact items={history} />
      <Timeline accent size="lg" className="oc-accent--green" items={releases} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTimeline } from '@birdycom/omniaui-vue'

const history = [
  { date: '2012', text: 'Company founded' },
  { date: '2019', text: 'First own product' },
  { date: '2026', text: 'Version 2.0' },
]
const releases = [
  { date: 'v1.0', text: 'Public release.' },
  { date: 'v1.4', text: 'Dark mode and exports.' },
  { date: 'v2.0', text: 'New editor, in beta.', current: true },
]
</script>

<template>
  <div class="oc-split w-full align-items-start">
    <!-- compact: one row per item (date in strong, text in a span), no dot and no title -->
    <OcTimeline compact :items="history" />
    <OcTimeline accent size="lg" class="oc-accent--green" :items="releases" />
  </div>
</template>
```

Blade:

```blade
<div class="oc-split w-full align-items-start">
    {{-- compact: one row per item (date in strong, text in a span), no dot and no title --}}
    <x-oc::timeline compact :items="[
        ['date' => '2012', 'text' => 'Company founded'],
        ['date' => '2019', 'text' => 'First own product'],
        ['date' => '2026', 'text' => 'Version 2.0'],
    ]" />
    <x-oc::timeline accent size="lg" class="oc-accent--green" :items="[
        ['date' => 'v1.0', 'text' => 'Public release.'],
        ['date' => 'v1.4', 'text' => 'Dark mode and exports.'],
        ['date' => 'v2.0', 'text' => 'New editor, in beta.', 'current' => true],
    ]" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ReleaseTimeline extends Component
{
    public array $history = [
        ['date' => '2012', 'text' => 'Company founded'],
        ['date' => '2019', 'text' => 'First own product'],
        ['date' => '2026', 'text' => 'Version 2.0'],
    ];

    public array $releases = [
        ['date' => 'v1.0', 'text' => 'Public release.'],
        ['date' => 'v1.4', 'text' => 'Dark mode and exports.'],
        ['date' => 'v2.0', 'text' => 'New editor, in beta.', 'current' => true],
    ];

    public function render()
    {
        return view('livewire.release-timeline');
    }
}

{{-- resources/views/livewire/release-timeline.blade.php --}}
<div class="oc-split w-full align-items-start">
    {{-- compact: one row per item (date in strong, text in a span), no dot and no title --}}
    <x-oc::timeline compact :items="$history" />
    <x-oc::timeline accent size="lg" class="oc-accent--green" :items="$releases" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-split w-full align-items-start">
      <ol class="oc-timeline">
        <li><strong>2012</strong><span>Company founded</span></li>
        <li><strong>2019</strong><span>First own product</span></li>
        <li><strong>2026</strong><span>Version 2.0</span></li>
      </ol>
      <ol class="oc-timeline oc-timeline--accent oc-timeline--lg oc-accent--green">
        <li class="oc-timeline__item"><span class="oc-timeline__date">v1.0</span><p class="oc-timeline__text">Public release.</p></li>
        <li class="oc-timeline__item"><span class="oc-timeline__date">v1.4</span><p class="oc-timeline__text">Dark mode and exports.</p></li>
        <li class="oc-timeline__item oc-timeline__item--current"><span class="oc-timeline__date">v2.0</span><p class="oc-timeline__text">New editor, in beta.</p></li>
      </ol>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-timeline.css` (on top of the base line in `showcase.css`). Slots: date, title, text per item.

| Class / attribute | Description |
| --- | --- |
| `.oc-timeline` | The `ol` / `ul` with the vertical line. Modifiers: `--lg` (more space), `--accent` (accent line) |
| `.oc-timeline__item` | One entry with a dot. Modifier `--current`: filled dot with a ring |
| `.oc-timeline__date` | Year or date (`<time>` for real dates) |
| `.oc-timeline__title / __text` | Entry heading and description |
| `<li><strong><span>` | Simple form without item classes (no dots) |
| `.oc-accent--*` | Accent for the dots, dates and the accent line |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Timeline } from "@birdycom/omniaui-react";
<Timeline />
<!-- Vue -->
import { OcTimeline } from "@birdycom/omniaui-vue";
<OcTimeline />
<!-- Laravel Blade -->
<x-oc::timeline />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/timeline.json` (also in the npm package).

### React

#### `<Timeline>`

`<ol class="oc-timeline">` with dated entries. Use `className="oc-accent--green"` for another accent.

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `TimelineEntry[]` |  |
| `size` | `"default" \| "lg"` | More space between entries. |
| `accent` | `boolean` | Line in the accent color. |
| `compact` | `boolean` | Compact rows: `<li><strong>date</strong><span>text</span></li>` (no dot, no title). |

Also accepts the attributes of `HTMLAttributes<HTMLOListElement>`.

### Vue

#### `<OcTimeline>`

Vertical timeline. Pass `items`, or put your own li.oc-timeline__item elements in the default slot. Classes: .oc-timeline (--lg, --accent), .oc-timeline__item (--current), __date, __title, __text

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TimelineEntry[]` | `() => []` |  |
| `size` | `'default' \| 'lg'` | `'default'` |  |
| `accent` | `boolean` | `false` |  |
| `compact` | `boolean` | `false` | Compact rows: <li><strong>date</strong><span>text</span></li> (no dot, no title). |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::timeline>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `size` | `'default'` |
| `accent` | `false` |
| `compact` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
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
| `packages/ui/src/parts/site-timeline.css` | Styles |
| `packages/ui/snippets/timeline.html` | Copy-paste markup |
| `packages/react/src/components/Timeline.tsx` / `packages/vue/src/components/OcTimeline.vue` | Wrappers |
| `resources/views/components/timeline.blade.php` | Laravel: `<x-oc::timeline>` |
