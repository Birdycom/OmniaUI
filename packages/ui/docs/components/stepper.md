# Stepper

Source: https://omniaui.eu/ui/components/stepper (version 0.19.11)

An ordered list of steps with automatic numbering. Completed steps show a check and stay clickable; upcoming steps are disabled. The active step has `aria-current="step"`. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/stepper.html`.

#### Stepper

HTML:

```html
<ol class="oc-stepper" aria-label="Setup steps">
  <li><button class="oc-stepper-item oc-stepper-item--done" type="button"><span><span class="oc-stepper-label">Company</span><span class="oc-stepper-meta">1/4</span></span></button></li>
  <li><button class="oc-stepper-item oc-stepper-item--active" type="button" aria-current="step"><span><span class="oc-stepper-label">Invoicing</span><span class="oc-stepper-meta">2/4</span></span></button></li>
  <li><button class="oc-stepper-item" type="button" disabled><span><span class="oc-stepper-label">Banking</span><span class="oc-stepper-meta">3/4</span></span></button></li>
  <li><button class="oc-stepper-item" type="button" disabled><span><span class="oc-stepper-label">Team</span><span class="oc-stepper-meta">4/4</span></span></button></li>
</ol>
```

React:

```tsx
import { useState } from "react";
import { Stepper } from "@birdycom/omniaui-react";

const steps = [
  { label: "Company", meta: "1/4" },
  { label: "Invoicing", meta: "2/4" },
  { label: "Banking", meta: "3/4" },
  { label: "Team", meta: "4/4" },
];

export function Example() {
  const [current, setCurrent] = useState(1); // 0-based: earlier steps are done and clickable, later ones disabled
  return <Stepper aria-label="Setup steps" steps={steps} current={current} onStepChange={setCurrent} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcStepper } from "@birdycom/omniaui-vue";

const steps = [
  { label: "Company", meta: "1/4" },
  { label: "Invoicing", meta: "2/4" },
  { label: "Banking", meta: "3/4" },
  { label: "Team", meta: "4/4" },
];
const current = ref(1); // 0-based: earlier steps are done and clickable, later ones disabled
</script>

<template>
  <OcStepper v-model="current" label="Setup steps" :steps="steps" />
</template>
```

Blade:

```blade
{{-- current is 1-based; the "n/total" meta text is added for you --}}
<x-oc::stepper label="Setup steps" :steps="['Company', 'Invoicing', 'Banking', 'Team']" :current="2" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SetupWizard extends Component
{
    public array $steps = ['Company', 'Invoicing', 'Banking', 'Team'];

    public int $step = 2; // 1-based, earlier steps are done

    public function next(): void
    {
        $this->step = min($this->step + 1, count($this->steps));
    }

    public function render()
    {
        return view('livewire.setup-wizard');
    }
}

