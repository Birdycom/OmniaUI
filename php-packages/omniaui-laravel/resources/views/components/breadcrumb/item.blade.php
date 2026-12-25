{{-- OmniaCSS compound breadcrumb (0.17.1): one level, .oc-breadcrumb-item. Props: as (li, default, inside
     <x-oc::breadcrumb.list>; span straight in <x-oc::breadcrumb>). Slot: a .link, the .page or the .ellipsis. --}}
@props(['as' => 'li'])
<{{ \Omniacss\Laravel\Attrs::tag($as, 'span') }} {{ $attributes->class(['oc-breadcrumb-item']) }}>{{ $slot }}</{{ \Omniacss\Laravel\Attrs::tag($as, 'span') }}>
