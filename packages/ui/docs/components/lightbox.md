# Lightbox

Source: https://omniaui.eu/ui/components/lightbox (version 0.19.10)

A full-screen image viewer on a native `<dialog>`: dark blurred backdrop, previous / next, a "2 / 5" counter and a caption. Thumbnails open it with invoker commands, the photos sit in a scroll-snap track and the arrows are plain links, so it works **without JavaScript**. [All components](../components.md).

## Examples

Click a thumbnail. Use the arrows, swipe, or the arrow keys; Esc or a click on the backdrop closes the viewer. The tiny script only makes each thumbnail open at its own photo.

#### Gallery

HTML:

```html
<div class="oc-lightbox-thumbs">
  <button type="button" class="oc-lightbox-thumb" command="show-modal" commandfor="oc-lightbox-demo" data-oc-lightbox-slide="oc-lightbox-demo-1" aria-label="Open photo 1: Harbour at dawn"><span class="oc-media-art"></span></button>
  <button type="button" class="oc-lightbox-thumb" command="show-modal" commandfor="oc-lightbox-demo" data-oc-lightbox-slide="oc-lightbox-demo-2" aria-label="Open photo 2: Forest trail"><span class="oc-media-art oc-media-art--4"></span></button>
  <button type="button" class="oc-lightbox-thumb" command="show-modal" commandfor="oc-lightbox-demo" data-oc-lightbox-slide="oc-lightbox-demo-3" aria-label="Open photo 3: Desert road"><span class="oc-media-art oc-media-art--6"></span></button>
</div>
<dialog class="oc-lightbox" id="oc-lightbox-demo" closedby="any" aria-label="Photo viewer">
  <div class="oc-lightbox__bar">
    <h2 class="oc-lightbox__title">Holiday photos</h2>
    <button type="button" class="oc-lightbox__close" command="close" commandfor="oc-lightbox-demo" aria-label="Close">✕</button>
  </div>
  <div class="oc-lightbox__track" tabindex="0" autofocus aria-label="Photos, use the arrow keys">
    <figure class="oc-lightbox__slide" id="oc-lightbox-demo-1">
      <div class="oc-lightbox__media"><div class="oc-media-art" role="img" aria-label="Harbour at dawn"></div></div>
      <a class="oc-lightbox__nav oc-lightbox__nav--prev" href="#oc-lightbox-demo-3" aria-label="Previous photo">←</a>
      <a class="oc-lightbox__nav oc-lightbox__nav--next" href="#oc-lightbox-demo-2" aria-label="Next photo">→</a>
      <figcaption class="oc-lightbox__caption"><span class="oc-lightbox__counter">1 / 3</span> Harbour at dawn</figcaption>
    </figure>
    <figure class="oc-lightbox__slide" id="oc-lightbox-demo-2">
      <div class="oc-lightbox__media"><div class="oc-media-art oc-media-art--4" role="img" aria-label="Forest trail"></div></div>
      <a class="oc-lightbox__nav oc-lightbox__nav--prev" href="#oc-lightbox-demo-1" aria-label="Previous photo">←</a>
      <a class="oc-lightbox__nav oc-lightbox__nav--next" href="#oc-lightbox-demo-3" aria-label="Next photo">→</a>
      <figcaption class="oc-lightbox__caption"><span class="oc-lightbox__counter">2 / 3</span> Forest trail</figcaption>
    </figure>
    <figure class="oc-lightbox__slide" id="oc-lightbox-demo-3">
      <div class="oc-lightbox__media"><div class="oc-media-art oc-media-art--6" role="img" aria-label="Desert road"></div></div>
      <a class="oc-lightbox__nav oc-lightbox__nav--prev" href="#oc-lightbox-demo-2" aria-label="Previous photo">←</a>
      <a class="oc-lightbox__nav oc-lightbox__nav--next" href="#oc-lightbox-demo-1" aria-label="Next photo">→</a>
      <figcaption class="oc-lightbox__caption"><span class="oc-lightbox__counter">3 / 3</span> Desert road</figcaption>
    </figure>
  </div>
</dialog>
<script>
document.addEventListener("command", (e) => {
  const id = e.source?.dataset.ocLightboxSlide;
  if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "nearest", inline: "center" }));
}, true);
// Optional: prev / next scroll without putting #slide in the address and the history (without this script they
// are plain links), and closing removes a slide hash of this viewer from the address.
document.addEventListener("click", (e) => {
  const nav = e.target.closest?.("dialog.oc-lightbox a.oc-lightbox__nav");
  const slide = nav && document.getElementById(decodeURIComponent(nav.hash.slice(1)));
  if (!slide) return;
  e.preventDefault();
  slide.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "nearest", inline: "center" });
});
document.addEventListener("close", (e) => {
  const slide = e.target.matches?.("dialog.oc-lightbox") && location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (slide && e.target.contains(slide)) history.replaceState(history.state, "", location.pathname + location.search);
}, true);
</script>
```

