<?php

// File: tests/V0180ChartDefaultsTest.php
// Map: chart-line without props (nothing invented) -> own data without labels (no demo months) -> variant spark (no axes, legend)
// Regression 0.18.0: missing props used to fall back to demo text, demo months and demo data; spark drew axes that overflowed a tile.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0180ChartDefaultsTest extends TestCase
{
    private const DEMO_TEXT = '/Visitors|January|June 2026|\bJan\b|Desktop|Mobile|186|305/';

    public function test_chart_line_without_props_renders_no_demo_text_or_data(): void
    {
        $html = $this->render('<x-oc::chart-line />');

        $this->assertDoesNotMatchRegularExpression(self::DEMO_TEXT, $html);
        foreach (['oc-chart-line__head', 'oc-chart-line__y', 'oc-chart-line__x', 'oc-chart-legend', 'oc-chart-line__cols', 'oc-chart-line__series'] as $class) {
            $this->assertStringNotContainsString('class="'.$class.'"', $html);
        }
        $this->assertElement($html, 'figure', 'oc-chart-line oc-chart-line--dots');
    }

    public function test_own_data_without_labels_gets_no_demo_months(): void
    {
        $html = $this->render('<x-oc::chart-line :series="[[\'name\' => \'Orders\', \'values\' => [3, 5, 4, 8, 6, 7, 9, 2, 4, 6]]]" />');

        $this->assertDoesNotMatchRegularExpression(self::DEMO_TEXT, $html);
        $this->assertStringNotContainsString('oc-chart-line__x', $html);
        $this->assertStringNotContainsString('<strong>', $html);
        $this->assertStringContainsString('<ul class="oc-chart-line__cols" style="--n:10">', $html);
        $this->assertStringContainsString('aria-label="Orders 3"', $html);
        $this->assertSame(10, substr_count($html, 'class="oc-chart-line__col"'));
        $this->assertStringContainsString('<ul class="oc-chart-legend"><li><span class="oc-chart-swatch"></span>Orders</li></ul>', $html);
    }

    public function test_spark_draws_no_axes_or_legend(): void
    {
        $html = $this->render(<<<'BLADE'
            <x-oc::chart-line variant="spark" sub="Weekly sign-ups" value="74"
                :series="[['name' => 'Sign-ups', 'values' => [42, 48, 45, 51]]]"
                :labels="['Week 1', 'Week 2', 'Week 3', 'Week 4']" :x-labels="['W1', 'W2', 'W3', 'W4']" />
            BLADE);

        $this->assertElement($html, 'figure', 'oc-chart-line oc-chart-line--spark oc-chart-line--dots');
        foreach (['oc-chart-line__y', 'oc-chart-line__x', 'oc-chart-legend', 'oc-chart-line__title'] as $class) {
            $this->assertStringNotContainsString('class="'.$class.'"', $html);
        }
        $this->assertStringContainsString('<strong>Week 1</strong>', $html);
    }
}
