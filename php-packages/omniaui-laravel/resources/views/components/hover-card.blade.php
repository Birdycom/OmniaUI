{{-- OmniaCSS hover card (interestfor + popover). Props: label (trigger text), href, id, top, sm. Slots: default = card content, trigger (replaces the link).
     0.18.1: href goes through Href::safe (no javascript:, vbscript: or data:); without a safe href the trigger is a
     <button type="button"> with the same class, shown as a text link (.oc-btn--link without padding). --}}
@props(['label' => null, 'href' => null, 'id' => null, 'top' => false, 'sm' => false])
@php($id = $id ?: 'oc-hc-'.substr(md5(uniqid('', true)), 0, 6))
@php($ocHref = \Omniacss\Laravel\Href::safe($href))
<span {{ $attributes->class(['oc-hover-card', 'oc-hover-card--top' => $top]) }}>
    @if (isset($trigger) && trim((string) $trigger) !== '')
        {{ $trigger }}
    @elseif ($ocHref !== null)
        <a class="oc-hover-card-trigger" href="{{ $ocHref }}" interestfor="{{ $id }}">{{ $label }}</a>
    @else
        <button class="oc-hover-card-trigger oc-btn oc-btn--link p-0" type="button" interestfor="{{ $id }}">{{ $label }}</button>
    @endif
    <div @ocClass(['oc-hover-card-content', 'oc-hover-card-content--sm' => $sm]) id="{{ $id }}" popover>{{ $slot }}</div>
</span>
