{{-- OmniaUI block: team-list - Member rows with avatar, role badge and a row action menu. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-team: List container
       .oc-block-team-row: One member
       .oc-user: Avatar + name + e-mail
       .oc-block-team-meta: Right side (badges, actions)
     Blade: <x-oc::block.team-list> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React; without them the block is empty (no demo members).
     Props (optional): members ([['name' => …, 'email' => …, 'initials' => …, 'role' => …, 'roleVariant' => 'secondary',
       'menu' => [['label' => …, 'href' => …] | ['label' => …] (a button) | ['separator' => true]], 'menuLabel' => …,
       'menuId' => …]]). Blade slot: default (replaces the rows).
--}}
@props(['members' => null])
@php
    $ocInitials = fn ($m) => $m['initials'] ?? strtoupper(substr(implode('', array_map(fn ($w) => substr($w, 0, 1), preg_split('/\s+/', trim((string) ($m['name'] ?? ''))))), 0, 2));
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-team']) }}>
  @if (! $slot->isEmpty())
  {{ $slot }}
  @else
  @foreach (is_array($members) ? $members : [] as $ocMember)
  @php($ocMenuId = $ocMember['menuId'] ?? 'oc-team-menu-'.$loop->index)
  <div class="oc-block-team-row">
    <div class="oc-user"><span class="oc-avatar">{{ $ocInitials($ocMember) }}</span><span class="oc-user-text"><span class="oc-user-name">{{ $ocMember['name'] ?? '' }}</span>@if (isset($ocMember['email']))<span class="oc-user-email">{{ $ocMember['email'] }}</span>@endif</span></div>
    <div class="oc-block-team-meta">
      @if (isset($ocMember['role']))<span class="oc-badge{{ ! empty($ocMember['roleVariant']) ? ' oc-badge--'.$ocMember['roleVariant'] : '' }}">{{ $ocMember['role'] }}</span>@endif
      @if (! empty($ocMember['menu']))
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" popovertarget="{{ $ocMenuId }}" aria-label="{{ $ocMember['menuLabel'] ?? 'Member actions' }}">&hellip;</button>
      <div class="oc-dropdown-menu" id="{{ $ocMenuId }}" popover>
        @foreach ($ocMember['menu'] as $ocItem)
        @if (! empty($ocItem['separator']))
        <div class="oc-dropdown-separator"></div>
        @elseif (isset($ocItem['href']))
        <a class="oc-dropdown-item" href="{{ $ocItem['href'] }}">{{ $ocItem['label'] }}</a>
        @else
        <button class="oc-dropdown-item" type="button">{{ $ocItem['label'] }}</button>
        @endif
        @endforeach
      </div>
      @endif
    </div>
  </div>
  @endforeach
  @endif
</div>
