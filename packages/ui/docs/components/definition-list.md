# Definition list

Source: https://omniaui.eu/ui/components/definition-list (version 0.19.10)

A semantic `<dl>` in a titled panel. Two columns from 40rem, stacked below; long values wrap instead of overlapping the label. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/definition-list.html`.

#### Definition list

HTML:

```html
<div class="oc-dl-panel" role="region" aria-label="Company data">
  <h3 class="oc-dl-title">Company data found</h3>
  <p class="oc-dl-description">Retrieved from the VAT register.</p>
  <dl class="oc-dl">
    <div class="oc-dl-row"><dt class="oc-dl-term">Name</dt><dd class="oc-dl-detail">Company 1 BV</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Enterprise number</dt><dd class="oc-dl-detail">BE 0123.456.789</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Address</dt><dd class="oc-dl-detail">Main Street 1, 2000 Antwerp</dd></div>
  </dl>
  <div class="oc-dl-footer"><button class="oc-btn oc-btn--sm" type="button">Use these details</button></div>
</div>
```

React:

```tsx
import { Button, DefinitionList } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <DefinitionList
      aria-label="Company data"
      title="Company data found"
      description="Retrieved from the VAT register."
      items={[
        { term: "Name", detail: "Company 1 BV" },
        { term: "Enterprise number", detail: "BE 0123.456.789" },
        { term: "Address", detail: "Main Street 1, 2000 Antwerp" },
      ]}
      footer={<Button type="button" size="sm">Use these details</Button>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcDefinitionList } from "@birdycom/omniaui-vue";

const rows = [
  { term: "Name", detail: "Company 1 BV" },
  { term: "Enterprise number", detail: "BE 0123.456.789" },
  { term: "Address", detail: "Main Street 1, 2000 Antwerp" },
];
</script>

<template>
  <OcDefinitionList title="Company data found" description="Retrieved from the VAT register." label="Company data" :rows="rows">
    <template #footer><OcButton size="sm">Use these details</OcButton></template>
  </OcDefinitionList>
</template>
```

Blade:

```blade
<x-oc::definition-list title="Company data found" description="Retrieved from the VAT register." label="Company data" :items="[
    'Name' => 'Company 1 BV',
    'Enterprise number' => 'BE 0123.456.789',
    'Address' => 'Main Street 1, 2000 Antwerp',
]">
    <x-slot:footer>
        <x-oc::button size="sm">Use these details</x-oc::button>
    </x-slot:footer>
</x-oc::definition-list>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DefinitionList extends Component
{
    /** Found in the VAT register (term => detail). */
    public array $company = [
        'Name' => 'Company 1 BV',
        'Enterprise number' => 'BE 0123.456.789',
        'Address' => 'Main Street 1, 2000 Antwerp',
    ];

    public function useDetails(): void
    {
        $this->dispatch('company-details', details: $this->company);
    }

    public function render()
    {
        return view('livewire.definition-list');
    }
}

