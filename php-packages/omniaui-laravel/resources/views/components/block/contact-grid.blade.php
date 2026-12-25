{{-- OmniaUI block: contact-grid - Contact section with info cards for e-mail, phone, address and opening hours. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/contact-grid.html | Map: section.oc-block-contact -> head -> grid -> cards (mark, title, lines)
     Class API: .oc-block-contact (modifier --plain: no card frames), -head, -heading, -lead, -grid, -card (article or address),
       -title, -line (p or a). Cards start with a product mark (.oc-product-mark--sm .oc-product-mark--soft).
     Blade: <x-oc::block.contact-grid> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Props (same names as BlockContactGrid in React): eyebrow, title, lead, plain (no card frames), title-id (default oc-contact-title),
       cards (list of ['title', 'lines' => [['text', 'href'?], ...], 'icon' (glyph or webicon name like mdi:email-outline), 'accent', 'address' (bool)]).
       0.18.0: no demo content without props or slots (no demo texts or cards); a part only renders when it is given;
       aria-labelledby only with a title.
     0.18.1: line hrefs go through Href::safe (no javascript:, vbscript: or data:); a line without a safe href is the plain line
       (p or span, same class), a non-array card or line is skipped.
     Blade slots (a plain string works too): eyebrow, title, lead, default (own cards).
--}}
@props(['eyebrow' => null, 'title' => null, 'lead' => null, 'cards' => null, 'plain' => false, 'titleId' => 'oc-contact-title'])
@php($filled = fn ($v) => $v !== null && $v !== false && trim((string) $v) !== '')
<section {{ $attributes->merge(['class' => \Illuminate\Support\Arr::toCssClasses(['oc-block-contact', 'oc-block-contact--plain' => $plain])] + ($filled($title) ? ['aria-labelledby' => $titleId] : [])) }}>
  @if ($filled($eyebrow) || $filled($title) || $filled($lead))
  <div class="oc-block-contact-head">
    @if ($filled($eyebrow))
    <p class="oc-eyebrow">{{ $eyebrow }}</p>
    @endif
    @if ($filled($title))
    <h2 class="oc-block-contact-heading" id="{{ $titleId }}">{{ $title }}</h2>
    @endif
    @if ($filled($lead))
    <p class="oc-block-contact-lead">{{ $lead }}</p>
    @endif
  </div>
  @endif
  <div class="oc-block-contact-grid">
      @if (! $slot->isEmpty())
          {{ $slot }}
      @elseif (is_array($cards))
      @foreach ($cards as $card)
      @continue (! is_array($card))
      @php($isAddress = ! empty($card['address']))
      <{{ $isAddress ? 'address' : 'article' }} class="oc-block-contact-card">
        @if (! empty($card['icon']))
        <span @ocClass(['oc-product-mark oc-product-mark--sm oc-product-mark--soft', 'oc-accent--'.($card['accent'] ?? '') => ! empty($card['accent'])]) aria-hidden="true">@if (str_contains((string) $card['icon'], ':'))<x-oc::webicon :name="$card['icon']" bare fallback="iconify" />@else{{ $card['icon'] }}@endif</span>
        @endif
        <{{ $isAddress ? 'span' : 'h3' }} class="oc-block-contact-title">{{ $card['title'] ?? '' }}</{{ $isAddress ? 'span' : 'h3' }}>
        @foreach (is_array($card['lines'] ?? null) ? $card['lines'] : [] as $line)
        @continue (! is_array($line))
        @if (($ocLineHref = \Omniacss\Laravel\Href::safe($line['href'] ?? null)) !== null)
        <a class="oc-block-contact-line" href="{{ $ocLineHref }}">{{ $line['text'] ?? '' }}</a>
        @else
        <{{ $isAddress ? 'span' : 'p' }} class="oc-block-contact-line">{{ $line['text'] ?? '' }}</{{ $isAddress ? 'span' : 'p' }}>
        @endif
        @endforeach
      </{{ $isAddress ? 'address' : 'article' }}>
      @endforeach
      @endif
  </div>
</section>
