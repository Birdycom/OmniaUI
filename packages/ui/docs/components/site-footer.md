# Site footer bar

Source: https://omniaui.eu/ui/components/site-footer (version 0.19.11)

Slim **footer bar** with a version line and links, as at the bottom of every OmniaCSS page. For a large footer with link columns, a newsletter field or social icons, use the [Site footer block](https://omniaui.eu/ui/blocks/site-footer). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/site-footer.html`.

### Version line

#### Site footer bar

HTML:

```html
<footer class="oc-footerbar">
  OmniaCSS v1 — modern CSS, utilities, components and blocks · <a href="#">Docs</a> · <a href="#">GitHub</a>
</footer>
```

React:

```tsx
import { Footerbar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Footerbar>
      OmniaCSS v1 — modern CSS, utilities, components and blocks · <a href="#">Docs</a> · <a href="#">GitHub</a>
    </Footerbar>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFooterbar } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcFooterbar>
    OmniaCSS v1 — modern CSS, utilities, components and blocks · <a href="#">Docs</a> · <a href="#">GitHub</a>
  </OcFooterbar>
</template>
```

Blade:

```blade
<x-oc::footerbar>
  OmniaCSS v1 — modern CSS, utilities, components and blocks · <a href="#">Docs</a> · <a href="#">GitHub</a>
</x-oc::footerbar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteFooterBar extends Component
{
    public string $version = 'v1';

    public function render()
    {
        return view('livewire.site-footer-bar');
    }
}

{{-- resources/views/livewire/site-footer-bar.blade.php --}}
<x-oc::footerbar>
    OmniaCSS {{ $version }} — modern CSS, utilities, components and blocks · <a href="#">Docs</a> · <a href="#">GitHub</a>
</x-oc::footerbar>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <footer class="oc-footerbar">
      OmniaCSS v1 — modern CSS, utilities, components and blocks · <a href="#">Docs</a> · <a href="#">GitHub</a>
    </footer>
    """
}
```

### Split with links

`--split`: the copyright left, a `.oc-footerbar-links` list right; `--tall` lets it grow and wrap on a phone.

#### Site footer bar - split

HTML:

```html
<footer class="oc-footerbar oc-footerbar--split oc-footerbar--tall"><span>© 2026 Company 1</span><ul class="oc-footerbar-links"><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li><li><a href="#">Cookies</a></li><li><a href="#">Contact</a></li></ul></footer>
```

React:

```tsx
import { Footerbar } from "@birdycom/omniaui-react";

const links = [
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "Cookies" },
  { href: "#", label: "Contact" },
];

export function Example() {
  return (
    <Footerbar split tall links={links}>© 2026 Company 1</Footerbar>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFooterbar } from "@birdycom/omniaui-vue";

const links = [
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "Cookies" },
  { href: "#", label: "Contact" },
];
</script>

<template>
  <OcFooterbar split tall :links="links">© 2026 Company 1</OcFooterbar>
</template>
```

Blade:

```blade
<x-oc::footerbar split tall :links="['#privacy' => 'Privacy', '#terms' => 'Terms', '#cookies' => 'Cookies', '#contact' => 'Contact']">&copy; 2026 Company 1</x-oc::footerbar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteFooterBarSplit extends Component
{
    public array $links = [
        ['href' => '/privacy', 'label' => 'Privacy'],
        ['href' => '/terms', 'label' => 'Terms'],
        ['href' => '/cookies', 'label' => 'Cookies'],
        ['href' => '/contact', 'label' => 'Contact'],
    ];

    public function render()
    {
        return view('livewire.site-footer-bar-split');
    }
}

{{-- resources/views/livewire/site-footer-bar-split.blade.php --}}
<x-oc::footerbar split tall :links="$links">&copy; {{ now()->year }} Company 1</x-oc::footerbar>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <footer class="oc-footerbar oc-footerbar--split oc-footerbar--tall"><span>© 2026 Company 1</span><ul class="oc-footerbar-links"><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li><li><a href="#">Cookies</a></li><li><a href="#">Contact</a></li></ul></footer>
    """
}
```

### Dark

`--dark`: light text on a dark bar, under a dark page or a dark header.

#### Site footer bar - dark

HTML:

```html
<footer class="oc-footerbar oc-footerbar--dark oc-footerbar--split oc-footerbar--tall"><span>© 2026 Company 1 · Made with OmniaCSS</span><ul class="oc-footerbar-links"><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li><li><a href="#">Cookies</a></li><li><a href="#">Contact</a></li></ul></footer>
```

React:

```tsx
import { Footerbar } from "@birdycom/omniaui-react";

const links = [
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "Cookies" },
  { href: "#", label: "Contact" },
];

export function Example() {
  return (
    <Footerbar dark split tall links={links}>© 2026 Company 1 · Made with OmniaCSS</Footerbar>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFooterbar } from "@birdycom/omniaui-vue";

const links = [
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "Cookies" },
  { href: "#", label: "Contact" },
];
</script>

<template>
  <OcFooterbar dark split tall :links="links">© 2026 Company 1 · Made with OmniaCSS</OcFooterbar>
</template>
```

Blade:

```blade
<x-oc::footerbar dark split tall :links="['#privacy' => 'Privacy', '#terms' => 'Terms', '#cookies' => 'Cookies', '#contact' => 'Contact']">&copy; 2026 Company 1 · Made with OmniaCSS</x-oc::footerbar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SiteFooterBarDark extends Component
{
    public array $links = [
        ['href' => '/privacy', 'label' => 'Privacy'],
        ['href' => '/terms', 'label' => 'Terms'],
        ['href' => '/cookies', 'label' => 'Cookies'],
        ['href' => '/contact', 'label' => 'Contact'],
    ];

    public function render()
    {
        return view('livewire.site-footer-bar-dark');
    }
}

{{-- resources/views/livewire/site-footer-bar-dark.blade.php --}}
<x-oc::footerbar dark split tall :links="$links">&copy; {{ now()->year }} Company 1 · Made with OmniaCSS</x-oc::footerbar>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <footer class="oc-footerbar oc-footerbar--dark oc-footerbar--split oc-footerbar--tall"><span>© 2026 Company 1 · Made with OmniaCSS</span><ul class="oc-footerbar-links"><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li><li><a href="#">Cookies</a></li><li><a href="#">Contact</a></li></ul></footer>
    """
}
```

For a full footer with link columns, a newsletter field or social icons see the [Site footer block](https://omniaui.eu/ui/blocks/site-footer).

## Reference

Styles live in `packages/ui/src/docs-ui.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-footerbar` | Root `footer`; modifier `--fixed` |

### Anatomy and variants

- `footer.oc-footerbar`: a centered flex row with a top border and a translucent blurred background.
- `.oc-footerbar--fixed`:`position: fixed`to the bottom of the viewport (the docs do this). Reserve room so content is not covered:`padding-bottom: var(--ocm-footer-height)`on the page, or let your scroll container end above it.
- Links are plain`a`elements and take`--oc-primary`.
- Tokens:`--ocm-footer-height`(36px) and`--ocm-footer-bg`.

### Accessibility and responsive behaviour

- Use a real`<footer>`; it becomes a`contentinfo`landmark when it is a direct child of`body`.
- Link color uses a theme token with sufficient contrast in both light and dark mode.
- The text is centered and wraps naturally; on very narrow screens drop the descriptive part and keep the links.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/site-footer.json` (also in the npm package).

### React

#### `<Footerbar>`

`footer.oc-footerbar`: slim footer bar with a version or copyright line and optional links.

| Prop | Type | Description |
| --- | --- | --- |
| `links` | `FooterbarLink[]` | Links in a `ul.oc-footerbar-links` after the text. |
| `linksLabel` | `string` | Accessible name of the link list. |
| `fixed` | `boolean` | Pinned to the bottom of the viewport (`--fixed`); reserve room with padding-bottom: var(--ocm-footer-height). |
| `split` | `boolean` | Text left, links right (`--split`). |
| `tall` | `boolean` | Grows and wraps on a phone (`--tall`). |
| `dark` | `boolean` | Dark band (`--dark`). |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcFooterbar>`

Slim footer bar (snippets/site-footer.html). Props: links ({ href, label }[]), linksLabel, fixed, split, tall, dark. Slot: default = the version or copyright line. Classes: .oc-footerbar(--fixed/--split/--tall/--dark), .oc-footerbar-links

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `links` | `FooterbarLink[]` | — |  |
| `linksLabel` | `string` | — |  |
| `fixed` | `boolean` | — |  |
| `split` | `boolean` | — |  |
| `tall` | `boolean` | — |  |
| `dark` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::footerbar>`

| Prop | Default |
| --- | --- |
| `links` | `[]` |
| `linksLabel` | `null` |
| `fixed` | `false` |
| `split` | `false` |
| `tall` | `false` |
| `dark` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`padding-bottom`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-bottom) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |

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
| `packages/ui/snippets/site-footer.html` | Copy-paste markup |