{{-- resources/views/livewire/setup-wizard.blade.php --}}
<div>
    <x-oc::stepper label="Setup steps" :steps="$steps" :current="$step" />
    {{-- … the form of the current step, whose submit calls next() --}}
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ol class="oc-stepper" aria-label="Setup steps">
      <li><button class="oc-stepper-item oc-stepper-item--done" type="button"><span><span class="oc-stepper-label">Company</span><span class="oc-stepper-meta">1/4</span></span></button></li>
      <li><button class="oc-stepper-item oc-stepper-item--active" type="button" aria-current="step"><span><span class="oc-stepper-label">Invoicing</span><span class="oc-stepper-meta">2/4</span></span></button></li>
      <li><button class="oc-stepper-item" type="button" disabled><span><span class="oc-stepper-label">Banking</span><span class="oc-stepper-meta">3/4</span></span></button></li>
      <li><button class="oc-stepper-item" type="button" disabled><span><span class="oc-stepper-label">Team</span><span class="oc-stepper-meta">4/4</span></span></button></li>
    </ol>
    """
}
```

### Steps you may open

By default only done steps and the active one can be clicked. `isStepEnabled(index)` (React and Vue) decides it per step: here Team can already be opened while Banking waits for the step before it. You see the difference: a step you may open has a solid outline, a coloured number, a pointer and a hover; a step you may not open is a disabled button, dimmed with a dashed outline and a not-allowed cursor. Blade: `'enabled' => true|false` per step. `aria-current="step"` stays on the active step only.

#### Stepper - steps you may open

HTML:

```html
<ol class="oc-stepper" aria-label="Setup steps">
  <li><button class="oc-stepper-item oc-stepper-item--done" type="button"><span><span class="oc-stepper-label">Company</span><span class="oc-stepper-meta">1/4</span></span></button></li>
  <li><button class="oc-stepper-item oc-stepper-item--active" type="button" aria-current="step"><span><span class="oc-stepper-label">Invoicing</span><span class="oc-stepper-meta">2/4</span></span></button></li>
  <li><button class="oc-stepper-item" type="button" disabled><span><span class="oc-stepper-label">Banking</span><span class="oc-stepper-meta">3/4</span></span></button></li>
  <li><button class="oc-stepper-item" type="button"><span><span class="oc-stepper-label">Team</span><span class="oc-stepper-meta">4/4</span></span></button></li>
</ol>
```

React:

```tsx
import { Stepper } from "@birdycom/omniaui-react";
import { useState } from "react";

const steps = [
  { label: "Company", meta: "1/4" },
  { label: "Invoicing", meta: "2/4" },
  { label: "Banking", meta: "3/4" },
  { label: "Team", meta: "4/4" },
];

export function Example() {
  const [current, setCurrent] = useState(1);
  return <Stepper aria-label="Setup steps" steps={steps} current={current} onStepChange={setCurrent} isStepEnabled={(i) => i <= current || i === 3} />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStepper } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const current = ref(1);
const steps = [
  { label: "Company", meta: "1/4" },
  { label: "Invoicing", meta: "2/4" },
  { label: "Banking", meta: "3/4" },
  { label: "Team", meta: "4/4" },
];
</script>

<template>
  <OcStepper v-model="current" label="Setup steps" :steps="steps" :is-step-enabled="(i: number) => i <= current || i === 3" />
</template>
```

Blade:

```blade
<x-oc::stepper label="Setup steps" :current="2" :steps="[
    'Company',
    'Invoicing',
    'Banking',
    ['label' => 'Team', 'enabled' => true],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StepperEnabledSteps extends Component
{
    public int $step = 2;

    public function goTo(int $step): void
    {
        $this->step = $step;
    }

    public function render()
    {
        return view('livewire.stepper-enabled-steps');
    }
}

{{-- resources/views/livewire/stepper-enabled-steps.blade.php --}}
<div>
    <x-oc::stepper label="Setup steps" :current="$step" action="goTo" :steps="[
        'Company',
        'Invoicing',
        'Banking',
        ['label' => 'Team', 'enabled' => true],
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ol class="oc-stepper" aria-label="Setup steps">
      <li><button class="oc-stepper-item oc-stepper-item--done" type="button"><span><span class="oc-stepper-label">Company</span><span class="oc-stepper-meta">1/4</span></span></button></li>
      <li><button class="oc-stepper-item oc-stepper-item--active" type="button" aria-current="step"><span><span class="oc-stepper-label">Invoicing</span><span class="oc-stepper-meta">2/4</span></span></button></li>
      <li><button class="oc-stepper-item" type="button" disabled><span><span class="oc-stepper-label">Banking</span><span class="oc-stepper-meta">3/4</span></span></button></li>
      <li><button class="oc-stepper-item" type="button"><span><span class="oc-stepper-label">Team</span><span class="oc-stepper-meta">4/4</span></span></button></li>
    </ol>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-stepper` | `ol` wrapper. Modifier: `--horizontal`. |
| `.oc-stepper-item` | Step (`button`). Modifiers: `--done`, `--active` (or `aria-current="step"`); default = upcoming (add `disabled`). |
| `.oc-stepper-label` | Step title |
| `.oc-stepper-meta` | Optional small text (e.g. 2/4) |
| `isStepEnabled` | React and Vue: `(index) => boolean`, which steps can be clicked (default `index <= current`). Blade: `'enabled'` per step. A step that cannot be opened gets `disabled`. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Stepper } from "@birdycom/omniaui-react";
<Stepper />
<!-- Vue -->
import { OcStepper } from "@birdycom/omniaui-vue";
<OcStepper />
<!-- Laravel Blade -->
<x-oc::stepper />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/stepper.json` (also in the npm package).

### React

#### `<Stepper>`

`<ol class="oc-stepper">`: done, active and upcoming steps.

| Prop | Type | Description |
| --- | --- | --- |
| `steps` _required_ | `StepperStep[]` |  |
| `current` _required_ | `number` | Index of the active step (0-based). Earlier steps are done, later ones disabled. |
| `horizontal` | `boolean` |  |
| `onStepChange` | `(index: number) => void` | Called when an enabled step is clicked. |
| `isStepEnabled` | `(index: number) => boolean` | 0.18.0: which steps can be clicked (default: the done ones and the active one, `index <= current`). Return true for a later step the visitor may already open (a wizard where the steps do not depend on each other). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLOListElement>, "onChange">`.

### Vue

#### `<OcStepper>`

Wizard step navigation. v-model = index of the active step (0-based); earlier steps are done and clickable, later steps are disabled. Classes: .oc-stepper(--horizontal), .oc-stepper-item(--done/--active), -label, -meta. isStepEnabled (0.18.0): (index) => boolean, which steps can be clicked (default: index <= current).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` _required_ | `StepperStep[]` | — |  |
| `horizontal` | `boolean` | — |  |
| `label` | `string` | — |  |
| `isStepEnabled` | `(index: number) => boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `number` | `0` |

### Blade

#### `<x-oc::stepper>`

| Prop | Default |
| --- | --- |
| `steps` | `[]` |
| `current` | `1` |
| `horizontal` | `false` |
| `label` | `null` |
| `action` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`::focus-visible`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible) | ✓ 86 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 72 | ✓ 86 | ✓ 85 (earlier ◐ 4) | ✓ 15.4 | ✓ 14.0 | ✓ 61 |
| `display: flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`gap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 7.0 | ✓ 43 |

Notes:

- display: flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.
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
| `packages/ui/snippets/stepper.html` | Copy-paste markup |
| `packages/react/src/components/Stepper.tsx` / `packages/vue/src/components/OcStepper.vue` | Wrappers |
| `resources/views/components/stepper.blade.php` | Laravel: `<x-oc::stepper>` |
