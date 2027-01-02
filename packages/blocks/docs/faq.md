# FAQ

Source: https://omniaui.eu/ui/blocks/faq (version 0.19.10)

A questions section: eyebrow, title, lead and the accordion component on native `<details name="…">`. Items with the same name open one at a time, without JavaScript. Install with `npx omniaui add faq`. [All blocks](./blocks.md).

## Examples

Questions as an accordion on native `<details>`: click a question to open it; the one that was open closes.

#### FAQ (centered)

HTML:

```html
<section class="oc-block-faq" aria-labelledby="oc-faq-title">
  <div class="oc-block-faq-inner">
    <div class="oc-block-faq-head">
      <p class="oc-eyebrow">FAQ</p>
      <h2 class="oc-block-faq-title" id="oc-faq-title">Frequently asked questions</h2>
      <p class="oc-block-faq-lead">The questions we get most before a project starts.</p>
    </div>
    <div class="oc-accordion oc-block-faq-list">
      <details class="oc-accordion-item" name="oc-faq" open>
        <summary class="oc-accordion-trigger">How long does a project take?</summary>
        <div class="oc-accordion-content">A website takes four to six weeks, a business app three to six months. You get a planning with dates before we start.</div>
      </details>
      <details class="oc-accordion-item" name="oc-faq">
        <summary class="oc-accordion-trigger">Can I switch plans later?</summary>
        <div class="oc-accordion-content">Any time. Upgrades apply at once; downgrades start at the next billing period.</div>
      </details>
      <details class="oc-accordion-item" name="oc-faq">
        <summary class="oc-accordion-trigger">Where is my data stored?</summary>
        <div class="oc-accordion-content">In data centers inside the European Union, with daily encrypted backups.</div>
      </details>
      <details class="oc-accordion-item" name="oc-faq">
        <summary class="oc-accordion-trigger">Do you offer support?</summary>
        <div class="oc-accordion-content">E-mail support is included in every plan. Pro plans also get phone support.</div>
      </details>
    </div>
    <p class="oc-block-faq-more">Still have questions? <a class="oc-link-arrow" href="#contact">Contact us</a></p>
  </div>
</section>
```

React:

```tsx
import { BlockFaq, LinkArrow } from "@birdycom/omniaui-react";

const items = [
  {
    question: "How long does a project take?",
    answer: "A website takes four to six weeks, a business app three to six months. You get a planning with dates before we start.",
  },
  {
    question: "Can I switch plans later?",
    answer: "Any time. Upgrades apply at once; downgrades start at the next billing period.",
  },
  {
    question: "Where is my data stored?",
    answer: "In data centers inside the European Union, with daily encrypted backups.",
  },
  {
    question: "Do you offer support?",
    answer: "E-mail support is included in every plan. Pro plans also get phone support.",
  },
];

export function Example() {
  return (
    <BlockFaq
      eyebrow="FAQ"
      title="Frequently asked questions"
      lead="The questions we get most before a project starts."
      items={items}
      name="oc-faq"
      more={<>Still have questions? <LinkArrow href="#contact">Contact us</LinkArrow></>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockFaq, OcLinkArrow } from '@birdycom/omniaui-vue'

const items = [
  {
    question: 'How long does a project take?',
    answer: 'A website takes four to six weeks, a business app three to six months. You get a planning with dates before we start.',
  },
  {
    question: 'Can I switch plans later?',
    answer: 'Any time. Upgrades apply at once; downgrades start at the next billing period.',
  },
  {
    question: 'Where is my data stored?',
    answer: 'In data centers inside the European Union, with daily encrypted backups.',
  },
  {
    question: 'Do you offer support?',
    answer: 'E-mail support is included in every plan. Pro plans also get phone support.',
  },
]
</script>

<template>
  <OcBlockFaq eyebrow="FAQ" title="Frequently asked questions" lead="The questions we get most before a project starts." :items="items" name="oc-faq">
    <template #more>Still have questions? <OcLinkArrow href="#contact">Contact us</OcLinkArrow></template>
  </OcBlockFaq>
</template>
```

