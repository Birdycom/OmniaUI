<?php

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use Illuminate\Support\Facades\Blade;
use PHPUnit\Framework\Attributes\DataProvider;

class BlocksTest extends TestCase
{
    public function test_hero_block_renders_default_markup_and_merges_class(): void
    {
        $html = $this->render('<x-oc::block.hero class="my-hero" />');

        $this->assertStringContainsString('class="oc-block-hero my-hero"', $html);
        $this->assertStringContainsString('class="oc-block-hero-badge"', $html);
        $this->assertStringContainsString('Quotes, invoices and stock in one app', $html);
    }

    public function test_hero_named_slots_override_defaults(): void
    {
        $html = $this->render('<x-oc::block.hero><x-slot:title>Custom title</x-slot:title><x-slot:actions><a class="oc-btn" href="/x">Go</a></x-slot:actions></x-oc::block.hero>');

        $this->assertStringContainsString('Custom title', $html);
        $this->assertStringNotContainsString('Quotes, invoices and stock in one app', $html);
        $this->assertStringContainsString('<a class="oc-btn" href="/x">Go</a>', $html);
        $this->assertStringNotContainsString('See the modules', $html);
        // untouched slots keep the snippet content
        $this->assertStringContainsString('New: purchase orders', $html);
    }

    public function test_app_shell_uses_height_prop_and_default_slot(): void
    {
        $html = $this->render('<x-oc::block.app-shell height="30rem"><h1>Page</h1></x-oc::block.app-shell>');

        $this->assertStringContainsString('class="oc-block-shell"', $html);
        $this->assertStringContainsString('style="--oc-block-shell-height: 30rem"', $html);
        $this->assertStringContainsString('<main class="oc-block-shell-content"> <h1>Page</h1> </main>', $html);
        $this->assertStringContainsString('<aside class="oc-sidebar "', $html);
    }

    /** 0.18.0 regression: the snippet's demo class .oc-block-shell--h-30 must not fix the height of the component. */
    public function test_app_shell_height_is_only_set_by_the_prop(): void
    {
        $plain = $this->render('<x-oc::block.app-shell />');
        $this->assertStringContainsString('<div class="oc-block-shell">', $plain);
        $this->assertStringNotContainsString('oc-block-shell--h-', $plain);

        $custom = $this->render('<x-oc::block.app-shell height="42rem" />');
        $this->assertStringContainsString('<div class="oc-block-shell" style="--oc-block-shell-height: 42rem">', $custom);
    }

    /** 0.18.0 regression: showcase / hero-code keep their props next to the snippet's modifier classes. */
    public function test_showcase_card_min_and_hero_code_tiles_stay_adjustable(): void
    {
        $this->assertStringContainsString('<div class="oc-card-grid oc-card-grid--min-20">', $this->render('<x-oc::block.showcase />'));
        $custom = $this->render('<x-oc::block.showcase card-min="14rem" />');
        $this->assertStringContainsString('<div class="oc-card-grid" style="--oc-card-min: 14rem;">', $custom);
        $this->assertStringNotContainsString('oc-card-grid--min-20', $custom);

        $hero = $this->render('<x-oc::block.hero-code />');
        $this->assertStringContainsString('absolute oc-block-hero-tile--2"', $hero);
        $tiles = [['glyph' => 'A', 'accent' => 'cyan', 'class' => 'oc-block-hero-tile--3'], ['glyph' => 'B', 'accent' => 'green', 'style' => 'inset: 0']];
        $own = $this->render('<x-oc::block.hero-code :tiles="$tiles" />', ['tiles' => $tiles]);
        $this->assertStringContainsString('oc-accent--cyan absolute oc-block-hero-tile--3" aria-hidden="true">A</span>', $own);
        $this->assertStringContainsString('oc-accent--green absolute" style="inset: 0" aria-hidden="true">B</span>', $own);
    }

    public function test_app_shell_sidebar_slot_replaces_the_default_sidebar(): void
    {
        $html = $this->render('<x-oc::block.app-shell><x-slot:sidebar><nav id="mine"></nav></x-slot:sidebar></x-oc::block.app-shell>');

        $this->assertStringContainsString('<nav id="mine"></nav>', $html);
        $this->assertStringNotContainsString('OmniaDesk', $html);
    }

    public function test_form_page_posts_with_csrf(): void
    {
        $html = $this->render('<x-oc::block.form-page action="/save" />');

        $this->assertStringContainsString('class="oc-block-formpage"', $html);
        $this->assertStringContainsString('action="/save"', $html);
        $this->assertStringContainsString('method="post"', $html);
        $this->assertStringContainsString('name="_token"', $html);
    }

