<?php

// File: tests/V0181NumbersTest.php
// Map: Money::count / rating / isNumberLike (NAN, INF, -INF, 1e20, text) -> <x-oc::price> with the text "NaN" / "INF"
// 0.18.1 (fourth round): the price showed the text "NaN" as it is; it now formats as 0 like React and Vue. Numbers for
// stock, quantity and rating are whole / capped (1e20 -> the max, NAN / INF -> the fallback).

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use Omniacss\Laravel\Money;

class V0181NumbersTest extends TestCase
{
    public function test_count_caps_and_falls_back(): void
    {
        foreach ([NAN, INF, -INF, 'NAN', 'INF', 'abc', null, []] as $bad) {
            $this->assertSame(0, Money::count($bad), var_export($bad, true));
            $this->assertSame(99, Money::count($bad, 999, 99), var_export($bad, true));
        }
        $this->assertSame(999, Money::count(1e20));
        $this->assertSame(999, Money::count('1e20'));
        $this->assertSame(Money::STOCK_MAX, Money::count(1e20, Money::STOCK_MAX));
        $this->assertSame(0, Money::count(-5));
        $this->assertSame(3, Money::count(' 3.7 '));
    }

    public function test_rating_is_zero_to_five(): void
    {
        foreach ([NAN, INF, -INF, 'NAN', 'abc', null, -2] as $bad) {
            $this->assertSame(0.0, Money::rating($bad), var_export($bad, true));
        }
        $this->assertSame(5.0, Money::rating(1e20));
        $this->assertSame(4.6, Money::rating('4.6'));
    }

    public function test_price_text_nan_shows_zero(): void
    {
        foreach (['NaN', 'NAN', 'INF', '-INF', 'Infinity', ' -Infinity '] as $bad) {
            $html = $this->render('<x-oc::price :amount="$a" :old="$a" />', ['a' => $bad]);
            $this->assertDoesNotMatchRegularExpression('/NaN|INF|Infinity|∞/i', $html, $bad);
            $this->assertStringContainsString('0,00', $html, $bad);
        }
        $this->assertStringContainsString('4,95', $this->render('<x-oc::price amount="4.95" />'));
        $this->assertStringContainsString('On request', $this->render('<x-oc::price amount="On request" />'));
        $this->assertFalse(Money::isNumberLike('On request'));
        $this->assertTrue(Money::isNumberLike('NaN'));
    }
}
