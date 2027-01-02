# Document viewer

Source: https://omniaui.eu/ui/components/doc-viewer (version 0.19.11)

A PDF, video or image shown inline in a card with a label, and a full-screen view on a native `<dialog>`. The expand button (or the whole preview) opens it with invoker commands, so no JavaScript is needed. Install with `npx omniaui add doc-viewer`. [All components](../components.md).

## Example

Click the expand button on the PDF card or the video preview. Esc, the close button or a click on the backdrop closes the view. The pictures here stand in for the real files; put an `<iframe>` (PDF), `<video>` or `<img>` in the frame.

#### Document viewer

HTML:

```html
<div class="oc-doc-viewer-grid">
  <figure class="oc-doc-viewer">
    <figcaption class="oc-doc-viewer__bar">
      <span class="oc-doc-viewer__label">Quote 1</span>
      <span class="oc-doc-viewer__meta">PDF · 2.4 MB</span>
      <button type="button" class="oc-doc-viewer__expand" command="show-modal" commandfor="oc-doc-viewer-demo-pdf" aria-label="Open Quote 1 full screen">⤢</button>
    </figcaption>
    <div class="oc-doc-viewer__frame">
      <img src="/img/blocks/quote-lines.jpg" alt="First page of Quote 1" class="inline-size-full block-size-full block oc-doc-viewer-img--cover oc-doc-viewer-img--top-left" loading="lazy">
    </div>
  </figure>

  <figure class="oc-doc-viewer oc-doc-viewer--video">
    <figcaption class="oc-doc-viewer__bar">
      <span class="oc-doc-viewer__label">Site visit</span>
      <span class="oc-doc-viewer__meta">1:42</span>
    </figcaption>
    <div class="oc-doc-viewer__frame">
      <img src="/img/blocks/auth-split-photo.webp" alt="Video still: site visit" class="inline-size-full block-size-full block oc-doc-viewer-img--cover" loading="lazy">
      <button type="button" class="oc-doc-viewer__open" command="show-modal" commandfor="oc-doc-viewer-demo-video">Click for full screen</button>
    </div>
  </figure>
</div>

<dialog class="oc-doc-viewer-dialog" id="oc-doc-viewer-demo-pdf" closedby="any" aria-labelledby="oc-doc-viewer-demo-pdf-title">
  <div class="oc-doc-viewer-dialog__bar">
    <h2 class="oc-doc-viewer-dialog__title" id="oc-doc-viewer-demo-pdf-title">Quote 1</h2>
    <div class="oc-doc-viewer-dialog__actions">
      <a class="oc-btn oc-btn--outline oc-btn--sm" href="#quote-1.pdf">Download</a>
      <button type="button" class="oc-doc-viewer-dialog__close" command="close" commandfor="oc-doc-viewer-demo-pdf" aria-label="Close">✕</button>
    </div>
  </div>
  <div class="oc-doc-viewer-dialog__body">
    <img src="/img/blocks/quote-lines.jpg" alt="Quote 1" class="inline-size-full block block-size-full object-contain" loading="lazy">
  </div>
</dialog>

<dialog class="oc-doc-viewer-dialog oc-doc-viewer-dialog--video" id="oc-doc-viewer-demo-video" closedby="any" aria-labelledby="oc-doc-viewer-demo-video-title">
  <div class="oc-doc-viewer-dialog__bar">
    <h2 class="oc-doc-viewer-dialog__title" id="oc-doc-viewer-demo-video-title">Site visit</h2>
    <button type="button" class="oc-doc-viewer-dialog__close" command="close" commandfor="oc-doc-viewer-demo-video" aria-label="Close">✕</button>
  </div>
  <div class="oc-doc-viewer-dialog__body">
    <img src="/img/blocks/auth-split-photo.webp" alt="Site visit video" class="inline-size-full block block-size-full object-contain" loading="lazy">
  </div>
</dialog>
```

React:

```tsx
import { DocViewer } from "@birdycom/omniaui-react";

const documents = [
  { label: "Quote 1", meta: "PDF · 2.4 MB", src: "/files/quote-1.pdf", alt: "First page of Quote 1", download: "/files/quote-1.pdf" },
  { label: "Site visit", meta: "1:42", type: "video" as const, src: "/files/site-visit.mp4", alt: "Video still: site visit" },
];

export function Example() {
  return (
    <DocViewer idPrefix="oc-doc-viewer-demo" items={documents} />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDocViewer } from "@birdycom/omniaui-vue";

const documents = [
  { label: "Quote 1", meta: "PDF · 2.4 MB", src: "/files/quote-1.pdf", alt: "First page of Quote 1", download: "/files/quote-1.pdf" },
  { label: "Site visit", meta: "1:42", type: "video" as const, src: "/files/site-visit.mp4", alt: "Video still: site visit" },
];
</script>

<template>
  <OcDocViewer id-prefix="oc-doc-viewer-demo" :items="documents" />
</template>
```

