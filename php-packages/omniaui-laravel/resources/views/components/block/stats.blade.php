{{-- OmniaUI block: stats — Key figures row. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.stats> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React; without them the block is empty (no demo figures).
     Props (optional): stats ([['value' => …, 'label' => …]]). Blade slot: default (replaces the figures).
--}}
@props(['stats' => null])
<div {{ $attributes->merge(['class' => 'oc-block-stats']) }}>
  @if (! $slot->isEmpty())
  {{ $slot }}
  @else
  @foreach (is_array($stats) ? $stats : [] as $ocStat)
  <div class="oc-block-stat">
    <div class="oc-block-stat-value">{{ $ocStat['value'] ?? '' }}</div>
    <div class="oc-block-stat-label">{{ $ocStat['label'] ?? '' }}</div>
  </div>
  @endforeach
  @endif
</div>
