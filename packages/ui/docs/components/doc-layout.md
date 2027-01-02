# Document layout

Source: https://omniaui.eu/ui/components/doc-layout (version 0.19.10)

For a privacy policy, terms of use or a manual: a [table of contents](./toc.md) in a side column next to the text. From 64rem the column is sticky and stops under the sticky site header; on a phone it stacks above the text and scrolls away with it. A link in the table of contents jumps to its heading without hiding it under the header. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/doc-layout.html`.

### Legal page with a table of contents

Group labels (`.oc-toc-group-label`) split the articles from the annexes; `.oc-prose--ruled` draws a line under every article title. Click an article in the contents: the text scrolls to it inside the example.

#### Document layout - legal page

HTML:

```html
<!-- Demo only: a framed scroll box, so the links scroll the text inside it and not the whole page; a narrower side
     column and gap than on a full page (--oc-doc-aside, --oc-doc-gap), so the text keeps a readable width in the preview -->
<div class="round-theme border border-solid border-border overflow-auto pv-1 ph-1.2 inline-size-full max-block-size-28 oc-doc-layout--aside-10 oc-doc-layout--gap-1.5-2">
<div class="oc-doc-layout inline-size-full">
  <aside class="oc-doc-layout__aside">
    <nav class="oc-toc" aria-label="On this page">
      <p class="oc-toc-group-label">Articles</p>
      <ul class="oc-toc-list">
        <li><a class="oc-toc-link" href="#doc-who" aria-current="true">1. Who we are</a></li>
        <li><a class="oc-toc-link" href="#doc-data">2. What data we keep</a></li>
        <li><a class="oc-toc-link" href="#doc-rights">3. Your rights</a></li>
      </ul>
      <p class="oc-toc-group-label">Annexes</p>
      <ul class="oc-toc-list">
        <li><a class="oc-toc-link" href="#doc-cookies">A. Cookies</a></li>
      </ul>
    </nav>
  </aside>
  <div class="oc-doc-layout__main">
    <div class="oc-prose oc-prose--legal oc-prose--ruled">
      <h2 id="doc-who">1. Who we are</h2>
      <p>Company 1 builds and maintains software for small teams. You can reach us at info@company1.example.</p>
      <h2 id="doc-data">2. What data we keep</h2>
      <p>Only what we need to deliver the service: your name, your e-mail address and the invoices of your plan.</p>
      <ul><li>Account data, as long as the account exists.</li><li>Invoices, for seven years.</li></ul>
      <h2 id="doc-rights">3. Your rights</h2>
      <p>You can ask to see, correct or delete your data at any time. We answer within 30 days.</p>
      <h2 id="doc-cookies">A. Cookies</h2>
      <p>We only use the cookies that keep you signed in and remember your language.</p>
    </div>
  </div>
</div>
</div>
```

React:

```tsx
import { DocLayout, Prose, Toc } from "@birdycom/omniaui-react";

const groups = [
  {
    label: "Articles",
    items: [
      { href: "#doc-who", label: "1. Who we are", current: true },
      { href: "#doc-data", label: "2. What data we keep" },
      { href: "#doc-rights", label: "3. Your rights" },
    ],
  },
  { label: "Annexes", items: [{ href: "#doc-cookies", label: "A. Cookies" }] },
];

