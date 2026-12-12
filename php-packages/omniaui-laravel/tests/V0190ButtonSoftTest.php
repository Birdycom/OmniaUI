<?php

// File: tests/V0190ButtonSoftTest.php
// Map: x-oc::button variant="soft" (0.19.0) -> .oc-btn--soft with sizes, icon, loading, disabled and as a link
//      -> tone adds .oc-btn--soft-{tone} (only with variant soft, only known tones) -> module and the --oc-btn-tone variable

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0190ButtonSoftTest extends TestCase
{
    public function test_soft_variant_with_sizes_and_icon(): void
    {
        $html = $this->render('<x-oc::button variant="soft" size="xs">Extra small</x-oc::button><x-oc::button variant="soft" size="lg">Large</x-oc::button><x-oc::button variant="soft" icon aria-label="Add to favorites">*</x-oc::button>');
        $this->assertStringContainsString('class="oc-btn oc-btn--soft oc-btn--xs"', $html);
        $this->assertStringContainsString('class="oc-btn oc-btn--soft oc-btn--lg"', $html);
        $this->assertStringContainsString('class="oc-btn oc-btn--soft oc-btn--icon"', $html);
    }

    public function test_soft_variant_loading_disabled_and_link(): void
    {
        $html = $this->render('<x-oc::button variant="soft" loading>Saving</x-oc::button><x-oc::button variant="soft" disabled>Archived</x-oc::button><x-oc::button variant="soft" href="/customers">Customers</x-oc::button>');
        $this->assertMatchesRegularExpression('/<button(?=[^>]*class="oc-btn oc-btn--soft")(?=[^>]*aria-busy="true")[^>]*disabled[^>]*>Saving/', $html);
        $this->assertMatchesRegularExpression('/<button(?=[^>]*class="oc-btn oc-btn--soft")[^>]*disabled[^>]*>Archived/', $html);
        $this->assertMatchesRegularExpression('/<a(?=[^>]*class="oc-btn oc-btn--soft")[^>]*href="\/customers"/', $html);
        $this->assertStringNotContainsString('oc-btn--soft-', $html);
    }

    public function test_tone_colours_the_soft_gradient(): void
    {
        $html = $this->render('<x-oc::button variant="soft" tone="success">Success</x-oc::button><x-oc::button variant="soft" tone="destructive" size="sm">Destructive</x-oc::button>');
        $this->assertStringContainsString('class="oc-btn oc-btn--soft oc-btn--soft-success"', $html);
        $this->assertStringContainsString('class="oc-btn oc-btn--soft oc-btn--sm oc-btn--soft-destructive"', $html);
    }

    public function test_tone_only_with_soft_and_only_known_tones(): void
    {
        $html = $this->render('<x-oc::button variant="outline" tone="success">Outline</x-oc::button><x-oc::button variant="soft" tone="bogus">Bogus</x-oc::button>');
        $this->assertStringContainsString('class="oc-btn oc-btn--outline"', $html);
        $this->assertStringContainsString('class="oc-btn oc-btn--soft"', $html);
        $this->assertStringNotContainsString('oc-btn--soft-', $html);
    }

    public function test_module_and_own_colour_variable(): void
    {
        $html = $this->render('<x-oc::button variant="soft" module="green">Module green</x-oc::button><x-oc::button variant="soft" style="--oc-btn-tone: var(--color-coral-60)">Own colour</x-oc::button>');
        $this->assertMatchesRegularExpression('/<button(?=[^>]*class="oc-btn oc-btn--soft")[^>]*data-module="green"/', $html);
        $this->assertMatchesRegularExpression('/style="--oc-btn-tone: var\(--color-coral-60\);?"/', $html);
    }

    public function test_a_soft_tone_variant_is_not_lost_next_to_the_same_tone(): void
    {
        // regression: the tone key used to overwrite the variant key soft-primary with false
        $html = $this->render('<x-oc::button variant="soft-primary" tone="primary">Row action</x-oc::button><x-oc::button variant="soft-info" tone="success">Info</x-oc::button>');
        $this->assertStringContainsString('class="oc-btn oc-btn--soft-primary"', $html);
        $this->assertStringContainsString('class="oc-btn oc-btn--soft-info"', $html);
        $this->assertStringNotContainsString('oc-btn--soft-success', $html);
    }
}
