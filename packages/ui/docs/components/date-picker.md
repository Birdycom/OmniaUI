# Date picker

Source: https://omniaui.eu/ui/components/date-picker (version 0.19.11)

A button that opens a calendar in a popover and shows the chosen date. Zero-JavaScript alternative: a native date input with the themed `.oc-input`. The popover gives top layer, light dismiss and Esc; the date logic is yours. The demo includes a small script that renders the month, steps months, picks a day and handles the calendar keys. [All components](../components.md).

## Examples

HTML and CSS, plus a small script that runs the calendar. The markup is also available as the snippet `packages/ui/snippets/date-picker.html`.

### As a React, Vue and Blade component

#### Date picker

HTML:

```html
<div class="gap-1 flex flex-wrap align-items-center">
  <button class="oc-btn oc-btn--outline oc-date-picker-trigger" type="button" popovertarget="oc-dp-pop" aria-haspopup="dialog">
    <span>16 October 2026</span> <svg data-icon="mdi:calendar-blank-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.11 0 2-.89 2-2V5a2 2 0 0 0-2-2m0 16H5V9h14zm0-12H5V5h14z" /></svg>
  </button>
  <div class="oc-popover oc-popover--calendar" id="oc-dp-pop" popover="">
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
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-12">12</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-13">13</button></td><td><button class="oc-calendar-day oc-calendar-day--today" type="button" data-date="2026-10-14" aria-current="date">14</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-15">15</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-16" aria-selected="true">16</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-17">17</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-18">18</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-19">19</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-20">20</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-21">21</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-22">22</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-23">23</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-24">24</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-25">25</button></td></tr>
          <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-26">26</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-27">27</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-28">28</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-29">29</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-30">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-31">31</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-01" tabindex="-1">1</button></td></tr>
          <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-02" tabindex="-1">2</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-03" tabindex="-1">3</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-04" tabindex="-1">4</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-05" tabindex="-1">5</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-06" tabindex="-1">6</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-07" tabindex="-1">7</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-08" tabindex="-1">8</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <input class="oc-input" type="date" value="2026-10-16" aria-label="Date (native)">
</div>
<script>
// Date picker demo: renders the month in the popover, steps months, picks a day (updates the trigger, closes the popover)
// and handles the calendar keys. Fires "oc-datepicker-change" ({ value: "YYYY-MM-DD" }) on the trigger.
((init) => (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init()))(() => {
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const addMonths = (d, n) => {
    const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
    return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate()));
  };
  const long = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const month = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
  const numeric = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });

  for (const trigger of document.querySelectorAll(".oc-date-picker-trigger[popovertarget]")) {
    const pop = document.getElementById(trigger.getAttribute("popovertarget"));
    const cal = pop && pop.querySelector(".oc-calendar");
    if (!cal) continue;
    const label = trigger.querySelector("span");
    const title = cal.querySelector(".oc-calendar-title");
    const grid = cal.querySelector(".oc-calendar-grid");
    const body = grid.tBodies[0];
    const [prev, next] = cal.querySelectorAll(".oc-calendar-nav");
    const initial = body.querySelector('[aria-selected="true"]');
    let selected = initial ? parse(initial.dataset.date) : null;
    let active = selected || new Date();

    const render = (focus) => {
      const today = iso(new Date());
      const first = new Date(active.getFullYear(), active.getMonth(), 1);
      let day = addDays(first, -((first.getDay() + 6) % 7));
      const rows = [];
      for (let w = 0; w < 6; w++) {
        const cells = [];
        for (let i = 0; i < 7; i++, day = addDays(day, 1)) {
          const key = iso(day);
          const cls = ["oc-calendar-day"];
          if (day.getMonth() !== active.getMonth()) cls.push("oc-calendar-day--outside");
          if (key === today) cls.push("oc-calendar-day--today");
          cells.push(`<td><button class="${cls.join(" ")}" type="button" data-date="${key}" tabindex="${key === iso(active) ? 0 : -1}"`
            + `${key === today ? ' aria-current="date"' : ""}${selected && key === iso(selected) ? ' aria-selected="true"' : ""}`
            + ` aria-label="${long.format(day)}">${day.getDate()}</button></td>`);
        }
        rows.push(`<tr>${cells.join("")}</tr>`);
      }
      body.innerHTML = rows.join("");
      const name = month.format(active);
      title.textContent = name;
      cal.setAttribute("aria-label", name);
      grid.setAttribute("aria-label", name);
      if (focus) body.querySelector('[tabindex="0"]').focus();
    };

    const pick = (date) => {
      selected = active = date;
      label.textContent = (trigger.hasAttribute("data-numeric") ? numeric : long).format(date);
      trigger.removeAttribute("data-empty");
      render(false);
      pop.hidePopover();
      trigger.focus();
      trigger.dispatchEvent(new CustomEvent("oc-datepicker-change", { bubbles: true, detail: { value: iso(date) } }));
    };

    pop.addEventListener("toggle", (e) => {
      if (e.newState !== "open") return;
      active = selected || new Date();
      render(true);
    });
    prev.addEventListener("click", () => { active = addMonths(active, -1); render(false); });
    next.addEventListener("click", () => { active = addMonths(active, 1); render(false); });
    body.addEventListener("click", (e) => {
      const btn = e.target.closest(".oc-calendar-day");
      if (btn) pick(parse(btn.dataset.date));
    });
    body.addEventListener("keydown", (e) => {
      const steps = {
        ArrowLeft: (d) => addDays(d, -1), ArrowRight: (d) => addDays(d, 1),
        ArrowUp: (d) => addDays(d, -7), ArrowDown: (d) => addDays(d, 7),
        PageUp: (d) => addMonths(d, -1), PageDown: (d) => addMonths(d, 1),
        Home: (d) => addDays(d, -((d.getDay() + 6) % 7)), End: (d) => addDays(d, 6 - ((d.getDay() + 6) % 7)),
      };
      if (!steps[e.key]) return;
      e.preventDefault();
      active = steps[e.key](active);
      render(true);
    });
  }
});
</script>
```

