<?php

// File: tests/V0180BugscanBladeTest.php | Map: calendar ?month (valid / invalid, prev/next-only nav, prev-month / next-month)
//   -> faq and content-blocks title-id / aria-labelledby -> site-header / site-footer without brand -> auth form like React
//   -> @csrf in POST forms (auth blocks, chat composer)
// Regressions (0.18.0 bug scan): the month links of the calendar did nothing (the month prop won, ?month= was never read);
// faq pointed aria-labelledby at a title that was not there; the content-blocks docs pointed at an id the block never had;
// an empty logo link without brand; the auth card had no form, no for/id or names; POST forms without @csrf (Laravel 419).

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use Illuminate\Http\Request;

class V0180BugscanBladeTest extends TestCase
{
    private function withQuery(string $query): void
    {
        $this->app->instance('request', Request::create('/book'.$query));
    }

    public function test_the_calendar_follows_month_in_the_url_and_ignores_a_bad_value(): void
    {
        $this->withQuery('?month=2026-03');
        $html = $this->render('<x-oc::calendar today="2026-10-16" />');
        $this->assertStringContainsString('March 2026', $html);
        $this->assertStringContainsString('month=2026-02', $html);
        $this->assertStringContainsString('month=2026-04', $html);

        foreach (['?month=nonsense', '?month=2026-13', '?month[]=x', '?month=2026-3'] as $bad) {
            $this->withQuery($bad);
            $this->assertStringContainsString('October 2026', $this->render('<x-oc::calendar today="2026-10-16" />'), $bad);
        }

        // the month prop still wins over the URL
        $this->withQuery('?month=2026-03');
        $this->assertStringContainsString('May 2026', $this->render('<x-oc::calendar month="2026-05" today="2026-10-16" />'));
    }

    public function test_the_calendar_can_show_only_the_previous_or_the_next_link_with_its_own_target(): void
    {
        $prev = $this->render('<x-oc::calendar month="2026-05" nav="prev" prev-month="2026-01" />');
        $this->assertSame(1, substr_count($prev, 'oc-calendar-nav'));
        $this->assertStringContainsString('aria-label="Previous month"', $prev);
        $this->assertStringContainsString('month=2026-01', $prev);

        $next = $this->render('<x-oc::calendar month="2026-05" nav="next" />');
        $this->assertSame(1, substr_count($next, 'oc-calendar-nav'));
        $this->assertStringContainsString('aria-label="Next month"', $next);
    }

    public function test_faq_labels_the_section_only_with_a_title_and_takes_a_title_id(): void
    {
        $bare = $this->render('<x-oc::block.faq><details class="oc-accordion-item"><summary>Q</summary>A</details></x-oc::block.faq>');
        $this->assertStringNotContainsString('aria-labelledby', $bare);

        $titled = $this->render('<x-oc::block.faq title="Questions" title-id="faq-2" />');
        $this->assertStringContainsString('aria-labelledby="faq-2"', $titled);
        $this->assertStringContainsString('id="faq-2">Questions</h2>', $titled);
    }

    public function test_content_blocks_takes_a_title_id(): void
    {
        $html = $this->render('<x-oc::block.content-blocks title-id="oc-cblocks-pin-title"><x-slot:title>Step 3</x-slot:title></x-oc::block.content-blocks>');
        $this->assertStringContainsString('aria-labelledby="oc-cblocks-pin-title"', $html);
        $this->assertStringContainsString('id="oc-cblocks-pin-title">Step 3</h2>', $html);
    }

    public function test_no_empty_logo_link_without_brand(): void
    {
        $this->assertStringNotContainsString('oc-site-header__brand', $this->render('<x-oc::block.site-header />'));
        $this->assertStringNotContainsString('oc-site-header__brand', $this->render('<x-oc::block.site-footer about="About us" />'));
        $this->assertStringNotContainsString('oc-site-header__brand', $this->render('<x-oc::block.site-footer variant="center" about="About us" />'));

        $this->assertStringContainsString('<a class="oc-site-header__brand" href="/">', $this->render('<x-oc::block.site-header brand="Company 1" />'));
        $this->assertStringContainsString('<a class="oc-site-header__brand" href="/">Company 1</a>', $this->render('<x-oc::block.site-footer brand="Company 1" />'));
    }

    public function test_auth_without_slot_is_a_real_form_like_react(): void
    {
        $html = $this->render('<x-oc::block.auth field-id="login" action="/login" />');
        $this->assertElement($html, 'form', 'oc-block-auth-card', ['method' => 'post', 'action' => '/login']);
        $this->assertStringContainsString('name="_token"', $html);
        $this->assertStringContainsString('<label class="oc-label" for="login-email">Email</label>', $html);
        $this->assertElement($html, 'input', 'oc-input', ['id' => 'login-email', 'name' => 'email', 'type' => 'email']);
        $this->assertElement($html, 'input', 'oc-input', ['id' => 'login-password', 'name' => 'password', 'type' => 'password']);
        $this->assertElement($html, 'button', 'oc-btn w-full', ['type' => 'submit'], 'Sign in');

        $social = $this->render('<x-oc::block.auth social-label="Google" />');
        $this->assertElement($social, 'button', 'oc-btn oc-btn--outline w-full', ['type' => 'button'], 'Google');
        $this->assertStringNotContainsString(' action=', $social);

        $own = $this->render('<x-oc::block.auth><p>Own content</p></x-oc::block.auth>');
        $this->assertStringNotContainsString('<form', $own);
        $this->assertElement($own, 'div', 'oc-block-auth-card');
    }

    public function test_post_forms_carry_the_csrf_token(): void
    {
        foreach (['login-01', 'login-02', 'login-03', 'signup-01', 'signup-02', 'otp-01', 'otp-02', 'forgot-password', 'reset-password'] as $block) {
            $html = $this->render("<x-oc::block.{$block} />");
            $this->assertStringContainsString('name="_token"', $html, $block);
        }
        $this->assertStringContainsString('name="_token"', $this->render('<x-oc::chat-composer />'));
        $this->assertStringNotContainsString('name="_token"', $this->render('<x-oc::chat-composer method="get" />'));
    }
}
