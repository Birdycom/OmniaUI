# Calendar

Source: https://omniaui.eu/ui/components/calendar (version 0.19.10)

Month view markup and styling: a `table role="grid"` of day buttons with today, selected, outside-month, disabled and range states. The CSS is complete; building the grid for a month and updating `aria-selected` is your code (or the wrapper component). A native `<input type="date">` remains the no-JavaScript option. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/calendar.html`.

One month: today (14) has a soft fill, the selected day (16) is solid, the days of the months around it are faint and 1 and 2 October are disabled. Hover the days to see the hover state. The arrows and the days do nothing here: your code (or the [date picker](./date-picker.md)) builds the month and handles the clicks.

#### Calendar

HTML:

```html
<div class="oc-calendar" role="group" aria-label="October 2026">
  <div class="oc-calendar-header">
    <button class="oc-calendar-nav" type="button" aria-label="Previous month"><svg data-icon="mdi:chevron-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6l6 6z" /></svg></button>
    <h3 class="oc-calendar-title" aria-live="polite">October 2026</h3>
    <button class="oc-calendar-nav" type="button" aria-label="Next month"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z" /></svg></button>
  </div>
  <table class="oc-calendar-grid" role="grid" aria-label="October 2026">
    <thead><tr><th class="oc-calendar-weekday" scope="col" abbr="Monday">Mo</th><th class="oc-calendar-weekday" scope="col" abbr="Tuesday">Tu</th><th class="oc-calendar-weekday" scope="col" abbr="Wednesday">We</th><th class="oc-calendar-weekday" scope="col" abbr="Thursday">Th</th><th class="oc-calendar-weekday" scope="col" abbr="Friday">Fr</th><th class="oc-calendar-weekday" scope="col" abbr="Saturday">Sa</th><th class="oc-calendar-weekday" scope="col" abbr="Sunday">Su</th></tr></thead>
    <tbody>
      <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-28" tabindex="-1">28</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-29" tabindex="-1">29</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-30" tabindex="-1">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-01" disabled>1</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-02" disabled>2</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-03">3</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-04">4</button></td></tr>
      <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-05">5</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-06">6</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-07">7</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-08">8</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-09">9</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-10">10</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-11">11</button></td></tr>
      <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-12">12</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-13">13</button></td><td><button class="oc-calendar-day oc-calendar-day--today" type="button" data-date="2026-10-14" aria-current="date">14</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-15">15</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-16" aria-selected="true">16</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-17">17</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-18">18</button></td></tr>
      <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-19">19</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-20">20</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-21">21</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-22">22</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-23">23</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-24">24</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-25">25</button></td></tr>
      <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-26">26</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-27">27</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-28">28</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-29">29</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-30">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-31">31</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-01" tabindex="-1">1</button></td></tr>
      <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-02" tabindex="-1">2</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-03" tabindex="-1">3</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-04" tabindex="-1">4</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-05" tabindex="-1">5</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-06" tabindex="-1">6</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-07" tabindex="-1">7</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-08" tabindex="-1">8</button></td></tr>
    </tbody>
  </table>
</div>
```

React:

```tsx
import { Calendar } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [date, setDate] = useState("2026-10-16");

  return (
    <Calendar value={date} onChange={setDate} min="2026-10-03" today="2026-10-14" />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCalendar } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const date = ref("2026-10-16");
</script>

<template>
  <OcCalendar v-model="date" min="2026-10-03" today="2026-10-14" />
</template>
```

Blade:

```blade
<x-oc::calendar name="date" value="2026-10-16" min="2026-10-03" today="2026-10-14" />
{{-- Picking a day needs <script type="module" src="/js/oc-calendar.js"></script> --}}
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Calendar extends Component
{
    public string $date = '2026-10-16';

    public string $min = '2026-10-03';

    public function render()
    {
        return view('livewire.calendar');
    }
}

