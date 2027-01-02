# Theming

Source: https://omniaui.eu/ui/components/theming (version 0.19.10)

Every component reads semantic tokens such as `--oc-primary` and `--oc-border`. Each token is a `light-dark(light, dark)` pair, so dark mode needs no extra classes. Override the tokens on `:root` to re-theme the whole page, or on any element to theme only that part.

## Examples

The same buttons and input twice: on the right the tokens are overridden on the container with Omnia palette colors. Switch the site theme to see both follow light and dark mode.

#### Theming - container override

HTML:

```html
<div class="gap-1 grid inline-size-full grid-cols-fit-56">
  <div class="oc-card oc-card--sm">
    <div class="oc-card-header"><h3 class="oc-card-title">Default tokens</h3></div>
    <div class="oc-card-content gap-0.7 grid">
      <input class="oc-input" placeholder="Search">
      <div class="gap-0.5 flex"><button type="button" class="oc-btn">Save</button><button type="button" class="oc-btn oc-btn--outline">Cancel</button></div>
    </div>
  </div>
  <div class="oc-card oc-card--sm oc-demo-tokens--brand">
    <div class="oc-card-header"><h3 class="oc-card-title">Custom tokens</h3></div>
    <div class="oc-card-content gap-0.7 grid">
      <input class="oc-input" placeholder="Search">
      <div class="gap-0.5 flex"><button type="button" class="oc-btn">Save</button><button type="button" class="oc-btn oc-btn--outline">Cancel</button></div>
    </div>
  </div>
</div>
```

React:

```tsx
import type { CSSProperties } from "react";

// Tokens are CSS custom properties: set them on any container and everything inside follows
<div className="gap-1 grid inline-size-full grid-cols-fit-56">
  <Card className="oc-card--sm">
    <CardHeader><CardTitle>Default tokens</CardTitle></CardHeader>
    <CardContent className="gap-0.7 grid">
      <Input placeholder="Search" />
      <div className="gap-0.5 flex"><Button>Save</Button><Button variant="outline">Cancel</Button></div>
    </CardContent>
  </Card>
  <Card className="oc-card--sm" style={{ "--oc-primary": "light-dark(var(--color-purple-40), var(--color-purple-10))", "--oc-ring": "var(--oc-primary)", "--oc-radius": "1rem" } as CSSProperties}>
    <CardHeader><CardTitle>Custom tokens</CardTitle></CardHeader>
    <CardContent className="gap-0.7 grid">
      <Input placeholder="Search" />
      <div className="gap-0.5 flex"><Button>Save</Button><Button variant="outline">Cancel</Button></div>
    </CardContent>
  </Card>
</div>
```

Vue:

```vue
<div class="gap-1 grid inline-size-full grid-cols-fit-56">
  <OcCard size="sm" title="Default tokens">
    <div class="gap-0.7 grid">
      <OcInput placeholder="Search" />
      <div class="gap-0.5 flex"><OcButton>Save</OcButton><OcButton variant="outline">Cancel</OcButton></div>
    </div>
  </OcCard>
  <OcCard size="sm" title="Custom tokens" style="--oc-primary: light-dark(var(--color-purple-40), var(--color-purple-10)); --oc-ring: var(--oc-primary); --oc-radius: 1rem">
    <div class="gap-0.7 grid">
      <OcInput placeholder="Search" />
      <div class="gap-0.5 flex"><OcButton>Save</OcButton><OcButton variant="outline">Cancel</OcButton></div>
    </div>
  </OcCard>
</div>
```

Blade:

```blade
<div class="gap-1 grid inline-size-full grid-cols-fit-56">
    <x-oc::card size="sm" title="Default tokens">
        <div class="gap-0.7 grid">
            <x-oc::input name="q" placeholder="Search" />
            <div class="gap-0.5 flex"><x-oc::button>Save</x-oc::button><x-oc::button variant="outline">Cancel</x-oc::button></div>
        </div>
    </x-oc::card>
    <x-oc::card size="sm" title="Custom tokens" style="--oc-primary: light-dark(var(--color-purple-40), var(--color-purple-10)); --oc-ring: var(--oc-primary); --oc-radius: 1rem">
        <div class="gap-0.7 grid">
            <x-oc::input name="q2" placeholder="Search" />
            <div class="gap-0.5 flex"><x-oc::button>Save</x-oc::button><x-oc::button variant="outline">Cancel</x-oc::button></div>
        </div>
    </x-oc::card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrandPreview extends Component
{
    /** The customer's brand color, e.g. from their settings. */
    public string $brand = 'light-dark(var(--color-purple-40), var(--color-purple-10))';

    public string $search = '';

    public function render()
    {
        return view('livewire.brand-preview');
    }
}

{{-- resources/views/livewire/brand-preview.blade.php --}}
<div class="gap-1 grid inline-size-full grid-cols-fit-56">
    <x-oc::card size="sm" title="Default tokens">
        <div class="gap-0.7 grid">
            <x-oc::wire.input model="search" placeholder="Search" />
            <div class="gap-0.5 flex"><x-oc::button>Save</x-oc::button><x-oc::button variant="outline">Cancel</x-oc::button></div>
        </div>
    </x-oc::card>
    <x-oc::card size="sm" title="Custom tokens" style="--oc-primary: {{ $brand }}; --oc-ring: var(--oc-primary); --oc-radius: 1rem">
        <div class="gap-0.7 grid">
            <x-oc::wire.input model="search" placeholder="Search" />
            <div class="gap-0.5 flex"><x-oc::button>Save</x-oc::button><x-oc::button variant="outline">Cancel</x-oc::button></div>
        </div>
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-cols-fit-56">
      <div class="oc-card oc-card--sm">
        <div class="oc-card-header"><h3 class="oc-card-title">Default tokens</h3></div>
        <div class="oc-card-content gap-0.7 grid">
          <input class="oc-input" placeholder="Search">
          <div class="gap-0.5 flex"><button type="button" class="oc-btn">Save</button><button type="button" class="oc-btn oc-btn--outline">Cancel</button></div>
        </div>
      </div>
      <div class="oc-card oc-card--sm oc-demo-tokens--brand">
        <div class="oc-card-header"><h3 class="oc-card-title">Custom tokens</h3></div>
        <div class="oc-card-content gap-0.7 grid">
          <input class="oc-input" placeholder="Search">
          <div class="gap-0.5 flex"><button type="button" class="oc-btn">Save</button><button type="button" class="oc-btn oc-btn--outline">Cancel</button></div>
        </div>
      </div>
    </div>
    """
}
```

### Page-wide override

Load your overrides after the OmniaUI CSS. Use palette tokens (`--color-*`) inside `light-dark()` so both modes stay in the Omnia palette.

```css
/* the whole page */
:root {
  --oc-primary: light-dark(var(--color-purple-40), var(--color-purple-10));
  --oc-radius: 0.75rem;
}

/* one part of the page */
.checkout {
  --oc-primary: light-dark(var(--color-green-60), var(--color-green-2));
}
```

### A whole site from tokens

A company site can have no CSS of its own: a theme file with tokens, the opt-in element base `@birdycom/omniacss/base.css` (body, headings, lists, focus and selection in `@layer omnia`, so every class still wins) and the OmniaUI components and blocks. The tokens below set the type, the buttons, the backdrop, the footer and the width of the blocks.

```css
@import "@birdycom/omniacss/base.css";

:root {
  color-scheme: dark;                       /* an always-dark site */
  --oc-brand-1: var(--color-skycyan-60);
  --oc-primary: var(--oc-brand-1);
  --oc-font-display: "Segoe UI Variable Display", system-ui, sans-serif;
  --oc-subtle-foreground: var(--color-mistblue-95);
  --oc-body-size: 1.0625rem;                /* base.css */
  --oc-body-leading: 1.65;
  --oc-container: 1440px;                   /* .oc-container and the blocks */
  --oc-block-gap: 1.25rem;
  --oc-btn-weight: 600;
  --oc-btn-lg-padding: 0.85rem 1.4rem;
  --oc-backdrop-1: var(--color-blue-60);
  --oc-footer-cols: 1.5fr repeat(4, 1fr);
  --oc-footer-cols-md: 4;
}
```

#### Theming - skip link and icons

HTML:

```html
<div class="gap-1 overflow-clip grid relative inline-size-full p-block-start-4">
  <a class="oc-skip-link" href="#main-demo">Skip to content</a>
  <p class="oc-text-muted m-0">Press Tab in this box: the skip link drops in at the top.</p>
  <p id="main-demo" class="m-0 gap-0.5 flex align-items-center"><iconify-icon class="oc-icon" icon="mdi:information-outline" aria-hidden="true"></iconify-icon> An inline icon as large as the text (1.25em).</p>
  <p class="m-0"><a class="oc-btn" href="#main-demo"><iconify-icon class="oc-icon" icon="mdi:send" aria-hidden="true"></iconify-icon>In a button 1.1em</a></p>
</div>
```

React:

```tsx
<div className="gap-1 overflow-clip grid relative inline-size-full p-block-start-4">
  <a className="oc-skip-link" href="#main-demo">Skip to content</a>
  <p className="oc-text-muted m-0">Press Tab in this box: the skip link drops in at the top.</p>
  <p id="main-demo" className="m-0 gap-0.5 flex align-items-center"><Webicon name="mdi:information-outline" /> An inline icon as large as the text (1.25em).</p>
  <p className="m-0"><ButtonLink href="#main-demo"><Webicon name="mdi:send" />In a button 1.1em</ButtonLink></p>
</div>
```

Vue:

```vue
<div class="gap-1 overflow-clip grid relative inline-size-full p-block-start-4">
  <a class="oc-skip-link" href="#main-demo">Skip to content</a>
  <p class="oc-text-muted m-0">Press Tab in this box: the skip link drops in at the top.</p>
  <p id="main-demo" class="m-0 gap-0.5 flex align-items-center"><OcWebicon name="mdi:information-outline" /> An inline icon as large as the text (1.25em).</p>
  <p class="m-0"><OcButton href="#main-demo"><OcWebicon name="mdi:send" />In a button 1.1em</OcButton></p>
</div>
```

Blade:

```blade
<div class="gap-1 overflow-clip grid relative inline-size-full p-block-start-4">
    <a class="oc-skip-link" href="#main-demo">Skip to content</a>
    <p class="oc-text-muted m-0">Press Tab in this box: the skip link drops in at the top.</p>
    <p id="main-demo" class="m-0 gap-0.5 flex align-items-center"><x-oc::webicon name="mdi:information-outline" /> An inline icon as large as the text (1.25em).</p>
    <p class="m-0"><x-oc::button href="#main-demo"><x-oc::webicon name="mdi:send" />In a button 1.1em</x-oc::button></p>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SkipLinkLayout extends Component
{
    public string $message = 'An inline icon as large as the text (1.25em).';

    public function render()
    {
        return view('livewire.skip-link-layout');
    }
}

{{-- resources/views/livewire/skip-link-layout.blade.php --}}
<div class="gap-1 overflow-clip grid relative inline-size-full p-block-start-4">
    <a class="oc-skip-link" href="#main-demo">Skip to content</a>
    <p class="oc-text-muted m-0">Press Tab in this box: the skip link drops in at the top.</p>
    <p id="main-demo" class="m-0 gap-0.5 flex align-items-center"><x-oc::webicon name="mdi:information-outline" /> {{ $message }}</p>
    <p class="m-0"><x-oc::button href="#main-demo"><x-oc::webicon name="mdi:send" />In a button 1.1em</x-oc::button></p>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:information-outline mdi:send --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 overflow-clip grid relative inline-size-full p-block-start-4">
      <a class="oc-skip-link" href="#main-demo">Skip to content</a>
      <p class="oc-text-muted m-0">Press Tab in this box: the skip link drops in at the top.</p>
      <p id="main-demo" class="m-0 gap-0.5 flex align-items-center"><span class="oc-icon">${my_app.icons.webicon("mdi:information-outline")}</span> An inline icon as large as the text (1.25em).</p>
      <p class="m-0"><a class="oc-btn" href="#main-demo"><span class="oc-icon">${my_app.icons.webicon("mdi:send")}</span>In a button 1.1em</a></p>
    </div>
    """
}
```

## Reference

The color and font tokens come from `@birdycom/omniacss` (`dist/oc-theme.css`, generated from `tokens/semantic.json`); the component tokens (buttons, fields, footer …) are read by OmniaUI with a default.

| Token | Description |
| --- | --- |
| `--oc-background` / `--oc-foreground` | Page background and body text. |
| `--oc-card` / `--oc-popover` | Cards and panels / menus and popovers. |
| `--oc-muted` / `--oc-muted-foreground` | Subtle surfaces / secondary text. |
| `--oc-primary` / `--oc-primary-foreground` | Main accent (buttons, links, focus) / text on it. |
| `--oc-secondary`, `--oc-accent` | Quieter accents (follow `--oc-muted` by default). |
| `--oc-destructive`, `--oc-success`, `--oc-warning` | Status colors, each with a `-foreground` partner. |
| `--oc-border`, `--oc-border-strong`, `--oc-input` | Borders and input outlines. |
| `--oc-ring`, `--oc-focus-width` | Focus ring color and width. |
| `--oc-hover`, `--oc-pressed`, `--oc-selected`, `--oc-row-alt` | Interaction states and striped rows. |
| `--oc-radius` | Base corner radius; components derive theirs from it. |
| `--oc-subtle-foreground` | Third text level, dimmer than muted: taglines, meta lines, the bottom bar of a footer (v0.13.0). |
| `--oc-font-display` | Font of display titles, word marks and key figures; the sans font by default (v0.13.0). |
| `--oc-btn-weight`, `--oc-btn-lg-size`, `--oc-btn-lg-padding`, `--oc-btn-gradient-ink` | Weight of every button, size and padding of `.oc-btn--lg`, text color on `.oc-btn--gradient` (dark ink for a light accent) (v0.13.0). |
| `--oc-body-size`, `--oc-body-leading`, `--oc-heading-*`, `--oc-scroll-offset`, `--oc-selection` | Element base (`@birdycom/omniacss/base.css`, opt-in): body text, headings, room under a sticky header, selection color (v0.13.0). |
| `.oc-skip-link` / `.oc-icon` | Skip link for keyboard users / inline icon of 1.25em (1.1em in a button) (v0.13.0). |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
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
| `packages/ui/src/components.css` | Styles |
