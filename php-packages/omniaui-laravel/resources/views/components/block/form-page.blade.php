{{-- OmniaUI block: form-page - Collapsible form sections in a grid with a sticky action bar. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-formpage: Column wrapper (max 56rem)
       details.oc-collapsible: Section (see Collapsible section)
       .oc-block-formpage-grid: Two-column field grid from 40rem
       .oc-block-formpage-actions: Sticky bottom action bar
     Blade: <x-oc::block.form-page> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs). Props: action => #, method => post.
     Blade slots (a plain string works too): actions, default.
     0.18.0: the form holds the default slot and an actions slot (.oc-block-formpage-actions): no demo fields.
     0.18.1: action goes through Href::safe (no javascript:, vbscript: or data:); an unsafe action leaves the attribute out.
--}}
@props(['action' => '#', 'method' => 'post', 'actions' => null])
<form {{ $attributes->merge(array_filter(['class' => 'oc-block-formpage', 'action' => \Omniacss\Laravel\Href::safe($action), 'method' => $method], fn ($v) => $v !== null)) }}>
    @unless (strtolower($method) === 'get') @csrf @endunless
    {{ $slot }}
    @if (isset($actions) && trim((string) $actions) !== '')
    <div class="oc-block-formpage-actions">{{ $actions }}</div>
    @endif
</form>
