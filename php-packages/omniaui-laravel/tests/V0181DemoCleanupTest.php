<?php

// File: tests/V0181DemoCleanupTest.php | Map: components without props (attachment list, cookie consent, doc viewer, prose)
//   -> hero-orbit / hero-code without marks or tiles -> route-steps / type-picker empty line (no data vs. no match)
// Regression (0.18.1, demo clean-up): without props these components printed demo content (file names, Brochure 2026,
// cookie categories with demo texts, a kitchen article with Customer 8, links to "#"). Route-steps and type-picker said
// "No ... matches your search" while nothing was searched and there simply was no data.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0181DemoCleanupTest extends TestCase
{
    private const DEMO = '/Project \d|Customer \d|Company \d|Brochure|Site visit|kitchen|Anonymous visit|Embedded videos|href="#/';

    public function test_attachment_list_renders_nothing_without_items(): void
    {
        $this->assertSame('', trim($this->render('<x-oc::attachment.list />')));
        $this->assertSame('', trim($this->render('<x-oc::attachment.list as="div" stack />')));

        $own = $this->render('<x-oc::attachment.list :items="[[\'name\' => \'Plan 1.pdf\', \'size\' => \'1 MB\', \'href\' => \'/plan-1.pdf\']]" />');
        $this->assertElement($own, 'ul', 'oc-attachment-list', ['aria-label' => 'Files in this message']);
        $this->assertSame(1, substr_count($own, '<li>'));
        $this->assertStringContainsString('Plan 1.pdf', $own);

        $slot = $this->render('<x-oc::attachment.list as="div"><span class="mine">x</span></x-oc::attachment.list>');
        $this->assertStringContainsString('<span class="mine">x</span>', $slot);
    }

    public function test_cookie_consent_without_props_has_no_demo_categories_text_or_links(): void
    {
        $html = $this->render('<x-oc::cookie-consent manual />');
        $this->assertDoesNotMatchRegularExpression(self::DEMO, $html);
        $this->assertStringNotContainsString('oc-cookie-consent__text', $html);
        $this->assertStringNotContainsString('<details', $html);
        $this->assertStringNotContainsString('data-oc-consent="selected"', $html);
        // bugscan 0.18.1: one "OK" button (only the necessary cookies) without categories; the script stays
        $this->assertStringContainsString('<button type="button" class="oc-btn" data-oc-consent="necessary">OK</button>', $html);
        $this->assertSame(1, substr_count($html, 'data-oc-consent="'));
        $this->assertStringContainsString('data-oc-consent="necessary">Got it</button>', $this->render('<x-oc::cookie-consent manual ok-label="Got it" />'));
        $this->assertStringContainsString('We use cookies', $html);
        $this->assertSame(1, substr_count($html, '<script>'));
    }

    public function test_cookie_consent_policy_link_slot_and_categories(): void
    {
        $link = $this->render('<x-oc::cookie-consent manual policy-href="/cookies" />');
        $this->assertStringContainsString('<p class="oc-cookie-consent__text"><a href="/cookies">Read the cookie policy</a></p>', $link);

        $own = $this->render('<x-oc::cookie-consent manual policy-href="/cookies" :categories="$cats">Own text.</x-oc::cookie-consent>', [
            'cats' => [['name' => 'necessary', 'label' => 'Necessary', 'required' => true], ['name' => 'stats', 'label' => 'Stats']],
        ]);
        $this->assertMatchesRegularExpression('#<p class="oc-cookie-consent__text">\s*Own text.\s*</p>#', $own);
        $this->assertStringNotContainsString('href="/cookies"', $own);
        $this->assertSame(2, substr_count($own, 'class="oc-cookie-consent__category"'));
        $this->assertStringContainsString('data-oc-consent="selected">Save choice</button>', $own);
    }

    public function test_doc_viewer_renders_nothing_without_items(): void
    {
        $this->assertSame('', trim($this->render('<x-oc::doc-viewer />')));

        $own = $this->render('<x-oc::doc-viewer id="d" :items="[[\'label\' => \'Plan 1\', \'src\' => \'/plan.pdf\']]" />');
        $this->assertSame(1, substr_count($own, '<figure'));
        $this->assertElement($own, 'dialog', 'oc-doc-viewer-dialog', ['id' => 'd-1']);
    }

    public function test_prose_is_an_empty_wrapper_without_slot(): void
    {
        $this->assertMatchesRegularExpression('#^<article class="oc-prose">\s*</article>$#', trim($this->render('<x-oc::prose />')));
        $this->assertStringContainsString('<p>Own</p>', $this->render('<x-oc::prose><p>Own</p></x-oc::prose>'));
    }

    public function test_hero_orbit_and_hero_code_without_marks_or_tiles(): void
    {
        $orbit = $this->render('<x-oc::block.hero-orbit title="Hero" />');
        $this->assertStringContainsString('oc-block-orbit-ring', $orbit);
        $this->assertStringNotContainsString('oc-block-orbit-mark', $orbit);
        $this->assertStringNotContainsString('oc-icon-tile', $this->render('<x-oc::block.hero-code title="Hero" />'));
    }

    public function test_route_steps_empty_line_without_steps_and_with_steps(): void
    {
        $bare = $this->render('<x-oc::block.route-steps title="Steps" />');
        $this->assertStringContainsString('<p class="oc-block-route-steps-empty" data-none-text="No steps yet." data-empty-text="No step matches your search.">No steps yet.</p>', $bare);
        $this->assertStringNotContainsString('>No step matches your search.<', $bare);

        $own = $this->render('<x-oc::block.route-steps title="Steps" :steps="[]" no-items-text="Add a first step." />');
        $this->assertStringContainsString('data-none-text="Add a first step." data-empty-text="No step matches your search.">Add a first step.</p>', $own);

        // with steps: the search message, hidden until the script finds no match; the none text rides along for the script
        $full = $this->render('<x-oc::block.route-steps title="Steps" :steps="[[\'id\' => \'s1\', \'name\' => \'Step 1\']]" />');
        $this->assertStringContainsString('<p class="oc-block-route-steps-empty" data-none-text="No steps yet." data-empty-text="No step matches your search." hidden>No step matches your search.</p>', $full);
        // the script picks the none text without rows and the search text with rows; bugscan 0.18.1: rows added later by
        // your own script (after "all removed") switch "No steps yet." back (MutationObserver on the list)
        $this->assertStringContainsString('const text = items().length ? empty.dataset.emptyText : empty.dataset.noneText;', $full);
        $this->assertStringContainsString('new MutationObserver(() => { if (!moving) filter(); }).observe(list, { childList: true });', $full);
    }

    public function test_type_picker_empty_line_without_options_and_with_options(): void
    {
        foreach (['pick', 'action'] as $mode) {
            $bare = $this->render('<x-oc::block.type-picker :mode="$mode" />', ['mode' => $mode]);
            $this->assertStringContainsString('<p class="oc-block-type-picker-empty">No block types yet.</p>', $bare);
            $this->assertStringNotContainsString('matches your search', $bare);

            $own = $this->render('<x-oc::block.type-picker :mode="$mode" :options="[]" no-items-text="Nothing to add." />', ['mode' => $mode]);
            $this->assertStringContainsString('<p class="oc-block-type-picker-empty">Nothing to add.</p>', $own);

            $full = $this->render('<x-oc::block.type-picker :mode="$mode" :options="[[\'value\' => \'text\', \'label\' => \'Text\']]" empty-text="No match." />', ['mode' => $mode]);
            $this->assertStringContainsString('<p class="oc-block-type-picker-empty" hidden>No match.</p>', $full);
        }
    }
}
