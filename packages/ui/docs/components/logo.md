# Logo

Source: https://omniaui.eu/ui/components/logo (version 0.19.11)

Shows an uploaded logo exactly as it is: its own colors and ratio, never tinted, filtered or masked. A white logo would vanish on a light page and a dark one on a dark page, so only there it gets a calm neutral plate. The choice is made once per image by a small script, or set by hand. [All components](../components.md).

## Examples

Plain HTML and CSS (plus `oc-logo.js` where a demo says so). The markup is also available as the snippet `packages/ui/snippets/logo.html`.

The same four logos in a light and a dark panel. Each logo keeps its own colors and ratio; only where it would disappear does it get a calm neutral plate. Company 3 has enough contrast on both, Company 4 brings its own background. `data-plate="auto"` lets the small script `oc-logo.js` look at the pixels of each image once (a canvas of 64px wide) and write `light`, `dark`, `both` or `none`; the CSS does the rest. This demo needs that script because the colors of an uploaded image cannot be read in CSS. Switch the theme of this page: the plates follow.

#### Logo - a plate only where it would disappear

HTML:

```html
<span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-1.svg" alt="Company 1"></span>
<span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-2.svg" alt="Company 2"></span>
<span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-3.svg" alt="Company 3"></span>
<span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-4.svg" alt="Company 4"></span>
<span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-1.svg" alt="Company 1"></span>
<span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-2.svg" alt="Company 2"></span>
<span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-3.svg" alt="Company 3"></span>
<span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-4.svg" alt="Company 4"></span>
<script type="module" src="/js/oc-logo.js"></script>
```

React:

```tsx
<Logo src="/uploads/logo-company-1.svg" alt="Company 1" />
<Logo src="/uploads/logo-company-2.svg" alt="Company 2" height="2.5rem" />
<Logo src={customer.logo} alt={customer.name} plate="light" /> {/* known: skip the measuring */}
```

Vue:

```vue
<OcLogo src="/uploads/logo-company-1.svg" alt="Company 1" />
<OcLogo :src="customer.logo" :alt="customer.name" height="2.5rem" />
```

Blade:

```blade
<x-oc::logo src="/uploads/logo-company-1.svg" alt="Company 1" />
<x-oc::logo :src="$customer->logo_url" :alt="$customer->name" plate="auto" />
<script type="module" src="/js/oc-logo.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomerLogos extends Component
{
    public array $customers = [
        ['name' => 'Company 1', 'logo' => '/img/samples/logo-company-1.svg'],
        ['name' => 'Company 2', 'logo' => '/img/samples/logo-company-2.svg'],
        ['name' => 'Company 3', 'logo' => '/img/samples/logo-company-3.svg'],
        ['name' => 'Company 4', 'logo' => '/img/samples/logo-company-4.svg'],
    ];

    public function render()
    {
        return view('livewire.customer-logos');
    }
}

{{-- resources/views/livewire/customer-logos.blade.php --}}
<div>
    {{-- plate="auto": oc-logo.js measures each logo and adds a plate only where it would disappear --}}
    @foreach ($customers as $customer)
        <x-oc::logo :src="$customer['logo']" :alt="$customer['name']" wire:key="logo-{{ $loop->index }}" />
    @endforeach
    <script type="module" src="/js/oc-logo.js"></script>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-1.svg" alt="Company 1"></span>
    <span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-2.svg" alt="Company 2"></span>
    <span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-3.svg" alt="Company 3"></span>
    <span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-4.svg" alt="Company 4"></span>
    <span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-1.svg" alt="Company 1"></span>
    <span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-2.svg" alt="Company 2"></span>
    <span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-3.svg" alt="Company 3"></span>
    <span class="oc-logo" data-plate="auto"><img src="/img/samples/logo-company-4.svg" alt="Company 4"></span>
    <script type="module" src="/js/oc-logo.js"></script>
    """
}
```

### The same box for every logo

`--box` gives every logo the same box (`--oc-logo-w` by `--oc-logo-h`), centred and as large as fits, for a row or a wall of customer logos that line up. Narrow the demo with the width buttons: the boxes wrap and stay equal.

#### Logo - same box

HTML:

```html
<div class="grid gap-1 w-full justify-items-center grid-cols-fit-40">
<span class="oc-logo oc-logo--box oc-logo--h-2 oc-logo--w-10" data-plate="auto"><img src="/img/samples/logo-company-1.svg" alt="Company 1"></span>
<span class="oc-logo oc-logo--box oc-logo--h-2 oc-logo--w-10" data-plate="auto"><img src="/img/samples/logo-company-2.svg" alt="Company 2"></span>
<span class="oc-logo oc-logo--box oc-logo--h-2 oc-logo--w-10" data-plate="auto"><img src="/img/samples/logo-company-3.svg" alt="Company 3"></span>
<span class="oc-logo oc-logo--box oc-logo--h-2 oc-logo--w-10" data-plate="auto"><img src="/img/samples/logo-company-4.svg" alt="Company 4"></span>
</div>
<script type="module" src="/js/oc-logo.js"></script>
```

React:

```tsx
<Logo src={logo} alt="Company 1" fit="box" maxWidth="10rem" height="2rem" />
```

Vue:

```vue
<OcLogo :src="logo" alt="Company 1" fit="box" max-width="10rem" height="2rem" />
```

Blade:

```blade
<x-oc::logo :src="$logo" alt="Company 1" fit="box" max-width="10rem" height="2rem" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomerLogoGrid extends Component
{
    public array $customers = [
        ['name' => 'Company 1', 'logo' => '/img/samples/logo-company-1.svg'],
        ['name' => 'Company 2', 'logo' => '/img/samples/logo-company-2.svg'],
        ['name' => 'Company 3', 'logo' => '/img/samples/logo-company-3.svg'],
        ['name' => 'Company 4', 'logo' => '/img/samples/logo-company-4.svg'],
    ];

    public function render()
    {
        return view('livewire.customer-logo-grid');
    }
}

{{-- resources/views/livewire/customer-logo-grid.blade.php --}}
<div>
    {{-- fit="box": every logo in the same 10rem x 2rem box --}}
    <div class="grid gap-1 w-full justify-items-center grid-cols-fit-40">
        @foreach ($customers as $customer)
            <x-oc::logo :src="$customer['logo']" :alt="$customer['name']" fit="box" max-width="10rem" height="2rem" wire:key="logo-{{ $loop->index }}" />
        @endforeach
    </div>
    <script type="module" src="/js/oc-logo.js"></script>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 w-full justify-items-center grid-cols-fit-40">
    <span class="oc-logo oc-logo--box oc-logo--h-2 oc-logo--w-10" data-plate="auto"><img src="/img/samples/logo-company-1.svg" alt="Company 1"></span>
    <span class="oc-logo oc-logo--box oc-logo--h-2 oc-logo--w-10" data-plate="auto"><img src="/img/samples/logo-company-2.svg" alt="Company 2"></span>
    <span class="oc-logo oc-logo--box oc-logo--h-2 oc-logo--w-10" data-plate="auto"><img src="/img/samples/logo-company-3.svg" alt="Company 3"></span>
    <span class="oc-logo oc-logo--box oc-logo--h-2 oc-logo--w-10" data-plate="auto"><img src="/img/samples/logo-company-4.svg" alt="Company 4"></span>
    </div>
    <script type="module" src="/js/oc-logo.js"></script>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-logo.css`. Plate colors are palette tokens: `--oc-logo-plate-light` (the dark plate in the light theme), `--oc-logo-plate-dark` (the light plate in the dark theme) and `--oc-logo-plate-both`. `light-dark()` follows the color scheme of the page or of a themed area.

| Class / attribute | Description |
| --- | --- |
| `.oc-logo > img` | The logo at `--oc-logo-h` (2.25rem) high and at most `--oc-logo-w` (14rem) wide, `object-fit: contain`, no filter |
| `--box` | Every logo in the same box (`--oc-logo-w` by `--oc-logo-h`) |
| `data-plate="light"` | A white logo: a dark plate in the light theme, nothing in the dark theme |
| `data-plate="dark"` | A dark logo: a light plate in the dark theme, nothing in the light theme |
| `data-plate="both"` / `"none"` | White and dark parts: a mid gray plate in both / no plate |
| `data-plate="auto"` | Measured once by `oc-logo.js` (`npx omniaui copy-js logo`), the React and Vue components or `measureLogo(src)`; the image must be same-origin or send CORS headers, otherwise it stays without a plate |

