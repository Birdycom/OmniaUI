{{-- OmniaUI block: footer — Multi-column site footer. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Blade: <x-oc::block.footer> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React; without them the block is empty (no demo columns, links or copyright line).
     Props (optional): columns ([['title' => …, 'links' => [['label' => …, 'href' => …]]]]), copyright, credit.
     Blade slots (a plain string works too): copyright, credit, default (replaces the whole content).
     0.18.1: link hrefs go through Href::safe (no javascript:, vbscript: or data: link); a link without a safe href is a <span>.
--}}
@props(['columns' => null, 'copyright' => null, 'credit' => null])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
    $ocColumns = is_array($columns) ? $columns : [];
    $ocText = fn ($v) => is_scalar($v) || $v instanceof \Stringable ? $v : '';
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-footer']) }}>
  @if (! $slot->isEmpty())
  {{ $slot }}
  @else
  @if ($ocColumns !== [])
  <div class="oc-block-footer-grid">
    @foreach ($ocColumns as $ocColumn)
    <div class="oc-block-footer-col">
      <h4>{{ is_array($ocColumn) ? $ocText($ocColumn['title'] ?? '') : '' }}</h4>
      <ul>
        @foreach ((is_array($ocColumn) && is_array($ocColumn['links'] ?? null) ? $ocColumn['links'] : []) as $ocLink)
        @continue (! is_array($ocLink))
        @php($ocLinkHref = \Omniacss\Laravel\Href::safe($ocLink['href'] ?? null))
        <li>@if ($ocLinkHref !== null)<a href="{{ $ocLinkHref }}">{{ $ocText($ocLink['label'] ?? '') }}</a>@else<span>{{ $ocText($ocLink['label'] ?? '') }}</span>@endif</li>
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
