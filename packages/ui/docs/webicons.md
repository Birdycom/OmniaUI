# Webicons

Source: https://omniaui.eu/ui/webicons (version 0.19.10)

25,792 icons in six **Iconify** sets. Pick an icon, set its size and color, copy the code. It arrives as SVG: no icon font, and your app only loads the icons it uses.

## Installation

Load the `iconify-icon` web component once (CDN or npm). Each `<iconify-icon>` fetches its icon and draws it as SVG.

- **CDN**: Add`<script src="https://cdn.jsdelivr.net/npm/iconify-icon@3/dist/iconify-icon.min.js"></script>`in`<head>`.
- **npm**:`npm install iconify-icon`, then`import "iconify-icon";`.

```html
<script src="https://cdn.jsdelivr.net/npm/iconify-icon@3/dist/iconify-icon.min.js"></script>
```

`iconify-icon` replaces the older `@iconify/iconify` script (`<span class="iconify" data-icon="…">`), which is no longer maintained; that markup keeps working while you switch. Latest versions: [iconify.design](https://iconify.design/) or [jsDelivr iconify-icon](https://cdn.jsdelivr.net/npm/iconify-icon/).

## Usage

Use `<iconify-icon icon="mdi:<name>">` (MDI), `icon="mdi-light:<name>"` (MDI Light), or other sets like `svg-spinners:`, `flag:`, `material-symbols:`, and `vscode-icons:`. In the catalog, **regular tiles** = MDI, **violet background** = MDI Light. Size with `size-N` (N in rem) and `height="unset"`. Full list: [Icon catalog](https://omniaui.eu/ui/icons/catalog). Names use dashes, for example `mdi:arrow-left`. Without a size class the icon is 1em high and follows the font size.

#### Usage

HTML:

```html
<span class="flex align-items-center gap-4">
  <iconify-icon icon="mdi:home" class="size-1.5" height="unset" aria-hidden="true"></iconify-icon>
  <iconify-icon icon="mdi:magnify" class="size-1.5" height="unset" aria-hidden="true"></iconify-icon>
  <iconify-icon icon="mdi:arrow-left" class="size-1.5" height="unset" aria-hidden="true"></iconify-icon>
</span>
```

All icon names: [icon catalog](https://omniaui.eu/ui/icons/catalog), [pictogrammers.com/library/mdi](https://pictogrammers.com/library/mdi/) and the [Iconify MDI set](https://icon-sets.iconify.design/mdi/).

### Plain HTML and the framework components

In plain HTML previews and tabs, icons use the `<iconify-icon>` web component. React, Vue, Blade and Livewire use the [Webicon component](./components/webicon.md) (bundled, no CDN).

## Size and color

Size: the OmniaCSS utility `size-N` (N in rem: `size-1.5` is 1.5rem) sets width and height. Add `height="unset"` so the SVG fills that box instead of its default 1em. Color: the SVG uses `currentColor`, so it follows the text color, or a color utility such as `text-blue-60`.

### Sizes

#### Sizes

HTML:

```html
<span>
  <iconify-icon icon="mdi:home" class="size-1" height="unset" aria-hidden="true"></iconify-icon>
  <code>size-1</code>
</span>
<span>
  <iconify-icon icon="mdi:home" class="size-1.2" height="unset" aria-hidden="true"></iconify-icon>
  <code>size-1.2</code>
</span>
<span>
  <iconify-icon icon="mdi:home" class="size-1.5" height="unset" aria-hidden="true"></iconify-icon>
  <code>size-1.5</code>
</span>
<span>
  <iconify-icon icon="mdi:home" class="size-2" height="unset" aria-hidden="true"></iconify-icon>
  <code>size-2</code>
</span>
<span>
  <iconify-icon icon="mdi:home" class="size-3" height="unset" aria-hidden="true"></iconify-icon>
  <code>size-3</code>
</span>
```

### Colors

Any OmniaCSS text color utility works: `text-blue-60`, `text-green-60` and so on, from the Omnia palette.

#### Colors

HTML:

```html
<span>
  <iconify-icon icon="mdi:heart" class="size-2" height="unset" aria-hidden="true"></iconify-icon>
  <code>inherit</code>
</span>
<span>
  <iconify-icon icon="mdi:heart" class="size-2 text-blue-60" height="unset" aria-hidden="true"></iconify-icon>
  <code>blue-60</code>
</span>
<span>
  <iconify-icon icon="mdi:heart" class="size-2 text-green-60" height="unset" aria-hidden="true"></iconify-icon>
  <code>green-60</code>
</span>
<span>
  <iconify-icon icon="mdi:heart" class="size-2 text-orange-60" height="unset" aria-hidden="true"></iconify-icon>
  <code>orange-60</code>
</span>
<span>
  <iconify-icon icon="mdi:heart" class="size-2 text-red-60" height="unset" aria-hidden="true"></iconify-icon>
  <code>red-60</code>
</span>
<span>
  <iconify-icon icon="mdi:heart" class="size-2 text-violet-60" height="unset" aria-hidden="true"></iconify-icon>
  <code>violet-60</code>
</span>
```

### All sizes

| Class | Width and height |
| --- | --- |
| `.size-0.2` | 0.25rem (4px) |
| `.size-0.5` | 0.5rem (8px) |
| `.size-0.7` | 0.75rem (12px) |
| `.size-1` | 1rem (16px) |
| `.size-1.2` | 1.25rem (20px) |
| `.size-1.5` | 1.5rem (24px) |
| `.size-1.7` | 1.75rem (28px) |
| `.size-2` | 2rem (32px) |
| `.size-2.2` | 2.25rem (36px) |
| `.size-2.5` | 2.5rem (40px) |
| `.size-2.7` | 2.75rem (44px) |
| `.size-3` | 3rem (48px) |
| `.size-3.2` | 3.25rem (52px) |
| `.size-3.5` | 3.5rem (56px) |
| `.size-3.7` | 3.75rem (60px) |
| `.size-4` | 4rem (64px) |
| `.size-4.2` | 4.25rem (68px) |
| `.size-4.5` | 4.5rem (72px) |
| `.size-4.7` | 4.75rem (76px) |
| `.size-5` | 5rem (80px) |
| `.size-5.2` | 5.25rem (84px) |
| `.size-5.5` | 5.5rem (88px) |
| `.size-5.7` | 5.75rem (92px) |
| `.size-6` | 6rem (96px) |

## Icon sets

Six Iconify sets, one way to write them: only the prefix changes. Open a set to see all its icons.

[**MDI**`mdi:`7,447 icons](https://omniaui.eu/ui/icons/catalog/category?p=mdi&c=all) [**MDI Light**`mdi-light:`284 icons](https://omniaui.eu/ui/icons/catalog/category?p=mdi-light&c=all) [**Material Symbols**`material-symbols:`15,761 icons](https://omniaui.eu/ui/icons/catalog/category?p=material-symbols&c=all) [**SVG Spinners**`svg-spinners:`46 icons](https://omniaui.eu/ui/icons/catalog/category?p=svg-spinners&c=all) [**Flags**`flag:`542 icons](https://omniaui.eu/ui/icons/catalog/category?p=flag&c=all) [**VSCode Icons**`vscode-icons:`1,712 icons](https://omniaui.eu/ui/icons/catalog/category?p=vscode-icons&c=all)

```html
<iconify-icon icon="svg-spinners:180-ring" class="size-2" height="unset" aria-hidden="true"></iconify-icon>
<iconify-icon icon="flag:be-4x3" class="size-2" height="unset" aria-hidden="true"></iconify-icon>
<iconify-icon icon="material-symbols:home" class="size-2" height="unset" aria-hidden="true"></iconify-icon>
<iconify-icon icon="vscode-icons:file-type-html" class="size-2" height="unset" aria-hidden="true"></iconify-icon>
```

## MDI Light

The **Light** variant has thinner strokes. Use the prefix `mdi-light:`. The set has fewer icons than MDI; see [MDI Light on Iconify](https://icon-sets.iconify.design/mdi-light/).

#### MDI and MDI Light

HTML:

```html
<span>
  <iconify-icon icon="mdi:account" class="size-2" height="unset" aria-hidden="true"></iconify-icon>
  <code>mdi:account</code>
</span>
<span>
  <iconify-icon icon="mdi-light:account" class="size-2" height="unset" aria-hidden="true"></iconify-icon>
  <code>mdi-light:account</code>
</span>
```

More: [all 284 MDI Light icons](https://omniaui.eu/ui/icons/catalog/category?p=mdi-light&c=all).

## Accessibility

Decorative icons get `aria-hidden="true"`. An icon that carries meaning on its own gets `role="img"` and an `aria-label`; an icon-only button gets the `aria-label` on the button.

#### Accessibility

HTML:

```html
<!-- Decorative: the text says it all -->
<span class="flex align-items-center gap-6">
  <span class="flex align-items-center gap-2">
    <iconify-icon icon="mdi:home" class="size-1.5" height="unset" aria-hidden="true"></iconify-icon>
    Home
  </span>
  <iconify-icon icon="mdi:check-circle" class="size-1.5 text-green-60" height="unset" role="img" aria-label="Paid"></iconify-icon>
  <button type="button" class="oc-btn oc-btn--icon" aria-label="Close">
    <iconify-icon icon="mdi:close" class="size-1.5" height="unset" aria-hidden="true"></iconify-icon>
  </button>
</span>
```

## Reference

Prefixes, sizes and sources at a glance.

| Item | Value |
| --- | --- |
| Method | [Iconify](https://pictogrammers.com/docs/guides/iconify/) (Pictogrammers guide) |
| Script | `iconify-icon` web component (npm or jsDelivr) |
| MDI | `icon="mdi:<name>"` |
| MDI Light | `icon="mdi-light:<name>"` |
| SVG Spinners | `icon="svg-spinners:<name>"` |
| Flag Icons | `icon="flag:<code>-4x3"` |
| Material Symbols | `icon="material-symbols:<name>"` |
| VSCode Icons | `icon="vscode-icons:<name>"` |
| Size | `size-N` (0.1 to 10rem, see [all sizes](./webicons.md#all-sizes)), an OmniaCSS utility, with `height="unset"` |
| Color | `currentColor`: the text color or a utility such as `text-blue-60` |
| Catalog | [Icon catalog](https://omniaui.eu/ui/icons/catalog), [pictogrammers.com/library/mdi](https://pictogrammers.com/library/mdi/) |
| License (MDI) | Apache License 2.0 |

## Icon pages

The other pages about icons.

| Page | Description |
| --- | --- |
| [Icon catalog](https://omniaui.eu/ui/icons/catalog) | Browse MDI and other sets by category; click an icon for size, color and copy-ready code. |
| [Webicon component](./components/webicon.md) | The same icons in React, Vue, Blade and Livewire, bundled with your app. |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

Icons are loaded via Iconify; no OmniaCSS icon CSS beyond sizing utilities. MDI license: Apache 2.0.

- [Pictogrammers MDI library](https://pictogrammers.com/library/mdi/)
- [Iconify MDI set](https://icon-sets.iconify.design/mdi/)
