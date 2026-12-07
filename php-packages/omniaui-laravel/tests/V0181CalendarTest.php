<?php

// File: tests/V0181CalendarTest.php
// Map: <x-oc::calendar> with locales Carbon cannot use -> English; today / value / start / end / min / max that are no
//      "Y-m-d" date -> ignored (today: the current day); never an exception
// Regression (0.18.1 bugscan): "de@calendar=hebrew", "../../x", a 300-character string, "C" or an array as locale, and an
// array or rubbish as today / value, could break the page.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0181CalendarTest extends TestCase
{
    public function test_a_locale_carbon_cannot_use_falls_back_to_english(): void
    {
        foreach (['xx', 'zz_ZZ', 'de@calendar=hebrew', '../../x', str_repeat('a', 300), 'C', ''] as $locale) {
            $html = $this->render('<x-oc::calendar month="2026-10" value="2026-10-16" :locale="$l" />', ['l' => $locale]);
            $this->assertStringContainsString('October 2026</h3>', $html, $locale);
        }
        $html = $this->render('<x-oc::calendar month="2026-10" :locale="$l" />', ['l' => ['nl']]);
        $this->assertStringContainsString('October 2026</h3>', $html);
        // a real locale still works
        $this->assertStringContainsString('Oktober 2026</h3>', $this->render('<x-oc::calendar month="2026-10" locale="nl" />'));
    }

    public function test_dates_that_are_no_y_m_d_are_ignored(): void
    {
        $now = now()->format('Y-m-d');
        foreach (['abc', '2026-13-45', '16-10-2026', ['2026-10-16'], 12345] as $bad) {
            $html = $this->render('<x-oc::calendar :today="$v" :value="$v" :start="$v" :end="$v" :min="$v" :max="$v" name="day" />', ['v' => $bad]);
            $this->assertStringContainsString('data-date="'.$now.'"', $html);
            $this->assertStringContainsString('aria-current="date"', $html);
            $this->assertStringNotContainsString('aria-selected="true"', $html);
            $this->assertStringContainsString('<input type="hidden" name="day" value=""', $html);
        }
        $range = $this->render('<x-oc::calendar mode="range" month="2026-10" start="abc" :end="$v" />', ['v' => ['x']]);
        $this->assertStringNotContainsString('aria-selected="true"', $range);
    }

    public function test_the_date_picker_survives_bad_locales_and_values(): void
    {
        foreach (['de@calendar=hebrew', '../../x', str_repeat('a', 300), 'C', ['nl']] as $locale) {
            $html = $this->render('<x-oc::date-picker value="2026-10-16" :locale="$l" />', ['l' => $locale]);
            $this->assertStringContainsString('<span>16 October 2026</span>', $html);
        }
        foreach (['abc', '2026-13-45', ['2026-10-16']] as $bad) {
            $this->assertStringContainsString('<span>Pick a date</span>', $this->render('<x-oc::date-picker :value="$v" />', ['v' => $bad]));
        }
    }

    // 0.18.1 (third round): value="" is no pick, and nl_BE works like nl-BE (Dutch names, no fallback to English)
    public function test_an_empty_value_and_locale_nl_be(): void
    {
        $html = $this->render('<x-oc::calendar month="2026-10" value="" today="2026-10-14" locale="nl_BE" name="day" />');
        $this->assertStringContainsString('Oktober 2026</h3>', $html);
        $this->assertStringNotContainsString('aria-selected="true"', $html);
        $this->assertStringContainsString('<input type="hidden" name="day" value=""', $html);
        $this->assertStringContainsString('data-date="2026-10-14" tabindex="0" aria-current="date"', $html);

        $picker = $this->render('<x-oc::date-picker value="" locale="nl_BE" name="day" />');
        $this->assertStringContainsString('<span>Pick a date</span>', $picker);
        $this->assertStringContainsString('data-empty', $picker);
        $this->assertStringContainsString('<span>16 oktober 2026</span>', $this->render('<x-oc::date-picker value="2026-10-16" locale="nl_BE" />'));
        // the label script of the picker falls back to English for a lang Intl does not accept
        $this->assertStringContainsString('fmt = new Intl.DateTimeFormat("en", opts)', $picker);
    }
}
