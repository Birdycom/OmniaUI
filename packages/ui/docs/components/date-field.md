# Date field

Source: https://omniaui.eu/ui/components/date-field (version 0.19.11)

A date picker for planning: calendar icon | line | date, and the ISO week at the end when it matters (planning, deliveries). The date is a native `<input type="date">`, so the picker, keyboard and locale come from the browser. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/date-field.html`.

### With ISO week

#### Date field

HTML:

```html
<div class="gap-1.5 flex flex-wrap align-items-end">
<div class="oc-field">
  <label class="oc-field-label" for="oc-date-delivery">Delivery date</label>
  <div class="oc-date-field">
    <span class="oc-date-field__icon"><iconify-icon icon="mdi:calendar-blank-outline" aria-hidden="true"></iconify-icon></span>
    <input class="oc-date-field__input" id="oc-date-delivery" type="date" value="2026-11-12">
    <output class="oc-date-field__week" for="oc-date-delivery"></output>
  </div>
</div>
<div class="oc-field">
  <label class="oc-field-label" for="oc-date-start">Start of works</label>
  <div class="oc-date-field">
    <span class="oc-date-field__icon"><iconify-icon icon="mdi:calendar-blank-outline" aria-hidden="true"></iconify-icon></span>
    <input class="oc-date-field__input" id="oc-date-start" type="date" value="2027-01-01">
    <output class="oc-date-field__week" for="oc-date-start" data-oc-week="Week {week} · {year}"></output>
  </div>
</div>
<div class="oc-field">
  <label class="oc-field-label" for="oc-date-plain">Without week</label>
  <div class="oc-date-field">
    <span class="oc-date-field__icon"><iconify-icon icon="mdi:calendar-blank-outline" aria-hidden="true"></iconify-icon></span>
    <input class="oc-date-field__input" id="oc-date-plain" type="date" value="2026-12-24">
    
  </div>
</div>
<div class="oc-field">
  <label class="oc-field-label" for="oc-date-small">Small</label>
  <div class="oc-date-field oc-date-field--sm">
    <span class="oc-date-field__icon"><iconify-icon icon="mdi:calendar-blank-outline" aria-hidden="true"></iconify-icon></span>
    <input class="oc-date-field__input" id="oc-date-small" type="date" value="2026-11-03">
    <output class="oc-date-field__week" for="oc-date-small"></output>
  </div>
</div>
</div>
```

React:

```tsx
import { DateField, FormField } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [delivery, setDelivery] = useState("2026-11-12");

  return (
    <div className="gap-1.5 flex flex-wrap align-items-end">
      <FormField label="Delivery date">
        <DateField id="oc-date-delivery" value={delivery} onChange={(e) => setDelivery(e.target.value)} />
      </FormField>
      <FormField label="Start of works">
        <DateField id="oc-date-start" defaultValue="2027-01-01" weekLabel="Week {week} · {year}" />
      </FormField>
      <FormField label="Without week">
        <DateField id="oc-date-plain" defaultValue="2026-12-24" week={false} />
      </FormField>
      <FormField label="Small">
        <DateField id="oc-date-small" defaultValue="2026-11-03" size="sm" />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcDateField, OcFormField } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const delivery = ref("2026-11-12");
const start = ref("2027-01-01");
const plain = ref("2026-12-24");
const small = ref("2026-11-03");
</script>

<template>
  <div class="gap-1.5 flex flex-wrap align-items-end">
    <OcFormField label="Delivery date" for="oc-date-delivery">
      <OcDateField id="oc-date-delivery" v-model="delivery" />
    </OcFormField>
    <OcFormField label="Start of works" for="oc-date-start">
      <OcDateField id="oc-date-start" v-model="start" week-label="Week {week} · {year}" />
    </OcFormField>
    <OcFormField label="Without week" for="oc-date-plain">
      <OcDateField id="oc-date-plain" v-model="plain" :week="false" />
    </OcFormField>
    <OcFormField label="Small" for="oc-date-small">
      <OcDateField id="oc-date-small" v-model="small" size="sm" />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1.5 flex flex-wrap align-items-end">
    <x-oc::form-field label="Delivery date" for="oc-date-delivery">
        <x-oc::date-field id="oc-date-delivery" name="delivery" value="2026-11-12" />
    </x-oc::form-field>
    <x-oc::form-field label="Start of works" for="oc-date-start">
        <x-oc::date-field id="oc-date-start" name="start" value="2027-01-01" week-label="Week {week} · {year}" />
    </x-oc::form-field>
    <x-oc::form-field label="Without week" for="oc-date-plain">
        <x-oc::date-field id="oc-date-plain" name="plain" value="2026-12-24" :week="false" />
    </x-oc::form-field>
    <x-oc::form-field label="Small" for="oc-date-small">
        <x-oc::date-field id="oc-date-small" name="small" value="2026-11-03" size="sm" />
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DateField extends Component
{
    public string $delivery = '2026-11-12';

    public string $start = '2027-01-01';

    public string $plain = '2026-12-24';

    public string $small = '2026-11-03';

    public function render()
    {
        return view('livewire.date-field');
    }
}

