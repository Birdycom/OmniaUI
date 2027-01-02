# Pagination

Source: https://omniaui.eu/ui/components/pagination (version 0.19.11)

Page numbers for a long list or table. Plain links (`?page=2`), so every page has its own URL and works without JavaScript; the current page is marked with `aria-current="page"`. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/pagination.html`.

Three pages; 2 is the current one. Hover a number, or Tab to it to see the focus ring.

#### Pagination

HTML:

```html
<nav class="oc-pagination" aria-label="Pagination">
  <a class="oc-pagination-item" href="#page-1">1</a>
  <a class="oc-pagination-item" href="#page-2" aria-current="page">2</a>
  <a class="oc-pagination-item" href="#page-3">3</a>
</nav>
```

React:

```tsx
import { Pagination } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [page, setPage] = useState(2);

  return (
    <Pagination page={page} pageCount={3} onPageChange={setPage} hrefFor={(n) => `#page-${n}`} />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPagination } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const page = ref(2);
</script>

<template>
  <OcPagination v-model="page" :pages="3" :href-for="(n) => `#page-${n}`" />
</template>
```

Blade:

```blade
<x-oc::pagination :current="2" :total="3" url="#page-%d" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Url;
use Livewire\Component;

class Pagination extends Component
{
    #[Url]
    public int $page = 2;

    public function render()
    {
        return view('livewire.pagination');
    }
}