Blade:

```blade
<x-oc::block.faq eyebrow="FAQ" title="Frequently asked questions" lead="The questions we get most before a project starts.">
    <x-oc::accordion.item name="oc-faq" title="How long does a project take?" open>
        A website takes four to six weeks, a business app three to six months. You get a planning with dates before we start.
    </x-oc::accordion.item>
    <x-oc::accordion.item name="oc-faq" title="Can I switch plans later?">
        Any time. Upgrades apply at once; downgrades start at the next billing period.
    </x-oc::accordion.item>
    <x-oc::accordion.item name="oc-faq" title="Where is my data stored?">
        In data centers inside the European Union, with daily encrypted backups.
    </x-oc::accordion.item>
    <x-oc::accordion.item name="oc-faq" title="Do you offer support?">
        E-mail support is included in every plan. Pro plans also get phone support.
    </x-oc::accordion.item>
    <x-slot:more>Still have questions? <x-oc::link-arrow href="#contact">Contact us</x-oc::link-arrow></x-slot:more>
</x-oc::block.faq>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FaqCentered extends Component
{
    public function render()
    {
        return view('livewire.faq-centered');
    }
}

{{-- resources/views/livewire/faq-centered.blade.php --}}
<div>
    <x-oc::block.faq eyebrow="FAQ" title="Frequently asked questions" lead="The questions we get most before a project starts.">
        <x-oc::accordion.item name="oc-faq" title="How long does a project take?" open>
            A website takes four to six weeks, a business app three to six months. You get a planning with dates before we start.
        </x-oc::accordion.item>
        <x-oc::accordion.item name="oc-faq" title="Can I switch plans later?">
            Any time. Upgrades apply at once; downgrades start at the next billing period.
        </x-oc::accordion.item>
        <x-oc::accordion.item name="oc-faq" title="Where is my data stored?">
            In data centers inside the European Union, with daily encrypted backups.
        </x-oc::accordion.item>
        <x-oc::accordion.item name="oc-faq" title="Do you offer support?">
            E-mail support is included in every plan. Pro plans also get phone support.
        </x-oc::accordion.item>
        <x-slot:more>Still have questions? <x-oc::link-arrow href="#contact">Contact us</x-oc::link-arrow></x-slot:more>
    </x-oc::block.faq>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-faq" aria-labelledby="oc-faq-title">
      <div class="oc-block-faq-inner">
        <div class="oc-block-faq-head">
          <p class="oc-eyebrow">FAQ</p>
          <h2 class="oc-block-faq-title" id="oc-faq-title">Frequently asked questions</h2>
          <p class="oc-block-faq-lead">The questions we get most before a project starts.</p>
        </div>
        <div class="oc-accordion oc-block-faq-list">
          <details class="oc-accordion-item" name="oc-faq" open>
            <summary class="oc-accordion-trigger">How long does a project take?</summary>
            <div class="oc-accordion-content">A website takes four to six weeks, a business app three to six months. You get a planning with dates before we start.</div>
          </details>
          <details class="oc-accordion-item" name="oc-faq">
            <summary class="oc-accordion-trigger">Can I switch plans later?</summary>
            <div class="oc-accordion-content">Any time. Upgrades apply at once; downgrades start at the next billing period.</div>
          </details>
          <details class="oc-accordion-item" name="oc-faq">
            <summary class="oc-accordion-trigger">Where is my data stored?</summary>
            <div class="oc-accordion-content">In data centers inside the European Union, with daily encrypted backups.</div>
          </details>
          <details class="oc-accordion-item" name="oc-faq">
            <summary class="oc-accordion-trigger">Do you offer support?</summary>
            <div class="oc-accordion-content">E-mail support is included in every plan. Pro plans also get phone support.</div>
          </details>
        </div>
        <p class="oc-block-faq-more">Still have questions? <a class="oc-link-arrow" href="#contact">Contact us</a></p>
      </div>
    </section>
    """
}
```

`--split`: the title on the left, the questions on the right; below a 44rem wide container they stack.

