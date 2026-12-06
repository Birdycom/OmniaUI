{{-- OmniaUI rating (stars of a score). Props: value (e.g. 4.5), max (5), size (sm|md|lg), label (default "4.5 out of 5"). --}}
@props(['value' => 0, 'max' => 5, 'size' => 'md', 'label' => null])
@php
    $score = max(0, min((float) $max, (float) $value));
    $shown = rtrim(rtrim(number_format($score, 2, '.', ''), '0'), '.');
    // 0.18.0: 3 to 10 stars is a class (.oc-rating--max-7); another number stays data (--oc-rating-max).
    $stars = (int) $max;
    $maxClass = $stars !== 5 && $stars >= 3 && $stars <= 10;
@endphp
<span {{ $attributes->class(['oc-rating', 'oc-rating--'.$size => $size !== 'md', 'oc-rating--max-'.$stars => $maxClass]) }} style="--oc-rating: {{ $shown }}@if ($stars !== 5 && ! $maxClass); --oc-rating-max: {{ $stars }}@endif" role="img" aria-label="{{ $label ?? $shown.' out of '.(int) $max }}"></span>