{{-- resources/views/livewire/definition-list.blade.php --}}
<div>
    <x-oc::definition-list title="Company data found" description="Retrieved from the VAT register." label="Company data" :items="$company">
        <x-slot:footer>
            <x-oc::button size="sm" wire:click="useDetails">Use these details</x-oc::button>
        </x-slot:footer>
    </x-oc::definition-list>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-dl-panel" role="region" aria-label="Company data">
      <h3 class="oc-dl-title">Company data found</h3>
      <p class="oc-dl-description">Retrieved from the VAT register.</p>
      <dl class="oc-dl">
        <div class="oc-dl-row"><dt class="oc-dl-term">Name</dt><dd class="oc-dl-detail">Company 1 BV</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Enterprise number</dt><dd class="oc-dl-detail">BE 0123.456.789</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Address</dt><dd class="oc-dl-detail">Main Street 1, 2000 Antwerp</dd></div>
      </dl>
      <div class="oc-dl-footer"><button class="oc-btn oc-btn--sm" type="button">Use these details</button></div>
    </div>
    """
}
```

### Glossary

`.oc-dl--glossary` on the `dl` for a term and its explanation: the term bold, the explanation normal text, and both start on the same line. Term column `--oc-dl-term-width` (30%).

#### Definition list - glossary

HTML:

```html
<div class="oc-dl-panel" role="region" aria-label="Definitions">
  <h3 class="oc-dl-title">Definitions</h3>
  <dl class="oc-dl oc-dl--glossary">
    <div class="oc-dl-row"><dt class="oc-dl-term">Service</dt><dd class="oc-dl-detail">The software and the support that Company 1 delivers under this agreement.</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Customer</dt><dd class="oc-dl-detail">The person or company that orders the service and pays the invoices.</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Personal data</dt><dd class="oc-dl-detail">Any information about a person who can be identified, directly or indirectly.</dd></div>
  </dl>
</div>
```

React:

```tsx
import { DefinitionList } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <DefinitionList
      aria-label="Definitions"
      title="Definitions"
      glossary
      items={[
        { term: "Service", detail: "The software and the support that Company 1 delivers under this agreement." },
        { term: "Customer", detail: "The person or company that orders the service and pays the invoices." },
        { term: "Personal data", detail: "Any information about a person who can be identified, directly or indirectly." },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDefinitionList } from "@birdycom/omniaui-vue";

const rows = [
  { term: "Service", detail: "The software and the support that Company 1 delivers under this agreement." },
  { term: "Customer", detail: "The person or company that orders the service and pays the invoices." },
  { term: "Personal data", detail: "Any information about a person who can be identified, directly or indirectly." },
];
</script>

<template>
  <OcDefinitionList title="Definitions" glossary :rows="rows" />
</template>
```

Blade:

```blade
<x-oc::definition-list title="Definitions" glossary :items="[
    'Service' => 'The software and the support that Company 1 delivers under this agreement.',
    'Customer' => 'The person or company that orders the service and pays the invoices.',
    'Personal data' => 'Any information about a person who can be identified, directly or indirectly.',
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DefinitionListGlossary extends Component
{
    public function render()
    {
        return view('livewire.definition-list-glossary');
    }
}

{{-- resources/views/livewire/definition-list-glossary.blade.php --}}
<div>
    <x-oc::definition-list title="Definitions" glossary :items="[
        'Service' => 'The software and the support that Company 1 delivers under this agreement.',
        'Customer' => 'The person or company that orders the service and pays the invoices.',
        'Personal data' => 'Any information about a person who can be identified, directly or indirectly.',
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-dl-panel" role="region" aria-label="Definitions">
      <h3 class="oc-dl-title">Definitions</h3>
      <dl class="oc-dl oc-dl--glossary">
        <div class="oc-dl-row"><dt class="oc-dl-term">Service</dt><dd class="oc-dl-detail">The software and the support that Company 1 delivers under this agreement.</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Customer</dt><dd class="oc-dl-detail">The person or company that orders the service and pays the invoices.</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Personal data</dt><dd class="oc-dl-detail">Any information about a person who can be identified, directly or indirectly.</dd></div>
      </dl>
    </div>
    """
}
```

### Numbered

`.oc-dl--numbered` on the `dl` puts a counter above each term: 01, 02, 03 (a CSS counter with `decimal-leading-zero`, in the muted color with tabular figures). The numbers are not in the HTML, so screen readers read the terms as they are. It works with `--glossary`, and with `--flush` on a `dl` without a panel (a list of services on a page). Start at another number with `style="counter-reset: oc-dl 4"`.

#### Definition list - numbered

HTML:

```html
<div class="oc-dl-panel" role="region" aria-label="Services">
  <h3 class="oc-dl-title">Services</h3>
  <dl class="oc-dl oc-dl--glossary oc-dl--numbered">
    <div class="oc-dl-row"><dt class="oc-dl-term">Software on demand</dt><dd class="oc-dl-detail">A web application built around the way Company 1 works, from the first sketch to the release.</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Hosting and support</dt><dd class="oc-dl-detail">Updates, backups and a person to call when something does not work.</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Training</dt><dd class="oc-dl-detail">Short sessions for the team, with a written guide to keep.</dd></div>
  </dl>
