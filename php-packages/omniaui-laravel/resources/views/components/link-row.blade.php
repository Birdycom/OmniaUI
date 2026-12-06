{{-- File: resources/views/components/link-row.blade.php | Map: props -> ul.oc-link-row -> li > a per link, or the slot
     OmniaUI link row: a row of links under a card. External links get an arrow, github.com links the GitHub mark (CSS,
     by the href). Props: links (array of ['href' => …, 'label' => …]), tone (default|accent|muted), size (sm|default|lg).
     Slot: <li> items instead of links. --}}
@props(['links' => null, 'tone' => 'default', 'size' => 'default'])
<ul {{ $attributes->class([
    'oc-link-row',
    'oc-link-row--'.$tone => in_array($tone, ['accent', 'muted'], true),
    'oc-link-row--'.$size => in_array($size, ['sm', 'lg'], true),
]) }}>
@if (is_array($links))
    @foreach ($links as $link)
        @php($ocHref = \Omniacss\Laravel\Href::safe($link['href'] ?? null))
        {{-- 0.18.1: a missing or unsafe href gives plain text, never href="#". --}}
        <li>@if ($ocHref !== null)<a href="{{ $ocHref }}" @if (preg_match('#^https?://#', $ocHref)) rel="noopener" @endif>{{ $link['label'] ?? '' }}</a>@else<span>{{ $link['label'] ?? '' }}</span>@endif</li>
    @endforeach
@else
    {{ $slot }}
@endif
</ul>
