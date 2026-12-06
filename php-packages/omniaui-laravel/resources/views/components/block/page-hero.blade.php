{{-- OmniaUI block: page-hero — Page header (the oc-hero used on every docs page): eyebrow, title, text, actions. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.page-hero> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): eyebrow, title, text, actions.
     0.18.0: each region (eyebrow, title, text, actions) only when you pass it: no demo content.
--}}
@props(['eyebrow' => null, 'title' => null, 'text' => null, 'actions' => null])
<section {{ $attributes->merge(['class' => 'oc-hero']) }}>
  @if (isset($eyebrow) && trim((string) $eyebrow) !== '')
  <span class="oc-hero-eyebrow">{{ $eyebrow }}</span>
  @endif
  @if (isset($title) && trim((string) $title) !== '')
  <h1 class="oc-hero-title">{{ $title }}</h1>
  @endif
  @if (isset($text) && trim((string) $text) !== '')
  <p class="oc-hero-text">{{ $text }}</p>
  @endif
  @if (isset($actions) && trim((string) $actions) !== '')
  <div class="oc-hero-actions">{{ $actions }}</div>
  @endif
</section>
