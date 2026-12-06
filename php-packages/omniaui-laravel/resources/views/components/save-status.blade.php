{{-- File: resources/views/components/save-status.blade.php | Map: state -> tone + text -> x-oc::status (aria-live)
     OmniaUI save status (0.17.0): the save state of an editor with its dot. Props: state (saving|saved|dirty|error|offline),
     labels (texts per state, may hold :count), saved-at (time of the last save, shown as 12:04). Livewire: bind state to your property.
     0.18.0 sync indicator: states queued (with count) and online; compact = only the dot (text for screen readers + an Omnia tooltip). --}}
@props(['state' => 'saved', 'labels' => [], 'savedAt' => null, 'count' => null, 'compact' => false])
@php
    $tone = ['saving' => 'working', 'saved' => 'done', 'dirty' => 'waiting', 'error' => 'error', 'offline' => 'idle', 'queued' => 'waiting', 'online' => 'done'][$state] ?? 'idle';
    $queued = $state === 'queued' && $count !== null ? $count.' '.((int) $count === 1 ? 'change' : 'changes').' waiting to sync' : 'Waiting to sync';
    $text = isset(((array) $labels)[$state]) ? str_replace(':count', (string) ($count ?? 0), ((array) $labels)[$state]) : (['saving' => 'Saving…', 'saved' => 'Saved', 'dirty' => 'Unsaved changes', 'error' => 'Not saved', 'offline' => 'Offline: changes are kept on this device', 'queued' => $queued, 'online' => 'Online'][$state] ?? $state);
    // 0.18.0: an int or float (or a string of digits) is a Unix time, in seconds or in milliseconds as JavaScript writes
    // it; unreadable text shows no time instead of throwing
    $time = null;
    if ($savedAt instanceof \DateTimeInterface) {
        $time = $savedAt->format('H:i');
    } elseif (is_int($savedAt) || is_float($savedAt) || (is_string($savedAt) && preg_match('/^\d{9,}$/', $savedAt))) {
        $stamp = (float) $savedAt;
        $time = (new \DateTimeImmutable('@'.(int) ($stamp > 1e11 ? $stamp / 1000 : $stamp)))->setTimezone(new \DateTimeZone(date_default_timezone_get()))->format('H:i');
    } elseif (is_string($savedAt) && trim($savedAt) !== '') {
        try {
            $time = (new \DateTimeImmutable($savedAt))->format('H:i');
        } catch (\Exception) {
            $time = null;
        }
    }
@endphp
@if ($compact)
{{-- compact: the text shows as an Omnia tooltip (data-tooltip), not as a native title --}}
<p {{ $attributes->class(['oc-status', 'oc-status--compact', 'oc-tooltip'])->merge(['role' => 'status', 'aria-live' => 'polite', 'data-state' => $state, 'data-tooltip' => $text]) }}>
    <x-oc::status-dot :tone="$tone" />
    @if ($state === 'queued' && $count)
        <span class="oc-status__count" aria-hidden="true">{{ $count }}</span>
    @endif
    <span class="oc-status__text">{{ $text }}</span>
</p>
@else
<x-oc::status :tone="$tone" :meta="$time" {{ $attributes->merge(['role' => 'status', 'aria-live' => 'polite', 'data-state' => $state]) }}>{{ $text }}</x-oc::status>
@endif