Blade:

```blade
<x-oc::doc-viewer id="oc-doc-viewer-demo" :items="[
    ['label' => 'Quote 1', 'meta' => 'PDF · 2.4 MB', 'src' => '/files/quote-1.pdf', 'alt' => 'First page of Quote 1', 'download' => '/files/quote-1.pdf'],
    ['label' => 'Site visit', 'meta' => '1:42', 'type' => 'video', 'src' => '/files/site-visit.mp4', 'alt' => 'Video still: site visit'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DocViewerDocumentViewer extends Component
{
    public array $documents = [
        ['label' => 'Quote 1', 'meta' => 'PDF · 2.4 MB', 'src' => '/files/quote-1.pdf', 'alt' => 'First page of Quote 1', 'download' => '/files/quote-1.pdf'],
        ['label' => 'Site visit', 'meta' => '1:42', 'type' => 'video', 'src' => '/files/site-visit.mp4', 'alt' => 'Video still: site visit'],
    ];

    public function render()
    {
        return view('livewire.doc-viewer-document-viewer');
    }
}

{{-- resources/views/livewire/doc-viewer-document-viewer.blade.php --}}
<div>
    <x-oc::doc-viewer id="oc-doc-viewer-demo" :items="$documents" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-doc-viewer-grid">
      <figure class="oc-doc-viewer">
        <figcaption class="oc-doc-viewer__bar">
          <span class="oc-doc-viewer__label">Quote 1</span>
          <span class="oc-doc-viewer__meta">PDF · 2.4 MB</span>
          <button type="button" class="oc-doc-viewer__expand" command="show-modal" commandfor="oc-doc-viewer-demo-pdf" aria-label="Open Quote 1 full screen">⤢</button>
        </figcaption>
        <div class="oc-doc-viewer__frame">
          <img src="/img/blocks/quote-lines.jpg" alt="First page of Quote 1" class="inline-size-full block-size-full block oc-doc-viewer-img--cover oc-doc-viewer-img--top-left" loading="lazy">
        </div>
      </figure>

      <figure class="oc-doc-viewer oc-doc-viewer--video">
        <figcaption class="oc-doc-viewer__bar">
          <span class="oc-doc-viewer__label">Site visit</span>
          <span class="oc-doc-viewer__meta">1:42</span>
        </figcaption>
        <div class="oc-doc-viewer__frame">
          <img src="/img/blocks/auth-split-photo.webp" alt="Video still: site visit" class="inline-size-full block-size-full block oc-doc-viewer-img--cover" loading="lazy">
          <button type="button" class="oc-doc-viewer__open" command="show-modal" commandfor="oc-doc-viewer-demo-video">Click for full screen</button>
        </div>
      </figure>
    </div>

    <dialog class="oc-doc-viewer-dialog" id="oc-doc-viewer-demo-pdf" closedby="any" aria-labelledby="oc-doc-viewer-demo-pdf-title">
      <div class="oc-doc-viewer-dialog__bar">
        <h2 class="oc-doc-viewer-dialog__title" id="oc-doc-viewer-demo-pdf-title">Quote 1</h2>
        <div class="oc-doc-viewer-dialog__actions">
          <a class="oc-btn oc-btn--outline oc-btn--sm" href="#quote-1.pdf">Download</a>
          <button type="button" class="oc-doc-viewer-dialog__close" command="close" commandfor="oc-doc-viewer-demo-pdf" aria-label="Close">✕</button>
        </div>
      </div>
      <div class="oc-doc-viewer-dialog__body">
        <img src="/img/blocks/quote-lines.jpg" alt="Quote 1" class="inline-size-full block block-size-full object-contain" loading="lazy">
      </div>
    </dialog>

    <dialog class="oc-doc-viewer-dialog oc-doc-viewer-dialog--video" id="oc-doc-viewer-demo-video" closedby="any" aria-labelledby="oc-doc-viewer-demo-video-title">
      <div class="oc-doc-viewer-dialog__bar">
        <h2 class="oc-doc-viewer-dialog__title" id="oc-doc-viewer-demo-video-title">Site visit</h2>
        <button type="button" class="oc-doc-viewer-dialog__close" command="close" commandfor="oc-doc-viewer-demo-video" aria-label="Close">✕</button>
      </div>
      <div class="oc-doc-viewer-dialog__body">
        <img src="/img/blocks/auth-split-photo.webp" alt="Site visit video" class="inline-size-full block block-size-full object-contain" loading="lazy">
      </div>
    </dialog>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-doc-viewer.css`. Colors are Omnia theme tokens only.

