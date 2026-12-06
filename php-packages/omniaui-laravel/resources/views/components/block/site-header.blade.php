{{-- OmniaUI block: site-header — Sticky header that turns into glass after scrolling; mobile menu via popover. No JavaScript. Needs @birdycom/omniaui.
     Blade: <x-oc::block.site-header> - attributes merge onto the root element (class="oc-site-header--container" folds at its own width).
     Props (all optional): brand-href ('/'), nav-id ('site-nav'), menu-label ('Menu'), nav-label ('Main'), menu-icon (webicon name for
       the menu button, e.g. mdi:menu), variant (center|dark|floating|glass), progress (reading-progress line .oc-site-header__progress),
       brand-mark (array: name, accent, tagline, size, label = aria-label of the link): a .oc-brand-mark as the logo link.
     Blade slots (a plain string works too): brand (content of the logo link), nav (links and call to action), actions
       (.oc-site-header__actions, right of the menu; only printed when given), brand-icon (svg/img of the brand mark).
     Written by hand (MANUAL in tools/build-blocks.mjs). 0.18.0: no demo content without props or slots (no demo logo or links);
       the nav stays (empty) so the menu button keeps its target; the logo link only with brand or brand-mark.
     0.18.1: brand-href goes through Href::safe (no javascript:, vbscript: or data: link); without a safe href the brand is a <span>
       with the same class (brand-mark does the same).
--}}
@props(['brand' => null, 'nav' => null, 'actions' => null, 'brandIcon' => null, 'brandHref' => '/', 'brandMark' => null, 'navId' => 'site-nav', 'menuLabel' => 'Menu', 'navLabel' => 'Main', 'menuIcon' => null, 'variant' => null, 'progress' => false])
<header {{ $attributes->merge(['class' => 'oc-site-header'.($variant ? ' oc-site-header--'.$variant : '')]) }}>
  <div class="oc-container oc-site-header__inner">
    @if (is_array($brandMark))
    <x-oc::brand-mark :href="$brandHref" :name="$brandMark['name'] ?? ''" :accent="$brandMark['accent'] ?? null" :tagline="$brandMark['tagline'] ?? null" :size="$brandMark['size'] ?? 'md'" :aria-label="$brandMark['label'] ?? null">
        @if (isset($brandIcon) && trim((string) $brandIcon) !== '')
        <x-slot:icon>{{ $brandIcon }}</x-slot:icon>
        @endif
    </x-oc::brand-mark>
    @elseif ((is_scalar($brand) || $brand instanceof \Stringable) && trim((string) $brand) !== '')
    @php($ocBrandHref = \Omniacss\Laravel\Href::safe($brandHref))
    @if ($ocBrandHref !== null)
    <a class="oc-site-header__brand" href="{{ $ocBrandHref }}">
        {{ $brand }}
    </a>
    @else
    <span class="oc-site-header__brand">
        {{ $brand }}
    </span>
    @endif
    @endif
    <button class="oc-site-header__toggle" popovertarget="{{ $navId }}" aria-label="{{ $menuLabel }}">@if ($menuIcon)<x-oc::webicon :name="$menuIcon" bare fallback="iconify" />@else&#9776;@endif</button>
    <nav class="oc-site-header__nav" id="{{ $navId }}" popover aria-label="{{ $navLabel }}">
        {{ $nav }}
    </nav>
    @if (isset($actions) && trim((string) $actions) !== '')
    <div class="oc-site-header__actions">{{ $actions }}</div>
    @endif
  </div>
  @if ($progress)
  <span class="oc-site-header__progress" aria-hidden="true"></span>
  @endif
</header>