    public function test_data_table_slots(): void
    {
        $html = $this->render('<x-oc::block.data-table><x-slot:title>Invoices</x-slot:title></x-oc::block.data-table>');

        $this->assertStringContainsString('class="oc-card oc-block-datatable"', $html);
        $this->assertMatchesRegularExpression('/>\s*Invoices\s*</', $html);
        $this->assertStringContainsString('class="oc-table-wrap"', $html);
    }

    public function test_wizard_dialog_builds_stepper_from_props(): void
    {
        $html = $this->render('<x-oc::block.wizard-dialog id="w" :steps="[\'A\', \'B\']" :current="2" trigger="Open">Step</x-oc::block.wizard-dialog>');

        $this->assertStringContainsString('commandfor="w">Open</button>', $html);
        $this->assertStringContainsString('class="oc-modal-content oc-modal-content--xl"', $html);
        $this->assertStringContainsString('oc-stepper-item oc-stepper-item--active', $html);
        $this->assertStringContainsString('<div class="oc-block-wizard-step">Step</div>', $html);
    }

    public function test_route_blocks_take_their_rows_in_the_default_slot(): void
    {
        $steps = $this->render('<x-oc::block.route-steps><x-slot:title>Steps of Route 2</x-slot:title><li class="oc-block-route-steps-item" data-id="x">Mine</li></x-oc::block.route-steps>');
        $this->assertMatchesRegularExpression('/>\s*Steps of Route 2\s*</', $steps);
        $this->assertStringContainsString('data-id="x">Mine</li>', $steps);
        $this->assertStringNotContainsString('Old gate', $steps);
        $this->assertSame(1, substr_count($steps, '<script>'));

        $blocks = $this->render('<x-oc::block.content-blocks><li class="oc-block-content-blocks-item" data-id="b9">Block</li></x-oc::block.content-blocks>');
        $this->assertStringContainsString('data-id="b9">Block</li>', $blocks);
        $this->assertStringContainsString('Step 3 · Old gate', $blocks);

        $view = $this->render('<x-oc::block.step-view><p>Own text</p></x-oc::block.step-view>');
        $this->assertStringContainsString('<p>Own text</p>', $view);
        $this->assertStringContainsString('class="oc-block-step-view-question"', $view);
    }

    #[DataProvider('allBlocks')]
    public function test_every_block_renders_with_its_root_class(string $name, string $rootClass): void
    {
        $html = $this->render("<x-oc::block.{$name} />");

        $this->assertStringContainsString($rootClass, $html);
        $this->assertDoesNotMatchRegularExpression('/\{\{|@@|@if|@endif|@else/', $html);
    }

    /** Without slots a block renders the packages/blocks snippet markup unchanged (whitespace aside). */
    #[DataProvider('snippetBlocks')]
    public function test_block_matches_its_snippet(string $name): void
    {
        $snippet = file_get_contents(dirname(__DIR__, 3)."/packages/blocks/blocks/{$name}.html");
        $snippet = preg_replace('/^<!--.*?-->/s', '', $snippet);
        // app-shell: the snippet's 30rem demo frame (0.18.0 the class .oc-block-shell--h-30) is the height prop in the component
        $snippet = str_replace(['class="oc-block-shell oc-block-shell--h-30"', ' style="--oc-block-shell-height: 30rem"'], ['class="oc-block-shell"', ''], $snippet);

        // 0.17.0: blocks print icons with <x-oc::webicon> (inline SVG); the snippet keeps <iconify-icon>. Both become [icon:name|label].
        $icons = fn (string $html): string => preg_replace_callback(
            '/<svg[^>]*data-webicon="([^"]+)"[^>]*>.*?<\/svg>|<iconify-icon[^>]*icon="([^"]+)"[^>]*><\/iconify-icon>/s',
            fn (array $m): string => '[icon:'.($m[1] !== '' ? $m[1] : $m[2]).'|'.(preg_match('/aria-label="([^"]*)"/', strstr($m[0], '>', true), $l) ? $l[1] : '').']',
            $html,
        );
        $strip = fn (string $html): string => preg_replace('/\s+/', '', $icons($html));

        // app-shell 0.18.0: the component carries the close script (link / Escape) inline; the snippet loads oc-app-shell.js
        $rendered = Blade::render(self::SNIPPET_CALLS[$name] ?? "<x-oc::block.{$name} />");
        if ($name === 'app-shell') {
            $rendered = preg_replace('/<script>.*?<\/script>/s', '', $rendered);
        }
        // 0.18.0: the password buttons carry their show / hide texts (props); entities compare decoded (quotes from props)
        $rendered = str_replace(' data-show="Show" data-hide="Hide"', '', $rendered);
        $decode = fn (string $html): string => html_entity_decode($html, ENT_QUOTES | ENT_HTML5);

        $this->assertSame($decode($strip($snippet)), $decode($strip($rendered)));
    }

