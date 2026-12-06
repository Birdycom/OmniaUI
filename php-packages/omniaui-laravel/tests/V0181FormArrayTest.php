<?php

// File: tests/V0181FormArrayTest.php
// Map: Attrs::clean / bag -> auth blocks with a form array ('"' and '"><script>' in a value, javascript: as action) ->
//      components that build a bag from an attribute array (accordion item, dropdown, toast, version banner, menubar,
//      stepper, route-steps) -> Money / <x-oc::price> (NAN, INF, -0.004, a bad locale or currency)
// Regression (0.18.1, third round): views printed `new ComponentAttributeBag((array) …)` as it was; the bag only turns "
// into \", so '"><script>' broke out of the attribute and a javascript: action stayed. The price showed "€ NaN" / "-€ 0,00".

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use Omniacss\Laravel\Attrs;
use Omniacss\Laravel\Money;

class V0181FormArrayTest extends TestCase
{
    private const EVIL = '"><script>alert(1)</script>';

    private function assertNoBreakOut(string $html, string $label): void
    {
        $this->assertStringNotContainsString('<script>alert(1)', $html, $label);
        $this->assertStringNotContainsString('"><script', $html, $label);
    }

    public function test_attrs_escapes_values_checks_names_and_urls(): void
    {
        $clean = Attrs::clean(['action' => 'javascript:alert(1)', 'href' => ' JaVaScRiPt:x', 'data-x' => self::EVIL, 'x" onclick="y' => 'z', 0 => 'bare', 'list' => ['a'], 'disabled' => true, 'wire:submit' => 'save']);
        $this->assertNull($clean['action']);
        $this->assertNull($clean['href']);
        $this->assertArrayNotHasKey('x" onclick="y', $clean);
        $this->assertArrayNotHasKey(0, $clean);
        $this->assertArrayNotHasKey('list', $clean);
        $this->assertSame(e(self::EVIL), $clean['data-x']);
        $this->assertTrue($clean['disabled']);
        $this->assertSame('save', $clean['wire:submit']);
        $this->assertSame([], Attrs::clean('nope'));
        $this->assertSame('action="/login"', (string) Attrs::bag(['action' => '/login']));
    }

    public function test_auth_blocks_escape_the_form_array(): void
    {
        foreach (['login-01', 'login-02', 'login-03', 'signup-01', 'signup-02', 'otp-01', 'otp-02', 'forgot-password', 'reset-password', 'auth-split'] as $block) {
            $html = $this->render('<x-oc::block.'.$block.' :form="$f" />', ['f' => ['action' => 'javascript:alert(1)', 'data-x' => self::EVIL, 'data-q' => 'a"b']]);
            $this->assertNoBreakOut($html, $block);
            $this->assertStringNotContainsString('javascript:', $html, $block);
            $this->assertStringContainsString('data-x="&quot;&gt;&lt;script&gt;', $html, $block);
            $this->assertStringContainsString('data-q="a&quot;b"', $html, $block);
            // a safe action stays
            $this->assertStringContainsString('action="/login"', $this->render('<x-oc::block.'.$block.' :form="$f" />', ['f' => ['action' => '/login']]), $block);
        }
    }

    public function test_components_with_attribute_arrays_escape_them(): void
    {
        $evil = ['data-x' => self::EVIL, 'href' => 'javascript:alert(1)'];
        $views = [
            'accordion item' => ['<x-oc::accordion><x-oc::accordion.item title="One" :expanded="true" :trigger-attributes="$a">Body</x-oc::accordion.item></x-oc::accordion>', ['a' => $evil]],
            'dropdown' => ['<x-oc::dropdown label="Menu" mode="toggle" :trigger-attributes="$a"><x-oc::dropdown.item>One</x-oc::dropdown.item></x-oc::dropdown>', ['a' => $evil]],
            'toast' => ['<x-oc::toast title="Saved" action="Undo" :action-attributes="$a" />', ['a' => $evil]],
            'version banner' => ['<x-oc::version-banner version="1.2.3" action="Reload" :action-attributes="$a" />', ['a' => $evil]],
            'stepper' => ['<x-oc::stepper :steps="$s" />', ['s' => [['label' => 'One', 'attributes' => $evil]]]],
            'menubar' => ['<x-oc::menubar :menus="$m" />', ['m' => [['label' => 'File', 'items' => [['label' => 'Save', 'attributes' => $evil]]]]]],
            'route-steps' => ['<x-oc::block.route-steps :steps="$s" />', ['s' => [['title' => 'Stop 1', 'attributes' => $evil]]]],
        ];
        foreach ($views as $label => [$tpl, $data]) {
            $html = $this->render($tpl, $data);
            $this->assertNoBreakOut($html, $label);
            $this->assertStringNotContainsString('javascript:', $html, $label);
            $this->assertStringContainsString('data-x="&quot;&gt;&lt;script&gt;', $html, $label);
        }
    }

    public function test_money_and_price_never_show_nan_inf_or_minus_zero(): void
    {
        foreach ([NAN, INF, -INF, 'abc', ['1'], null] as $bad) {
            $text = Money::format($bad);
            $this->assertStringNotContainsStringIgnoringCase('nan', $text);
            $this->assertStringNotContainsString('∞', $text);
            $this->assertStringContainsString('0,00', $text);
        }
        $this->assertStringNotContainsString('-', Money::format(-0.004));
        $this->assertStringContainsString('0,00', Money::format(-0.004));
        foreach (['xx', 'de@calendar=hebrew', '../../x', str_repeat('a', 300), 'C', ['nl']] as $locale) {
            $this->assertNotSame('', Money::format(12.5, 'EUR', $locale));
        }
        foreach (['XYZ12', '', 'eu', ['EUR'], '"><b>'] as $currency) {
            $text = Money::format(12.5, $currency, 'nl_BE');
            $this->assertStringContainsString('12,50', $text);
            $this->assertStringNotContainsString('<b>', $text);
        }
        $this->assertSame(0.21, Money::vat(-1));
        $this->assertSame(0.21, Money::vat(NAN));
        $this->assertSame(0.06, Money::vat('0.06'));

        foreach ([NAN, INF, -0.004] as $bad) {
            $html = $this->render('<x-oc::price :amount="$a" :old="$a" />', ['a' => $bad]);
            $this->assertStringNotContainsStringIgnoringCase('nan', $html);
            $this->assertStringNotContainsString('∞', $html);
            $this->assertStringNotContainsString('-', strip_tags($html));
        }
        $html = $this->render('<x-oc::price :amount="12" locale="xx" currency="nope" />');
        $this->assertStringContainsString('12', $html);
        $this->assertStringNotContainsString('<span class="oc-price__amount"></span>', $html);
        // an array as amount shows nothing instead of failing
        $this->assertStringContainsString('<span class="oc-price__amount"></span>', $this->render('<x-oc::price :amount="$a" />', ['a' => ['x']]));
    }
}
