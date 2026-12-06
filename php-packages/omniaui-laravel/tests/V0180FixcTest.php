<?php

// File: tests/V0180FixcTest.php
// Map: chart-line axis-width -> card.grid subgrid -> toggle-field align -> dropdown menu roles -> app header and
//      data table block: Omnia tooltip instead of a native title -> product grid block on subgrid
// The 0.18.0 fix round, part C, for Blade.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0180FixcTest extends TestCase
{
    public function test_chart_line_axis_width_sets_the_token(): void
    {
        $series = "[['name' => 'Orders', 'values' => [40, 65, 52, 74]]]";
        $px = $this->render('<x-oc::chart-line :series="'.$series.'" :axis-width="48" />');
        $this->assertStringContainsString('--oc-chart-line-axis-width: 48px', $px);

        $rem = $this->render('<x-oc::chart-line :series="'.$series.'" axis-width="3rem" style="max-inline-size: 40rem" />');
        $this->assertStringContainsString('--oc-chart-line-axis-width: 3rem', $rem);
        $this->assertStringContainsString('max-inline-size: 40rem', $rem);

        $digits = $this->render('<x-oc::chart-line :series="'.$series.'" axis-width="40" />');
        $this->assertStringContainsString('--oc-chart-line-axis-width: 40px', $digits);

        foreach (['3rem; color: red', '-2rem', '"3rem"'] as $bad) {
            $html = $this->render('<x-oc::chart-line :series="'.$series.'" :axis-width="$w" />', ['w' => $bad]);
            $this->assertStringNotContainsString('--oc-chart-line-axis-width', $html, $bad);
        }
        $none = $this->render('<x-oc::chart-line :series="'.$series.'" />');
        $this->assertStringNotContainsString('--oc-chart-line-axis-width', $none);
    }

    public function test_card_grid_subgrid_and_toggle_field_align(): void
    {
        $grid = $this->render('<x-oc::card.grid subgrid min="14rem"><div></div></x-oc::card.grid>');
        $this->assertElement($grid, 'div', 'oc-card-grid oc-card-grid--subgrid');
        $this->assertStringNotContainsString('oc-card-grid--subgrid', $this->render('<x-oc::card.grid><div></div></x-oc::card.grid>'));
        $tracks = $this->render('<x-oc::card.grid subgrid gap="1rem" tracks="auto 1fr"><div></div></x-oc::card.grid>');
        $this->assertStringContainsString('--oc-card-gap: 1rem; --oc-card-tracks: auto 1fr', $tracks);
        $bad = $this->render('<x-oc::card.grid subgrid tracks="auto; color: red"><div></div></x-oc::card.grid>');
        $this->assertStringNotContainsString('--oc-card-tracks', $bad);

        $start = $this->render('<x-oc::toggle-field card align="start" label="Auto backup" description="Every night." />');
        $this->assertElement($start, 'label', 'oc-toggle-field oc-toggle-field--card oc-toggle-field--start');
        $this->assertStringNotContainsString('oc-toggle-field--start', $this->render('<x-oc::toggle-field label="Auto backup" />'));
    }

    public function test_dropdown_has_the_menu_roles(): void
    {
        $html = $this->render('<x-oc::dropdown label="Actions" id="actions" :items="[[\'label\' => \'Edit\', \'href\' => \'/edit\'], [\'separator\' => true]]"><x-oc::dropdown.item>Rename</x-oc::dropdown.item><x-oc::dropdown.item :checked="true">Archived</x-oc::dropdown.item><x-oc::dropdown.item role="option">Own role</x-oc::dropdown.item><x-oc::dropdown.sub label="Share"><x-oc::dropdown.item>Copy link</x-oc::dropdown.item></x-oc::dropdown.sub></x-oc::dropdown>');
        $this->assertElement($html, 'div', 'oc-dropdown-menu', ['id' => 'actions', 'role' => 'menu']);
        $this->assertElement($html, 'button', 'oc-btn oc-btn--outline', ['popovertarget' => 'actions', 'aria-haspopup' => 'menu']);
        $this->assertElement($html, 'a', 'oc-dropdown-item', ['role' => 'menuitem', 'href' => '/edit']);
        $this->assertElement($html, 'div', 'oc-dropdown-separator', ['role' => 'separator']);
        $this->assertElement($html, 'button', 'oc-dropdown-item', ['role' => 'menuitemcheckbox', 'aria-checked' => 'true']);
        $this->assertStringContainsString('role="option"', $html);
        $this->assertStringContainsString('aria-haspopup="menu" aria-expanded="false"', $html);
        $this->assertSame(1, substr_count($html, 'role="option"'));

        $toggle = $this->render('<x-oc::dropdown label="Options" mode="toggle" id="opts" />');
        $this->assertElement($toggle, 'button', 'oc-btn oc-btn--outline', ['aria-controls' => 'opts', 'aria-haspopup' => 'menu']);
    }

    public function test_sidebar_toggle_and_row_actions_use_an_omnia_tooltip(): void
    {
        $header = $this->render('<x-oc::block.app-header toggle-for="shell-toggle" />');
        $this->assertStringNotContainsString('title="Toggle sidebar"', $header);
        $this->assertStringContainsString('data-tooltip="Toggle sidebar"', $header);
        $this->assertMatchesRegularExpression('/class="[^"]*oc-tooltip oc-tooltip--bottom"/', $header);

        $shell = $this->render('<x-oc::block.app-shell />');
        $this->assertStringNotContainsString('title="Toggle sidebar"', $shell);

        // 0.18.0: the block has no demo table of its own; the snippet table goes in through its slots
        $table = $this->render(file_get_contents(__DIR__.'/fixtures/snippet-calls/data-table.blade.php'));
        $this->assertStringNotContainsString('title="Edit"', $table);
        $this->assertStringNotContainsString('title="Delete"', $table);
        $this->assertStringContainsString('data-tooltip="Edit"', $table);
    }

    public function test_product_grid_block_lines_up_the_cards(): void
    {
        $html = $this->render('<x-oc::block.product-grid />');
        $this->assertStringContainsString('class="oc-card-grid oc-card-grid--subgrid"', $html);
    }
}
