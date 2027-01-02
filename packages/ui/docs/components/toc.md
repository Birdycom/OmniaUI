# Table of contents

Source: https://omniaui.eu/ui/components/toc (version 0.19.10)

**"On this page"** list for long articles: links to the headings of the current page, indented for sub headings, with the heading you are reading highlighted. It is the right column of every OmniaCSS documentation page. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/toc.html`.

### Headings with sub items

#### Table of contents

HTML:

```html
<nav class="oc-toc" aria-label="On this page">
  <p class="oc-toc-title">On this page</p>
  <ul class="oc-toc-list">
    <li><a class="oc-toc-link" href="#overview">Overview</a></li>
    <li><a class="oc-toc-link" href="#install" aria-current="true">Install</a></li>
    <li class="oc-toc-item--sub"><a class="oc-toc-link" href="#npm">With npm</a></li>
    <li class="oc-toc-item--sub"><a class="oc-toc-link" href="#cdn">From a CDN</a></li>
    <li><a class="oc-toc-link" href="#usage">Usage</a></li>
  </ul>
</nav>
```

React:

```tsx
import { Toc } from "@birdycom/omniaui-react";

const items = [
  { href: "#overview", label: "Overview" },
  { href: "#install", label: "Install", current: true },
  { href: "#npm", label: "With npm", sub: true },
  { href: "#cdn", label: "From a CDN", sub: true },
  { href: "#usage", label: "Usage" },
];

export function Example() {
  // The scroll-spy (toc.js) moves aria-current to the heading you read.
  return <Toc title="On this page" items={items} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcToc } from "@birdycom/omniaui-vue";

const items = [
  { href: "#overview", label: "Overview" },
  { href: "#install", label: "Install", current: true },
  { href: "#npm", label: "With npm", sub: true },
  { href: "#cdn", label: "From a CDN", sub: true },
  { href: "#usage", label: "Usage" },
];
</script>

<template>
  <!-- The scroll-spy (toc.js) moves aria-current to the heading you read. -->
  <OcToc title="On this page" :items="items" />