#### FAQ split (head left, questions right)

HTML:

```html
<section class="oc-block-faq oc-block-faq--split" aria-labelledby="oc-faq-split-title">
  <div class="oc-block-faq-inner">
    <div class="oc-block-faq-head">
      <p class="oc-eyebrow">Support</p>
      <h2 class="oc-block-faq-title" id="oc-faq-split-title">Questions about billing</h2>
      <p class="oc-block-faq-lead">Short answers to what customers ask most.</p>
    </div>
    <div class="oc-accordion oc-block-faq-list">
      <details class="oc-accordion-item" name="oc-faq-billing" open>
        <summary class="oc-accordion-trigger">Which payment methods do you accept?</summary>
        <div class="oc-accordion-content">Credit card, bank transfer and direct debit.</div>
      </details>
      <details class="oc-accordion-item" name="oc-faq-billing">
        <summary class="oc-accordion-trigger">Do I get an invoice?</summary>
        <div class="oc-accordion-content">Yes, every payment comes with a PDF invoice in your account.</div>
      </details>
      <details class="oc-accordion-item" name="oc-faq-billing">
        <summary class="oc-accordion-trigger">Can I cancel any time?</summary>
        <div class="oc-accordion-content">Yes. Your plan stays active until the end of the paid period.</div>
      </details>
    </div>
    <p class="oc-block-faq-more"><a class="oc-link-arrow" href="#billing">Billing help center</a></p>
  </div>
</section>
```

React:

```tsx
import { BlockFaq, LinkArrow } from "@birdycom/omniaui-react";

const items = [
  {
    question: "Which payment methods do you accept?",
    answer: "Credit card, bank transfer and direct debit.",
  },
  {
    question: "Do I get an invoice?",
    answer: "Yes, every payment comes with a PDF invoice in your account.",
  },
  {
    question: "Can I cancel any time?",
    answer: "Yes. Your plan stays active until the end of the paid period.",
  },
];

export function Example() {
  return (
    <BlockFaq
      eyebrow="Support"
      title="Questions about billing"
      lead="Short answers to what customers ask most."
      items={items}
      name="oc-faq-billing"
      split
      more={<><LinkArrow href="#billing">Billing help center</LinkArrow></>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockFaq, OcLinkArrow } from '@birdycom/omniaui-vue'

const items = [
  {
    question: 'Which payment methods do you accept?',
    answer: 'Credit card, bank transfer and direct debit.',
  },
  {
    question: 'Do I get an invoice?',
    answer: 'Yes, every payment comes with a PDF invoice in your account.',
  },
  {
    question: 'Can I cancel any time?',
    answer: 'Yes. Your plan stays active until the end of the paid period.',
  },
]
</script>

<template>
  <OcBlockFaq eyebrow="Support" title="Questions about billing" lead="Short answers to what customers ask most." :items="items" name="oc-faq-billing" split>
    <template #more><OcLinkArrow href="#billing">Billing help center</OcLinkArrow></template>
  </OcBlockFaq>
</template>
```

Blade:

```blade
<x-oc::block.faq class="oc-block-faq--split" eyebrow="Support" title="Questions about billing" lead="Short answers to what customers ask most.">
    <x-oc::accordion.item name="oc-faq-billing" title="Which payment methods do you accept?" open>
        Credit card, bank transfer and direct debit.
    </x-oc::accordion.item>
    <x-oc::accordion.item name="oc-faq-billing" title="Do I get an invoice?">
        Yes, every payment comes with a PDF invoice in your account.
    </x-oc::accordion.item>
    <x-oc::accordion.item name="oc-faq-billing" title="Can I cancel any time?">
        Yes. Your plan stays active until the end of the paid period.
    </x-oc::accordion.item>
    <x-slot:more><x-oc::link-arrow href="#billing">Billing help center</x-oc::link-arrow></x-slot:more>
</x-oc::block.faq>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FaqSplit extends Component
{
    public function render()
    {
        return view('livewire.faq-split');
    }
}

{{-- resources/views/livewire/faq-split.blade.php --}}
<div>
    <x-oc::block.faq class="oc-block-faq--split" eyebrow="Support" title="Questions about billing" lead="Short answers to what customers ask most.">
        <x-oc::accordion.item name="oc-faq-billing" title="Which payment methods do you accept?" open>
            Credit card, bank transfer and direct debit.
        </x-oc::accordion.item>
        <x-oc::accordion.item name="oc-faq-billing" title="Do I get an invoice?">
            Yes, every payment comes with a PDF invoice in your account.
        </x-oc::accordion.item>
        <x-oc::accordion.item name="oc-faq-billing" title="Can I cancel any time?">
            Yes. Your plan stays active until the end of the paid period.
        </x-oc::accordion.item>
        <x-slot:more><x-oc::link-arrow href="#billing">Billing help center</x-oc::link-arrow></x-slot:more>
    </x-oc::block.faq>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-faq oc-block-faq--split" aria-labelledby="oc-faq-split-title">
      <div class="oc-block-faq-inner">
        <div class="oc-block-faq-head">
          <p class="oc-eyebrow">Support</p>
          <h2 class="oc-block-faq-title" id="oc-faq-split-title">Questions about billing</h2>
          <p class="oc-block-faq-lead">Short answers to what customers ask most.</p>
        </div>
        <div class="oc-accordion oc-block-faq-list">
          <details class="oc-accordion-item" name="oc-faq-billing" open>
            <summary class="oc-accordion-trigger">Which payment methods do you accept?</summary>
            <div class="oc-accordion-content">Credit card, bank transfer and direct debit.</div>
          </details>
          <details class="oc-accordion-item" name="oc-faq-billing">
            <summary class="oc-accordion-trigger">Do I get an invoice?</summary>
            <div class="oc-accordion-content">Yes, every payment comes with a PDF invoice in your account.</div>
          </details>
          <details class="oc-accordion-item" name="oc-faq-billing">
            <summary class="oc-accordion-trigger">Can I cancel any time?</summary>
            <div class="oc-accordion-content">Yes. Your plan stays active until the end of the paid period.</div>
          </details>
        </div>
        <p class="oc-block-faq-more"><a class="oc-link-arrow" href="#billing">Billing help center</a></p>
      </div>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add faq
# React, Vue and Blade
npx omniaui add faq -f react
npx omniaui add faq -f vue
npx omniaui add faq -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/site-faq.css`. Use one `name` per FAQ list on the page.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-faq` | Section. Modifier `--split`: head left, questions right (container from 44rem) |
| `.oc-block-faq-inner / -head` | Column wrapper / eyebrow, title and lead |
| `.oc-block-faq-title / -lead` | Heading and intro text |
| `.oc-block-faq-list` | On the `.oc-accordion`: full width |
| `details.oc-accordion-item[name]` | One question; the same name keeps one open |
| `.oc-block-faq-more` | Closing line with a link |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockFaq } from "@birdycom/omniaui-react";
<BlockFaq />
<!-- Vue -->
import { OcBlockFaq } from "@birdycom/omniaui-vue";
<OcBlockFaq />
<!-- Laravel Blade -->
<x-oc::block.faq />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `details name` | ✓ 120 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 106 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 25.0 | ✓ 80 |
| [`::details-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::details-content) | ✓ 131 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 116 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 29.0 | ✓ 87 |
| [`interpolate-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size) | ✓ 129 | ✓ 129 | ✕ | ✕ | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- ::details-content, Safari: Does not support chaining pseudo-elements after ::details-content. See bug 283446.
- ::details-content, Safari iOS: Does not support chaining pseudo-elements after ::details-content. See bug 283446.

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
| `packages/blocks/src/parts/site-faq.css` | Styles |
| `packages/blocks/blocks/faq.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockFaq.tsx` / `packages/vue/src/blocks/OcBlockFaq.vue` | Wrappers |
| `resources/views/components/block/faq.blade.php` | Laravel: `<x-oc::block.faq>` |