{{-- resources/views/livewire/date-field.blade.php --}}
<div class="gap-1.5 flex flex-wrap align-items-end">
    <x-oc::form-field label="Delivery date" for="oc-date-delivery">
        <x-oc::date-field id="oc-date-delivery" wire:model="delivery" :value="$delivery" />
    </x-oc::form-field>
    <x-oc::form-field label="Start of works" for="oc-date-start">
        <x-oc::date-field id="oc-date-start" wire:model="start" :value="$start" week-label="Week {week} · {year}" />
    </x-oc::form-field>
    <x-oc::form-field label="Without week" for="oc-date-plain">
        <x-oc::date-field id="oc-date-plain" wire:model="plain" :value="$plain" :week="false" />
    </x-oc::form-field>
    <x-oc::form-field label="Small" for="oc-date-small">
        <x-oc::date-field id="oc-date-small" wire:model="small" :value="$small" size="sm" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:calendar-blank-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.5 flex flex-wrap align-items-end">
    <div class="oc-field">
      <label class="oc-field-label" for="oc-date-delivery">Delivery date</label>
      <div class="oc-date-field">
        <span class="oc-date-field__icon">${my_app.icons.webicon("mdi:calendar-blank-outline")}</span>
        <input class="oc-date-field__input" id="oc-date-delivery" type="date" value="2026-11-12">
        <output class="oc-date-field__week" for="oc-date-delivery"></output>
      </div>
    </div>
    <div class="oc-field">
      <label class="oc-field-label" for="oc-date-start">Start of works</label>
      <div class="oc-date-field">
        <span class="oc-date-field__icon">${my_app.icons.webicon("mdi:calendar-blank-outline")}</span>
        <input class="oc-date-field__input" id="oc-date-start" type="date" value="2027-01-01">
        <output class="oc-date-field__week" for="oc-date-start" data-oc-week="Week {week} · {year}"></output>
      </div>
    </div>
    <div class="oc-field">
      <label class="oc-field-label" for="oc-date-plain">Without week</label>
      <div class="oc-date-field">
        <span class="oc-date-field__icon">${my_app.icons.webicon("mdi:calendar-blank-outline")}</span>
        <input class="oc-date-field__input" id="oc-date-plain" type="date" value="2026-12-24">

      </div>
    </div>
    <div class="oc-field">
      <label class="oc-field-label" for="oc-date-small">Small</label>
      <div class="oc-date-field oc-date-field--sm">
        <span class="oc-date-field__icon">${my_app.icons.webicon("mdi:calendar-blank-outline")}</span>
        <input class="oc-date-field__input" id="oc-date-small" type="date" value="2026-11-03">
        <output class="oc-date-field__week" for="oc-date-small"></output>
      </div>
    </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-date-field` | The frame around icon, input and week; focus ring on the frame. |
| `.oc-date-field__icon` | The calendar icon zone with a line after it. |
| `input.oc-date-field__input[type=date]` | The native date input (value `YYYY-MM-DD`). |
| `output.oc-date-field__week` | With `form-extras.js`: the ISO week of the date, "Week 45". Template: `data-oc-week="W{week} · {year}"`. Hidden without a date. |
| `.oc-date-field--sm` | 2rem high (also inside `.oc-density-compact`). |
| `isoWeek(date)` | Exported from `form-extras.js`: `{ week, year }` after ISO 8601 (week 1 holds the first Thursday). |

The ISO week year can differ from the calendar year: 3 January 2021 is week 53 of 2020, 30 December 2024 is week 1 of 2025.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { DateField } from "@birdycom/omniaui-react";
<DateField />
<!-- Vue -->
import { OcDateField } from "@birdycom/omniaui-vue";
<OcDateField />
<!-- Laravel Blade -->
<x-oc::date-field />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/date-field.json` (also in the npm package).

### React

#### `<DateField>`

Native date input with a calendar icon zone and the ISO week (`.oc-date-field`).

| Prop | Type | Description |
| --- | --- | --- |
| `week` | `boolean` | Show the ISO week at the end. Default true. |
| `weekLabel` | `string` | Week label template: {week} and {year}. Default "Week {week}". |
| `size` | `"md" \| "sm"` |  |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size">`.

### Vue

#### `<OcDateField>`

Native date input with a calendar icon zone and the ISO week. v-model is the YYYY-MM-DD string.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `week` | `boolean` | `true` |  |
| `weekLabel` | `string` | `'Week {week}'` |  |
| `size` | `'md' \| 'sm'` | `'md'` |  |
| `id` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `''` |

### Blade

#### `<x-oc::date-field>`

| Prop | Default |
| --- | --- |
| `name` | `null` |
| `id` | `null` |
| `value` | `null` |
| `week` | `true` |
| `weekLabel` | `'Week {week}'` |
| `size` | `'md'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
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
| `packages/ui/src/parts/forms-date-field.css` | Styles |
| `packages/ui/snippets/date-field.html` | Copy-paste markup |
| `packages/react/src/components/DateField.tsx` / `packages/vue/src/components/OcDateField.vue` | Wrappers |
| `resources/views/components/date-field.blade.php` | Laravel: `<x-oc::date-field>` |
