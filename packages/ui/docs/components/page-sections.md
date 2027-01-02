# Page sections

Source: https://omniaui.eu/ui/components/page-sections (version 0.19.11)

The small layout pieces every company site repeats, on top of `.oc-section-pad` and `.oc-display`: the larger header of an inner page, the head of a section with a _see all_ row under it, a row of buttons, a group title with the number of items, a band over the full width and a meta line (version · date). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/page-sections.html`.

### Inner page header

The top of an inner page: kicker, a large title, a lead, a meta line and two buttons.

#### Page sections - inner page header

HTML:

```html
<section class="oc-section-pad--page inline-size-full">
  <div class="oc-container">
    <p class="oc-eyebrow">Contact</p>
    <h2 class="oc-display oc-display--page">Let's talk</h2>
    <p class="oc-lead">A new project, a question about one of our apps or help with your IT? We would like to hear from you.</p>
    <p class="oc-meta">Version 2 · 30 October 2026</p>
    <div class="oc-actions">
      <a class="oc-btn oc-btn--lg" href="#form">Send a message</a>
      <a class="oc-btn oc-btn--outline oc-btn--lg" href="tel:+3230000000">Call us</a>
    </div>
  </div>
</section>
```

React:

```tsx
import { ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <section className="oc-section-pad--page inline-size-full">
      <div className="oc-container">
        <p className="oc-eyebrow">Contact</p>
        <h1 className="oc-display oc-display--page">Let's talk</h1>
        <p className="oc-lead">A new project, a question about one of our apps or help with your IT? We would like to hear from you.</p>
        <p className="oc-meta">Version 2 · 30 October 2026</p>
        <div className="oc-actions">
          <ButtonLink size="lg" href="#form">Send a message</ButtonLink>{" "}
          <ButtonLink variant="outline" size="lg" href="tel:+3230000000">Call us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from '@birdycom/omniaui-vue'
</script>

<template>
  <section class="oc-section-pad--page inline-size-full">
    <div class="oc-container">
      <p class="oc-eyebrow">Contact</p>
      <h1 class="oc-display oc-display--page">Let's talk</h1>
      <p class="oc-lead">A new project, a question about one of our apps or help with your IT? We would like to hear from you.</p>
      <p class="oc-meta">Version 2 · 30 October 2026</p>
      <div class="oc-actions">
        <OcButton size="lg" href="#form">Send a message</OcButton>
        <OcButton variant="outline" size="lg" href="tel:+3230000000">Call us</OcButton>
      </div>
    </div>
  </section>
</template>
```

Blade:

```blade
<section class="oc-section-pad--page inline-size-full">
  <div class="oc-container">
    <p class="oc-eyebrow">Contact</p>
    <h1 class="oc-display oc-display--page">Let's talk</h1>
    <p class="oc-lead">A new project, a question about one of our apps or help with your IT? We would like to hear from you.</p>
    <p class="oc-meta">Version 2 · 30 October 2026</p>
    <div class="oc-actions">
      <x-oc::button size="lg" href="#form">Send a message</x-oc::button>
      <x-oc::button variant="outline" size="lg" href="tel:+3230000000">Call us</x-oc::button>
    </div>
  </div>
</section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PageSectionsInnerPageHeader extends Component
{
    public function render()
    {
        return view('livewire.page-sections-inner-page-header');
    }
}

{{-- resources/views/livewire/page-sections-inner-page-header.blade.php --}}
<section class="oc-section-pad--page inline-size-full">
  <div class="oc-container">
    <p class="oc-eyebrow">Contact</p>
    <h1 class="oc-display oc-display--page">Let's talk</h1>
    <p class="oc-lead">A new project, a question about one of our apps or help with your IT? We would like to hear from you.</p>
    <p class="oc-meta">Version 2 · 30 October 2026</p>
    <div class="oc-actions">
      <x-oc::button size="lg" href="#form">Send a message</x-oc::button>
      <x-oc::button variant="outline" size="lg" href="tel:+3230000000">Call us</x-oc::button>
    </div>
  </div>
</section>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-section-pad--page inline-size-full">
      <div class="oc-container">
        <p class="oc-eyebrow">Contact</p>
        <h2 class="oc-display oc-display--page">Let's talk</h2>
        <p class="oc-lead">A new project, a question about one of our apps or help with your IT? We would like to hear from you.</p>
        <p class="oc-meta">Version 2 · 30 October 2026</p>
        <div class="oc-actions">
          <a class="oc-btn oc-btn--lg" href="#form">Send a message</a>
          <a class="oc-btn oc-btn--outline oc-btn--lg" href="tel:+3230000000">Call us</a>
        </div>
      </div>
    </section>
    """
}
```

### Section head, group title and more row

A section title with a lead, a group title with a count, and a "see all" link under the cards.

#### Page sections - section head, group title and more row

HTML:

```html
<section class="inline-size-full">
  <div class="oc-section-head">
    <p class="oc-eyebrow">Software</p>
    <h2 class="oc-display oc-display--md">Our own products</h2>
    <p class="oc-lead">Apps we build, sell and maintain ourselves.</p>
  </div>
  <h3 class="oc-group-title">Business apps <span class="oc-group-title__count">3</span></h3>
  <div class="oc-card-grid">
    <div class="oc-card oc-card--p-1.25">Product 1</div>
    <div class="oc-card oc-card--p-1.25">Product 2</div>
    <div class="oc-card oc-card--p-1.25">Product 3</div>
  </div>
  <div class="oc-section-more">
    <a class="oc-link-arrow" href="#products">See all products</a>
  </div>
</section>
```

React:

```tsx
import { Card, LinkArrow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <section className="inline-size-full">
      <div className="oc-section-head">
        <p className="oc-eyebrow">Software</p>
        <h2 className="oc-display oc-display--md">Our own products</h2>
        <p className="oc-lead">Apps we build, sell and maintain ourselves.</p>
      </div>
      <h3 className="oc-group-title">Business apps <span className="oc-group-title__count">3</span></h3>
      <div className="oc-card-grid">
        <Card className="p-1.2">Product 1</Card>
        <Card className="p-1.2">Product 2</Card>
        <Card className="p-1.2">Product 3</Card>
      </div>
      <div className="oc-section-more">
        <LinkArrow href="#products">See all products</LinkArrow>
      </div>
    </section>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard, OcLinkArrow } from '@birdycom/omniaui-vue'
</script>

<template>
  <section class="inline-size-full">
    <div class="oc-section-head">
      <p class="oc-eyebrow">Software</p>
      <h2 class="oc-display oc-display--md">Our own products</h2>
      <p class="oc-lead">Apps we build, sell and maintain ourselves.</p>
    </div>
    <h3 class="oc-group-title">Business apps <span class="oc-group-title__count">3</span></h3>
    <div class="oc-card-grid">
      <OcCard class="oc-card--p-1.25">Product 1</OcCard>
      <OcCard class="oc-card--p-1.25">Product 2</OcCard>
      <OcCard class="oc-card--p-1.25">Product 3</OcCard>
    </div>
    <div class="oc-section-more">
      <OcLinkArrow href="#products">See all products</OcLinkArrow>
    </div>
  </section>
</template>
```

Blade:

```blade
<section class="inline-size-full">
  <div class="oc-section-head">
    <p class="oc-eyebrow">Software</p>
    <h2 class="oc-display oc-display--md">Our own products</h2>
    <p class="oc-lead">Apps we build, sell and maintain ourselves.</p>
  </div>
  <h3 class="oc-group-title">Business apps <span class="oc-group-title__count">3</span></h3>
  <div class="oc-card-grid">
    <x-oc::card class="oc-card--p-1.25">Product 1</x-oc::card>
    <x-oc::card class="oc-card--p-1.25">Product 2</x-oc::card>
    <x-oc::card class="oc-card--p-1.25">Product 3</x-oc::card>
  </div>
  <div class="oc-section-more">
    <x-oc::link-arrow href="#products">See all products</x-oc::link-arrow>
  </div>
</section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PageSectionsSectionHeadGroupTitleAndMore extends Component
{
    public function render()
    {
        return view('livewire.page-sections-section-head-group-title-and-more');
    }
}

{{-- resources/views/livewire/page-sections-section-head-group-title-and-more.blade.php --}}
<section class="inline-size-full">
  <div class="oc-section-head">
    <p class="oc-eyebrow">Software</p>
    <h2 class="oc-display oc-display--md">Our own products</h2>
    <p class="oc-lead">Apps we build, sell and maintain ourselves.</p>
  </div>
  <h3 class="oc-group-title">Business apps <span class="oc-group-title__count">3</span></h3>
  <div class="oc-card-grid">
    <x-oc::card class="oc-card--p-1.25">Product 1</x-oc::card>
    <x-oc::card class="oc-card--p-1.25">Product 2</x-oc::card>
    <x-oc::card class="oc-card--p-1.25">Product 3</x-oc::card>
  </div>
  <div class="oc-section-more">
    <x-oc::link-arrow href="#products">See all products</x-oc::link-arrow>
  </div>
</section>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="inline-size-full">
      <div class="oc-section-head">
        <p class="oc-eyebrow">Software</p>
        <h2 class="oc-display oc-display--md">Our own products</h2>
        <p class="oc-lead">Apps we build, sell and maintain ourselves.</p>
      </div>
      <h3 class="oc-group-title">Business apps <span class="oc-group-title__count">3</span></h3>
      <div class="oc-card-grid">
        <div class="oc-card oc-card--p-1.25">Product 1</div>
        <div class="oc-card oc-card--p-1.25">Product 2</div>
        <div class="oc-card oc-card--p-1.25">Product 3</div>
      </div>
      <div class="oc-section-more">
        <a class="oc-link-arrow" href="#products">See all products</a>
      </div>
    </section>
    """
}
```

### Centered head and buttons

A centered call to action at the end of a page.

#### Page sections - centered head and buttons

HTML:

```html
<section class="inline-size-full">
  <div class="oc-section-head oc-section-head--center">
    <h2 class="oc-display oc-display--md">Ready for the next step?</h2>
    <p class="oc-lead oc-lead--center">Tell us what you need; we answer within one working day.</p>
    <div class="oc-actions oc-actions--center">
      <a class="oc-btn oc-btn--lg" href="#contact">Start a project</a>
      <a class="oc-btn oc-btn--ghost oc-btn--lg" href="#work">See our work</a>
    </div>
  </div>
