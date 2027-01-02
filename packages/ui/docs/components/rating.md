# Rating

Source: https://omniaui.eu/ui/components/rating (version 0.19.11)

Stars for reviews. `.oc-rating` shows a score (4.5 fills four and a half stars); `.oc-rating-input` is five radio buttons drawn as stars, with a hover preview, keyboard arrows and a normal form value. Both are CSS only. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/rating.html`.

### Score and summary

Stars for a score you show. Any value works, also halves and tenths.

#### Rating - score and summary

HTML:

```html
<span class="oc-rating" style="--oc-rating: 4.5" role="img" aria-label="4.5 out of 5"></span>
<div class="oc-rating-summary">
  <span class="oc-rating oc-rating--sm" style="--oc-rating: 4.2" role="img" aria-label="4.2 out of 5"></span>
  <span class="oc-rating-summary__score">4.2</span>
  <a class="oc-rating-summary__count" href="#reviews">128 reviews</a>
</div>
<span class="oc-rating oc-rating--lg" style="--oc-rating: 3" role="img" aria-label="3 out of 5"></span>
```

React:

```tsx
import { Rating } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Rating value={4.5} />
      <div className="oc-rating-summary">
        <Rating value={4.2} size="sm" />
        <span className="oc-rating-summary__score">4.2</span>
        <a className="oc-rating-summary__count" href="#reviews">128 reviews</a>
      </div>
      <Rating value={3} size="lg" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcRating } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcRating :value="4.5" />
  <div class="oc-rating-summary">
    <OcRating :value="4.2" size="sm" />
    <span class="oc-rating-summary__score">4.2</span>
    <a class="oc-rating-summary__count" href="#reviews">128 reviews</a>
  </div>
  <OcRating :value="3" size="lg" />
</template>
```

Blade:

```blade
<x-oc::rating :value="4.5" />
<div class="oc-rating-summary">
    <x-oc::rating :value="4.2" size="sm" />
    <span class="oc-rating-summary__score">4.2</span>
    <a class="oc-rating-summary__count" href="#reviews">128 reviews</a>
</div>
<x-oc::rating :value="3" size="lg" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductRating extends Component
{
    public float $score = 4.2;

    public int $reviews = 128;

    public function render()
    {
        return view('livewire.product-rating');
    }
}

{{-- resources/views/livewire/product-rating.blade.php --}}
<div class="oc-rating-summary">
    <x-oc::rating :value="$score" size="sm" />
    <span class="oc-rating-summary__score">{{ $score }}</span>
    <a class="oc-rating-summary__count" href="#reviews">{{ $reviews }} reviews</a>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-rating" style="--oc-rating: 4.5" role="img" aria-label="4.5 out of 5"></span>
    <div class="oc-rating-summary">
      <span class="oc-rating oc-rating--sm" style="--oc-rating: 4.2" role="img" aria-label="4.2 out of 5"></span>
      <span class="oc-rating-summary__score">4.2</span>
      <a class="oc-rating-summary__count" href="#reviews">128 reviews</a>
    </div>
    <span class="oc-rating oc-rating--lg" style="--oc-rating: 3" role="img" aria-label="3 out of 5"></span>
    """
}
```

### Pick a rating

Five radio buttons drawn as stars. Hover them and click one, or use the arrow keys.

#### Rating - pick a rating

HTML:

```html
<fieldset class="oc-rating-input oc-rating-input--lg">
  <legend>Your rating</legend>
  <label><input type="radio" name="oc-rating-demo" value="1"><span>1 star</span></label>
  <label><input type="radio" name="oc-rating-demo" value="2"><span>2 stars</span></label>
  <label><input type="radio" name="oc-rating-demo" value="3"><span>3 stars</span></label>
  <label><input type="radio" name="oc-rating-demo" value="4" checked><span>4 stars</span></label>
  <label><input type="radio" name="oc-rating-demo" value="5"><span>5 stars</span></label>
</fieldset>
```

React:

```tsx
import { useState } from "react";
import { RatingInput } from "@birdycom/omniaui-react";

export function Example() {
  const [rating, setRating] = useState(4);
  return <RatingInput name="rating" legend="Your rating" size="lg" value={rating} onChange={setRating} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcRatingInput } from '@birdycom/omniaui-vue'

const rating = ref(4)
</script>

<template>
  <OcRatingInput v-model="rating" name="rating" legend="Your rating" size="lg" />
</template>
```

Blade:

```blade
<x-oc::rating-input name="rating" legend="Your rating" size="lg" :value="old('rating', 4)" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RateProduct extends Component
{
    public int $rating = 4;

    public function render()
    {
        return view('livewire.rate-product');
    }
}

{{-- resources/views/livewire/rate-product.blade.php --}}
{{-- wire:model goes on the radios, so the stars are written out (<x-oc::rating-input> passes attributes to the fieldset) --}}
<fieldset class="oc-rating-input oc-rating-input--lg">
    <legend>Your rating</legend>
    @foreach (range(1, 5) as $n)
        <label><input type="radio" value="{{ $n }}" wire:model.live="rating"><span>{{ $n === 1 ? '1 star' : $n.' stars' }}</span></label>
    @endforeach
</fieldset>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <fieldset class="oc-rating-input oc-rating-input--lg">
      <legend>Your rating</legend>
      <label><input type="radio" name="oc-rating-demo" value="1"><span>1 star</span></label>
      <label><input type="radio" name="oc-rating-demo" value="2"><span>2 stars</span></label>
      <label><input type="radio" name="oc-rating-demo" value="3"><span>3 stars</span></label>
      <label><input type="radio" name="oc-rating-demo" value="4" checked><span>4 stars</span></label>
      <label><input type="radio" name="oc-rating-demo" value="5"><span>5 stars</span></label>
    </fieldset>
    """
}
```

### Number of stars

Five stars need nothing. Three to ten stars: the class `.oc-rating--max-N`. Any other number: `--oc-rating-max` as data next to the score. The wrappers pick the right one from `max`.

#### Rating - number of stars

HTML:

```html
<span class="oc-rating oc-rating--max-3" style="--oc-rating: 2.5" role="img" aria-label="2.5 out of 3"></span>
<span class="oc-rating oc-rating--max-10" style="--oc-rating: 7.5" role="img" aria-label="7.5 out of 10"></span>
<span class="oc-rating oc-rating--sm" style="--oc-rating: 9; --oc-rating-max: 12" role="img" aria-label="9 out of 12"></span>
```

React:

```tsx
import { Rating } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Rating value={2.5} max={3} />
      <Rating value={7.5} max={10} />
      <Rating value={9} max={12} size="sm" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcRating } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcRating :value="2.5" :max="3" />
  <OcRating :value="7.5" :max="10" />
  <OcRating :value="9" :max="12" size="sm" />
