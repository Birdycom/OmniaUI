<?php

// File: tests/V0181PlainTextTest.php
// Map: Money::plain -> stock note, price discount / note / alt with NAN, INF, -INF, 1e20, an array, true and an
//      HtmlString -> no crash, never "NAN" / "INF" / "1.0E+20"
// 0.18.1: <x-oc::stock :note="NAN"> crashed ("unexpected NAN value was coerced to bool"), a NAN discount or note crashed
// the price, INF / 1e20 showed "INF" / "1.0E+20" and an array gave a htmlspecialchars error.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\HtmlString;
use Omniacss\Laravel\Money;
use PHPUnit\Framework\Attributes\DataProvider;

class V0181PlainTextTest extends TestCase
{
    /** @return array<string, array{0: mixed}> */
    public static function bad(): array
    {
        return ['NAN' => [NAN], 'INF' => [INF], '-INF' => [-INF], '1e20' => [1e20], 'array' => [['x']], 'true' => [true]];
    }

    private function assertClean(string $html): void
    {
        $this->assertDoesNotMatchRegularExpression('/\bNAN\b|\bNaN\b|\bINF\b|Infinity|E\+\d|Array/i', $html);
    }

    public function test_money_plain(): void
    {
        $this->assertSame('', Money::plain(NAN));
        $this->assertSame('', Money::plain(INF));
        $this->assertSame('999999', Money::plain(1e20));
        $this->assertSame('-999999', Money::plain(-1e20));
        $this->assertSame('-20', Money::plain(-20));
        $this->assertSame('4.5', Money::plain(4.5));
        $this->assertSame('-20%', Money::plain('-20%'));
        $this->assertSame('', Money::plain(['x']));
        $this->assertSame('', Money::plain(true));
    }

    #[DataProvider('bad')]
    public function test_stock_note(mixed $bad): void
    {
        $html = Blade::render('<x-oc::stock level="low" :note="$v">In stock</x-oc::stock>', ['v' => $bad]);
        $this->assertClean($html);
        $this->assertStringContainsString('In stock', $html);
        $this->assertSame($bad === 1e20, str_contains($html, '999999'));
    }

    #[DataProvider('bad')]
    public function test_price_discount_note_alt(mixed $bad): void
    {
        $html = Blade::render('<x-oc::price :amount="10" :discount="$v" :note="$v" :alt="$v" />', ['v' => $bad]);
        $this->assertClean($html);
        $this->assertStringContainsString('oc-price__amount', $html);
        if ($bad !== 1e20) {
            $this->assertStringNotContainsString('oc-badge', $html, 'no empty discount badge');
            $this->assertStringNotContainsString('oc-price__note', $html);
        }
    }

    public function test_text_and_html_notes_stay(): void
    {
        $html = Blade::render('<x-oc::price :amount="10" discount="-20%" :note="$note" alt="0" />', ['note' => new HtmlString('<b>excl. VAT</b>')]);
        $this->assertStringContainsString('-20%', $html);
        $this->assertStringContainsString('<b>excl. VAT</b>', $html);
        $this->assertStringContainsString('<span class="oc-price__alt">0</span>', $html);
        $stock = Blade::render('<x-oc::stock :level="$level" note="2 left" />', ['level' => ['x']]);
        $this->assertStringContainsString('2 left', $stock);
        $this->assertStringNotContainsString('data-level', $stock, 'an unknown level is ok');
    }
}
