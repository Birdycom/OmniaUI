{{-- OmniaUI block: process — Numbered steps (CSS counter) + an endless marquee of technologies. Needs @birdycom/omniaui.
     Blade: <x-oc::block.process> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.0: the props follow React; without them the block is empty (no demo steps or technologies).
     Props (optional): eyebrow, title, steps ([['title' => …, 'text' => …]]), marquee (list of words, scrolling row),
       marqueeLabel (default "Technologies"). Blade slots (a plain string works too): eyebrow, title, default (replaces the content).
--}}
@props(['eyebrow' => null, 'title' => null, 'steps' => null, 'marquee' => null, 'marqueeLabel' => 'Technologies'])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
    $ocSteps = is_array($steps) ? $steps : [];
    $ocMarquee = is_array($marquee) ? $marquee : [];
@endphp
<section {{ $attributes->merge(['class' => 'oc-section-pad']) }}>
  @if (! $slot->isEmpty())
  {{ $slot }}
  @else
  <div class="oc-container">
    @if ($ocFilled($eyebrow))
    <p class="oc-eyebrow">{{ $eyebrow }}</p>
    @endif
    @if ($ocFilled($title))
    <h2 class="oc-display oc-display--md">{{ $title }}</h2>
    @endif
    @if ($ocSteps !== [])
    <ol class="oc-steps">
      @foreach ($ocSteps as $ocStep)
      <li><h3>{{ $ocStep['title'] ?? '' }}</h3>@if (isset($ocStep['text']))<p>{{ $ocStep['text'] }}</p>@endif</li>
      @endforeach
    </ol>
    @endif
    @if ($ocMarquee !== [])
    <div class="oc-marquee mt-4" aria-label="{{ $marqueeLabel }}">
      <div class="oc-marquee__track">
        @foreach ($ocMarquee as $ocWord)<span class="oc-marquee__item">{{ $ocWord }}</span>@endforeach
        @foreach ($ocMarquee as $ocWord)<span class="oc-marquee__item" aria-hidden="true">{{ $ocWord }}</span>@endforeach
      </div>
    </div>
    @endif
  </div>
  @endif
</section>
