{{-- OmniaUI block: showcase — Portfolio grid: project cards with a browser frame around the screenshot. Needs @birdycom/omniaui.
     File: packages/blocks/blocks/showcase.html | Map: section -> container -> eyebrow, title -> .oc-card-grid of browser-framed .oc-product-card links
     Blade: <x-oc::block.showcase> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Props (same names as BlockShowcase in React): eyebrow, title, projects, card-min (default 20rem, as in the snippet: .oc-card-grid--min-20; another value sets --oc-card-min).
       projects: list of ['href', 'accent', 'background' (CSS background), 'image', 'imageAlt', 'pill' (or 'tag'), 'name', 'summary', 'more'].
       0.18.0: no demo content without props or slots; eyebrow, title and projects only render when given.
       0.18.1: href and image go through Href::safe (no javascript:, vbscript: or data:); a card without a safe href is a <span>
       with the same classes, a non-array project is skipped.
     Blade slots: title (HTML title, e.g. with a .oc-text-gradient word), default (replaces the whole inside of the section).
--}}
@props(['eyebrow' => null, 'title' => null, 'projects' => null, 'cardMin' => '20rem'])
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
    {{-- 0.18.0: the default 20rem is the snippet's modifier class; any other card-min stays a custom property. --}}
    @if ((string) $cardMin === '20rem')
    <div class="oc-card-grid oc-card-grid--min-20">
    @else
    <div class="oc-card-grid" style="--oc-card-min: {{ \Omniacss\Laravel\Attrs::css($cardMin) }};">
    @endif
      @if (is_array($projects))
      @foreach ($projects as $project)
      @continue (! is_array($project))
      @php($ocHref = \Omniacss\Laravel\Href::safe($project['href'] ?? null))
      @php($ocImage = \Omniacss\Laravel\Href::safe($project['image'] ?? null))
      <{{ $ocHref !== null ? 'a' : 'span' }} @ocClass(['oc-product-card', 'oc-accent--'.($project['accent'] ?? '') => ! empty($project['accent']) && is_scalar($project['accent']), 'p-0 overflow-hidden'])@if ($ocHref !== null) href="{{ $ocHref }}"@endif>
        <span class="oc-browser-frame m-1"><span class="oc-browser-frame__bar"><i></i><i></i><i></i></span><span class="oc-browser-frame__body{{ ! empty($project['background']) ? ' oc-browser-frame__body--bg' : '' }}"@if (! empty($project['background'])) style="--oc-browser-frame-bg: {{ \Omniacss\Laravel\Attrs::css($project['background']) }}"@endif>@if ($ocImage !== null)<img src="{{ $ocImage }}" alt="{{ $project['imageAlt'] ?? '' }}">@endif</span></span>
        <span class="grid gap-0.5 p-1.5 pt-0">
          @if (! empty($project['pill'] ?? $project['tag'] ?? null))
          <span class="oc-pill oc-pill--accent justify-self-start">{{ $project['pill'] ?? $project['tag'] }}</span>
          @endif
          <span class="oc-product-card__name">{{ $project['name'] ?? '' }}</span>
          @if (! empty($project['summary']))
          <span class="oc-product-card__summary">{{ $project['summary'] }}</span>
          @endif
          @if (! empty($project['more']))
          <span class="oc-product-card__more">{{ $project['more'] }}</span>
          @endif
        </span>
      </{{ $ocHref !== null ? 'a' : 'span' }}>
      @endforeach
      @endif
    </div>
  </div>
    @endif
</section>
