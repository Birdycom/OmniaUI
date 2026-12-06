{{-- OmniaUI block: footer — Multi-column site footer. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.footer> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React; without them the block is empty (no demo columns, links or copyright line).
     Props (optional): columns ([['title' => …, 'links' => [['label' => …, 'href' => …]]]]), copyright, credit.
     Blade slots (a plain string works too): copyright, credit, default (replaces the whole content).
--}}
@props(['columns' => null, 'copyright' => null, 'credit' => null])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
    $ocColumns = is_array($columns) ? $columns : [];
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-footer']) }}>
  @if (! $slot->isEmpty())
  {{ $slot }}
  @else
  @if ($ocColumns !== [])
  <div class="oc-block-footer-grid">
    @foreach ($ocColumns as $ocColumn)
    <div class="oc-block-footer-col">
      <h4>{{ $ocColumn['title'] ?? '' }}</h4>
      <ul>
        @foreach ($ocColumn['links'] ?? [] as $ocLink)
        <li><a href="{{ $ocLink['href'] ?? '#' }}">{{ $ocLink['label'] }}</a></li>
        @endforeach
      </ul>
    </div>
    @endforeach
  </div>
  @endif
  @if ($ocFilled($copyright) || $ocFilled($credit))
  <div class="oc-block-footer-bottom">
    @if ($ocFilled($copyright))<span>{{ $copyright }}</span>@endif
    @if ($ocFilled($credit))<span>{{ $credit }}</span>@endif
  </div>
  @endif
  @endif
</div>