{{-- resources/views/livewire/calendar.blade.php --}}
<div>
    <x-oc::calendar name="date" :value="$date" :min="$min" today="2026-10-14" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-calendar" role="group" aria-label="October 2026">
      <div class="oc-calendar-header">
        <button class="oc-calendar-nav" type="button" aria-label="Previous month"><svg data-icon="mdi:chevron-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6l6 6z" /></svg></button>
        <h3 class="oc-calendar-title" aria-live="polite">October 2026</h3>
        <button class="oc-calendar-nav" type="button" aria-label="Next month"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z" /></svg></button>
      </div>
      <table class="oc-calendar-grid" role="grid" aria-label="October 2026">
        <thead><tr><th class="oc-calendar-weekday" scope="col" abbr="Monday">Mo</th><th class="oc-calendar-weekday" scope="col" abbr="Tuesday">Tu</th><th class="oc-calendar-weekday" scope="col" abbr="Wednesday">We</th><th class="oc-calendar-weekday" scope="col" abbr="Thursday">Th</th><th class="oc-calendar-weekday" scope="col" abbr="Friday">Fr</th><th class="oc-calendar-weekday" scope="col" abbr="Saturday">Sa</th><th class="oc-calendar-weekday" scope="col" abbr="Sunday">Su</th></tr></thead>
        <tbody>
          <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-28" tabindex="-1">28</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-29" tabindex="-1">29</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-30" tabindex="-1">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-01" disabled>1</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-02" disabled>2</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-03">3</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-04">4</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-05">5</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-06">6</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-07">7</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-08">8</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-09">9</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-10">10</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-11">11</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-12">12</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-13">13</button></td><td><button class="oc-calendar-day oc-calendar-day--today" type="button" data-date="2026-10-14" aria-current="date">14</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-15">15</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-16" aria-selected="true">16</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-17">17</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-18">18</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-19">19</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-20">20</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-21">21</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-22">22</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-23">23</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-24">24</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-25">25</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-26">26</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-27">27</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-28">28</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-29">29</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-30">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-31">31</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-01" tabindex="-1">1</button></td></tr>
          <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-02" tabindex="-1">2</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-03" tabindex="-1">3</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-04" tabindex="-1">4</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-05" tabindex="-1">5</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-06" tabindex="-1">6</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-07" tabindex="-1">7</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-08" tabindex="-1">8</button></td></tr>
        </tbody>
      </table>
    </div>
    """
}
```

### Range

Use the range modifiers on the days between two dates: here 12 to 16 October, with today (14) inside the range.

#### Range

HTML:

```html
<div class="oc-calendar" role="group" aria-label="October 2026">
  <div class="oc-calendar-header">
    <button class="oc-calendar-nav" type="button" aria-label="Previous month"><svg data-icon="mdi:chevron-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6l6 6z" /></svg></button>
    <h3 class="oc-calendar-title" aria-live="polite">October 2026</h3>
    <button class="oc-calendar-nav" type="button" aria-label="Next month"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z" /></svg></button>
  </div>
  <table class="oc-calendar-grid" role="grid" aria-label="October 2026">
    <thead><tr><th class="oc-calendar-weekday" scope="col" abbr="Monday">Mo</th><th class="oc-calendar-weekday" scope="col" abbr="Tuesday">Tu</th><th class="oc-calendar-weekday" scope="col" abbr="Wednesday">We</th><th class="oc-calendar-weekday" scope="col" abbr="Thursday">Th</th><th class="oc-calendar-weekday" scope="col" abbr="Friday">Fr</th><th class="oc-calendar-weekday" scope="col" abbr="Saturday">Sa</th><th class="oc-calendar-weekday" scope="col" abbr="Sunday">Su</th></tr></thead>
    <tbody>
      <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-28" tabindex="-1">28</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-29" tabindex="-1">29</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-30" tabindex="-1">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-01">1</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-02">2</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-03">3</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-04">4</button></td></tr>
      <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-05">5</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-06">6</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-07">7</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-08">8</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-09">9</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-10">10</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-11">11</button></td></tr>
      <tr><td><button class="oc-calendar-day oc-calendar-day--range-start" type="button" data-date="2026-10-12">12</button></td><td><button class="oc-calendar-day oc-calendar-day--range-middle" type="button" data-date="2026-10-13">13</button></td><td><button class="oc-calendar-day oc-calendar-day--today oc-calendar-day--range-middle" type="button" data-date="2026-10-14" aria-current="date">14</button></td><td><button class="oc-calendar-day oc-calendar-day--range-middle" type="button" data-date="2026-10-15">15</button></td><td><button class="oc-calendar-day oc-calendar-day--range-end" type="button" data-date="2026-10-16">16</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-17">17</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-18">18</button></td></tr>
      <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-19">19</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-20">20</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-21">21</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-22">22</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-23">23</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-24">24</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-25">25</button></td></tr>
      <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-26">26</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-27">27</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-28">28</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-29">29</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-30">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-31">31</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-01" tabindex="-1">1</button></td></tr>
      <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-02" tabindex="-1">2</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-03" tabindex="-1">3</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-04" tabindex="-1">4</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-05" tabindex="-1">5</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-06" tabindex="-1">6</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-07" tabindex="-1">7</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-08" tabindex="-1">8</button></td></tr>
    </tbody>
  </table>
</div>
```

React:

```tsx
import { Calendar } from "@birdycom/omniaui-react";
import { useState } from "react";

import type { CalendarRange } from "@birdycom/omniaui-react";

export function Example() {
  const [stay, setStay] = useState<CalendarRange>({ start: "2026-10-12", end: "2026-10-16" });

  return (
    <Calendar mode="range" range={stay} onRangeChange={setStay} today="2026-10-14" />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCalendar } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const stay = ref<{ start?: string; end?: string }>({ start: "2026-10-12", end: "2026-10-16" });
</script>

<template>
  <OcCalendar v-model:range="stay" mode="range" today="2026-10-14" />
</template>
```

Blade:

```blade
<x-oc::calendar mode="range" name="stay" start="2026-10-12" end="2026-10-16" today="2026-10-14" />
{{-- Picking a range needs <script type="module" src="/js/oc-calendar.js"></script> --}}
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CalendarRange extends Component
{
    public string $from = '2026-10-12';

    public string $to = '2026-10-16';

    public function render()
    {
        return view('livewire.calendar-range');
    }
}

{{-- resources/views/livewire/calendar-range.blade.php --}}
<div>
    <x-oc::calendar mode="range" name="stay" :start="$from" :end="$to" today="2026-10-14" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-calendar" role="group" aria-label="October 2026">
      <div class="oc-calendar-header">
        <button class="oc-calendar-nav" type="button" aria-label="Previous month"><svg data-icon="mdi:chevron-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6l6 6z" /></svg></button>
        <h3 class="oc-calendar-title" aria-live="polite">October 2026</h3>
        <button class="oc-calendar-nav" type="button" aria-label="Next month"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z" /></svg></button>
      </div>
      <table class="oc-calendar-grid" role="grid" aria-label="October 2026">
        <thead><tr><th class="oc-calendar-weekday" scope="col" abbr="Monday">Mo</th><th class="oc-calendar-weekday" scope="col" abbr="Tuesday">Tu</th><th class="oc-calendar-weekday" scope="col" abbr="Wednesday">We</th><th class="oc-calendar-weekday" scope="col" abbr="Thursday">Th</th><th class="oc-calendar-weekday" scope="col" abbr="Friday">Fr</th><th class="oc-calendar-weekday" scope="col" abbr="Saturday">Sa</th><th class="oc-calendar-weekday" scope="col" abbr="Sunday">Su</th></tr></thead>
        <tbody>
          <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-28" tabindex="-1">28</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-29" tabindex="-1">29</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-30" tabindex="-1">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-01">1</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-02">2</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-03">3</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-04">4</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-05">5</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-06">6</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-07">7</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-08">8</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-09">9</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-10">10</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-11">11</button></td></tr>
          <tr><td><button class="oc-calendar-day oc-calendar-day--range-start" type="button" data-date="2026-10-12">12</button></td><td><button class="oc-calendar-day oc-calendar-day--range-middle" type="button" data-date="2026-10-13">13</button></td><td><button class="oc-calendar-day oc-calendar-day--today oc-calendar-day--range-middle" type="button" data-date="2026-10-14" aria-current="date">14</button></td><td><button class="oc-calendar-day oc-calendar-day--range-middle" type="button" data-date="2026-10-15">15</button></td><td><button class="oc-calendar-day oc-calendar-day--range-end" type="button" data-date="2026-10-16">16</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-17">17</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-18">18</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-19">19</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-20">20</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-21">21</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-22">22</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-23">23</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-24">24</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-25">25</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-26">26</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-27">27</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-28">28</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-29">29</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-30">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-31">31</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-01" tabindex="-1">1</button></td></tr>
          <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-02" tabindex="-1">2</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-03" tabindex="-1">3</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-04" tabindex="-1">4</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-05" tabindex="-1">5</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-06" tabindex="-1">6</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-07" tabindex="-1">7</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-08" tabindex="-1">8</button></td></tr>
        </tbody>
      </table>
    </div>
    """
}
```

### Pick with a click or the keyboard

The calendar above is only the look. With `data-oc-calendar` (or `="range"`) and the small script `oc-calendar.js` a click or Enter picks a day or a range, the arrow keys move between the days, and `[data-oc-calendar-summary]` shows the choice. Click two days below. React `Calendar` and Vue `OcCalendar` do the same by themselves and also move to the next month (buttons, PageUp / PageDown, the arrow keys at the edge); Blade `<x-oc::calendar>` renders the month on the server and links to the next one.

#### Calendar - pick a range

HTML:

```html
<div class="gap-0.7 grid justify-items-start" data-oc-calendar="range">
  <div class="oc-calendar" role="group" aria-label="October 2026 (pick a range)">
    <div class="oc-calendar-header">
      <button class="oc-calendar-nav" type="button" aria-label="Previous month"><svg data-icon="mdi:chevron-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6l6 6z"/></svg></button>
      <h3 class="oc-calendar-title" aria-live="polite">October 2026</h3>
      <button class="oc-calendar-nav" type="button" aria-label="Next month"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg></button>
    </div>
    <table class="oc-calendar-grid" role="grid" aria-label="October 2026">
      <thead><tr><th class="oc-calendar-weekday" scope="col" abbr="Monday">Mo</th><th class="oc-calendar-weekday" scope="col" abbr="Tuesday">Tu</th><th class="oc-calendar-weekday" scope="col" abbr="Wednesday">We</th><th class="oc-calendar-weekday" scope="col" abbr="Thursday">Th</th><th class="oc-calendar-weekday" scope="col" abbr="Friday">Fr</th><th class="oc-calendar-weekday" scope="col" abbr="Saturday">Sa</th><th class="oc-calendar-weekday" scope="col" abbr="Sunday">Su</th></tr></thead>
      <tbody>
        <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-28" tabindex="-1">28</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-29" tabindex="-1">29</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-30" tabindex="-1">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-01">1</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-02">2</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-03">3</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-04">4</button></td></tr>
        <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-05">5</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-06">6</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-07">7</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-08">8</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-09">9</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-10">10</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-11">11</button></td></tr>
        <tr><td><button class="oc-calendar-day oc-calendar-day--range-start" type="button" data-date="2026-10-12">12</button></td><td><button class="oc-calendar-day oc-calendar-day--range-middle" type="button" data-date="2026-10-13">13</button></td><td><button class="oc-calendar-day oc-calendar-day--today oc-calendar-day--range-middle" type="button" data-date="2026-10-14" aria-current="date">14</button></td><td><button class="oc-calendar-day oc-calendar-day--range-middle" type="button" data-date="2026-10-15">15</button></td><td><button class="oc-calendar-day oc-calendar-day--range-end" type="button" data-date="2026-10-16">16</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-17">17</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-18">18</button></td></tr>
        <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-19">19</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-20">20</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-21">21</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-22">22</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-23">23</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-24">24</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-25">25</button></td></tr>
        <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-26">26</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-27">27</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-28">28</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-29">29</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-30">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-31">31</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-01" tabindex="-1">1</button></td></tr>
        <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-02" tabindex="-1">2</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-03" tabindex="-1">3</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-04" tabindex="-1">4</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-05" tabindex="-1">5</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-06" tabindex="-1">6</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-07" tabindex="-1">7</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-08" tabindex="-1">8</button></td></tr>
      </tbody>
    </table>
  </div>
  <p class="m-0">Your trip: <b data-oc-calendar-summary data-format="long" data-template="{start} – {end} ({days} days)">pick two days</b></p>
