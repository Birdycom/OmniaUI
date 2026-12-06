{{-- OmniaUI block: faq - FAQ section: eyebrow, title, lead and an exclusive accordion on native details name (no JavaScript). Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/faq.html | Map: section.oc-block-faq -> inner -> head -> .oc-accordion (details name) -> more line
     Class API: .oc-block-faq (modifier --split: head left, questions right), -inner, -head, -title, -lead,
       -list (on the .oc-accordion), -more. Items: details.oc-accordion-item name="…" + summary.oc-accordion-trigger + .oc-accordion-content
     Blade: <x-oc::block.faq> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): eyebrow, title, lead, more, default.
     Props: title-id (default oc-faq-title; give each FAQ on a page its own; also used for aria-labelledby, only with a title).
     0.18.0: each region only when you pass it (the accordion only with the default slot): no demo questions.
--}}
@props(['eyebrow' => null, 'title' => null, 'lead' => null, 'more' => null, 'titleId' => 'oc-faq-title'])
<section {{ $attributes->merge(['class' => 'oc-block-faq', 'aria-labelledby' => isset($title) && trim((string) $title) !== '' ? $titleId : null]) }}>
  <div class="oc-block-faq-inner">
    <div class="oc-block-faq-head">
      @if (isset($eyebrow) && trim((string) $eyebrow) !== '')
      <p class="oc-eyebrow">{{ $eyebrow }}</p>
      @endif
      @if (isset($title) && trim((string) $title) !== '')
      <h2 class="oc-block-faq-title" id="{{ $titleId }}">{{ $title }}</h2>
      @endif
      @if (isset($lead) && trim((string) $lead) !== '')
      <p class="oc-block-faq-lead">{{ $lead }}</p>
      @endif
    </div>
    @if (! $slot->isEmpty())
    <div class="oc-accordion oc-block-faq-list">{{ $slot }}</div>
    @endif
    @if (isset($more) && trim((string) $more) !== '')
    <p class="oc-block-faq-more">{{ $more }}</p>
    @endif
  </div>
</section>