</div>
```

React:

```tsx
import { DefinitionList } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <DefinitionList
      aria-label="Services"
      title="Services"
      glossary
      numbered
      items={[
        { term: "Software on demand", detail: "A web application built around the way Company 1 works, from the first sketch to the release." },
        { term: "Hosting and support", detail: "Updates, backups and a person to call when something does not work." },
        { term: "Training", detail: "Short sessions for the team, with a written guide to keep." },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDefinitionList } from "@birdycom/omniaui-vue";

const rows = [
  { term: "Software on demand", detail: "A web application built around the way Company 1 works, from the first sketch to the release." },
  { term: "Hosting and support", detail: "Updates, backups and a person to call when something does not work." },
  { term: "Training", detail: "Short sessions for the team, with a written guide to keep." },
];
</script>

<template>
  <OcDefinitionList title="Services" glossary numbered :rows="rows" />
</template>
```

Blade:

```blade
<x-oc::definition-list title="Services" glossary numbered :items="[
    'Software on demand' => 'A web application built around the way Company 1 works, from the first sketch to the release.',
    'Hosting and support' => 'Updates, backups and a person to call when something does not work.',
    'Training' => 'Short sessions for the team, with a written guide to keep.',
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DefinitionListNumbered extends Component
{
    public function render()
    {
        return view('livewire.definition-list-numbered');
    }
}

{{-- resources/views/livewire/definition-list-numbered.blade.php --}}
<div>
    <x-oc::definition-list title="Services" glossary numbered :items="[
        'Software on demand' => 'A web application built around the way Company 1 works, from the first sketch to the release.',
        'Hosting and support' => 'Updates, backups and a person to call when something does not work.',
        'Training' => 'Short sessions for the team, with a written guide to keep.',
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-dl-panel" role="region" aria-label="Services">
      <h3 class="oc-dl-title">Services</h3>
      <dl class="oc-dl oc-dl--glossary oc-dl--numbered">
        <div class="oc-dl-row"><dt class="oc-dl-term">Software on demand</dt><dd class="oc-dl-detail">A web application built around the way Company 1 works, from the first sketch to the release.</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Hosting and support</dt><dd class="oc-dl-detail">Updates, backups and a person to call when something does not work.</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Training</dt><dd class="oc-dl-detail">Short sessions for the team, with a written guide to keep.</dd></div>
      </dl>
    </div>
    """
}
```

### Stat list

`.oc-dl--stat` turns the rows into a score or cost breakdown: label left and value right on one row (also on a phone), the values in tabular numbers, an optional sublabel (`.oc-dl-sub`) and a total row (`.oc-dl-row--total`) with a stronger line above it. It works inside a panel or on its own. Wrappers: `StatList`, `OcStatList`, `<x-oc::stat-list>`.

#### Definition list - stat list

HTML:

```html
<div class="oc-dl-panel inline-size-cap-24" role="region" aria-label="Score of Team 1">
  <h3 class="oc-dl-title">Score of Team 1</h3>
  <dl class="oc-dl oc-dl--stat">
    <div class="oc-dl-row"><dt class="oc-dl-term">Questions<span class="oc-dl-sub">12 of 15 right</span></dt><dd class="oc-dl-detail">120</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Photo tasks</dt><dd class="oc-dl-detail">85</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Time bonus<span class="oc-dl-sub">4 minutes early</span></dt><dd class="oc-dl-detail">40</dd></div>
    <div class="oc-dl-row"><dt class="oc-dl-term">Hints used</dt><dd class="oc-dl-detail">-10</dd></div>
    <div class="oc-dl-row oc-dl-row--total"><dt class="oc-dl-term">Total</dt><dd class="oc-dl-detail">235</dd></div>
  </dl>
</div>
```

React:

```tsx
import { StatList } from "@birdycom/omniaui-react";

export function TeamScore() {
  return (
    <div className="oc-dl-panel" role="region" aria-label="Score of Team 1">
      <h3 className="oc-dl-title">Score of Team 1</h3>
      <StatList
        items={[
          { label: "Questions", sublabel: "12 of 15 right", value: 120 },
          { label: "Photo tasks", value: 85 },
          { label: "Time bonus", sublabel: "4 minutes early", value: 40 },
          { label: "Hints used", value: -10 },
        ]}
        total={{ label: "Total", value: 235 }}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStatList } from "@birdycom/omniaui-vue";

const rows = [
  { label: "Questions", sublabel: "12 of 15 right", value: 120 },
  { label: "Photo tasks", value: 85 },
  { label: "Time bonus", sublabel: "4 minutes early", value: 40 },
  { label: "Hints used", value: -10 },
];
</script>

<template>
  <div class="oc-dl-panel" role="region" aria-label="Score of Team 1">
    <h3 class="oc-dl-title">Score of Team 1</h3>
    <OcStatList :items="rows" :total="{ label: 'Total', value: 235 }" />
  </div>
</template>
```

Blade:

```blade
<div class="oc-dl-panel" role="region" aria-label="Score of Team 1">
    <h3 class="oc-dl-title">Score of Team 1</h3>
    <x-oc::stat-list :items="[
        ['label' => 'Questions', 'sublabel' => '12 of 15 right', 'value' => 120],
        ['label' => 'Photo tasks', 'value' => 85],
        ['label' => 'Time bonus', 'sublabel' => '4 minutes early', 'value' => 40],
        ['label' => 'Hints used', 'value' => -10],
    ]" :total="['label' => 'Total', 'value' => 235]" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TeamScore extends Component
{
    public array $rows = [
        ['label' => 'Questions', 'sublabel' => '12 of 15 right', 'value' => 120],
        ['label' => 'Photo tasks', 'value' => 85],
        ['label' => 'Time bonus', 'sublabel' => '4 minutes early', 'value' => 40],
        ['label' => 'Hints used', 'value' => -10],
    ];

    public function render()
    {
        return view('livewire.team-score', ['total' => array_sum(array_column($this->rows, 'value'))]);
    }
}

{{-- resources/views/livewire/team-score.blade.php --}}
<div class="oc-dl-panel" role="region" aria-label="Score of Team 1">
    <h3 class="oc-dl-title">Score of Team 1</h3>
    <x-oc::stat-list :items="$rows" :total="['label' => 'Total', 'value' => $total]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-dl-panel inline-size-cap-24" role="region" aria-label="Score of Team 1">
      <h3 class="oc-dl-title">Score of Team 1</h3>
      <dl class="oc-dl oc-dl--stat">
        <div class="oc-dl-row"><dt class="oc-dl-term">Questions<span class="oc-dl-sub">12 of 15 right</span></dt><dd class="oc-dl-detail">120</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Photo tasks</dt><dd class="oc-dl-detail">85</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Time bonus<span class="oc-dl-sub">4 minutes early</span></dt><dd class="oc-dl-detail">40</dd></div>
        <div class="oc-dl-row"><dt class="oc-dl-term">Hints used</dt><dd class="oc-dl-detail">-10</dd></div>
        <div class="oc-dl-row oc-dl-row--total"><dt class="oc-dl-term">Total</dt><dd class="oc-dl-detail">235</dd></div>
      </dl>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: title, description, rows (term + detail), footer.

| Class / attribute | Description |
| --- | --- |
| `.oc-dl-panel` | Panel wrapper (`role="region"`) |
| `.oc-dl-title / -description` | Panel heading and note |
| `.oc-dl` | The `dl` |
| `.oc-dl-row` | `div` grouping one term and detail |
| `.oc-dl-term / .oc-dl-detail` | `dt` / `dd` |
| `.oc-dl-footer` | Optional footer (actions) |
| `.oc-dl--glossary` | On the `dl`: term bold in the foreground, explanation normal and muted, first lines on one line. Wrappers: `glossary` prop. |
| `.oc-dl--stat` | 0.18.0: a stat list: label and value on one row (also narrow), values in tabular numbers, aligned to the end. Wrappers: `StatList` / `OcStatList` / `<x-oc::stat-list>` with `items` and `total`. |
| `.oc-dl-sub` | 0.18.0: a small muted line under the label of a stat row. |
| `.oc-dl-row--total` | 0.18.0: the total row of a stat list: bold, a 2px line above it. |
| `.oc-dl--numbered` | On the `dl`: a counter (01, 02, ...) above each term, muted, tabular figures. Wrappers: `numbered` prop. |
| `.oc-dl--flush` | On the `dl`: no margin and no line above it, for a list without a title above it. Inside `.oc-prose` the rows keep their own spacing and the `dd` is not indented; glossary terms hyphenate (`hyphens: auto`, set `lang` on the page). |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { DefinitionList } from "@birdycom/omniaui-react";
<DefinitionList />
<!-- Vue -->
import { OcDefinitionList } from "@birdycom/omniaui-vue";
<OcDefinitionList />
<!-- Laravel Blade -->
<x-oc::definition-list />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/definition-list.json` (also in the npm package).

### React

#### `<DefinitionList>`

`<div class="oc-dl-panel" role="region">` with a `dl` of label / value rows.

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` |  |
| `description` | `ReactNode` |  |
| `items` _required_ | `DefinitionItem[]` |  |
| `footer` | `ReactNode` | Optional footer (actions). |
| `glossary` | `boolean` | Term + explanation (`.oc-dl--glossary`): the term bold, the explanation normal text. |
| `numbered` | `boolean` | A counter (01, 02, ...) above each term (`.oc-dl--numbered`). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

#### `<StatList>`

`dl.oc-dl.oc-dl--stat`: a score or cost breakdown with a total row.

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `StatListItem[]` |  |
| `total` | `StatListItem` | The total row at the end (`.oc-dl-row--total`). |

Also accepts the attributes of `HTMLAttributes<HTMLDListElement>`.

### Vue

#### `<OcDefinitionList>`

Label / value rows in a panel (dl). Pass `rows`, or put your own .oc-dl-row elements in the default slot. Slots: title, description, default (rows), footer.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `rows` | `DefinitionRow[]` | `() => []` |  |
| `label` | `string` | — |  |
| `glossary` | `boolean` | — | Term + explanation: the term bold, the explanation normal text (.oc-dl--glossary). |
| `numbered` | `boolean` | — | A counter (01, 02, ...) above each term (.oc-dl--numbered). |

| Slot |
| --- |
| `title` |
| `description` |
| `default` |
| `footer` |

#### `<OcStatList>`

Stat list (0.18.0): a score or cost breakdown, label / value rows in tabular numbers with an optional total row. Classes: dl.oc-dl.oc-dl--stat, .oc-dl-row(--total), .oc-dl-term, .oc-dl-sub, .oc-dl-detail

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` _required_ | `Item[]` | — |  |
| `total` | `Item` | — |  |

### Blade

#### `<x-oc::definition-list>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `description` | `null` |
| `items` | `[]` |
| `label` | `null` |
| `glossary` | `false` |
| `numbered` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`hyphens`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens) | ✓ 55 (earlier ◐ -webkit- 13) | ✓ 79 (earlier ◐ -webkit- 79) | ✓ 43 (earlier ◐ -moz- 6) | ✓ 17 (earlier ◐ -webkit- 5.1) | ✓ 42 (earlier ◐ -webkit- 15) | ✓ 55 (earlier ◐ -webkit- 18) | ✓ 43 (earlier ◐ -moz- 6) | ✓ 17 (earlier ◐ -webkit- 4.2) | ✓ 6.0 (earlier ◐ -webkit- 1.0) | ✓ 42 (earlier ◐ -webkit- 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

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
| `packages/ui/snippets/definition-list.html` | Copy-paste markup |
| `packages/react/src/components/DefinitionList.tsx` / `packages/vue/src/components/OcDefinitionList.vue` | Wrappers |
| `resources/views/components/definition-list.blade.php` | Laravel: `<x-oc::definition-list>` |
