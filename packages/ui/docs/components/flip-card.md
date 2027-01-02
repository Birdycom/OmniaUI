# Flip card

Source: https://omniaui.eu/ui/components/flip-card (version 0.19.11)

A card with a front and a back that turns over in 3D: flash cards, "reveal the answer", product details. It flips on a **checkbox** (click or Space), on **hover and focus**, or with the `.is-flipped` class. With reduced motion the faces simply cross-fade. No JavaScript. [All components](../components.md).

## Examples

Click the card (or Tab to it and press Space).

#### Checkbox toggle

HTML:

```html
<div class="oc-flip-card max-inline-size-18">
  <input type="checkbox" class="oc-flip-card__toggle" id="oc-flip-demo">
  <div class="oc-flip-card__inner">
    <div class="oc-flip-card__face oc-flip-card__face--front">
      <p class="oc-flip-card__text">Translate</p>
      <h3 class="oc-flip-card__title">la mariposa</h3>
      <label class="oc-flip-card__flip" for="oc-flip-demo">Show answer</label>
    </div>
    <div class="oc-flip-card__face oc-flip-card__face--back">
      <p class="oc-flip-card__text">Spanish → English</p>
      <h3 class="oc-flip-card__title">the butterfly</h3>
      <label class="oc-flip-card__flip" for="oc-flip-demo">Back to question</label>
    </div>
  </div>
</div>
```

React:

```tsx
import { FlipCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <FlipCard
      frontLabel="Show answer"
      backLabel="Back to question"
      front={<>
        <p className="oc-flip-card__text max-inline-size-18">Translate</p>
        <h3 className="oc-flip-card__title">la mariposa</h3>
      </>}
      back={<>
        <p className="oc-flip-card__text">Spanish → English</p>
        <h3 className="oc-flip-card__title">the butterfly</h3>
      </>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcFlipCard } from "@birdycom/omniaui-vue";

const flipped = ref(false);
</script>

<template>
  <OcFlipCard v-model:flipped="flipped" front-label="Show answer" back-label="Back to question" class="max-inline-size-18">
    <template #front>
      <p class="oc-flip-card__text">Translate</p>
      <h3 class="oc-flip-card__title">la mariposa</h3>
    </template>
    <template #back>
      <p class="oc-flip-card__text">Spanish → English</p>
      <h3 class="oc-flip-card__title">the butterfly</h3>
    </template>
  </OcFlipCard>
</template>
```

Blade:

```blade
<x-oc::flip-card id="oc-flip-demo" front-label="Show answer" back-label="Back to question" class="max-inline-size-18">
    <x-slot:front>
        <p class="oc-flip-card__text">Translate</p>
        <h3 class="oc-flip-card__title">la mariposa</h3>
    </x-slot:front>
    <x-slot:back>
        <p class="oc-flip-card__text">Spanish → English</p>
        <h3 class="oc-flip-card__title">the butterfly</h3>
    </x-slot:back>
</x-oc::flip-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FlipCardCheckboxToggle extends Component
{
    public function render()
    {
        return view('livewire.flip-card-checkbox-toggle');
    }
}

{{-- resources/views/livewire/flip-card-checkbox-toggle.blade.php --}}
<div>
    <x-oc::flip-card id="oc-flip-demo" front-label="Show answer" back-label="Back to question" class="max-inline-size-18">
        <x-slot:front>
            <p class="oc-flip-card__text">Translate</p>
            <h3 class="oc-flip-card__title">la mariposa</h3>
        </x-slot:front>
        <x-slot:back>
            <p class="oc-flip-card__text">Spanish → English</p>
            <h3 class="oc-flip-card__title">the butterfly</h3>
        </x-slot:back>
    </x-oc::flip-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-flip-card max-inline-size-18">
      <input type="checkbox" class="oc-flip-card__toggle" id="oc-flip-demo">
      <div class="oc-flip-card__inner">
        <div class="oc-flip-card__face oc-flip-card__face--front">
          <p class="oc-flip-card__text">Translate</p>
          <h3 class="oc-flip-card__title">la mariposa</h3>
          <label class="oc-flip-card__flip" for="oc-flip-demo">Show answer</label>
        </div>
        <div class="oc-flip-card__face oc-flip-card__face--back">
          <p class="oc-flip-card__text">Spanish → English</p>
          <h3 class="oc-flip-card__title">the butterfly</h3>
          <label class="oc-flip-card__flip" for="oc-flip-demo">Back to question</label>
        </div>
      </div>
    </div>
    """
}
```

