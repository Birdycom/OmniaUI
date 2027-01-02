# Time input

Source: https://omniaui.eu/ui/components/time-input (version 0.19.10)

A 24-hour time field (`HH:mm`) that looks the same in every locale. It is a short text field with a `pattern` and a `<datalist>` of suggested slots. For booking forms, the slot list shows the times as radio chips. No JavaScript; the wrappers add the colon while typing (`0930` → `09:30`). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/time-input.html`.

#### Time field with suggestions

HTML:

```html
<div class="oc-field">
  <label class="oc-field-label" for="oc-time-demo">Start time</label>
  <input class="oc-input oc-time-input" id="oc-time-demo" name="start" type="text" inputmode="numeric" placeholder="hh:mm" maxlength="5" pattern="([01][0-9]|2[0-3]):[0-5][0-9]" list="oc-time-demo-slots" value="08:30">
  <datalist id="oc-time-demo-slots">
    <option value="08:00"></option>
    <option value="08:30"></option>
    <option value="09:00"></option>
    <option value="09:30"></option>
  </datalist>
</div>
```

React:

```tsx
import { FormField, TimeInput } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [start, setStart] = useState("08:30");

  return (
    <FormField label="Start time">
      <TimeInput id="oc-time-demo" name="start" value={start} onChange={setStart} slots={["08:00", "08:30", "09:00", "09:30"]} />
    </FormField>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFormField, OcTimeInput } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const start = ref("08:30");
</script>

<template>
  <OcFormField label="Start time" for="oc-time-demo">
    <OcTimeInput id="oc-time-demo" v-model="start" name="start" :slots="['08:00', '08:30', '09:00', '09:30']" />
  </OcFormField>
</template>
```

Blade:

```blade
<x-oc::form-field label="Start time" for="oc-time-demo" name="start">
    <x-oc::time-input id="oc-time-demo" name="start" value="08:30" :slots="['08:00', '08:30', '09:00', '09:30']" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class TimeInputTimeFieldWithSuggestions extends Component
{
    #[Validate(['required', 'regex:/^([01][0-9]|2[0-3]):[0-5][0-9]$/'])]
    public string $start = '08:30';

    public function render()
    {
        return view('livewire.time-input-time-field-with-suggestions');
    }
}

