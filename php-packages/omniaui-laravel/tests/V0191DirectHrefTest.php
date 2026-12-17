<?php

// File: tests/V0191DirectHrefTest.php
// Map: href props a developer passes directly -> Href::safe -> no javascript: link in the output
// Regression (0.19.1): item, product-card, stat-card, launcher-card, link-card, link-arrow, next-teaser, back-link,
// button, pagination, alpha-tabs and the toast action wrote the href as given; a javascript: value ran on a click.
// The standard href of launcher-card, link-card, link-arrow, next-teaser and back-link is no longer "#".

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0191DirectHrefTest extends TestCase
{
    public static function components(): array
    {
        return [
            ['item'], ['product-card'], ['stat-card'], ['launcher-card'], ['link-card'], ['link-arrow'], ['next-teaser'], ['back-link'], ['button'],
        ];
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('components')]
    public function test_a_script_href_is_dropped(string $name): void
    {
        $html = $this->render('<x-oc::'.$name.' href="javascript:alert(1)" name="X" title="X">Label</x-oc::'.$name.'>');
        $this->assertStringNotContainsString('javascript:', $html, $name);
        $this->assertStringNotContainsString('href="javascript', $html, $name);
    }

    #[\PHPUnit\Framework\Attributes\DataProvider('components')]
    public function test_a_normal_href_stays(string $name): void
    {
        $html = $this->render('<x-oc::'.$name.' href="/page" name="X" title="X">Label</x-oc::'.$name.'>');
        $this->assertStringContainsString('href="/page"', $html, $name);
    }

    public function test_the_standard_href_is_no_longer_a_hash(): void
    {
        foreach (['launcher-card', 'link-card', 'link-arrow', 'next-teaser', 'back-link'] as $name) {
            $html = $this->render('<x-oc::'.$name.' title="X">Label</x-oc::'.$name.'>');
            $this->assertStringNotContainsString('href="#"', $html, $name);
        }
    }

    public function test_toast_action_href_script_stays_a_button(): void
    {
        $html = $this->render('<x-oc::toast title="T" action="Undo" action-href="javascript:alert(1)" />');
        $this->assertStringNotContainsString('javascript:', $html);
    }

    public function test_pagination_and_alpha_tabs_drop_a_script_pattern(): void
    {
        $html = $this->render('<x-oc::pagination :current="1" :total="3" url="javascript:alert(%d)" />');
        $this->assertStringNotContainsString('javascript:', $html);
        $html = $this->render('<x-oc::alpha-tabs href="javascript:alert(\'{letter}\')" />');
        $this->assertStringNotContainsString('javascript:', $html);
    }
}