</template>
```

Blade:

```blade
{{-- Load toc.js (npx omniaui copy-js toc) and aria-current follows the heading you read. --}}
<x-oc::toc title="On this page" :items="[
  ['href' => '#overview', 'label' => 'Overview'],
  ['href' => '#install', 'label' => 'Install', 'current' => true],
  ['href' => '#npm', 'label' => 'With npm', 'sub' => true],
  ['href' => '#cdn', 'label' => 'From a CDN', 'sub' => true],
  ['href' => '#usage', 'label' => 'Usage'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TocTableOfContents extends Component
{
    public string $current = '#install';

    public function items(): array
    {
        $items = [
            ['href' => '#overview', 'label' => 'Overview'],
            ['href' => '#install', 'label' => 'Install'],
            ['href' => '#npm', 'label' => 'With npm', 'sub' => true],
            ['href' => '#cdn', 'label' => 'From a CDN', 'sub' => true],
            ['href' => '#usage', 'label' => 'Usage'],
        ];

        return array_map(fn ($item) => $item + ['current' => $item['href'] === $this->current], $items);
    }

    public function render()
    {
        return view('livewire.toc-table-of-contents');
    }
}

{{-- resources/views/livewire/toc-table-of-contents.blade.php --}}
<div>
    {{-- Load toc.js (npx omniaui copy-js toc) and aria-current follows the heading you read. --}}
    <x-oc::toc title="On this page" :items="$this->items()" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-toc" aria-label="On this page">
      <p class="oc-toc-title">On this page</p>
      <ul class="oc-toc-list">
        <li><a class="oc-toc-link" href="#overview">Overview</a></li>
        <li><a class="oc-toc-link" href="#install" aria-current="true">Install</a></li>
        <li class="oc-toc-item--sub"><a class="oc-toc-link" href="#npm">With npm</a></li>
        <li class="oc-toc-item--sub"><a class="oc-toc-link" href="#cdn">From a CDN</a></li>
        <li><a class="oc-toc-link" href="#usage">Usage</a></li>
      </ul>
    </nav>
    """
}
```

## Reference

Styles live in `packages/ui/src/docs-ui.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-toc` | Root `nav`; sticky from 64rem at `--oc-sticky-offset` (under a sticky site header), scrolls when too tall |
| `.oc-toc-title` | Small heading above the list |
| `.oc-toc-list` | The `ul`; native scroll-spy (inside an `.oc-toc` the whole table of contents is one group, so several lists light up one link) |
| `.oc-toc-link` | Link to a heading. Current: `:target-current`, `aria-current` or `.is-active` |
| `.oc-toc-item--sub` | Indented item for a sub heading |
| `.oc-toc-group-label` | Label above a group of links (Articles, Annexes): a `p` between two lists or an `li` inside one |

### Anatomy

- **Root**`nav.oc-toc`: a landmark with`aria-label="On this page"`. It is`position: sticky`so it stays in view when it lives in a column next to long content, and scrolls itself when the list is taller than the column.
- **Title**`.oc-toc-title`: small uppercase label. Optional.
- **List**`ul.oc-toc-list`: one`li`per heading. Add`.oc-toc-item--sub`to the`li`of an`h3`to indent it.
- **Link**`a.oc-toc-link`: points to the heading id (`#install`). The docs build creates the ids and the list from the`h2`/`h3`elements of the page.

### Active heading (scroll-spy without JavaScript)

The list sets `scroll-target-group: auto`, so browsers that support it mark the link of the heading currently in view with `:target-current` and the component highlights it. In other browsers `toc.js` (`npx omniaui copy-js toc`) sets `aria-current` instead; without it nothing is highlighted, the links still work. A page with the table of contents next to the text: [Document layout](./doc-layout.md). If you prefer to control it yourself, set `aria-current="true"` (or `.is-active`) on the link, as the demo above does for "Install".

### Accessibility, keyboard and responsive behaviour

- It is a`nav`with its own label, so it is not confused with the main navigation.
- Tabmoves through the links andEnterjumps to the heading; the page keeps`--oc-sticky-offset`as scroll padding, so the heading is not hidden under a sticky header, and`scroll-behavior: smooth`(wrapped in`prefers-reduced-motion: no-preference`) for animation.
- Responsive: a table of contents is secondary navigation. Below 64rem it is not sticky, so stacked above the article it scrolls away with it. You can also hide it there, or place it inside a`<details>`("On this page") above the article.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Toc } from "@birdycom/omniaui-react";
<Toc />
<!-- Vue -->
import { OcToc } from "@birdycom/omniaui-vue";
<OcToc />
<!-- Laravel Blade -->
<x-oc::toc />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/toc.json` (also in the npm package).

### React

#### `<Toc>`

`nav.oc-toc`: "On this page" list of heading links, sticky in a side column from 64rem.

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `TocItem[]` | One list of links. |
| `groups` | `TocGroup[]` | Several lists, each with a label (articles, annexes …). |
| `title` | `ReactNode` | Small heading above the list (`.oc-toc-title`). |
| `label` | `string` | Accessible name of the nav (default "On this page"). |
| `spy` | `boolean` | Run the scroll-spy of toc.js (aria-current follows the heading you read). Default true. |
| `line` | `number` | Reading line for the scroll-spy, as a part of the window height (default 0.35). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcToc>`

"On this page" list of heading links (snippets/toc.html; groups as in doc-layout.html). Props: items ({ href, label, sub?, current? }[]), groups ({ label, items }[]), title, label (aria-label), spy (toc.js, default true), line. Classes: .oc-toc, .oc-toc-title, .oc-toc-group-label, ul.oc-toc-list, li.oc-toc-item--sub, a.oc-toc-link[aria-current] 0.18.1: an item without a safe href is a <span class="oc-toc-link">, never an <a> without href (as Blade).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TocItem[]` | — |  |
| `groups` | `TocGroup[]` | — |  |
| `title` | `string` | — |  |
| `label` | `string` | `'On this page'` |  |
| `spy` | `boolean` | `true` |  |
| `line` | `number` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::toc>`

| Prop | Default |
| --- | --- |
| `items` | `null` |
| `groups` | `[]` |
| `title` | `null` |
| `label` | `'On this page'` |
| `line` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/toc.html` | Copy-paste markup |
| `packages/react/src/components/Toc.tsx` / `packages/vue/src/components/OcToc.vue` | Wrappers |
| `resources/views/components/toc.blade.php` | Laravel: `<x-oc::toc>` |