{{-- resources/views/livewire/time-input-time-field-with-suggestions.blade.php --}}
<div>
    <x-oc::form-field label="Start time" for="oc-time-demo" name="start">
        <x-oc::time-input id="oc-time-demo" wire:model.blur="start" :slots="['08:00', '08:30', '09:00', '09:30']" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field">
      <label class="oc-field-label" for="oc-time-demo">Start time</label>
      <input class="oc-input oc-time-input" id="oc-time-demo" name="start" type="text" inputmode="numeric" placeholder="hh:mm" maxlength="5" pattern="([01][0-9]|2[0-3]):[0-5][0-9]" list="oc-time-demo-slots" value="08:30">
      <datalist id="oc-time-demo-slots">
        <option value="08:00"></option>
        <option value="08:30"></option>
        <option value="09:00"></option>
        <option value="09:30"></option>
      </datalist>
    </div>
    """
}
```

### Slot list

Radio chips in a grid. The checked slot is primary; a `disabled` slot is struck through (already booked). Arrow keys move between slots.

#### Time slots

HTML:

```html
<div class="oc-time-slots max-inline-size-sm" role="radiogroup" aria-label="Pick a time slot">
  <label class="oc-time-slot"><input type="radio" name="slot" value="09:00"> 09:00</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="09:30" checked> 09:30</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="10:00" disabled> 10:00</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="10:30"> 10:30</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="11:00"> 11:00</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="11:30"> 11:30</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="13:00" disabled> 13:00</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="13:30"> 13:30</label>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="oc-time-slots max-inline-size-sm" role="radiogroup" aria-label="Pick a time slot" >
      <label className="oc-time-slot"><input type="radio" name="slot" value="09:00" /> 09:00</label>
      <label className="oc-time-slot"><input type="radio" name="slot" value="09:30" defaultChecked /> 09:30</label>
      <label className="oc-time-slot"><input type="radio" name="slot" value="10:00" disabled /> 10:00</label>
      <label className="oc-time-slot"><input type="radio" name="slot" value="10:30" /> 10:30</label>
      <label className="oc-time-slot"><input type="radio" name="slot" value="11:00" /> 11:00</label>
      <label className="oc-time-slot"><input type="radio" name="slot" value="11:30" /> 11:30</label>
      <label className="oc-time-slot"><input type="radio" name="slot" value="13:00" disabled /> 13:00</label>
      <label className="oc-time-slot"><input type="radio" name="slot" value="13:30" /> 13:30</label>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="oc-time-slots max-inline-size-sm" role="radiogroup" aria-label="Pick a time slot">
    <label class="oc-time-slot"><input type="radio" name="slot" value="09:00" /> 09:00</label>
    <label class="oc-time-slot"><input type="radio" name="slot" value="09:30" checked /> 09:30</label>
    <label class="oc-time-slot"><input type="radio" name="slot" value="10:00" disabled /> 10:00</label>
    <label class="oc-time-slot"><input type="radio" name="slot" value="10:30" /> 10:30</label>
    <label class="oc-time-slot"><input type="radio" name="slot" value="11:00" /> 11:00</label>
    <label class="oc-time-slot"><input type="radio" name="slot" value="11:30" /> 11:30</label>
    <label class="oc-time-slot"><input type="radio" name="slot" value="13:00" disabled /> 13:00</label>
    <label class="oc-time-slot"><input type="radio" name="slot" value="13:30" /> 13:30</label>
  </div>
</template>
```

Blade:

```blade
<div class="oc-time-slots max-inline-size-sm" role="radiogroup" aria-label="Pick a time slot">
  <label class="oc-time-slot"><input type="radio" name="slot" value="09:00"> 09:00</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="09:30" checked> 09:30</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="10:00" disabled> 10:00</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="10:30"> 10:30</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="11:00"> 11:00</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="11:30"> 11:30</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="13:00" disabled> 13:00</label>
  <label class="oc-time-slot"><input type="radio" name="slot" value="13:30"> 13:30</label>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TimeInputTimeSlots extends Component
{
    public string $chosen = '09:30';

    /** Time => still free. */
    public array $times = [
        '09:00' => true,
        '09:30' => true,
        '10:00' => false,
        '10:30' => true,
        '11:00' => true,
        '11:30' => true,
        '13:00' => false,
        '13:30' => true,
    ];

    public function render()
    {
        return view('livewire.time-input-time-slots');
    }
}

{{-- resources/views/livewire/time-input-time-slots.blade.php --}}
<div class="oc-time-slots max-inline-size-sm" role="radiogroup" aria-label="Pick a time slot">
    @foreach ($times as $time => $free)
        <label class="oc-time-slot"><input type="radio" wire:model.live="chosen" value="{{ $time }}" @disabled(! $free)> {{ $time }}</label>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-time-slots max-inline-size-sm" role="radiogroup" aria-label="Pick a time slot">
      <label class="oc-time-slot"><input type="radio" name="slot" value="09:00"> 09:00</label>
      <label class="oc-time-slot"><input type="radio" name="slot" value="09:30" checked> 09:30</label>
      <label class="oc-time-slot"><input type="radio" name="slot" value="10:00" disabled> 10:00</label>
      <label class="oc-time-slot"><input type="radio" name="slot" value="10:30"> 10:30</label>
      <label class="oc-time-slot"><input type="radio" name="slot" value="11:00"> 11:00</label>
      <label class="oc-time-slot"><input type="radio" name="slot" value="11:30"> 11:30</label>
      <label class="oc-time-slot"><input type="radio" name="slot" value="13:00" disabled> 13:00</label>
      <label class="oc-time-slot"><input type="radio" name="slot" value="13:30"> 13:30</label>
    </div>
    """
}
```

### Time picker: slots in a popover

With `slotsPopover` the slots open in a native popover under a clock button (`.oc-time-picker`, `popovertarget`, the same way as the breadcrumb menu) instead of the browser's datalist: the same list in every browser. Picking a slot (a click, Enter or Space) fills the field and closes the popover; the arrow keys move between the slots and keep it open; typing (`0930` → `09:30`) keeps working. `selectOnFocus` (on by default with `slotsPopover`, `:select-on-focus="false"` turns it off; plain HTML: `data-oc-select-on-focus`): a click or Tab into the field selects the whole time, so you type a new one straight over it. Plain HTML and Blade: `oc-form-extras.js` puts the picked slot into the field with `input` and `change` events, so `wire:model` sees it.

#### Time picker - slots in a popover

HTML:

```html
<div class="oc-field">
  <label class="oc-field-label" for="oc-time-pick">Meeting</label>
  <div class="oc-time-picker">
    <input class="oc-input oc-time-input" id="oc-time-pick" name="meeting" type="text" inputmode="numeric" placeholder="hh:mm" maxlength="5" pattern="([01][0-9]|2[0-3]):[0-5][0-9]" value="09:00" data-oc-select-on-focus>
    <button type="button" class="oc-btn oc-btn--outline oc-btn--icon" popovertarget="oc-time-pick-slots" aria-label="Choose a time"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 20a8 8 0 0 0 8-8a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8m0-18a10 10 0 0 1 10 10a10 10 0 0 1-10 10C6.47 22 2 17.5 2 12A10 10 0 0 1 12 2m.5 5v5.25l4.5 2.67l-.75 1.23L11 13V7z"/></svg></button>
    <div class="oc-popover" id="oc-time-pick-slots" popover="auto" role="dialog" aria-label="Choose a time">
      <div class="oc-time-slots" role="radiogroup" aria-label="Choose a time">
        <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="09:00" checked>09:00</label>
        <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="09:30">09:30</label>
        <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="10:00">10:00</label>
        <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="10:30">10:30</label>
        <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="11:00">11:00</label>
        <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="11:30">11:30</label>
      </div>
    </div>
  </div>
