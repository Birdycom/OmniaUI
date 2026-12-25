{{-- OmniaUI block: product-grid — Section title + grid of product cards, each with its own accent color. Needs @birdycom/omniaui.
     File: packages/blocks/blocks/product-grid.html | Map: section -> container -> eyebrow, title -> .oc-card-grid of .oc-product-card links
     Blade: <x-oc::block.product-grid> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Props (same names as BlockProductGrid in React): eyebrow, title, products.
       products: list of ['href', 'accent', 'icon' (glyph or webicon name like mdi:package-variant), 'pill' (or 'tag'), 'name', 'tagline', 'summary', 'more'].
       0.18.0: no demo content without props or slots; eyebrow, title and products only render when given.
       0.18.1: href goes through Href::safe (no javascript:, vbscript: or data:); a card without a safe href is a <div> with the
       same classes (it holds block content), a non-array product is skipped.
     Blade slots: title (HTML title), default (replaces the whole inside of the section).
--}}
@props(['eyebrow' => null, 'title' => null, 'products' => null])
@php($filled = fn ($v) => $v !== null && $v !== false && trim((string) $v) !== '')
<section {{ $attributes->merge(['class' => 'oc-section-pad']) }}>
    @if (! $slot->isEmpty())
        {{ $slot }}
    @else
  <div class="oc-container">
    @if ($filled($eyebrow))
    <p class="oc-eyebrow">{{ $eyebrow }}</p>
    @endif
    @if ($filled($title))
    <h2 class="oc-display oc-display--md">{{ $title }}</h2>
    @endif
    <div class="oc-card-grid oc-card-grid--subgrid">
      @if (is_array($products))
      @foreach ($products as $product)
      @continue (! is_array($product))
      @php($pill = $product['pill'] ?? $product['tag'] ?? null)
      @php($ocHref = \Omniacss\Laravel\Href::safe($product['href'] ?? null))
      <{{ $ocHref !== null ? 'a' : 'div' }} @ocClass(['oc-product-card', 'oc-accent--'.($product['accent'] ?? '') => ! empty($product['accent']) && is_scalar($product['accent'])])@if ($ocHref !== null) href="{{ $ocHref }}"@endif>
        <div class="oc-product-card__top">@if (! empty($product['icon']))<span class="oc-icon-tile" aria-hidden="true">@if (str_contains((string) $product['icon'], ':'))<x-oc::webicon :name="$product['icon']" bare fallback="iconify" />@else{{ $product['icon'] }}@endif</span>@endif @if (! empty($pill))<span class="oc-pill">{{ $pill }}</span>@endif</div>
        <h3 class="oc-product-card__name">{{ $product['name'] ?? '' }}</h3>
        @if (! empty($product['tagline']))
        <p class="oc-product-card__tagline">{{ $product['tagline'] }}</p>
        @endif
        @if (! empty($product['summary']))
        <p class="oc-product-card__summary">{{ $product['summary'] }}</p>
        @endif
        @if (! empty($product['more']))
        <span class="oc-product-card__more">{{ $product['more'] }}</span>
        @endif
      </{{ $ocHref !== null ? 'a' : 'div' }}>
      @endforeach
      @endif
    </div>
  </div>
    @endif
</section>
