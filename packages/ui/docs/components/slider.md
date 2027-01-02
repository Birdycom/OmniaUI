# Slider

Source: https://omniaui.eu/ui/components/slider (version 0.19.10)

A styled native `<input type="range">`. Min, max, step, value, keyboard handling and form submission come from the browser; the CSS draws the track, fill and thumb in theme colors. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/slider.html`.

### As a React component

#### Slider

HTML:

```html
<div class="oc-field max-inline-size-xs">
  <label class="oc-field-label" for="oc-slider-volume">Volume</label>
  <input class="oc-slider" id="oc-slider-volume" type="range" min="0" max="100" value="40" style="--oc-slider-progress: 40%" oninput="this.style.setProperty('--oc-slider-progress', (this.value - this.min) / (this.max - this.min) * 100 + '%')">
</div>
```

React:

```tsx
import { useState } from "react";
import { FormField, Slider } from "@birdycom/omniaui-react";

export function Example() {
  // Slider keeps --oc-slider-progress (the fill) in sync with the value
  const [volume, setVolume] = useState(40);
  return (
    <FormField label="Volume" className="max-inline-size-xs">
      <Slider value={volume} onValueChange={setVolume} />
    </FormField>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFormField, OcSlider } from '@birdycom/omniaui-vue'

const volume = ref(40)
</script>

<template>
  <OcFormField label="Volume" class="max-inline-size-xs" v-slot="f">
    <OcSlider :id="f.id" v-model="volume" />
  </OcFormField>
</template>
```

Blade:

```blade
<div class="max-inline-size-xs">
    <x-oc::slider label="Volume" name="volume" :value="40" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class VolumeSetting extends Component
{
    public int $volume = 40;

    public function render()
    {
        return view('livewire.volume-setting');
    }
}

{{-- resources/views/livewire/volume-setting.blade.php --}}
<div class="max-inline-size-xs">
    <x-oc::slider label="Volume" :value="$volume" wire:model.live="volume" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field max-inline-size-xs">
      <label class="oc-field-label" for="oc-slider-volume">Volume</label>
      <input class="oc-slider" id="oc-slider-volume" type="range" min="0" max="100" value="40" style="--oc-slider-progress: 40%" oninput="this.style.setProperty('--oc-slider-progress', (this.value - this.min) / (this.max - this.min) * 100 + '%')">
    </div>
    """
}
```

### Step, disabled and vertical

#### Step, disabled and vertical

HTML:

```html
<div class="gap-2.5 flex flex-wrap align-items-center">
  <div class="oc-field inline-size-full">
    <div class="flex justify-between align-items-baseline">
      <label class="oc-field-label" for="oc-slider-rating">Rating</label>
      <output for="oc-slider-rating" id="oc-slider-rating-value" class="font-semibold font-num-tabular">3 / 10</output>
    </div>
    <input class="oc-slider" id="oc-slider-rating" type="range" min="0" max="10" step="1" value="3" style="--oc-slider-progress: 30%" oninput="this.style.setProperty('--oc-slider-progress', (this.value - this.min) / (this.max - this.min) * 100 + '%'); document.getElementById('oc-slider-rating-value').value = this.value + ' / 10'">
    <div class="oc-slider-scale" aria-hidden="true"><span>0</span><span></span><span></span><span></span><span></span><span>5</span><span></span><span></span><span></span><span></span><span>10</span></div>
  </div>
  <div class="oc-field inline-size-full">
    <label class="oc-field-label" for="oc-slider-disabled">Disabled</label>
    <input class="oc-slider" id="oc-slider-disabled" type="range" value="60" disabled style="--oc-slider-progress: 60%">
  </div>
  <div class="oc-field justify-items-center">
    <input class="oc-slider oc-slider--vertical" id="oc-slider-level" type="range" value="70" style="--oc-slider-progress: 70%" oninput="this.style.setProperty('--oc-slider-progress', this.value + '%')">
    <label class="oc-field-label" for="oc-slider-level">Level</label>
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { FormField, Slider } from "@birdycom/omniaui-react";

export function Example() {
  const [rating, setRating] = useState(3);
  const [level, setLevel] = useState(70);
  return (
    <div className="gap-2.5 flex flex-wrap align-items-center">
      <div className="oc-field inline-size-full">
        <div className="flex justify-between align-items-baseline">
          <label className="oc-field-label" htmlFor="rating">Rating</label>
          <output htmlFor="rating" className="font-semibold font-num-tabular">{rating} / 10</output>
        </div>
        <Slider id="rating" value={rating} onValueChange={setRating} max={10} step={1} />
        <div className="oc-slider-scale" aria-hidden="true"><span>0</span><span /><span /><span /><span /><span>5</span><span /><span /><span /><span /><span>10</span></div>
      </div>
      <FormField label="Disabled" className="inline-size-full">
        <Slider defaultValue={60} disabled />
      </FormField>
      <div className="oc-field justify-items-center">
        <Slider id="level" value={level} onValueChange={setLevel} vertical />
        <label className="oc-field-label" htmlFor="level">Level</label>
      </div>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFormField, OcSlider } from '@birdycom/omniaui-vue'

const rating = ref(3)
const disabled = ref(60)
const level = ref(70)
</script>

<template>
  <div class="gap-2.5 flex flex-wrap align-items-center">
    <div class="oc-field inline-size-full">
      <div class="flex justify-between align-items-baseline">
        <label class="oc-field-label" for="rating">Rating</label>
        <output for="rating" class="font-semibold font-num-tabular">{{ rating }} / 10</output>
      </div>
      <OcSlider id="rating" v-model="rating" :max="10" :step="1" />
      <div class="oc-slider-scale" aria-hidden="true"><span>0</span><span></span><span></span><span></span><span></span><span>5</span><span></span><span></span><span></span><span></span><span>10</span></div>
    </div>
    <OcFormField label="Disabled" class="inline-size-full" v-slot="f">
      <OcSlider :id="f.id" v-model="disabled" disabled />
    </OcFormField>
    <div class="oc-field justify-items-center">
      <OcSlider id="level" v-model="level" vertical />
      <label class="oc-field-label" for="level">Level</label>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="gap-2.5 flex flex-wrap align-items-center">
    <div class="oc-field inline-size-full">
        <div class="flex justify-between align-items-baseline">
            <label class="oc-field-label" for="rating">Rating</label>
            <output for="rating" id="rating-value" class="font-semibold font-num-tabular">3 / 10</output>
        </div>
        <x-oc::slider id="rating" name="rating" :value="3" :max="10" :step="1" />
        <div class="oc-slider-scale" aria-hidden="true"><span>0</span><span></span><span></span><span></span><span></span><span>5</span><span></span><span></span><span></span><span></span><span>10</span></div>
    </div>
    <x-oc::slider label="Disabled" :value="60" disabled />
    <div class="oc-field justify-items-center">
        <x-oc::slider id="level" name="level" :value="70" vertical />
        <label class="oc-field-label" for="level">Level</label>
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RatingSliders extends Component
{
    public int $rating = 3;

    public int $level = 70;

    public function render()
    {
        return view('livewire.rating-sliders');
    }
}

{{-- resources/views/livewire/rating-sliders.blade.php --}}
<div class="gap-2.5 flex flex-wrap align-items-center">
    <div class="oc-field inline-size-full">
        <div class="flex justify-between align-items-baseline">
            <label class="oc-field-label" for="rating">Rating</label>
            <output for="rating" class="font-semibold font-num-tabular">{{ $rating }} / 10</output>
        </div>
        <x-oc::slider id="rating" :value="$rating" :max="10" :step="1" wire:model.live="rating" />
        <div class="oc-slider-scale" aria-hidden="true"><span>0</span><span></span><span></span><span></span><span></span><span>5</span><span></span><span></span><span></span><span></span><span>10</span></div>
    </div>
    <x-oc::slider label="Disabled" :value="60" disabled />
    <div class="oc-field justify-items-center">
        <x-oc::slider id="level" :value="$level" vertical wire:model="level" />
        <label class="oc-field-label" for="level">Level</label>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-2.5 flex flex-wrap align-items-center">
      <div class="oc-field inline-size-full">
        <div class="flex justify-between align-items-baseline">
          <label class="oc-field-label" for="oc-slider-rating">Rating</label>
          <output for="oc-slider-rating" id="oc-slider-rating-value" class="font-semibold font-num-tabular">3 / 10</output>
        </div>
        <input class="oc-slider" id="oc-slider-rating" type="range" min="0" max="10" step="1" value="3" style="--oc-slider-progress: 30%" oninput="this.style.setProperty('--oc-slider-progress', (this.value - this.min) / (this.max - this.min) * 100 + '%'); document.getElementById('oc-slider-rating-value').value = this.value + ' / 10'">
        <div class="oc-slider-scale" aria-hidden="true"><span>0</span><span></span><span></span><span></span><span></span><span>5</span><span></span><span></span><span></span><span></span><span>10</span></div>
      </div>
      <div class="oc-field inline-size-full">
        <label class="oc-field-label" for="oc-slider-disabled">Disabled</label>
        <input class="oc-slider" id="oc-slider-disabled" type="range" value="60" disabled style="--oc-slider-progress: 60%">
      </div>
      <div class="oc-field justify-items-center">
        <input class="oc-slider oc-slider--vertical" id="oc-slider-level" type="range" value="70" style="--oc-slider-progress: 70%" oninput="this.style.setProperty('--oc-slider-progress', this.value + '%')">
        <label class="oc-field-label" for="oc-slider-level">Level</label>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-slider-scale` | Marks under a stepped slider: one child per step (empty = mark only, a number = mark with a label), each centered under its thumb position. Show the value in an `<output>`. |
| `input.oc-slider` | Range input styled for light and dark |
| `.oc-slider--vertical` | Vertical orientation (writing-mode) |
| `--oc-slider-progress` | Fill length (percent) in Chromium and WebKit |
| `--oc-slider-track / --oc-slider-thumb` | Track thickness and thumb size |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `appearance` | none removes the native look so the pseudo-elements can be styled |
| `accent-color` | Fallback color if pseudo-element styles are ignored |
| `writing-mode` | Vertical slider |

### Anatomy

- **Input**a real range input. Name it with a`<label>`or`aria-label`.
- **Track and fill**`::-webkit-slider-runnable-track`paints the fill from`--oc-slider-progress`; Firefox uses`::-moz-range-progress`.
- **Thumb**round, outlined in the primary color, with a focus ring from`--oc-ring`.

### Accessibility and keyboard

### Accessibility

- Native`role="slider"`with value, min and max announced automatically.
- Show the current value as text next to the slider (an`<output>`) when precision matters.
- For two thumbs (a range) combine two sliders or use a wrapper; a native dual-thumb input does not exist.

### Keyboard

- ←/↓decrease,→/↑increase by one step;PageUp/PageDownlarger steps;Home/Endjump to min and max.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Slider } from "@birdycom/omniaui-react";
<Slider />
<!-- Vue -->
import { OcSlider } from "@birdycom/omniaui-vue";
<OcSlider />
<!-- Laravel Blade -->
<x-oc::slider />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/slider.json` (also in the npm package).

### React

#### `<Slider>`

Native range input (`.oc-slider`) that keeps `--oc-slider-progress` (the fill in Chromium/WebKit) in sync.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `number` |  |
| `defaultValue` | `number` |  |
| `onValueChange` | `(value: number) => void` | The new number after a move (the native `onChange` still fires too). |
| `min` | `number` |  |
| `max` | `number` |  |
| `step` | `number` |  |
| `vertical` | `boolean` | Vertical slider (`oc-slider--vertical`). |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "min" | "max" | "step">`.

### Vue

#### `<OcSlider>`

Native range input. v-model: number. Keeps --oc-slider-progress in sync (the fill for Chromium/WebKit). Native attributes (id, aria-label, disabled...) fall through to the input. Classes: .oc-slider(--vertical)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `number` | `0` |  |
| `max` | `number` | `100` |  |
| `step` | `number` | — |  |
| `vertical` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `number` | `0` |

### Blade

#### `<x-oc::slider>`

| Prop | Default |
| --- | --- |
| `value` | `0` |
| `min` | `0` |
| `max` | `100` |
| `step` | `null` |
| `vertical` | `false` |
| `label` | `null` |
| `id` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`accent-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/accent-color) | ✓ 93 | ✓ 93 | ✓ 92 | ✓ 26.2 | ◐ 79 | ◐ 93 | ✓ 92 | ✓ 26.2 | ◐ 17.0 | ◐ 66 |
| [`writing-mode`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/writing-mode) | ✓ 48 (earlier ◐ -webkit- 8) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 41 | ✓ 10.1 (earlier ◐ -webkit- 5.1) | ✓ 35 (earlier ◐ -webkit- 15) | ✓ 48 (earlier ◐ -webkit- 18) | ✓ 41 | ✓ 10.3 (earlier ◐ -webkit- 5) | ✓ 5.0 (earlier ◐ -webkit- 1.0) | ✓ 35 (earlier ◐ -webkit- 14) |

Notes:

- accent-color, Opera: Opera draws its own form controls and ignores accent-color (tested in Opera 140)
- accent-color, Chrome Android: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- accent-color, Samsung Internet: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- accent-color, Opera Android: partial implementation; Chrome for Android does not maintain minimum contrast for legibility of the control. See bug 343503163.
- writing-mode, Firefox: Firefox 42 added support for bidirectional and RTL scripts in vertical modes.
- writing-mode, Firefox Android: Firefox for Android 42 added support for bidirectional and RTL scripts in vertical modes.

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
| `packages/ui/snippets/slider.html` | Copy-paste markup |
| `packages/react/src/components/Slider.tsx` / `packages/vue/src/components/OcSlider.vue` | Wrappers |
| `resources/views/components/slider.blade.php` | Laravel: `<x-oc::slider>` |
