# Alpha tabs

Source: https://omniaui.eu/ui/components/alpha-tabs (version 0.19.10)

An "All + A to Z" letter bar to filter a long list, such as a dictionary or contacts. Each letter is a link (`?letter=B`) or a button. On small screens the bar scrolls sideways with scroll snapping. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Letter bar

The current letter has `aria-current="true"`. Letters without entries get `aria-disabled="true"` (and no `href`). Snippet: `packages/ui/snippets/alpha-tabs.html`. In your app every letter is a link such as `?letter=b`; in this preview they go nowhere. The row scrolls sideways when it does not fit: scroll it to reach Z, or hover and Tab through the letters.

#### Alpha tabs

HTML:

```html
<nav class="oc-alpha-tabs" aria-label="Filter by letter">
  <a class="oc-alpha-tabs-item oc-alpha-tabs-item--all" href="?letter=all">All</a>
  <a class="oc-alpha-tabs-item" href="?letter=a">A</a>
  <a class="oc-alpha-tabs-item" href="?letter=b" aria-current="true">B</a>
  <a class="oc-alpha-tabs-item" href="?letter=c">C</a>
  <a class="oc-alpha-tabs-item" href="?letter=d">D</a>
  <a class="oc-alpha-tabs-item" aria-disabled="true">E</a>
  <a class="oc-alpha-tabs-item" href="?letter=f">F</a>
  <a class="oc-alpha-tabs-item" href="?letter=g">G</a>
  <a class="oc-alpha-tabs-item" href="?letter=h">H</a>
  <a class="oc-alpha-tabs-item" href="?letter=i">I</a>
  <a class="oc-alpha-tabs-item" href="?letter=j">J</a>
  <a class="oc-alpha-tabs-item" href="?letter=k">K</a>
  <a class="oc-alpha-tabs-item" href="?letter=l">L</a>
  <a class="oc-alpha-tabs-item" href="?letter=m">M</a>
  <a class="oc-alpha-tabs-item" href="?letter=n">N</a>
  <a class="oc-alpha-tabs-item" href="?letter=o">O</a>
  <a class="oc-alpha-tabs-item" href="?letter=p">P</a>
  <a class="oc-alpha-tabs-item" aria-disabled="true">Q</a>
  <a class="oc-alpha-tabs-item" href="?letter=r">R</a>
  <a class="oc-alpha-tabs-item" href="?letter=s">S</a>
  <a class="oc-alpha-tabs-item" href="?letter=t">T</a>
  <a class="oc-alpha-tabs-item" href="?letter=u">U</a>
  <a class="oc-alpha-tabs-item" href="?letter=v">V</a>
  <a class="oc-alpha-tabs-item" href="?letter=w">W</a>
  <a class="oc-alpha-tabs-item" aria-disabled="true">X</a>
  <a class="oc-alpha-tabs-item" href="?letter=y">Y</a>
  <a class="oc-alpha-tabs-item" href="?letter=z">Z</a>
</nav>
```

React:

```tsx
import { AlphaTabs } from "@birdycom/omniaui-react";

// Letters with entries; E, Q and X have none and are disabled.
const available = ["A", "B", "C", "D", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "R", "S", "T", "U", "V", "W", "Y", "Z"];

export function Example() {
  return <AlphaTabs value="B" available={available} href={(letter) => `?letter=${letter.toLowerCase()}`} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcAlphaTabs } from '@birdycom/omniaui-vue'

// Letters with entries; E, Q and X have none and are disabled.
const available = ['A', 'B', 'C', 'D', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'Y', 'Z']
const letter = ref('B')
</script>

<template>
  <OcAlphaTabs v-model="letter" :available="available" href="?letter={letter}" />
</template>
```

Blade:

```blade
{{-- The controller filters on request('letter'); E, Q and X have no entries --}}
<x-oc::alpha-tabs :current="strtoupper(request('letter', 'B'))" :available="['A', 'B', 'C', 'D', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'Y', 'Z']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Url;
use Livewire\Component;

class AlphaTabs extends Component
{
    #[Url]
    public string $letter = 'B';

    public array $available = ['A', 'B', 'C', 'D', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'Y', 'Z'];

    public function render()
    {
        return view('livewire.alpha-tabs');
    }
}

{{-- resources/views/livewire/alpha-tabs.blade.php --}}
<div>
    {{-- Links: the letter goes in the query string (#[Url]), Livewire reads it back --}}
    <x-oc::alpha-tabs :current="$letter" :available="$available" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-alpha-tabs" aria-label="Filter by letter">
      <a class="oc-alpha-tabs-item oc-alpha-tabs-item--all" href="?letter=all">All</a>
      <a class="oc-alpha-tabs-item" href="?letter=a">A</a>
      <a class="oc-alpha-tabs-item" href="?letter=b" aria-current="true">B</a>
      <a class="oc-alpha-tabs-item" href="?letter=c">C</a>
      <a class="oc-alpha-tabs-item" href="?letter=d">D</a>
      <a class="oc-alpha-tabs-item" aria-disabled="true">E</a>
      <a class="oc-alpha-tabs-item" href="?letter=f">F</a>
      <a class="oc-alpha-tabs-item" href="?letter=g">G</a>
      <a class="oc-alpha-tabs-item" href="?letter=h">H</a>
      <a class="oc-alpha-tabs-item" href="?letter=i">I</a>
      <a class="oc-alpha-tabs-item" href="?letter=j">J</a>
      <a class="oc-alpha-tabs-item" href="?letter=k">K</a>
      <a class="oc-alpha-tabs-item" href="?letter=l">L</a>
      <a class="oc-alpha-tabs-item" href="?letter=m">M</a>
      <a class="oc-alpha-tabs-item" href="?letter=n">N</a>
      <a class="oc-alpha-tabs-item" href="?letter=o">O</a>
      <a class="oc-alpha-tabs-item" href="?letter=p">P</a>
      <a class="oc-alpha-tabs-item" aria-disabled="true">Q</a>
      <a class="oc-alpha-tabs-item" href="?letter=r">R</a>
      <a class="oc-alpha-tabs-item" href="?letter=s">S</a>
      <a class="oc-alpha-tabs-item" href="?letter=t">T</a>
      <a class="oc-alpha-tabs-item" href="?letter=u">U</a>
      <a class="oc-alpha-tabs-item" href="?letter=v">V</a>
      <a class="oc-alpha-tabs-item" href="?letter=w">W</a>
      <a class="oc-alpha-tabs-item" aria-disabled="true">X</a>
      <a class="oc-alpha-tabs-item" href="?letter=y">Y</a>
      <a class="oc-alpha-tabs-item" href="?letter=z">Z</a>
    </nav>
    """
}
```

### Wrap, small and plain

`--wrap` lets the letters wrap onto more rows. `--sm` makes them smaller and `--plain` removes the frame. Here the items are buttons, for in-page filtering with your own script. Click a letter: it is filled in and the list shows only the products that start with it. This one example needs the few lines of script in the HTML tab, because filtering a list is up to your own code.

#### Wrapped, small letters

HTML:

```html
<div class="gap-0.7 grid max-inline-size-xs">
<div class="oc-alpha-tabs oc-alpha-tabs--wrap oc-alpha-tabs--sm" id="alpha-demo" role="group" aria-label="Filter by letter">
  <button class="oc-alpha-tabs-item oc-alpha-tabs-item--all is-active" type="button" aria-pressed="true">All</button>
  <button class="oc-alpha-tabs-item" type="button" aria-pressed="false">A</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">B</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">C</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">D</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false" disabled>E</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">F</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">G</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">H</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">I</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">J</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">K</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">L</button>
</div>
<ul id="alpha-demo-list" class="m-0 gap-0.2 grid font-0.8 p-inline-start-1.2">
  <li>Apricot jam</li>
  <li>Brown bread</li>
  <li>Butter</li>
  <li>Cheddar</li>
  <li>Dates</li>
  <li>Flour</li>
  <li>Grapes</li>
  <li>Honey</li>
  <li>Iced tea</li>
  <li>Jam jars</li>
  <li>Ketchup</li>
  <li>Lemons</li>
</ul>
</div>
<script>
  // Mark the pressed letter and show only the products that start with it.
  document.getElementById("alpha-demo").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    for (const b of e.currentTarget.querySelectorAll("button")) {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    }
    const letter = btn.dataset.letter || btn.textContent;
    for (const li of document.querySelectorAll("#alpha-demo-list li")) {
      li.hidden = letter !== "All" && !li.textContent.startsWith(letter);
    }
  });
</script>
```

React:

```tsx
import { useState } from "react";
import { AlphaTabs } from "@birdycom/omniaui-react";

const products = ["Apricot jam", "Brown bread", "Butter", "Cheddar", "Dates", "Flour", "Grapes", "Honey", "Iced tea", "Jam jars", "Ketchup", "Lemons"];
const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
const available = letters.filter((l) => products.some((p) => p.startsWith(l)));

export function Example() {
  const [letter, setLetter] = useState("all");
  const shown = products.filter((p) => letter === "all" || p.startsWith(letter));
  return (
    <div className="gap-0.7 grid max-inline-size-xs">
      <AlphaTabs letters={letters} available={available} value={letter} onChange={setLetter} wrap size="sm" />
      <ul className="m-0 gap-0.2 grid font-0.8 p-inline-start-1.2">
        {shown.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import { OcAlphaTabs } from '@birdycom/omniaui-vue'

const products = ['Apricot jam', 'Brown bread', 'Butter', 'Cheddar', 'Dates', 'Flour', 'Grapes', 'Honey', 'Iced tea', 'Jam jars', 'Ketchup', 'Lemons']
const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']
const available = letters.filter((l) => products.some((p) => p.startsWith(l)))
const letter = ref('all')
const shown = computed(() => products.filter((p) => letter.value === 'all' || p.startsWith(letter.value)))
</script>

<template>
  <div class="gap-0.7 grid max-inline-size-xs">
    <OcAlphaTabs v-model="letter" :letters="letters" :available="available" wrap size="sm" />
    <ul class="m-0 gap-0.2 grid font-0.8 p-inline-start-1.2">
      <li v-for="p in shown" :key="p">{{ p }}</li>
    </ul>
  </div>
</template>
```

