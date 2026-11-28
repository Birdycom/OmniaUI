<?php

// File: tests/V0180PaperTest.php
// Map: a table, a badge and a link inside <x-oc::paper> -> all inside the .oc-paper element (the light color scope of the CSS)
// 0.18.0: the paper is a light color scope on a dark page; the Blade component only has to put the content inside .oc-paper.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0180PaperTest extends TestCase
{
    public function test_a_table_on_paper_sits_inside_the_light_scope(): void
    {
        $html = $this->render('<x-oc::paper sheet tone="bright" smooth><x-oc::table layout="auto"><tbody><tr><td>Product 1</td></tr></tbody></x-oc::table><x-oc::badge variant="success">Paid</x-oc::badge></x-oc::paper>');
        $this->assertElement($html, 'div', 'oc-paper oc-paper--bright oc-paper--sheet oc-paper--smooth');
        $this->assertMatchesRegularExpression('/^<div class="oc-paper[^"]*">\s*<div class="oc-table-wrap">\s*<table class="oc-table oc-table--auto">.*<\/table>\s*<\/div>\s*<span class="oc-badge oc-badge--success"[^>]*>.*Paid.*<\/span>\s*<\/div>$/s', $html);
    }
}
