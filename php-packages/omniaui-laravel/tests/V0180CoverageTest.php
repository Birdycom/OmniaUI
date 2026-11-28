<?php

// File: tests/V0180CoverageTest.php
// Map: every Blade view that had no test of its own (0.18.0 completeness round) -> renders without props (root class,
//      no Blade left over) -> renders with real data (content in, demo content out) -> menus never write a javascript: href

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use PHPUnit\Framework\Attributes\DataProvider;

class V0180CoverageTest extends TestCase
{
    public static function bareViews(): array
    {
        return [
            'avatar' => ['<x-oc::avatar />', 'oc-avatar'],
            'avatar.group' => ['<x-oc::avatar.group />', 'oc-avatar-group'],
            'button-group' => ['<x-oc::button-group />', 'oc-btn-group'],
            'checkbox' => ['<x-oc::checkbox />', 'type="checkbox"'],
            'counter' => ['<x-oc::counter />', 'oc-counter'],
            'dropzone' => ['<x-oc::dropzone />', 'oc-dropzone'],
            'empty-state' => ['<x-oc::empty-state />', 'oc-empty'],
            'heading' => ['<x-oc::heading />', '<h2'],
            'hover-card' => ['<x-oc::hover-card />', 'oc-hover-card'],
            'item' => ['<x-oc::item />', 'oc-item'],
            'item.group' => ['<x-oc::item.group />', 'oc-item-group'],
            'kbd' => ['<x-oc::kbd />', '<kbd'],
            'label' => ['<x-oc::label />', '<label'],
            'password-input' => ['<x-oc::password-input />', 'type="password"'],
            'separator' => ['<x-oc::separator />', 'oc-separator'],
            'skeleton' => ['<x-oc::skeleton />', 'oc-skeleton'],
            'slider' => ['<x-oc::slider />', 'type="range"'],
            'spinner' => ['<x-oc::spinner />', 'oc-spinner'],
            'tag-input' => ['<x-oc::tag-input />', 'oc-tag-input'],
            'toggle' => ['<x-oc::toggle />', 'oc-toggle'],
            'toggle.group' => ['<x-oc::toggle.group />', 'oc-toggle-group'],
            'checklist.item' => ['<x-oc::checklist.item />', 'oc-checklist'],
            'doc-viewer.media' => ['<x-oc::doc-viewer.media />', 'oc-media-art'],
            'menubar.entries' => ['<x-oc::menubar.entries />', ''],
            'message.divider' => ['<x-oc::message.divider />', 'oc-message'],
            'table.empty' => ['<table><tbody><x-oc::table.empty /></tbody></table>', 'Nothing here yet'],
            'tree.actions' => ['<x-oc::tree.actions />', 'oc-tree-actions'],
        ];
    }

    #[DataProvider('bareViews')]
    public function test_view_renders_without_props(string $blade, string $expect): void
    {
        $html = $this->render($blade);
        if ($expect !== '') {
            $this->assertStringContainsString($expect, $html);
        }
        $this->assertDoesNotMatchRegularExpression('/\{\{|@if|@endif|@foreach/', $html);
    }