</div>
<script type="module" src="/js/oc-form-extras.js"></script>
```

React:

```tsx
import { FormField, TimeInput } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [meeting, setMeeting] = useState("09:00");

  return (
    <FormField label="Meeting">
      <TimeInput id="oc-time-pick" name="meeting" value={meeting} onChange={setMeeting} slotsPopover slots={["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"]} />
    </FormField>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFormField, OcTimeInput } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const meeting = ref("09:00");
</script>

<template>
  <OcFormField label="Meeting" for="oc-time-pick">
    <OcTimeInput id="oc-time-pick" v-model="meeting" name="meeting" slots-popover :slots="['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']" />
  </OcFormField>
</template>
```

Blade:

```blade
<x-oc::form-field label="Meeting" for="oc-time-pick" name="meeting">
    <x-oc::time-input id="oc-time-pick" name="meeting" value="09:00" slots-popover :slots="['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']" />
</x-oc::form-field>
<script type="module" src="/js/oc-form-extras.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TimeInputSlotsPopover extends Component
{
    public string $meeting = '09:00';

    public function render()
    {
        return view('livewire.time-input-slots-popover');
    }
}

{{-- resources/views/livewire/time-input-slots-popover.blade.php --}}
<div>
    <x-oc::form-field label="Meeting" for="oc-time-pick" name="meeting">
        <x-oc::time-input id="oc-time-pick" wire:model.blur="meeting" slots-popover :slots="['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field">
      <label class="oc-field-label" for="oc-time-pick">Meeting</label>
      <div class="oc-time-picker">
        <input class="oc-input oc-time-input" id="oc-time-pick" name="meeting" type="text" inputmode="numeric" placeholder="hh:mm" maxlength="5" pattern="([01][0-9]|2[0-3]):[0-5][0-9]" value="09:00" data-oc-select-on-focus>
        <button type="button" class="oc-btn oc-btn--outline oc-btn--icon" popovertarget="oc-time-pick-slots" aria-label="Choose a time"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 20a8 8 0 0 0 8-8a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8m0-18a10 10 0 0 1 10 10a10 10 0 0 1-10 10C6.47 22 2 17.5 2 12A10 10 0 0 1 12 2m.5 5v5.25l4.5 2.67l-.75 1.23L11 13V7z"/></svg></button>
        <div class="oc-popover" id="oc-time-pick-slots" popover="auto" role="dialog" aria-label="Choose a time">
          <div class="oc-time-slots" role="radiogroup" aria-label="Choose a time">
            <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="09:00" checked>09:00</label>
            <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="09:30">09:30</label>
            <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="10:00">10:00</label>
            <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="10:30">10:30</label>
            <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="11:00">11:00</label>
            <label class="oc-time-slot"><input type="radio" name="oc-time-pick-slot" value="11:30">11:30</label>
          </div>
        </div>
      </div>
    </div>
    <script type="module" src="/js/oc-form-extras.js"></script>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-time-input.css`. Prefer the native `type="time"` picker? See [Date picker](./date-picker.md); it shows AM/PM in some locales.

| Class / attribute | Description |
| --- | --- |
| `.oc-time-input` | Add to `.oc-input`: narrow centered field; red on `:user-invalid` |
| `pattern` + `list` | `([01][0-9]\|2[0-3]):[0-5][0-9]` and the id of a `<datalist>` |
| `.oc-time-slots` | Slot grid (`role="radiogroup"`). Modifier: `--sm`. |
| `.oc-time-slot` | Label with one radio and the time text |
| `.oc-time-picker` | The field, a clock button (`.oc-btn--icon` with `popovertarget`) and the slots (`.oc-time-slots`) in a native popover (`.oc-popover`). Wrappers: `slotsPopover` / `slots-popover`, `slotsLabel` (default "Choose a time"). Plain HTML and Blade need `oc-form-extras.js` to fill the field. |
| `data-oc-select-on-focus` | 0.18.0: on the field, the whole time is selected on focus (click or Tab) so the first key types over it (`oc-form-extras.js`). Wrappers: `selectOnFocus` / `select-on-focus`, on by default with `slotsPopover`. |

## Framework wrappers

`slots` fills the datalist. The value is always `HH:mm` or an empty string.

```html
<!-- React -->
<TimeInput value={time} onChange={setTime} slots={["08:00", "08:30", "09:00"]} aria-label="Start" />
<!-- Vue -->
<OcTimeInput v-model="time" :slots="['08:00', '08:30']" aria-label="Start" />
<!-- Laravel Blade -->
<x-oc::time-input name="start" value="08:30" :slots="['08:00', '08:30']" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/time-input.json` (also in the npm package).

### React

#### `<TimeInput>`

`.oc-time-input`: 24h text field (pattern HH:mm) with optional datalist suggestions.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | "HH:mm" or "" (empty). |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `slots` | `string[]` | Suggested times shown by the browser while typing (datalist). |
| `slotsPopover` | `boolean` | 0.18.0: show `slots` in a popover under a clock button (`.oc-time-picker`: native popover, radio chips) instead of the datalist; picking one (click, Enter or Space) fills the field and closes it; the arrow keys move between slots and fill the field without closing. Typing keeps working. |
| `slotsLabel` | `string` | 0.18.0: accessible name of the clock button (default "Choose a time"). |
| `selectOnFocus` | `boolean` | 0.18.0: select the whole time when the field gets focus (a click or Tab), so the first key types a new time over it. Default: on with `slotsPopover`, off otherwise. |
| `error` | `boolean` |  |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type" | "list">`.