React:

```tsx
import { useState } from "react";
import { DatePicker, Input } from "@birdycom/omniaui-react";

export function Example() {
  const [date, setDate] = useState("2026-10-16");
  return (
    <div className="gap-1 flex flex-wrap align-items-center">
      {/* Trigger + calendar in a popover; a pick closes it */}
      <DatePicker value={date} onChange={setDate} locale="en-GB" />
      <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date (native)" />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcDatePicker, OcInput } from "@birdycom/omniaui-vue";

const date = ref<string | undefined>("2026-10-16");
</script>

<template>
  <div class="gap-1 flex flex-wrap align-items-center">
    <!-- Trigger + calendar in a popover; a pick closes it -->
    <OcDatePicker v-model="date" locale="en-GB" />
    <OcInput v-model="date" type="date" aria-label="Date (native)" />
  </div>
</template>
```

Blade:

```blade
{{-- the calendar is rendered on the server; picking and the keys come from oc-calendar.js (npx omniaui copy-js calendar) --}}
<div class="gap-1 flex flex-wrap align-items-center">
    <x-oc::date-picker name="date" value="2026-10-16" locale="en" />
    <x-oc::input type="date" name="date_native" value="2026-10-16" aria-label="Date (native)" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DeliveryDate extends Component
{
    public string $date = '2026-10-16';

    public function render()
    {
        return view('livewire.delivery-date');
    }
}

{{-- resources/views/livewire/delivery-date.blade.php --}}
<div class="gap-1 flex flex-wrap align-items-center">
    {{-- the calendar writes the pick to its hidden input: wire:ignore keeps the picker as it is between requests --}}
    <div wire:ignore x-on:change="$wire.set('date', $event.target.value)">
        <x-oc::date-picker name="date" :value="$date" :nav="false" />
    </div>
    <x-oc::input type="date" wire:model.live="date" aria-label="Date (native)" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 flex flex-wrap align-items-center">
      <button class="oc-btn oc-btn--outline oc-date-picker-trigger" type="button" popovertarget="oc-dp-pop" aria-haspopup="dialog">
        <span>16 October 2026</span> <svg data-icon="mdi:calendar-blank-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.11 0 2-.89 2-2V5a2 2 0 0 0-2-2m0 16H5V9h14zm0-12H5V5h14z" /></svg>
      </button>
      <div class="oc-popover oc-popover--calendar" id="oc-dp-pop" popover="">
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
              <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-12">12</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-13">13</button></td><td><button class="oc-calendar-day oc-calendar-day--today" type="button" data-date="2026-10-14" aria-current="date">14</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-15">15</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-16" aria-selected="true">16</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-17">17</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-18">18</button></td></tr>
              <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-19">19</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-20">20</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-21">21</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-22">22</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-23">23</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-24">24</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-25">25</button></td></tr>
              <tr><td><button class="oc-calendar-day" type="button" data-date="2026-10-26">26</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-27">27</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-28">28</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-29">29</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-30">30</button></td><td><button class="oc-calendar-day" type="button" data-date="2026-10-31">31</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-01" tabindex="-1">1</button></td></tr>
              <tr><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-02" tabindex="-1">2</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-03" tabindex="-1">3</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-04" tabindex="-1">4</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-05" tabindex="-1">5</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-06" tabindex="-1">6</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-07" tabindex="-1">7</button></td><td><button class="oc-calendar-day oc-calendar-day--outside" type="button" data-date="2026-11-08" tabindex="-1">8</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <input class="oc-input" type="date" value="2026-10-16" aria-label="Date (native)">
    </div>
    <script>
    // Date picker demo: renders the month in the popover, steps months, picks a day (updates the trigger, closes the popover)
    // and handles the calendar keys. Fires "oc-datepicker-change" ({ value: "YYYY-MM-DD" }) on the trigger.
    ((init) => (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init()))(() => {
      const pad = (n) => String(n).padStart(2, "0");
      const iso = (d) => `$${d.getFullYear()}-$${pad(d.getMonth() + 1)}-$${pad(d.getDate())}`;
      const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
      const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
      const addMonths = (d, n) => {
        const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
        return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate()));
      };
      const long = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });
      const month = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
      const numeric = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });

      for (const trigger of document.querySelectorAll(".oc-date-picker-trigger[popovertarget]")) {
        const pop = document.getElementById(trigger.getAttribute("popovertarget"));
        const cal = pop && pop.querySelector(".oc-calendar");
        if (!cal) continue;
        const label = trigger.querySelector("span");
        const title = cal.querySelector(".oc-calendar-title");
        const grid = cal.querySelector(".oc-calendar-grid");
        const body = grid.tBodies[0];
        const [prev, next] = cal.querySelectorAll(".oc-calendar-nav");
        const initial = body.querySelector('[aria-selected="true"]');
        let selected = initial ? parse(initial.dataset.date) : null;
        let active = selected || new Date();

        const render = (focus) => {
          const today = iso(new Date());
          const first = new Date(active.getFullYear(), active.getMonth(), 1);
          let day = addDays(first, -((first.getDay() + 6) % 7));
          const rows = [];
          for (let w = 0; w < 6; w++) {
            const cells = [];
            for (let i = 0; i < 7; i++, day = addDays(day, 1)) {
              const key = iso(day);
              const cls = ["oc-calendar-day"];
              if (day.getMonth() !== active.getMonth()) cls.push("oc-calendar-day--outside");
              if (key === today) cls.push("oc-calendar-day--today");
              cells.push(`<td><button class="$${cls.join(" ")}" type="button" data-date="$${key}" tabindex="$${key === iso(active) ? 0 : -1}"`
                + `$${key === today ? ' aria-current="date"' : ""}$${selected && key === iso(selected) ? ' aria-selected="true"' : ""}`
                + ` aria-label="$${long.format(day)}">$${day.getDate()}</button></td>`);
            }
            rows.push(`<tr>$${cells.join("")}</tr>`);
          }
          body.innerHTML = rows.join("");
          const name = month.format(active);
          title.textContent = name;
          cal.setAttribute("aria-label", name);
          grid.setAttribute("aria-label", name);
          if (focus) body.querySelector('[tabindex="0"]').focus();
        };

        const pick = (date) => {
          selected = active = date;
          label.textContent = (trigger.hasAttribute("data-numeric") ? numeric : long).format(date);
          trigger.removeAttribute("data-empty");
          render(false);
          pop.hidePopover();
          trigger.focus();
          trigger.dispatchEvent(new CustomEvent("oc-datepicker-change", { bubbles: true, detail: { value: iso(date) } }));
        };

        pop.addEventListener("toggle", (e) => {
          if (e.newState !== "open") return;
          active = selected || new Date();
          render(true);
        });
        prev.addEventListener("click", () => { active = addMonths(active, -1); render(false); });
        next.addEventListener("click", () => { active = addMonths(active, 1); render(false); });
        body.addEventListener("click", (e) => {
          const btn = e.target.closest(".oc-calendar-day");
          if (btn) pick(parse(btn.dataset.date));
        });
        body.addEventListener("keydown", (e) => {
          const steps = {
            ArrowLeft: (d) => addDays(d, -1), ArrowRight: (d) => addDays(d, 1),
            ArrowUp: (d) => addDays(d, -7), ArrowDown: (d) => addDays(d, 7),
            PageUp: (d) => addMonths(d, -1), PageDown: (d) => addMonths(d, 1),
            Home: (d) => addDays(d, -((d.getDay() + 6) % 7)), End: (d) => addDays(d, 6 - ((d.getDay() + 6) % 7)),
          };
          if (!steps[e.key]) return;
          e.preventDefault();
          active = steps[e.key](active);
          render(true);
        });
      }
    });
    </script>
    """
}
```

