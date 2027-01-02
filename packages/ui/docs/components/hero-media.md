# Hero media

Source: https://omniaui.eu/ui/components/hero-media (version 0.19.10)

A hero over the full width with a video or a photo behind the text. The media covers the section, the text stays in the page container, and a dark scrim keeps it readable. Under reduced motion the video does not play and the poster stays. [All components](../components.md).

## Examples

Plain HTML and CSS: the styles come from `packages/ui/src/parts/site-hero-media.css`, no JavaScript.

### Photo behind the text

The photo fills the section with `object-fit: cover`. `.oc-hero-media--scrim-start` darkens the side where the text starts and fades out towards the other side, so the picture stays visible there. The section is dark (`color-scheme: dark`): the title, the lead and the buttons take their dark-mode colors. Below 48rem the text covers the full width and the scrim covers the whole picture. In the demo the height is lowered with `--oc-hero-media-min`. The scrim stays solid under the text column and fades out after it, also in a narrow box; `--oc-scrim-strength` and `--oc-scrim-size` tune it, the same tokens as the [scrim](./scrim.md) component.

#### Hero media - photo

HTML:

```html
<section class="oc-hero-media oc-hero-media--scrim-start w-full oc-hero-media--min-24">
  <img class="oc-hero-media__media" src="/img/blocks/otp-split-photo.webp" alt="">
  <div class="oc-hero-media__content">
    <p class="oc-eyebrow">Company 1</p>
    <h2 class="oc-display oc-display--md">Software that moves your business forward</h2>
    <p class="oc-lead">Web applications, desktop tools and support, built around the way your team works.</p>
    <div class="oc-actions">
      <a class="oc-btn" href="#image">See our work</a>
      <a class="oc-btn oc-btn--outline" href="#image">Get in touch</a>
    </div>
  </div>
</section>
```

React:

```tsx
import { HeroMedia } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <HeroMedia src="/img/hero.webp" type="image" scrim="start">
      <p className="oc-eyebrow">Company 1</p>
      <h1 className="oc-display oc-display--md">Software that moves your business forward</h1>
      <p className="oc-lead">Web applications, desktop tools and support, built around the way your team works.</p>
      <div className="oc-actions">
        <a className="oc-btn" href="/work">See our work</a>
        <a className="oc-btn oc-btn--outline" href="/contact">Get in touch</a>
      </div>
    </HeroMedia>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcHeroMedia } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcHeroMedia src="/img/hero.webp" type="image" scrim="start">
    <p class="oc-eyebrow">Company 1</p>
    <h1 class="oc-display oc-display--md">Software that moves your business forward</h1>
    <p class="oc-lead">Web applications, desktop tools and support, built around the way your team works.</p>
    <div class="oc-actions">
      <a class="oc-btn" href="/work">See our work</a>
      <a class="oc-btn oc-btn--outline" href="/contact">Get in touch</a>
    </div>
  </OcHeroMedia>
</template>
```

Blade:

```blade
<x-oc::hero-media src="/img/hero.webp" type="image" scrim="start">
    <p class="oc-eyebrow">Company 1</p>
    <h1 class="oc-display oc-display--md">Software that moves your business forward</h1>
    <p class="oc-lead">Web applications, desktop tools and support, built around the way your team works.</p>
    <div class="oc-actions">
        <a class="oc-btn" href="/work">See our work</a>
        <a class="oc-btn oc-btn--outline" href="/contact">Get in touch</a>
    </div>
</x-oc::hero-media>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeroMediaPhoto extends Component
{
    public function render()
    {
        return view('livewire.hero-media-photo');
    }
}

{{-- resources/views/livewire/hero-media-photo.blade.php --}}
<div>
    <x-oc::hero-media src="/img/hero.webp" type="image" scrim="start">
        <p class="oc-eyebrow">Company 1</p>
        <h1 class="oc-display oc-display--md">Software that moves your business forward</h1>
        <p class="oc-lead">Web applications, desktop tools and support, built around the way your team works.</p>
        <div class="oc-actions">
            <a class="oc-btn" href="/work">See our work</a>
            <a class="oc-btn oc-btn--outline" href="/contact">Get in touch</a>
        </div>
    </x-oc::hero-media>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-hero-media oc-hero-media--scrim-start w-full oc-hero-media--min-24">
      <img class="oc-hero-media__media" src="/img/blocks/otp-split-photo.webp" alt="">
      <div class="oc-hero-media__content">
        <p class="oc-eyebrow">Company 1</p>
        <h2 class="oc-display oc-display--md">Software that moves your business forward</h2>
        <p class="oc-lead">Web applications, desktop tools and support, built around the way your team works.</p>
        <div class="oc-actions">
          <a class="oc-btn" href="#image">See our work</a>
          <a class="oc-btn oc-btn--outline" href="#image">Get in touch</a>
        </div>
      </div>
    </section>
    """
}
```

### Video with a poster, text centered