    /**
     * 0.18.0: the auth blocks show no demo content of their own (footer and legal lines, links to "#", placeholders, quotes,
     * social buttons). The snippet is that block with the demo content passed in, so the comparison passes it the same way.
     */
    private const SNIPPET_CALLS = [
        'login-01' => '<x-oc::block.login-01 email-placeholder="name@company1.example"><x-slot:footer>Don\'t have an account? <a href="#">Sign up</a></x-slot:footer></x-oc::block.login-01>',
        'login-02' => '<x-oc::block.login-02 email-placeholder="name@company1.example" forgot-href="#" logo="Company 1" logo-href="#" quote="“This workspace saved me hours of admin every week.”" quote-author="Customer 1, operations lead"><x-slot:footer>No account yet? <a href="#">Create one</a></x-slot:footer></x-oc::block.login-02>',
        'login-03' => '<x-oc::block.login-03 email-placeholder="name@company1.example"><x-slot:social><button class="oc-btn oc-btn--outline" type="button">Apple</button><button class="oc-btn oc-btn--outline" type="button">Google</button></x-slot:social><x-slot:footer>Don\'t have an account? <a href="#">Sign up</a></x-slot:footer><x-slot:legal>By clicking continue, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.</x-slot:legal></x-oc::block.login-03>',
        'signup-01' => '<x-oc::block.signup-01 email-placeholder="name@company1.example" name-placeholder="Contact 1"><x-slot:footer>Already have an account? <a href="#">Sign in</a></x-slot:footer></x-oc::block.signup-01>',
        'signup-02' => '<x-oc::block.signup-02 email-placeholder="name@company1.example" name-placeholder="Contact 1" terms-href="#" logo="Company 1" logo-href="#" quote="“Setup took ten minutes and the whole team was on board by lunch.”" quote-author="Customer 3, product manager"><x-slot:footer>Already registered? <a href="#">Sign in</a></x-slot:footer></x-oc::block.signup-02>',
        'otp-01' => '<x-oc::block.otp-01 description="Enter the 6-digit code we sent to name@company1.example."><x-slot:footer>Didn\'t receive the code? <a href="#">Resend</a></x-slot:footer></x-oc::block.otp-01>',
        'otp-02' => '<x-oc::block.otp-02 description="Enter the 6-digit code we sent to your authenticator app." logo="Company 1" logo-href="#" quote="“Two-step verification keeps our client data where it belongs.”" quote-author="Security team"><x-slot:footer>Lost your device? <a href="#">Use a recovery code</a></x-slot:footer></x-oc::block.otp-02>',
        'forgot-password' => '<x-oc::block.forgot-password email-placeholder="name@company1.example"><x-slot:footer><a href="#">Back to sign in</a></x-slot:footer></x-oc::block.forgot-password>',
        'reset-password' => '<x-oc::block.reset-password><x-slot:footer><a href="#">Back to sign in</a></x-slot:footer></x-oc::block.reset-password>',
    ];

    public static function snippetBlocks(): array
    {
        $out = [];
        foreach (self::allBlocks() as $name => $_) {
            // form blocks add a CSRF field (contact-form also builds fields and cards from props), the wizard builds its stepper from props
            if (! in_array($name, ['form-page', 'auth-split', 'wizard-dialog', 'contact-form'], true)) {
                $out[$name] = [$name];
            }
        }

        return $out;
    }

    public static function allBlocks(): array
    {
        $roots = [
            'wizard-dialog' => 'oc-block-wizard',
        ];
        $source = dirname(__DIR__, 3).'/packages/blocks/blocks';
        $out = [];

        foreach (glob(dirname(__DIR__).'/resources/views/components/block/*.blade.php') as $file) {
            $name = basename($file, '.blade.php');
            $root = $roots[$name] ?? null;

            if ($root === null) {
                $snippet = is_file("{$source}/{$name}.html") ? file_get_contents("{$source}/{$name}.html") : '';
                $root = preg_match('/^<[a-z]+ class="([^"\s]+)/m', preg_replace('/^<!--.*?-->/s', '', $snippet), $m) ? $m[1] : 'oc-';
            }

            $out[$name] = [$name, $root];
        }

        return $out;
    }
}
