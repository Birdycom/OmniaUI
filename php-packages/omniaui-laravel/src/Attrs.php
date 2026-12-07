<?php

// File: src/Attrs.php
// Map: clean() -> attribute array with safe names and escaped values (href, src, action and formaction through Href::safe)
//      -> bag() -> a ComponentAttributeBag of it
// 0.18.1: views that build a bag from an array prop (form, triggerAttributes, actionAttributes, item attributes, …) printed
// the values as they were: ComponentAttributeBag only turns " into \", so a value with "><script> broke out of the
// attribute, and an action or href of "javascript:…" stayed. Blade escapes attribute values of a component tag the same way
// (e()), so a value written here reads the same as one written on the tag.

declare(strict_types=1);

namespace Omniacss\Laravel;

use Illuminate\View\ComponentAttributeBag;

final class Attrs
{
    /** Attributes that hold a URL: a javascript:, vbscript: or data: value is left out. */
    private const URLS = ['href', 'src', 'action', 'formaction', 'xlink:href', 'poster', 'cite', 'data'];

    /**
     * The attributes of an array (or a bag) ready to print: names that are no attribute name (a number, a space, a quote,
     * "><") are left out, a value that is an array, object, NAN or INF is left out, strings are escaped (&, ", <, >) and a URL
     * attribute goes through Href::safe (an unsafe one or a boolean becomes null: not printed). Elsewhere true / false / null
     * stay. A ComponentAttributeBag comes
     * from a component tag and is escaped already: its attributes are kept as they are.
     *
     * @return array<string, mixed>
     */
    public static function clean(mixed $attributes): array
    {
        if ($attributes instanceof ComponentAttributeBag) {
            return $attributes->getAttributes();
        }
        $out = [];
        foreach (is_array($attributes) ? $attributes : [] as $name => $value) {
            if (! is_string($name) || preg_match('/^[A-Za-z_:@][A-Za-z0-9_:.@\-]*$/', $name) !== 1) {
                continue;
            }
            $url = in_array(strtolower($name), self::URLS, true);
            // 0.18.1: a boolean is no URL (['action' => true] would print action="action"): not printed, and like an unsafe
            // URL it wins over a default of merge(); NAN and INF are no value at all and are left out.
            if (is_bool($value) && $url) {
                $out[$name] = null;

                continue;
            }
            if ($value === null || is_bool($value)) {
                $out[$name] = $value;

                continue;
            }
            if (is_float($value) && ! is_finite($value)) {
                continue;
            }
            // 0.18.1 (fifth round): a link attribute (href, src, action …) takes no object, a Stringable neither, as
            // Href::safe and safeHref in JavaScript; other attributes still read a Stringable as its text.
            if ($value instanceof \Stringable && ! $url) {
                $value = (string) $value;
            }
            if (! is_scalar($value)) {
                if ($url) {
                    $out[$name] = null; // an object or array as a link: no link, also over a default of merge()
                }

                continue;
            }
            $value = (string) $value;
            if ($url) {
                $value = Href::safe($value);
                if ($value === null) {
                    // null (not left out): it also wins over a default of merge() ('action' => '#'), so no action is printed
                    $out[$name] = null;

                    continue;
                }
            }
            // The bag prints every value between double quotes: escaping &, ", < and > is enough, a ' stays readable
            // (wire:click="$set('sort', 'name')").
            $out[$name] = htmlspecialchars($value, ENT_COMPAT | ENT_SUBSTITUTE, 'UTF-8');
        }

        return $out;
    }

    /** A ComponentAttributeBag of clean() attributes (merge() and class() work as usual). */
    public static function bag(mixed $attributes): ComponentAttributeBag
    {
        return new ComponentAttributeBag(self::clean($attributes));
    }
}
