# Spec list

Source: https://omniaui.eu/ui/components/spec-list (version 0.19.10)

The specifications of a product in groups (dimensions, electrical, package …): a label and a value per row, digits in columns. Two columns of groups when the list is wide enough, one with `--stack`. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/spec-list.html`.

### Specifications

#### Spec list - specifications

HTML:

```html
<div class="oc-spec-list">
  <section class="oc-spec-group">
    <h3 class="oc-spec-group__title">Dimensions</h3>
    <dl class="oc-spec-group__rows">
      <div class="oc-spec-row"><dt>Height</dt><dd>52 cm</dd></div>
      <div class="oc-spec-row"><dt>Shade diameter</dt><dd>28 cm</dd></div>
      <div class="oc-spec-row"><dt>Base</dt><dd>18 × 18 cm</dd></div>
      <div class="oc-spec-row"><dt>Weight</dt><dd>2.4 kg</dd></div>
    </dl>
  </section>
  <section class="oc-spec-group">
    <h3 class="oc-spec-group__title">Electrical</h3>
    <dl class="oc-spec-group__rows">
      <div class="oc-spec-row"><dt>Lamp holder</dt><dd>E27 <small>max. 40 W</small></dd></div>
      <div class="oc-spec-row"><dt>Cable</dt><dd>1.8 m, with switch</dd></div>
      <div class="oc-spec-row"><dt>Energy class</dt><dd>A+</dd></div>
    </dl>
  </section>
  <section class="oc-spec-group">
    <h3 class="oc-spec-group__title">Article</h3>
    <dl class="oc-spec-group__rows">
      <div class="oc-spec-row"><dt>Article number</dt><dd>PRD-0001</dd></div>
      <div class="oc-spec-row"><dt>EAN</dt><dd>5400000000010</dd></div>
      <div class="oc-spec-row"><dt>Warranty</dt><dd>24 months</dd></div>
    </dl>
  </section>
</div>
```

React:

```tsx
import { SpecList } from "@birdycom/omniaui-react";

const groups = [
  {
    title: "Dimensions",
    rows: [
      { label: "Height", value: "52 cm" },
      { label: "Shade diameter", value: "28 cm" },
      { label: "Base", value: "18 × 18 cm" },
      { label: "Weight", value: "2.4 kg" },
    ],
  },
  {
    title: "Electrical",
    rows: [
      { label: "Lamp holder", value: "E27", note: "max. 40 W" },
      { label: "Cable", value: "1.8 m, with switch" },
      { label: "Energy class", value: "A+" },
    ],
  },
  {
    title: "Article",
    rows: [
      { label: "Article number", value: "PRD-0001" },
      { label: "EAN", value: "5400000000010" },
      { label: "Warranty", value: "24 months" },
    ],
  },
];

export function Example() {
  return <SpecList groups={groups} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSpecList } from '@birdycom/omniaui-vue'

const groups = [
  {
    title: 'Dimensions',
    rows: [
      { label: 'Height', value: '52 cm' },
      { label: 'Shade diameter', value: '28 cm' },
      { label: 'Base', value: '18 × 18 cm' },
      { label: 'Weight', value: '2.4 kg' },
    ],
  },
  {
    title: 'Electrical',
    rows: [
      { label: 'Lamp holder', value: 'E27', note: 'max. 40 W' },
      { label: 'Cable', value: '1.8 m, with switch' },
      { label: 'Energy class', value: 'A+' },
    ],
  },
  {
    title: 'Article',
    rows: [
      { label: 'Article number', value: 'PRD-0001' },
      { label: 'EAN', value: '5400000000010' },
      { label: 'Warranty', value: '24 months' },
    ],
  },
]
</script>

<template>
  <OcSpecList :groups="groups" />
