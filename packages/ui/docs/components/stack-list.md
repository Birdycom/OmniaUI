# Stack list

Source: https://omniaui.eu/ui/components/stack-list (version 0.19.10)

Technology pills that show what a product or project is built with. The pills take the element accent, or a neutral look. [All components](../components.md).

## Examples

A plain `ul` with an `aria-label`. Snippet: `packages/ui/snippets/stack-list.html`.

#### Accent pills

HTML:

```html
<ul class="oc-stack-list oc-accent--violet" aria-label="Tech stack">
  <li class="oc-stack-list__item">PHP 8.4</li>
  <li class="oc-stack-list__item">MySQL</li>
  <li class="oc-stack-list__item">TypeScript</li>
  <li class="oc-stack-list__item">Vue 3</li>
  <li class="oc-stack-list__item">Docker</li>
</ul>
```

React:

```tsx
import { StackList } from "@birdycom/omniaui-react";

export function Example() {
  return <StackList className="oc-accent--violet" aria-label="Tech stack" items={["PHP 8.4", "MySQL", "TypeScript", "Vue 3", "Docker"]} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStackList } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcStackList class="oc-accent--violet" aria-label="Tech stack" :items="['PHP 8.4', 'MySQL', 'TypeScript', 'Vue 3', 'Docker']" />
</template>
```

Blade:

```blade
<x-oc::stack-list class="oc-accent--violet" aria-label="Tech stack" :items="['PHP 8.4', 'MySQL', 'TypeScript', 'Vue 3', 'Docker']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StackListAccentPills extends Component
{
    public function render()
    {
        return view('livewire.stack-list-accent-pills');
    }
}

{{-- resources/views/livewire/stack-list-accent-pills.blade.php --}}
<div>
    <x-oc::stack-list class="oc-accent--violet" aria-label="Tech stack" :items="['PHP 8.4', 'MySQL', 'TypeScript', 'Vue 3', 'Docker']" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ul class="oc-stack-list oc-accent--violet" aria-label="Tech stack">
      <li class="oc-stack-list__item">PHP 8.4</li>
      <li class="oc-stack-list__item">MySQL</li>
      <li class="oc-stack-list__item">TypeScript</li>
      <li class="oc-stack-list__item">Vue 3</li>
      <li class="oc-stack-list__item">Docker</li>
    </ul>
    """
}
```

#### Neutral and small, with icons

HTML:

```html
<div class="grid gap-2">
  <ul class="oc-stack-list oc-stack-list--neutral" aria-label="Platforms">
    <li class="oc-stack-list__item"><span class="oc-stack-list__icon" aria-hidden="true">▦</span>Web</li>
    <li class="oc-stack-list__item"><span class="oc-stack-list__icon" aria-hidden="true">▣</span>Desktop</li>
    <li class="oc-stack-list__item"><span class="oc-stack-list__icon" aria-hidden="true">☍</span>Mobile</li>
  </ul>
  <ul class="oc-stack-list oc-stack-list--sm oc-accent--green" aria-label="Libraries">
    <li class="oc-stack-list__item">React</li>
    <li class="oc-stack-list__item">Laravel</li>
    <li class="oc-stack-list__item">Node.js</li>
    <li class="oc-stack-list__item">PostgreSQL</li>
  </ul>
</div>
```

React:

