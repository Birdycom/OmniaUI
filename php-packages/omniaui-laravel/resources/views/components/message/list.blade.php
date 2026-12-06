{{-- File: resources/views/components/message/list.blade.php | Map: props -> .oc-message-list -> dividers and <x-oc::message> rows
     Column of messages and dividers. Props: items (array: <x-oc::message> props, or ['divider' => …, 'system' => ?]; 0.18.0:
     empty by default, no demo conversation), log (role="log", default true), label (default "Conversation"). Slot: default
     replaces the items. --}}
@props([
    'items' => [],
    'log' => true,
    'label' => 'Conversation',
])
<div {{ $attributes->class(['oc-message-list']) }}{!! $log ? ' role="log" aria-label="'.e($label).'"' : '' !!}>
    @if ($slot->isEmpty())
        @foreach ($items as $m)
            @if (isset($m['divider']))
                <x-oc::message.divider :system="$m['system'] ?? false">{{ $m['divider'] }}</x-oc::message.divider>
            @else
                <x-oc::message :direction="$m['direction'] ?? 'in'" :sender="$m['sender'] ?? null" :avatar="$m['avatar'] ?? null" :time="$m['time'] ?? null" :datetime="$m['datetime'] ?? null"
                    :status="$m['status'] ?? null" :status-label="$m['statusLabel'] ?? null" :status-icon="$m['statusIcon'] ?? false" :continued="$m['continued'] ?? false" :quote="$m['quote'] ?? null"
                    :text="$m['text'] ?? null" :html="$m['html'] ?? null" :attachments="$m['attachments'] ?? []" :actions="$m['actions'] ?? []" :label="$m['label'] ?? null" :id="$m['id'] ?? null" />
            @endif
        @endforeach
    @else
        {{ $slot }}
    @endif
</div>