React:

```tsx
{/* Thumbnails open the viewer at that photo; prev / next and the arrow keys move through the photos */}
<Lightbox title="Holiday photos" images={[
  { src: "/photos/harbour.jpg", thumb: "/photos/harbour-thumb.jpg", alt: "Harbour at dawn" },
  { src: "/photos/forest.jpg", thumb: "/photos/forest-thumb.jpg", alt: "Forest trail" },
  { src: "/photos/desert.jpg", thumb: "/photos/desert-thumb.jpg", alt: "Desert road" },
]} />
```

Vue:

```vue
<OcLightbox title="Holiday photos" :images="[
  { src: '/photos/harbour.jpg', thumb: '/photos/harbour-thumb.jpg', alt: 'Harbour at dawn' },
  { src: '/photos/forest.jpg', thumb: '/photos/forest-thumb.jpg', alt: 'Forest trail' },
  { src: '/photos/desert.jpg', thumb: '/photos/desert-thumb.jpg', alt: 'Desert road' },
]" />
```

Blade:

```blade
<x-oc::lightbox id="holiday" title="Holiday photos" :images="[
    ['src' => '/photos/harbour.jpg', 'thumb' => '/photos/harbour-thumb.jpg', 'alt' => 'Harbour at dawn'],
    ['src' => '/photos/forest.jpg', 'thumb' => '/photos/forest-thumb.jpg', 'alt' => 'Forest trail'],
    ['src' => '/photos/desert.jpg', 'thumb' => '/photos/desert-thumb.jpg', 'alt' => 'Desert road'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AlbumViewer extends Component
{
    public string $album = 'Holiday photos';

    /** @var list<array{src: string, thumb: string, alt: string}> */
    public array $photos = [
        ['src' => '/photos/harbour.jpg', 'thumb' => '/photos/harbour-thumb.jpg', 'alt' => 'Harbour at dawn'],
        ['src' => '/photos/forest.jpg', 'thumb' => '/photos/forest-thumb.jpg', 'alt' => 'Forest trail'],
        ['src' => '/photos/desert.jpg', 'thumb' => '/photos/desert-thumb.jpg', 'alt' => 'Desert road'],
    ];

    public function render()
    {
        return view('livewire.album-viewer');
    }
}

{{-- resources/views/livewire/album-viewer.blade.php --}}
<div>
    {{-- a native <dialog>: wire:ignore keeps it open while Livewire re-renders the rest --}}
    <div wire:ignore>
        <x-oc::lightbox id="album" :title="$album" :images="$photos" />
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-lightbox-thumbs">
      <button type="button" class="oc-lightbox-thumb" command="show-modal" commandfor="oc-lightbox-demo" data-oc-lightbox-slide="oc-lightbox-demo-1" aria-label="Open photo 1: Harbour at dawn"><span class="oc-media-art"></span></button>
      <button type="button" class="oc-lightbox-thumb" command="show-modal" commandfor="oc-lightbox-demo" data-oc-lightbox-slide="oc-lightbox-demo-2" aria-label="Open photo 2: Forest trail"><span class="oc-media-art oc-media-art--4"></span></button>
      <button type="button" class="oc-lightbox-thumb" command="show-modal" commandfor="oc-lightbox-demo" data-oc-lightbox-slide="oc-lightbox-demo-3" aria-label="Open photo 3: Desert road"><span class="oc-media-art oc-media-art--6"></span></button>
    </div>
    <dialog class="oc-lightbox" id="oc-lightbox-demo" closedby="any" aria-label="Photo viewer">
      <div class="oc-lightbox__bar">
        <h2 class="oc-lightbox__title">Holiday photos</h2>
        <button type="button" class="oc-lightbox__close" command="close" commandfor="oc-lightbox-demo" aria-label="Close">✕</button>
      </div>
      <div class="oc-lightbox__track" tabindex="0" autofocus aria-label="Photos, use the arrow keys">
        <figure class="oc-lightbox__slide" id="oc-lightbox-demo-1">
          <div class="oc-lightbox__media"><div class="oc-media-art" role="img" aria-label="Harbour at dawn"></div></div>
          <a class="oc-lightbox__nav oc-lightbox__nav--prev" href="#oc-lightbox-demo-3" aria-label="Previous photo">←</a>
          <a class="oc-lightbox__nav oc-lightbox__nav--next" href="#oc-lightbox-demo-2" aria-label="Next photo">→</a>
          <figcaption class="oc-lightbox__caption"><span class="oc-lightbox__counter">1 / 3</span> Harbour at dawn</figcaption>
        </figure>
        <figure class="oc-lightbox__slide" id="oc-lightbox-demo-2">
          <div class="oc-lightbox__media"><div class="oc-media-art oc-media-art--4" role="img" aria-label="Forest trail"></div></div>
          <a class="oc-lightbox__nav oc-lightbox__nav--prev" href="#oc-lightbox-demo-1" aria-label="Previous photo">←</a>
          <a class="oc-lightbox__nav oc-lightbox__nav--next" href="#oc-lightbox-demo-3" aria-label="Next photo">→</a>
          <figcaption class="oc-lightbox__caption"><span class="oc-lightbox__counter">2 / 3</span> Forest trail</figcaption>
        </figure>
        <figure class="oc-lightbox__slide" id="oc-lightbox-demo-3">
          <div class="oc-lightbox__media"><div class="oc-media-art oc-media-art--6" role="img" aria-label="Desert road"></div></div>
          <a class="oc-lightbox__nav oc-lightbox__nav--prev" href="#oc-lightbox-demo-2" aria-label="Previous photo">←</a>
          <a class="oc-lightbox__nav oc-lightbox__nav--next" href="#oc-lightbox-demo-1" aria-label="Next photo">→</a>
          <figcaption class="oc-lightbox__caption"><span class="oc-lightbox__counter">3 / 3</span> Desert road</figcaption>
        </figure>
      </div>
    </dialog>
    <script>
    document.addEventListener("command", (e) => {
      const id = e.source?.dataset.ocLightboxSlide;
      if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "nearest", inline: "center" }));
    }, true);
    // Optional: prev / next scroll without putting #slide in the address and the history (without this script they
    // are plain links), and closing removes a slide hash of this viewer from the address.
    document.addEventListener("click", (e) => {
      const nav = e.target.closest?.("dialog.oc-lightbox a.oc-lightbox__nav");
      const slide = nav && document.getElementById(decodeURIComponent(nav.hash.slice(1)));
      if (!slide) return;
      e.preventDefault();
      slide.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "nearest", inline: "center" });
    });
    document.addEventListener("close", (e) => {
      const slide = e.target.matches?.("dialog.oc-lightbox") && location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (slide && e.target.contains(slide)) history.replaceState(history.state, "", location.pathname + location.search);
    }, true);
    </script>
    """
}
```

