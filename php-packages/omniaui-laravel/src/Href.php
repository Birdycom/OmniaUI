<?php

// File: src/Href.php
// Map: safe() -> the href a component may write (no javascript:, vbscript: or data: link)
// 0.18.0: the menu, dropdown and breadcrumb components write an href from item data; a value with a script scheme
// ("javascript:alert(1)", also with spaces, tabs or entities in front) would run on a click. Those become null.

declare(strict_types=1);

namespace Omniacss\Laravel;

final class Href
{
    /** The href as given, or null for an empty value or a javascript:, vbscript: or data: URL. */
    public static function safe(mixed $href): ?string
    {
        if ($href === null || $href === false) {
            return null;
        }
        $value = trim((string) $href);
        if ($value === '') {
            return null;
        }
        // what a browser reads as the scheme: control characters and whitespace are dropped, entities decoded
        $scheme = strtolower((string) preg_replace('/[\x00-\x20\x7f]+/', '', html_entity_decode($value, ENT_QUOTES | ENT_HTML5)));

        return preg_match('/^(javascript|vbscript|data):/', $scheme) ? null : $value;
    }
}
