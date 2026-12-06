{{-- OmniaUI block: profile-header - Channel / profile header: banner, overhanging avatar, name, meta, actions and a tab bar. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/profile-header.html | Map: section.oc-block-profile -> banner -> bar (avatar, info, actions) -> tabs (radios) -> panels
     Class API: .oc-block-profile (modifier --compact: low banner, smaller avatar), -banner (style="--oc-profile-banner: url(…)",
       default gradient from the .oc-accent--* preset), -bar, -avatar (on an .oc-avatar), -info, -name, -meta, -bio, -actions,
       -tabs, -tab: links (aria-current="page" marks the active one) or, for tabs on the page itself, labels with a
       radio; then -panels holds one -panel per tab (same order) and the checked tab shows its panel (CSS only).
       -grid / -thumb: the cards in the demo panels.
     Blade: <x-oc::block.profile-header> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs). Props: nameId => oc-profile-name.
     Blade slots (a plain string works too): avatar, name, meta, bio, actions, tabs, default.
     Props (0.17.0, optional): heading-level (1 default; 2 renders the title as an h2 with the same look).
     0.18.0: each region only when you pass it (no demo avatar, name, bio, tabs or panels; aria-labelledby only with a name);
       the demo accent left the root: pass class="oc-accent--violet" for it.
--}}
@props(['nameId' => 'oc-profile-name', 'headingLevel' => 1, 'avatar' => null, 'name' => null, 'meta' => null, 'bio' => null, 'actions' => null, 'tabs' => null])
@php
    $ocHeading = (int) $headingLevel === 2 ? 'h2' : 'h1';
@endphp
<section {{ $attributes->merge(['class' => 'oc-block-profile', 'aria-labelledby' => isset($name) && trim((string) $name) !== '' ? $nameId : null]) }}>
  <div class="oc-block-profile-banner" aria-hidden="true"></div>
  <div class="oc-block-profile-bar">
    @if (isset($avatar) && trim((string) $avatar) !== '')
    <span class="oc-avatar oc-block-profile-avatar" aria-hidden="true">{{ $avatar }}</span>
    @endif
    <div class="oc-block-profile-info">
      @if (isset($name) && trim((string) $name) !== '')
      <{{ $ocHeading }} class="oc-block-profile-name" id="{{ $nameId }}">{{ $name }}</{{ $ocHeading }}>
      @endif
      @if (isset($meta) && trim((string) $meta) !== '')
      <p class="oc-block-profile-meta">{{ $meta }}</p>
      @endif
      @if (isset($bio) && trim((string) $bio) !== '')
      <p class="oc-block-profile-bio">{{ $bio }}</p>
      @endif
    </div>
    @if (isset($actions) && trim((string) $actions) !== '')
    <div class="oc-block-profile-actions">{{ $actions }}</div>
    @endif
  </div>
  @if (isset($tabs) && trim((string) $tabs) !== '')
  <div class="oc-block-profile-tabs" role="radiogroup" aria-label="Profile sections">{{ $tabs }}</div>
  @endif
  @if (! $slot->isEmpty())
  <div class="oc-block-profile-panels">{{ $slot }}</div>
  @endif
</section>