</div>
<script type="module" src="/js/oc-calendar.js"></script>
```

React:

```tsx
<Calendar value={date} onChange={setDate} min={today} />
<Calendar mode="range" range={stay} onRangeChange={setStay} isDisabled={(d) => fullDays.includes(d)} />
```

Vue:

```vue
<OcCalendar v-model="date" :min="today" />
<OcCalendar mode="range" v-model:range="stay" v-model:month="month" />
```

Blade:

```blade
<x-oc::calendar :value="$date" name="date" :min="now()->toDateString()" />
<x-oc::calendar mode="range" :start="$stay->from" :end="$stay->to" name="stay" />
{{-- + <script type="module" src="/js/oc-calendar.js"></script> --}}
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CalendarPickARange extends Component
{
    public ?string $from = '2026-10-12';

    public ?string $to = '2026-10-16';

    public function render()
    {
        return view('livewire.calendar-pick-a-range');
    }
}

{{-- resources/views/livewire/calendar-pick-a-range.blade.php --}}
<div class="gap-0.7 grid justify-items-start" data-oc-calendar="range">
    <x-oc::calendar mode="range" name="trip" :start="$from" :end="$to" aria-label="October 2026 (pick a range)" />
    <p class="m-0">Your trip: <b data-oc-calendar-summary data-format="long" data-template="{start} – {end} ({days} days)">pick two days</b></p>
    {{-- Load once in your layout: <script type="module" src="/js/oc-calendar.js"></script> --}}
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid justify-items-start" data-oc-calendar="range">
      <div class="oc-calendar" role="group" aria-label="October 2026 (pick a range)">
        <div class="oc-calendar-header">
          <button class="oc-calendar-nav" type="button" aria-label="Previous month"><svg data-icon="mdi:chevron-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6l6 6z"/></svg></button>
          <h3 class="oc-calendar-title" aria-live="polite">October 2026</h3>
          <button class="oc-calendar-nav" type="button" aria-label="Next month"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg></button>
        </div>
        <table class="oc-calendar-grid" role="grid" aria-label="October 2026">
          <thead><tr><th class="oc-calendar-weekday" scope="col" abbr="Monday">Mo</th><th class="oc-calendar-weekday" scope="col" abbr="Tuesday">Tu</th><th class="oc-calendar-weekday" scope="col" abbr="Wednesday">We</th><th class="oc-calendar-weekday" scope="col" abbr="Thursday">Th</th><th class="oc-calendar-weekday" scope="col" abbr="Friday">Fr</th><th class="oc-calendar-weekday" scope="col" abbr="Saturday">Sa</th><th class="oc-calendar-weekday" scope="col" abbr="Sunday">Su</th></tr></thead>
          <tbody>
            <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-28" tabindex="-1">28</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-29" tabindex="-1">29</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-09-30" tabindex="-1">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-01">1</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-02">2</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-03">3</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-04">4</button></td></tr>
            <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-05">5</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-06">6</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-07">7</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-08">8</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-09">9</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-10">10</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-11">11</button></td></tr>
            <tr><td><button class="oc-calendar-day oc-calendar-day--range-start" type="button" data-date="2026-10-12">12</button></td><td><button class="oc-calendar-day oc-calendar-day--range-middle" type="button" data-date="2026-10-13">13</button></td><td><button class="oc-calendar-day oc-calendar-day--today oc-calendar-day--range-middle" type="button" data-date="2026-10-14" aria-current="date">14</button></td><td><button class="oc-calendar-day oc-calendar-day--range-middle" type="button" data-date="2026-10-15">15</button></td><td><button class="oc-calendar-day oc-calendar-day--range-end" type="button" data-date="2026-10-16">16</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-17">17</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-18">18</button></td></tr>
            <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-19">19</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-20">20</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-21">21</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-22">22</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-23">23</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-24">24</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-25">25</button></td></tr>
            <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-26">26</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-27">27</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-28">28</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-29">29</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-30">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-31">31</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-01" tabindex="-1">1</button></td></tr>
            <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-02" tabindex="-1">2</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-03" tabindex="-1">3</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-04" tabindex="-1">4</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-05" tabindex="-1">5</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-06" tabindex="-1">6</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-07" tabindex="-1">7</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-08" tabindex="-1">8</button></td></tr>
          </tbody>
        </table>
      </div>
      <p class="m-0">Your trip: <b data-oc-calendar-summary data-format="long" data-template="{start} – {end} ({days} days)">pick two days</b></p>
    </div>
    <script type="module" src="/js/oc-calendar.js"></script>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `[data-oc-calendar]` (+ `="range"`) | Turns on `oc-calendar.js` (v0.17.0, `npx omniaui copy-js calendar`): a click or Enter picks a day or a range (over two months too), the arrow keys move between the days. `[data-oc-calendar-summary]` (`data-format` short / long / full, `data-template` with {date} {start} {end} {days}) shows the choice, `input[data-oc-calendar-value]` holds it for a form, `[data-oc-calendar-days="1"]` is a preset (tomorrow). Event: `oc-calendar-change`. The Pro calendar blocks use it. |