### Day, month, year in every language

A native `type="date"` shows the date in the browser language: 12/31/2026 in an English browser. `numeric` always writes it day first (`nl` becomes 31/12/2026, `en` becomes 31/12/2026 too); a language with a region (`en-US`) stays as it is. The value that goes into the form stays `2026-12-31`.

#### Date picker - numeric

HTML:

```html
<div class="gap-1 flex flex-wrap align-items-center">
  <button class="oc-btn oc-btn--outline oc-date-picker-trigger" type="button" popovertarget="oc-dp-pop-numeric" aria-haspopup="dialog" data-numeric>
    <span>31/12/2026</span> <svg data-icon="mdi:calendar-blank-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.11 0 2-.89 2-2V5a2 2 0 0 0-2-2m0 16H5V9h14zm0-12H5V5h14z"/></svg>
  </button>
  <div class="oc-popover oc-popover--calendar" id="oc-dp-pop-numeric" popover="">
    <div class="oc-calendar" role="group" aria-label="December 2026">
      <div class="oc-calendar-header">
        <button class="oc-calendar-nav" type="button" aria-label="Previous month"><svg data-icon="mdi:chevron-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6l6 6z"/></svg></button>
        <h3 class="oc-calendar-title" aria-live="polite">December 2026</h3>
        <button class="oc-calendar-nav" type="button" aria-label="Next month"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg></button>
      </div>
      <table class="oc-calendar-grid" role="grid" aria-label="December 2026">
        <thead><tr><th class="oc-calendar-weekday" scope="col" abbr="Monday">Mo</th><th class="oc-calendar-weekday" scope="col" abbr="Tuesday">Tu</th><th class="oc-calendar-weekday" scope="col" abbr="Wednesday">We</th><th class="oc-calendar-weekday" scope="col" abbr="Thursday">Th</th><th class="oc-calendar-weekday" scope="col" abbr="Friday">Fr</th><th class="oc-calendar-weekday" scope="col" abbr="Saturday">Sa</th><th class="oc-calendar-weekday" scope="col" abbr="Sunday">Su</th></tr></thead>
        <tbody><tr><td><button class="oc-calendar-day" type="button" data-date="2026-12-31" aria-selected="true">31</button></td></tr></tbody>
      </table>
    </div>
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { DatePicker } from "@birdycom/omniaui-react";

export function Example() {
  const [date, setDate] = useState("2026-12-31");
  return <DatePicker numeric locale="nl" value={date} onChange={setDate} name="date" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcDatePicker } from '@birdycom/omniaui-vue'

const date = ref('2026-12-31')
</script>

<template>
  <OcDatePicker v-model="date" numeric locale="nl" name="date" />
</template>
```

