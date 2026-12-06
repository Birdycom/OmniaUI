{{-- OmniaUI block: hero-split — Hero with text left and visual right. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.hero-split> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): title, text, actions, visual.
     Props (0.17.0, optional): heading-level (1 default; 2 renders the title as an h2 with the same look).
     0.18.0: each region (title, text, actions, visual) only when you pass it: no demo content.
--}}
@props(['headingLevel' => 1, 'title' => null, 'text' => null, 'actions' => null, 'visual' => null])
@php
    $ocHeading = (int) $headingLevel === 2 ? 'h2' : 'h1';
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-hero-split']) }}>
  <div>
    @if (isset($title) && trim((string) $title) !== '')
    <{{ $ocHeading }}>{{ $title }}</{{ $ocHeading }}>
    @endif
    @if (isset($text) && trim((string) $text) !== '')
    <p>{{ $text }}</p>
    @endif
    @if (isset($actions) && trim((string) $actions) !== '')
    <div class="oc-block-hero-actions justify-start">{{ $actions }}</div>
    @endif
  </div>
  @if (isset($visual) && trim((string) $visual) !== '')
  <div class="oc-block-hero-visual">{{ $visual }}</div>
  @endif
</div>
