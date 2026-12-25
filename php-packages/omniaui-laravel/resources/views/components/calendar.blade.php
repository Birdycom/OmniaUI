{{-- File: resources/views/components/calendar.blade.php | Map: props -> month grid (6 weeks) -> header (previous / next links) -> table
     (weekdays, days with state) -> hidden input
     OmniaUI calendar (0.17.0): a month to pick a day or a range from. Rendered on the server; picking, the arrow keys and
     the summary come from /js/oc-calendar.js (npx omniaui copy-js calendar). Props: month ('2026-10', default: of the value
     or today), value ('2026-10-20', single), start / end (range), mode (single|range), min, max, today, name (a hidden input
     with the choice for a form), nav (true: previous / next month as links with ?month=; 'prev' or 'next' shows only that
     link), locale (default app()->getLocale()).
     0.18.0: without a month prop the month comes from ?month= in the URL (only a valid "2026-10"; anything else is ignored),
     so the previous / next links work. prevMonth / nextMonth (optional, "2026-10") override the month a link goes to (two
     calendars side by side that move together). --}}
@props(['month' => null, 'value' => null, 'start' => null, 'end' => null, 'mode' => 'single', 'min' => null, 'max' => null, 'today' => null, 'name' => null, 'nav' => true, 'locale' => null, 'prevMonth' => null, 'nextMonth' => null])
@php
    $ocYm = fn ($v) => is_string($v) && preg_match('/^\d{4}-(0[1-9]|1[0-2])$/', $v) === 1;
    // 0.18.1: today, value, start, end, min and max only count as a real "Y-m-d" date; anything else (an array, "abc",
    // "2026-13-45") is no date, so the calendar never fails on it (today falls back to the current day)
    $ocYmd = fn ($v) => is_string($v) && preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $v, $m) === 1 && checkdate((int) $m[2], (int) $m[3], (int) $m[1]);
    $today = $ocYmd($today) ? $today : now()->format('Y-m-d');
    $value = $ocYmd($value) ? $value : null;
    $start = $ocYmd($start) ? $start : null;
    $end = $ocYmd($end) ? $end : null;
    $min = $ocYmd($min) ? $min : null;
    $max = $ocYmd($max) ? $max : null;
    $name = is_scalar($name) && (string) $name !== '' ? (string) $name : null;
    if (! $ocYm($month)) {
        $ocQuery = request()->query('month');
        $month = $ocYm($ocQuery) ? $ocQuery : substr((string) ($mode === 'range' ? ($start ?? $today) : ($value ?? $today)), 0, 7);
    }
    if (! $ocYm($month)) {
        $month = substr($today, 0, 7);
    }
    $first = \Carbon\CarbonImmutable::createFromFormat('Y-m-d', $month.'-01')->setTime(12, 0);
    // 0.18.1: a locale Carbon cannot use ("xx", "de@calendar=hebrew", "../../x", a very long string, "C", an array) falls back
    // to English instead of failing
    $locale = $locale ?? app()->getLocale();
    $locale = is_string($locale) && preg_match('/^[A-Za-z]{2,8}([_-][A-Za-z0-9]{1,8}){0,3}$/', $locale) === 1 ? $locale : 'en';
    $gridStart = $first->subDays(($first->dayOfWeekIso + 6) % 7);
    try {
        $title = $first->locale($locale)->isoFormat('MMMM YYYY');
    } catch (\Throwable) {
        $locale = 'en';
        $title = $first->locale($locale)->isoFormat('MMMM YYYY');
    }
    $sel = $mode === 'range' ? $start : $value;
    $state = function (string $iso) use ($mode, $value, $start, $end) {
        if ($mode !== 'range') return [$iso === $value, []];
        if (! $start) return [false, []];
        if (! $end || $end === $start) return [$iso === $start, []];
        if ($iso === $start) return [true, ['oc-calendar-day--range-start']];
        if ($iso === $end) return [true, ['oc-calendar-day--range-end']];
        return [false, $iso > $start && $iso < $end ? ['oc-calendar-day--range-middle'] : []];
    };
    $tab = $sel && str_starts_with($sel, $month) ? $sel : (str_starts_with($today, $month) ? $today : $month.'-01');
    $prev = $ocYm($prevMonth) ? $prevMonth : $first->subMonth()->format('Y-m');
    $next = $ocYm($nextMonth) ? $nextMonth : $first->addMonth()->format('Y-m');
@endphp
<div {{ $attributes->class(['oc-calendar'])->merge(['role' => 'group', 'aria-label' => $title, 'data-oc-calendar' => $mode === 'range' ? 'range' : '']) }}>
    <div class="oc-calendar-header">
        @if ($nav && $nav !== 'next')
            <a class="oc-calendar-nav" href="{{ request()->fullUrlWithQuery(['month' => $prev]) }}" aria-label="Previous month"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></a>
        @endif
        <h3 class="oc-calendar-title" aria-live="polite">{{ ucfirst($title) }}</h3>
        @if ($nav && $nav !== 'prev')
            <a class="oc-calendar-nav" href="{{ request()->fullUrlWithQuery(['month' => $next]) }}" aria-label="Next month"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></a>
        @endif
    </div>
    <table class="oc-calendar-grid" role="grid" aria-label="{{ ucfirst($title) }}">
        <thead><tr>
            @for ($d = 0; $d < 7; $d++)
                @php($wd = $gridStart->addDays($d)->locale($locale))
                <th class="oc-calendar-weekday" scope="col" abbr="{{ $wd->isoFormat('dddd') }}">{{ mb_substr($wd->isoFormat('dd'), 0, 2) }}</th>
            @endfor
        </tr></thead>
        <tbody>
            @for ($w = 0; $w < 6; $w++)
                <tr>
                    @for ($d = 0; $d < 7; $d++)
                        @php($day = $gridStart->addDays($w * 7 + $d))
                        @php($iso = $day->format('Y-m-d'))
                        @php([$selected, $cls] = $state($iso))
                        @php($off = ($min && $iso < $min) || ($max && $iso > $max))
                        <td><button type="button" @ocClass(array_merge(['oc-calendar-day', 'oc-calendar-day--outside' => $day->format('Y-m') !== $month, 'oc-calendar-day--today' => $iso === $today], $cls)) data-date="{{ $iso }}" tabindex="{{ $iso === $tab ? 0 : -1 }}" @if ($selected) aria-selected="true" @endif @if ($iso === $today) aria-current="date" @endif @disabled($off)>{{ $day->day }}</button></td>
                    @endfor
                </tr>
            @endfor
        </tbody>
    </table>
    @if ($name)
        <input type="hidden" name="{{ $name }}" value="{{ $mode === 'range' ? ($start ? $start.'/'.$end : '') : $value }}" data-oc-calendar-value>
    @endif
</div>
