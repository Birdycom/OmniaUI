{{-- File: resources/views/components/link-arrow.blade.php | Map: props -> a.oc-link-arrow + modifiers
     OmniaUI link arrow. Props: href (0.19.1: href via Href::safe, empty or unsafe = no href), direction (forward|back|external),
     tone (default|accent|muted), size (sm|default|lg). Slot: text. --}}
@props(['href' => null, 'direction' => 'forward', 'tone' => 'default', 'size' => 'default'])
@php($href = \Omniacss\Laravel\Href::safe($href))
<a {{ $attributes->class([
    'oc-link-arrow',
    'oc-link-arrow--'.$direction => in_array($direction, ['back', 'external'], true),
    'oc-link-arrow--'.$tone => in_array($tone, ['accent', 'muted'], true),
    'oc-link-arrow--'.$size => in_array($size, ['sm', 'lg'], true),
])->merge(array_filter(['href' => $href])) }}>{{ $slot }}</a>
