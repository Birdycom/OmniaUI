{{-- OmniaUI block: site-footer — Brand column, three link columns and a bottom bar. Needs @birdycom/omniaui.
     Blade: <x-oc::block.site-footer> - attributes merge onto the root element.
     Blade slots (a plain string works too): default (the whole inside of the footer), brand, brand-icon.
     Props (all optional):
       variant (center|dark), brand (slot or string: content of the brand link), brand-href ('/'), brand-mark (array: name, accent,
       tagline, label = aria-label; small .oc-brand-mark as the logo link, slot brand-icon for its svg), about,
       columns (array of ['title', 'links' => [['label', 'href']], 'lines' => address lines [['label', 'href'?]], 'more' => [['title', 'links']]]),
       contact (['title', 'lines' => [['label', 'href'?]]]), row (links of the centred variant), social ([['label', 'href', 'icon' => webicon]]),
       social-label ('Social media'), newsletter (['action', 'method' = post, 'label', 'placeholder', 'name', 'button', 'id',
       'attributes' (extra on the form, e.g. wire:submit), 'inputAttributes' (extra on the e-mail field, e.g. wire:model)]),
       copyright, legal ([['label', 'href']]), build, credit.
     Written by hand (MANUAL in tools/build-blocks.mjs). 0.18.0: no demo content without props or slots (no demo brand, columns,
       address or copyright line); like React, only the regions that are given render.
     0.18.1: brand-href, every link href and the newsletter action go through Href::safe (no javascript:, vbscript: or data:);
       a link without a safe href is a <span> (the brand keeps its class), a form without a safe action gets no action.
     0.18.1: attribute arrays (form, …Attributes, item attributes) go through Attrs::bag: values escaped (no
       attribute break-out with '"><script>'), names checked, href / src / action via Href::safe (no javascript:).
--}}
@props(['variant' => null, 'brand' => null, 'brandHref' => '/', 'brandMark' => null, 'brandIcon' => null, 'about' => null, 'columns' => null, 'contact' => null, 'row' => null, 'social' => null, 'socialLabel' => 'Social media', 'newsletter' => null, 'copyright' => null, 'legal' => null, 'build' => null, 'credit' => null])
@php
    $filled = fn ($v) => isset($v) && trim((string) $v) !== '';
    $center = $variant === 'center';
    $hasLegal = ! empty($legal) || $filled($build);
    $mailId = is_array($newsletter) ? ($newsletter['id'] ?? 'oc-ft-mail') : null;
    $mailMethod = is_array($newsletter) ? strtolower($newsletter['method'] ?? 'post') : 'post';
    $mailAction = is_array($newsletter) ? \Omniacss\Laravel\Href::safe($newsletter['action'] ?? null) : null;
    $ocBrandHref = \Omniacss\Laravel\Href::safe($brandHref);
    $bag = fn ($a) => \Omniacss\Laravel\Attrs::bag($a);