    public function test_components_with_real_data(): void
    {
        $html = $this->render('<x-oc::avatar.group><x-oc::avatar size="lg" alt="Customer 1">C1</x-oc::avatar><x-oc::avatar src="/avatar.png" alt="Customer 2" /></x-oc::avatar.group>');
        $this->assertStringContainsString('oc-avatar--lg', $html);
        $this->assertStringContainsString('C1', $html);
        $this->assertStringContainsString('src="/avatar.png"', $html);

        $html = $this->render('<x-oc::checkbox label="Send the invoice by e-mail" name="mail" checked />');
        $this->assertStringContainsString('Send the invoice by e-mail', $html);
        $this->assertStringContainsString('name="mail"', $html);

        $this->assertStringContainsString('--oc-counter-to: 140', $this->render('<x-oc::counter :to="140" suffix="+" />'));
        $html = $this->render('<x-oc::dropzone title="Drop the quote here" hint="PDF or JPG, up to 10 MB" accept=".pdf" />');
        $this->assertStringContainsString('Drop the quote here', $html);
        $this->assertStringContainsString('PDF or JPG, up to 10 MB', $html);
        $this->assertStringContainsString('accept=".pdf"', $html);

        $html = $this->render('<x-oc::empty-state title="No invoices yet" text="Create the first one." />');
        $this->assertStringContainsString('No invoices yet', $html);
        $this->assertStringContainsString('Create the first one.', $html);
        $html = $this->render('<x-oc::heading title="Invoices" description="Open and paid invoices." :level="3" />');
        $this->assertStringContainsString('<h3', $html);
        $this->assertStringContainsString('Open and paid invoices.', $html);
        $html = $this->render('<x-oc::item.group><x-oc::item title="Customer 1" description="Antwerp" href="/customers/1" /></x-oc::item.group>');
        $this->assertStringContainsString('href="/customers/1"', $html);
        $this->assertStringContainsString('Antwerp', $html);
        $html = $this->render('<x-oc::kbd :keys="[\'Ctrl\', \'K\']" />');
        $this->assertStringContainsString('Ctrl', $html);
        $this->assertStringContainsString('K', $html);
        $html = $this->render('<x-oc::password-input label="Password" name="secret" />');
        $this->assertStringContainsString('name="secret"', $html);
        $this->assertStringContainsString('Password', $html);
        $this->assertStringContainsString('or', $this->render('<x-oc::separator label="or" />'));
        $html = $this->render('<x-oc::slider :value="40" :max="200" label="Budget" />');
        $this->assertStringContainsString('value="40"', $html);
        $this->assertStringContainsString('max="200"', $html);
        $this->assertStringContainsString('Saving', $this->render('<x-oc::spinner label="Saving" />'));
        $html = $this->render('<x-oc::tag-input :tags="[\'kitchen\', \'oak\']" name="tags" :suggestions="[\'walnut\']" />');
        $this->assertStringContainsString('name="tags[]" value="kitchen"', $html);
        $this->assertStringContainsString('walnut', $html);
        $html = $this->render('<x-oc::toggle.group label="Align"><x-oc::toggle>Left</x-oc::toggle><x-oc::toggle pressed>Right</x-oc::toggle></x-oc::toggle.group>');
        $this->assertStringContainsString('Left', $html);
        $this->assertStringContainsString('Right', $html);
        $html = $this->render('<x-oc::checklist.item done title="Add a logo" hint="Shown on every invoice" />');
        $this->assertStringContainsString('Add a logo', $html);
        $html = $this->render('<table><tbody><x-oc::table.empty :colspan="4" title="No customers" text="Add the first one." /></tbody></table>');
        $this->assertStringContainsString('colspan="4"', $html);
        $this->assertStringContainsString('No customers', $html);
        $html = $this->render('<x-oc::tree.actions :actions="[[\'label\' => \'Rename\', \'icon\' => \'mdi:pencil\', \'href\' => \'/rename\'], [\'label\' => \'Bad\', \'text\' => \'x\', \'href\' => \'javascript:alert(1)\']]" />');
        $this->assertStringContainsString('href="/rename"', $html);
        $this->assertStringNotContainsString('javascript:', $html);
        $html = $this->render('<x-oc::menubar.entries :items="[[\'label\' => \'Open\', \'href\' => \'/open\'], [\'separator\' => true], [\'label\' => \'Bad\', \'href\' => \'javascript:alert(1)\']]" />');
        $this->assertStringContainsString('href="/open"', $html);
        $this->assertStringNotContainsString('javascript:', $html);
    }

