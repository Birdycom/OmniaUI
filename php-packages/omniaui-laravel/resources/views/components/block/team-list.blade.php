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
     0.18.1: menu hrefs go through Href::safe (no javascript:, vbscript: or data:); an item without a safe href is the button.
       A non-array member or menu item is skipped and a non-scalar value (array, object) shows as empty text (no exception).
--}}
@props(['members' => null])
@php
    $ocText = fn ($v) => is_scalar($v) || $v instanceof \Stringable ? (string) $v : '';
    $ocInitials = function ($m) use ($ocText) {
        $given = $ocText($m['initials'] ?? '');
        if ($given !== '') {
            return $given;
        }

        return strtoupper(substr(implode('', array_map(fn ($w) => substr($w, 0, 1), preg_split('/\s+/', trim($ocText($m['name'] ?? ''))))), 0, 2));
    };
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-team']) }}>
  @if (! $slot->isEmpty())
  {{ $slot }}
  @else
  @foreach (is_array($members) ? $members : [] as $ocMember)
  @continue (! is_array($ocMember))
  @php($ocMenuId = $ocText($ocMember['menuId'] ?? '') !== '' ? $ocText($ocMember['menuId']) : 'oc-team-menu-'.$loop->index)
  @php($ocMenu = is_array($ocMember['menu'] ?? null) ? array_filter($ocMember['menu'], 'is_array') : [])
  @php($ocVariant = $ocText($ocMember['roleVariant'] ?? ''))
  <div class="oc-block-team-row">
    <div class="oc-user"><span class="oc-avatar">{{ $ocInitials($ocMember) }}</span><span class="oc-user-text"><span class="oc-user-name">{{ $ocText($ocMember['name'] ?? '') }}</span>@if ($ocText($ocMember['email'] ?? '') !== '')<span class="oc-user-email">{{ $ocText($ocMember['email']) }}</span>@endif</span></div>
    <div class="oc-block-team-meta">
      @if ($ocText($ocMember['role'] ?? '') !== '')<span class="oc-badge{{ $ocVariant !== '' ? ' oc-badge--'.$ocVariant : '' }}">{{ $ocText($ocMember['role']) }}</span>@endif
      @if ($ocMenu !== [])
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" popovertarget="{{ $ocMenuId }}" aria-label="{{ $ocText($ocMember['menuLabel'] ?? '') !== '' ? $ocText($ocMember['menuLabel']) : 'Member actions' }}">&hellip;</button>
      <div class="oc-dropdown-menu" id="{{ $ocMenuId }}" popover>
        @foreach ($ocMenu as $ocItem)
        @if (! empty($ocItem['separator']))
        <div class="oc-dropdown-separator"></div>
        @elseif (($ocItemHref = \Omniacss\Laravel\Href::safe($ocItem['href'] ?? null)) !== null)
        <a class="oc-dropdown-item" href="{{ $ocItemHref }}">{{ $ocText($ocItem['label'] ?? '') }}</a>
        @else
        <button class="oc-dropdown-item" type="button">{{ $ocText($ocItem['label'] ?? '') }}</button>
        @endif
        @endforeach
      </div>
      @endif
    </div>
  </div>
  @endforeach
  @endif
</div>
