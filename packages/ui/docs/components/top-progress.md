# Top progress

Source: https://omniaui.eu/ui/components/top-progress (version 0.19.10)

A thin loading bar at the very top of the window, on a native `<progress>` element. Without a value it is indeterminate (a sliding segment); with `value` and `max` it fills up. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Indeterminate and determinate

In a real page the bar is fixed to the top of the window. These demos add `--static`, so the bar stays inside the preview. Snippet: `packages/ui/snippets/top-progress.html`.

#### Indeterminate and determinate

HTML:

```html
<div class="gap-1.2 grid w-full">
  <progress class="oc-top-progress oc-top-progress--static" aria-label="Loading page"></progress>
  <progress class="oc-top-progress oc-top-progress--static" value="40" max="100" aria-label="Uploading, 40 percent"></progress>
</div>
```

React:

```tsx
<div className="gap-1.2 grid w-full">
  <TopProgress static aria-label="Loading page" />
  <TopProgress static value={40} max={100} aria-label="Uploading, 40 percent" />
</div>
```

Vue:

```vue
<div class="gap-1.2 grid w-full">
  <OcTopProgress static aria-label="Loading page" />
  <OcTopProgress static :value="40" :max="100" aria-label="Uploading, 40 percent" />
</div>
```

Blade:

```blade
<div class="gap-1.2 grid w-full">
    <x-oc::top-progress static label="Loading page" />
    <x-oc::top-progress static :value="40" label="Uploading, 40 percent" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class UploadStatus extends Component
{
    public int $uploaded = 40;

    public function render()
    {
        return view('livewire.upload-status');
    }
}

{{-- resources/views/livewire/upload-status.blade.php --}}
<div class="gap-1.2 grid w-full">
    {{-- indeterminate while a request runs: wire:loading shows it --}}
    <x-oc::top-progress static label="Loading page" wire:loading />
    <x-oc::top-progress static :value="$uploaded" label="Uploading, {{ $uploaded }} percent" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.2 grid w-full">
      <progress class="oc-top-progress oc-top-progress--static" aria-label="Loading page"></progress>
      <progress class="oc-top-progress oc-top-progress--static" value="40" max="100" aria-label="Uploading, 40 percent"></progress>
    </div>
    """
}
```

### Colors and size

Tone modifiers use the theme tokens. `--lg` makes the bar 4px high. You can also set `--oc-top-progress-color` to any Omnia color token.

#### Colors

HTML:

```html
<div class="gap-1.2 grid w-full">
  <progress class="oc-top-progress oc-top-progress--static oc-top-progress--success oc-top-progress--lg" value="100" max="100" aria-label="Saved"></progress>
  <progress class="oc-top-progress oc-top-progress--static oc-top-progress--warning" value="70" max="100" aria-label="Syncing, 70 percent"></progress>
  <progress class="oc-top-progress oc-top-progress--static oc-top-progress--danger" value="25" max="100" aria-label="Retrying, 25 percent"></progress>
  <progress class="oc-top-progress oc-top-progress--static oc-top-progress--brand" aria-label="Loading"></progress>
</div>
```

React:

```tsx
<div className="gap-1.2 grid w-full">
  <TopProgress static tone="success" large value={100} max={100} aria-label="Saved" />
  <TopProgress static tone="warning" value={70} max={100} aria-label="Syncing, 70 percent" />
  <TopProgress static tone="danger" value={25} max={100} aria-label="Retrying, 25 percent" />
  <TopProgress static tone="brand" aria-label="Loading" />
</div>
```

Vue:

```vue
<div class="gap-1.2 grid w-full">
  <OcTopProgress static tone="success" large :value="100" :max="100" aria-label="Saved" />
  <OcTopProgress static tone="warning" :value="70" :max="100" aria-label="Syncing, 70 percent" />
  <OcTopProgress static tone="danger" :value="25" :max="100" aria-label="Retrying, 25 percent" />
  <OcTopProgress static tone="brand" aria-label="Loading" />
</div>
```

Blade:

```blade
<div class="gap-1.2 grid w-full">
    <x-oc::top-progress static tone="success" lg :value="100" label="Saved" />
    <x-oc::top-progress static tone="warning" :value="70" label="Syncing, 70 percent" />
    <x-oc::top-progress static tone="danger" :value="25" label="Retrying, 25 percent" />
    <x-oc::top-progress static tone="brand" label="Loading" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SyncStatus extends Component
{
    public int $synced = 70;

    public int $retry = 25;

    public function render()
    {
        return view('livewire.sync-status');
    }
}

{{-- resources/views/livewire/sync-status.blade.php --}}
<div class="gap-1.2 grid w-full">
    <x-oc::top-progress static tone="success" lg :value="100" label="Saved" />
    <x-oc::top-progress static tone="warning" :value="$synced" label="Syncing, {{ $synced }} percent" />
    <x-oc::top-progress static tone="danger" :value="$retry" label="Retrying, {{ $retry }} percent" />
    <x-oc::top-progress static tone="brand" label="Loading" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.2 grid w-full">
      <progress class="oc-top-progress oc-top-progress--static oc-top-progress--success oc-top-progress--lg" value="100" max="100" aria-label="Saved"></progress>
      <progress class="oc-top-progress oc-top-progress--static oc-top-progress--warning" value="70" max="100" aria-label="Syncing, 70 percent"></progress>
      <progress class="oc-top-progress oc-top-progress--static oc-top-progress--danger" value="25" max="100" aria-label="Retrying, 25 percent"></progress>
      <progress class="oc-top-progress oc-top-progress--static oc-top-progress--brand" aria-label="Loading"></progress>
    </div>
    """
}
```

