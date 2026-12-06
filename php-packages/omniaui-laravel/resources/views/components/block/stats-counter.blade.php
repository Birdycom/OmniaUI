{{-- OmniaUI block: stats-counter — Key figures that count up when they scroll into view (CSS only). Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.stats-counter> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React; without them the block is empty (no demo counters).
     Props (optional): stats (or items: [['to' => 640, 'suffix' => '+', 'label' => …]]; the counter counts up to `to` when it
       scrolls into view). Blade slot: default (replaces the counters).
--}}
@props(['stats' => null, 'items' => null])
@php
    $ocStats = is_array($stats) ? $stats : (is_array($items) ? $items : []);
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-stats']) }}>
  @if (! $slot->isEmpty())
  {{ $slot }}
  @else
  @foreach ($ocStats as $ocStat)
  <div class="oc-block-stat">
    <strong class="oc-block-stat-value oc-counter oc-counter--on-view" style="--oc-counter-to: {{ (float) ($ocStat['to'] ?? 0) }}@if (isset($ocStat['suffix']) && $ocStat['suffix'] !== ''); --oc-counter-suffix: '{{ str_replace(["'", '\\'], '', (string) $ocStat['suffix']) }}'@endif"></strong>
    <span class="oc-block-stat-label">{{ $ocStat['label'] ?? '' }}</span>
  </div>
  @endforeach
  @endif
</div>
