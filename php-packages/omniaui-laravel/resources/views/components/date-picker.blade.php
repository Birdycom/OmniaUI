{{-- File: resources/views/components/date-picker.blade.php | Map: props -> trigger (.oc-date-picker-trigger, value or placeholder) -> popover (.oc-popover--calendar) with <x-oc::calendar> -> label script (once)
     OmniaUI date picker (0.17.0): a trigger button with a calendar in a popover (same markup as
     packages/ui/snippets/date-picker.html). Picking needs /js/oc-calendar.js (npx omniaui copy-js calendar); the small
     script below then writes the date on the trigger and closes the popover. Props: value ('2026-10-16'), placeholder
     ("Pick a date"), name (hidden input for a form), min, max, today, locale (default app()->getLocale()), nav (month
     links in the calendar, default true), numeric (0.19.1: show the date as day/month/year, 31/12/2026), id. Attributes
     go to the trigger button. --}}
@props(['value' => null, 'placeholder' => 'Pick a date', 'name' => null, 'min' => null, 'max' => null, 'today' => null, 'locale' => null, 'nav' => true, 'numeric' => false, 'id' => null])
@php
    // 0.18.1: a value that is not a real "Y-m-d" is no value, and a locale Carbon cannot use falls back to English (as in
    // <x-oc::calendar>), so neither breaks the page
    $value = is_string($value) && preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $value, $ocM) === 1 && checkdate((int) $ocM[2], (int) $ocM[3], (int) $ocM[1]) ? $value : null;
    $locale = $locale ?? app()->getLocale();
    $locale = is_string($locale) && preg_match('/^[A-Za-z]{2,8}([_-][A-Za-z0-9]{1,8}){0,3}$/', $locale) === 1 ? $locale : 'en';
    $popId = $id ? $id.'-calendar' : 'oc-date-picker-'.substr(md5(uniqid('', true)), 0, 6);
    // 0.19.1: numeric shows the date as day/month/year (31/12/2026), whatever the browser language
    $format = $numeric ? 'DD/MM/YYYY' : 'D MMMM YYYY';
    try {
        $text = $value ? \Carbon\CarbonImmutable::createFromFormat('!Y-m-d', $value)->locale($locale)->isoFormat($format) : $placeholder;
    } catch (\Throwable) {
        $locale = 'en';
        $text = \Carbon\CarbonImmutable::createFromFormat('!Y-m-d', $value)->locale('en')->isoFormat($format);
    }
@endphp
<button {{ $attributes->class(['oc-btn', 'oc-btn--outline', 'oc-date-picker-trigger'])->merge(['id' => $id, 'type' => 'button', 'popovertarget' => $popId, 'aria-haspopup' => 'dialog']) }} @if (! $value) data-empty @endif @if ($numeric) data-numeric @endif>
    <span>{{ $text }}</span> <x-oc::webicon name="mdi:calendar" size="sm" />
</button>
<div class="oc-popover oc-popover--calendar" id="{{ $popId }}" popover>
    <x-oc::calendar :value="$value" :name="$name" :min="$min" :max="$max" :today="$today" :locale="$locale" :nav="$nav" />
</div>
@once
    <script>
        // Date picker: a day picked in the calendar (oc-calendar.js) goes on the trigger, and the popover closes.
        document.addEventListener("oc-calendar-change", (e) => {
            const pop = e.target.closest(".oc-popover--calendar[id]");
            const date = e.detail && e.detail.date;
            if (!pop || !date) return;
            const trigger = document.querySelector('.oc-date-picker-trigger[popovertarget="' + pop.id + '"]');
            const label = trigger && trigger.querySelector("span");
            if (label) {
                // 0.18.1: a lang Intl cannot use ("xx_", "de@calendar=hebrew") falls back to English; "nl_BE" works as "nl-BE"
                // 0.19.1: on a [data-numeric] trigger the date is day/month/year (31/12/2026): "nl" -> "nl-BE", "en"/empty -> "en-GB"
                const lang = (trigger.closest("[lang]")?.getAttribute("lang") || "").replace(/_/g, "-") || undefined;
                const numeric = trigger.hasAttribute("data-numeric");
                const opts = numeric ? { day: "2-digit", month: "2-digit", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" };
                let fmt;
                if (numeric) {
                    const tag = lang === "nl" ? "nl-BE" : lang === "en" || lang === undefined ? "en-GB" : lang;
                    try { fmt = new Intl.DateTimeFormat(tag, opts); } catch { fmt = new Intl.DateTimeFormat("en-GB", opts); }
                } else {
                    try { fmt = new Intl.DateTimeFormat(lang, opts); } catch { fmt = new Intl.DateTimeFormat("en", opts); }
                }
                label.textContent = fmt.format(new Date(date + "T12:00:00"));
                trigger.removeAttribute("data-empty");
            }
            try { pop.hidePopover(); } catch { /* already closed */ }
            if (trigger) trigger.focus();
        });
    </script>
@endonce
