# Icons

Source: https://omniaui.eu/ui/webicons (version 0.18.1)

The OmniaCSS webicons are six **Iconify** sets: **MDI** (the main set), **MDI Light**, **Material Symbols**, **SVG Spinners**, **Flags** and **VSCode Icons**, about 25,000 icons. Each `<iconify-icon>` draws one icon as SVG: no icon font and no full set in the bundle (the starter kits bundle only the icons they use). Search them below, browse the [catalog](https://omniaui.eu/ui/icons/catalog) by category, and see [Settings](https://omniaui.eu/ui/icons/settings) for sizes and colors.

## Search all webicons

One search over all six sets: MDI, MDI Light, Material Symbols, SVG Spinners, Flags and VSCode Icons. Pick a set to narrow the results; click an icon for its code (HTML, React, Vue or the name).

## Installation

Load the `iconify-icon` web component once (CDN or npm). Each `<iconify-icon>` fetches its icon and draws it as SVG.

- **CDN**: Add`<script src="https://cdn.jsdelivr.net/npm/iconify-icon@3/dist/iconify-icon.min.js"></script>`in`<head>`.
- **npm**:`npm install iconify-icon`, then`import "iconify-icon";`.

```html
<script src="https://cdn.jsdelivr.net/npm/iconify-icon@3/dist/iconify-icon.min.js"></script>
```

## Usage

Use `<iconify-icon icon="mdi:<name>">` (MDI), `icon="mdi-light:<name>"` (MDI Light), or other sets like `svg-spinners:`, `flag:`, `material-symbols:`, and `vscode-icons:`. In the catalog, **regular tiles** = MDI, **violet background** = MDI Light. Size with `size-N` (N 1–24) and `height="unset"`. Full list: [Icon catalog](https://omniaui.eu/ui/icons/catalog).

### Example

One icon to show the pattern. Browse more in the [catalog](https://omniaui.eu/ui/icons/catalog).

#### Example

HTML:

```html
<iconify-icon icon="mdi:home" class="size-8" height="unset" aria-hidden="true"></iconify-icon>
<code>icon="mdi:home"</code>
+
<code>class="size-8" height="unset"</code>
```

### Plain HTML and the framework components

In plain HTML previews and tabs, icons use the `<iconify-icon>` web component. React, Vue, Blade and Livewire use the [Webicon component](./components/webicon.md) (bundled, no CDN).

## Icon pages

Each page has a specific purpose. Demos and full reference live there.

| Page | Description |
| --- | --- |
| [Icon catalog](https://omniaui.eu/ui/icons/catalog) | Browse MDI and other sets by category; click an icon for size, color and copy-ready code. |
| [Settings](https://omniaui.eu/ui/icons/settings) | Loading Iconify, usage, size and color, other collections, accessibility and a reference. |

## Source & further reading

Icons are loaded via Iconify; no OmniaCSS icon CSS beyond sizing utilities. MDI license: Apache 2.0.

- [Pictogrammers MDI library](https://pictogrammers.com/library/mdi/)
- [Iconify MDI set](https://icon-sets.iconify.design/mdi/)
- [Settings (reference)](https://omniaui.eu/ui/icons/settings)