```tsx
import { StackList } from "@birdycom/omniaui-react";

const platforms = [
  { icon: "\u25A6", label: "Web" },
  { icon: "\u25A3", label: "Desktop" },
  { icon: "\u260D", label: "Mobile" },
];

export function Example() {
  return (
    <div className="grid gap-2">
      <StackList neutral aria-label="Platforms" items={platforms} />
      <StackList size="sm" className="oc-accent--green" aria-label="Libraries" items={["React", "Laravel", "Node.js", "PostgreSQL"]} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStackList } from "@birdycom/omniaui-vue";

const platforms = [
  { icon: "\u25A6", label: "Web" },
  { icon: "\u25A3", label: "Desktop" },
  { icon: "\u260D", label: "Mobile" },
];
</script>

<template>
  <div class="grid gap-2">
    <OcStackList neutral aria-label="Platforms" :items="platforms" />
    <OcStackList size="sm" class="oc-accent--green" aria-label="Libraries" :items="['React', 'Laravel', 'Node.js', 'PostgreSQL']" />
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-2">
    <x-oc::stack-list neutral aria-label="Platforms" :items="[
        ['icon' => '▦', 'label' => 'Web'],
        ['icon' => '▣', 'label' => 'Desktop'],
        ['icon' => '☍', 'label' => 'Mobile'],
    ]" />
    <x-oc::stack-list size="sm" class="oc-accent--green" aria-label="Libraries" :items="['React', 'Laravel', 'Node.js', 'PostgreSQL']" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StackListNeutralAndSmallWithIcons extends Component
{
    public function render()
    {
        return view('livewire.stack-list-neutral-and-small-with-icons');
    }
}

{{-- resources/views/livewire/stack-list-neutral-and-small-with-icons.blade.php --}}
<div>
    <div class="grid gap-2">
        <x-oc::stack-list neutral aria-label="Platforms" :items="[
            ['icon' => '▦', 'label' => 'Web'],
            ['icon' => '▣', 'label' => 'Desktop'],
            ['icon' => '☍', 'label' => 'Mobile'],
        ]" />
        <x-oc::stack-list size="sm" class="oc-accent--green" aria-label="Libraries" :items="['React', 'Laravel', 'Node.js', 'PostgreSQL']" />
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-2">
      <ul class="oc-stack-list oc-stack-list--neutral" aria-label="Platforms">
        <li class="oc-stack-list__item"><span class="oc-stack-list__icon" aria-hidden="true">▦</span>Web</li>
        <li class="oc-stack-list__item"><span class="oc-stack-list__icon" aria-hidden="true">▣</span>Desktop</li>
        <li class="oc-stack-list__item"><span class="oc-stack-list__icon" aria-hidden="true">☍</span>Mobile</li>
      </ul>
      <ul class="oc-stack-list oc-stack-list--sm oc-accent--green" aria-label="Libraries">
        <li class="oc-stack-list__item">React</li>
        <li class="oc-stack-list__item">Laravel</li>
        <li class="oc-stack-list__item">Node.js</li>
        <li class="oc-stack-list__item">PostgreSQL</li>
      </ul>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-stack-list.css`. Slots: items (optional icon + name).

| Class / attribute | Description |
| --- | --- |
| `.oc-stack-list` | The `ul`. Modifiers: `--neutral` (no tint), `--sm` |
| `.oc-stack-list__item` | One pill |
| `.oc-stack-list__icon` | Optional glyph or SVG before the name (`aria-hidden`) |
| `.oc-accent--*` | Accent for the tint |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { StackList } from "@birdycom/omniaui-react";
<StackList />
<!-- Vue -->
import { OcStackList } from "@birdycom/omniaui-vue";
<OcStackList />
<!-- Laravel Blade -->
<x-oc::stack-list />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/stack-list.json` (also in the npm package).

### React

#### `<StackList>`

`<ul class="oc-stack-list">`: technology pills. Set an accent with `className="oc-accent--violet"`.

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `Array<ReactNode \| StackListItem>` | Strings, or objects with an icon. |
| `neutral` | `boolean` |  |
| `size` | `"default" \| "sm"` |  |

Also accepts the attributes of `HTMLAttributes<HTMLUListElement>`.

### Vue

#### `<OcStackList>`

Technology pills. Pass `items` (strings or { label, icon }), or your own li.oc-stack-list__item in the default slot. Classes: .oc-stack-list (--neutral, --sm), __item, __icon. Accent: class="oc-accent--violet".

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `Array<string \| StackListItem>` | `() => []` |  |
| `neutral` | `boolean` | — |  |
| `size` | `'default' \| 'sm'` | `'default'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::stack-list>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `neutral` | `false` |
| `size` | `'default'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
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
| `packages/ui/src/parts/site-stack-list.css` | Styles |
| `packages/ui/snippets/stack-list.html` | Copy-paste markup |
| `packages/react/src/components/StackList.tsx` / `packages/vue/src/components/OcStackList.vue` | Wrappers |
| `resources/views/components/stack-list.blade.php` | Laravel: `<x-oc::stack-list>` |
