{{-- File: resources/views/components/radial.blade.php | Map: props -> clamped rings -> figure (svg rings + center, legend)
     OmniaUI radial meter: up to five concentric rings, one arc per value (0-100), a center text and a legend; the arc is drawn by CSS.
     Props: rings (array of ['label' => …, 'value' => 0-100, 'text' => ?]; the first is the outermost), center (big text in the middle,
     or the default slot), caption, live (short transition), size (a number is pixels, a string a CSS length; default 11rem), legend (true).
     Nothing is drawn without rings. --}}
@props(['rings' => [], 'center' => null, 'caption' => null, 'live' => false, 'size' => null, 'legend' => true])
@php
    $clamp = fn ($v): int => is_numeric($v) && is_finite((float) $v) ? (int) max(0, min(100, round((float) $v))) : 0;
    $shown = array_slice(array_values($rings), 0, 5);
    $diameter = null;
    if (is_int($size) || is_float($size)) {
        $diameter = is_finite((float) $size) && $size > 0 ? $size.'px' : null;
    } elseif (is_string($size) && preg_match('~^[\w.%()+\-*/, ]+$~', trim($size)) && ! str_starts_with(trim($size), '-')) {
        $diameter = trim($size);
    }
    $hasCenter = $center !== null || ! $slot->isEmpty();
    $ariaLabel = implode(', ', array_map(fn ($r) => ($r['label'] ?? '').' '.$clamp($r['value'] ?? 0).'%', $shown));
@endphp
<figure {{ $attributes->class(['oc-radial', 'oc-radial--live' => $live])->merge(array_filter(['style' => $diameter ? '--oc-radial-size: '.\Omniacss\Laravel\Attrs::css($diameter) : null, 'aria-label' => $ariaLabel ?: null])) }}>
    @if ($shown)
        <div class="oc-radial__plot">
            <svg class="oc-radial__svg" viewBox="0 0 100 100" aria-hidden="true">
                @foreach ($shown as $i => $r)
                    @php($v = $clamp($r['value'] ?? 0))
                    <g class="oc-radial__ring" @if($v === 0) data-empty @endif style="--oc-radial-value: {{ $v }}"><circle class="oc-radial__track" cx="50" cy="50" r="{{ 46 - $i * 9 }}" pathLength="100"/><circle class="oc-radial__arc" cx="50" cy="50" r="{{ 46 - $i * 9 }}" pathLength="100"/></g>
                @endforeach
            </svg>
            @if ($hasCenter || $caption !== null)
                <div class="oc-radial__center">
                    @if ($hasCenter)<span class="oc-radial__value">{{ $slot->isEmpty() ? $center : $slot }}</span>@endif
                    @if ($caption !== null)<span class="oc-radial__caption">{{ $caption }}</span>@endif
                </div>
            @endif
        </div>
        @if ($legend)
            <ul class="oc-radial__legend">@foreach ($shown as $r)<li><span class="oc-radial__swatch"></span><span class="oc-radial__label">{{ $r['label'] ?? '' }}</span><span class="oc-radial__amount">{{ $r['text'] ?? $clamp($r['value'] ?? 0).'%' }}</span></li>@endforeach</ul>
        @endif
    @endif
</figure>
