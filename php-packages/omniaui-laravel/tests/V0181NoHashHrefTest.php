<?php

// File: tests/V0181NoHashHrefTest.php
// Map: eight components that wrote href="#" for a missing or unsafe link -> span / button / no link -> Stringable is no link
//      (Href::safe and Attrs, as safeHref in JavaScript) -> the free rating with NAN, INF and text
// 0.18.1 (fifth round): menubar entries, topbar, link-row, language-menu, glass-bar, footerbar, checklist and the app-header
// block printed href="#" when the href was missing or unsafe (a dead link that jumps to the top). Now plain text or a button,
// as in the dropdown, navmenu and toc.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\HtmlString;
use Omniacss\Laravel\Attrs;
use Omniacss\Laravel\Href;
use PHPUnit\Framework\Attributes\DataProvider;

class V0181NoHashHrefTest extends TestCase
{
    private const BAD = 'javascript:alert(1)';

    /** @return array<string, array{0: string, 1: array<string, mixed>, 2: string}> template, data, text that must stay */
    public static function components(): array
    {
        $bad = self::BAD;

        return [
            'menubar entries' => ['<x-oc::menubar.entries :items="$items" />', ['items' => [['label' => 'Item 1', 'href' => $bad], ['label' => 'Item 2', 'href' => $bad, 'attributes' => ['data-x' => '1']]]], 'Item 1'],
            'topbar' => ['<x-oc::topbar brand="Company 1" :brand-href="$bad" :links="$links" />', ['bad' => $bad, 'links' => [['label' => 'Link 1', 'href' => $bad], ['label' => 'Link 2'], ['label' => 'Home', 'icon' => 'mdi:home', 'href' => $bad]]], 'Link 1'],
            'link-row' => ['<x-oc::link-row :links="$links" />', ['links' => [['label' => 'Link 1', 'href' => $bad], ['label' => 'Link 2']]], 'Link 2'],
            'language-menu' => ['<x-oc::language-menu value="en" :options="$options" />', ['options' => ['en' => ['label' => 'English', 'href' => $bad], 'nl' => ['label' => 'Nederlands', 'href' => $bad]]], 'Nederlands'],
            'glass-bar' => ['<x-oc::glass-bar :items="$items" />', ['items' => [['label' => 'Item 1', 'href' => $bad, 'current' => true], ['label' => 'Item 2']]], 'Item 2'],
            'footerbar' => ['<x-oc::footerbar :links="$links">Company 1</x-oc::footerbar>', ['links' => [['label' => 'Link 1', 'href' => $bad], ['label' => 'Link 2', 'href' => null]]], 'Link 1'],
            'checklist' => ['<x-oc::checklist :items="$items" />', ['items' => [['label' => 'Step 1', 'href' => $bad, 'action' => 'Open 1'], ['label' => 'Step 2', 'href' => '/step-2', 'action' => 'Open 2']]], 'Step 1'],
            'app-header block' => ['<x-oc::block.app-header :nav-items="$items" />', ['items' => [['label' => 'Item 1', 'href' => $bad, 'current' => true], ['label' => 'Item 2']]], 'Item 1'],
        ];
    }

    #[DataProvider('components')]
    public function test_no_dead_or_script_link(string $template, array $data, string $keep): void
    {
        $html = Blade::render($template, $data);
        $this->assertStringNotContainsString('href="#"', $html);
        $this->assertStringNotContainsStringIgnoringCase('javascript', $html);
        $this->assertStringContainsString($keep, $html, 'the label stays visible');
    }