For a video the components write a muted, looping `<video>` with `playsinline` and `aria-hidden="true"`, and put the file in `<source media="(prefers-reduced-motion: no-preference)">`. With reduced motion no source matches, the video never loads and the `poster` stays as a still picture. `scrim="full"` darkens the whole picture, `align="center"` centers the text. The preview plays a short looping clip; with reduced motion you see the poster.

#### Hero media - video

HTML:

```html
<section class="oc-hero-media oc-hero-media--scrim oc-hero-media--center w-full oc-hero-media--min-24">
  <video class="oc-hero-media__media" poster="/media/hero-loop.jpg" autoplay="" muted="" loop="" playsinline="" preload="metadata" aria-hidden="true"><source src="/media/hero-loop.webm" type="video/webm" media="(prefers-reduced-motion: no-preference)"></video>
  <div class="oc-hero-media__content">
    <p class="oc-eyebrow">Customer 1</p>
    <h2 class="oc-display oc-display--md">Every order on time</h2>
    <p class="oc-lead">From the first quote to the last invoice, in one place.</p>
    <div class="oc-actions"> <a class="oc-btn" href="#video">Start a project</a> </div>
  </div>
</section>
```

React:

```tsx
import { HeroMedia } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <HeroMedia src="/media/hero-loop.webm" poster="/media/hero-loop.jpg" scrim="full" align="center">
      <p className="oc-eyebrow">Customer 1</p>
      <h1 className="oc-display oc-display--md">Every order on time</h1>
      <p className="oc-lead">From the first quote to the last invoice, in one place.</p>
      <div className="oc-actions">
        <a className="oc-btn" href="/contact">Start a project</a>
      </div>
    </HeroMedia>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcHeroMedia } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcHeroMedia src="/media/hero-loop.webm" poster="/media/hero-loop.jpg" scrim="full" align="center">
    <p class="oc-eyebrow">Customer 1</p>
    <h1 class="oc-display oc-display--md">Every order on time</h1>
    <p class="oc-lead">From the first quote to the last invoice, in one place.</p>
    <div class="oc-actions">
      <a class="oc-btn" href="/contact">Start a project</a>
    </div>
  </OcHeroMedia>
</template>
```

Blade:

```blade
<x-oc::hero-media src="/media/hero-loop.webm" poster="/media/hero-loop.jpg" scrim="full" align="center">
    <p class="oc-eyebrow">Customer 1</p>
    <h1 class="oc-display oc-display--md">Every order on time</h1>
    <p class="oc-lead">From the first quote to the last invoice, in one place.</p>
    <div class="oc-actions">
        <a class="oc-btn" href="/contact">Start a project</a>
    </div>
</x-oc::hero-media>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HeroMediaVideo extends Component
{
    public function render()
    {
        return view('livewire.hero-media-video');
    }
}

{{-- resources/views/livewire/hero-media-video.blade.php --}}
<div>
    <x-oc::hero-media src="/media/hero-loop.webm" poster="/media/hero-loop.jpg" scrim="full" align="center">
        <p class="oc-eyebrow">Customer 1</p>
        <h1 class="oc-display oc-display--md">Every order on time</h1>
        <p class="oc-lead">From the first quote to the last invoice, in one place.</p>
        <div class="oc-actions">
            <a class="oc-btn" href="/contact">Start a project</a>
        </div>
    </x-oc::hero-media>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-hero-media oc-hero-media--scrim oc-hero-media--center w-full oc-hero-media--min-24">
      <video class="oc-hero-media__media" poster="/media/hero-loop.jpg" autoplay="" muted="" loop="" playsinline="" preload="metadata" aria-hidden="true"><source src="/media/hero-loop.webm" type="video/webm" media="(prefers-reduced-motion: no-preference)"></video>
      <div class="oc-hero-media__content">
        <p class="oc-eyebrow">Customer 1</p>
        <h2 class="oc-display oc-display--md">Every order on time</h2>
        <p class="oc-lead">From the first quote to the last invoice, in one place.</p>
        <div class="oc-actions"> <a class="oc-btn" href="#video">Start a project</a> </div>
      </div>
    </section>
    """
}
```

### Sticky photo, text that scrolls over it

With `.oc-hero-media--sticky` the photo stays on screen while the text scrolls over it. The section runs over `--oc-hero-media-span` screen heights (default `200svh`); give every step its own screen with a `min-h-svh` block in the content.

#### Hero media - sticky

HTML:

```html
<!-- Here in a scroll box of half a screen; on a page the section scrolls with the page and needs no box -->
<div class="h-50svh overflow-y-auto">
<section class="oc-hero-media oc-hero-media--scrim oc-hero-media--sticky w-full">
  <img class="oc-hero-media__media" src="/img/blocks/hero-sticky-dashboard.jpg" alt="">
  <div class="oc-hero-media__content">
    <div class="min-h-svh flex flex-col justify-center">
      <p class="oc-eyebrow">Company 1</p>
      <h2 class="oc-display oc-display--md">Step 1: we listen</h2>
      <p class="oc-lead">We start with your process, so the software fits the way your team already works.</p>
    </div>
    <div class="min-h-svh flex flex-col justify-center">
      <p class="oc-eyebrow">Company 1</p>
      <h2 class="oc-display oc-display--md">Step 2: we build</h2>
      <p class="oc-lead">We build in short steps and show you progress along the way.</p>
    </div>
  </div>
</section>
</div>
```