### Usage in an app

Put one bar at the start of `<body>` with the `hidden` attribute. Remove `hidden` when a page load or request starts, add `.is-done` when it ends (the bar fades out), then set `hidden` again. The React and Vue wrappers do this with a single `active` prop.

```html
<progress class="oc-top-progress" aria-label="Loading page" hidden></progress>
```

## Reference

Custom properties: `--oc-top-progress-color`, `--oc-top-progress-height`. Give the bar an `aria-label`.

| Class / attribute | Description |
| --- | --- |
| `progress.oc-top-progress` | Bar fixed to the top of the window. No value = indeterminate |
| `value` + `max` | Determinate fill |
| `.oc-top-progress--success / --warning / --danger / --brand` | Color |
| `.oc-top-progress--lg` | 4px instead of 3px |
| `.oc-top-progress--static` | In the normal flow (inside a card, header or demo) |
| `.is-done` / `hidden` | Fade out / remove |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { TopProgress } from "@birdycom/omniaui-react";
<TopProgress />
<!-- Vue -->
import { OcTopProgress } from "@birdycom/omniaui-vue";
<OcTopProgress />
<!-- Laravel Blade -->
<x-oc::top-progress />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/top-progress.json` (also in the npm package).

### React

#### `<TopProgress>`

`progress.oc-top-progress`: thin loading bar at the top of the page.

| Prop | Type | Description |
| --- | --- | --- |
| `active` | `boolean` | Show the bar (a request or page load is running). Default true. |
| `tone` | `TopProgressTone` |  |
| `large` | `boolean` | 4px instead of 2px. |
| `static` | `boolean` | In the normal flow (e.g. inside a card) instead of fixed at the top. |
| `fadeMs` | `number` | Fade-out time in ms before the bar is hidden. |

Also accepts the attributes of `ProgressHTMLAttributes<HTMLProgressElement>`.

### Vue

#### `<OcTopProgress>`

Thin page-top loading bar. `active` shows it; when `active` turns false the bar fades out (.is-done) and is hidden after `fadeMs`. Without `value` it is indeterminate. Classes: progress.oc-top-progress(--success/--warning/--danger/--brand/--lg/--static), .is-done, [hidden]

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `true` |  |
| `value` | `number` | `undefined` |  |
| `max` | `number` | `undefined` |  |
| `tone` | `'default' \| 'success' \| 'warning' \| 'danger' \| 'brand'` | `'default'` |  |
| `large` | `boolean` | — |  |
| `static` | `boolean` | — | In the normal flow (inside a card) instead of fixed at the top. |
| `fadeMs` | `number` | `400` |  |

### Blade

#### `<x-oc::top-progress>`

| Prop | Default |
| --- | --- |
| `value` | `null` |
| `max` | `100` |
| `tone` | `null` |
| `lg` | `false` |
| `static` | `false` |
| `label` | `'Loading'` |
| `hidden` | `false` |

## Browser support

The progress element and `:indeterminate` work everywhere. With reduced motion the slide runs slower.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`progress`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/progress) | ✓ 6 | ✓ 12 | ✓ 6 | ✓ 6 | ✓ 11 | ✓ 18 | ✓ 6 | ✓ 8 | ✓ 1.0 | ✓ 11 |
| [`::indeterminate`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:indeterminate) | ✓ 1 | ✓ 12 | ✓ 2 | ✓ 3 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`appearance`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance) | ✓ 84 (earlier ◐ -webkit- 1) | ✓ 84 (earlier ◐ -webkit- 12) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 3) | ✓ 70 (earlier ◐ -webkit- 15) | ✓ 84 (earlier ◐ -webkit- 18) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 1) | ✓ 14.0 (earlier ◐ -webkit- 1.0) | ✓ 60 (earlier ◐ -webkit- 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- progress, Firefox: Before Firefox 14, the <progress> element was incorrectly classified as a form element, and therefore had a form attribute.
- progress, Firefox Android: Before Firefox for Android 14, the <progress> element was incorrectly classified as a form element, and therefore had a form attribute.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-top-progress.css`. Wrappers: React `TopProgress`, Vue `OcTopProgress`, Blade `<x-oc::top-progress>`.

- [Progress](./progress.md)
- [Spinner](./spinner.md)
- [MDN: progress](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-top-progress.css` | Styles |
| `packages/ui/snippets/top-progress.html` | Copy-paste markup |
| `packages/react/src/components/TopProgress.tsx` / `packages/vue/src/components/OcTopProgress.vue` | Wrappers |
| `resources/views/components/top-progress.blade.php` | Laravel: `<x-oc::top-progress>` |
