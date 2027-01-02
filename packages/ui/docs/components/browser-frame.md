# Browser frame

Source: https://omniaui.eu/ui/components/browser-frame (version 0.19.11)

Fake browser chrome (traffic lights, address pill) around a screenshot, a video or live HTML. Made for portfolio cards, product shots and docs. Variants: minimal, dark chrome and a 3D tilt that straightens on hover. [All components](../components.md).

## Examples

Plain HTML and CSS. Swap the placeholder for an `<img>` of your screenshot; it is cropped from the top.

A screenshot in browser chrome with an address bar and a caption. The placeholder picture stands in for your `<img>`.

#### Browser frame

HTML:

```html
<figure class="oc-browser-frame max-inline-size-xl">
  <div class="oc-browser-frame__bar">
    <i></i><i></i><i></i>
    <span class="oc-browser-frame__address">shop.example.com/collections/spring</span>
    <span class="oc-browser-frame__actions" aria-hidden="true">↻ ⋮</span>
  </div>
  <div class="oc-browser-frame__view">
    <div class="oc-media-art oc-media-art--5" role="img" aria-label="Screenshot of the spring collection page"></div>
  </div>
  <figcaption class="oc-browser-frame__caption">Spring collection, 2026 redesign</figcaption>
</figure>
```

React:

```tsx
import { BrowserFrame } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BrowserFrame url="shop.example.com/collections/spring" actions="↻ ⋮" caption="Spring collection, 2026 redesign" className="max-inline-size-xl">
      {/* your screenshot: src="/img/spring.png" alt="…" instead of this placeholder */}
      <div className="oc-media-art oc-media-art--5" role="img" aria-label="Screenshot of the spring collection page" />
    </BrowserFrame>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBrowserFrame } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcBrowserFrame url="shop.example.com/collections/spring" caption="Spring collection, 2026 redesign" class="max-inline-size-xl">
    <template #actions>↻ ⋮</template>
    <!-- your screenshot: src="/img/spring.png" alt="…" instead of this placeholder -->
    <div class="oc-media-art oc-media-art--5" role="img" aria-label="Screenshot of the spring collection page"></div>
  </OcBrowserFrame>
</template>
```

Blade:

```blade
<x-oc::browser-frame url="shop.example.com/collections/spring" caption="Spring collection, 2026 redesign" class="max-inline-size-xl">
    <x-slot:actions>↻ ⋮</x-slot:actions>
    {{-- your screenshot: src="/img/spring.png" alt="…" instead of this placeholder --}}
    <div class="oc-media-art oc-media-art--5" role="img" aria-label="Screenshot of the spring collection page"></div>
</x-oc::browser-frame>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrowserFrame extends Component
{
    public function render()
    {
        return view('livewire.browser-frame');
    }
}

{{-- resources/views/livewire/browser-frame.blade.php --}}
<div>
    <x-oc::browser-frame url="shop.example.com/collections/spring" caption="Spring collection, 2026 redesign" class="max-inline-size-xl">
        <x-slot:actions>↻ ⋮</x-slot:actions>
        {{-- your screenshot: src="/img/spring.png" alt="…" instead of this placeholder --}}
        <div class="oc-media-art oc-media-art--5" role="img" aria-label="Screenshot of the spring collection page"></div>
    </x-oc::browser-frame>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="oc-browser-frame max-inline-size-xl">
      <div class="oc-browser-frame__bar">
        <i></i><i></i><i></i>
        <span class="oc-browser-frame__address">shop.example.com/collections/spring</span>
        <span class="oc-browser-frame__actions" aria-hidden="true">↻ ⋮</span>
      </div>
      <div class="oc-browser-frame__view">
        <div class="oc-media-art oc-media-art--5" role="img" aria-label="Screenshot of the spring collection page"></div>
      </div>
      <figcaption class="oc-browser-frame__caption">Spring collection, 2026 redesign</figcaption>
    </figure>
    """
}
```

### Minimal, dark, tilt and live content

`--minimal` keeps only the dots; `--dark` darkens the chrome in both themes; `--tilt` adds a 3D angle that straightens on hover. With `--auto` the view takes the height of live content, here a [Card](./card.md).

#### Variants

HTML:

```html
<figure class="oc-browser-frame oc-browser-frame--minimal inline-size-full">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i></div>
  <div class="oc-browser-frame__view"><div class="oc-media-art oc-media-art--2" role="img" aria-label="Dashboard screenshot"></div></div>
</figure>
<figure class="oc-browser-frame oc-browser-frame--dark inline-size-full">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">app.example.com</span><span class="oc-browser-frame__actions" aria-hidden="true">⋮</span></div>
  <div class="oc-browser-frame__view"><div class="oc-media-art oc-media-art--3" role="img" aria-label="App screenshot"></div></div>
</figure>
<figure class="oc-browser-frame oc-browser-frame--tilt inline-size-full">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">shop.example.com</span></div>
  <div class="oc-browser-frame__view"><div class="oc-media-art oc-media-art--4" role="img" aria-label="Shop screenshot"></div></div>
</figure>
<figure class="oc-browser-frame oc-browser-frame--auto inline-size-full">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">localhost:5173</span><span class="oc-browser-frame__actions" aria-hidden="true">↻</span></div>
  <div class="oc-browser-frame__view p-1">
    <div class="oc-card"><div class="oc-card-header"><h3 class="oc-card-title">Live HTML</h3><p class="oc-card-description">Any markup can sit in the view.</p></div></div>
  </div>
</figure>
```

React:

```tsx
import { BrowserFrame, Card, CardDescription, CardHeader, CardTitle } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <BrowserFrame minimal>
        <div className="oc-media-art oc-media-art--2" role="img" aria-label="Dashboard screenshot" />
      </BrowserFrame>
      <BrowserFrame dark url="app.example.com" actions="⋮">
        <div className="oc-media-art oc-media-art--3" role="img" aria-label="App screenshot" />
      </BrowserFrame>
      <BrowserFrame tilt url="shop.example.com">
        <div className="oc-media-art oc-media-art--4" role="img" aria-label="Shop screenshot" />
      </BrowserFrame>
      <BrowserFrame auto url="localhost:5173" actions="↻">
        <div className="p-1">
          <Card>
            <CardHeader>
              <CardTitle>Live HTML</CardTitle>
              <CardDescription>Any markup can sit in the view.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </BrowserFrame>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBrowserFrame, OcCard } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcBrowserFrame minimal>
    <div class="oc-media-art oc-media-art--2" role="img" aria-label="Dashboard screenshot"></div>
  </OcBrowserFrame>
  <OcBrowserFrame dark url="app.example.com">
    <template #actions>⋮</template>
    <div class="oc-media-art oc-media-art--3" role="img" aria-label="App screenshot"></div>
  </OcBrowserFrame>
  <OcBrowserFrame tilt url="shop.example.com">
    <div class="oc-media-art oc-media-art--4" role="img" aria-label="Shop screenshot"></div>
  </OcBrowserFrame>
  <OcBrowserFrame auto url="localhost:5173">
    <template #actions>↻</template>
    <div class="p-1">
      <OcCard title="Live HTML" description="Any markup can sit in the view." />
    </div>
  </OcBrowserFrame>
</template>
```

Blade:

```blade
<x-oc::browser-frame minimal>
    <div class="oc-media-art oc-media-art--2" role="img" aria-label="Dashboard screenshot"></div>
</x-oc::browser-frame>
<x-oc::browser-frame dark url="app.example.com">
    <x-slot:actions>⋮</x-slot:actions>
    <div class="oc-media-art oc-media-art--3" role="img" aria-label="App screenshot"></div>
</x-oc::browser-frame>
<x-oc::browser-frame tilt url="shop.example.com">
    <div class="oc-media-art oc-media-art--4" role="img" aria-label="Shop screenshot"></div>
</x-oc::browser-frame>
<x-oc::browser-frame auto url="localhost:5173">
    <x-slot:actions>↻</x-slot:actions>
    <div class="p-1">
        <x-oc::card title="Live HTML" description="Any markup can sit in the view." />
    </div>
</x-oc::browser-frame>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrowserFrameVariants extends Component
{
    public function render()
    {
        return view('livewire.browser-frame-variants');
    }
}

{{-- resources/views/livewire/browser-frame-variants.blade.php --}}
<div>
    <x-oc::browser-frame minimal>
        <div class="oc-media-art oc-media-art--2" role="img" aria-label="Dashboard screenshot"></div>
    </x-oc::browser-frame>
    <x-oc::browser-frame dark url="app.example.com">
        <x-slot:actions>⋮</x-slot:actions>
        <div class="oc-media-art oc-media-art--3" role="img" aria-label="App screenshot"></div>
    </x-oc::browser-frame>
    <x-oc::browser-frame tilt url="shop.example.com">
        <div class="oc-media-art oc-media-art--4" role="img" aria-label="Shop screenshot"></div>
    </x-oc::browser-frame>
    <x-oc::browser-frame auto url="localhost:5173">
        <x-slot:actions>↻</x-slot:actions>
        <div class="p-1">
            <x-oc::card title="Live HTML" description="Any markup can sit in the view." />
        </div>
    </x-oc::browser-frame>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="oc-browser-frame oc-browser-frame--minimal inline-size-full">
      <div class="oc-browser-frame__bar"><i></i><i></i><i></i></div>
      <div class="oc-browser-frame__view"><div class="oc-media-art oc-media-art--2" role="img" aria-label="Dashboard screenshot"></div></div>
    </figure>
    <figure class="oc-browser-frame oc-browser-frame--dark inline-size-full">
      <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">app.example.com</span><span class="oc-browser-frame__actions" aria-hidden="true">⋮</span></div>
      <div class="oc-browser-frame__view"><div class="oc-media-art oc-media-art--3" role="img" aria-label="App screenshot"></div></div>
    </figure>
    <figure class="oc-browser-frame oc-browser-frame--tilt inline-size-full">
      <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">shop.example.com</span></div>
      <div class="oc-browser-frame__view"><div class="oc-media-art oc-media-art--4" role="img" aria-label="Shop screenshot"></div></div>
    </figure>
    <figure class="oc-browser-frame oc-browser-frame--auto inline-size-full">
      <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">localhost:5173</span><span class="oc-browser-frame__actions" aria-hidden="true">↻</span></div>
      <div class="oc-browser-frame__view p-1">
        <div class="oc-card"><div class="oc-card-header"><h3 class="oc-card-title">Live HTML</h3><p class="oc-card-description">Any markup can sit in the view.</p></div></div>
      </div>
    </figure>
    """
}
```

### Glow in the accent color

`--glow` gives the frame a soft shadow in the accent color (`--oc-accent-from`, set with an `oc-accent--*` class around it); on hover the screenshot zooms in a little. The zoom stops under reduced motion.

#### Browser frame - glow

HTML:

```html
<div class="oc-accent--violet p-0.5 gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
<figure class="oc-browser-frame oc-browser-frame--glow">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">app.example.com/customers</span></div>
  <div class="oc-browser-frame__view"><img src="/img/blocks/data-table.jpg" alt="Customer list with filters"></div>
</figure>
</div>
```

React:

```tsx
import { BrowserFrame } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="oc-accent--violet p-0.5 gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
      <BrowserFrame glow url="app.example.com/customers" src="/img/blocks/data-table.jpg" alt="Customer list with filters" />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBrowserFrame } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="oc-accent--violet p-0.5 gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
    <OcBrowserFrame glow url="app.example.com/customers" src="/img/blocks/data-table.jpg" alt="Customer list with filters" />
  </div>
</template>
```

Blade:

```blade
<div class="oc-accent--violet p-0.5 gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
    <x-oc::browser-frame glow url="app.example.com/customers" src="/img/blocks/data-table.jpg" alt="Customer list with filters" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrowserFrameGlow extends Component
{
    public string $screenshot = '/img/blocks/data-table.jpg';

    public function render()
    {
        return view('livewire.browser-frame-glow');
    }
}

{{-- resources/views/livewire/browser-frame-glow.blade.php --}}
<div class="oc-accent--violet p-0.5 gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
    <x-oc::browser-frame glow url="app.example.com/customers" :src="$screenshot" alt="Customer list with filters" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accent--violet p-0.5 gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
    <figure class="oc-browser-frame oc-browser-frame--glow">
      <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">app.example.com/customers</span></div>
      <div class="oc-browser-frame__view"><img src="/img/blocks/data-table.jpg" alt="Customer list with filters"></div>
    </figure>
    </div>
    """
}
```