export function Example() {
  return (
    <DocLayout aside={<Toc groups={groups} />}>
      <Prose as="div" className="oc-prose--legal oc-prose--ruled">
        <h2 id="doc-who">1. Who we are</h2>
        <p>Company 1 builds and maintains software for small teams. You can reach us at info@company1.example.</p>
        <h2 id="doc-data">2. What data we keep</h2>
        <p>Only what we need to deliver the service: your name, your e-mail address and the invoices of your plan.</p>
        <ul><li>Account data, as long as the account exists.</li><li>Invoices, for seven years.</li></ul>
        <h2 id="doc-rights">3. Your rights</h2>
        <p>You can ask to see, correct or delete your data at any time. We answer within 30 days.</p>
        <h2 id="doc-cookies">A. Cookies</h2>
        <p>We only use the cookies that keep you signed in and remember your language.</p>
      </Prose>
    </DocLayout>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDocLayout, OcProse, OcToc } from '@birdycom/omniaui-vue'

const groups = [
  {
    label: 'Articles',
    items: [
      { href: '#doc-who', label: '1. Who we are', current: true },
      { href: '#doc-data', label: '2. What data we keep' },
      { href: '#doc-rights', label: '3. Your rights' },
    ],
  },
  { label: 'Annexes', items: [{ href: '#doc-cookies', label: 'A. Cookies' }] },
]
</script>

<template>
  <OcDocLayout>
    <template #aside>
      <OcToc :groups="groups" />
    </template>
    <OcProse as="div" class="oc-prose--legal oc-prose--ruled">
      <h2 id="doc-who">1. Who we are</h2>
      <p>Company 1 builds and maintains software for small teams. You can reach us at info@company1.example.</p>
      <h2 id="doc-data">2. What data we keep</h2>
      <p>Only what we need to deliver the service: your name, your e-mail address and the invoices of your plan.</p>
      <ul><li>Account data, as long as the account exists.</li><li>Invoices, for seven years.</li></ul>
      <h2 id="doc-rights">3. Your rights</h2>
      <p>You can ask to see, correct or delete your data at any time. We answer within 30 days.</p>
      <h2 id="doc-cookies">A. Cookies</h2>
      <p>We only use the cookies that keep you signed in and remember your language.</p>
    </OcProse>
  </OcDocLayout>
</template>
```

Blade:

```blade
<x-oc::doc-layout>
    <x-slot:aside>
        <x-oc::toc :groups="[
            ['label' => 'Articles', 'items' => [
                ['href' => '#doc-who', 'label' => '1. Who we are', 'current' => true],
                ['href' => '#doc-data', 'label' => '2. What data we keep'],
                ['href' => '#doc-rights', 'label' => '3. Your rights'],
            ]],
            ['label' => 'Annexes', 'items' => [
                ['href' => '#doc-cookies', 'label' => 'A. Cookies'],
            ]],
        ]" />
    </x-slot:aside>
    <x-oc::prose as="div" class="oc-prose--legal oc-prose--ruled">
        <h2 id="doc-who">1. Who we are</h2>
        <p>Company 1 builds and maintains software for small teams. You can reach us at info@company1.example.</p>
        <h2 id="doc-data">2. What data we keep</h2>
        <p>Only what we need to deliver the service: your name, your e-mail address and the invoices of your plan.</p>
        <ul><li>Account data, as long as the account exists.</li><li>Invoices, for seven years.</li></ul>
        <h2 id="doc-rights">3. Your rights</h2>
        <p>You can ask to see, correct or delete your data at any time. We answer within 30 days.</p>
        <h2 id="doc-cookies">A. Cookies</h2>
        <p>We only use the cookies that keep you signed in and remember your language.</p>
    </x-oc::prose>
</x-oc::doc-layout>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PrivacyPage extends Component
{
    /** @var list<array{label: string, items: list<array{href: string, label: string}>}> */
    public array $groups = [
        ['label' => 'Articles', 'items' => [
            ['href' => '#doc-who', 'label' => '1. Who we are', 'current' => true],
            ['href' => '#doc-data', 'label' => '2. What data we keep'],
            ['href' => '#doc-rights', 'label' => '3. Your rights'],
        ]],
        ['label' => 'Annexes', 'items' => [
            ['href' => '#doc-cookies', 'label' => 'A. Cookies'],
        ]],
    ];

    public function render()
    {
        return view('livewire.privacy-page');
    }
}