### Hover and focus, vertical

`--hover` flips while the pointer is on the card or while it has keyboard focus (`tabindex="0"`). `--vertical` turns it top over bottom.

#### Hover and vertical

HTML:

```html
<div class="oc-flip-card oc-flip-card--hover" tabindex="0" aria-label="Glyph card: hover or focus for the meaning">
  <div class="oc-flip-card__inner">
    <div class="oc-flip-card__face oc-flip-card__face--front"><h3 class="oc-flip-card__title oc-flip-card__title--xl">☉</h3><p class="oc-flip-card__text">Hover me</p></div>
    <div class="oc-flip-card__face oc-flip-card__face--back"><h3 class="oc-flip-card__title">Sun</h3><p class="oc-flip-card__text">A circle with a dot: the sun, a day.</p></div>
  </div>
</div>

<div class="oc-flip-card oc-flip-card--hover oc-flip-card--vertical" tabindex="0" aria-label="Plan card: hover or focus for the price">
  <div class="oc-flip-card__inner">
    <div class="oc-flip-card__face oc-flip-card__face--front"><h3 class="oc-flip-card__title">Pro plan</h3><p class="oc-flip-card__text">Everything a small team needs.</p></div>
    <div class="oc-flip-card__face oc-flip-card__face--back"><h3 class="oc-flip-card__title">€12 / month</h3><p class="oc-flip-card__text">Billed yearly. Cancel any time.</p></div>
  </div>
</div>
```

React:

```tsx
import { FlipCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <FlipCard
        trigger="hover"
        aria-label="Glyph card: hover or focus for the meaning"
        front={<><h3 className="oc-flip-card__title oc-flip-card__title--xl">☉</h3><p className="oc-flip-card__text">Hover me</p></>}
        back={<><h3 className="oc-flip-card__title">Sun</h3><p className="oc-flip-card__text">A circle with a dot: the sun, a day.</p></>}
      />
      <FlipCard
        trigger="hover"
        vertical
        aria-label="Plan card: hover or focus for the price"
        front={<><h3 className="oc-flip-card__title">Pro plan</h3><p className="oc-flip-card__text">Everything a small team needs.</p></>}
        back={<><h3 className="oc-flip-card__title">€12 / month</h3><p className="oc-flip-card__text">Billed yearly. Cancel any time.</p></>}
      />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFlipCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcFlipCard trigger="hover" aria-label="Glyph card: hover or focus for the meaning">
    <template #front><h3 class="oc-flip-card__title oc-flip-card__title--xl">☉</h3><p class="oc-flip-card__text">Hover me</p></template>
    <template #back><h3 class="oc-flip-card__title">Sun</h3><p class="oc-flip-card__text">A circle with a dot: the sun, a day.</p></template>
  </OcFlipCard>

  <OcFlipCard trigger="hover" vertical aria-label="Plan card: hover or focus for the price">
    <template #front><h3 class="oc-flip-card__title">Pro plan</h3><p class="oc-flip-card__text">Everything a small team needs.</p></template>
    <template #back><h3 class="oc-flip-card__title">€12 / month</h3><p class="oc-flip-card__text">Billed yearly. Cancel any time.</p></template>
  </OcFlipCard>
</template>
```

Blade:

```blade
<x-oc::flip-card trigger="hover" aria-label="Glyph card: hover or focus for the meaning">
    <x-slot:front><h3 class="oc-flip-card__title oc-flip-card__title--xl">☉</h3><p class="oc-flip-card__text">Hover me</p></x-slot:front>
    <x-slot:back><h3 class="oc-flip-card__title">Sun</h3><p class="oc-flip-card__text">A circle with a dot: the sun, a day.</p></x-slot:back>
</x-oc::flip-card>

<x-oc::flip-card trigger="hover" vertical aria-label="Plan card: hover or focus for the price">
    <x-slot:front><h3 class="oc-flip-card__title">Pro plan</h3><p class="oc-flip-card__text">Everything a small team needs.</p></x-slot:front>
    <x-slot:back><h3 class="oc-flip-card__title">€12 / month</h3><p class="oc-flip-card__text">Billed yearly. Cancel any time.</p></x-slot:back>
</x-oc::flip-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FlipCardHoverAndVertical extends Component
{
    public function render()
    {
        return view('livewire.flip-card-hover-and-vertical');
    }
}

{{-- resources/views/livewire/flip-card-hover-and-vertical.blade.php --}}
<div>
    <x-oc::flip-card trigger="hover" aria-label="Glyph card: hover or focus for the meaning">
        <x-slot:front><h3 class="oc-flip-card__title oc-flip-card__title--xl">☉</h3><p class="oc-flip-card__text">Hover me</p></x-slot:front>
        <x-slot:back><h3 class="oc-flip-card__title">Sun</h3><p class="oc-flip-card__text">A circle with a dot: the sun, a day.</p></x-slot:back>
    </x-oc::flip-card>

    <x-oc::flip-card trigger="hover" vertical aria-label="Plan card: hover or focus for the price">
        <x-slot:front><h3 class="oc-flip-card__title">Pro plan</h3><p class="oc-flip-card__text">Everything a small team needs.</p></x-slot:front>
        <x-slot:back><h3 class="oc-flip-card__title">€12 / month</h3><p class="oc-flip-card__text">Billed yearly. Cancel any time.</p></x-slot:back>
    </x-oc::flip-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-flip-card oc-flip-card--hover" tabindex="0" aria-label="Glyph card: hover or focus for the meaning">
      <div class="oc-flip-card__inner">
        <div class="oc-flip-card__face oc-flip-card__face--front"><h3 class="oc-flip-card__title oc-flip-card__title--xl">☉</h3><p class="oc-flip-card__text">Hover me</p></div>
        <div class="oc-flip-card__face oc-flip-card__face--back"><h3 class="oc-flip-card__title">Sun</h3><p class="oc-flip-card__text">A circle with a dot: the sun, a day.</p></div>
      </div>
    </div>

    <div class="oc-flip-card oc-flip-card--hover oc-flip-card--vertical" tabindex="0" aria-label="Plan card: hover or focus for the price">
      <div class="oc-flip-card__inner">
        <div class="oc-flip-card__face oc-flip-card__face--front"><h3 class="oc-flip-card__title">Pro plan</h3><p class="oc-flip-card__text">Everything a small team needs.</p></div>
        <div class="oc-flip-card__face oc-flip-card__face--back"><h3 class="oc-flip-card__title">€12 / month</h3><p class="oc-flip-card__text">Billed yearly. Cancel any time.</p></div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-flip-card.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-flip-card` | Card with perspective; `--hover`, `--vertical`, `.is-flipped` |
| `input.oc-flip-card__toggle` | Hidden checkbox that flips the card |
| `.oc-flip-card__inner` | The layer that turns |
| `.oc-flip-card__face--front / --back` | The two sides (back uses the primary color) |
| `.oc-flip-card__title / __text` | Text styles inside a face |
| `label.oc-flip-card__flip` | "Show answer" label; covers the face |
| `--oc-flip-card-turn` | The flipped transform (default `rotateY(180deg)`) |

### How it works

- **One cell**: both faces sit in`grid-area: 1 / 1`, so the card is as tall as the taller face. No fixed height needed.
- **3D**:`perspective`on the card,`transform-style: preserve-3d`on the inner layer,`backface-visibility: hidden`on the faces. The back starts at`rotateY(180deg)`.
- **Toggle**:`.oc-flip-card:has(> .oc-flip-card__toggle:checked)`turns the inner layer. The flip labels point at the checkbox and their`::after`covers the face, so a click anywhere flips.
- **Reduced motion**: under`prefers-reduced-motion: reduce`nothing rotates; the front fades out and the back fades in.

