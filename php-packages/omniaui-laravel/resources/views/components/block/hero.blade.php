{{-- OmniaUI block: hero — Centered hero with badge, headline, text and actions. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.hero> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): badge, title, text, actions.
     Props (0.17.0, optional): heading-level (1 default; 2 renders the title as an h2 with the same look).
     0.18.0: each region (badge, title, text, actions) only when you pass it: no demo content.
--}}
@props(['headingLevel' => 1, 'badge' => null, 'title' => null, 'text' => null, 'actions' => null])
@php
    $ocHeading = (int) $headingLevel === 2 ? 'h2' : 'h1';
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-hero']) }}>
  @if (isset($badge) && trim((string) $badge) !== '')
  <span class="oc-block-hero-badge">{{ $badge }}</span>
  @endif
  @if (isset($title) && trim((string) $title) !== '')
  <{{ $ocHeading }}>{{ $title }}</{{ $ocHeading }}>
  @endif
  @if (isset($text) && trim((string) $text) !== '')
  <p>{{ $text }}</p>
  @endif
  @if (isset($actions) && trim((string) $actions) !== '')
  <div class="oc-block-hero-actions">{{ $actions }}</div>
  @endif
</div>