Blade:

```blade
<x-oc::date-picker numeric locale="nl" name="date" value="2026-12-31" />
<script type="module" src="/js/oc-calendar.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceDate extends Component
{
    public string $date = '2026-12-31';

    public function render()
    {
        return view('livewire.invoice-date');
    }
}

{{-- resources/views/livewire/invoice-date.blade.php --}}
<div wire:ignore x-on:change="$wire.set('date', $event.target.value)">
    <x-oc::date-picker numeric locale="nl" name="date" :value="$date" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 flex flex-wrap align-items-center">
      <button class="oc-btn oc-btn--outline oc-date-picker-trigger" type="button" popovertarget="oc-dp-pop-numeric" aria-haspopup="dialog" data-numeric>
        <span>31/12/2026</span> <svg data-icon="mdi:calendar-blank-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.11 0 2-.89 2-2V5a2 2 0 0 0-2-2m0 16H5V9h14zm0-12H5V5h14z"/></svg>
      </button>
      <div class="oc-popover oc-popover--calendar" id="oc-dp-pop-numeric" popover="">
        <div class="oc-calendar" role="group" aria-label="December 2026">
          <div class="oc-calendar-header">
            <button class="oc-calendar-nav" type="button" aria-label="Previous month"><svg data-icon="mdi:chevron-left" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M15.41 16.58L10.83 12l4.58-4.59L14 6l-6 6l6 6z"/></svg></button>
            <h3 class="oc-calendar-title" aria-live="polite">December 2026</h3>
            <button class="oc-calendar-nav" type="button" aria-label="Next month"><svg data-icon="mdi:chevron-right" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg></button>
          </div>
          <table class="oc-calendar-grid" role="grid" aria-label="December 2026">
            <thead><tr><th class="oc-calendar-weekday" scope="col" abbr="Monday">Mo</th><th class="oc-calendar-weekday" scope="col" abbr="Tuesday">Tu</th><th class="oc-calendar-weekday" scope="col" abbr="Wednesday">We</th><th class="oc-calendar-weekday" scope="col" abbr="Thursday">Th</th><th class="oc-calendar-weekday" scope="col" abbr="Friday">Fr</th><th class="oc-calendar-weekday" scope="col" abbr="Saturday">Sa</th><th class="oc-calendar-weekday" scope="col" abbr="Sunday">Su</th></tr></thead>
            <tbody><tr><td><button class="oc-calendar-day" type="button" data-date="2026-12-31" aria-selected="true">31</button></td></tr></tbody>
          </table>
        </div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-date-picker-trigger` | Button that spans the value and an icon |
