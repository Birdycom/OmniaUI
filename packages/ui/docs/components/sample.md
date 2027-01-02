# Sample Block

Source: https://omniaui.eu/ui/components/sample (version 0.19.11)

A small layout for documentation: `.oc-preview` places labelled samples next to or under each other, such as corner sizes (border-radius) or font sizes. Each item can hold anything (a box, a line of text, an image); colors and sizes come from OmniaCSS utilities.

## Examples

Plain HTML and CSS: the preview classes give the structure, utilities style the samples.

#### Sample block - row

HTML:

```html
<div class="oc-preview oc-preview-row gap-3.5">
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-none</span>
    <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-2</span>
    <div class="round-2 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">4px</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-6</span>
    <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-full</span>
    <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
  </div>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="oc-preview oc-preview-row gap-3.5">
      <div className="oc-preview__item">
        <span className="oc-preview__label">round-none</span>
        <div className="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
      </div>
      <div className="oc-preview__item">
        <span className="oc-preview__label">round-2</span>
        <div className="round-2 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">4px</div>
      </div>
      <div className="oc-preview__item">
        <span className="oc-preview__label">round-6</span>
        <div className="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
      </div>
      <div className="oc-preview__item">
        <span className="oc-preview__label">round-full</span>
        <div className="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
      </div>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="oc-preview oc-preview-row gap-3.5">
    <div class="oc-preview__item">
      <span class="oc-preview__label">round-none</span>
      <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
    </div>
    <div class="oc-preview__item">
      <span class="oc-preview__label">round-2</span>
      <div class="round-2 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">4px</div>
    </div>
    <div class="oc-preview__item">
      <span class="oc-preview__label">round-6</span>
      <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
    </div>
    <div class="oc-preview__item">
      <span class="oc-preview__label">round-full</span>
      <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="oc-preview oc-preview-row gap-3.5">
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-none</span>
    <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-2</span>
    <div class="round-2 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">4px</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-6</span>
    <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-full</span>
    <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
  </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SampleBlockRow extends Component
{
    public function render()
    {
        return view('livewire.sample-block-row');
    }
}

{{-- resources/views/livewire/sample-block-row.blade.php --}}
<div class="oc-preview oc-preview-row gap-3.5">
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-none</span>
    <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-2</span>
    <div class="round-2 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">4px</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-6</span>
    <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
  </div>
  <div class="oc-preview__item">
    <span class="oc-preview__label">round-full</span>
    <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
  </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-preview oc-preview-row gap-3.5">
      <div class="oc-preview__item">
        <span class="oc-preview__label">round-none</span>
        <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
      </div>
      <div class="oc-preview__item">
        <span class="oc-preview__label">round-2</span>
        <div class="round-2 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">4px</div>
      </div>
      <div class="oc-preview__item">
        <span class="oc-preview__label">round-6</span>
        <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
      </div>
      <div class="oc-preview__item">
        <span class="oc-preview__label">round-full</span>
        <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
      </div>
    </div>
    """
}
```

### Column

`.oc-preview-col` stacks the items; `.oc-preview__item_content-left` aligns them to the start, which suits text samples.

#### Sample block - column

HTML:

```html
<div class="oc-preview oc-preview-col gap-2">
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-1</span>
    <span class="font-1 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-2</span>
    <span class="font-2 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-3</span>
    <span class="font-3 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="oc-preview oc-preview-col gap-2">
      <div className="oc-preview__item_content-left">
        <span className="oc-preview__label">font-1</span>{" "}
        <span className="font-1 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
      </div>
      <div className="oc-preview__item_content-left">
        <span className="oc-preview__label">font-2</span>{" "}
        <span className="font-2 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
      </div>
      <div className="oc-preview__item_content-left">
        <span className="oc-preview__label">font-3</span>{" "}
        <span className="font-3 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
      </div>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="oc-preview oc-preview-col gap-2">
    <div class="oc-preview__item_content-left">
      <span class="oc-preview__label">font-1</span>
      <span class="font-1 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
    </div>
    <div class="oc-preview__item_content-left">
      <span class="oc-preview__label">font-2</span>
      <span class="font-2 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
    </div>
    <div class="oc-preview__item_content-left">
      <span class="oc-preview__label">font-3</span>
      <span class="font-3 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="oc-preview oc-preview-col gap-2">
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-1</span>
    <span class="font-1 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-2</span>
    <span class="font-2 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-3</span>
    <span class="font-3 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SampleBlockColumn extends Component
{
    public function render()
    {
        return view('livewire.sample-block-column');
    }
}

{{-- resources/views/livewire/sample-block-column.blade.php --}}
<div class="oc-preview oc-preview-col gap-2">
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-1</span>
    <span class="font-1 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-2</span>
    <span class="font-2 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
  <div class="oc-preview__item_content-left">
    <span class="oc-preview__label">font-3</span>
    <span class="font-3 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
  </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-preview oc-preview-col gap-2">
      <div class="oc-preview__item_content-left">
        <span class="oc-preview__label">font-1</span>
        <span class="font-1 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
      </div>
      <div class="oc-preview__item_content-left">
        <span class="oc-preview__label">font-2</span>
        <span class="font-2 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
      </div>
      <div class="oc-preview__item_content-left">
        <span class="oc-preview__label">font-3</span>
        <span class="font-3 text-dodgerblue-80 dark:text-dodgerblue-30">The quick brown fox</span>
      </div>
    </div>
    """
}
```

### Utilities only

The same row built with OmniaCSS utilities alone, without the preview classes.

#### Sample block - utilities only

HTML:

```html
<div class="flex gap-3.5 wrap align-flex-start text-center">
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-none</span>
    <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
  </div>
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-6</span>
    <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
  </div>
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-full</span>
    <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
  </div>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="flex gap-3.5 wrap align-flex-start text-center">
      <div className="flex flex-column align-items-center">
        <span className="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-none</span>
        <div className="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
      </div>
      <div className="flex flex-column align-items-center">
        <span className="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-6</span>
        <div className="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
      </div>
      <div className="flex flex-column align-items-center">
        <span className="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-full</span>
        <div className="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
      </div>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="flex gap-3.5 wrap align-flex-start text-center">
    <div class="flex flex-column align-items-center">
      <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-none</span>
      <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
    </div>
    <div class="flex flex-column align-items-center">
      <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-6</span>
      <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
    </div>
    <div class="flex flex-column align-items-center">
      <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-full</span>
      <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="flex gap-3.5 wrap align-flex-start text-center">
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-none</span>
    <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
  </div>
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-6</span>
    <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
  </div>
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-full</span>
    <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
  </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SampleBlockUtilitiesOnly extends Component
{
    public function render()
    {
        return view('livewire.sample-block-utilities-only');
    }
}

{{-- resources/views/livewire/sample-block-utilities-only.blade.php --}}
<div class="flex gap-3.5 wrap align-flex-start text-center">
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-none</span>
    <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
  </div>
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-6</span>
    <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
  </div>
  <div class="flex flex-column align-items-center">
    <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-full</span>
    <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
  </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex gap-3.5 wrap align-flex-start text-center">
      <div class="flex flex-column align-items-center">
        <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-none</span>
        <div class="round-none border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">none</div>
      </div>
      <div class="flex flex-column align-items-center">
        <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-6</span>
        <div class="round-6 border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">12px</div>
      </div>
      <div class="flex flex-column align-items-center">
        <span class="block font-clamp-0.7 font-monospace text-stormblue-80 dark:text-mistblue mb-0.5">round-full</span>
        <div class="round-full border border-solid border-darkorange-50 bg-darkorange-mix-30 dark:text-darkorange-30 flex align-items-center justify-center size-6">pill</div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`.

| Class | Description |
| --- | --- |
| `.oc-preview` | The wrapper: flex, wrap and a gap. Add a `gap-*` utility to change the spacing. |
| `.oc-preview-row` / `.oc-preview-col` | Items next to each other / under each other. |
| `.oc-preview__title` | Optional title above a preview. |
| `.oc-preview__item` | One sample: label above, content centered. |
| `.oc-preview__item_content-left` | One sample aligned to the start, for text. |
| `.oc-preview__label` | Small monospace label above the content. |

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/sample.json` (also in the npm package).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

Notes:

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/sample.html` | Copy-paste markup |
