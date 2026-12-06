{{-- OmniaUI block: cta — Call to action banner. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.cta> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): title, text, actions.
     0.18.0: each region (title, text, actions) only when you pass it: no demo content.
--}}
@props(['title' => null, 'text' => null, 'actions' => null])
<div {{ $attributes->merge(['class' => 'oc-block-cta']) }}>
  @if (isset($title) && trim((string) $title) !== '')
  <h2>{{ $title }}</h2>
  @endif
  @if (isset($text) && trim((string) $text) !== '')
  <p>{{ $text }}</p>
  @endif
  @if (isset($actions) && trim((string) $actions) !== '')
  <div class="oc-block-hero-actions">{{ $actions }}</div>
  @endif
</div>