</section>
```

React:

```tsx
import { ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <section className="inline-size-full">
      <div className="oc-section-head oc-section-head--center">
        <h2 className="oc-display oc-display--md">Ready for the next step?</h2>
        <p className="oc-lead oc-lead--center">Tell us what you need; we answer within one working day.</p>
        <div className="oc-actions oc-actions--center">
          <ButtonLink size="lg" href="#contact">Start a project</ButtonLink>{" "}
          <ButtonLink variant="ghost" size="lg" href="#work">See our work</ButtonLink>
        </div>
      </div>
    </section>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from '@birdycom/omniaui-vue'
</script>

<template>
  <section class="inline-size-full">
    <div class="oc-section-head oc-section-head--center">
      <h2 class="oc-display oc-display--md">Ready for the next step?</h2>
      <p class="oc-lead oc-lead--center">Tell us what you need; we answer within one working day.</p>
      <div class="oc-actions oc-actions--center">
        <OcButton size="lg" href="#contact">Start a project</OcButton>
        <OcButton variant="ghost" size="lg" href="#work">See our work</OcButton>
      </div>
    </div>
  </section>
</template>
```

Blade:

```blade
<section class="inline-size-full">
  <div class="oc-section-head oc-section-head--center">
    <h2 class="oc-display oc-display--md">Ready for the next step?</h2>
    <p class="oc-lead oc-lead--center">Tell us what you need; we answer within one working day.</p>
    <div class="oc-actions oc-actions--center">
      <x-oc::button size="lg" href="#contact">Start a project</x-oc::button>
      <x-oc::button variant="ghost" size="lg" href="#work">See our work</x-oc::button>
    </div>
  </div>
</section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PageSectionsCenteredHeadAndButtons extends Component
{
    public function render()
    {
        return view('livewire.page-sections-centered-head-and-buttons');
    }
}

{{-- resources/views/livewire/page-sections-centered-head-and-buttons.blade.php --}}
<section class="inline-size-full">
  <div class="oc-section-head oc-section-head--center">
    <h2 class="oc-display oc-display--md">Ready for the next step?</h2>
    <p class="oc-lead oc-lead--center">Tell us what you need; we answer within one working day.</p>
    <div class="oc-actions oc-actions--center">
      <x-oc::button size="lg" href="#contact">Start a project</x-oc::button>
      <x-oc::button variant="ghost" size="lg" href="#work">See our work</x-oc::button>
    </div>
  </div>
</section>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="inline-size-full">
      <div class="oc-section-head oc-section-head--center">
        <h2 class="oc-display oc-display--md">Ready for the next step?</h2>
        <p class="oc-lead oc-lead--center">Tell us what you need; we answer within one working day.</p>
        <div class="oc-actions oc-actions--center">
          <a class="oc-btn oc-btn--lg" href="#contact">Start a project</a>
          <a class="oc-btn oc-btn--ghost oc-btn--lg" href="#work">See our work</a>
        </div>
      </div>
    </section>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-section-pad--page` | Header of an inner page: padding `clamp(4rem, 10vw, 7rem)` on top, `clamp(2rem, 5vw, 3rem)` below. |
| `.oc-display--page` | Larger display title for that header: `clamp(2.5rem, 6.5vw, 4.75rem)`. |
| `.oc-section-head` | Head of a section (eyebrow, title, lead): max 46rem, 3rem below. `--center` centers it; `--split` puts the title (in a `<div>`) left and the lead right, one column below 56rem (demo on [Tint card](./tint-card.md)). |
| `.oc-section-more` | Row under a section (a _see all_ link): 2.5rem above. |
| `.oc-actions` | Row of buttons that wraps: gap .75rem, 2rem above. `--center`, `--end`, `--tight` (1rem above). |
| `.oc-group-title` | Title of a group of cards; `.oc-group-title__count` is the number in a pill. |
| `.oc-band` | Band over the full width with a line above and below (`--oc-band-bg`, surface); the content stays in its `.oc-container`. |
| `.oc-meta` | Meta line under a title: version · date. Subtle text (`--oc-subtle-foreground`), 0.9rem. |
| `--oc-section-space / --oc-section-space-tight` | Room above and below `.oc-section-pad` and `.oc-section-pad--tight`. Set them on `:root` (or a scope) to change the spacing between the sections of a whole site. |
| `.oc-section-pad--hero` | Home hero: `clamp(3.5rem, 9vw, 7rem)` on top, `clamp(3rem, 6vw, 5rem)` below. |
| `.oc-lead--lg / .oc-display--sm` | A larger, narrower lead (1.2rem, max 36rem) / a smaller display title. |
| `.oc-lead--plain` | The lead size (1.15rem) in the text color and the full width, for the intro of a product page. |
| `.oc-text-muted / .oc-text-subtle` | Running text in the muted or subtle theme color (a paragraph in a panel, spotlight or split). |
| `--oc-container-gutter` | Room on each side of `.oc-container` on a narrower screen (1.25rem); set it to 2rem from 1400px in your theme for a wide site. |

For a row of key figures over the full width see [Showcase · key figures](./showcase.md#stat-band) (`.oc-band` + `.oc-stat-strip--plain`).

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/page-sections.json` (also in the npm package).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`page`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page) | ✓ 85 | ✓ 85 | ✓ 110 | ✓ 1 | ✓ 71 | ✓ 85 | ✓ 110 | ✓ 1 | ✓ 14.0 | ✓ 60 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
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
| `packages/ui/snippets/page-sections.html` | Copy-paste markup |