### Single image

`.oc-lightbox--single` hides the arrows and the counter. Handy for "click to enlarge" on a product photo.

#### Single image

HTML:

```html
<button type="button" class="oc-lightbox-thumb inline-size-14" command="show-modal" commandfor="oc-lightbox-one" aria-label="Enlarge: Studio lamp"><span class="oc-media-art oc-media-art--3"></span></button>
<dialog class="oc-lightbox oc-lightbox--single" id="oc-lightbox-one" closedby="any" aria-label="Studio lamp">
  <div class="oc-lightbox__bar">
    <h2 class="oc-lightbox__title">Studio lamp</h2>
    <button type="button" class="oc-lightbox__close" command="close" commandfor="oc-lightbox-one" aria-label="Close">✕</button>
  </div>
  <div class="oc-lightbox__track">
    <figure class="oc-lightbox__slide">
      <div class="oc-lightbox__media"><div class="oc-media-art oc-media-art--3" role="img" aria-label="Studio lamp"></div></div>
      <figcaption class="oc-lightbox__caption">Brushed brass, 42 cm</figcaption>
    </figure>
  </div>
</dialog>
```

React:

```tsx
<div className="inline-size-14">
  <Lightbox title="Studio lamp" aria-label="Studio lamp" images={[
    { src: "/photos/studio-lamp.jpg", alt: "Studio lamp", caption: "Brushed brass, 42 cm" },
  ]} />
</div>
```

Vue:

```vue
<div class="inline-size-14">
  <OcLightbox title="Studio lamp" label="Studio lamp" :images="[
    { src: '/photos/studio-lamp.jpg', alt: 'Studio lamp', caption: 'Brushed brass, 42 cm' },
  ]" />
</div>
```

Blade:

```blade
<div class="inline-size-14">
    <x-oc::lightbox id="studio-lamp" title="Studio lamp" label="Studio lamp" :images="[
        ['src' => '/photos/studio-lamp.jpg', 'alt' => 'Studio lamp', 'caption' => 'Brushed brass, 42 cm'],
    ]" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductPhoto extends Component
{
    public string $name = 'Studio lamp';

    public string $photo = '/photos/studio-lamp.jpg';

    public string $details = 'Brushed brass, 42 cm';

    public function render()
    {
        return view('livewire.product-photo');
    }
}

{{-- resources/views/livewire/product-photo.blade.php --}}
<div class="inline-size-14" wire:ignore>
    <x-oc::lightbox id="product-photo" :title="$name" :label="$name" :images="[['src' => $photo, 'alt' => $name, 'caption' => $details]]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button type="button" class="oc-lightbox-thumb inline-size-14" command="show-modal" commandfor="oc-lightbox-one" aria-label="Enlarge: Studio lamp"><span class="oc-media-art oc-media-art--3"></span></button>
    <dialog class="oc-lightbox oc-lightbox--single" id="oc-lightbox-one" closedby="any" aria-label="Studio lamp">
      <div class="oc-lightbox__bar">
        <h2 class="oc-lightbox__title">Studio lamp</h2>
        <button type="button" class="oc-lightbox__close" command="close" commandfor="oc-lightbox-one" aria-label="Close">✕</button>
      </div>
      <div class="oc-lightbox__track">
        <figure class="oc-lightbox__slide">
          <div class="oc-lightbox__media"><div class="oc-media-art oc-media-art--3" role="img" aria-label="Studio lamp"></div></div>
          <figcaption class="oc-lightbox__caption">Brushed brass, 42 cm</figcaption>
        </figure>
      </div>
    </dialog>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-lightbox.css`. The viewer is always dark; the thumbnails follow the light / dark theme tokens.

| Class / attribute | Description |
| --- | --- |
| `.oc-lightbox-thumbs / .oc-lightbox-thumb` | Thumbnail grid and the buttons that open the viewer |
| `dialog.oc-lightbox` | Full-screen viewer; `--single` hides nav and counter |
| `.oc-lightbox__bar / __title / __close` | Top bar with title and close button |
| `.oc-lightbox__track` | Snapping row of slides (give it `tabindex="0"`) |
| `figure.oc-lightbox__slide` | One photo; needs an `id` for the nav links |
| `.oc-lightbox__media` | Holds the `img` / `video`, scaled to fit |
| `a.oc-lightbox__nav--prev / --next` | Round arrow links to the previous / next slide |
| `.oc-lightbox__caption / __counter` | Caption with the "n / m" counter |
| `data-oc-lightbox-slide` | Optional: slide id a thumbnail opens (needs the script) |
| `.oc-lightbox__media > picture` | A `<picture>` (animated WebP with a still image) gets the frame and the image fits in it (v0.13.0) |

### Platform features used

| Feature | Role |
| --- | --- |
| `<dialog>` + `::backdrop` | Top layer, focus trap, dark blurred backdrop |
| `command / commandfor` | Open and close without a script |
| `scroll-snap-type` | One photo per screen |
| `backdrop-filter` | Blur behind the viewer |

### How it works without JavaScript

- **Open / close**: thumbnails are`<button command="show-modal" commandfor="…">`; the close button uses`command="close"`.`closedby="any"`closes onEscand on a backdrop click.
- **One dialog, many slides**: the slides sit side by side in`.oc-lightbox__track`with`scroll-snap-type: x mandatory`. Swipe, drag and arrow keys move one photo at a time.
- **Prev / next**are links to the slide`id`s. Following a fragment link scrolls the track to that slide. Point the first "previous" at the last slide to loop.
- **Counter**is plain text per slide ("2 / 5"), so nothing has to be computed.
- **Optional script**(5 lines): listens to the`command`event and jumps to the slide in`data-oc-lightbox-slide`. Without it the viewer opens at the first photo.
- **Older browsers**without invoker commands: add the small invokers polyfill, or call`dialog.showModal()`from a click handler.

### Accessibility and keyboard

