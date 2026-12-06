<?php

// File: tests/V0180DemoCleanupTest.php | Map: every free block without props -> no demo data, no "#" links
//   -> props / slots still fill them (spot checks for the blocks that got array props in 0.18.0)
// Regression (0.18.0, demo clean-up): without props or slots a block printed the demo content of its snippet (Company 1,
// Customer 1, Route 1, links to "#", demo menus). Blocks now show only what you pass, like React and Vue.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use PHPUnit\Framework\Attributes\DataProvider;

class V0180DemoCleanupTest extends TestCase
{
    /** Demo data of the snippets: names, places, e-mail addresses and phone numbers. */
    private const DEMO = '/Company \d|Customer \d|Contact \d|Product \d|Project \d|Route \d|Team \d|User \d|company1\.example|Old gate|Town hall|\+32 3|Antwerp|OmniaDesk/';

    public static function blocks(): array
    {
        $out = [];
        foreach (glob(dirname(__DIR__).'/resources/views/components/block/*.blade.php') as $file) {
            $name = basename($file, '.blade.php');
            $out[$name] = [$name];
        }

        return $out;
    }

    #[DataProvider('blocks')]
    public function test_a_block_without_props_shows_no_demo_content(string $name): void
    {
        $html = preg_replace('/<script>.*?<\/script>/s', '', $this->render("<x-oc::block.{$name} />"));

        $this->assertDoesNotMatchRegularExpression(self::DEMO, $html, $name);
        // contact-form links its own "send another message" button to the form
        $this->assertDoesNotMatchRegularExpression('/href="#(?!contact-form")/', $html, $name);
    }

    public function test_the_new_array_props_fill_the_blocks(): void
    {
        $footer = $this->render(<<<'BLADE'
            <x-oc::block.footer :columns="[['title' => 'Docs', 'links' => [['label' => 'Blocks', 'href' => '/blocks']]]]" copyright="© Company 1" />
            BLADE);
        $this->assertStringContainsString('<h4>Docs</h4>', $footer);
        $this->assertStringContainsString('<a href="/blocks">Blocks</a>', $footer);
        $this->assertStringContainsString('<span>© Company 1</span>', $footer);
        $this->assertStringNotContainsString('oc-block-footer-bottom"> <span></span>', $footer);

        $stats = $this->render(<<<'BLADE'
            <x-oc::block.stats :stats="[['value' => '12', 'label' => 'Years']]" />
            BLADE);
        $this->assertStringContainsString('<div class="oc-block-stat-value">12</div>', $stats);

        $counter = $this->render(<<<'BLADE'
            <x-oc::block.stats-counter :stats="[['to' => 640, 'suffix' => '+', 'label' => 'Users']]" />
            BLADE);
        $this->assertStringContainsString("--oc-counter-to: 640; --oc-counter-suffix: '+'", $counter);

        $process = $this->render(<<<'BLADE'
            <x-oc::block.process title="How we work" :steps="[['title' => 'Listen', 'text' => 'We ask.']]" :marquee="['PHP']" />
            BLADE);
        $this->assertStringContainsString('<li><h3>Listen</h3><p>We ask.</p></li>', $process);
        $this->assertSame(2, substr_count($process, 'oc-marquee__item'));

        $team = $this->render(<<<'BLADE'
            <x-oc::block.team-list :members="[['name' => 'Customer 1', 'email' => 'info@customer1.example', 'role' => 'Owner', 'menu' => [['label' => 'Remove']]]]" />
            BLADE);
        $this->assertStringContainsString('<span class="oc-avatar">C1</span>', $team);
        $this->assertStringContainsString('popovertarget="oc-team-menu-0"', $team);

        $spot = $this->render('<x-oc::block.spotlight accent="green" title="Product 1" :modules="[[\'label\' => \'CRM\']]" />');
        $this->assertStringContainsString('oc-spotlight oc-accent--green', $spot);
        $this->assertStringContainsString('<li>CRM</li>', $spot);
    }
}
