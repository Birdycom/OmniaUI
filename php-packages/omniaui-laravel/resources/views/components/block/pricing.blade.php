{{-- OmniaUI block: pricing — Pricing cards with a featured plan. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.pricing> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): title, text, default.
     0.18.0: each region only when you pass it (the plan grid only with the default slot): no demo content.
--}}
@props(['title' => null, 'text' => null])
<div {{ $attributes->merge(['class' => 'oc-block-pricing']) }}>
  @if (isset($title) && trim((string) $title) !== '')
  <h2>{{ $title }}</h2>
  @endif
  @if (isset($text) && trim((string) $text) !== '')
  <p>{{ $text }}</p>
  @endif
  @if (! $slot->isEmpty())
  <div class="oc-block-pricing-grid">{{ $slot }}</div>
  @endif
</div>
