{{-- File: resources/views/components/attachment/list.blade.php | Map: props -> ul (li > chip) or div of chips (nothing without files)
     Wrapping row of file chips. Props: items (array of <x-oc::attachment> props), stack (one per line), as (ul|div), label.
     Slot: default replaces the items. 0.18.1: no demo files; nothing renders without items or slot. --}}
@props([
    'items' => [],
    'stack' => false,
    'as' => 'ul',
    'label' => 'Files in this message',
])
@if (! $slot->isEmpty() || ! empty($items))
<{{ \Omniacss\Laravel\Attrs::tag($as, 'span') }} {{ $attributes->class(['oc-attachment-list', 'oc-attachment-list--stack' => $stack])->merge(['aria-label' => $label]) }}>
    @if ($slot->isEmpty())
        @foreach ($items as $file)
            @if ($as === 'ul')<li>@endif
            <x-oc::attachment :name="$file['name']" :size="$file['size'] ?? null" :type="$file['type'] ?? null" :ext="$file['ext'] ?? null" :href="$file['href'] ?? null" :image="$file['image'] ?? null" :state="$file['state'] ?? null" :progress="$file['progress'] ?? 0" :removable="$file['removable'] ?? false" :remove-label="$file['removeLabel'] ?? null" />
            @if ($as === 'ul')</li>@endif
        @endforeach
    @else
        {{ $slot }}
    @endif
</{{ \Omniacss\Laravel\Attrs::tag($as, 'span') }}>
@endif
