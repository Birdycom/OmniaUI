# Search field

Source: https://omniaui.eu/ui/components/search (version 0.19.10)

**Search field**: an icon, a native `input type="search"` and an optional keyboard hint, in one bordered box that gets the focus ring as a whole. Pair it with the [Command](./command.md) palette for results. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/search.html`.

### As a React, Vue and Blade component

#### Search field

HTML:

```html
<label class="oc-search">
  <svg data-icon="mdi:magnify" class="oc-search-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5l-1.5 1.5l-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16A6.5 6.5 0 0 1 3 9.5A6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14S14 12 14 9.5S12 5 9.5 5" /></svg>
  <input class="oc-search-input" type="search" name="q" placeholder="Search the docs" aria-label="Search the docs">
  <kbd class="oc-search-hint">/</kbd>
</label>
```

React:

```tsx
import { Search } from "@birdycom/omniaui-react";

export function Example() {
  // the placeholder is also the aria-label; the "/" hint hides while the field has focus
  return <Search name="q" placeholder="Search the docs" hint="/" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcSearch } from "@birdycom/omniaui-vue";

const q = ref("");
</script>

<template>
  <!-- the placeholder is also the aria-label; the "/" hint hides while the field has focus -->
  <OcSearch v-model="q" name="q" placeholder="Search the docs" hint="/" />
</template>
```

Blade:

```blade
{{-- the placeholder is also the aria-label; the "/" hint hides while the field has focus --}}
<form method="get" action="/search">
    <x-oc::search name="q" :value="request('q')" placeholder="Search the docs" hint="/" />
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Url;
use Livewire\Component;

class SearchField extends Component
{
    #[Url]
    public string $q = '';

    public function render()
    {
        // $results = Page::search($this->q)->take(10)->get();
        return view('livewire.search-field');
    }
}

{{-- resources/views/livewire/search-field.blade.php --}}
{{-- attributes such as wire:model go to the input --}}
<div>
    <x-oc::search placeholder="Search the docs" hint="/" wire:model.live.debounce.300ms="q" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <label class="oc-search">
      <svg data-icon="mdi:magnify" class="oc-search-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5l-1.5 1.5l-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16A6.5 6.5 0 0 1 3 9.5A6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14S14 12 14 9.5S12 5 9.5 5" /></svg>
      <input class="oc-search-input" type="search" name="q" placeholder="Search the docs" aria-label="Search the docs">
      <kbd class="oc-search-hint">/</kbd>
    </label>
    """
}
```

## Reference

Styles live in `packages/ui/src/docs-ui.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-search` | Wrapper `label` (border, focus ring) |
| `.oc-search-icon` | Magnifier icon |
| `.oc-search-input` | Native search input without its own border |
| `.oc-search-hint` | Shortcut hint, hidden on focus |

### Anatomy

- **Wrapper**`label.oc-search`: a label, so clicking the icon focuses the input. It draws the border;`:focus-within`turns it into the focus ring.
- **Icon**`.oc-search-icon`: decorative SVG (`aria-hidden`). The components draw the built-in webicon`mdi:magnify`(Webicon / OcWebicon /`<x-oc::webicon>`), no extra setup.
- **Input**`.oc-search-input`: a native`type="search"`, so you get the clear button,Escto clear and the right mobile keyboard for free.
- **Hint**`.oc-search-hint`: optional`kbd`with the shortcut; it hides while the field has focus.

### Behaviour and keyboard

- Wrap it in a`<form role="search" action="/search">`soEntersubmits without JavaScript.
- The input always needs an accessible name:`aria-label`or a visible label text.
- Width:`100%`up to`20rem`; override with`max-inline-size`. In a flex toolbar it shrinks (`min-inline-size: 0`on the input).
- A live-filter list without JavaScript is not possible in CSS; use the[Command](./command.md)component or filter on the server.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Search } from "@birdycom/omniaui-react";
<Search />
<!-- Vue -->
import { OcSearch } from "@birdycom/omniaui-vue";
<OcSearch />
<!-- Laravel Blade -->
<x-oc::search />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/search.json` (also in the npm package).

### React

#### `<Search>`

Search field (`label.oc-search` > icon + `input.oc-search-input[type=search]` + optional hint).

| Prop | Type | Description |
| --- | --- | --- |
| `hint` | `ReactNode` | Key hint on the right (`.oc-search-hint`, e.g. "/"); hidden while the field has focus. |
| `labelClassName` | `string` | Class of the label wrapper (`className` goes to the input). |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type">`.

### Vue

#### `<OcSearch>`

Search field (same markup as packages/ui/snippets/search.html). v-model: the query. `hint` = key hint on the right ("/"), hidden while focused. `placeholder` is also the aria-label. class / style stay on the label, other attributes (name, id, listeners) go to the input. Classes: .oc-search, -icon, -input, -hint

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | — |  |
| `hint` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | — |

### Blade

#### `<x-oc::search>`

| Prop | Default |
| --- | --- |
| `placeholder` | `null` |
| `hint` | `null` |
| `name` | `'q'` |
| `value` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- display: flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.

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
| `packages/ui/snippets/search.html` | Copy-paste markup |
| `packages/react/src/components/Search.tsx` / `packages/vue/src/components/OcSearch.vue` | Wrappers |
| `resources/views/components/search.blade.php` | Laravel: `<x-oc::search>` |
