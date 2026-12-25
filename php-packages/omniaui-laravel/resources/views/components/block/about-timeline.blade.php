{{-- OmniaUI block: about-timeline - About section: picture with a badge next to the company story and a year timeline. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/about-timeline.html | Map: section.oc-block-about -> inner -> media (+ badge) -> copy (eyebrow, title, text, .oc-timeline)
     Class API: .oc-block-about (modifier --reverse: picture right), -inner, -media (empty = gradient placeholder, or an <img>),
       -badge, -copy, -title. Uses the timeline component (.oc-timeline) and an .oc-accent--* preset for the placeholder.
     Blade: <x-oc::block.about-timeline> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Props (same names as BlockAboutTimeline in React): eyebrow, title, text, badge, image, image-alt, reverse, accent (default blue;
       :accent="false" for none), timeline-accent (timeline line in the accent color), timeline (list of ['date', 'datetime', 'title',
       'text', 'current']), title-id (default oc-about-title; also used for aria-labelledby).
       0.18.0: no demo content without props or slots (no demo badge, story or timeline); a text only renders when it is given;
       aria-labelledby only with a title. The picture area (placeholder) stays.
       A text with its own <p> tags is printed as is; plain text goes in one <p>.
     Blade slots (a plain string works too): badge, eyebrow, title, text, default (the <li> rows of the timeline).
--}}
@props(['badge' => null, 'eyebrow' => null, 'title' => null, 'text' => null, 'image' => null, 'imageAlt' => '', 'reverse' => false, 'accent' => 'blue', 'timelineAccent' => false, 'timeline' => null, 'titleId' => 'oc-about-title'])
@php($filled = fn ($v) => $v !== null && $v !== false && trim((string) $v) !== '')
<section {{ $attributes->merge(['class' => \Illuminate\Support\Arr::toCssClasses(['oc-block-about', 'oc-accent--'.$accent => $filled($accent), 'oc-block-about--reverse' => $reverse]), 'aria-labelledby' => $filled($title) ? $titleId : null]) }}>
  <div class="oc-block-about-inner">
    <figure class="oc-block-about-media"@if (! $image) aria-hidden="true"@endif>
      @if ($image)
      <img src="{{ $image }}" alt="{{ $imageAlt }}" loading="lazy">
      @endif
      @if ($filled($badge))
      <span class="oc-block-about-badge">{{ $badge }}</span>
      @endif
    </figure>
    <div class="oc-block-about-copy">
      @if ($filled($eyebrow))
      <p class="oc-eyebrow">{{ $eyebrow }}</p>
      @endif
      @if ($filled($title))
      <h2 class="oc-block-about-title" id="{{ $titleId }}">{{ $title }}</h2>
      @endif
      @if ($filled($text))
      @if (str_contains((string) $text, '<p'))
      {{ $text }}
      @else
      <p>{{ $text }}</p>
      @endif
      @endif
      @if (! $slot->isEmpty())
      <ol @ocClass(['oc-timeline', 'oc-timeline--accent' => $timelineAccent])>
              {{ $slot }}
      </ol>
      @elseif (is_array($timeline))
      @if (count($timeline))
      <x-oc::timeline :accent="(bool) $timelineAccent" :items="array_map(fn ($row) => isset($row['dateTime']) && ! isset($row['datetime']) ? $row + ['datetime' => $row['dateTime']] : $row, $timeline)" />
      @endif
      @endif
    </div>
  </div>
</section>
