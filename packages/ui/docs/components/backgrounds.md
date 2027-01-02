# Backgrounds

Source: https://omniaui.eu/ui/components/backgrounds (version 0.19.11)

Decorative layers for a landing page or a dashboard: a grid of thin lines, a soft glowing orb in the accent color and fine scan lines over everything. They ignore the pointer and follow the theme. For drifting points with lines, see the [particle field](./particle-field.md). [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/backgrounds.html`.

### Grid, orbs and scan lines

Four decorative layers behind one line of text: a grid that fades out, a drifting orb, a small violet orb and scan lines. They are `aria-hidden` and ignore the mouse; the content sits on top. The grid and the lines are made a bit stronger here with `--oc-bg-grid-line` and `--oc-scanlines-color`, so you can see them; the defaults are fainter.

#### Backgrounds - grid, orbs and scan lines

HTML:

```html
<div class="round-theme overflow-hidden place-items-center grid relative inline-size-full isolate min-block-size-16">
  <div class="oc-bg-grid oc-bg-grid--fade oc-bg-grid--size-32 oc-bg-grid--primary" aria-hidden="true"></div>
  <div class="oc-orb oc-orb--drift -top-6 -left-4 oc-orb--strength-30" aria-hidden="true"></div>
  <div class="oc-orb oc-orb--sm oc-accent--violet end-2 -bottom-3 oc-orb--strength-30" aria-hidden="true"></div>
  <div class="oc-scanlines oc-scanlines--local oc-scanlines--primary" aria-hidden="true"></div>
  <div class="relative font-1.5 font-bold text-foreground">Your content</div>
</div>
```

React:

```tsx
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div className="round-theme overflow-hidden place-items-center grid relative inline-size-full isolate min-block-size-16">
      <div className="oc-bg-grid oc-bg-grid--fade oc-bg-grid--size-32 oc-bg-grid--primary" aria-hidden="true" />
      <div className="oc-orb oc-orb--drift -top-6 -left-4 oc-orb--strength-30" aria-hidden="true" />
      <div className="oc-orb oc-orb--sm oc-accent--violet end-2 -bottom-3 oc-orb--strength-30" aria-hidden="true" />
      <div className="oc-scanlines oc-scanlines--local oc-scanlines--primary" aria-hidden="true" />
      <div className="relative font-1.5 font-bold text-foreground">Your content</div>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="round-theme overflow-hidden place-items-center grid relative inline-size-full isolate min-block-size-16">
    <div class="oc-bg-grid oc-bg-grid--fade oc-bg-grid--size-32 oc-bg-grid--primary" aria-hidden="true"></div>
    <div class="oc-orb oc-orb--drift -top-6 -left-4 oc-orb--strength-30" aria-hidden="true"></div>
    <div class="oc-orb oc-orb--sm oc-accent--violet end-2 -bottom-3 oc-orb--strength-30" aria-hidden="true"></div>
    <div class="oc-scanlines oc-scanlines--local oc-scanlines--primary" aria-hidden="true"></div>
    <div class="relative font-1.5 font-bold text-foreground">Your content</div>
  </div>
</template>
```

Blade:

```blade
<div class="round-theme overflow-hidden place-items-center grid relative inline-size-full isolate min-block-size-16">
  <div class="oc-bg-grid oc-bg-grid--fade oc-bg-grid--size-32 oc-bg-grid--primary" aria-hidden="true"></div>
  <div class="oc-orb oc-orb--drift -top-6 -left-4 oc-orb--strength-30" aria-hidden="true"></div>
  <div class="oc-orb oc-orb--sm oc-accent--violet end-2 -bottom-3 oc-orb--strength-30" aria-hidden="true"></div>
  <div class="oc-scanlines oc-scanlines--local oc-scanlines--primary" aria-hidden="true"></div>
  <div class="relative font-1.5 font-bold text-foreground">Your content</div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BackgroundsGridOrbsAndScanLines extends Component
{
    public function render()
    {
        return view('livewire.backgrounds-grid-orbs-and-scan-lines');
    }
}

{{-- resources/views/livewire/backgrounds-grid-orbs-and-scan-lines.blade.php --}}
<div class="round-theme overflow-hidden place-items-center grid relative inline-size-full isolate min-block-size-16">
  <div class="oc-bg-grid oc-bg-grid--fade oc-bg-grid--size-32 oc-bg-grid--primary" aria-hidden="true"></div>
  <div class="oc-orb oc-orb--drift -top-6 -left-4 oc-orb--strength-30" aria-hidden="true"></div>
  <div class="oc-orb oc-orb--sm oc-accent--violet end-2 -bottom-3 oc-orb--strength-30" aria-hidden="true"></div>
  <div class="oc-scanlines oc-scanlines--local oc-scanlines--primary" aria-hidden="true"></div>
  <div class="relative font-1.5 font-bold text-foreground">Your content</div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="round-theme overflow-hidden place-items-center grid relative inline-size-full isolate min-block-size-16">
      <div class="oc-bg-grid oc-bg-grid--fade oc-bg-grid--size-32 oc-bg-grid--primary" aria-hidden="true"></div>
      <div class="oc-orb oc-orb--drift -top-6 -left-4 oc-orb--strength-30" aria-hidden="true"></div>
      <div class="oc-orb oc-orb--sm oc-accent--violet end-2 -bottom-3 oc-orb--strength-30" aria-hidden="true"></div>
      <div class="oc-scanlines oc-scanlines--local oc-scanlines--primary" aria-hidden="true"></div>
      <div class="relative font-1.5 font-bold text-foreground">Your content</div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-bg-grid` | Thin lines (4% primary) in a 60px grid, behind the content of a positioned parent. |
| `.oc-bg-grid--fixed / --fade` | Fixed to the viewport (40px); lines that fade out towards the edges. |
| `--oc-bg-grid-size / --oc-bg-grid-line` | Size and color of the grid. |
| `.oc-orb` | A soft round glow in `--oc-accent-from`; place it with `inset-*`. Another color: `.oc-accent--violet` … |
| `.oc-orb--sm / --drift` | A smaller orb (18rem); a slow drift. |
| `--oc-orb-size / --oc-orb-strength / --oc-orb-blur` | Size, strength (0.15) and blur (50px) of the orb. |
| `.oc-scanlines` | Fine horizontal lines over the whole page (fixed, on top, ignores the pointer). `--local`: inside a positioned parent. |

Give the parent `position: relative` and `isolation: isolate` so the layers stay behind its content. All layers get `aria-hidden="true"`.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/backgrounds.json` (also in the npm package).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`background`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`background-clip`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip) | ✓ 1 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 (earlier ◐ -webkit- 15) | ✓ 18 (earlier ◐ -webkit- 18) | ✓ 4 (earlier ◐ -webkit- 49) | ✓ 5 (earlier ◐ -webkit- 1) | ✓ 1.0 (earlier ◐ -webkit- 1.0) | ✓ 11 (earlier ◐ -webkit- 14) |
| [`color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |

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
| `packages/ui/src/parts/site-backgrounds.css` | Styles |
| `packages/ui/snippets/backgrounds.html` | Copy-paste markup |