{{-- resources/views/livewire/privacy-page.blade.php --}}
<div>
    <x-oc::doc-layout>
        <x-slot:aside>
            <x-oc::toc :groups="$groups" />
        </x-slot:aside>
        <x-oc::prose as="div" class="oc-prose--legal oc-prose--ruled">
            <h2 id="doc-who">1. Who we are</h2>
            <p>Company 1 builds and maintains software for small teams. You can reach us at info@company1.example.</p>
            <h2 id="doc-data">2. What data we keep</h2>
            <p>Only what we need to deliver the service: your name, your e-mail address and the invoices of your plan.</p>
            <ul><li>Account data, as long as the account exists.</li><li>Invoices, for seven years.</li></ul>
            <h2 id="doc-rights">3. Your rights</h2>
            <p>You can ask to see, correct or delete your data at any time. We answer within 30 days.</p>
            <h2 id="doc-cookies">A. Cookies</h2>
            <p>We only use the cookies that keep you signed in and remember your language.</p>
        </x-oc::prose>
    </x-oc::doc-layout>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Demo only: a framed scroll box, so the links scroll the text inside it and not the whole page; a narrower side
         column and gap than on a full page (--oc-doc-aside, --oc-doc-gap), so the text keeps a readable width in the preview -->
    <div class="round-theme border border-solid border-border overflow-auto pv-1 ph-1.2 inline-size-full max-block-size-28 oc-doc-layout--aside-10 oc-doc-layout--gap-1.5-2">
    <div class="oc-doc-layout inline-size-full">
      <aside class="oc-doc-layout__aside">
        <nav class="oc-toc" aria-label="On this page">
          <p class="oc-toc-group-label">Articles</p>
          <ul class="oc-toc-list">
            <li><a class="oc-toc-link" href="#doc-who" aria-current="true">1. Who we are</a></li>
            <li><a class="oc-toc-link" href="#doc-data">2. What data we keep</a></li>
            <li><a class="oc-toc-link" href="#doc-rights">3. Your rights</a></li>
          </ul>
          <p class="oc-toc-group-label">Annexes</p>
          <ul class="oc-toc-list">
            <li><a class="oc-toc-link" href="#doc-cookies">A. Cookies</a></li>
          </ul>
        </nav>
      </aside>
      <div class="oc-doc-layout__main">
        <div class="oc-prose oc-prose--legal oc-prose--ruled">
          <h2 id="doc-who">1. Who we are</h2>
          <p>Company 1 builds and maintains software for small teams. You can reach us at info@company1.example.</p>
          <h2 id="doc-data">2. What data we keep</h2>
          <p>Only what we need to deliver the service: your name, your e-mail address and the invoices of your plan.</p>
          <ul><li>Account data, as long as the account exists.</li><li>Invoices, for seven years.</li></ul>
          <h2 id="doc-rights">3. Your rights</h2>
          <p>You can ask to see, correct or delete your data at any time. We answer within 30 days.</p>
          <h2 id="doc-cookies">A. Cookies</h2>
          <p>We only use the cookies that keep you signed in and remember your language.</p>
        </div>
      </div>
    </div>
    </div>
    """
}
```

## Sticky offset

`--oc-sticky-offset` is where sticky parts stop: `.oc-doc-layout__aside`, `.oc-toc` and `.oc-page-header--sticky`. It is also the scroll padding of the page, so a heading you jump to stays clear of the header. With an `.oc-site-header` outside `<main>` it follows the header on its own: `--oc-site-header-height` (4.5rem) plus 1rem. Another header: set it yourself.

```
:root { --oc-sticky-offset: 5rem; }  /* your own header of 4rem + 1rem air */
.oc-site-header { --oc-site-header-height: 5rem; }  /* only when your .oc-site-header is taller */
```

## Current heading in every browser

The table of contents highlights the heading you are reading with `:target-current`, without a script. Browsers that do not have it yet get the same highlight from `toc.js`: it does nothing where `:target-current` works, and elsewhere puts `aria-current="true"` on the link of the last heading above 35% of the window (`data-oc-toc-line="0.25"` on the `.oc-toc` moves that line). In every browser it also scrolls a table of contents that is taller than its column, so the current link stays in view.

```
npx omniaui copy-js toc
<script type="module" src="/js/oc-toc.js"></script>

// or in a bundle
import { initToc } from "@birdycom/omniaui/toc.js";
initToc(document);
```

## Reference

Styles live in `packages/ui/src/parts/site-doc-layout.css`, `docs-ui.css` (table of contents) and `parts/site-prose.css`.

| Class / attribute | Description |
| --- | --- |
| `.oc-doc-layout` | Grid of the side column (`--oc-doc-aside`, 17rem) and the text; stacked below 64rem with the side column first. Gap `--oc-doc-gap` (2rem 4rem). |
| `.oc-doc-layout--end` | Side column on the right on a wide screen (still first on a phone). |
| `.oc-doc-layout__aside` | Side column: from 64rem sticky at `--oc-sticky-offset`, at most the window height minus the offset, scrolls itself. A `.oc-toc` inside it is not sticky itself. |
| `.oc-doc-layout__main` | The text column (`min-inline-size: 0`, so wide tables and code scroll inside it). |
| `--oc-sticky-offset` | Where sticky parts stop, and the scroll padding of the page. Default 0, or the site header height + 1rem. |
| `.oc-toc-group-label` | Label above a group of links: a `<p>` between two `.oc-toc-list`s, or an `<li>` inside one list. The whole `.oc-toc` is one scroll-target group, so only one link lights up. |
| `.oc-prose--ruled` | A line under every `h2` of the prose. |
| `toc.js` (`oc-toc.js`) | `initToc(scope)`: `aria-current` on the link of the current heading where `:target-current` is missing, and the current link kept in view in a long table of contents. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { DocLayout } from "@birdycom/omniaui-react";
<DocLayout />
<!-- Vue -->
import { OcDocLayout } from "@birdycom/omniaui-vue";
<OcDocLayout />
<!-- Laravel Blade -->
<x-oc::doc-layout />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/doc-layout.json` (also in the npm package).

### React

#### `<DocLayout>`

Document page with a side column next to the text (`.oc-doc-layout`); children = the text.

| Prop | Type | Description |
| --- | --- | --- |
| `aside` | `ReactNode` | Side column: a table of contents (`<nav className="oc-toc">`). Sticky from 64rem. |
| `end` | `boolean` | Side column on the right on a wide screen. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcDocLayout>`

Document page with a side column (slot `aside`, e.g. a table of contents) next to the text (default slot).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `end` | `boolean` | — |  |

| Slot |
| --- |
| `aside` |
| `default` |

### Blade

#### `<x-oc::doc-layout>`

| Prop | Default |
| --- | --- |
| `end` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`min-inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size) | ✓ 57 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 44 | ✓ 57 | ✓ 41 | ✓ 12.2 | ✓ 7.0 | ✓ 43 |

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
| `packages/ui/src/parts/site-doc-layout.css` | Styles |
| `packages/ui/snippets/doc-layout.html` | Copy-paste markup |
| `packages/react/src/components/DocLayout.tsx` / `packages/vue/src/components/OcDocLayout.vue` | Wrappers |
| `resources/views/components/doc-layout.blade.php` | Laravel: `<x-oc::doc-layout>` |
