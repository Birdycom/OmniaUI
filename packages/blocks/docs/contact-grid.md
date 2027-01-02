# Contact grid

Source: https://omniaui.eu/ui/blocks/contact-grid (version 0.19.11)

Contact information as a grid of cards: e-mail, phone, office address and opening hours. The icon stands in front of the title, on the same line, in the accent color of the card (no tile). Install with `npx omniaui add contact-grid`. [All blocks](./blocks.md).

## Examples

The address card is an `<address>`. Links (mail, phone) are real `mailto:` and `tel:` links.

### Contact grid

#### Contact grid

HTML:

```html
<section class="oc-block-contact" aria-labelledby="oc-contact-title">
  <div class="oc-block-contact-head">
    <p class="oc-eyebrow">Contact</p>
    <h2 class="oc-block-contact-heading" id="oc-contact-title">Let's talk about your project</h2>
    <p class="oc-block-contact-lead">Mail, call or drop by. We answer every question within one working day.</p>
  </div>
  <div class="oc-block-contact-grid">
    <article class="oc-block-contact-card">
      <span class="oc-product-mark oc-product-mark--sm oc-product-mark--soft oc-accent--blue" aria-hidden="true"><iconify-icon icon="mdi:email-outline"></iconify-icon></span>
      <h3 class="oc-block-contact-title">E-mail</h3>
      <a class="oc-block-contact-line" href="mailto:info@company1.example">info@company1.example</a>
      <p class="oc-block-contact-line">For quotes and questions.</p>
    </article>
    <article class="oc-block-contact-card">
      <span class="oc-product-mark oc-product-mark--sm oc-product-mark--soft oc-accent--green" aria-hidden="true"><iconify-icon icon="mdi:phone-outline"></iconify-icon></span>
      <h3 class="oc-block-contact-title">Phone</h3>
      <a class="oc-block-contact-line" href="tel:+3230000000">+32 3 000 00 00</a>
      <p class="oc-block-contact-line">Monday to Friday.</p>
    </article>
    <address class="oc-block-contact-card">
      <span class="oc-product-mark oc-product-mark--sm oc-product-mark--soft oc-accent--orange" aria-hidden="true"><iconify-icon icon="mdi:map-marker-outline"></iconify-icon></span>
      <span class="oc-block-contact-title">Office</span>
      <span class="oc-block-contact-line">Company 1</span>
      <span class="oc-block-contact-line">Main Street 1, 2000 Antwerp</span>
    </address>
    <article class="oc-block-contact-card">
      <span class="oc-product-mark oc-product-mark--sm oc-product-mark--soft oc-accent--violet" aria-hidden="true"><iconify-icon icon="mdi:clock-outline"></iconify-icon></span>
      <h3 class="oc-block-contact-title">Opening hours</h3>
      <p class="oc-block-contact-line">Mon–Fri: 9:00 – 17:30</p>
      <p class="oc-block-contact-line">Sat–Sun: closed</p>
    </article>
  </div>
</section>
```

React:

```tsx
import { BlockContactGrid } from "@birdycom/omniaui-react";

const cards = [
  {
    title: "E-mail", icon: "mdi:email-outline", accent: "blue",
    lines: [{ text: "info@company1.example", href: "mailto:info@company1.example" }, { text: "For quotes and questions." }],
  },
  {
    title: "Phone", icon: "mdi:phone-outline", accent: "green",
    lines: [{ text: "+32 3 000 00 00", href: "tel:+3230000000" }, { text: "Monday to Friday." }],
  },
  {
    title: "Office", icon: "mdi:map-marker-outline", accent: "orange", address: true,
    lines: [{ text: "Company 1" }, { text: "Main Street 1, 2000 Antwerp" }],
  },
  {
    title: "Opening hours", icon: "mdi:clock-outline", accent: "violet",
    lines: [{ text: "Mon–Fri: 9:00 – 17:30" }, { text: "Sat–Sun: closed" }],
  },
];

export function Example() {
  return (
    <BlockContactGrid
      eyebrow="Contact"
      title="Let's talk about your project"
      lead="Mail, call or drop by. We answer every question within one working day."
      cards={cards}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockContactGrid } from "@birdycom/omniaui-vue";

const cards = [
  {
    title: "E-mail", icon: "mdi:email-outline", accent: "blue",
    lines: [{ text: "info@company1.example", href: "mailto:info@company1.example" }, { text: "For quotes and questions." }],
  },
  {
    title: "Phone", icon: "mdi:phone-outline", accent: "green",
    lines: [{ text: "+32 3 000 00 00", href: "tel:+3230000000" }, { text: "Monday to Friday." }],
  },
  {
    title: "Office", icon: "mdi:map-marker-outline", accent: "orange", address: true,
    lines: [{ text: "Company 1" }, { text: "Main Street 1, 2000 Antwerp" }],
  },
  {
    title: "Opening hours", icon: "mdi:clock-outline", accent: "violet",
    lines: [{ text: "Mon–Fri: 9:00 – 17:30" }, { text: "Sat–Sun: closed" }],
  },
];
</script>

<template>
  <OcBlockContactGrid
    eyebrow="Contact"
    title="Let's talk about your project"
    lead="Mail, call or drop by. We answer every question within one working day."
    :cards="cards"
  />
</template>
```