| Class / attribute | Description |
| --- | --- |
| `.oc-doc-viewer-grid` | Optional grid of cards (auto-fill, minimum 15rem) |
| `figure.oc-doc-viewer` | One card; `--video` 16 : 9 dark frame, `--image` natural height |
| `.oc-doc-viewer__bar / __label / __meta` | Caption row: name and small meta text (type, size, duration) |
| `button.oc-doc-viewer__expand` | Opens the dialog: `command="show-modal" commandfor="id"` |
| `.oc-doc-viewer__frame` | Holds the `iframe`, `video`, `img` or `object` |
| `button.oc-doc-viewer__open` | Optional: covers the preview, "Click for full screen" appears on hover and focus |
| `dialog.oc-doc-viewer-dialog` | Full-screen view; `--video` is dark |
| `.oc-doc-viewer-dialog__bar / __title / __actions / __close / __body` | Top bar with title, extra actions (download) and close; the body fills the rest |

### Platform features used

| Feature | Role |
| --- | --- |
| `<dialog>` + `closedby="any"` | Top layer, focus trap, closes with Esc or backdrop click |
| `command / commandfor` | Open and close without a script |
| `aspect-ratio` | A4 and 16 : 9 frames |

### Real files

```html
<div class="oc-doc-viewer__frame">
  <iframe src="/files/brochure.pdf#toolbar=0&view=FitH" title="Quote 1" loading="lazy"></iframe>
</div>
<div class="oc-doc-viewer__frame">
  <video src="/files/visit.mp4" controls preload="metadata" poster="/files/visit.jpg"></video>
</div>
```

The frame is A4 (1 : 1.414) by default, 16 : 9 with `--video` and free with `--image`. In the dialog the same element fills the whole body.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { DocViewer } from "@birdycom/omniaui-react";
<DocViewer />
<!-- Vue -->
import { OcDocViewer } from "@birdycom/omniaui-vue";
<OcDocViewer />
<!-- Laravel Blade -->
<x-oc::doc-viewer />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/doc-viewer.json` (also in the npm package).

### React

#### `<DocViewer>`

`.oc-doc-viewer-grid` of `figure.oc-doc-viewer` cards, each with its `dialog.oc-doc-viewer-dialog`.

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `DocViewerItem[]` | The documents; nothing renders without them (0.18.1). |
| `openText` | `ReactNode` | Text of the frame button (default "Click for full screen"). |
| `downloadText` | `ReactNode` |  |
| `idPrefix` | `string` | Prefix for generated dialog ids. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcDocViewer>`

PDF, video or image cards with a full-screen view (same markup as snippets/doc-viewer.html). No JavaScript: the buttons open the dialog with invoker commands (command="show-modal" commandfor), closedby="any" closes it. items: { label, meta?, src?, type?: pdf|video|image, id?, alt?, art?, download?, open?: bar|frame, fullscreen? }[] Classes: .oc-doc-viewer-grid, .oc-doc-viewer(--video/--image) __bar __label __meta __expand __frame __open; .oc-doc-viewer-dialog(--video) __bar __title __actions __close __body

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `DocViewerItem[]` | `() => []` |  |
| `openText` | `string` | `'Click for full screen'` |  |
| `downloadText` | `string` | `'Download'` |  |
| `idPrefix` | `string` | — |  |

### Blade

#### `<x-oc::doc-viewer>`

| Prop | Default |
| --- | --- |
| `id` | `'oc-doc-viewer'` |
| `items` | `[]` |
| `openText` | `'Click for full screen'` |
| `downloadText` | `'Download'` |

#### `<x-oc::doc-viewer.media>`

| Prop | Default |
| --- | --- |
| `doc` | `[]` |
| `alt` | `''` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
| `dialog closedby` | ✓ 134 | ✓ 134 | ✓ 141 | ✓ 27.3 | ✓ 119 | ✓ 134 | ✓ 141 | ✓ 27.3 | ✓ 29.0 | ✓ 88 |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |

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

Based on the PDF viewer, movie viewer and video pop-out of production service pages, rebuilt on a native dialog.

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-doc-viewer.css` | Styles |
| `packages/ui/snippets/doc-viewer.html` | Markup + optional script |