{{-- resources/views/livewire/pagination.blade.php --}}
<div>
    <x-oc::pagination :current="$page" :total="3" url="?page=%d" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-pagination" aria-label="Pagination">
      <a class="oc-pagination-item" href="#page-1">1</a>
      <a class="oc-pagination-item" href="#page-2" aria-current="page">2</a>
      <a class="oc-pagination-item" href="#page-3">3</a>
    </nav>
    """
}
```

### Many pages, previous and next

With many pages, show the first, the last and a window around the current page; a `<span class="oc-pagination-item">` with "…" marks the gap (the Laravel component does this for you). Previous and next are ordinary items with an `aria-label`.

#### Pagination - many pages

HTML:

```html
<nav class="oc-pagination" aria-label="Pagination">
  <a class="oc-pagination-item" href="#page-6" aria-label="Previous page">‹</a>
  <a class="oc-pagination-item" href="#page-1">1</a>
  <span class="oc-pagination-item" aria-hidden="true">…</span>
  <a class="oc-pagination-item" href="#page-5">5</a>
  <a class="oc-pagination-item" href="#page-6">6</a>
  <a class="oc-pagination-item" href="#page-7" aria-current="page">7</a>
  <a class="oc-pagination-item" href="#page-8">8</a>
  <a class="oc-pagination-item" href="#page-9">9</a>
  <span class="oc-pagination-item" aria-hidden="true">…</span>
  <a class="oc-pagination-item" href="#page-24">24</a>
  <a class="oc-pagination-item" href="#page-8" aria-label="Next page">›</a>
</nav>
```

React:

```tsx
import { Pagination } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [page, setPage] = useState(7);

  return (
    <Pagination page={page} pageCount={24} onPageChange={setPage} hrefFor={(n) => `#page-${n}`} />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPagination } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const page = ref(7);
</script>

<template>
  <OcPagination v-model="page" :pages="24" :href-for="(n) => `#page-${n}`" />
</template>
```

Blade:

```blade
<x-oc::pagination :current="7" :total="24" url="#page-%d" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Url;
use Livewire\Component;

class PaginationManyPages extends Component
{
    #[Url]
    public int $page = 7;

    public function render()
    {
        return view('livewire.pagination-many-pages');
    }
}

{{-- resources/views/livewire/pagination-many-pages.blade.php --}}
<div>
    {{-- With a Laravel paginator: <x-oc::pagination :paginator="$invoices" /> --}}
    <x-oc::pagination :current="$page" :total="24" url="?page=%d" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-pagination" aria-label="Pagination">
      <a class="oc-pagination-item" href="#page-6" aria-label="Previous page">‹</a>
      <a class="oc-pagination-item" href="#page-1">1</a>
      <span class="oc-pagination-item" aria-hidden="true">…</span>
      <a class="oc-pagination-item" href="#page-5">5</a>
      <a class="oc-pagination-item" href="#page-6">6</a>
      <a class="oc-pagination-item" href="#page-7" aria-current="page">7</a>
      <a class="oc-pagination-item" href="#page-8">8</a>
      <a class="oc-pagination-item" href="#page-9">9</a>
      <span class="oc-pagination-item" aria-hidden="true">…</span>
      <a class="oc-pagination-item" href="#page-24">24</a>
      <a class="oc-pagination-item" href="#page-8" aria-label="Next page">›</a>
    </nav>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so the numbers follow light and dark mode. In a real app the links point to `?page=2`.

| Class / attribute | Description |
| --- | --- |
| `nav.oc-pagination` | The row of pages. Give it `aria-label="Pagination"`. |
| `a.oc-pagination-item` | One page (a square box with a border; accent background on hover, focus ring on keyboard focus). A `<button>` works too when the page changes without navigation. |
| `[aria-current="page"]` | The current page: primary background. |
| `span.oc-pagination-item` | The "…" gap for skipped pages: no border, muted. Add `aria-hidden="true"`. |
| `li.oc-pagination-item.is-active > a` | Older list markup (`<ul class="oc-pagination">` with buttons or links) keeps working. |

## Framework wrappers

React and Vue render every page; with a click handler (or without `hrefFor` in Vue) they change the page without navigating. The Blade component takes a Laravel paginator and adds the "…" gaps.

```html
<!-- React -->
<Pagination page={page} pageCount={12} onPageChange={setPage} />
<!-- Vue -->
<OcPagination v-model="page" :pages="12" />
<!-- Laravel Blade (a paginator, or current + total + url) -->
<x-oc::pagination :paginator="$invoices" />
<x-oc::pagination :current="7" :total="24" url="/invoices?page=%d" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/pagination.json` (also in the npm package).

### React

#### `<Pagination>`

`<nav class="oc-pagination">` with numbered links and `aria-current="page"`.

| Prop | Type | Description |
| --- | --- | --- |
| `page` _required_ | `number` | Current page (1-based). |
| `pageCount` _required_ | `number` |  |
| `onPageChange` | `(page: number) => void` | Called with the new page; when set, link navigation is prevented. |
| `hrefFor` | `(page: number) => string` | Builds the href of a page (default `?page=n`). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "onChange">`.

### Vue

#### `<OcPagination>`

Pagination. v-model = current page (1-based), `pages` = page count. Links point to `hrefFor(page)` (default ?page=n); without a custom hrefFor, clicks update the model instead of navigating.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pages` _required_ | `number` | — |  |
| `hrefFor` | `(page: number) => string` | — |  |
| `label` | `string` | `'Pagination'` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `number` | `1` |

### Blade

#### `<x-oc::pagination>`

| Prop | Default |
| --- | --- |
| `paginator` | `null` |
| `current` | `1` |
| `total` | `1` |
| `url` | `'?page=%d'` |
| `label` | `'Pagination'` |
| `window` | `2` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`nav`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/nav) | ✓ 5 | ✓ 12 | ✓ 4 | ✓ 5 | ✓ 11.1 | ✓ 18 | ✓ 4 | ✓ 4.2 | ✓ 1.0 | ✓ 11.1 |
| [`::attribute`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| `gap: flex-context` | ✓ 84 | ✓ 84 | ✓ 63 | ✓ 14.1 | ✓ 70 | ✓ 84 | ✓ 63 | ✓ 14.5 | ✓ 14.0 | ✓ 60 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current) and [MDN: nav](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/pagination.html` | Copy-paste markup |
| `packages/react/src/components/Pagination.tsx` / `packages/vue/src/components/OcPagination.vue` | Wrappers |
| `resources/views/components/pagination.blade.php` | Laravel: `<x-oc::pagination>` |

### Related pages

[Breadcrumb](./breadcrumb.md) · [Table](./table.md) · [Data table](./data-table.md)
