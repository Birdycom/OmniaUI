# Carousel

Source: https://omniaui.eu/ui/components/carousel (version 0.19.10)

A swipeable, snapping row of slides built from CSS scroll-snap. Where the browser supports `::scroll-button()` and `::scroll-marker` (Chromium 135+), the arrows and dot indicators are drawn by CSS itself; elsewhere anchor-link dots take over. No JavaScript. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/carousel.html`.

### As a React, Vue and Blade component

Use the round arrows, the dots under the slides, a swipe, or Tab to the slides and press the arrow keys. The first slide has no back arrow and the last no next arrow: the row stops at the ends.

#### Carousel

HTML:

```html
<div class="oc-carousel block inline-size-cap-34">
  <div class="oc-carousel-viewport" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Highlights">
    <div class="oc-carousel-item" id="oc-slide-1" role="group" aria-roledescription="slide" aria-label="1 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 1</span></div></div>
    <div class="oc-carousel-item" id="oc-slide-2" role="group" aria-roledescription="slide" aria-label="2 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 2</span></div></div>
    <div class="oc-carousel-item" id="oc-slide-3" role="group" aria-roledescription="slide" aria-label="3 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 3</span></div></div>
    <div class="oc-carousel-item" id="oc-slide-4" role="group" aria-roledescription="slide" aria-label="4 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 4</span></div></div>
  </div>
  <nav class="oc-carousel-dots" aria-label="Choose a slide">
    <a class="oc-carousel-dot" href="#oc-slide-1" aria-label="Slide 1"></a>
    <a class="oc-carousel-dot" href="#oc-slide-2" aria-label="Slide 2"></a>
    <a class="oc-carousel-dot" href="#oc-slide-3" aria-label="Slide 3"></a>
    <a class="oc-carousel-dot" href="#oc-slide-4" aria-label="Slide 4"></a>
  </nav>
</div>
```

React:

```tsx
import { AspectRatio, Carousel, CarouselItem } from "@birdycom/omniaui-react";

// CSS scroll snap does the work; Carousel numbers the slides ("1 of 4") and adds the fallback dots
const slides = ["Slide 1", "Slide 2", "Slide 3", "Slide 4"];