### Compact frame with a body

The short form used in the [showcase](./showcase.md#code-window): a `div.oc-browser-frame` with only the bar and one `.oc-browser-frame__body` (16 / 10, cropped from the top). The body is the screenshot itself, or a div for your own content. In the components: the `body` prop, with `bodyStyle` / `body-style` for the body.

#### Browser frame - compact body

HTML:

```html
<div class="p-0.5 gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
  <div class="oc-browser-frame">
    <div class="oc-browser-frame__bar"><i></i><i></i><i></i></div>
    <img class="oc-browser-frame__body" src="/img/blocks/dashboard-01.jpg" alt="Dashboard with the figures of the day">
  </div>
</div>
```

React:

```tsx
import { BrowserFrame } from "@birdycom/omniaui-react";

export function Example() {
  return <BrowserFrame body src="/img/blocks/dashboard-01.jpg" alt="Dashboard with the figures of the day" className="inline-size-cap-24" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBrowserFrame } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcBrowserFrame body src="/img/blocks/dashboard-01.jpg" alt="Dashboard with the figures of the day" class="oc-browser-frame--cap-24" />
</template>
```

Blade:

```blade
<x-oc::browser-frame body src="/img/blocks/dashboard-01.jpg" alt="Dashboard with the figures of the day" class="oc-browser-frame--cap-24" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrowserFrameBody extends Component
{
    public string $screenshot = '/img/blocks/dashboard-01.jpg';

    public function render()
    {
        return view('livewire.browser-frame-body');
    }
}

{{-- resources/views/livewire/browser-frame-body.blade.php --}}
<div>
    <x-oc::browser-frame body :src="$screenshot" alt="Dashboard with the figures of the day" class="oc-browser-frame--cap-24" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="p-0.5 gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
      <div class="oc-browser-frame">
        <div class="oc-browser-frame__bar"><i></i><i></i><i></i></div>
        <img class="oc-browser-frame__body" src="/img/blocks/dashboard-01.jpg" alt="Dashboard with the figures of the day">
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-browser-frame.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-browser-frame` | Frame (a `<figure>`) |
| `.oc-browser-frame--minimal / --dark / --tilt / --auto` | Dots only / dark chrome / 3D angle / free height |
| `.oc-browser-frame--glow` | Shadow in the accent color, the screenshot zooms in a little on hover |
| `div.oc-browser-frame` + `.oc-browser-frame__body` | Compact frame: the bar and one body (16 / 10), the screenshot itself or a div; `body` prop in the components |
| `.oc-browser-frame__bar` | Chrome bar with three `<i>` dots |
| `.oc-browser-frame__address` | Address pill with a lock, ellipsis when narrow |
| `.oc-browser-frame__actions` | Small glyphs on the right |
| `.oc-browser-frame__view` | Screenshot slot (cropped from the top) |
| `.oc-browser-frame__caption` | Optional caption |
| `--oc-browser-frame-ratio` | View ratio (default 16 / 10) |

### Accessibility

- Use`<figure>`+`<figcaption>`when the frame shows a screenshot; give the image real`alt`text.
- The dots, lock and action glyphs are decorative (`<i>`, an empty alternative text on the lock,`aria-hidden`on the actions). The address is plain text.
- The tilt only animates under`prefers-reduced-motion: no-preference`and is removed entirely under`reduce`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BrowserFrame } from "@birdycom/omniaui-react";
<BrowserFrame />
<!-- Vue -->
import { OcBrowserFrame } from "@birdycom/omniaui-vue";
<OcBrowserFrame />
<!-- Laravel Blade -->
<x-oc::browser-frame />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/browser-frame.json` (also in the npm package).

### React

#### `<BrowserFrame>`

`figure.oc-browser-frame`: fake browser chrome around a screenshot or any content.

| Prop | Type | Description |
| --- | --- | --- |
| `url` | `string` | Text in the address pill. Leave out (or use `minimal`) for dots only. |
| `src` | `string` | Screenshot URL. `children` replace it (live content). |
| `alt` | `string` |  |
| `caption` | `ReactNode` |  |
| `actions` | `ReactNode` | Small glyphs on the right of the bar. |
| `minimal` | `boolean` |  |
| `dark` | `boolean` |  |
| `tilt` | `boolean` |  |
| `auto` | `boolean` | View height follows the content instead of the ratio. |
| `ratio` | `string` | View ratio, e.g. "16 / 9". Default 16 / 10. |
| `glow` | `boolean` | Shadow in the accent color, the screenshot zooms in a little on hover (`--glow`). |
| `mark` | `ReactNode` | Product mark on the bottom end corner (`__mark`): a webicon name in a large icon tile, or any node. |
| `markAccent` | `string` | Accent preset of the mark tile (green, violet …). |
| `body` | `boolean` | The compact showcase frame (0.17.0): a `div.oc-browser-frame` with the bar and one `.oc-browser-frame__body` (16 / 10, cropped from the top) in place of figure / view / caption: the screenshot itself (`src`) or a div with the children. |
| `bodyStyle` | `CSSProperties` | Inline style of the `__body` (e.g. a background while there is no screenshot). |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcBrowserFrame>`