Blade:

```blade
@php
    $products = ['Apricot jam', 'Brown bread', 'Butter', 'Cheddar', 'Dates', 'Flour', 'Grapes', 'Honey', 'Iced tea', 'Jam jars', 'Ketchup', 'Lemons'];
    $letters = range('A', 'L');
    $letter = strtoupper(request('letter', 'all'));
    $available = array_values(array_filter($letters, fn ($l) => collect($products)->contains(fn ($p) => str_starts_with($p, $l))));
@endphp

<div class="gap-0.7 grid max-inline-size-xs">
    <x-oc::alpha-tabs :letters="$letters" :available="$available" :current="$letter === 'ALL' ? 'all' : $letter" wrap size="sm" />
    <ul class="m-0 gap-0.2 grid font-0.8 p-inline-start-1.2">
        @foreach ($products as $product)
            @if ($letter === 'ALL' || str_starts_with($product, $letter))
                <li>{{ $product }}</li>
            @endif
        @endforeach
    </ul>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AlphaFilter extends Component
{
    public string $letter = 'all';

    public array $products = ['Apricot jam', 'Brown bread', 'Butter', 'Cheddar', 'Dates', 'Flour', 'Grapes', 'Honey', 'Iced tea', 'Jam jars', 'Ketchup', 'Lemons'];

    public function pick(string $letter): void
    {
        $this->letter = $letter;
    }

    public function render()
    {
        return view('livewire.alpha-filter');
    }
}

{{-- resources/views/livewire/alpha-filter.blade.php --}}
{{-- Buttons instead of links (<x-oc::alpha-tabs> renders links): the letter is a property --}}
<div class="gap-0.7 grid max-inline-size-xs">
    <div class="oc-alpha-tabs oc-alpha-tabs--wrap oc-alpha-tabs--sm" role="group" aria-label="Filter by letter">
        <button type="button" class="oc-alpha-tabs-item oc-alpha-tabs-item--all" wire:click="pick('all')" @if ($letter === 'all') aria-current="true" @endif>All</button>
        @foreach (range('A', 'L') as $l)
            <button type="button" class="oc-alpha-tabs-item" wire:click="pick('{{ $l }}')" @if ($letter === $l) aria-current="true" @endif
                @disabled(! collect($products)->contains(fn ($p) => str_starts_with($p, $l)))>{{ $l }}</button>
        @endforeach
    </div>
    <ul class="m-0 gap-0.2 grid font-0.8 p-inline-start-1.2">
        @foreach ($products as $product)
            @if ($letter === 'all' || str_starts_with($product, $letter))
                <li>{{ $product }}</li>
            @endif
        @endforeach
    </ul>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid max-inline-size-xs">
    <div class="oc-alpha-tabs oc-alpha-tabs--wrap oc-alpha-tabs--sm" id="alpha-demo" role="group" aria-label="Filter by letter">
      <button class="oc-alpha-tabs-item oc-alpha-tabs-item--all is-active" type="button" aria-pressed="true">All</button>
      <button class="oc-alpha-tabs-item" type="button" aria-pressed="false">A</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">B</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">C</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">D</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false" disabled>E</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">F</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">G</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">H</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">I</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">J</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">K</button><button class="oc-alpha-tabs-item" type="button" aria-pressed="false">L</button>
    </div>
    <ul id="alpha-demo-list" class="m-0 gap-0.2 grid font-0.8 p-inline-start-1.2">
      <li>Apricot jam</li>
      <li>Brown bread</li>
      <li>Butter</li>
      <li>Cheddar</li>
      <li>Dates</li>
      <li>Flour</li>
      <li>Grapes</li>
      <li>Honey</li>
      <li>Iced tea</li>
      <li>Jam jars</li>
      <li>Ketchup</li>
      <li>Lemons</li>
    </ul>
    </div>
    <script>
      // Mark the pressed letter and show only the products that start with it.
      document.getElementById("alpha-demo").addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        for (const b of e.currentTarget.querySelectorAll("button")) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        }
        const letter = btn.dataset.letter || btn.textContent;
        for (const li of document.querySelectorAll("#alpha-demo-list li")) {
          li.hidden = letter !== "All" && !li.textContent.startsWith(letter);
        }
      });
    </script>
    """
}
```