| `.oc-calendar` | Container |
| `.oc-calendar-header / -title / -nav` | Month header |
| `.oc-calendar-grid / -weekday` | Table and weekday headers |
| `.oc-calendar-day` | Day button |
| `.oc-calendar-day--today` + `aria-current="date"` | Today: a soft fill |
| `aria-selected="true"` | The selected day: filled with the primary color |
| `.oc-calendar-day--outside` | Days of the month before or after: faint, with `tabindex="-1"` |
| `disabled` | A day that cannot be picked: dimmed, no hover |
| `.oc-calendar-day--range-start / --range-middle / --range-end` | The days of a range: solid ends, a band in between |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `--oc-calendar-cell` | Cell size (custom property, 2.25rem) |
| `font-variant-numeric` | Tabular day numbers |

### Anatomy

- **Header**previous and next buttons around a live title (`aria-live="polite"`).
- **Grid**a real table: weekday headers with`abbr`, six rows of seven cells (leading and trailing days in`--outside`).
- **Day**a button; selection is expressed with`aria-selected`and today with`aria-current="date"`, which also drive the styling.

### Accessibility and keyboard

### Accessibility

- Use`role="grid"`with one tab stop and roving`tabindex`in your script; arrow keys move by day and week,PageUp/PageDownby month.
- Day buttons need a full accessible date when it is not obvious (`aria-label="Friday, 16 October 2026"`).
- Do not rely on color alone: selected days also change weight and shape.

