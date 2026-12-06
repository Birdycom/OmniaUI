<?php

// File: tests/V0180FixaTest.php
// Map: regression tests of the 0.18.0 fix round (part A) for Blade: sortable list (duplicate values) -> phone input
//      (trunk 0, dial code in the value) -> decimal input (minus by default) -> later fixes

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0180FixaTest extends TestCase
{
    public function test_a8_sortable_list_keeps_every_item_of_a_list_with_the_same_value_twice(): void
    {
        $html = $this->render('<x-oc::sortable-list name="stops" :items="[\'Depot\', \'Customer 1\', \'Depot\']" />');
        $this->assertSame(3, substr_count($html, 'class="oc-sortable-item"'));
        $this->assertStringContainsString('data-id="Depot"', $html);
        $this->assertStringContainsString('data-id="Depot~2" data-value="Depot"', $html);
        $this->assertStringContainsString('wire:key="sortable-Depot~2"', $html);
        // the form gets the real values, twice
        $this->assertSame(2, substr_count($html, 'name="stops[]" value="Depot"'));
        // a keyed list keeps its keys
        $keyed = $this->render('<x-oc::sortable-list :items="[\'s1\' => \'Town hall\', \'s2\' => \'Windmill\']" />');
        $this->assertStringContainsString('data-id="s1"', $keyed);
        $this->assertStringNotContainsString('data-value', $keyed);
    }

    public function test_a6_phone_input_drops_the_trunk_zero_and_the_dial_code_of_the_value(): void
    {
        $this->assertStringContainsString('value="470 12 34 56"', $this->render('<x-oc::phone-input value="0470 12 34 56" />'));
        $this->assertStringContainsString('value="470 12 34 56"', $this->render('<x-oc::phone-input value="+32 470 12 34 56" />'));
        $this->assertStringContainsString('value="470 12 34 56"', $this->render('<x-oc::phone-input value="0032470123456" />'));
        $this->assertStringContainsString('value="6 12 34 56 78"', $this->render('<x-oc::phone-input dial="+31" value="+31612345678" />'));
    }

    public function test_a15_decimal_input_takes_a_minus_by_default_like_react_and_vue(): void
    {
        $this->assertStringContainsString('pattern="-?[0-9.]*(,[0-9]{1,2})?"', $this->render('<x-oc::decimal-input name="amount" />'));
        $this->assertStringContainsString('pattern="[0-9.]*(,[0-9]{1,2})?"', $this->render('<x-oc::decimal-input :allow-negative="false" name="amount" />'));
    }

    public function test_a9_a13_save_status_reads_a_unix_time_and_unreadable_text_and_uses_an_omnia_tooltip(): void
    {
        $this->assertStringContainsString('oc-status', $this->render('<x-oc::save-status :saved-at="1764331200" />'));
        $this->assertStringContainsString('oc-status', $this->render('<x-oc::save-status :saved-at="1764331200000" />'));
        $this->assertStringContainsString('oc-status', $this->render('<x-oc::save-status saved-at="not a time" />'));
        $compact = $this->render('<x-oc::save-status state="saved" compact />');
        $this->assertStringContainsString('data-tooltip="Saved"', $compact);
        $this->assertStringNotContainsString('title=', $compact);
    }

    public function test_a11_a13_a44_progress_split_and_bad_values(): void
    {
        $split = $this->render('<x-oc::split-bar legend :max="10" :segments="[[\'value\' => 8, \'label\' => \'Done\'], [\'value\' => 4, \'label\' => \'Late\'], [\'value\' => -3, \'label\' => \'Lost\']]" />');
        $this->assertStringContainsString('--oc-progress-value: 66.67%', $split);
        $this->assertStringContainsString('--oc-progress-value: 33.33%', $split);
        $this->assertStringContainsString('data-tooltip="Lost: 0"', $split);
        $this->assertStringNotContainsString('title=', $split);
        $this->assertStringContainsString('Lost 0</li>', $split);
        $this->assertStringContainsString('--oc-progress-value: 0%', $this->render('<x-oc::progress value="abc" />'));
        $this->assertStringContainsString('--oc-progress-value: 50%', $this->render('<x-oc::progress value="5" max="10" />'));
    }

    public function test_a19_a21_a48_chart_line_gaps_zero_head_and_negative_values(): void
    {
        $html = $this->render('<x-oc::chart-line :title="0" :labels="[\'Jan\', \'Feb\', \'Mar\']" :series="[[\'name\' => \'A\', \'values\' => [1, 2, 3]], [\'name\' => \'B\', \'values\' => [-2, null]]]" />');
        $this->assertStringContainsString('<span class="oc-chart-line__title">0</span>', $html);
        $this->assertStringContainsString('aria-label="Mar: A 3"', $html);
        $this->assertStringContainsString('<i class="oc-chart-line__dot" hidden></i>', $html);
        $this->assertStringNotContainsString('NaN', $html);
        preg_match_all('/--y:(-?[\d.]+)%/', $html, $m);
        foreach ($m[1] as $y) {
            $this->assertGreaterThanOrEqual(0, (float) $y);
            $this->assertLessThanOrEqual(100, (float) $y);
        }
    }

    public function test_a34_mode_badge_unknown_mode_shows_its_name(): void
    {
        $this->assertStringContainsString('demo', strip_tags($this->render('<x-oc::mode-badge mode="demo" />')));
        $this->assertStringNotContainsString('Test', strip_tags($this->render('<x-oc::mode-badge mode="demo" />')));
    }

    public function test_a39_toast_action_does_something(): void
    {
        $this->assertStringContainsString('wire:click="undo"', $this->render('<x-oc::toast action="Undo" action-click="undo">Deleted.</x-oc::toast>'));
        $this->assertStringContainsString('<a class="oc-toast-action" href="/orders/1">Undo</a>', $this->render('<x-oc::toast action="Undo" action-href="/orders/1">Deleted.</x-oc::toast>'));
    }

    public function test_a45_dropdown_and_breadcrumb_drop_script_links(): void
    {
        $crumbs = $this->render('<x-oc::breadcrumb :items="[[\'label\' => \'Home\', \'href\' => \'javascript:alert(1)\'], [\'label\' => \'Orders\', \'href\' => \' jav&#x09;ascript:alert(1)\'], [\'label\' => \'Order 1\']]" />');
        $this->assertStringNotContainsString('javascript', $crumbs);
        $this->assertStringNotContainsString('ascript:', $crumbs);
        $menu = $this->render('<x-oc::dropdown label="Actions" :items="[[\'label\' => \'Run\', \'href\' => \'JavaScript:alert(1)\'], [\'label\' => \'Open\', \'href\' => \'/orders\']]" />');
        $this->assertStringNotContainsString('JavaScript:', $menu);
        $this->assertStringContainsString('href="/orders"', $menu);
        $this->assertStringNotContainsString('javascript', strtolower($this->render('<x-oc::dropdown.item href="javascript:void(0)">Run</x-oc::dropdown.item>')));
        $this->assertStringNotContainsString('data:', $this->render('<x-oc::breadcrumb.link href="data:text/html,x">Home</x-oc::breadcrumb.link>'));
    }
}