Blade:

```blade
<x-oc::block.contact-grid eyebrow="Contact" title="Let's talk about your project" lead="Mail, call or drop by. We answer every question within one working day." :cards="[
    ['title' => 'E-mail', 'icon' => 'mdi:email-outline', 'accent' => 'blue', 'lines' => [['text' => 'info@company1.example', 'href' => 'mailto:info@company1.example'], ['text' => 'For quotes and questions.']]],
    ['title' => 'Phone', 'icon' => 'mdi:phone-outline', 'accent' => 'green', 'lines' => [['text' => '+32 3 000 00 00', 'href' => 'tel:+3230000000'], ['text' => 'Monday to Friday.']]],
    ['title' => 'Office', 'icon' => 'mdi:map-marker-outline', 'accent' => 'orange', 'address' => true, 'lines' => [['text' => 'Company 1'], ['text' => 'Main Street 1, 2000 Antwerp']]],
    ['title' => 'Opening hours', 'icon' => 'mdi:clock-outline', 'accent' => 'violet', 'lines' => [['text' => 'Mon–Fri: 9:00 – 17:30'], ['text' => 'Sat–Sun: closed']]],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactGrid extends Component
{
    public string $email = 'info@company1.example';

    public string $phone = '+32 3 000 00 00';

    /** The cards of the block, built from the contact details. */
    public function cards(): array
    {
        return [
            ['title' => 'E-mail', 'icon' => 'mdi:email-outline', 'accent' => 'blue', 'lines' => [['text' => $this->email, 'href' => 'mailto:'.$this->email], ['text' => 'For quotes and questions.']]],
            ['title' => 'Phone', 'icon' => 'mdi:phone-outline', 'accent' => 'green', 'lines' => [['text' => $this->phone, 'href' => 'tel:'.str_replace(' ', '', $this->phone)], ['text' => 'Monday to Friday.']]],
            ['title' => 'Office', 'icon' => 'mdi:map-marker-outline', 'accent' => 'orange', 'address' => true, 'lines' => [['text' => 'Company 1'], ['text' => 'Main Street 1, 2000 Antwerp']]],
            ['title' => 'Opening hours', 'icon' => 'mdi:clock-outline', 'accent' => 'violet', 'lines' => [['text' => 'Mon–Fri: 9:00 – 17:30'], ['text' => 'Sat–Sun: closed']]],
        ];
    }

    public function render()
    {
        return view('livewire.contact-grid');
    }
}

{{-- resources/views/livewire/contact-grid.blade.php --}}
<div>
    <x-oc::block.contact-grid eyebrow="Contact" title="Let's talk about your project" lead="Mail, call or drop by. We answer every question within one working day." :cards="$this->cards()" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:clock-outline mdi:email-outline mdi:map-marker-outline mdi:phone-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-contact" aria-labelledby="oc-contact-title">
      <div class="oc-block-contact-head">
        <p class="oc-eyebrow">Contact</p>
        <h2 class="oc-block-contact-heading" id="oc-contact-title">Let's talk about your project</h2>
        <p class="oc-block-contact-lead">Mail, call or drop by. We answer every question within one working day.</p>
      </div>
      <div class="oc-block-contact-grid">
        <article class="oc-block-contact-card">
          <span class="oc-product-mark oc-product-mark--sm oc-product-mark--soft oc-accent--blue" aria-hidden="true">${my_app.icons.webicon("mdi:email-outline")}</span>
          <h3 class="oc-block-contact-title">E-mail</h3>
          <a class="oc-block-contact-line" href="mailto:info@company1.example">info@company1.example</a>
          <p class="oc-block-contact-line">For quotes and questions.</p>
        </article>
        <article class="oc-block-contact-card">
          <span class="oc-product-mark oc-product-mark--sm oc-product-mark--soft oc-accent--green" aria-hidden="true">${my_app.icons.webicon("mdi:phone-outline")}</span>
          <h3 class="oc-block-contact-title">Phone</h3>
          <a class="oc-block-contact-line" href="tel:+3230000000">+32 3 000 00 00</a>
          <p class="oc-block-contact-line">Monday to Friday.</p>
        </article>
        <address class="oc-block-contact-card">
          <span class="oc-product-mark oc-product-mark--sm oc-product-mark--soft oc-accent--orange" aria-hidden="true">${my_app.icons.webicon("mdi:map-marker-outline")}</span>
          <span class="oc-block-contact-title">Office</span>
          <span class="oc-block-contact-line">Company 1</span>
          <span class="oc-block-contact-line">Main Street 1, 2000 Antwerp</span>
        </address>
        <article class="oc-block-contact-card">
          <span class="oc-product-mark oc-product-mark--sm oc-product-mark--soft oc-accent--violet" aria-hidden="true">${my_app.icons.webicon("mdi:clock-outline")}</span>
          <h3 class="oc-block-contact-title">Opening hours</h3>
          <p class="oc-block-contact-line">Mon–Fri: 9:00 – 17:30</p>
          <p class="oc-block-contact-line">Sat–Sun: closed</p>
        </article>
      </div>
    </section>
    """
}
```

