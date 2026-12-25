{{-- OmniaUI feature card. Props: title, icon (webicon name), accent, level (2-4, default 3). Slot = the text. --}}
@props(['title' => '', 'icon' => null, 'accent' => null, 'level' => 3])
<article {{ $attributes->class(['oc-feature-card']) }}>
    @if ($icon)
        <span @ocClass(['oc-icon-tile oc-icon-tile--sm', 'oc-accent--'.$accent => $accent]) aria-hidden="true"><x-oc::webicon :name="$icon" bare fallback="iconify" /></span>
    @endif
    <h{{ \Omniacss\Laravel\Attrs::level($level) }} class="oc-feature-card__title">{{ $title }}</h{{ \Omniacss\Laravel\Attrs::level($level) }}>
    @if (trim((string) $slot) !== '')
        <p class="oc-feature-card__text">{{ $slot }}</p>
    @endif
</article>