    public function test_the_replacements(): void
    {
        $bad = self::BAD;
        $entries = Blade::render('<x-oc::menubar.entries :items="$items" />', ['items' => [['label' => 'Item 1', 'href' => $bad], ['label' => 'Item 2', 'href' => '/two']]]);
        $this->assertMatchesRegularExpression('#<button class="oc-dropdown-item"\s+type="button"\s+role="menuitem"\s*>Item 1</button>#', $entries);
        $this->assertStringContainsString('href="/two"', $entries);

        $top = Blade::render('<x-oc::topbar brand="Company 1" :brand-href="$bad" :links="$links" />', ['bad' => $bad, 'links' => [['label' => 'Link 1', 'href' => $bad, 'current' => true], ['label' => 'Link 2', 'href' => '/two']]]);
        $this->assertMatchesRegularExpression('#<span class="oc-topbar-brand">\s*Company 1</span>#', $top);
        $this->assertMatchesRegularExpression('#<span class="oc-navmenu-link"\s+aria-current="page"\s*>Link 1</span>#', $top);
        $this->assertStringContainsString('<a class="oc-navmenu-link" href="/two"', $top);
        $this->assertStringContainsString('<a class="oc-topbar-brand" href="/"', Blade::render('<x-oc::topbar brand="Company 1" />'), 'the default brand link stays');

        $glass = Blade::render('<x-oc::glass-bar :items="$items" />', ['items' => [['label' => 'Item 1', 'current' => true], ['label' => 'Item 2', 'href' => '/two', 'current' => true]]]);
        $this->assertMatchesRegularExpression('#<button class="oc-glass-bar__item" type="button"\s+aria-pressed="true"#', $glass);
        $this->assertMatchesRegularExpression('#<a class="oc-glass-bar__item" href="/two"\s+aria-current="page"#', $glass);

        $check = Blade::render('<x-oc::checklist :items="$items" />', ['items' => [['label' => 'Step 1', 'href' => $bad, 'action' => 'Open 1'], ['label' => 'Step 2', 'href' => '/two', 'action' => 'Open 2']]]);
        $this->assertStringNotContainsString('Open 1', $check, 'no action without a safe link');
        $this->assertStringContainsString('href="/two">Open 2</a>', $check);

        $lang = Blade::render('<x-oc::language-menu value="en" :options="$options" />', ['options' => ['en' => ['label' => 'English', 'href' => $bad], 'nl' => ['label' => 'Nederlands', 'href' => '/nl']]]);
        $this->assertMatchesRegularExpression('#<button class="oc-dropdown-item" lang="en"\s+type="button" value="en"#', $lang);
        $this->assertStringContainsString('href="/nl" hreflang="nl"', $lang);

        $row = Blade::render('<x-oc::link-row :links="$links" />', ['links' => [['label' => 'Link 1', 'href' => $bad], ['label' => 'Link 2', 'href' => 'https://company1.example']]]);
        $this->assertStringContainsString('<li><span>Link 1</span></li>', $row);
        $this->assertStringContainsString('href="https://company1.example"  rel="noopener"', $row);

        $foot = Blade::render('<x-oc::footerbar :links="$links">Company 1</x-oc::footerbar>', ['links' => [['label' => 'Link 1', 'href' => $bad]]]);
        $this->assertStringContainsString('<li><span>Link 1</span></li>', $foot);

        $head = Blade::render('<x-oc::block.app-header :nav-items="$items" />', ['items' => [['label' => 'Item 1', 'current' => true]]]);
        $this->assertMatchesRegularExpression('#<span class="oc-navmenu-link" aria-current="page">Item 1</span>#', $head);
    }

    public function test_a_stringable_is_no_link_in_php_as_in_javascript(): void
    {
        $this->assertNull(Href::safe(new HtmlString('/about')));
        $this->assertNull(Href::safe(new class () implements \Stringable {
            public function __toString(): string
            {
                return '/about';
            }
        }));
        $this->assertSame('/about', Href::safe('/about'));
        $this->assertSame('/about', Href::safe((string) new HtmlString('/about')), 'cast it yourself');

        $clean = Attrs::clean(['href' => new HtmlString('/about'), 'title' => new HtmlString('Text 1'), 'action' => ['x']]);
        $this->assertArrayHasKey('href', $clean);
        $this->assertNull($clean['href'], 'a Stringable link is no link, also over a default of merge()');
        $this->assertNull($clean['action']);
        $this->assertSame('Text 1', $clean['title'], 'other attributes still read a Stringable as text');
    }

    /** @return array<string, array{0: mixed, 1: mixed, 2: string}> value, max, expected --oc-rating */
    public static function ratings(): array
    {
        return [
            'NAN' => [NAN, 5, '0'],
            'INF' => [INF, 5, '0'],
            '-INF' => [-INF, 5, '0'],
            'text' => ['On request', 5, '0'],
            'numeric text' => ['4.5', 5, '4.5'],
            '1e20' => [1e20, 5, '5'],
            'max NAN' => [3, NAN, '3'],
            'max INF' => [3, INF, '3'],
            'max 0' => [3, 0, '3'],
        ];
    }

    #[DataProvider('ratings')]
    public function test_free_rating_survives_bad_numbers(mixed $value, mixed $max, string $expected): void
    {
        $html = Blade::render('<x-oc::rating :value="$value" :max="$max" />', ['value' => $value, 'max' => $max]);
        $this->assertStringContainsString('--oc-rating: '.$expected, $html);
        $this->assertStringNotContainsStringIgnoringCase('nan', $html);
        $this->assertStringNotContainsStringIgnoringCase('inf', $html);
        $this->assertStringContainsString('out of 5"', $html, 'a bad max is 5 stars');
    }

    public function test_icon_only_combobox_gets_the_icon_only_class_for_the_invisible_selection(): void
    {
        // 0.18.1: the hidden label of an icon-only trigger is never shown as a grey selection over the icon; the CSS rule
        // (.oc-combobox--icon-only:not([data-typing]) > .oc-combobox-input::selection) and combobox.js need this markup.
        $html = Blade::render('<x-oc::combobox size="header" icon-only trigger-aria-label="Language" :options="$options" selected="nl" />', ['options' => ['nl' => 'Nederlands', 'en' => 'English']]);
        $this->assertStringContainsString('oc-combobox--icon-only', $html);
        $this->assertStringContainsString('aria-label="Language"', $html);
        $this->assertStringNotContainsString('select()', $html);
    }
}