Without card frames: a thin line above each item, and three items share one row.

#### Plain (no card frames), three items

HTML:

```html
<section class="oc-block-contact oc-block-contact--plain" aria-labelledby="oc-contact-plain-title">
  <div class="oc-block-contact-head">
    <h2 class="oc-block-contact-heading" id="oc-contact-plain-title">Reach the right team</h2>
  </div>
  <div class="oc-block-contact-grid">
    <article class="oc-block-contact-card">
      <h3 class="oc-block-contact-title">Sales</h3>
      <a class="oc-block-contact-line" href="mailto:sales@company1.example">sales@company1.example</a>
      <p class="oc-block-contact-line">Quotes, demos and plans.</p>
    </article>
    <article class="oc-block-contact-card">
      <h3 class="oc-block-contact-title">Support</h3>
      <a class="oc-block-contact-line" href="mailto:support@company1.example">support@company1.example</a>
      <p class="oc-block-contact-line">Help with your account.</p>
    </article>
    <article class="oc-block-contact-card">
      <h3 class="oc-block-contact-title">Press</h3>
      <a class="oc-block-contact-line" href="mailto:press@company1.example">press@company1.example</a>
      <p class="oc-block-contact-line">Logos and interviews.</p>
    </article>
  </div>
</section>
```

React:

```tsx
import { BlockContactGrid } from "@birdycom/omniaui-react";

const cards = [
  {
    title: "Sales",
    lines: [{ text: "sales@company1.example", href: "mailto:sales@company1.example" }, { text: "Quotes, demos and plans." }],
  },
  {
    title: "Support",
    lines: [{ text: "support@company1.example", href: "mailto:support@company1.example" }, { text: "Help with your account." }],
  },
  {
    title: "Press",
    lines: [{ text: "press@company1.example", href: "mailto:press@company1.example" }, { text: "Logos and interviews." }],
  },
];

export function Example() {
  return (
    <BlockContactGrid plain title="Reach the right team" cards={cards} />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockContactGrid } from "@birdycom/omniaui-vue";

const cards = [
  {
    title: "Sales",
    lines: [{ text: "sales@company1.example", href: "mailto:sales@company1.example" }, { text: "Quotes, demos and plans." }],
  },
  {
    title: "Support",
    lines: [{ text: "support@company1.example", href: "mailto:support@company1.example" }, { text: "Help with your account." }],
  },
  {
    title: "Press",
    lines: [{ text: "press@company1.example", href: "mailto:press@company1.example" }, { text: "Logos and interviews." }],
  },
];
</script>

<template>
  <OcBlockContactGrid plain title="Reach the right team" :cards="cards" />
</template>
```

