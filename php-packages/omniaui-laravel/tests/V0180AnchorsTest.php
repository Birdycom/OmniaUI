<?php

// File: tests/V0180AnchorsTest.php
// Map: rating max as a class (3 to 10) or data -> popover content with a Livewire model opens from its trigger (source)

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0180AnchorsTest extends TestCase
{
    public function test_rating_max_three_to_ten_is_a_class(): void
    {
        $three = $this->render('<x-oc::rating :value="2.5" :max="3" />');
        $this->assertStringContainsString('class="oc-rating oc-rating--max-3"', $three);
        $this->assertStringContainsString('style="--oc-rating: 2.5"', $three);
        $this->assertStringNotContainsString('--oc-rating-max', $three);
        $this->assertStringContainsString('aria-label="2.5 out of 3"', $three);

        $ten = $this->render('<x-oc::rating :value="7" :max="10" size="sm" />');
        $this->assertStringContainsString('class="oc-rating oc-rating--sm oc-rating--max-10"', $ten);
        $this->assertStringNotContainsString('--oc-rating-max', $ten);
    }

    public function test_rating_five_needs_nothing_and_another_number_stays_data(): void
    {
        $five = $this->render('<x-oc::rating :value="4" />');
        $this->assertStringContainsString('class="oc-rating"', $five);
        $this->assertStringNotContainsString('oc-rating--max', $five);
        $this->assertStringNotContainsString('--oc-rating-max', $five);

        $twelve = $this->render('<x-oc::rating :value="9" :max="12" />');
        $this->assertStringContainsString('class="oc-rating"', $twelve);
        $this->assertStringContainsString('style="--oc-rating: 9; --oc-rating-max: 12"', $twelve);
    }

    public function test_popover_content_with_a_model_opens_from_its_trigger(): void
    {
        $html = $this->render('<x-oc::popover id="p1" model="open"><x-oc::popover.trigger>Customer</x-oc::popover.trigger><x-oc::popover.content>Details</x-oc::popover.content></x-oc::popover>');
        $this->assertStringContainsString('showPopover({ source: t })', $html);
        $this->assertStringContainsString("x-effect=\"open ? (\$el.matches(':popover-open') || show())", $html);
        $this->assertStringNotContainsString('|| $el.showPopover())', $html);
        $this->assertStringNotContainsString('anchor-name', $html);
    }
}