| `.oc-popover--calendar` | Popover without padding or border |
| `input.oc-input[type=date]` | Native alternative |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `color-scheme` | Themes the native picker |
| `position-area` | Popover opens below the trigger |

### Anatomy

- **Trigger**an outline button; show the selected date (or a placeholder with`data-empty`). The components draw the built-in webicon`mdi:calendar`after it, no extra setup.
- **Panel**the popover component with`--calendar`, so the calendar is the panel.
- **Native option**`input[type=date]`uses the platform picker; it inherits`color-scheme`, so text and picker follow the page theme.

### Accessibility and keyboard

### Accessibility

- The popover content is a dialog-like widget: set`aria-haspopup="dialog"`on the trigger and label the calendar.
- Always offer typing a date (an input) for users who do not want to pick from a grid.

### Keyboard

- Enteropens,Esccloses and returns focus; calendar keys as on the calendar page.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { DatePicker } from "@birdycom/omniaui-react";
<DatePicker />
<!-- Vue -->
import { OcDatePicker } from "@birdycom/omniaui-vue";
<OcDatePicker />
<!-- Laravel Blade -->
<x-oc::date-picker />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/date-picker.json` (also in the npm package).

### React

#### `<DatePicker>`

Trigger button with a calendar in a popover (`.oc-date-picker-trigger` + `.oc-popover--calendar`). A pick closes it.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | The picked day ("2026-10-16"). |
| `defaultValue` | `string` |  |
| `onChange` | `(date: string) => void` |  |
| `placeholder` | `ReactNode` | Text on the trigger while nothing is picked (default "Pick a date"). |
| `locale` | `string` | Language of the date on the trigger and in the calendar (default: the page). |
| `format` | `(date: string) => ReactNode` | How the trigger shows the date (default: 16 October 2026). |
| `numeric` | `boolean` | Show the date as day/month/year (31/12/2026), whatever the browser language (0.19.1). |
| `name` | `string` | A hidden input with the picked day, for a form. |
| `min` | `string` |  |
| `max` | `string` |  |
| `isDisabled` | `(date: string) => boolean` |  |
| `today` | `string` |  |
| `weekStart` | `0 \| 1` |  |
| `calendarProps` | `Omit<CalendarProps, "mode" \| "value" \| "defaultValue" \| "onChange">` | More props for the Calendar. |

Also accepts the attributes of `Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange">`.