### Vue

#### `<OcTimeInput>`

24h time field (HH:mm). v-model: "HH:mm" or "". `slots` fills a datalist with suggestions. Same markup as packages/ui/snippets/time-input.html. JS only adds the colon ("0930" -> "09:30"). All attributes go to the input. slotsPopover (0.18.0): the slots in a popover under a clock button (.oc-time-picker: native popover, radio chips) instead of the datalist; a click, Enter or Space picks one and closes it, the arrow keys fill the field and keep it open. slotsLabel: name of the button (default "Choose a time"). selectOnFocus (0.18.0): select the whole time on focus (click or Tab) so the first key types over it; default on with slotsPopover, off otherwise.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `slots` | `string[]` | — |  |
| `error` | `boolean` | — |  |
| `placeholder` | `string` | — |  |
| `slotsPopover` | `boolean` | — |  |
| `slotsLabel` | `string` | `'Choose a time'` |  |
| `disabled` | `boolean` | — |  |
| `selectOnFocus` | `boolean` | `undefined` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `''` |

### Blade

#### `<x-oc::time-input>`

| Prop | Default |
| --- | --- |
| `id` | `null` |
| `slots` | `[]` |
| `error` | `false` |
| `slotsPopover` | `false` |
| `slotsLabel` | `'Choose a time'` |
| `selectOnFocus` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`datalist`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/datalist) | ✓ 20 | ✓ 12 | ✓ 4 | ✓ 12.1 | ✓ 9.5 | ✓ 33 | ◐ 79 | ✓ 12.2 | ✓ 2.0 | ✓ 20 |
| [`input pattern`](https://developer.mozilla.org/docs/Web/HTML/Reference/Attributes/pattern) | ✓ 4 | ✓ 12 | ✓ 4 | ✓ 5 | ✓ ≤ 12.1 | ✓ 18 | ✓ 4 | ✓ 4 | ✓ 1.0 | ✓ ≤ 12.1 |
| [`::user-invalid`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:user-invalid) | ✓ 119 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 105 | ✓ 119 | ✓ 88 (earlier ◐ 4) | ✓ 16.5 | ✓ 25.0 | ✓ 79 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- datalist, Firefox Android: partial implementation; The dropdown menu containing available options does not appear. See bug 1535985.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: datalist](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/datalist) and [MDN: pattern](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/pattern).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-time-input.css` | Styles |
| `packages/ui/snippets/time-input.html` | Copy-paste markup |
| `packages/react/src/components/TimeInput.tsx` / `packages/vue/src/components/OcTimeInput.vue` | Wrappers with auto colon |
| `resources/views/components/time-input.blade.php` | Laravel: `<x-oc::time-input>` |

### Related pages

[Date picker](./date-picker.md) · [Calendar](./calendar.md) · [Segmented control](./segmented.md)
