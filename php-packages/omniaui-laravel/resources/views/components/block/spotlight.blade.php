{{-- OmniaUI block: spotlight — Highlighted flagship product: badge, big title with icon tile, tagline, copy, button and a module list. Needs @birdycom/omniaui.
     Blade: <x-oc::block.spotlight> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React; without them the block is an empty spotlight card (no demo product, link or modules).
     Props (optional): accent (oc-accent--<accent>), badge, icon (text in the large tile), title, tagline, lead,
       modules ([['icon' => …, 'label' => …]]). Blade slots (a plain string works too): badge, title, tagline, lead, action (the
       button or link), default (replaces the content).
--}}
@props(['accent' => null, 'badge' => null, 'icon' => null, 'title' => null, 'tagline' => null, 'lead' => null, 'action' => null, 'modules' => null])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
    $ocModules = is_array($modules) ? $modules : [];
@endphp
<section {{ $attributes->merge(['class' => 'oc-section-pad']) }}>
  @if (! $slot->isEmpty())
  {{ $slot }}
  @else
  <div class="oc-container">
    <div class="oc-spotlight{{ $accent ? ' oc-accent--'.$accent : '' }}">
      <div>
        @if ($ocFilled($badge))
        <span class="oc-pill oc-pill--accent"><span class="oc-status-dot"></span>{{ $badge }}</span>
        @endif
        @if ($ocFilled($title) || $ocFilled($icon))
        <h2 class="oc-spotlight__title">@if ($ocFilled($icon))<span class="oc-icon-tile oc-icon-tile--lg" aria-hidden="true">{{ $icon }}</span>@endif{{ $title }}</h2>
        @endif
        @if ($ocFilled($tagline))
        <p class="oc-spotlight__tagline">{{ $tagline }}</p>
        @endif
        @if ($ocFilled($lead))
        <p class="oc-lead">{{ $lead }}</p>
        @endif
        @if ($ocFilled($action))
        {{ $action }}
        @endif
      </div>
      @if ($ocModules !== [])
      <ul class="oc-spotlight__modules">
        @foreach ($ocModules as $ocModule)
        <li>@if (isset($ocModule['icon']))<span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">{{ $ocModule['icon'] }}</span>@endif{{ $ocModule['label'] ?? '' }}</li>
        @endforeach
      </ul>
      @endif
    </div>
  </div>
  @endif
</section>
