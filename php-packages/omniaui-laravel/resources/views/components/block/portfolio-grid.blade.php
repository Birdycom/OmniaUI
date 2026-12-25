{{-- OmniaUI block: portfolio-grid - Portfolio section: heading with an "all projects" link and a grid of project cards. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/portfolio-grid.html | Map: section -> container -> head (eyebrow, title, lead, link) -> grid of .oc-project-card
     Class API: .oc-block-portfolio (modifier --two: wider cards), -head, -lead, -grid (--oc-portfolio-min sets the card width).
       Cards are the project-card component; give each an .oc-accent--* preset for its placeholder.
     Blade: <x-oc::block.portfolio-grid> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Props (same names as BlockPortfolioGrid in React): eyebrow, title, lead, link (link text), link-href (a text link becomes a .oc-link-arrow to this URL; without it the link slot is printed as is),
       link-tone (default|accent|muted), two (wider cards), title-id (default oc-portfolio-title; also used for aria-labelledby),
       projects (list of ['href', 'name', 'type', 'meta', 'more', 'image', 'imageAlt', 'accent', 'flat', 'glow'], rendered with x-oc::project-card).
       0.18.0: no demo content without props or slots (no demo texts, link or project cards); a part only renders when it is
       given; aria-labelledby only with a title.
       0.18.1: link-href and the project hrefs go through Href::safe (no javascript:, vbscript: or data:); an unsafe link-href gives
       a <span> with the same classes, a card without a safe href is a <span> (project-card), a non-array project is skipped.
     Blade slots (a plain string works too): eyebrow, title, lead, link (text of the link), default (own cards).
--}}
@props(['eyebrow' => null, 'title' => null, 'lead' => null, 'link' => null, 'linkHref' => null, 'linkTone' => 'default', 'two' => false, 'projects' => null, 'titleId' => 'oc-portfolio-title'])
@php($filled = fn ($v) => $v !== null && $v !== false && trim((string) $v) !== '')
<section {{ $attributes->merge(['class' => \Illuminate\Support\Arr::toCssClasses(['oc-block-portfolio', 'oc-block-portfolio--two' => $two, 'oc-section-pad']), 'aria-labelledby' => $filled($title) ? $titleId : null]) }}>
  <div class="oc-container">
    <div class="oc-block-portfolio-head">
      <div>
        @if ($filled($eyebrow))
        <p class="oc-eyebrow">{{ $eyebrow }}</p>
        @endif
        @if ($filled($title))
        <h2 class="oc-display oc-display--md" id="{{ $titleId }}">{{ $title }}</h2>
        @endif
        @if ($filled($lead))
        <p class="oc-block-portfolio-lead">{{ $lead }}</p>
        @endif
      </div>
      @if ($filled($link))
      @if ($filled($linkHref))
      @php($ocLinkHref = \Omniacss\Laravel\Href::safe($linkHref))
      <{{ $ocLinkHref !== null ? 'a' : 'span' }} @ocClass(['oc-link-arrow', 'oc-link-arrow--'.$linkTone => in_array($linkTone, ['accent', 'muted'], true)])@if ($ocLinkHref !== null) href="{{ $ocLinkHref }}"@endif>{{ $link }}</{{ $ocLinkHref !== null ? 'a' : 'span' }}>
      @else
      {{ $link }}
      @endif
      @endif
    </div>
    <div class="oc-block-portfolio-grid">
        @if (! $slot->isEmpty())
            {{ $slot }}
        @elseif (is_array($projects))
            @foreach ($projects as $project)
            @continue (! is_array($project))
            <x-oc::project-card
                :class="! empty($project['accent']) && is_scalar($project['accent']) ? 'oc-accent--'.$project['accent'] : null"
                :href="$project['href'] ?? null"
                :name="$project['name'] ?? ''"
                :type="$project['type'] ?? null"
                :meta="$project['meta'] ?? null"
                :more="$project['more'] ?? 'View project'"
                :image="$project['image'] ?? null"
                :image-alt="$project['imageAlt'] ?? ''"
                :flat="! empty($project['flat'])"
                :glow="! empty($project['glow'])"
            />
            @endforeach
        @endif
    </div>
  </div>
</section>