</template>
```

Blade:

```blade
<x-oc::rating :value="2.5" :max="3" />
<x-oc::rating :value="7.5" :max="10" />
<x-oc::rating :value="9" :max="12" size="sm" />
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-rating oc-rating--max-3" style="--oc-rating: 2.5" role="img" aria-label="2.5 out of 3"></span>
    <span class="oc-rating oc-rating--max-10" style="--oc-rating: 7.5" role="img" aria-label="7.5 out of 10"></span>
    <span class="oc-rating oc-rating--sm" style="--oc-rating: 9; --oc-rating-max: 12" role="img" aria-label="9 out of 12"></span>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-rating` | The stars of a score. `--oc-rating` is the score (decimals work), the number of stars is 5 by default. Give it `role="img"` and an `aria-label` ("4.5 out of 5"). |
| `.oc-rating--max-3 … --max-10` | Three to ten stars (0.18.0). Any other number: `--oc-rating-max` as data on the element, next to `--oc-rating`. |
| `.oc-rating--sm / --lg` | Smaller or larger stars (`--oc-rating-size` sets any size). |
| `.oc-rating-summary` | Stars, the score (`__score`) and the number of reviews (`__count`, a link or text) on one line. |
| `fieldset.oc-rating-input` | Five `<label>`s with a radio inside (value 1–5) and a hidden text ("3 stars"). The checked or hovered star fills the stars before it. `--sm` / `--lg` sizes. |
| `--oc-rating-color / --oc-rating-empty` | Colors of the filled and empty stars (default: the warning token and a light muted tone). |

Up to five stars in the input; the display takes 3 to 10 with `.oc-rating--max-N` and any other number with `--oc-rating-max`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Rating } from "@birdycom/omniaui-react";
<Rating />
<!-- Vue -->
import { OcRating } from "@birdycom/omniaui-vue";
<OcRating />
<!-- Laravel Blade -->
<x-oc::rating />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/rating.json` (also in the npm package).

### React

#### `<Rating>`

Stars of a score (`.oc-rating`), halves and decimals included.

| Prop | Type | Description |
| --- | --- | --- |
| `value` _required_ | `number` | The score, e.g. 4.5. |
| `max` | `number` | Number of stars. Default 5. |
| `size` | `"sm" \| "md" \| "lg"` |  |
| `label` | `string` | Accessible text; default "4.5 out of 5". |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcRating>`

Stars of a score (same markup as snippets/rating.html): halves and decimals, any number of stars.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` _required_ | `number` | — |  |
| `max` | `number` | `5` |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `label` | `string` | — |  |

#### `<OcRatingInput>`

Five radio buttons drawn as stars (same markup as snippets/rating.html); v-model is 0 (none) to 5.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — |  |
| `legend` | `string` | `'Rating'` |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `disabled` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `number` | `0` |

### Blade

#### `<x-oc::rating>`

| Prop | Default |
| --- | --- |
| `value` | `0` |
| `max` | `5` |
| `size` | `'md'` |
| `label` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| [`mask-image`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-image) | ✓ 120 (earlier ◐ -webkit- 1) | ✓ 120 (earlier ◐ -webkit- 79) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 4) | ◐ 15 | ✓ 120 (earlier ◐ -webkit- 18) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 3.2) | ✓ 25.0 (earlier ◐ -webkit- 1.0) | ✓ 80 (earlier ◐ -webkit- 14) |
| [`inset`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- mask-image, Opera: with -webkit- prefix
- display: flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.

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
| `packages/ui/src/parts/forms-rating.css` | Styles |
| `packages/ui/snippets/rating.html` | Copy-paste markup |
| `packages/react/src/components/Rating.tsx` / `packages/vue/src/components/OcRating.vue` | Wrappers |
| `resources/views/components/rating.blade.php` | Laravel: `<x-oc::rating>` |