## Reference

Styles live in `packages/ui/src/parts/site-hero-media.css`. Wrappers: `HeroMedia` (React), `OcHeroMedia` (Vue), `<x-oc::hero-media>` (Blade).

| Class / custom property | Description |
| --- | --- |
| `.oc-hero-media` | The section: full width, dark color scheme, at least `--oc-hero-media-min` high (default `clamp(26rem, 72vh, 46rem)`) |
| `.oc-hero-media__media` | The `video` or `img`: fills the section, `object-fit: cover`, position `--oc-hero-media-position` |
| `.oc-hero-media__content` | The text in the page container (`--oc-container`); each child at most `--oc-hero-media-measure` (40rem) wide |
| `.oc-hero-media--scrim-start / --scrim-end` | Dark layer on the side where the text starts / on the other side, fading out; a full layer below 48rem |
| `.oc-hero-media--scrim` | Dark layer over the whole picture (`--oc-hero-media-scrim-full`) |
| `.oc-hero-media--center / --end` | Text centered / at the end side (start again on a phone) |
| `--oc-hero-media-scrim` | Color of the dark side of the scrim |
| `--oc-hero-media-bg` | Color behind the media while it loads |

### Props

| Prop | Description |
| --- | --- |
| `src` | Video or image file |
| `type` | `video` or `image`; default video for .mp4, .webm, .ogv and .mov |
| `poster` | Still picture of the video (while loading and under reduced motion) |
| `mediaType` / `media-type` | MIME type of the video source; default from the extension |
| `alt` | Text of an image; empty (default) for a decorative picture |
| `scrim` | `start` (default), `end`, `full` or `none` |
| `align` | `start` (default), `center` or `end` |

### Accessibility

- The video is decorative:`aria-hidden="true"`, muted, no controls. Put the message in the text, not in the video.
- Reduced motion: the source only matches`(prefers-reduced-motion: no-preference)`, so the video does not load and the poster stays.
- Contrast: the scrim keeps light text at WCAG AA on a light picture. With`scrim="none"`check the contrast yourself.
- Use one`h1`per page: in a page hero the title is the`h1`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { HeroMedia } from "@birdycom/omniaui-react";
<HeroMedia />
<!-- Vue -->
import { OcHeroMedia } from "@birdycom/omniaui-vue";
<OcHeroMedia />
<!-- Laravel Blade -->
<x-oc::hero-media />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/hero-media.json` (also in the npm package).

### React

#### `<HeroMedia>`

Hero over the full width with a video or photo behind the text (`.oc-hero-media`, `--scrim-start/--scrim-end/--scrim`, `--center/--end`).

| Prop | Type | Description |
| --- | --- | --- |
| `src` _required_ | `string` | Video or image file behind the text. |
| `type` | `"video" \| "image"` | "video" or "image"; default: video for .mp4 / .webm / .ogv / .mov, otherwise image. |
| `poster` | `string` | Still image of the video: shown while it loads and instead of the video under reduced motion. |
| `mediaType` | `string` | MIME type of the video source (default from the extension, e.g. video/webm). |
| `alt` | `string` | Alternative text of an image; empty (default) = decorative. A video is always aria-hidden. |
| `scrim` | `HeroMediaScrim` | Dark layer for readable text: on the side where the text starts (default), the other side, everything, or none. |
| `align` | `HeroMediaAlign` | Position of the text in the container. |
| `children` | `ReactNode` | Text, buttons. |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcHeroMedia>`

Hero over the full width with a video or photo behind the text (.oc-hero-media). `type` defaults to video for .mp4 / .webm / .ogv / .mov. A video gets the poster and plays only without reduced motion (the source has media="(prefers-reduced-motion: no-preference)"). `scrim`: start (default) | end | full | none. `align`: start | center | end. Slot: default (text, buttons).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` _required_ | `string` | — |  |
| `type` | `'video' \| 'image'` | — |  |
| `poster` | `string` | — |  |
| `mediaType` | `string` | — | MIME type of the video source (default from the extension). |
| `alt` | `string` | `''` | Alternative text of an image; empty (default) = decorative. |
| `scrim` | `'start' \| 'end' \| 'full' \| 'none'` | `'start'` |  |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::hero-media>`

| Prop | Default |
| --- | --- |
| `src` | `null` |
| `type` | `null` |
| `poster` | `null` |
| `mediaType` | `null` |
| `alt` | `''` |
| `scrim` | `'start'` |
| `align` | `'start'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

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
| `packages/ui/src/parts/site-hero-media.css` | Styles |
| `packages/ui/snippets/hero-media.html` | Copy-paste markup |
| `packages/react/src/components/HeroMedia.tsx` / `packages/vue/src/components/OcHeroMedia.vue` | Wrappers |
| `resources/views/components/hero-media.blade.php` | Laravel: `<x-oc::hero-media>` |