</template>
```

Blade:

```blade
<x-oc::spec-list :groups="[
    ['title' => 'Dimensions', 'rows' => [
        ['label' => 'Height', 'value' => '52 cm'],
        ['label' => 'Shade diameter', 'value' => '28 cm'],
        ['label' => 'Base', 'value' => '18 × 18 cm'],
        ['label' => 'Weight', 'value' => '2.4 kg'],
    ]],
    ['title' => 'Electrical', 'rows' => [
        ['label' => 'Lamp holder', 'value' => 'E27', 'note' => 'max. 40 W'],
        ['label' => 'Cable', 'value' => '1.8 m, with switch'],
        ['label' => 'Energy class', 'value' => 'A+'],
    ]],
    ['title' => 'Article', 'rows' => [
        ['label' => 'Article number', 'value' => 'PRD-0001'],
        ['label' => 'EAN', 'value' => '5400000000010'],
        ['label' => 'Warranty', 'value' => '24 months'],
    ]],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductSpecs extends Component
{
    public array $groups = [
        ['title' => 'Dimensions', 'rows' => [
            ['label' => 'Height', 'value' => '52 cm'],
            ['label' => 'Shade diameter', 'value' => '28 cm'],
            ['label' => 'Base', 'value' => '18 × 18 cm'],
            ['label' => 'Weight', 'value' => '2.4 kg'],
        ]],
        ['title' => 'Electrical', 'rows' => [
            ['label' => 'Lamp holder', 'value' => 'E27', 'note' => 'max. 40 W'],
            ['label' => 'Cable', 'value' => '1.8 m, with switch'],
            ['label' => 'Energy class', 'value' => 'A+'],
        ]],
        ['title' => 'Article', 'rows' => [
            ['label' => 'Article number', 'value' => 'PRD-0001'],
            ['label' => 'EAN', 'value' => '5400000000010'],
            ['label' => 'Warranty', 'value' => '24 months'],
        ]],
    ];

    public function render()
    {
        return view('livewire.product-specs');
    }
}

{{-- resources/views/livewire/product-specs.blade.php --}}
<div>
    <x-oc::spec-list :groups="$groups" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-spec-list">
      <section class="oc-spec-group">
        <h3 class="oc-spec-group__title">Dimensions</h3>
        <dl class="oc-spec-group__rows">
          <div class="oc-spec-row"><dt>Height</dt><dd>52 cm</dd></div>
          <div class="oc-spec-row"><dt>Shade diameter</dt><dd>28 cm</dd></div>
          <div class="oc-spec-row"><dt>Base</dt><dd>18 × 18 cm</dd></div>
          <div class="oc-spec-row"><dt>Weight</dt><dd>2.4 kg</dd></div>
        </dl>
      </section>
      <section class="oc-spec-group">
        <h3 class="oc-spec-group__title">Electrical</h3>
        <dl class="oc-spec-group__rows">
          <div class="oc-spec-row"><dt>Lamp holder</dt><dd>E27 <small>max. 40 W</small></dd></div>
          <div class="oc-spec-row"><dt>Cable</dt><dd>1.8 m, with switch</dd></div>
          <div class="oc-spec-row"><dt>Energy class</dt><dd>A+</dd></div>
        </dl>
      </section>
      <section class="oc-spec-group">
        <h3 class="oc-spec-group__title">Article</h3>
        <dl class="oc-spec-group__rows">
          <div class="oc-spec-row"><dt>Article number</dt><dd>PRD-0001</dd></div>
          <div class="oc-spec-row"><dt>EAN</dt><dd>5400000000010</dd></div>
          <div class="oc-spec-row"><dt>Warranty</dt><dd>24 months</dd></div>
        </dl>
      </section>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-spec-list` | The list (a container): groups side by side from 40rem wide. `--stack` keeps one column. |
| `.oc-spec-group / __title` | A group and its title (small caps, an optional icon). |
| `dl.oc-spec-group__rows > .oc-spec-row` | The rows: a `<div>` with `<dt>` (label) and `<dd>` (value; a `<small>` inside is a quiet unit or note). |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { SpecList } from "@birdycom/omniaui-react";
<SpecList />
<!-- Vue -->
import { OcSpecList } from "@birdycom/omniaui-vue";
<OcSpecList />
<!-- Laravel Blade -->
<x-oc::spec-list />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/spec-list.json` (also in the npm package).

### React

#### `<SpecList>`

Technical specifications in named groups (`.oc-spec-list`).

| Prop | Type | Description |
| --- | --- | --- |
| `groups` _required_ | `SpecGroup[]` |  |
| `stack` | `boolean` |  |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcSpecList>`

Technical specifications in named groups (same markup as snippets/spec-list.html).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `groups` _required_ | `SpecGroup[]` | — |  |
| `stack` | `boolean` | — |  |

### Blade

#### `<x-oc::spec-list>`

| Prop | Default |
| --- | --- |
| `groups` | `[]` |
| `stack` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@container`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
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
| `packages/ui/src/parts/data-spec-list.css` | Styles |
| `packages/ui/snippets/spec-list.html` | Copy-paste markup |
| `packages/react/src/components/SpecList.tsx` / `packages/vue/src/components/OcSpecList.vue` | Wrappers |
| `resources/views/components/spec-list.blade.php` | Laravel: `<x-oc::spec-list>` |