- A modal`<dialog>`traps focus and makes the page behind it inert. Give it an`aria-label`(or`aria-labelledby`the title).
- `autofocus`on the track puts focus there when the viewer opens, so←/→work right away.Tabreaches close, previous and next.
- Thumbnail buttons need a label ("Open photo 2: …"); photos need`alt`text (or`role="img"`+`aria-label`for placeholder art).
- The open animation and smooth scrolling only run under`prefers-reduced-motion: no-preference`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Lightbox } from "@birdycom/omniaui-react";
<Lightbox />
<!-- Vue -->
import { OcLightbox } from "@birdycom/omniaui-vue";
<OcLightbox />
<!-- Laravel Blade -->
<x-oc::lightbox />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/lightbox.json` (also in the npm package).

### React

#### `<Lightbox>`

`.oc-lightbox-thumbs` + `<dialog class="oc-lightbox">`. Controlled with `open` / `onOpenChange`, or uncontrolled.

| Prop | Type | Description |
| --- | --- | --- |
| `images` _required_ | `LightboxImage[]` |  |
| `title` | `ReactNode` | Text in the top bar (`oc-lightbox__title`). |
| `thumbnails` | `boolean` | Render the thumbnail grid that opens the viewer. Default true. |

Also accepts the attributes of `Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose">, DialogState`.

### Vue

#### `<OcLightbox>`

Lightbox on a native <dialog> (same markup as snippets/lightbox.html). v-model:open controls it. images: { src?, alt, caption?, thumb? }[] (no src = placeholder art). Prev / next are anchor links; with JavaScript they scroll without putting #slide in the address, and closing removes a slide hash of this viewer. Slot: caption (scoped: { image, index }). Classes: .oc-lightbox(--single), __bar, __title, __close, __track, __slide, __media, __nav(--prev/--next), __caption, __counter; .oc-lightbox-thumbs / -thumb. 0.19.0: open-change (open, details) reports why the dialog opened or closed.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` _required_ | `{ src?: string; alt: string; caption?: string; thumb?: string }[]` | — |  |
| `title` | `string` | — |  |
| `label` | `string` | `'Photo viewer'` |  |
| `thumbnails` | `boolean` | `true` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Event | Arguments |
| --- | --- |
| `open-change` | open: boolean, details: OpenChangeDetails |

| Slot |
| --- |
| `caption` |

### Blade

#### `<x-oc::lightbox>`

| Prop | Default |
| --- | --- |
| `id` | — |
| `images` | `[]` |
| `title` | `null` |
| `label` | `'Photo viewer'` |
| `thumbnails` | `true` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
| `dialog closedby` | ✓ 134 | ✓ 134 | ✓ 141 | ✓ 27.3 | ✓ 119 | ✓ 134 | ✓ 141 | ✓ 27.3 | ✓ 29.0 | ✓ 88 |
| [`scroll-snap-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type) | ✓ 69 | ✓ 79 | ✓ 99 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 10.0 | ✓ 48 |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |
| [`::backdrop`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::backdrop) | ✓ 37 (earlier ◐ -webkit- 32) | ✓ 79 | ✓ 47 | ✓ 15.4 | ✓ 24 (earlier ◐ -webkit- 19) | ✓ 37 (earlier ◐ -webkit- 32) | ✓ 47 | ✓ 15.4 | ✓ 3.0 (earlier ◐ -webkit- 2.0) | ✓ 24 (earlier ◐ -webkit- 19) |

Notes:

- dialog closedby, Chrome: Before Chrome 154, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- dialog closedby, Edge: Before Edge 154, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- dialog closedby, Firefox: Touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 2022750.
- dialog closedby, Opera: Before Opera 138, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- dialog closedby, Chrome Android: Before Chrome Android 154, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- dialog closedby, Firefox Android: Touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 2022750.
- dialog closedby, Opera Android: Before Opera Android 103, touch events on the backdrop with closedby="any" propagate to elements behind the dialog instead of being cancelled. See bug 425579196.
- backdrop-filter, Firefox: Before Firefox 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
- backdrop-filter, Firefox Android: Before Firefox for Android 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

Based on the Birdycom photo viewer, rebuilt CSS-first. See [MDN: <dialog>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog), [MDN: button command](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#command), [MDN: scroll-snap-type](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-type).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-lightbox.css` | Styles |
| `packages/ui/snippets/lightbox.html` | Markup + optional script |
| `packages/react/src/components/Lightbox.tsx` · `packages/vue/src/components/OcLightbox.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/lightbox.blade.php` | `<x-oc::lightbox>` |
