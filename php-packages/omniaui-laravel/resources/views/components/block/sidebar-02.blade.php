{{-- OmniaUI block: sidebar-02 - Each group label is a native details element; click a label to fold the group. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-sb: Frame: grid of sidebar + main. Minimum height via --oc-block-sb-height (grows with the menu; fixed with a sticky bar). Modifiers: --right, --both, --double, --floating, --inset
       .oc-block-sb-main / -bar / -body: Main column, top bar (modifier --sticky) and placeholder body (modifier --scroll)
       .oc-block-sb-ph: Content placeholder block (replace with real content)
       .oc-block-sb-toggle: Hidden checkbox: its label collapses the sidebar to icons (CSS only, :has())
       .oc-block-sb-group: details element that makes a sidebar group label collapsible
       .oc-block-sb-rail: Narrow icon rail for the double sidebar
       .oc-block-sb-tile / -sub: Square brand tile and small secondary line inside a menu button
       .oc-sidebar: The sidebar component (modifiers --collapsed, --right, --floating); see Sidebar
     Blade: <x-oc::block.sidebar-02> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React and Vue; without them the block is an empty frame (no demo menu, user, breadcrumb or
       placeholder blocks).
     Props (optional): brand (['title' => …, 'sub' => …, 'icon' => 'mdi:…', 'href' => …]), groups ([['label' => …, 'open' => false,
       'items' => [['label' => …, 'href' => …, 'icon' => 'mdi:…', 'badge' => …, 'current' => true, 'open' => true,
       'items' => [['label' => …, 'href' => …, 'current' => true]]]]]]), user (['name' => …, 'email' => …, 'initials' => …]),
       breadcrumbs ([['label' => …, 'href' => …, 'icon' => 'mdi:…']], or a slot), collapsibleGroups (default true),
       submenu ('list' | 'collapsible', default 'list'), floating (default false), navLabel (default "Main navigation").
     Blade slots (a plain string works too): sidebar (the whole aside), header (replaces the brand row), footer (replaces the
       user row), breadcrumbs, bar (the whole top bar), body (the main column), default (replaces the whole content).
--}}
@props(['brand' => null, 'groups' => null, 'user' => null, 'breadcrumbs' => null, 'collapsibleGroups' => true, 'submenu' => 'list', 'floating' => false, 'navLabel' => 'Main navigation', 'sidebar' => null, 'header' => null, 'footer' => null, 'bar' => null, 'body' => null])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
    $ocBrand = is_array($brand) && ($brand['title'] ?? null) !== null ? $brand : null;
    $ocUser = is_array($user) && ($user['name'] ?? null) !== null ? $user : null;
    $ocGroups = is_array($groups) ? $groups : [];
    $ocCrumbs = is_array($breadcrumbs) ? $breadcrumbs : [];
    $ocCollapsible = $submenu === 'collapsible';
    $ocInitials = fn ($u) => $u['initials'] ?? strtoupper(substr(implode('', array_map(fn ($w) => substr($w, 0, 1), preg_split('/\s+/', trim((string) $u['name'])))), 0, 2));
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-sb'.($floating ? ' oc-block-sb--floating' : '')]) }}>
  @if (! $slot->isEmpty())
    {{ $slot }}
  @else
  @if ($ocFilled($sidebar))
    {{ $sidebar }}
  @else
  <aside class="oc-sidebar{{ $floating ? ' oc-sidebar--floating' : '' }}" aria-label="{{ $navLabel }}">
    @if ($ocFilled($header) || $ocBrand)
    <div class="oc-sidebar-header">
      @if ($ocFilled($header))
      {{ $header }}
      @else
      <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="{{ $ocBrand['href'] ?? '#' }}">
        <span class="oc-block-sb-tile"><x-oc::webicon :name="$ocBrand['icon'] ?? 'mdi:layers-outline'" bare fallback="iconify" /></span>
        <span class="oc-sidebar-menu-label"><strong>{{ $ocBrand['title'] }}</strong>@if (isset($ocBrand['sub']))<span class="oc-block-sb-sub">{{ $ocBrand['sub'] }}</span>@endif</span>
      </a>
      @endif
    </div>
    @endif
    @if ($ocGroups !== [])
    <div class="oc-sidebar-content">
      @foreach ($ocGroups as $ocGroup)
      @if ($collapsibleGroups)
      <details class="oc-block-sb-group"@if ($ocGroup['open'] ?? true) open @endif>
        <summary>{{ $ocGroup['label'] ?? '' }}</summary>
      @else
      <div class="oc-sidebar-group">
        @if (isset($ocGroup['label']))<div class="oc-sidebar-group-label">{{ $ocGroup['label'] }}</div>@endif
      @endif
        <ul class="oc-sidebar-menu">
          @foreach ($ocGroup['items'] ?? [] as $ocItem)
          <li>
            @if (! empty($ocItem['items']) && $ocCollapsible)
            <details class="oc-sidebar-collapsible"@if (! empty($ocItem['open'])) open @endif>
              <summary class="oc-sidebar-menu-button">@if (! empty($ocItem['icon']))<x-oc::webicon :name="$ocItem['icon']" class="oc-sidebar-menu-icon" bare fallback="iconify" />@endif<span class="oc-sidebar-menu-label">{{ $ocItem['label'] }}</span>@if (isset($ocItem['badge']))<span class="oc-sidebar-menu-badge">{{ $ocItem['badge'] }}</span>@endif</summary>
            @else
            <a class="oc-sidebar-menu-button" href="{{ $ocItem['href'] ?? '#' }}"@if (! empty($ocItem['current'])) aria-current="page"@endif>@if (! empty($ocItem['icon']))<x-oc::webicon :name="$ocItem['icon']" class="oc-sidebar-menu-icon" bare fallback="iconify" />@endif<span class="oc-sidebar-menu-label">{{ $ocItem['label'] }}</span>@if (isset($ocItem['badge']))<span class="oc-sidebar-menu-badge">{{ $ocItem['badge'] }}</span>@endif</a>
            @endif
            @if (! empty($ocItem['items']))
            <ul class="oc-sidebar-menu-sub">
              @foreach ($ocItem['items'] as $ocSub)
              <li><a class="oc-sidebar-menu-button" href="{{ $ocSub['href'] ?? '#' }}"@if (! empty($ocSub['current'])) aria-current="page"@endif>{{ $ocSub['label'] }}</a></li>
              @endforeach
            </ul>
            @endif
            @if (! empty($ocItem['items']) && $ocCollapsible)
            </details>
            @endif
          </li>
          @endforeach
        </ul>
      @if ($collapsibleGroups)
      </details>
      @else
      </div>
      @endif
      @endforeach
    </div>
    @endif
    @if ($ocFilled($footer) || $ocUser)
    <div class="oc-sidebar-footer">
      @if ($ocFilled($footer))
      {{ $footer }}
      @else
      <div class="oc-user">
        <span class="oc-avatar oc-avatar--sm">{{ $ocInitials($ocUser) }}</span>
        <span class="oc-user-text"><span class="oc-user-name">{{ $ocUser['name'] }}</span>@if (isset($ocUser['email']))<span class="oc-user-email">{{ $ocUser['email'] }}</span>@endif</span>
      </div>
      @endif
    </div>
    @endif
  </aside>
  @endif
  <div class="oc-block-sb-main">
    <header class="oc-block-sb-bar">
      @if ($ocFilled($bar))
      {{ $bar }}
      @else
      <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><x-oc::webicon name="mdi:dock-left" bare fallback="iconify" /></span>
      @if ($ocFilled($breadcrumbs) || $ocCrumbs !== [])
      <span class="oc-block-sb-sep"></span>
      @endif
      @if ($ocFilled($breadcrumbs))
      {{ $breadcrumbs }}
      @elseif ($ocCrumbs !== [])
      <nav aria-label="Breadcrumb">
        <ol class="oc-breadcrumb oc-breadcrumb--chevron">
          @foreach ($ocCrumbs as $ocCrumb)
          @if (! empty($ocCrumb['href']) && ! $loop->last)
          <li class="oc-breadcrumb-item"><a href="{{ $ocCrumb['href'] }}">@if (! empty($ocCrumb['icon']))<x-oc::webicon :name="$ocCrumb['icon']" bare fallback="iconify" />@endif{{ $ocCrumb['label'] }}</a></li>
          @else
          <li class="oc-breadcrumb-item" aria-current="page">@if (! empty($ocCrumb['icon']))<x-oc::webicon :name="$ocCrumb['icon']" bare fallback="iconify" />@endif{{ $ocCrumb['label'] }}</li>
          @endif
          @endforeach
        </ol>
      </nav>
      @endif
      @endif
    </header>
    <div class="oc-block-sb-body">
      @if ($ocFilled($body))
      {{ $body }}
      @endif
    </div>
  </div>
  @endif
</div>
