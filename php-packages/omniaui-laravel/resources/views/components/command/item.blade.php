{{-- OmniaUI command item (0.18.0): one row in the slot of <x-oc::command>. Props: shortcut (right-aligned hint), selected
     (aria-selected), disabled (aria-disabled), value (data-value). Attributes (wire:click, x-on:click) go to the <li>.
     Slot: what the row shows; the row is a flex line with a gap,
     so wrap mixed text in a span (<span><strong>New</strong> invoice</span>); a leading icon stays outside it. Class: .oc-command-item. --}}
@props(['shortcut' => null, 'selected' => false, 'disabled' => false, 'value' => null])
{{-- 0.18.1: every row has an id so <x-oc::command> can point aria-activedescendant at it: the id attribute, else the palette
     turns data-oc-command-key (the value, else the row text) into "<palette id>-option-<key>" (unique per palette) --}}
@php
    $ocOwnId = $attributes->get('id');
    $ocKey = is_scalar($value) && (string) $value !== '' ? (string) $value : trim(html_entity_decode(strip_tags((string) $slot), ENT_QUOTES | ENT_HTML5));
@endphp
<li {{ $attributes->class(['oc-command-item'])->merge(array_filter(['id' => is_scalar($ocOwnId) && (string) $ocOwnId !== '' ? (string) $ocOwnId : null, 'data-oc-command-key' => is_scalar($ocOwnId) && (string) $ocOwnId !== '' ? null : $ocKey, 'role' => 'option', 'data-value' => $value, 'aria-selected' => $selected ? 'true' : null, 'aria-disabled' => $disabled ? 'true' : null], fn ($v) => $v !== null)) }}>{{ $slot }}@if ($shortcut !== null) <span class="oc-command-shortcut">{{ $shortcut }}</span>@endif</li>
