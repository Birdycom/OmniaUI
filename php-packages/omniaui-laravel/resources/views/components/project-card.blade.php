{{-- File: resources/views/components/project-card.blade.php | Map: props -> a.oc-project-card -> frame (bar + shot) -> body
     OmniaUI project card. Props: href, name, type, meta, more (default "View project"), image, imageAlt, flat, glow.
     Without image the preview is a soft tint of the accent color (add class="oc-accent--green" etc.).
     0.18.1: href and image go through Href::safe (no javascript:, vbscript: or data:); without a safe href the card is a <span>
     with the same classes (no href="#"). --}}
@props(['href' => null, 'name' => null, 'type' => null, 'meta' => null, 'more' => 'View project', 'image' => null, 'imageAlt' => '', 'flat' => false, 'glow' => false])
@php
    $ocHref = \Omniacss\Laravel\Href::safe($href);
    $ocImage = \Omniacss\Laravel\Href::safe($image);
    $ocTag = $ocHref !== null ? 'a' : 'span';
    $ocAttrs = $attributes->class(['oc-project-card', 'oc-project-card--flat' => $flat, 'oc-project-card--glow' => $glow]);
@endphp
<{{ $ocTag }} {{ $ocHref !== null ? $ocAttrs->merge(['href' => $ocHref]) : $ocAttrs }}>
    <span class="oc-project-card__frame">
        <span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span>
        @if ($ocImage !== null)
            <img class="oc-project-card__shot" src="{{ $ocImage }}" alt="{{ $imageAlt }}" loading="lazy">
        @elseif ($imageAlt)
            <span class="oc-project-card__shot" role="img" aria-label="{{ $imageAlt }}"></span>
        @else
            <span class="oc-project-card__shot" aria-hidden="true"></span>
        @endif
    </span>
    <span class="oc-project-card__body">
        @if ($type)
            <span class="oc-project-card__type">{{ $type }}</span>
        @endif
        <span class="oc-project-card__name">{{ $name ?? $slot }}</span>
        @if ($meta)
            <span class="oc-project-card__meta">{{ $meta }}</span>
        @endif
        @if ($more)
            <span class="oc-project-card__more">{{ $more }}</span>
        @endif
    </span>
</{{ $ocTag }}>