Fake browser chrome (same markup as snippets/browser-frame.html). Props: url (address pill), src / alt (screenshot), caption, minimal, dark, tilt, auto (free height), ratio ("16 / 9"). glow (accent shadow, zoom on hover), mark (webicon name in a large tile on the bottom end corner), markAccent. Slots: default (live content, replaces the screenshot), actions (glyphs right in the bar), caption, mark (own mark). Classes: .oc-browser-frame(--minimal/--dark/--tilt/--auto/--glow), __bar, __address, __actions, __view, __mark, __caption body (0.17.0): the compact showcase frame, a div.oc-browser-frame with the bar and one .oc-browser-frame__body (16 / 10, cropped from the top) in place of figure / view / caption: the screenshot itself (src) or a div with the default slot. bodyStyle styles it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `url` | `string` | — |  |
| `src` | `string` | — |  |
| `alt` | `string` | `''` |  |
| `caption` | `string` | — |  |
| `minimal` | `boolean` | — |  |
| `dark` | `boolean` | — |  |
| `tilt` | `boolean` | — |  |
| `auto` | `boolean` | — |  |
| `ratio` | `string` | — |  |
| `glow` | `boolean` | — |  |
| `mark` | `string` | — |  |
| `markAccent` | `string` | — |  |
| `body` | `boolean` | — |  |
| `bodyStyle` | `StyleValue` | — |  |

| Slot |
| --- |
| `actions` |
| `default` |
| `mark` |
| `caption` |

### Blade

#### `<x-oc::browser-frame>`

| Prop | Default |
| --- | --- |
| `url` | `null` |
| `src` | `null` |
| `alt` | `''` |
| `caption` | `null` |
| `minimal` | `false` |
| `dark` | `false` |
| `tilt` | `false` |
| `auto` | `false` |
| `ratio` | `null` |
| `glow` | `false` |
| `mark` | `null` |
| `markAccent` | `null` |
| `body` | `false` |
| `bodyStyle` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`perspective`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`text-overflow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow) | ✓ 1 | ✓ 12 | ✓ 7 | ✓ 1.3 | ✓ 11 | ✓ 18 | ✓ 7 | ✓ 1 | ✓ 1.0 | ✓ 11 |

Notes:

- perspective, Safari iOS: In iOS 13, the perspective property did not function properly. The issues were fixed in iOS 14.
- text-overflow, Firefox: Until Firefox 10, handling of text-overflow on blocks with inline overflow on both horizontal sides was incorrect. Before Firefox 10, if only one value was specified (such as text-overflow: ellipsis;), text was ellipsed on both sides of the block, instead of only the end edge based on the block's text direction.
- text-overflow, Firefox Android: Until Firefox for Android 10, handling of text-overflow on blocks with inline overflow on both horizontal sides was incorrect. Before Firefox for Android 10, if only one value was specified (such as text-overflow: ellipsis;), text was ellipsed on both sides of the block, instead of only the end edge based on the block's text direction.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: <figure>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figure), [MDN: object-position](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-browser-frame.css` | Styles |
| `packages/ui/snippets/browser-frame.html` | Markup |
| `packages/react/src/components/BrowserFrame.tsx` · `packages/vue/src/components/OcBrowserFrame.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/browser-frame.blade.php` | `<x-oc::browser-frame>` |
