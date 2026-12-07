{{-- OmniaUI stock status. Props: level (ok|low|out|order), badge, note. Slot = the text (default per level).
     0.18.1: the note goes through Money::plain (NAN / INF / an array show nothing, 1e20 is capped; no crash or "INF");
     an unknown level (or no text) is "ok". --}}
@props(['level' => 'ok', 'badge' => false, 'note' => null])
@php
    $levels = ['ok' => 'In stock', 'low' => 'Low stock', 'out' => 'Out of stock', 'order' => 'On order'];
    $level = is_string($level) && isset($levels[$level]) ? $level : 'ok';
    $text = $levels[$level];
    $ocNote = $note instanceof \Illuminate\Contracts\Support\Htmlable ? $note : trim(\Omniacss\Laravel\Money::plain($note));
@endphp
<span {{ $attributes->class(['oc-stock', 'oc-stock--badge' => $badge]) }} @if($level !== 'ok') data-level="{{ $level }}" @endif>{{ $slot->isEmpty() ? $text : $slot }}@if ((string) $ocNote !== '')<span class="oc-stock__note"> · {{ $ocNote }}</span>@endif</span>