### Accessibility and keyboard

- The toggle is a real checkbox named by its label ("Show answer"):Tabfocuses it,Spaceflips. The focus ring is drawn on the card.
- `backface-visibility`only hides the back visually: screen readers read both faces. That suits flash cards; hide the back with`aria-hidden`from a script if the answer must stay secret.
- Hover cards need`tabindex="0"`and a label, so keyboard users can flip them too.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { FlipCard } from "@birdycom/omniaui-react";
<FlipCard />
<!-- Vue -->
import { OcFlipCard } from "@birdycom/omniaui-vue";
<OcFlipCard />
<!-- Laravel Blade -->
<x-oc::flip-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/flip-card.json` (also in the npm package).

### React

#### `<FlipCard>`

`.oc-flip-card`: front / back card that turns in 3D (cross-fades with reduced motion).

| Prop | Type | Description |
| --- | --- | --- |
| `front` _required_ | `ReactNode` |  |
| `back` _required_ | `ReactNode` |  |
| `trigger` | `"toggle" \| "hover" \| "manual"` | How the card flips. Default "toggle" (click / Space). |
| `flipped` | `boolean` |  |
| `defaultFlipped` | `boolean` |  |
| `onFlippedChange` | `(flipped: boolean) => void` |  |
| `vertical` | `boolean` | Turn top over bottom instead of left over right. |
| `frontLabel` | `ReactNode` | Text of the flip labels (toggle mode). |
| `backLabel` | `ReactNode` |  |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcFlipCard>`

3D flip card (same markup as snippets/flip-card.html). v-model:flipped. trigger: toggle (checkbox, default) | hover (--hover, tabindex 0) | manual (.is-flipped from the model only). Props: vertical, frontLabel, backLabel. Slots: front, back. Classes: .oc-flip-card(--hover/--vertical, .is-flipped), __toggle, __inner, __face(--front/--back), __title, __text, __flip

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `'toggle' \| 'hover' \| 'manual'` | `'toggle'` |  |
| `vertical` | `boolean` | — |  |
| `frontLabel` | `string` | `'Show answer'` |  |
| `backLabel` | `string` | `'Back'` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:flipped` | `boolean` | `false` |

| Slot |
| --- |
| `front` |
| `back` |

### Blade

#### `<x-oc::flip-card>`

| Prop | Default |
| --- | --- |
| `id` | `null` |
| `trigger` | `'toggle'` |
| `flipped` | `false` |
| `vertical` | `false` |
| `frontLabel` | `'Show answer'` |
| `backLabel` | `'Back'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`backface-visibility`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backface-visibility) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 15.4 (earlier ◐ -webkit- 5.1) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 15.4 (earlier ◐ -webkit- 5) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`transform-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-style) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`perspective`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/perspective) | ✓ 36 (earlier ◐ -webkit- 12) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 23 (earlier ◐ -webkit- 15) | ✓ 36 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 3.0 (earlier ◐ -webkit- 1.0) | ✓ 24 (earlier ◐ -webkit- 14) |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`@media prefers-reduced-motion`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) | ✓ 74 | ✓ 79 | ✓ 63 | ✓ 10.1 | ✓ 62 | ✓ 74 | ✓ 64 | ✓ 10.3 | ✓ 11.0 | ✓ 53 |

Notes:

- transform-style, Safari: Before Safari 17, ::before and ::after pseudo elements were not included in the 3D rendering context (see bug 256430).
- perspective, Safari iOS: In iOS 13, the perspective property did not function properly. The issues were fixed in iOS 14.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: backface-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/backface-visibility), [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-flip-card.css` | Styles |
| `packages/ui/snippets/flip-card.html` | Markup |
| `packages/react/src/components/FlipCard.tsx` · `packages/vue/src/components/OcFlipCard.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/flip-card.blade.php` | `<x-oc::flip-card>` |