### How the plate is chosen

- The image is drawn once on a canvas 64px wide; transparent pixels are skipped.
- A pixel with less than 1.35:1 contrast against white disappears in the light theme; one with less than 2.5:1 against a dark page disappears in the dark theme.
- More than half of the visible pixels white:`light`. More than a quarter too dark:`dark`. Both above a fifth:`both`. A logo that covers 90% of its box with opaque pixels has its own background:`none`.
- The result is cached per address, so the same logo on many places is measured once.

## Framework wrappers

`src`, `alt`, `fit` (`contain` or `box`), `plate` (`auto` by default, or set it), `height` and `maxWidth` / `max-width` as CSS lengths. React and Vue measure by themselves; Blade needs `oc-logo.js` for `auto`.

```html
<!-- React -->
<Logo src={customer.logo} alt={customer.name} />
<!-- Vue -->
<OcLogo :src="customer.logo" :alt="customer.name" fit="box" />
<!-- Laravel Blade (+ /js/oc-logo.js) -->
<x-oc::logo :src="$customer->logo_url" :alt="$customer->name" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/logo.json` (also in the npm package).

### React

#### `<Logo>`

`.oc-logo`: a logo in its own colors, with a neutral plate only where it would disappear.

| Prop | Type | Description |
| --- | --- | --- |
| `src` _required_ | `string` |  |
| `alt` _required_ | `string` |  |
| `fit` | `"contain" \| "box"` | "contain" (default): its own ratio at the height, up to the maximum width. "box": every logo in the same box. |
| `plate` | `LogoPlate \| "auto"` | "auto" (default) measures the image; or set it: "light", "dark", "both", "none". |
| `height` | `string` | Height of the logo (CSS length, --oc-logo-h). |
| `maxWidth` | `string` | Maximum width (CSS length, --oc-logo-w). |
| `imgProps` | `ImgHTMLAttributes<HTMLImageElement>` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLSpanElement>, "children">`.

### Vue

#### `<OcLogo>`

A customer logo in its own colors and ratio, never filtered. plate="auto" (default) measures the image once and adds a neutral plate only in the theme where the logo would disappear; or set "light" | "dark" | "both" | "none". fit: "contain" (own ratio) or "box" (same box for every logo). height / max-width: CSS lengths.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` _required_ | `string` | — |  |
| `alt` _required_ | `string` | — |  |
| `fit` | `'contain' \| 'box'` | `'contain'` |  |
| `plate` | `Plate \| 'auto'` | `'auto'` |  |
| `height` | `string` | — |  |
| `maxWidth` | `string` | — |  |

### Blade

#### `<x-oc::logo>`

| Prop | Default |
| --- | --- |
| `src` | `''` |
| `alt` | `''` |
| `fit` | `'contain'` |
| `plate` | `'auto'` |
| `height` | `null` |
| `maxWidth` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |
| [`getImageData`](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/getImageData) | ✓ 2 | ✓ 12 | ✓ 2 | ✓ 4 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 10.1 |

Notes:

- getImageData, Firefox: Since Firefox 5, getImageData now correctly accepts rectangles that extend beyond the bounds of the canvas; pixels outside the canvas are returned as transparent black and now also returns at least one pixel's worth of image data if a rectangle smaller than one pixel is specified.
- getImageData, Firefox Android: Since Firefox for Android 5, getImageData now correctly accepts rectangles that extend beyond the bounds of the canvas; pixels outside the canvas are returned as transparent black and now also returns at least one pixel's worth of image data if a rectangle smaller than one pixel is specified.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: light-dark()](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark) and [MDN: CORS enabled images](https://developer.mozilla.org/en-US/docs/Web/HTML/How_to/CORS_enabled_image).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-logo.css` | Styles |
| `packages/ui/src/logo.js` | Measuring (`measureLogo`, `initLogos`) |
| `packages/ui/snippets/logo.html` | Copy-paste markup |
| `packages/react/src/components/Logo.tsx / packages/vue/src/components/OcLogo.vue` | Wrappers |
| `resources/views/components/logo.blade.php` | Laravel: `<x-oc::logo>` |

### Related pages

[Avatar](./avatar.md) · [Theme switch](./theme-switch.md) · [Media card](./media-card.md)