@endphp
<footer {{ $attributes->merge(['class' => 'oc-site-footer'.($variant ? ' oc-site-footer--'.$variant : '')]) }}>
    @if (! $slot->isEmpty())
        {{ $slot }}
    @else
  <div class="oc-container">
    @if ($center)
    <div class="oc-site-footer__about">
        @if (is_array($brandMark))
        <x-oc::brand-mark size="sm" :href="$brandHref" :name="$brandMark['name'] ?? ''" :accent="$brandMark['accent'] ?? null" :tagline="$brandMark['tagline'] ?? null" :aria-label="$brandMark['label'] ?? null">
            @if ($filled($brandIcon))
            <x-slot:icon>{{ $brandIcon }}</x-slot:icon>
            @endif
        </x-oc::brand-mark>
        @elseif ($filled($brand))
        @if ($ocBrandHref !== null)<a class="oc-site-header__brand" href="{{ $ocBrandHref }}">{{ $brand }}</a>@else<span class="oc-site-header__brand">{{ $brand }}</span>@endif
        @endif
        @if ($filled($about))
        <p>{{ $about }}</p>
        @endif
    </div>
        @if (! empty($row))
    <ul class="oc-site-footer__row">@foreach ($row as $link)<li>@if (($ocH = \Omniacss\Laravel\Href::safe($link['href'] ?? null)) !== null)<a href="{{ $ocH }}">{{ $link['label'] ?? '' }}</a>@else<span>{{ $link['label'] ?? '' }}</span>@endif</li>@endforeach</ul>
        @endif
        @if (! empty($social))
    <ul class="oc-site-footer__social" aria-label="{{ $socialLabel }}">@foreach ($social as $s)<li>@if (($ocH = \Omniacss\Laravel\Href::safe($s['href'] ?? null)) !== null)<a href="{{ $ocH }}" aria-label="{{ $s['label'] ?? '' }}"><x-oc::webicon :name="$s['icon'] ?? ''" bare fallback="iconify" /></a>@else<span role="img" aria-label="{{ $s['label'] ?? '' }}"><x-oc::webicon :name="$s['icon'] ?? ''" bare fallback="iconify" /></span>@endif</li>@endforeach</ul>
        @endif
    @else
    <div class="oc-site-footer__grid">
      <div class="oc-site-footer__about">
        @if (is_array($brandMark))
        <x-oc::brand-mark size="sm" :href="$brandHref" :name="$brandMark['name'] ?? ''" :accent="$brandMark['accent'] ?? null" :tagline="$brandMark['tagline'] ?? null" :aria-label="$brandMark['label'] ?? null">
            @if ($filled($brandIcon))
            <x-slot:icon>{{ $brandIcon }}</x-slot:icon>
            @endif
        </x-oc::brand-mark>
        @elseif ($filled($brand))
        @if ($ocBrandHref !== null)<a class="oc-site-header__brand" href="{{ $ocBrandHref }}">{{ $brand }}</a>@else<span class="oc-site-header__brand">{{ $brand }}</span>@endif
        @endif
        @if ($filled($about))
        <p>{{ $about }}</p>
        @endif
        @if (is_array($newsletter))
        <form {{ $bag($newsletter['attributes'] ?? [])->merge(['class' => 'oc-site-footer__signup']) }} @if ($mailAction !== null) action="{{ $mailAction }}" method="{{ $mailMethod }}" @endif>
            @if ($mailAction !== null && $mailMethod !== 'get') @csrf @endif
            <label class="oc-visually-hidden" for="{{ $mailId }}">{{ $newsletter['label'] ?? 'E-mail' }}</label><input class="oc-input" id="{{ $mailId }}" type="email" name="{{ $newsletter['name'] ?? 'email' }}" @if (isset($newsletter['placeholder'])) placeholder="{{ $newsletter['placeholder'] }}" @endif autocomplete="email" required {{ $bag($newsletter['inputAttributes'] ?? []) }}><button class="oc-btn" type="submit">{{ $newsletter['button'] ?? 'Subscribe' }}</button>
        </form>
            @if (! empty($social))
        <div class="oc-site-footer__social-wrap"><ul class="oc-site-footer__social" aria-label="{{ $socialLabel }}">@foreach ($social as $s)<li>@if (($ocH = \Omniacss\Laravel\Href::safe($s['href'] ?? null)) !== null)<a href="{{ $ocH }}" aria-label="{{ $s['label'] ?? '' }}"><x-oc::webicon :name="$s['icon'] ?? ''" bare fallback="iconify" /></a>@else<span role="img" aria-label="{{ $s['label'] ?? '' }}"><x-oc::webicon :name="$s['icon'] ?? ''" bare fallback="iconify" /></span>@endif</li>@endforeach</ul></div>
            @endif
        @elseif (! empty($social))
        <ul class="oc-site-footer__social" aria-label="{{ $socialLabel }}">@foreach ($social as $s)<li>@if (($ocH = \Omniacss\Laravel\Href::safe($s['href'] ?? null)) !== null)<a href="{{ $ocH }}" aria-label="{{ $s['label'] ?? '' }}"><x-oc::webicon :name="$s['icon'] ?? ''" bare fallback="iconify" /></a>@else<span role="img" aria-label="{{ $s['label'] ?? '' }}"><x-oc::webicon :name="$s['icon'] ?? ''" bare fallback="iconify" /></span>@endif</li>@endforeach</ul>
        @endif
      </div>
      @foreach ($columns ?? [] as $col)
      <div>
        <h2 class="oc-site-footer__title">{{ $col['title'] ?? '' }}</h2>
        @if (! empty($col['links']))
        <ul class="oc-site-footer__list">@foreach ($col['links'] as $link)<li>@if (($ocH = \Omniacss\Laravel\Href::safe($link['href'] ?? null)) !== null)<a href="{{ $ocH }}">{{ $link['label'] ?? '' }}</a>@else<span>{{ $link['label'] ?? '' }}</span>@endif</li>@endforeach</ul>
        @endif
        @if (! empty($col['lines']))
        <address class="oc-site-footer__list">@foreach ($col['lines'] as $line)@if (($ocH = \Omniacss\Laravel\Href::safe($line['href'] ?? null)) !== null)<a href="{{ $ocH }}">{{ $line['label'] ?? '' }}</a>@else<span>{{ $line['label'] ?? '' }}</span>@endif @endforeach</address>
        @endif
        @foreach ($col['more'] ?? [] as $more)
        <h2 class="oc-site-footer__title oc-site-footer__subtitle">{{ $more['title'] ?? '' }}</h2>
        <ul class="oc-site-footer__list">@foreach ($more['links'] ?? [] as $link)<li>@if (($ocH = \Omniacss\Laravel\Href::safe($link['href'] ?? null)) !== null)<a href="{{ $ocH }}">{{ $link['label'] ?? '' }}</a>@else<span>{{ $link['label'] ?? '' }}</span>@endif</li>@endforeach</ul>
        @endforeach
      </div>
      @endforeach
      @if (is_array($contact))
      <div>
        <h2 class="oc-site-footer__title">{{ $contact['title'] ?? '' }}</h2>
        <address class="oc-site-footer__list">@foreach ($contact['lines'] ?? [] as $line)@if (($ocH = \Omniacss\Laravel\Href::safe($line['href'] ?? null)) !== null)<a href="{{ $ocH }}">{{ $line['label'] ?? '' }}</a>@else<span>{{ $line['label'] ?? '' }}</span>@endif @endforeach</address>
      </div>
      @endif
    </div>
    @endif
    @if ($filled($copyright) || $filled($credit) || $hasLegal)
    <div class="oc-site-footer__bottom">
      <span>{{ $copyright }}</span>
      @if ($hasLegal)
      <ul class="oc-site-footer__legal">@foreach ($legal ?? [] as $link)<li>@if (($ocH = \Omniacss\Laravel\Href::safe($link['href'] ?? null)) !== null)<a href="{{ $ocH }}">{{ $link['label'] ?? '' }}</a>@else<span>{{ $link['label'] ?? '' }}</span>@endif</li>@endforeach @if ($filled($build))<li class="oc-site-footer__build">{{ $build }}</li>@endif</ul>
      @endif
      @if ($filled($credit) || (! $hasLegal && ! $center))
      <span>{{ $credit }}</span>
      @endif
    </div>
    @endif
  </div>
    @endif
</footer>
