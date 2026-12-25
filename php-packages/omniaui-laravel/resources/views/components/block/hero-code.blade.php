{{-- OmniaUI block: hero-code — Landing hero: eyebrow, display title with gradient word, lead, two buttons and a code window with floating icon tiles. Needs @birdycom/omniaui.
     File: packages/blocks/blocks/hero-code.html | Map: section -> container.oc-split -> copy (eyebrow, title, lead, actions) -> visual (tiles + code window)
     Blade: <x-oc::block.hero-code> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Props (same names as BlockHeroCode in React): eyebrow, title, lead, code-title, code, tiles, code-dark (default true, as in the snippet),
       heading-level (0.17.0: 1 default; 2 renders the title as an h2 with the same look).
       tiles: list of ['glyph', 'accent', 'class' (position, e.g. oc-block-hero-tile--1 .. --3 as in the snippet), 'style' (CSS string)];
       :tiles="[]" shows no tiles.
       0.18.0: no demo content without props or slots (no demo title, buttons, file name or code); a line only renders when it
       is given, the code window stays (empty without code).
     Blade slots: title, lead, actions (buttons), default (replaces the whole inside of the section).
--}}
@props(['eyebrow' => null, 'title' => null, 'lead' => null, 'actions' => null, 'codeTitle' => null, 'code' => null, 'tiles' => null, 'codeDark' => true, 'headingLevel' => 1])
@php($filled = fn ($v) => $v !== null && $v !== false && trim((string) $v) !== '')
@php($ocHeading = (int) $headingLevel === 2 ? 'h2' : 'h1')
<section {{ $attributes->merge(['class' => 'oc-section-pad']) }}>
    @if (! $slot->isEmpty())
        {{ $slot }}
    @else
  <div class="oc-container oc-split">
    <div>
      @if ($filled($eyebrow))
      <p class="oc-eyebrow">{{ $eyebrow }}</p>
      @endif
      @if ($filled($title))
      <{{ $ocHeading }} class="oc-display">{{ $title }}</{{ $ocHeading }}>
      @endif
      @if ($filled($lead))
      <p class="oc-lead">{{ $lead }}</p>
      @endif
      @if ($filled($actions))
      <div class="flex flex-wrap gap-1 mt-2">
        {{ $actions }}
      </div>
      @endif
    </div>
    <div class="relative p-2">
      @if (is_array($tiles))
      @foreach ($tiles as $tile)
      <span class="oc-icon-tile oc-icon-tile--float oc-accent--{{ $tile['accent'] ?? 'green' }} absolute{{ ! empty($tile['class']) ? ' '.$tile['class'] : '' }}"@if (! empty($tile['style'])) style="{{ $tile['style'] }}"@endif aria-hidden="true">{{ $tile['glyph'] ?? '' }}</span>
      @endforeach
      @endif
      <div @ocClass(['oc-code-window', 'oc-code-window--dark' => $codeDark])>
        <div class="oc-code-window__bar"><i></i><i></i><i></i>@if ($filled($codeTitle))<span class="oc-code-window__title">{{ $codeTitle }}</span>@endif</div>
<pre class="oc-code-window__body">{{ $code }}</pre>
      </div>
    </div>
  </div>
    @endif
</section>
