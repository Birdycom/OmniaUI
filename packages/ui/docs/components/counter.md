# Counter

Source: https://omniaui.eu/ui/components/counter (version 0.19.11)

An animated number built with a registered custom property (`@property`) and a CSS counter: the browser animates the value, no JavaScript needed. Optionally it starts when the number scrolls into view.

## Examples

Plain HTML and CSS. Set the target with `--oc-counter-to`. The markup is also available as the snippet `packages/ui/snippets/counter.html`.

The number counts up from 0 to 1250 once, when the page loads. Reload the page to see it again, or use the next examples.

#### Counter

HTML:

```html
<strong class="oc-counter font-2" style="--oc-counter-to: 1250"></strong>
```

React:

```tsx
import { Counter } from "@birdycom/omniaui-react";

export function Example() {
  return <Counter to={1250} onView={false} className="font-2" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCounter } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcCounter :to="1250" :on-view="false" class="font-2" />
</template>
```

Blade:

```blade
<x-oc::counter :to="1250" :on-view="false" class="font-2" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Counter extends Component
{
    public function render()
    {
        return view('livewire.counter');
    }
}

{{-- resources/views/livewire/counter.blade.php --}}
<div>
    <x-oc::counter :to="1250" :on-view="false" class="font-2" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <strong class="oc-counter font-2" style="--oc-counter-to: 1250"></strong>
    """
}
```

### Prefix and suffix

`--oc-counter-prefix` and `--oc-counter-suffix` add text around the number (as CSS strings); `--oc-counter-from` and `--oc-counter-duration` change the start and the speed.

#### Counter - prefix and suffix

HTML:

```html
<strong class="oc-counter font-2" style="--oc-counter-to: 98; --oc-counter-suffix: '%'"></strong>
<strong class="oc-counter font-2" style="--oc-counter-to: 4800; --oc-counter-prefix: '€ '"></strong>
<strong class="oc-counter font-2 oc-counter--duration-3" style="--oc-counter-from: 10; --oc-counter-to: 0"></strong>
```

React:

```tsx
import type { CSSProperties } from "react";
import { Counter } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Counter to={98} suffix="%" onView={false} className="font-2" />
      {/* no prefix prop: set the custom property yourself */}
      <Counter to={4800} onView={false} className="font-2" style={{ "--oc-counter-prefix": "'€ '" } as CSSProperties} />
      <Counter to={0} onView={false} className="font-2 oc-counter--duration-3" style={{ "--oc-counter-from": 10 } as CSSProperties} />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCounter } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcCounter :to="98" suffix="%" :on-view="false" class="font-2" />
  <!-- no prefix prop: set the custom property yourself -->
  <OcCounter :to="4800" :on-view="false" class="font-2" style="--oc-counter-prefix: '€ '" />
  <OcCounter :to="0" :on-view="false" class="font-2 oc-counter--duration-3" style="--oc-counter-from: 10" />
</template>
```

Blade:

```blade
<x-oc::counter :to="98" suffix="%" :on-view="false" class="font-2" />
{{-- no prefix prop: set the custom property yourself --}}
<x-oc::counter :to="4800" :on-view="false" class="font-2" style="--oc-counter-prefix: '€ '" />
<x-oc::counter :to="0" :on-view="false" class="font-2 oc-counter--duration-3" style="--oc-counter-from: 10" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CounterPrefixAndSuffix extends Component
{
    public function render()
    {
        return view('livewire.counter-prefix-and-suffix');
    }
}

{{-- resources/views/livewire/counter-prefix-and-suffix.blade.php --}}
<div>
    <x-oc::counter :to="98" suffix="%" :on-view="false" class="font-2" />
    {{-- no prefix prop: set the custom property yourself --}}
    <x-oc::counter :to="4800" :on-view="false" class="font-2" style="--oc-counter-prefix: '€ '" />
    <x-oc::counter :to="0" :on-view="false" class="font-2 oc-counter--duration-3" style="--oc-counter-from: 10" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <strong class="oc-counter font-2" style="--oc-counter-to: 98; --oc-counter-suffix: '%'"></strong>
    <strong class="oc-counter font-2" style="--oc-counter-to: 4800; --oc-counter-prefix: '€ '"></strong>
    <strong class="oc-counter font-2 oc-counter--duration-3" style="--oc-counter-from: 10; --oc-counter-to: 0"></strong>
    """
}
```

