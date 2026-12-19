<?php

// File: tests/V0192RadialTest.php
// Map: radial (empty, rings, clamping, center, size) -> chart-line (fade, selected)
// Blade versions of the 0.19.2 radial meter and the chart-line fade / selected props.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0192RadialTest extends TestCase
{
    public function test_radial_draws_nothing_without_rings(): void
    {
        $html = $this->render('<x-oc::radial />');
        $this->assertStringContainsString('class="oc-radial"', $html);
        $this->assertStringNotContainsString('oc-radial__svg', $html);
        $this->assertStringNotContainsString('oc-radial__legend', $html);
    }

    public function test_radial_draws_a_ring_per_value_on_shrinking_radii(): void
    {
        $html = $this->render('<x-oc::radial :rings="[[\'label\' => \'Resource 1\', \'value\' => 72], [\'label\' => \'Resource 2\', \'value\' => 250], [\'label\' => \'Resource 3\', \'value\' => 0]]" center="72%" caption="Resource 1" />');
        $this->assertSame(3, substr_count($html, 'class="oc-radial__arc"'));
        $this->assertStringContainsString('r="46"', $html);
        $this->assertStringContainsString('r="37"', $html);
        $this->assertStringContainsString('r="28"', $html);
        $this->assertStringContainsString('--oc-radial-value: 100', $html);
        $this->assertSame(1, substr_count($html, 'data-empty'));
        $this->assertStringContainsString('<span class="oc-radial__value">72%</span>', $html);
        $this->assertStringContainsString('Resource 1 72%, Resource 2 100%, Resource 3 0%', $html);
    }

    public function test_radial_live_size_and_unsafe_size(): void
    {
        $rings = '[[\'label\' => \'Resource 1\', \'value\' => 5]]';
        $this->assertStringContainsString('oc-radial--live', $this->render('<x-oc::radial live :rings="'.$rings.'" />'));
        $this->assertStringContainsString('--oc-radial-size: 8rem', $this->render('<x-oc::radial size="8rem" :rings="'.$rings.'" />'));
        $this->assertStringNotContainsString('--oc-radial-size', $this->render('<x-oc::radial size="1rem; color: red" :rings="'.$rings.'" />'));
    }

    public function test_chart_line_fade_and_selected(): void
    {
        $series = '[[\'name\' => \'Series 1\', \'values\' => [1, 3]], [\'name\' => \'Series 2\', \'values\' => [2, 1]]]';
        $plain = $this->render('<x-oc::chart-line :series="'.$series.'" />');
        $this->assertStringNotContainsString('oc-chart-line--fade', $plain);
        $this->assertStringNotContainsString('data-selected', $plain);
        $html = $this->render('<x-oc::chart-line fade :selected="1" :series="'.$series.'" />');
        $this->assertStringContainsString('oc-chart-line--fade', $html);
        $this->assertStringContainsString('data-selected="2"', $html);
        $this->assertStringNotContainsString('data-selected', $this->render('<x-oc::chart-line :selected="9" :series="'.$series.'" />'));
    }
}