Blade:

```blade
<x-oc::block.contact-grid plain :eyebrow="false" title="Reach the right team" :lead="false" title-id="oc-contact-plain-title" :cards="[
    ['title' => 'Sales', 'lines' => [['text' => 'sales@company1.example', 'href' => 'mailto:sales@company1.example'], ['text' => 'Quotes, demos and plans.']]],
    ['title' => 'Support', 'lines' => [['text' => 'support@company1.example', 'href' => 'mailto:support@company1.example'], ['text' => 'Help with your account.']]],
    ['title' => 'Press', 'lines' => [['text' => 'press@company1.example', 'href' => 'mailto:press@company1.example'], ['text' => 'Logos and interviews.']]],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactGridPlain extends Component
{
    /** @var array<string, array{0: string, 1: string}> */
    public array $teams = [
        'Sales' => ['sales@company1.example', 'Quotes, demos and plans.'],
        'Support' => ['support@company1.example', 'Help with your account.'],
        'Press' => ['press@company1.example', 'Logos and interviews.'],
    ];

    public function cards(): array
    {
        return collect($this->teams)->map(fn (array $team, string $title) => [
            'title' => $title,
            'lines' => [['text' => $team[0], 'href' => 'mailto:'.$team[0]], ['text' => $team[1]]],
        ])->values()->all();
    }

    public function render()
    {
        return view('livewire.contact-grid-plain');
    }
}

{{-- resources/views/livewire/contact-grid-plain.blade.php --}}
<div>
    <x-oc::block.contact-grid plain :eyebrow="false" title="Reach the right team" :lead="false" title-id="oc-contact-plain-title" :cards="$this->cards()" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-contact oc-block-contact--plain" aria-labelledby="oc-contact-plain-title">
      <div class="oc-block-contact-head">
        <h2 class="oc-block-contact-heading" id="oc-contact-plain-title">Reach the right team</h2>
      </div>
      <div class="oc-block-contact-grid">
        <article class="oc-block-contact-card">
          <h3 class="oc-block-contact-title">Sales</h3>
          <a class="oc-block-contact-line" href="mailto:sales@company1.example">sales@company1.example</a>
          <p class="oc-block-contact-line">Quotes, demos and plans.</p>
        </article>
        <article class="oc-block-contact-card">
          <h3 class="oc-block-contact-title">Support</h3>
          <a class="oc-block-contact-line" href="mailto:support@company1.example">support@company1.example</a>
          <p class="oc-block-contact-line">Help with your account.</p>
        </article>
        <article class="oc-block-contact-card">
          <h3 class="oc-block-contact-title">Press</h3>
          <a class="oc-block-contact-line" href="mailto:press@company1.example">press@company1.example</a>
          <p class="oc-block-contact-line">Logos and interviews.</p>
        </article>
      </div>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add contact-grid
# React, Vue and Blade
npx omniaui add contact-grid -f react
npx omniaui add contact-grid -f vue
npx omniaui add contact-grid -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/site-contact-grid.css`.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-contact` | Section. Modifier `--plain`: no frames, a line on top |
| `.oc-block-contact-head / -heading / -lead` | Intro: eyebrow, title, text |
| `.oc-block-contact-grid` | Auto-fill grid (cards from 15rem) |
| `.oc-block-contact-card` | One card (`article` or `address`) |
| `.oc-block-contact-title` | Card heading |
| `.oc-block-contact-line` | Info line (`p`, `span` or a link) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockContactGrid } from "@birdycom/omniaui-react";
<BlockContactGrid />
<!-- Vue -->
import { OcBlockContactGrid } from "@birdycom/omniaui-vue";
<OcBlockContactGrid />
<!-- Laravel Blade -->
<x-oc::block.contact-grid />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |

Notes:

- display: grid, Samsung Internet: Samsung Browser added this earlier than the corresponding Chrome version would indicate.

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
| `packages/blocks/src/parts/site-contact-grid.css` | Styles |
| `packages/blocks/blocks/contact-grid.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockContactGrid.tsx` / `packages/vue/src/blocks/OcBlockContactGrid.vue` | Wrappers |
| `resources/views/components/block/contact-grid.blade.php` | Laravel: `<x-oc::block.contact-grid>` |