### Start when visible

`.oc-counter--on-view` starts the animation when the number scrolls into view (scroll-driven animation); browsers without it show the end value.

#### Counter - start on view

HTML:

```html
<strong class="oc-counter oc-counter--on-view font-2" style="--oc-counter-to: 1250; --oc-counter-suffix: '+'"></strong>
```

React:

```tsx
import { Counter } from "@birdycom/omniaui-react";

export function Example() {
  // onView is the default: the count starts when the number scrolls into view
  return <Counter to={1250} suffix="+" className="font-2" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCounter } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- on-view is the default: the count starts when the number scrolls into view -->
  <OcCounter :to="1250" suffix="+" class="font-2" />
</template>
```

Blade:

```blade
{{-- on-view is the default: the count starts when the number scrolls into view --}}
<x-oc::counter :to="1250" suffix="+" class="font-2" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CounterStartOnView extends Component
{
    public function render()
    {
        return view('livewire.counter-start-on-view');
    }
}

{{-- resources/views/livewire/counter-start-on-view.blade.php --}}
<div>
    {{-- on-view is the default: the count starts when the number scrolls into view --}}
    <x-oc::counter :to="1250" suffix="+" class="font-2" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <strong class="oc-counter oc-counter--on-view font-2" style="--oc-counter-to: 1250; --oc-counter-suffix: '+'"></strong>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`.

| Class / property | Description |
| --- | --- |
| `.oc-counter` | The number. Put it on an empty element; the value is drawn with a CSS counter. |
| `.oc-counter--on-view` | Starts when the element scrolls into view. |
| `--oc-counter-to` / `--oc-counter-from` | End and start value (whole numbers; start defaults to 0). |
| `--oc-counter-prefix` / `--oc-counter-suffix` | Text before and after the number, as a CSS string (`'€ '`, `'%'`). |
| `--oc-counter-duration` | Length of the animation. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Counter } from "@birdycom/omniaui-react";
<Counter />
<!-- Vue -->
import { OcCounter } from "@birdycom/omniaui-vue";
<OcCounter />
<!-- Laravel Blade -->
<x-oc::counter />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/counter.json` (also in the npm package).

### React

#### `<Counter>`

`<strong class="oc-counter oc-counter--on-view">`: animated number, CSS only.

| Prop | Type | Description |
| --- | --- | --- |
| `to` _required_ | `number` | Target number (`--oc-counter-to`). |
| `suffix` | `string` | Text after the number, e.g. `+` or `%` (`--oc-counter-suffix`). |
| `onView` | `boolean` | Start animating when scrolled into view (default true). |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcCounter>`

Animated number (@property). Starts when scrolled into view unless `onView` is false.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `to` _required_ | `number` | — |  |
| `suffix` | `string` | — |  |
| `onView` | `boolean` | `true` |  |

### Blade

#### `<x-oc::counter>`

| Prop | Default |
| --- | --- |
| `to` | `0` |
| `suffix` | `''` |
| `onView` | `true` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@property`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@property) | ✓ 85 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 71 | ✓ 85 | ✓ 128 | ✓ 16.4 | ✓ 14.0 | ✓ 60 |
| [`counter()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/counter) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9.2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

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
| `packages/ui/snippets/counter.html` | Copy-paste markup |
| `packages/react/src/components/Counter.tsx` / `packages/vue/src/components/OcCounter.vue` | Wrappers |
| `resources/views/components/counter.blade.php` | Laravel: `<x-oc::counter>` |
