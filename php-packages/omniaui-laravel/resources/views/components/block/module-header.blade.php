{{-- OmniaUI block: module-header - Page header with icon tile, title, intro, meta badges and action row. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-modulehead: Wrapper
       .oc-block-modulehead-band: Tinted band with icon and text
       .oc-block-modulehead-icon: Icon tile
       .oc-block-modulehead-title / -intro: Title and intro
       .oc-block-modulehead-meta: Row for badges under the title (optional)
       .oc-block-modulehead-actions: Row for buttons below the band (optional)
       .oc-block-modulehead-eyebrow: Small line above the title (optional, 0.17.0)
       .oc-block-modulehead--fixed: One band height, --oc-modulehead-height (0.17.0)
       data-module="<name>": Module colour for the band and icon tile (0.17.0)
     Slots: icon, title, intro, meta, actions
     Blade: <x-oc::block.module-header> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs). Props: module => null, eyebrow => null, fixedHeight => false.
     Blade slots (a plain string works too): icon, title, intro, meta, actions.
     Props (0.17.0, optional): heading-level (1 default; 2 renders the title as an h2 with the same look).
     0.18.0: each region (icon, title, intro, meta, actions) only when you pass it: no demo content.
--}}
@props(['module' => null, 'eyebrow' => null, 'fixedHeight' => false, 'headingLevel' => 1, 'icon' => null, 'title' => null, 'intro' => null, 'meta' => null, 'actions' => null])
@php
    $ocHeading = (int) $headingLevel === 2 ? 'h2' : 'h1';
@endphp
<header {{ $attributes->merge(['class' => 'oc-block-modulehead'.($fixedHeight ? ' oc-block-modulehead--fixed' : ''), 'data-module' => $module ?: null]) }}>
  <div class="oc-block-modulehead-band">
    @if (isset($icon) && trim((string) $icon) !== '')
    <span class="oc-block-modulehead-icon" aria-hidden="true">{{ $icon }}</span>
    @endif
    <div class="oc-block-modulehead-body">
      @if (isset($eyebrow) && trim((string) $eyebrow) !== '')<p class="oc-block-modulehead-eyebrow">{{ $eyebrow }}</p>@endif
      @if (isset($title) && trim((string) $title) !== '')
      <{{ $ocHeading }} class="oc-block-modulehead-title">{{ $title }}</{{ $ocHeading }}>
      @endif
      @if (isset($intro) && trim((string) $intro) !== '')
      <p class="oc-block-modulehead-intro">{{ $intro }}</p>
      @endif
      @if (isset($meta) && trim((string) $meta) !== '')
      <div class="oc-block-modulehead-meta">{{ $meta }}</div>
      @endif
    </div>
  </div>
  @if (isset($actions) && trim((string) $actions) !== '')
  <div class="oc-block-modulehead-actions">{{ $actions }}</div>
  @endif
</header>
