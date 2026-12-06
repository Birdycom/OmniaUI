{{-- OmniaUI brand mark (logo from an icon and text). Props: name, accent (part in the brand gradient), tagline, href, size (sm|md|lg). Slot icon: <svg class="oc-brand-mark__icon"> or <img>.
     0.18.1: href goes through Href::safe (no javascript:, vbscript: or data: link); without a safe href the mark is a <span> with the same class. --}}
@props(['name' => '', 'accent' => null, 'tagline' => null, 'href' => '/', 'size' => 'md'])
@php($ocHref = \Omniacss\Laravel\Href::safe($href))
@if ($ocHref !== null)
<a {{ $attributes->class(['oc-brand-mark', 'oc-brand-mark--'.$size => $size !== 'md'])->merge(['href' => $ocHref]) }}>
@else
<span {{ $attributes->class(['oc-brand-mark', 'oc-brand-mark--'.$size => $size !== 'md']) }}>
@endif
    {{ $icon ?? '' }}
    <span class="oc-brand-mark__text">
        <span class="oc-brand-mark__word">{{ $name }}@if ($accent)<span class="oc-brand-mark__accent">{{ $accent }}</span>@endif</span>
        @if ($tagline)
            <span class="oc-brand-mark__tagline">{{ $tagline }}</span>
        @endif
    </span>
@if ($ocHref !== null)
</a>
@else
</span>
@endif
