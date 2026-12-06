<?php

// File: tests/V0180AuthShellTest.php
// Map: 0.18.0 app shell (toggle-label, close script) -> app header (toggle-label) -> auth page blocks: full page,
//      novalidate, labels and password texts as props, no demo content by default -> password input toggle-label

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0180AuthShellTest extends TestCase
{
    private const AUTH = ['login-01', 'login-02', 'login-03', 'signup-01', 'signup-02', 'otp-01', 'otp-02', 'forgot-password', 'reset-password'];

    public function test_app_shell_names_its_checkbox_with_toggle_label(): void
    {
        $html = $this->render('<x-oc::block.app-shell />');
        $this->assertStringContainsString('class="oc-block-shell-toggle" type="checkbox" id="oc-shell-toggle" aria-label="Toggle sidebar"', $html);
        $this->assertStringNotContainsString('Collapse sidebar', $html);

        // 0.18.0: no demo header; the toggle in your own header takes the same label (app-header toggle-label)
        $own = $this->render('<x-oc::block.app-shell toggle-label="Menu"><x-slot:header><x-oc::block.app-header toggle-for="oc-shell-toggle" toggle-label="Menu" /></x-slot:header></x-oc::block.app-shell>');
        $this->assertStringContainsString('type="checkbox" id="oc-shell-toggle" aria-label="Menu"', $own);
        $this->assertStringContainsString('data-tooltip="Menu"', $own);
        $this->assertStringContainsString('<span class="oc-visually-hidden">Menu</span>', $own);
    }

    public function test_app_shell_carries_the_close_script_once(): void
    {
        $html = $this->render('<x-oc::block.app-shell /><x-oc::block.app-shell toggle-id="t2" />');
        $this->assertSame(1, substr_count($html, 'function ocShellListen()'));
        $this->assertStringContainsString('(max-width: 47.99rem)', $html);
        $this->assertStringContainsString('.oc-block-shell > .oc-sidebar a[href]', $html);
    }

    public function test_app_header_toggle_label(): void
    {
        $html = $this->render('<x-oc::block.app-header toggle-for="oc-shell-toggle" toggle-label="Menu" />');
        $this->assertStringContainsString('data-tooltip="Menu"', $html);
        $this->assertStringNotContainsString(' title=', $html);
    }

    public function test_auth_blocks_show_no_demo_content_by_default(): void
    {
        foreach (self::AUTH as $block) {
            $html = $this->render("<x-oc::block.{$block} />");
            $this->assertStringNotContainsString('href="#"', $html, $block);
            $this->assertDoesNotMatchRegularExpression('/company1|Company 1|Contact 1|Customer \d|placeholder=|oc-block-authcard-foot|oc-block-authcard-legal|oc-block-authsocial|oc-block-authduo-quote/', $html, $block);
        }
    }

    public function test_auth_blocks_full_page_and_novalidate(): void
    {
        $this->assertStringContainsString('class="oc-block-authpage oc-block-authpage--plain oc-block-authpage--full"', $this->render('<x-oc::block.login-01 :full-page="true" />'));
        $this->assertStringContainsString('class="oc-block-authduo oc-block-authduo--full"', $this->render('<x-oc::block.login-02 :full-page="true" />'));
        $this->assertStringNotContainsString('--full', $this->render('<x-oc::block.login-01 />'));

        $html = $this->render('<x-oc::block.login-01 :no-validate="true" />');
        $this->assertMatchesRegularExpression('/<form[^>]* novalidate[ =>]/', $html);
        $this->assertStringContainsString('type="email"', $html);
        $this->assertDoesNotMatchRegularExpression('/<form[^>]* novalidate/', $this->render('<x-oc::block.login-01 />'));
    }

    public function test_auth_block_texts_are_props(): void
    {
        $html = $this->render('<x-oc::block.login-02 email-label="E-mailadres" password-label="Wachtwoord" remember-label="Onthouden" forgot-href="/wachtwoord" forgot-label="Wachtwoord vergeten?" show-label="Tonen" hide-label="Verbergen" toggle-label="Wachtwoord tonen" email-placeholder="naam@bedrijf1.example" />');
        foreach (['>E-mailadres</label>', '>Wachtwoord</label>', ' Onthouden</label>', 'href="/wachtwoord">Wachtwoord vergeten?</a>', 'aria-label="Wachtwoord tonen" data-show="Tonen" data-hide="Verbergen">Tonen</button>', 'placeholder="naam@bedrijf1.example"'] as $part) {
            $this->assertStringContainsString($part, $html);
        }
        $this->assertStringContainsString('>Show</button>', $this->render('<x-oc::block.login-01 />'));
    }

    public function test_password_input_toggle_label(): void
    {
        $this->assertStringContainsString('aria-label="Wachtwoord tonen"', $this->render('<x-oc::password-input toggle-label="Wachtwoord tonen" />'));
        $this->assertStringContainsString('aria-label="Toggle password visibility"', $this->render('<x-oc::password-input />'));
    }
}
