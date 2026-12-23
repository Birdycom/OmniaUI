<?php

// File: tests/V0181CommandTest.php
// Map: <x-oc::command> -> the input is the combobox (aria-controls the list) -> every row has an id -> aria-activedescendant
//      points at the selected row (items prop and slot items)
// Regression (0.18.1): the command markup had no row ids and no aria-activedescendant (ARIA 1.2 combobox pattern).

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0181CommandTest extends TestCase
{
    public function test_items_prop_rows_have_ids_and_the_selected_one_is_active(): void
    {
        $html = $this->render('<x-oc::command id="cmd" :items="[[\'group\' => \'Invoices\'], [\'label\' => \'New invoice\', \'selected\' => true], [\'label\' => \'All invoices\'], [\'separator\' => true], [\'label\' => \'Customer 1\']]" />');
        $this->assertStringContainsString('<div class="oc-command" id="cmd">', $html);
        $this->assertMatchesRegularExpression('/<input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-autocomplete="list"\s+aria-activedescendant="cmd-option-New_20_invoice"/', $html);
        $this->assertStringContainsString('<ul class="oc-command-list" role="listbox" tabindex="-1" id="cmd-list">', $html);
        foreach (['cmd-option-New_20_invoice', 'cmd-option-All_20_invoices', 'cmd-option-Customer_20_1'] as $id) {
            $this->assertStringContainsString('<li class="oc-command-item" id="'.$id.'" role="option"', $html);
        }
        $this->assertStringNotContainsString('aria-haspopup', $html);
    }

    public function test_slot_items_get_ids_and_the_selected_one_is_active(): void
    {
        $html = $this->render('<x-oc::command><x-oc::command.group label="Invoices"><x-oc::command.item value="new" selected>New invoice</x-oc::command.item><x-oc::command.item id="all">All invoices</x-oc::command.item></x-oc::command.group></x-oc::command>');
        preg_match('/<li id="([^"]+)" role="option" data-value="new" aria-selected="true" class="oc-command-item"/', $html, $m);
        $this->assertNotEmpty($m, $html);
        $this->assertStringContainsString('aria-activedescendant="'.$m[1].'"', $html);
        $this->assertStringContainsString('<li id="all" role="option" class="oc-command-item"', $html);
        preg_match('/aria-controls="([^"]+)"/', $html, $c);
        $this->assertStringContainsString('<ul class="oc-command-list" role="listbox" tabindex="-1" id="'.$c[1].'">', $html);
    }

    public function test_without_a_selected_row_no_active_descendant(): void
    {
        $html = $this->render('<x-oc::command :items="[[\'label\' => \'New invoice\']]" />');
        $this->assertStringNotContainsString('aria-activedescendant', $html);
        $this->assertStringContainsString('role="combobox"', $html);
    }

    public function test_ids_are_stable_and_the_label_defaults_to_search_commands(): void
    {
        // Bugscan 0.18.1: the ids came from uniqid() (other on every render); now from the id attribute and the rows.
        $tpl = '<x-oc::command id="cmd" :items="[[\'label\' => \'New invoice\', \'selected\' => true], [\'label\' => \'New invoice\'], [\'label\' => \'Customer 1\', \'value\' => \'c1\']]" />';
        $a = $this->render($tpl);
        $this->assertSame($a, $this->render($tpl));
        preg_match_all('/<li class="oc-command-item" id="([^"]+)"/', $a, $m);
        $this->assertSame(['cmd-option-New_20_invoice', 'cmd-option-New_20_invoice--2', 'cmd-option-c1'], $m[1]);
        $this->assertStringContainsString('aria-activedescendant="cmd-option-New_20_invoice"', $a);
        // Slot items: <palette id>-option-<value, else the row text>; a repeat gets ~2; an own id stays.
        $slot = '<x-oc::command id="cmd"><x-oc::command.item value="new" selected>New invoice</x-oc::command.item><x-oc::command.item>All invoices</x-oc::command.item><x-oc::command.item>All invoices</x-oc::command.item><x-oc::command.item id="own">Own</x-oc::command.item></x-oc::command>';
        $b = $this->render($slot);
        $this->assertSame($b, $this->render($slot));
        foreach (['cmd-option-new', 'cmd-option-All_20_invoices', 'cmd-option-All_20_invoices--2', 'own'] as $id) {
            $this->assertStringContainsString('<li id="'.$id.'"', $b);
        }
        $this->assertStringNotContainsString('data-oc-command-key', $b);
        $this->assertStringContainsString('aria-activedescendant="cmd-option-new"', $b);
        // The same accessible name as React and Vue; label overrides it, an empty label falls back.
        $this->assertStringContainsString('aria-label="Search commands"', $a);
        $this->assertStringContainsString('aria-label="Find"', $this->render('<x-oc::command label="Find" />'));
        $this->assertStringContainsString('aria-label="Search commands"', $this->render('<x-oc::command label="" />'));
    }

    public function test_two_palettes_without_an_id_never_share_ids(): void
    {
        // Bugscan 0.18.1 (round 2): two palettes on one page had the same row ids; each now gets its own base.
        $one = '<x-oc::command :items="[[\'label\' => \'New invoice\', \'selected\' => true]]"><x-oc::command.item selected>Open</x-oc::command.item></x-oc::command>';
        $html = $this->render($one.$one);
        preg_match_all('/\bid="([^"]+)"/', $html, $m);
        $this->assertSame(count($m[1]), count(array_unique($m[1])), 'duplicate ids: '.implode(', ', $m[1]));
        preg_match_all('/aria-activedescendant="([^"]+)"/', $html, $a);
        $this->assertCount(2, $a[1]);
        foreach ($a[1] as $active) {
            $this->assertContains($active, $m[1]);
        }
        $this->assertNotSame($a[1][0], $a[1][1]);
    }

    public function test_an_aria_label_on_the_palette_names_the_input_not_the_root(): void
    {
        $html = $this->render('<x-oc::command id="cmd" aria-label="Quick actions" />');
        $this->assertStringContainsString('<div class="oc-command" id="cmd">', $html);
        $this->assertStringContainsString('aria-label="Quick actions">', $html);
        $this->assertSame(1, substr_count($html, 'aria-label='));
        $by = $this->render('<x-oc::command id="cmd" aria-labelledby="cmd-title" />');
        $this->assertStringContainsString('<div class="oc-command" id="cmd">', $by);
        $this->assertStringContainsString('aria-labelledby="cmd-title"', $by);
        $this->assertStringNotContainsString('aria-label=', $by);
    }

    public function test_a_value_with_a_tilde_never_meets_a_repeat_and_two_renders_are_equal(): void
    {
        // Round 3 of the 0.18.1 bugscan: values x, x, x~2 gave two rows with the id "…-x_7e2".
        $tpl = '<x-oc::command id="cmd" :items="[[\'label\' => \'One\', \'value\' => \'x\'], [\'label\' => \'Two\', \'value\' => \'x\'], [\'label\' => \'Three\', \'value\' => \'x~2\']]"><x-oc::command.item value="x">Four</x-oc::command.item><x-oc::command.item value="x~2">Five</x-oc::command.item></x-oc::command>';
        $html = $this->render($tpl);
        preg_match_all('/\bid="(cmd-option-[^"]+)"/', $html, $m);
        $this->assertSame(['cmd-option-x', 'cmd-option-x--2', 'cmd-option-x_7e_2', 'cmd-option-x--3', 'cmd-option-x_7e_2--2'], $m[1]);
        $this->assertSame($html, $this->render($tpl));
    }

    public function test_ids_count_from_one_again_for_every_request(): void
    {
        \Omniacss\Laravel\Ids::flush();
        $first = $this->render('<x-oc::command />');
        event(new \Illuminate\Foundation\Http\Events\RequestHandled(request(), response('')));
        $this->assertSame($first, $this->render('<x-oc::command />'));
        $this->assertStringContainsString('id="oc-command-1"', $first);
    }
}