### Vue

#### `<OcDatePicker>`

Trigger button with a calendar in a popover (same markup as packages/ui/snippets/date-picker.html). v-model: '2026-10-16'. A pick closes the popover. placeholder (default "Pick a date"), locale, name (a hidden input for a form), min, max, isDisabled, today, weekStart, numeric (0.19.1: day/month/year, 31/12/2026). Attributes land on the trigger button. Classes: .oc-date-picker-trigger([data-empty]), .oc-popover.oc-popover--calendar 0.18.1: a v-model that is no real '2026-10-16' ('', 'abc') counts as nothing picked; a bad locale falls back to English.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `'Pick a date'` |  |
| `locale` | `string` | — |  |
| `name` | `string` | — |  |
| `min` | `string` | — |  |
| `max` | `string` | — |  |
| `isDisabled` | `(date: string) => boolean` | — |  |
| `today` | `string` | — |  |
| `weekStart` | `0 \| 1` | `1` |  |
| `numeric` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string \| undefined` | — |

### Blade

#### `<x-oc::date-picker>`

| Prop | Default |
| --- | --- |
| `value` | `null` |
| `placeholder` | `'Pick a date'` |
| `name` | `null` |
| `min` | `null` |
| `max` | `null` |
| `today` | `null` |
| `locale` | `null` |
| `nav` | `true` |
| `numeric` | `false` |
| `id` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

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
| `packages/ui/snippets/date-picker.html` | Copy-paste markup |
| `packages/react/src/components/DatePicker.tsx` / `packages/vue/src/components/OcDatePicker.vue` | Wrappers |
| `resources/views/components/date-picker.blade.php` | Laravel: `<x-oc::date-picker>` |