### Keyboard

- ←→day,↑↓week,PageUp/PageDownmonth,Home/Endweek start and end,Enter/Spaceselect (script).

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Calendar } from "@birdycom/omniaui-react";
<Calendar />
<!-- Vue -->
import { OcCalendar } from "@birdycom/omniaui-vue";
<OcCalendar />
<!-- Laravel Blade -->
<x-oc::calendar />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/calendar.json` (also in the npm package).

### React

#### `<Calendar>`

`.oc-calendar`: a month to pick a day or a range from, with the keyboard too.

| Prop | Type | Description |
| --- | --- | --- |
| `mode` | `"single" \| "range"` | "single" (default): one day. "range": a start and an end day. |
| `value` | `string` | The picked day ("2026-10-20"), single mode. |
| `defaultValue` | `string` |  |
| `onChange` | `(date: string) => void` |  |
| `range` | `CalendarRange` | The picked range, range mode. |
| `defaultRange` | `CalendarRange` |  |
| `onRangeChange` | `(range: CalendarRange) => void` |  |
| `month` | `string` | The month shown ("2026-10"); default: the month of the value, else of today. |
| `defaultMonth` | `string` |  |
| `onMonthChange` | `(month: string) => void` |  |
| `min` | `string` | First and last day that can be picked. |
| `max` | `string` |  |
| `isDisabled` | `(date: string) => boolean` | Days that cannot be picked (a holiday, a full day). |
| `today` | `string` | Today ("2026-10-14"); default: the real today. |
| `locale` | `string` | Language of the month and day names (default: the page). |
| `weekStart` | `0 \| 1` | 1 = Monday first (default), 0 = Sunday first. |
| `labels` | `{ previous?: string; next?: string }` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcCalendar>`

