# Step list

Source: https://omniaui.eu/ui/components/step-list (version 0.19.10)

A compact numbered list of steps for inside a card or a disclosure: how to remove a finding, the steps per service, what a scan does. One row per step, the number on the left, the text on the right. Inside a [severity card](./severity-card.md) the numbers take its color. For the large process section of a website, use the steps in [Showcase](./showcase.md) (`.oc-steps`). [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/step-list.html`.

### On its own and in a severity card

#### Step list

HTML:

```html
<div class="gap-1 grid inline-size-cap-30">
  <ol class="oc-step-list">
    <li>Sign in to the account of Service 1.</li>
    <li>Open <strong>Settings</strong> and choose <strong>Privacy</strong>.</li>
    <li>Click <a href="#remove">Delete my data</a> and confirm the e-mail you receive.</li>
  </ol>
  <details class="oc-severity-card oc-severity-card--high" open>
    <summary class="oc-severity-card-head">
      <span class="oc-severity-card-main"><span class="oc-severity-card-title">Address found at Company 1</span></span>
      <span class="oc-severity-card-level">High</span>
    </summary>
    <div class="oc-severity-card-body">
      <ol class="oc-step-list oc-step-list--sm">
        <li>Go to the removal page of Company 1.</li>
        <li>Fill in the e-mail address info@company1.example.</li>
        <li>Send the request; it takes up to 30 days.</li>
      </ol>
    </div>
  </details>
</div>
```

React:

```tsx
import { SeverityCard, StepList } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-1 grid inline-size-cap-30">
      <StepList>
        <li>Sign in to the account of Service 1.</li>
        <li>Open <strong>Settings</strong> and choose <strong>Privacy</strong>.</li>
        <li>Click <a href="#remove">Delete my data</a> and confirm the e-mail you receive.</li>
      </StepList>
      <SeverityCard level="high" title="Address found at Company 1" open>
        <StepList
          size="sm"
          items={["Go to the removal page of Company 1.", "Fill in the e-mail address info@company1.example.", "Send the request; it takes up to 30 days."]}
        />
      </SeverityCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSeverityCard, OcStepList } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-1 grid inline-size-cap-30">
    <OcStepList>
      <li>Sign in to the account of Service 1.</li>
      <li>Open <strong>Settings</strong> and choose <strong>Privacy</strong>.</li>
      <li>Click <a href="#remove">Delete my data</a> and confirm the e-mail you receive.</li>
    </OcStepList>
    <OcSeverityCard level="high" title="Address found at Company 1" open>
      <OcStepList size="sm" :items="['Go to the removal page of Company 1.', 'Fill in the e-mail address info@company1.example.', 'Send the request; it takes up to 30 days.']" />
    </OcSeverityCard>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid inline-size-cap-30">
    <x-oc::step-list>
        <li>Sign in to the account of Service 1.</li>
        <li>Open <strong>Settings</strong> and choose <strong>Privacy</strong>.</li>
        <li>Click <a href="#remove">Delete my data</a> and confirm the e-mail you receive.</li>
    </x-oc::step-list>
    <x-oc::severity-card level="high" title="Address found at Company 1" open>
        <x-oc::step-list size="sm" :items="['Go to the removal page of Company 1.', 'Fill in the e-mail address info@company1.example.', 'Send the request; it takes up to 30 days.']" />
    </x-oc::severity-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StepList extends Component
{
    public function render()
    {
        return view('livewire.step-list');
    }
}

{{-- resources/views/livewire/step-list.blade.php --}}
<div class="gap-1 grid inline-size-cap-30">
    <x-oc::step-list>
        <li>Sign in to the account of Service 1.</li>
        <li>Open <strong>Settings</strong> and choose <strong>Privacy</strong>.</li>
        <li>Click <a href="#remove">Delete my data</a> and confirm the e-mail you receive.</li>
    </x-oc::step-list>
    <x-oc::severity-card level="high" title="Address found at Company 1" open>
        <x-oc::step-list size="sm" :items="['Go to the removal page of Company 1.', 'Fill in the e-mail address info@company1.example.', 'Send the request; it takes up to 30 days.']" />
    </x-oc::severity-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-cap-30">
      <ol class="oc-step-list">
        <li>Sign in to the account of Service 1.</li>
        <li>Open <strong>Settings</strong> and choose <strong>Privacy</strong>.</li>
        <li>Click <a href="#remove">Delete my data</a> and confirm the e-mail you receive.</li>
      </ol>
      <details class="oc-severity-card oc-severity-card--high" open>
        <summary class="oc-severity-card-head">
          <span class="oc-severity-card-main"><span class="oc-severity-card-title">Address found at Company 1</span></span>
          <span class="oc-severity-card-level">High</span>
        </summary>
        <div class="oc-severity-card-body">
          <ol class="oc-step-list oc-step-list--sm">
            <li>Go to the removal page of Company 1.</li>
            <li>Fill in the e-mail address info@company1.example.</li>
            <li>Send the request; it takes up to 30 days.</li>
          </ol>
        </div>
      </details>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/data-step-list.css`.

| Class / attribute | Description |
| --- | --- |
| `ol.oc-step-list` | One column, gap 0.6rem, 0.875rem text. Every `li` is a row: the number (a CSS counter, display font) on the left, the text on the right. Links and `<strong>` work in the text. |
| `--oc-step-list-color` | Color of the numbers. Default: the color of the severity card around it (`--oc-severity-color`), else primary. |
| `.oc-step-list--sm` | Tighter rows (0.4rem) and 0.8125rem text, for a dense panel. |
| `.oc-step-list--start-4` | Start at another number: the first step is then 4 (`--start-2` to `--start-10`). |

React `<StepList items={[…]} size="sm" />` (or `<li>` children), Vue `<OcStepList :items>` (or the default slot), Blade `<x-oc::step-list :items="[…]" />` (or the slot).

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { StepList } from "@birdycom/omniaui-react";
<StepList />
<!-- Vue -->
import { OcStepList } from "@birdycom/omniaui-vue";
<OcStepList />
<!-- Laravel Blade -->
<x-oc::step-list />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/step-list.json` (also in the npm package).

### React

#### `<StepList>`

Compact numbered list of steps (`ol.oc-step-list`); the numbers take the color of a severity card around it.

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `ReactNode[]` | One node per step; or pass <li> elements as children. |
| `size` | `"md" \| "sm"` | Tighter rows and a smaller text. |

Also accepts the attributes of `OlHTMLAttributes<HTMLOListElement>`.

### Vue

#### `<OcStepList>`

Compact numbered list of steps (snippets/step-list.html). items = the steps as text; or put <li> elements in the default slot.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | `() => []` |  |
| `size` | `'md' \| 'sm'` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::step-list>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `size` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`interpolate-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size) | ✓ 129 | ✓ 129 | ✕ | ✕ | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |
| [`::details-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::details-content) | ✓ 131 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 116 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 29.0 | ✓ 87 |
| [`transition-behavior`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.4 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.4 | ✓ 24.0 | ✓ 78 |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |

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
| `packages/ui/src/parts/data-step-list.css` | Styles |
| `packages/ui/snippets/step-list.html` | Copy-paste markup |
| `packages/react/src/components/StepList.tsx` / `packages/vue/src/components/OcStepList.vue` | Wrappers |
| `resources/views/components/step-list.blade.php` | Laravel: `<x-oc::step-list>` |
