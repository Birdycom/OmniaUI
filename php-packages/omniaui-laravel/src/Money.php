<?php

// File: src/Money.php
// Map: amount() -> a finite float (or 0) -> vat() -> a VAT rate of 0 or more (or 0.21) -> format() -> a currency amount
//      that never fails
// 0.18.1: the price component and the shop blocks formatted NAN as "€ NaN", INF as "€ ∞", -0.004 as "-€ 0,00", failed on
// a VAT rate of -1 (division by zero) and gave an empty text for a currency NumberFormatter does not know. The same rules
// as money(), shopPrice() and cartVat() in the JavaScript: a bad amount is 0, a bad locale or currency falls back to
// "en" / "EUR", an amount that rounds to 0 shows without a minus sign.
// 0.18.1: count() (quantity / stock / limit, whole and capped: 1e20 is the max, NAN / INF the fallback), rating() (0-5)
// and isNumberLike() (the text "NaN" or "INF" is a number gone wrong, not a text price) for the shop blocks.

declare(strict_types=1);

namespace Omniacss\Laravel;

final class Money
{
    /** A finite number: a number or numeric text; NAN, INF, other text, an array or null is 0. */
    public static function amount(mixed $value): float
    {
        if (! is_int($value) && ! is_float($value) && ! (is_string($value) && is_numeric(trim($value)))) {
            return 0.0;
        }
        $n = (float) (is_string($value) ? trim($value) : $value);

        return is_finite($n) ? $n : 0.0;
    }

    /** Highest stock a shop block shows (1e20 pieces shows as this). */
    public const STOCK_MAX = 999999;

    /**
     * A whole number from 0 to $max for a quantity, a stock or a limit: 1e20 is $max, below 0 is 0; NAN, INF, -INF, text
     * or an array is $fallback (0: out of stock / nothing). The same rules as shopCount() in the JavaScript.
     */
    public static function count(mixed $value, int $max = 999, int $fallback = 0): int
    {
        $n = is_int($value) || is_float($value) || (is_string($value) && is_numeric(trim($value)))
            ? (float) (is_string($value) ? trim($value) : $value) : NAN;
        if (! is_finite($n)) {
            return max(0, min($max, $fallback));
        }

        return (int) floor(max(0.0, min((float) $max, $n)));
    }

    /** A rating from 0 to $max (5): 1e20 is $max, below 0 is 0; NAN, INF, -INF or text is 0. Like shopRating() in the JavaScript. */
    public static function rating(mixed $value, float $max = 5.0): float
    {
        $n = self::amount($value);

        return max(0.0, min($max, $n));
    }

    /**
     * Is this meant as a number (an int, a float, numeric text, or the text NaN / INF / Infinity)? Text like "On request"
     * is not; a price that is number-like is formatted as an amount (NaN as 0), other text shows as it is.
     */
    public static function isNumberLike(mixed $value): bool
    {
        if (is_int($value) || is_float($value)) {
            return true;
        }

        return is_string($value) && (is_numeric(trim($value)) || preg_match('/^\s*[+-]?(nan|inf|infinity)\s*$/i', $value) === 1);
    }

    /**
     * A VAT rate as it counts: a finite number of 0 or more, at most 1 (100 %; 0.18.1: 1e20 showed "1.0E+22%");
     * anything else (-1, NAN, text, an array) is 0.21. Like cartVat() in the JavaScript.
     */
    public static function vat(mixed $value): float
    {
        if (! is_int($value) && ! is_float($value) && ! (is_string($value) && is_numeric(trim($value)))) {
            return 0.21;
        }
        $n = (float) (is_string($value) ? trim($value) : $value);

        return is_finite($n) && $n >= 0 ? min($n, 1.0) : 0.21;
    }

    /**
     * 0.18.1: a short text prop that may be a number (a price note or discount, a stock note): a finite number shows as
     * itself, capped at -STOCK_MAX..STOCK_MAX (1e20 as 999999, -20 stays -20, 4.5 stays 4.5); NAN, INF and -INF show
     * nothing, never "INF" or "1.0E+20"; text and a Stringable as their text; an array, an object or a boolean as nothing.
     */
    public static function plain(mixed $value): string
    {
        if (is_int($value) || is_float($value)) {
            if (! is_finite((float) $value)) {
                return '';
            }
            $n = max(-self::STOCK_MAX, min(self::STOCK_MAX, $value));

            return floor($n) == $n ? (string) (int) $n : (string) round($n, 4);
        }
        if (is_string($value) || $value instanceof \Stringable) {
            return (string) $value;
        }

        return '';
    }

    /**
     * 0.18.1: a text prop that may be a number (a review count, a stock text): a number shows as a whole count from 0 to
     * STOCK_MAX (NAN, INF and -INF as nothing, 1e20 as 999999, never "INF" or "1.0E+20"); text and a Stringable as their
     * text; anything else (an array, an object, true) as nothing.
     */
    public static function text(mixed $value): string
    {
        if (is_int($value) || is_float($value)) {
            return is_finite((float) $value) ? (string) self::count($value, self::STOCK_MAX) : '';
        }
        if (is_string($value) || $value instanceof \Stringable) {
            return (string) $value;
        }

        return '';
    }

    /** An amount in a currency and locale ("€ 149,00"); never throws and never shows NaN, INF or "-0,00". */
    public static function format(mixed $amount, mixed $currency = 'EUR', mixed $locale = 'nl_BE'): string
    {
        $n = self::amount($amount);
        $locale = is_string($locale) && preg_match('/^[A-Za-z]{2,8}([_-][A-Za-z0-9]{1,8}){0,3}$/', trim($locale)) === 1
            ? str_replace('-', '_', trim($locale)) : 'en';
        $currency = is_string($currency) && preg_match('/^[A-Za-z]{3}$/', trim($currency)) === 1 ? strtoupper(trim($currency)) : 'EUR';

        if (class_exists(\NumberFormatter::class)) {
            foreach ([[$locale, $currency], ['en', $currency], [$locale, 'EUR'], ['en', 'EUR']] as [$l, $c]) {
                try {
                    $fmt = new \NumberFormatter($l, \NumberFormatter::CURRENCY);
                    $fmt->setTextAttribute(\NumberFormatter::CURRENCY_CODE, $c);
                    $digits = max(0, (int) $fmt->getAttribute(\NumberFormatter::MAX_FRACTION_DIGITS));
                    $value = round($n, $digits);
                    $text = $fmt->formatCurrency($value == 0 ? 0.0 : $value, $c);
                    if (is_string($text) && $text !== '') {
                        return $text;
                    }
                } catch (\Throwable) {
                    // the next locale / currency
                }
            }
        }
        $value = round($n, 2);

        return ($currency === 'EUR' ? '€ ' : $currency.' ').number_format($value == 0 ? 0.0 : $value, 2, ',', '.');
    }
}
