<?php

// File: src/Href.php
// Map: safe() -> the href a component may write (no javascript:, vbscript: or data: link)
// 0.18.0: the menu, dropdown and breadcrumb components write an href from item data; a value with a script scheme
// ("javascript:alert(1)", also with spaces, tabs or entities in front) would run on a click. Those become null.
// 0.18.1: numeric and hex entities without a semicolon ("&#106avascript:", "&#x6Aavascript:", "&#0000106avascript:") are
// decoded too (a browser reads them, html_entity_decode does not); a non-scalar value (array, object) is no href.
// 0.18.1 (fourth round): one rule with safeHref in React, Vue and Pro and safeRowHref in data-table.js (shared cases:
// packages/ui/test/fixtures/href-cases.json): NAN and INF are no href, Unicode whitespace (NBSP, U+FEFF, U+2028 …) and
// format characters are trimmed and dropped (the strictest reading), named entities are read in any case (&tab;, &COLON;),
// a surrogate (&#xD800;) decodes to nothing and entities are decoded again until nothing changes (&#38;#38;#38;#106;).
// 0.18.1 (fifth round): an object is no href, a Stringable (HtmlString, Uri) too, exactly as safeHref in JavaScript; pass
// (string) $uri yourself.

declare(strict_types=1);

namespace Omniacss\Laravel;

final class Href
{
    /** Unicode whitespace, control and format characters at both ends (as JavaScript's safeHref trims). */
    private const TRIM = '/^[\p{Z}\p{Cc}\p{Cf}]+|[\p{Z}\p{Cc}\p{Cf}]+$/u';

    /**
     * The href as given (trimmed), or null for an empty value, a value that is no text or finite number (true, an array,
     * NAN, any object, also a Stringable: cast it to a string yourself) or a javascript:, vbscript: or data: URL.
     */
    public static function safe(mixed $href): ?string
    {
        if (is_float($href) && ! is_finite($href)) {
            return null;
        }
        if (! is_string($href) && ! is_int($href) && ! is_float($href)) {
            return null;
        }
        $value = (string) $href;
        if (! mb_check_encoding($value, 'UTF-8')) {
            return null;
        }
        $value = (string) preg_replace(self::TRIM, '', $value);
        if ($value === '') {
            return null;
        }

        foreach ([true, false] as $greedy) {
            if (self::script($value, $greedy)) {
                return null;
            }
        }

        return $value;
    }

    /**
     * Whether a browser could read a script URL at the start: entities decoded, control, format and whitespace characters
     * dropped. $greedy reads a hex entity without semicolon as a browser does ("&#x6Aa" = U+06AA); the other reading stops
     * after two hex digits ("&#x6Aavascript:" = "javascript:"), so an ambiguous spelling is refused either way. A value that
     * was escaped once or more already (an attribute bag escapes on merge: "&amp;#106;avascript:") is decoded again until
     * nothing changes; a value that still changes after 64 rounds is refused.
     */
    private static function script(string $value, bool $greedy): bool
    {
        // numeric entities, also without the closing semicolon and with leading zeros
        $hex = $greedy ? '[0-9a-fA-F]+' : '0*[0-9a-fA-F]{1,2}';
        $decoded = $value;
        for ($round = 0; $round < 64; $round++) {
            $before = $decoded;
            $decoded = (string) preg_replace_callback(
                '/&#(?:[xX]('.$hex.')|([0-9]+));?/',
                static function (array $m): string {
                    $code = ($m[1] ?? '') !== '' ? hexdec($m[1]) : (int) $m[2];
                    if (! is_int($code) || $code <= 0 || $code > 0x10FFFF || ($code >= 0xD800 && $code <= 0xDFFF)) {
                        return '';
                    }
                    $char = mb_chr($code, 'UTF-8');

                    return $char === false ? '' : $char;
                },
                $decoded,
            );
            // the same named entities as safeHref in JavaScript, in any case
            $decoded = (string) preg_replace(['/&amp;/i', '/&colon;/i', '/&(?:tab|newline|nbsp);/i'], ['&', ':', ''], $decoded);
            if ($decoded === $before) {
                $bare = (string) preg_replace('/[\p{Z}\p{Cc}\p{Cf}]+/u', '', $decoded);

                return preg_match('/^(javascript|vbscript|data):/i', $bare) === 1;
            }
        }

        return true;
    }
}
