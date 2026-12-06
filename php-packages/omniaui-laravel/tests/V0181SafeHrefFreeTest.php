<?php

// File: tests/V0181SafeHrefFreeTest.php
// Map: six script-href spellings in every href / src / action prop and item of the free blocks and components -> no
// "javascript:" in the output (also not after entity decoding) and no href="#" -> safe links stay links -> team-list with
// array values renders without an exception
// Regression (0.18.1): these views wrote hrefs straight from props and items (a javascript: link ran on a click) and fell back
// to href="#" without one; team-list crashed on an array name or label.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0181SafeHrefFreeTest extends TestCase
{
    private const BAD = ['javascript:alert(1)', ' JaVaScRiPt:alert(1)', "\tjavascript:x", '&#106;avascript:x', '&#106avascript:x', '&#x6A;avascript:x'];

    /** @return array<string, array{0: string, 1: callable(string): array}> view blade + data per href */
    private function cases(): array
    {
        $link = fn (string $h) => ['label' => 'Link 1', 'href' => $h];

        return [
            'footer' => ['<x-oc::block.footer :columns="$columns" copyright="Company 1" />', fn ($h) => ['columns' => [['title' => 'Column 1', 'links' => [$link($h), $link($h)]]]]],
            'site-header' => ['<x-oc::block.site-header brand="Company 1" :brand-href="$h" />', fn ($h) => ['h' => $h]],
            'site-header mark' => ['<x-oc::block.site-header :brand-mark="[\'name\' => \'Company 1\']" :brand-href="$h" />', fn ($h) => ['h' => $h]],
            'site-footer' => ['<x-oc::block.site-footer brand="Company 1" :brand-href="$h" :columns="$columns" :contact="$contact" :social="$social" :legal="$legal" :newsletter="$newsletter" copyright="Company 1" />', fn ($h) => [
                'h' => $h,
                'columns' => [['title' => 'Column 1', 'links' => [$link($h)], 'lines' => [['label' => 'Line 1', 'href' => $h]], 'more' => [['title' => 'More', 'links' => [$link($h)]]]]],
                'contact' => ['title' => 'Contact', 'lines' => [['label' => 'info@company1.example', 'href' => $h]]],
                'social' => [['label' => 'Social 1', 'href' => $h, 'icon' => 'mdi:web']],
                'legal' => [$link($h)],
                'newsletter' => ['action' => $h, 'button' => 'Subscribe'],
            ]],
            'site-footer center' => ['<x-oc::block.site-footer variant="center" brand="Company 1" :brand-href="$h" :row="$row" :social="$social" />', fn ($h) => [
                'h' => $h, 'row' => [$link($h)], 'social' => [['label' => 'Social 1', 'href' => $h, 'icon' => 'mdi:web']],
            ]],
            'app-shell' => ['<x-oc::block.app-shell :breadcrumbs="$crumbs">Page 1</x-oc::block.app-shell>', fn ($h) => ['crumbs' => [$link($h), $link($h), ['label' => 'Page 1', 'href' => $h]]]],
            'login-02' => ['<x-oc::block.login-02 logo="Company 1" :logo-href="$h" :forgot-href="$h" :form="[\'action\' => $h]" />', fn ($h) => ['h' => $h]],
            'signup-02' => ['<x-oc::block.signup-02 logo="Company 1" :logo-href="$h" :terms-href="$h" :form="[\'action\' => $h]" />', fn ($h) => ['h' => $h]],
            'otp-02' => ['<x-oc::block.otp-02 logo="Company 1" :logo-href="$h" :form="[\'action\' => $h]" />', fn ($h) => ['h' => $h]],
            'auth-split' => ['<x-oc::block.auth-split logo="Company 1" :logo-href="$h" :forgot-href="$h" :action="$h" :photo="$h" />', fn ($h) => ['h' => $h]],
            'showcase' => ['<x-oc::block.showcase :projects="$projects" />', fn ($h) => ['projects' => [['name' => 'Project 1', 'href' => $h, 'image' => $h]]]],
            'product-grid' => ['<x-oc::block.product-grid :products="$products" />', fn ($h) => ['products' => [['name' => 'Product 1', 'href' => $h]]]],
            'contact-form' => ['<x-oc::block.contact-form :action="$h" :again-href="$h" :cards="$cards" sent />', fn ($h) => ['h' => $h, 'cards' => [['title' => 'Card 1', 'lines' => [['info@company1.example', $h]]]]]],
            'contact-form form' => ['<x-oc::block.contact-form :action="$h" />', fn ($h) => ['h' => $h]],
            'contact-grid' => ['<x-oc::block.contact-grid :cards="$cards" />', fn ($h) => ['cards' => [['title' => 'Card 1', 'lines' => [['text' => 'Line 1', 'href' => $h]]], ['title' => 'Card 2', 'address' => true, 'lines' => [['text' => 'Line 2', 'href' => $h]]]]]],
            'team-list' => ['<x-oc::block.team-list :members="$members" />', fn ($h) => ['members' => [['name' => 'Customer 1', 'menu' => [$link($h), ['label' => 'Remove']]]]]],
            'portfolio-grid' => ['<x-oc::block.portfolio-grid link="All projects" :link-href="$h" :projects="$projects" />', fn ($h) => ['h' => $h, 'projects' => [['name' => 'Project 1', 'href' => $h, 'image' => $h]]]],
            'doc-viewer' => ['<x-oc::doc-viewer :items="$items" />', fn ($h) => ['items' => [['label' => 'Doc 1', 'src' => $h, 'download' => $h], ['label' => 'Doc 2', 'type' => 'video', 'src' => $h, 'download' => $h]]]],
            'hover-card' => ['<x-oc::hover-card label="Customer 1" :href="$h">Card</x-oc::hover-card>', fn ($h) => ['h' => $h]],
            'media-card' => ['<x-oc::media-card title="Video 1" :href="$h" :thumb="[\'src\' => $h]" />', fn ($h) => ['h' => $h]],
            'media-row' => ['<x-oc::media-row title="Video 1" :href="$h" />', fn ($h) => ['h' => $h]],
            'message' => ['<x-oc::message text="Hello" :quote="[\'href\' => $h, \'sender\' => \'Customer 1\', \'text\' => \'Hi\']" :attachments="$files" />', fn ($h) => ['h' => $h, 'files' => [
                ['name' => 'file-1.pdf', 'href' => $h, 'image' => $h], ['kind' => 'image', 'href' => $h, 'src' => $h, 'alt' => 'Image 1'],
            ]]],
            'shot-grid' => ['<x-oc::shot-grid :items="$items" />', fn ($h) => ['items' => [['src' => '/shot-1.png', 'alt' => 'Shot 1', 'href' => $h], ['src' => $h, 'alt' => 'Shot 2']]]],
            'shot-grid lightbox' => ['<x-oc::shot-grid lightbox :items="$items" />', fn ($h) => ['items' => [['src' => $h, 'alt' => 'Shot 1'], ['src' => '/shot-2.png', 'alt' => 'Shot 2']]]],
            'stack-card' => ['<x-oc::stack-card title="Playlist 1" :href="$h" />', fn ($h) => ['h' => $h]],
            'tint-card' => ['<x-oc::tint-card title="Card 1" :href="$h">Text</x-oc::tint-card>', fn ($h) => ['h' => $h]],
            'tint-card title' => ['<x-oc::tint-card title="Card 1" :title-href="$h">Text</x-oc::tint-card>', fn ($h) => ['h' => $h]],
            'combobox' => ['<x-oc::combobox :options="[\'a\' => \'Option 1\']" :manage-href="$h" />', fn ($h) => ['h' => $h]],
            'project-card' => ['<x-oc::project-card name="Project 1" :href="$h" :image="$h" />', fn ($h) => ['h' => $h]],
            'brand-mark' => ['<x-oc::brand-mark name="Company 1" :href="$h" />', fn ($h) => ['h' => $h]],
            'dropdown.item' => ['<x-oc::dropdown.item :href="$h">Item 1</x-oc::dropdown.item>', fn ($h) => ['h' => $h]],
            'live-frame' => ['<x-oc::live-frame :src="$h" title="Page 1" />', fn ($h) => ['h' => $h]],
            'data-table' => ['<x-oc::data-table table-id="t1" :columns="[[\'key\' => \'name\', \'header\' => \'Name\']]" :rows="$rows" />', fn ($h) => ['rows' => [['key' => '1', 'cells' => ['name' => 'Customer 1'], 'href' => $h]]]],
        ];
    }

    private function assertNoScript(string $html, string $label): void
    {
        $decoded = html_entity_decode(html_entity_decode($html, ENT_QUOTES | ENT_HTML5), ENT_QUOTES | ENT_HTML5);
        foreach ([$html, $decoded] as $text) {
            $this->assertDoesNotMatchRegularExpression('/javascript:|avascript:/i', $text, $label);
        }
        $this->assertStringNotContainsString('href="#"', $html, $label);
        $this->assertStringNotContainsString('href=""', $html, $label);
    }

    public function test_no_script_href_in_any_view(): void
    {
        foreach ($this->cases() as $name => [$blade, $data]) {
            foreach (self::BAD as $bad) {
                $this->assertNoScript($this->render($blade, $data($bad)), $name.' with '.json_encode($bad));
            }
        }
    }

    public function test_safe_links_stay_links(): void
    {
        foreach ($this->cases() as $name => [$blade, $data]) {
            $html = $this->render($blade, $data('/page-1'));
            $this->assertStringContainsString('/page-1', $html, $name);
            $this->assertStringNotContainsString('href="#"', $html, $name);
        }
    }

    public function test_without_a_safe_href_the_element_keeps_its_class(): void
    {
        $bad = 'javascript:alert(1)';
        $this->assertElement($this->render('<x-oc::block.site-header brand="Company 1" :brand-href="$h" />', ['h' => $bad]), 'span', 'oc-site-header__brand');
        $this->assertElement($this->render('<x-oc::brand-mark name="Company 1" :href="$h" />', ['h' => $bad]), 'span', 'oc-brand-mark');
        $this->assertElement($this->render('<x-oc::block.auth-split logo="Company 1" :logo-href="$h" />', ['h' => $bad]), 'span', 'oc-block-authsplit-logo');
        $this->assertElement($this->render('<x-oc::block.login-02 logo="Company 1" :logo-href="$h" />', ['h' => $bad]), 'span', 'oc-block-authduo-logo');
        $this->assertElement($this->render('<x-oc::block.showcase :projects="[[\'name\' => \'Project 1\', \'href\' => $h]]" />', ['h' => $bad]), 'span', 'oc-product-card p-0 overflow-hidden');
        $this->assertElement($this->render('<x-oc::block.product-grid :products="[[\'name\' => \'Product 1\', \'href\' => $h]]" />', ['h' => $bad]), 'div', 'oc-product-card');
        $this->assertElement($this->render('<x-oc::block.contact-form :again-href="$h" sent />', ['h' => $bad]), 'button', 'oc-btn oc-btn--outline', ['type' => 'button', 'data-contact-again' => null]);
        $this->assertElement($this->render('<x-oc::block.portfolio-grid link="All projects" :link-href="$h" />', ['h' => $bad]), 'span', 'oc-link-arrow', [], 'All projects');
        $this->assertElement($this->render('<x-oc::hover-card label="Customer 1" :href="$h">Card</x-oc::hover-card>', ['h' => $bad]), 'button', 'oc-hover-card-trigger oc-btn oc-btn--link p-0', ['type' => 'button', 'interestfor' => null]);
        $this->assertElement($this->render('<x-oc::message :quote="[\'href\' => $h, \'sender\' => \'Customer 1\', \'text\' => \'Hi\']" />', ['h' => $bad]), 'span', 'oc-message__quote');
        $this->assertElement($this->render('<x-oc::project-card name="Project 1" />'), 'span', 'oc-project-card');
        // the form posts to the page itself: no action attribute at all
        $this->assertStringNotContainsString('action=', $this->render('<x-oc::block.contact-form :action="$h" />', ['h' => $bad]));
        $this->assertStringNotContainsString('action=', $this->render('<x-oc::block.login-02 :form="[\'action\' => $h]" />', ['h' => $bad]));
        // the last breadcrumb is the current page; a middle crumb without a safe href is plain text, not the current page
        $shell = $this->render('<x-oc::block.app-shell :breadcrumbs="$c">Page</x-oc::block.app-shell>', ['c' => [['label' => 'Home', 'href' => '/'], ['label' => 'Middle', 'href' => $bad], ['label' => 'Page 1']]]);
        $this->assertSame(1, substr_count($shell, 'aria-current="page"'));
        $this->assertStringContainsString('<li class="oc-breadcrumb-item">Middle</li>', $shell);
        $this->assertStringContainsString('<li class="oc-breadcrumb-item" aria-current="page">Page 1</li>', $shell);
    }

    public function test_team_list_with_array_values_renders(): void
    {
        $members = [
            ['name' => ['x'], 'email' => ['x'], 'initials' => ['x'], 'role' => ['x'], 'roleVariant' => ['x'], 'menuLabel' => ['x'], 'menuId' => ['x'],
                'menu' => [['label' => ['x'], 'href' => ['x']], 'string item', ['separator' => true], ['label' => 'Edit', 'href' => '/members/1']]],
            'string member',
            ['name' => 'Customer 1', 'menu' => 'not a list'],
        ];
        $html = $this->render('<x-oc::block.team-list :members="$members" />', ['members' => $members]);
        $this->assertStringNotContainsString('Array', $html);
        $this->assertStringContainsString('Customer 1', $html);
        $this->assertStringContainsString('href="/members/1"', $html);
        $this->assertSame(2, substr_count($html, 'oc-block-team-row'));
        $this->assertStringContainsString('aria-label="Member actions"', $html);
        $this->assertStringContainsString('<span class="oc-avatar">C1</span>', $html);
    }
}
