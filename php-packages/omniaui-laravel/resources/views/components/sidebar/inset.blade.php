{{-- File: resources/views/components/sidebar/inset.blade.php | Map: main.oc-sidebar-inset
     OmniaUI sidebar inset (0.17.0): the page next to the sidebar; it takes the remaining width (min-inline-size 0).
     Prop: as (default main). --}}
@props(['as' => 'main'])
<{{ \Omniacss\Laravel\Attrs::tag($as, 'span') }} {{ $attributes->class(['oc-sidebar-inset']) }}>{{ $slot }}</{{ \Omniacss\Laravel\Attrs::tag($as, 'span') }}>
