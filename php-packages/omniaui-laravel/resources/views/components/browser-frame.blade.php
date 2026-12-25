{{-- File: resources/views/components/browser-frame.blade.php | Map: props -> figure -> bar (dots, address, actions) -> view (slot or img) -> caption
     OmniaUI browser frame. Props: url (address pill), src / alt (screenshot), caption, minimal, dark, tilt, auto (free height),
     ratio ("16 / 9"), glow (shadow in the accent color, zoom on hover), mark (webicon name in a large tile on the bottom end corner),
     mark-accent. Slots: default (live content, replaces the screenshot), actions (glyphs right in the bar).
     body (0.17.0): the compact showcase frame, a div.oc-browser-frame with the bar and one .oc-browser-frame__body (16 / 10, cropped from
     the top) in place of figure / view / caption: the screenshot itself (src) or a div with the slot; body-style styles it. --}}
@props(['url' => null, 'src' => null, 'alt' => '', 'caption' => null, 'minimal' => false, 'dark' => false, 'tilt' => false, 'auto' => false, 'ratio' => null, 'glow' => false, 'mark' => null, 'markAccent' => null, 'body' => false, 'bodyStyle' => null])
@if ($body)
<div {{ $attributes->class(['oc-browser-frame', 'oc-browser-frame--glow' => $glow]) }}>
    <div class="oc-browser-frame__bar">
        <i></i><i></i><i></i>
        @if ($url)
            <span class="oc-browser-frame__address">{{ $url }}</span>
        @endif
        @if (isset($actions) && trim((string) $actions) !== '')
            <span class="oc-browser-frame__actions" aria-hidden="true">{{ $actions }}</span>
        @endif
    </div>
    @if ($src && $slot->isEmpty())
        <img class="oc-browser-frame__body" src="{{ $src }}" alt="{{ $alt }}" @if ($bodyStyle) style="{{ $bodyStyle }}" @endif>
    @else
        <div class="oc-browser-frame__body" @if ($bodyStyle) style="{{ $bodyStyle }}" @endif>{{ $slot }}</div>
    @endif
</div>
@else
<figure {{ $attributes->class([
    'oc-browser-frame',
    'oc-browser-frame--minimal' => $minimal,
    'oc-browser-frame--dark' => $dark,
    'oc-browser-frame--tilt' => $tilt,
    'oc-browser-frame--auto' => $auto,
    'oc-browser-frame--glow' => $glow,
])->merge($ratio ? ['style' => '--oc-browser-frame-ratio: '.\Omniacss\Laravel\Attrs::css($ratio)] : []) }}>
    <div class="oc-browser-frame__bar">
        <i></i><i></i><i></i>
        @if ($url)
            <span class="oc-browser-frame__address">{{ $url }}</span>
        @endif
        @if (isset($actions) && trim((string) $actions) !== '')
            <span class="oc-browser-frame__actions" aria-hidden="true">{{ $actions }}</span>
        @endif
    </div>
    <div class="oc-browser-frame__view">
        @if (! $slot->isEmpty())
            {{ $slot }}
        @elseif ($src)
            <img src="{{ $src }}" alt="{{ $alt }}">
        @else
            <div class="oc-media-art" role="img" aria-label="{{ $alt }}"></div>
        @endif
    </div>
    @if ($mark)
        <span @ocClass(['oc-browser-frame__mark oc-icon-tile oc-icon-tile--lg', 'oc-accent--'.$markAccent => $markAccent]) aria-hidden="true"><x-oc::webicon :name="$mark" bare fallback="iconify" /></span>
    @endif
    @if ($caption)
        <figcaption class="oc-browser-frame__caption">{{ $caption }}</figcaption>
    @endif
</figure>
@endif