    /** Blocks with their own content in the slots: it replaces the demo content of the snippet. */
    public static function blockSlots(): array
    {
        return [
            'auth' => ['<x-oc::block.auth><p>Own sign-in form</p></x-oc::block.auth>', 'Own sign-in form'],
            'cta' => ['<x-oc::block.cta><x-slot:title>Ready to start?</x-slot:title><x-slot:text>Plan a visit.</x-slot:text></x-oc::block.cta>', 'Ready to start?'],
            'faq' => ['<x-oc::block.faq><x-slot:title>Questions</x-slot:title><p>Own questions</p></x-oc::block.faq>', 'Own questions'],
            'features' => ['<x-oc::block.features><x-slot:title>Why Company 1</x-slot:title><p>Own features</p></x-oc::block.features>', 'Why Company 1'],
            'footer' => ['<x-oc::block.footer><p>© Company 1</p></x-oc::block.footer>', '© Company 1'],
            'forgot-password' => ['<x-oc::block.forgot-password><x-slot:title>Forgot your password?</x-slot:title></x-oc::block.forgot-password>', 'Forgot your password?'],
            'hero-split' => ['<x-oc::block.hero-split><x-slot:title>From quote to invoice</x-slot:title></x-oc::block.hero-split>', 'From quote to invoice'],
            'page-hero' => ['<x-oc::block.page-hero><x-slot:eyebrow>Services</x-slot:eyebrow><x-slot:title>Kitchens made to measure</x-slot:title></x-oc::block.page-hero>', 'Kitchens made to measure'],
            'pricing' => ['<x-oc::block.pricing><x-slot:title>Plans</x-slot:title><p>Own plans</p></x-oc::block.pricing>', 'Own plans'],
            'process' => ['<x-oc::block.process><p>Own steps</p></x-oc::block.process>', 'Own steps'],
            'reset-password' => ['<x-oc::block.reset-password><x-slot:title>New password</x-slot:title></x-oc::block.reset-password>', 'New password'],
            'sidebar-04' => ['<x-oc::block.sidebar-04><x-slot:body><p>Own page</p></x-slot:body></x-oc::block.sidebar-04>', 'Own page'],
            'sidebar-05' => ['<x-oc::block.sidebar-05><x-slot:body><p>Own page</p></x-slot:body></x-oc::block.sidebar-05>', 'Own page'],
            'signup-01' => ['<x-oc::block.signup-01><x-slot:title>Create an account</x-slot:title></x-oc::block.signup-01>', 'Create an account'],
            'signup-02' => ['<x-oc::block.signup-02><x-slot:title>Create an account</x-slot:title></x-oc::block.signup-02>', 'Create an account'],
            'spotlight' => ['<x-oc::block.spotlight><p>Own spotlight</p></x-oc::block.spotlight>', 'Own spotlight'],
            'stats' => ['<x-oc::block.stats><div class="oc-block-stat">140 customers</div></x-oc::block.stats>', '140 customers'],
            'stats-counter' => ['<x-oc::block.stats-counter><div class="oc-block-stat"><x-oc::counter :to="98" suffix="%" /></div></x-oc::block.stats-counter>', '--oc-counter-to: 98'],
            'team-list' => ['<x-oc::block.team-list><p>Customer 1, owner</p></x-oc::block.team-list>', 'Customer 1, owner'],
            'two-factor' => ['<x-oc::block.two-factor><x-slot:key>ABCD EFGH</x-slot:key></x-oc::block.two-factor>', 'ABCD EFGH'],
        ];
    }

    #[DataProvider('blockSlots')]
    public function test_block_takes_real_content(string $blade, string $expect): void
    {
        $html = $this->render($blade);
        $this->assertStringContainsString($expect, $html);
        $this->assertDoesNotMatchRegularExpression('/\{\{|@if|@endif/', $html);
    }

    public function test_p6_menus_never_write_a_javascript_href(): void
    {
        $bad = 'javascript:alert(1)';
        $views = [
            '<x-oc::navmenu :items="[[\'label\' => \'Home\', \'href\' => \''.$bad.'\'], [\'label\' => \'More\', \'children\' => [[\'label\' => \'Docs\', \'href\' => \''.$bad.'\']]]]" />',
            '<x-oc::topbar brand="Company 1" :links="[[\'label\' => \'Home\', \'href\' => \''.$bad.'\']]" />',
            '<x-oc::footerbar :links="[[\'label\' => \'Terms\', \'href\' => \''.$bad.'\']]" />',
            '<x-oc::link-row :links="[[\'label\' => \'Docs\', \'href\' => \''.$bad.'\']]" />',
            '<x-oc::toc :items="[[\'label\' => \'Intro\', \'href\' => \''.$bad.'\']]" />',
            '<x-oc::glass-bar :items="[[\'label\' => \'Home\', \'href\' => \''.$bad.'\']]" />',
            '<x-oc::sidebar.item href="'.$bad.'">Home</x-oc::sidebar.item>',
            '<x-oc::tree :items="[[\'label\' => \'File\', \'href\' => \''.$bad.'\']]" />',
            '<x-oc::block.site-footer :columns="[[\'title\' => \'Company\', \'links\' => [[\'label\' => \'About\', \'href\' => \''.$bad.'\']]]]" />',
        ];
        foreach ($views as $blade) {
            $html = $this->render($blade);
            $this->assertStringNotContainsString('javascript:', strtolower($html), $blade);
            $this->assertMatchesRegularExpression('/Home|Terms|Docs|Intro|File|About/', $html, 'the item is still shown: '.$blade);
        }
    }
}
