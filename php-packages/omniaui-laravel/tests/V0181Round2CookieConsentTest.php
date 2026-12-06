<?php

// File: tests/V0181Round2CookieConsentTest.php
// Map: <x-oc::cookie-consent> policyHref -> six javascript: spellings and an array give no link and no paragraph -> a safe
// href links
// Regression (0.18.1, second round): the cookie banner wrote policyHref straight into the link (a javascript: link ran on a
// click); React and Vue have the same rule (safeHref).

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0181Round2CookieConsentTest extends TestCase
{
    private const BAD = ['javascript:alert(1)', ' JaVaScRiPt:alert(1)', "\tjavascript:x", '&#106;avascript:x', '&#106avascript:x', "java\nscript:x"];

    public function test_an_unsafe_policy_href_gives_no_link(): void
    {
        foreach ([...self::BAD, ['/cookies']] as $bad) {
            $html = $this->render('<x-oc::cookie-consent :policy-href="$h" manual />', ['h' => $bad]);
            $this->assertDoesNotMatchRegularExpression('/java\s*script|avascript/i', $html, json_encode($bad));
            $this->assertStringNotContainsString('oc-cookie-consent__text', $html);
        }
    }

    public function test_a_safe_policy_href_links(): void
    {
        $html = $this->render('<x-oc::cookie-consent policy-href="/cookies" manual />');
        $this->assertStringContainsString('<p class="oc-cookie-consent__text"><a href="/cookies">', $html);
    }
}
