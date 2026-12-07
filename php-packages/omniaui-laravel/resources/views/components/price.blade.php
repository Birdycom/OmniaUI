{{-- OmniaUI price. Props: amount and old (numbers are formatted with currency + locale, strings shown as they are),
     discount ("-20%"), note ("excl. VAT"), alt ("€ 180,29 incl. VAT"), currency (EUR), locale (nl_BE), size (sm|md|lg),
     sale, inline, end. Needs the intl extension for number formatting; without it "€ 149,00" style is used.
     0.18.1: numbers go through Money::format (NAN / INF show as 0, no "€ NaN"; a bad locale or currency falls back to
     en / EUR; -0.004 shows 0,00 without a minus sign); an array or object shows nothing.
     0.18.1: the text "NaN" / "INF" / "Infinity" is a number gone wrong and shows 0 (Money::isNumberLike), like React and Vue.
     0.18.1: discount, note and alt go through Money::plain: NAN, INF or an array shows nothing (no crash or "INF"), 1e20 is
     capped, -20 stays -20. --}}
@props(['amount' => 0, 'old' => null, 'discount' => null, 'note' => null, 'alt' => null, 'currency' => 'EUR', 'locale' => 'nl_BE',
    'size' => 'md', 'sale' => false, 'inline' => false, 'end' => false])
@php
    $format = function ($v) use ($currency, $locale) {
        if (\Omniacss\Laravel\Money::isNumberLike($v)) return \Omniacss\Laravel\Money::format($v, $currency, $locale);
        return is_scalar($v) || $v instanceof \Stringable ? (string) $v : '';
    };
    // An HtmlString stays HTML, as before; everything else through Money::plain.
    $ocText = fn ($v) => $v instanceof \Illuminate\Contracts\Support\Htmlable ? $v : trim(\Omniacss\Laravel\Money::plain($v));
    $ocDiscount = $ocText($discount);
    $ocNote = $ocText($note);
    $ocAlt = $ocText($alt);
@endphp
<div {{ $attributes->class(['oc-price', 'oc-price--'.$size => $size !== 'md', 'oc-price--sale' => $sale, 'oc-price--inline' => $inline, 'oc-price--end' => $end]) }}>
    <div class="oc-price__main">
        <span class="oc-price__amount">{{ $format($amount) }}</span>
        @if ($old !== null)<s class="oc-price__old">{{ $format($old) }}</s>@endif
        @if ((string) $ocDiscount !== '')<span class="oc-badge oc-badge--destructive">{{ $ocDiscount }}</span>@endif
    </div>
    @if ((string) $ocNote !== '')<span class="oc-price__note">{{ $ocNote }}</span>@endif
    @if ((string) $ocAlt !== '')<span class="oc-price__alt">{{ $ocAlt }}</span>@endif
</div>
