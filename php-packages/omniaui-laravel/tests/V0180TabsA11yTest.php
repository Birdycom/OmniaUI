<?php

// File: tests/V0180TabsA11yTest.php | Map: compound tabs: aria-controls only for a panel in the slot -> props API buttons mode:
//   aria-controls stays (oc-tabs.js) -> other aria-controls in a panel stay
// Regression (0.18.0): a tab pointed aria-controls at a panel id that was not in the DOM (a panel left out, e.g. only the
// active one rendered by Livewire). A compound tab now only gets aria-controls for a panel in the slot; buttons mode keeps it.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0180TabsA11yTest extends TestCase
{
    public function test_compound_tabs_only_point_at_panels_in_the_slot(): void
    {
        $html = $this->render(<<<'BLADE'
            <x-oc::tabs name="t" active="a">
              <x-oc::tabs.list><x-oc::tabs.trigger value="a">A</x-oc::tabs.trigger><x-oc::tabs.trigger value="b">B</x-oc::tabs.trigger></x-oc::tabs.list>
              <x-oc::tabs.content value="a"><button aria-controls="elsewhere">Menu</button></x-oc::tabs.content>
            </x-oc::tabs>
            BLADE);
        $this->assertElement($html, 'button', 'oc-tab-trigger', ['id' => 't-tab-a', 'aria-controls' => 't-a']);
        $this->assertMatchesRegularExpression('/<button[^>]*id="t-tab-b"[^>]*>/', $html);
        preg_match('/<button[^>]*id="t-tab-b"[^>]*>/', $html, $b);
        $this->assertStringNotContainsString('aria-controls', $b[0]);
        // an aria-controls that is not on a tab is left alone
        $this->assertStringContainsString('<button aria-controls="elsewhere">Menu</button>', $html);
    }

    /** Buttons mode keeps aria-controls on every tab: oc-tabs.js finds the panels by it, also outside the slot. */
    public function test_buttons_mode_keeps_aria_controls_for_panels_outside_the_slot(): void
    {
        $html = $this->render('<x-oc::tabs name="m" mode="buttons" :tabs="[\'One\', \'Two\']"><div class="oc-tab-panel is-active" id="m-1">1</div></x-oc::tabs>');
        $this->assertStringContainsString('aria-controls="m-1"', $html);
        $this->assertStringContainsString('aria-controls="m-2"', $html);
    }
}
