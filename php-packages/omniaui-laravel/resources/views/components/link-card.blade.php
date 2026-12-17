{{-- OmniaUI link card (a card that is a whole link). Props: title, href (0.19.1: href via Href::safe, empty or unsafe = no href),
     icon (webicon name), accent, more. Slot = the text. --}}
@props(['title' => '', 'href' => null, 'icon' => null, 'accent' => null, 'more' => null])
@php($href = \Omniacss\Laravel\Href::safe($href))
<a {{ $attributes->class(['oc-link-card', 'oc-accent--'.$accent => $accent])->merge(array_filter(['href' => $href])) }}>
    @if ($icon)
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><x-oc::webicon :name="$icon" bare fallback="iconify" /></span>
    @endif
    <span class="oc-link-card__title">{{ $title }}</span>
    @if (trim((string) $slot) !== '')
        <span class="oc-link-card__text">{{ $slot }}</span>
    @endif
    @if ($more)
        <span class="oc-link-card__more">{{ $more }}</span>
    @endif
</a>