export function Example() {
  return (
    <Carousel label="Highlights" className="inline-size-cap-34">
      {slides.map((title, i) => (
        <CarouselItem key={title} id={"slide-" + (i + 1)}>
          <AspectRatio ratio="wide" center><span className="oc-item-title font-1.7">{title}</span></AspectRatio>
        </CarouselItem>
      ))}
    </Carousel>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAspectRatio, OcCarousel, OcCarouselItem } from '@birdycom/omniaui-vue'

// CSS scroll snap does the work; OcCarousel numbers the slides ("1 of 4") and adds the fallback dots
const slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4']
</script>

<template>
  <OcCarousel label="Highlights" class="inline-size-cap-34">
    <OcCarouselItem v-for="(title, i) in slides" :key="title" :id="'slide-' + (i + 1)">
      <OcAspectRatio ratio="wide" center><span class="oc-item-title font-1.7">{{ title }}</span></OcAspectRatio>
    </OcCarouselItem>
  </OcCarousel>
</template>
```

Blade:

```blade
@php($slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4'])
<x-oc::carousel label="Highlights" class="inline-size-cap-34">
    @foreach ($slides as $i => $title)
        <x-oc::carousel.item id="slide-{{ $i + 1 }}">
            <x-oc::aspect-ratio ratio="wide" center><span class="oc-item-title font-1.7">{{ $title }}</span></x-oc::aspect-ratio>
        </x-oc::carousel.item>
    @endforeach
</x-oc::carousel>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Highlights extends Component
{
    /** @var list<string> */
    public array $slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4'];

    public function render()
    {
        return view('livewire.highlights');
    }
}

{{-- resources/views/livewire/highlights.blade.php --}}
<div>
    <x-oc::carousel label="Highlights" class="inline-size-cap-34">
        @foreach ($slides as $i => $title)
            <x-oc::carousel.item id="slide-{{ $i + 1 }}" wire:key="slide-{{ $i }}">
                <x-oc::aspect-ratio ratio="wide" center><span class="oc-item-title font-1.7">{{ $title }}</span></x-oc::aspect-ratio>
            </x-oc::carousel.item>
        @endforeach
    </x-oc::carousel>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-carousel block inline-size-cap-34">
      <div class="oc-carousel-viewport" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Highlights">
        <div class="oc-carousel-item" id="oc-slide-1" role="group" aria-roledescription="slide" aria-label="1 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 1</span></div></div>
        <div class="oc-carousel-item" id="oc-slide-2" role="group" aria-roledescription="slide" aria-label="2 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 2</span></div></div>
        <div class="oc-carousel-item" id="oc-slide-3" role="group" aria-roledescription="slide" aria-label="3 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 3</span></div></div>
        <div class="oc-carousel-item" id="oc-slide-4" role="group" aria-roledescription="slide" aria-label="4 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 4</span></div></div>
      </div>
      <nav class="oc-carousel-dots" aria-label="Choose a slide">
        <a class="oc-carousel-dot" href="#oc-slide-1" aria-label="Slide 1"></a>
        <a class="oc-carousel-dot" href="#oc-slide-2" aria-label="Slide 2"></a>
        <a class="oc-carousel-dot" href="#oc-slide-3" aria-label="Slide 3"></a>
        <a class="oc-carousel-dot" href="#oc-slide-4" aria-label="Slide 4"></a>
      </nav>
    </div>
    """
}
```

### Loop

Add `.oc-carousel--loop` and two buttons, `.oc-carousel-prev` and `.oc-carousel-next`: after the last slide, next goes back to the first, and previous on the first goes to the last. The browser's own arrows stop at the ends and a click on a pseudo-element cannot be redirected, so this variant needs the small script `@birdycom/omniaui/carousel.js` (`initCarousels()`). Swipe, snapping, the dots and the keyboard stay CSS. Without the script the buttons stay hidden and the CSS arrows remain, so the carousel never breaks.

#### Carousel - loop

HTML:

```html
<!-- Once per page: the loop buttons need the carousel script (npx omniaui copy-js carousel) -->
<script type="module" src="/js/oc-carousel.js"></script>

<div class="oc-carousel oc-carousel--loop block inline-size-cap-34">
  <div class="oc-carousel-viewport" id="oc-loop-carousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Looping highlights">
    <div class="oc-carousel-item" id="oc-loop-slide-1" role="group" aria-roledescription="slide" aria-label="1 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 1</span></div></div>
    <div class="oc-carousel-item" id="oc-loop-slide-2" role="group" aria-roledescription="slide" aria-label="2 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 2</span></div></div>
    <div class="oc-carousel-item" id="oc-loop-slide-3" role="group" aria-roledescription="slide" aria-label="3 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 3</span></div></div>
    <div class="oc-carousel-item" id="oc-loop-slide-4" role="group" aria-roledescription="slide" aria-label="4 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 4 (next: back to 1)</span></div></div>
  </div>
  <button class="oc-carousel-prev" type="button" aria-controls="oc-loop-carousel" aria-label="Previous slide">&larr;</button>
  <button class="oc-carousel-next" type="button" aria-controls="oc-loop-carousel" aria-label="Next slide">&rarr;</button>
  <nav class="oc-carousel-dots" aria-label="Choose a slide">
    <a class="oc-carousel-dot" href="#oc-loop-slide-1" aria-label="Slide 1"></a>
    <a class="oc-carousel-dot" href="#oc-loop-slide-2" aria-label="Slide 2"></a>
    <a class="oc-carousel-dot" href="#oc-loop-slide-3" aria-label="Slide 3"></a>
    <a class="oc-carousel-dot" href="#oc-loop-slide-4" aria-label="Slide 4"></a>
  </nav>
</div>
```

React:

```tsx
import { AspectRatio, Carousel } from "@birdycom/omniaui-react";

// loop: real prev / next buttons; Carousel wires them (carousel.js) after mount
const slides = ["Slide 1", "Slide 2", "Slide 3", "Slide 4 (next: back to 1)"];

export function Example() {
  return (
    <Carousel id="loop-carousel" loop label="Looping highlights" className="inline-size-cap-34">
      {slides.map((title) => (
        <AspectRatio key={title} ratio="wide" center><span className="oc-item-title font-1.7">{title}</span></AspectRatio>
      ))}
    </Carousel>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAspectRatio, OcCarousel, OcCarouselItem } from '@birdycom/omniaui-vue'

// loop: real prev / next buttons; OcCarousel wires them (carousel.js) after mount
const slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4 (next: back to 1)']
</script>

<template>
  <OcCarousel id="loop-carousel" loop label="Looping highlights" class="inline-size-cap-34">
    <OcCarouselItem v-for="title in slides" :key="title">
      <OcAspectRatio ratio="wide" center><span class="oc-item-title font-1.7">{{ title }}</span></OcAspectRatio>
    </OcCarouselItem>
  </OcCarousel>
</template>
```

Blade:

```blade
{{-- Once per page: the loop buttons need the carousel script (npx omniaui copy-js carousel) --}}
<script type="module" src="/js/oc-carousel.js"></script>

@php($slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4 (next: back to 1)'])
<x-oc::carousel id="loop-carousel" loop label="Looping highlights" class="inline-size-cap-34">
    @foreach ($slides as $i => $title)
        <x-oc::carousel.item id="loop-slide-{{ $i + 1 }}">
            <x-oc::aspect-ratio ratio="wide" center><span class="oc-item-title font-1.7">{{ $title }}</span></x-oc::aspect-ratio>
        </x-oc::carousel.item>
    @endforeach
</x-oc::carousel>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LoopHighlights extends Component
{
    /** @var list<string> */
    public array $slides = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4 (next: back to 1)'];

    public function render()
    {
        return view('livewire.loop-highlights');
    }
}

{{-- resources/views/livewire/loop-highlights.blade.php --}}
{{-- once in the layout: <script type="module" src="/js/oc-carousel.js"></script> (npx omniaui copy-js carousel) --}}
<div>
    <x-oc::carousel id="loop-carousel" loop label="Looping highlights" class="inline-size-cap-34">
        @foreach ($slides as $i => $title)
            <x-oc::carousel.item id="loop-slide-{{ $i + 1 }}" wire:key="slide-{{ $i }}">
                <x-oc::aspect-ratio ratio="wide" center><span class="oc-item-title font-1.7">{{ $title }}</span></x-oc::aspect-ratio>
            </x-oc::carousel.item>
        @endforeach
    </x-oc::carousel>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Once per page: the loop buttons need the carousel script (npx omniaui copy-js carousel) -->
    <script type="module" src="/js/oc-carousel.js"></script>

    <div class="oc-carousel oc-carousel--loop block inline-size-cap-34">
      <div class="oc-carousel-viewport" id="oc-loop-carousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Looping highlights">
        <div class="oc-carousel-item" id="oc-loop-slide-1" role="group" aria-roledescription="slide" aria-label="1 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 1</span></div></div>
        <div class="oc-carousel-item" id="oc-loop-slide-2" role="group" aria-roledescription="slide" aria-label="2 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 2</span></div></div>
        <div class="oc-carousel-item" id="oc-loop-slide-3" role="group" aria-roledescription="slide" aria-label="3 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 3</span></div></div>
        <div class="oc-carousel-item" id="oc-loop-slide-4" role="group" aria-roledescription="slide" aria-label="4 of 4"><div class="oc-aspect oc-aspect--wide oc-aspect--center"><span class="oc-item-title font-1.7">Slide 4 (next: back to 1)</span></div></div>
      </div>
      <button class="oc-carousel-prev" type="button" aria-controls="oc-loop-carousel" aria-label="Previous slide">&larr;</button>
      <button class="oc-carousel-next" type="button" aria-controls="oc-loop-carousel" aria-label="Next slide">&rarr;</button>
      <nav class="oc-carousel-dots" aria-label="Choose a slide">
        <a class="oc-carousel-dot" href="#oc-loop-slide-1" aria-label="Slide 1"></a>
        <a class="oc-carousel-dot" href="#oc-loop-slide-2" aria-label="Slide 2"></a>
        <a class="oc-carousel-dot" href="#oc-loop-slide-3" aria-label="Slide 3"></a>
        <a class="oc-carousel-dot" href="#oc-loop-slide-4" aria-label="Slide 4"></a>
      </nav>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-carousel` | Wrapper; --halves, --thirds |
| `.oc-carousel-viewport` | Snap scroller |
| `.oc-carousel-item` | Slide |
| `.oc-carousel-dots / -dot` | Fallback dots for browsers without `::scroll-marker` (Firefox, Safari). With `carousel.js` a click scrolls only the track (a plain link also scrolls the page) and the dot of the slide in view gets `aria-current="true"` |
| `.oc-carousel--loop` | Loops: next on the last slide goes to the first, previous on the first to the last (needs `carousel.js`: `npx omniaui copy-js carousel` puts it in `public/js/oc-carousel.js`) |
| `.oc-carousel-prev / -next` | Buttons of the looping carousel; hidden until the script runs (`data-oc-loop`) |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `scroll-snap-type` | Mandatory snapping on the inline axis |
| `scroll-snap-align` | Slides center when snapped |
| `scroll-marker-group` | Generates the dot indicators |
| `anchor-name` | Arrow buttons anchor to the viewport |
| `scroll-behavior` | Smooth movement for buttons and dots |

### Anatomy

- **Viewport**`display: flex; overflow-x: auto; scroll-snap-type: x mandatory`. Drag, swipe, wheel and keyboard scrolling all work natively.
- **Slides**`flex: 0 0 100%`with`scroll-snap-align: center`;`--halves`/`--thirds`show several at once.
- **Arrows**`::scroll-button(inline-start|inline-end)`, positioned with anchor positioning, disabled automatically at the ends.
- **Dots**`scroll-marker-group: after`and`::scroll-marker`; the current dot uses`:target-current`.
- **Fallback**`.oc-carousel-dots`links jump to a slide id; hidden when markers are supported. In Firefox and Safari they are the dots, and also the only clickable controls (no`::scroll-button`arrows there; swipe, the mouse wheel and the arrow keys still work). Load`carousel.js`so a dot does not move the page.

### Accessibility and keyboard

### Accessibility

- Give the viewport`tabindex="0"`,`role="region"`and a label so keyboard users can scroll it with the arrow keys.
- Slides are`role="group"`with`aria-roledescription="slide"`and "n of m" labels.
- The arrows set`content: "→" / "Next slide"`, so their accessible name is separate from the glyph. Auto-play is deliberately not included.
- Smooth scrolling is only enabled under`prefers-reduced-motion: no-preference`.

### Keyboard

- Tabfocuses the viewport;←/→scroll to the previous or next slide (snap points).
- Arrow buttons and dots (where supported) are focusable and activate withEnter/Space.

## Framework wrappers

The same markup and classes as React and Vue components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Carousel } from "@birdycom/omniaui-react";
<Carousel />
<!-- Vue -->
import { OcCarousel } from "@birdycom/omniaui-vue";
<OcCarousel />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/carousel.json` (also in the npm package).

### React

#### `<Carousel>`

CSS scroll-snap carousel (`.oc-carousel`, `--halves/--thirds/--loop`) with ::scroll-button arrows and ::scroll-marker dots; children become the slides (a `<CarouselItem>` keeps its own props). carousel.js wires the fallback dots and the loop buttons after mount.

| Prop | Type | Description |
| --- | --- | --- |
| `label` | `string` | Accessible name of the viewport (default "Carousel"). |
| `per` | `"halves" \| "thirds"` | Slides per view: halves (2) or thirds (3); default one. |
| `loop` | `boolean` | After the last slide comes the first again: real prev / next buttons (`oc-carousel--loop`). |
| `dots` | `boolean` | Fallback dots (`.oc-carousel-dots`) for browsers without ::scroll-marker (default true). |
| `dotsLabel` | `string` | aria-label of the dots (default "Choose a slide"). |
| `labels` | `{ previous?: string; next?: string }` | Labels of the loop buttons. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcCarousel>`

CSS scroll-snap carousel with ::scroll-button arrows and ::scroll-marker dots (same markup as packages/ui/snippets/carousel.html and carousel-loop.html). Every node in the default slot is a slide (an OcCarouselItem keeps its own attributes). per: halves | thirds. loop: real prev / next buttons that wrap around. dots: fallback links for browsers without ::scroll-marker (default on). carousel.js wires both after mount. Classes: .oc-carousel(--halves/--thirds/--loop), -viewport, -item, -prev, -next, -dots, -dot

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Carousel'` |  |
| `per` | `'halves' \| 'thirds'` | — |  |
| `loop` | `boolean` | — |  |
| `dots` | `boolean` | `true` |  |
| `dotsLabel` | `string` | `'Choose a slide'` |  |
| `labels` | `{ previous?: string; next?: string }` | — |  |

#### `<OcCarouselItem>`

One slide of OcCarousel (OcCarousel sets index and total: aria-label "2 of 4"). Class: .oc-carousel-item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | — |  |
| `total` | `number` | — |  |

| Slot |
| --- |
| `default` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`scroll-snap-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type) | ✓ 69 | ✓ 79 | ✓ 99 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 10.0 | ✓ 48 |
| [`scroll-snap-align`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-align) | ✓ 69 | ✓ 79 | ✓ 68 | ✓ 11 | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 | ✓ 10.0 | ✓ 48 |
| [`scroll-marker-group`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group) | ✓ 135 | ✓ 135 | ✕ | ✕ | ✓ 120 | ✓ 135 | ✕ | ✕ | ✓ 29.0 | ✓ 89 |
| [`anchor-name`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-name) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 27.0 | ✓ 83 |
| [`scroll-behavior`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-behavior) | ✓ 61 | ✓ 79 | ✓ 36 | ✓ 15.4 | ✓ 48 | ✓ 61 | ✓ 36 | ✓ 15.4 | ✓ 8.0 | ✓ 45 |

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
| `packages/ui/snippets/carousel.html` | Copy-paste markup |
| `packages/react/src/components/Carousel.tsx` / `packages/vue/src/components/OcCarousel.vue` | Wrappers |
