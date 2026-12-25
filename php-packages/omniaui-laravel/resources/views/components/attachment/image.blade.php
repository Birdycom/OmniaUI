{{-- File: resources/views/components/attachment/image.blade.php | Map: props -> a.oc-attachment-image (img or placeholder art, caption)
     Image preview inside a message (4 : 3). Props: href, src (empty = placeholder art), alt, art (placeholder variant), caption.
     0.18.1: href and src go through Href::safe (no javascript:, vbscript: or data:); without a safe href the preview is a <span>
     with the same class (no empty href). --}}
@props(['href' => null, 'src' => null, 'alt' => '', 'art' => null, 'caption' => null])
@php
    $ocHref = \Omniacss\Laravel\Href::safe($href);
    $src = \Omniacss\Laravel\Href::safe($src);
    $ocAttrs = $attributes->class(['oc-attachment-image']);
@endphp
<{{ $ocHref !== null ? 'a' : 'span' }} {{ $ocHref !== null ? $ocAttrs->merge(['href' => $ocHref]) : $ocAttrs }}>
    @if ($src)
        <img src="{{ $src }}" alt="{{ $alt }}">
    @else
        <span @ocClass(['oc-media-art', 'oc-media-art--'.$art => $art !== null]) role="img" aria-label="{{ $alt }}"></span>
    @endif
    @if ($caption)
        <span class="oc-attachment-image__caption">{{ $caption }}</span>
    @endif
</{{ $ocHref !== null ? 'a' : 'span' }}>
