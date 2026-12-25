{{-- File: resources/views/components/prose.blade.php | Map: props -> wrapper with size modifiers -> default slot (empty without content)
     OmniaUI prose: typography for long-form CMS, blog and help text written without classes. Props: size (compact|sm|md|lg), full (no max
     width), as (article|div|section). Slot: the text (put class="oc-prose-lead" on the intro). 0.18.1: no demo article; the
     wrapper is empty without content. --}}
@props(['size' => 'md', 'full' => false, 'as' => 'article'])
<{{ \Omniacss\Laravel\Attrs::tag($as, 'span') }} {{ $attributes->class(['oc-prose', 'oc-prose--'.$size => $size !== 'md', 'oc-prose--full' => $full]) }}>
    {{ $slot }}
</{{ \Omniacss\Laravel\Attrs::tag($as, 'span') }}>
