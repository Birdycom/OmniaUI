{{-- OmniaCSS item group (vertical list of items). Props: outline (bordered box). Slot: <x-oc::item> entries with <hr class="oc-item-separator"> between them. --}}
@props(['outline' => false])
<div {{ $attributes->class(['oc-item-group', 'oc-item--outline round-theme p-0.2 border border-solid' => $outline]) }}>{{ $slot }}</div>
