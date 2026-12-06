{{-- OmniaUI rating (stars of a score). Props: value (e.g. 4.5), max (5), size (sm|md|lg), label (default "4.5 out of 5"). --}}
@props(['value' => 0, 'max' => 5, 'size' => 'md', 'label' => null])
@php
    // 0.18.1: NAN, INF or text as the value is 0 stars; a max that is no finite number of 1 or more is 5 (at most 100).
    $max = (is_int($max) || is_float($max) || (is_string($max) && is_numeric(trim($max)))) && is_finite((float) $max) && (float) $max >= 1 ? min((float) $max, 100.0) : 5;
    $max = floor($max) == $max ? (int) $max : $max;
    $score = \Omniacss\Laravel\Money::rating($value, (float) $max);
    $shown = rtrim(rtrim(number_format($score, 2, '.', ''), '0'), '.');
    // 0.18.0: 3 to 10 stars is a class (.oc-rating--max-7); another number stays data (--oc-rating-max).
    $stars = (int) $max;
    $maxClass = $stars !== 5 && $stars >= 3 && $stars <= 10;
@endphp
<span {{ $attributes->class(['oc-rating', 'oc-rating--'.$size => $size !== 'md', 'oc-rating--max-'.$stars => $maxClass]) }} style="--oc-rating: {{ $shown }}@if ($stars !== 5 && ! $maxClass); --oc-rating-max: {{ $stars }}@endif" role="img" aria-label="{{ $label ?? $shown.' out of '.(int) $max }}"></span>