The CSS calendar (.oc-calendar) as a component (0.17.0). mode 'single' (v-model: '2026-10-20') or 'range' (v-model:range: { start, end }); v-model:month ('2026-10'); min, max, isDisabled(date); today; locale; weekStart (1 = Monday). Arrow keys move a day or a week (into the next month too), Home / End the week, PageUp / PageDown a month. 0.18.1: v-model, range, today, month, min and max only count as a real '2026-10-20' / '2026-10' (anything else is ignored, today falls back to the real today); locale 'nl_BE' works as 'nl-BE', a bad locale falls back to English.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'single' \| 'range'` | `'single'` |  |
| `min` | `string` | — |  |
| `max` | `string` | — |  |
| `isDisabled` | `(date: string) => boolean` | — |  |
| `today` | `string` | — |  |
| `locale` | `string` | — |  |
| `weekStart` | `0 \| 1` | `1` |  |
| `labels` | `{ previous?: string; next?: string }` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string \| undefined` | — |
| `v-model:range` | `CalendarRange` | `() => ({})` |
| `v-model:month` | `string \| undefined` | — |

### Blade

#### `<x-oc::calendar>`

| Prop | Default |
| --- | --- |
| `month` | `null` |
| `value` | `null` |
| `start` | `null` |
| `end` | `null` |
| `mode` | `'single'` |
| `min` | `null` |
| `max` | `null` |
| `today` | `null` |
| `name` | `null` |
| `nav` | `true` |
| `locale` | `null` |
| `prevMonth` | `null` |
| `nextMonth` | `null` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-calendar-change` | calendar |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`font-variant-numeric`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-numeric) | ✓ 52 | ✓ 79 | ✓ 34 | ✓ 9.1 | ✓ 39 | ✓ 52 | ✓ 34 | ✓ 9.3 | ✓ 6.0 | ✓ 41 |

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
| `packages/ui/snippets/calendar.html` | Copy-paste markup |
| `packages/react/src/components/Calendar.tsx` / `packages/vue/src/components/OcCalendar.vue` | Wrappers |
| `resources/views/components/calendar.blade.php` | Laravel: `<x-oc::calendar>` |
