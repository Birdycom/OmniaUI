{{-- OmniaUI block: app-header - Top bar with sidebar toggle, module navigation and user actions. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-appbar: Bar (flex row)
       .oc-block-appbar-nav: Navigation area; contains an .oc-navmenu
       .oc-block-appbar-search: Search field between the navigation and the actions (0.17.0)
       .oc-block-appbar-actions: Right-aligned actions (theme switch, switchers, user menu)
       .oc-block-appbar-title: Optional page title
     Slots: toggle, module nav, search, actions (theme switch, workspace select, user dropdown)
     Blade: <x-oc::block.app-header> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Props: toggleFor (id of the sidebar checkbox; the toggle button only renders with it), toggleLabel (default "Toggle sidebar"),
       overflow (links that do not fit go into a "More" menu; needs <script type="module" src="/js/oc-nav-overflow.js"></script>,
       `npx omniaui copy-js nav-overflow`; the script builds the More item), moreLabel (default "More"), navLabel (aria-label of
       the nav), module (data-module on the bar), searchCollapse (0.17.1: on a narrow bar the search shrinks to a magnifier).
     nav-items (0.18.0, as navItems in Vue / nav in React): [['label' => …, 'href' => …, 'current' => true]] builds the .oc-navmenu
       (with overflow also the More item; the nav slot wins).
     Blade slots (a plain string works too): toggle, title (0.18.0, page title as in React), nav (the .oc-navmenu list), search,
       actions.
     0.18.0: no demo content without props or slots (no demo links, avatar or user menu; no toggle without toggleFor); a region
       only renders when it is given, like React.
--}}
@props(['toggleFor' => null, 'toggleLabel' => 'Toggle sidebar', 'toggle' => null, 'title' => null, 'navItems' => null, 'nav' => null, 'actions' => null, 'search' => null, 'searchCollapse' => false, 'overflow' => false, 'moreLabel' => 'More', 'navLabel' => 'Module navigation', 'module' => null])
<header {{ $attributes->merge(['class' => 'oc-block-appbar', 'data-module' => $module]) }}>
  @if (isset($toggle) && trim((string) $toggle) !== '')
      {{ $toggle }}
  @elseif ($toggleFor)
  <label class="oc-btn oc-btn--ghost oc-btn--icon oc-tooltip oc-tooltip--bottom" for="{{ $toggleFor }}" data-tooltip="{{ $toggleLabel }}"><svg data-icon="mdi:menu" class="" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg><span class="oc-visually-hidden">{{ $toggleLabel }}</span></label>
  @endif
  @if (isset($title) && trim((string) $title) !== '')
  <span class="oc-block-appbar-title">{{ $title }}</span>
  @endif
  @if (isset($nav) && trim((string) $nav) !== '')
  <nav class="oc-block-appbar-nav" aria-label="{{ $navLabel }}"@if ($overflow) data-oc-nav-overflow data-more-label="{{ $moreLabel }}"@endif>{{ $nav }}</nav>
  @elseif (is_array($navItems) && $navItems !== [])
  @php($moreId = 'oc-appbar-more-'.substr(md5(uniqid('', true)), 0, 6))
  <nav class="oc-block-appbar-nav" aria-label="{{ $navLabel }}"@if ($overflow) data-oc-nav-overflow data-more-label="{{ $moreLabel }}"@endif>
    <ul class="oc-navmenu">
      @foreach ($navItems as $ocItem)
      @php($ocHref = \Omniacss\Laravel\Href::safe($ocItem['href'] ?? null))
      {{-- 0.18.1: a missing or unsafe href gives a span, never href="#" (as in the navmenu). --}}
      <li>@if ($ocHref !== null)<a class="oc-navmenu-link" href="{{ $ocHref }}"@if (! empty($ocItem['current'])) aria-current="page"@endif>{{ $ocItem['label'] ?? '' }}</a>@else<span class="oc-navmenu-link"@if (! empty($ocItem['current'])) aria-current="page"@endif>{{ $ocItem['label'] ?? '' }}</span>@endif</li>
      @endforeach
      @if ($overflow)
      <li data-oc-nav-more data-oc-hidden aria-hidden="true"><button class="oc-navmenu-link oc-block-appbar-more" type="button" popovertarget="{{ $moreId }}" aria-haspopup="menu" tabindex="-1"><svg data-icon="mdi:dots-horizontal" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg>{{ $moreLabel }}</button><div class="oc-dropdown-menu" id="{{ $moreId }}" role="menu" popover></div></li>
      @endif
    </ul>
  </nav>
  @endif
  @if (isset($search) && trim((string) $search) !== '')
  <div @ocClass(['oc-block-appbar-search', 'oc-block-appbar-search--collapse' => $searchCollapse])>{{ $search }}</div>
  @endif
  @if (isset($actions) && trim((string) $actions) !== '')
  <div class="oc-block-appbar-actions">{{ $actions }}</div>
  @endif
</header>
