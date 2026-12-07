<?php

// File: tests/V0181HrefTest.php
// Map: Href::safe() -> script schemes in every spelling a browser reads (case, whitespace, control characters, named, numeric
// and hex entities with or without a semicolon, leading zeros) become null -> ordinary links stay as given
// Regression (0.18.1): "&#106avascript:x" and "&#x6Aavascript:x" slipped through (html_entity_decode needs the semicolon).

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

use Omniacss\Laravel\Href;

class V0181HrefTest extends TestCase
{
    public function test_script_schemes_in_every_spelling_are_null(): void
    {
        $bad = [
            'javascript:alert(1)', ' JaVaScRiPt:alert(1)', "\tjavascript:x", "\x01javascript:x", '&#106;avascript:x', '&#106avascript:x',
            '&#x6A;avascript:x', '&#x6Aavascript:x', '&#X6a;avascript:x', '&#0000106avascript:x', '&#0000106;avascript:x',
            'java&#x09;script:x', 'java&Tab;script:x', "java\nscript:x", "java\rscript:x", 'javascript&colon;x', 'javascript&#58x',
            '&amp;#106;avascript:x', '&amp;amp;#x6A;avascript:x', 'vbscript:x', 'VBScript:x', 'data:text/html,x', ' DATA:text/html,x', '&#100ata:text/html,x',
        ];
        foreach ($bad as $href) {
            $this->assertNull(Href::safe($href), json_encode($href));
        }
    }

    public function test_ordinary_links_stay(): void
    {
        foreach (['/a', 'https://x', '#id', 'mailto:info@company1.example', 'tel:+3200000000', '?q=1', 'page?a=1&b=2', '/a&#38;b', 'https://x/javascript:'] as $href) {
            $this->assertSame($href, Href::safe($href), $href);
        }
        $this->assertSame('/a', Href::safe('  /a  '));
        $this->assertSame('0', Href::safe(0));
    }

    public function test_empty_and_non_scalar_values_are_null(): void
    {
        foreach ([null, false, true, '', '   ', [], ['/a'], new \stdClass] as $href) {
            $this->assertNull(Href::safe($href));
        }
    }
}