## Reference

Slots: one item per letter. Render only the letters you need, or all of them with the empty ones disabled.

| Class / attribute | Description |
| --- | --- |
| `nav.oc-alpha-tabs` | Letter bar. Modifiers: `--wrap`, `--sm`, `--plain` |
| `.oc-alpha-tabs-item` | One letter (link or button) |
| `.oc-alpha-tabs-item--all` | Wider "All" item with a divider |
| `aria-current="true"` / `.is-active` | Current letter |
| `aria-disabled="true"` / `disabled` | No entries for this letter |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { AlphaTabs } from "@birdycom/omniaui-react";
<AlphaTabs />
<!-- Vue -->
import { OcAlphaTabs } from "@birdycom/omniaui-vue";
<OcAlphaTabs />
<!-- Laravel Blade -->
<x-oc::alpha-tabs />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/alpha-tabs.json` (also in the npm package).

### React

#### `<AlphaTabs>`

`nav.oc-alpha-tabs`: All + A-Z letter filter.

| Prop | Type | Description |
| --- | --- | --- |
| `letters` | `string[]` | Letters to show (default A-Z). |
| `available` | `string[]` | Letters that have entries; the others are disabled. Default: all letters. |
| `value` | `string` | Current letter, or "all". |
| `defaultValue` | `string` |  |
| `onChange` | `(letter: string) => void` |  |
| `href` | `(letter: string) => string` | Build a link per letter, e.g. `(l) => "?letter=" + l`. |
| `allLabel` | `string` |  |
| `wrap` | `boolean` |  |
| `size` | `"sm"` |  |
| `plain` | `boolean` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "onChange">`.

### Vue

#### `<OcAlphaTabs>`

All + A-Z letter filter. v-model = current letter ("all" by default). With `href` (e.g. "?letter={letter}") the items are links; otherwise buttons that update v-model. Classes: nav.oc-alpha-tabs(--wrap/--sm/--plain), .oc-alpha-tabs-item(--all), aria-current, aria-disabled

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `letters` | `string[]` | `() => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')` |  |
| `available` | `string[]` | — | Letters with entries; the others are disabled. Default: all. |
| `href` | `string` | — | Link pattern; "{letter}" is replaced, e.g. "?letter={letter}". |
| `allLabel` | `string` | `'All'` |  |
| `wrap` | `boolean` | — |  |
| `size` | `'sm'` | — |  |
| `plain` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `'all'` |

### Blade

#### `<x-oc::alpha-tabs>`

| Prop | Default |
| --- | --- |
| `current` | `'all'` |
| `available` | `null` |
| `href` | `'?letter={letter}'` |
| `letters` | `range('A', 'Z')` |
| `all` | `'All'` |
| `wrap` | `false` |
| `size` | `null` |
| `plain` | `false` |

## Browser support

Scroll snapping and the thin scrollbar are enhancements; the bar scrolls in every browser.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`scroll-snap-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type) | ✓ 69 | ✓ 79 | ✓ 99 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 56 | ✓ 69 | ✓ 68 | ✓ 11 (earlier ◐ -webkit- 9) | ✓ 10.0 | ✓ 48 |
| [`scrollbar-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width) | ✓ 121 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 107 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 25.0 | ✓ 81 |
| [`overscroll-behavior-x`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x) | ✓ 144 | ✓ 18 | ✓ 150 | ◐ 16 | ✓ 128 | ✓ 144 | ✓ 150 | ◐ 16 | ✓ 31.0 | ✓ 95 |

Notes:

- overscroll-behavior-x, Safari: partial implementation; The property has no effect on scroll containers that have no scrollable overflow.
- overscroll-behavior-x, Safari iOS: partial implementation; The property has no effect on scroll containers that have no scrollable overflow.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-alpha-tabs.css`. Wrappers: React `AlphaTabs`, Vue `OcAlphaTabs` (v-model), Blade `<x-oc::alpha-tabs>`.

- [Tabs](./tabs.md)
- [List toolbar](./list-toolbar.md)
- [MDN: scroll-snap-type](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-type)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-alpha-tabs.css` | Styles |
| `packages/ui/snippets/alpha-tabs.html` | Copy-paste markup |
| `packages/react/src/components/AlphaTabs.tsx` / `packages/vue/src/components/OcAlphaTabs.vue` | Wrappers |
| `resources/views/components/alpha-tabs.blade.php` | Laravel: `<x-oc::alpha-tabs>` |
