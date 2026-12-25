{{-- File: resources/views/components/combobox.blade.php | Map: props -> .oc-combobox[data-oc-combobox] (icon of the chosen value, field, hidden input) -> listbox (clear row, options, custom row, empty) -> optional footer with a manage link
     OmniaUI combobox: a field with a filtered list. Typing, arrow keys, Enter and Escape need oc-combobox.js
     (`npx omniaui copy-js combobox`). Props: options (value => label, or value => ['label' => 'GitHub', 'icon' => 'mdi:github',
     'disabled' => true]), value (chosen), name (hidden input for the form), label (aria-label), placeholder, icon (field icon
     while nothing is chosen), empty (text when nothing matches), id.
     Catalog mode (0.17.0): options may also have 'description', 'image' and 'emoji'; value-type (string|number, data only:
     the hidden input stays a string); search ("event": event oc-combobox-search { query }, answer with el.ocSetOptions(items))
     or search-url ("/customers/search?q=": fetch, JSON [{ value, label, description, icon, image, emoji }]); search-delay
     (ms, default 250); selected (['value' => 42, 'label' => 'Company 42', ...]: label of a value that is not in options);
     clear-label (first row that clears); manage-href + manage-label (footer link outside the listbox); allow-custom-from-search
     + custom-label ('Use "{query}"'); portal (floating list; 0.18.0: in the top layer as popover="manual" where the browser has popovers, so it works
     inside a modal dialog, sheet or drawer, else in document.body while open); variant ("ledger"); columns (0.19.1: two columns in the list: the label (a code) on a fixed width, the description beside it); module (data-module).
     Header trigger (0.17.2): trigger-variant ("ghost": no border, shadow or margin, muted text that gets fuller on hover with
     a light background), size ("full" default | "header": 36px high, 6.5rem to 14rem wide; portal is on unless
     :portal="false"), icon-only (with size="header": a square 36x36 button that shows trigger-label, else the icon / image
     / emoji of the chosen option, else a dots icon), trigger-label (short code: "NL"), trigger-aria-label (aria-label of the
     field; default: label).
     0.18.1: manage-href goes through Href::safe (no javascript:, vbscript: or data:); without a safe href there is no footer. --}}
@props([
    'options' => [], 'value' => null, 'name' => null, 'label' => 'Choose', 'placeholder' => null, 'icon' => null, 'empty' => 'No results', 'id' => null,
    'valueType' => 'string', 'search' => null, 'searchUrl' => null, 'searchDelay' => null, 'loadingText' => null, 'selected' => null,
    'clearLabel' => null, 'manageHref' => null, 'manageLabel' => 'Manage', 'allowCustomFromSearch' => false, 'customLabel' => 'Use "{query}"',
    'portal' => null, 'variant' => null, 'columns' => false, 'module' => null,
    'triggerVariant' => null, 'size' => 'full', 'iconOnly' => false, 'triggerLabel' => null, 'triggerAriaLabel' => null,
])
@php($id = $id ?: 'oc-combobox-'.substr(md5(uniqid('', true)), 0, 6))
@php($items = collect($options)->map(fn ($o) => is_array($o) ? $o : ['label' => $o]))
@php($selectedItem = is_array($selected) ? $selected : null)
@php($chosen = $value !== null && $value !== '' ? ($items[$value] ?? (($selectedItem && (string) ($selectedItem['value'] ?? '') === (string) $value) ? $selectedItem : null)) : null)
@php($hasVisual = fn ($o) => ! empty($o['icon']) || ! empty($o['image']) || ! empty($o['emoji']))
@php($header = $size === 'header')
@php($iconOnly = $header && $iconOnly)
@php($portal = $portal ?? $header)
@php($withIcons = $iconOnly || $icon || $items->contains($hasVisual) || ($selectedItem && $hasVisual($selectedItem)))
@php($ledger = $variant === 'ledger')
@php($manageHref = \Omniacss\Laravel\Href::safe($manageHref))
@php($footer = $manageHref !== null)
<div {{ $attributes->class(['oc-combobox', 'oc-combobox--ledger' => $ledger, 'oc-combobox--columns' => $columns, 'oc-combobox--ghost' => $triggerVariant === 'ghost', 'oc-combobox--header' => $header, 'oc-combobox--icon-only' => $iconOnly])->merge(array_filter([
    'data-oc-search' => $search ?: null,
    'data-oc-search-url' => $searchUrl ?: null,
    'data-oc-search-delay' => $searchDelay,
    'data-oc-loading-text' => $loadingText,
    'data-oc-value-type' => $valueType !== 'string' ? $valueType : null,
    'data-module' => $module,
], fn ($v) => $v !== null)) }} data-oc-combobox @if ($portal) data-oc-portal @endif>
@if ($withIcons)
    <span class="oc-combobox-icon" aria-hidden="true"{!! $iconOnly && filled($triggerLabel) ? ' data-oc-fixed' : '' !!}>@if ($iconOnly && filled($triggerLabel))<span class="oc-combobox-code">{{ $triggerLabel }}</span>@elseif ($chosen && ! empty($chosen['icon']))<x-oc::webicon :name="$chosen['icon']" bare fallback="iconify" />@elseif ($chosen && ! empty($chosen['image']))<img class="oc-combobox-option-image" src="{{ $chosen['image'] }}" alt="">@elseif ($chosen && ! empty($chosen['emoji']))<span class="oc-combobox-option-emoji" aria-hidden="true">{{ $chosen['emoji'] }}</span>@elseif ($icon)<x-oc::webicon :name="$icon" bare fallback="iconify" />@elseif ($iconOnly)<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-webicon="mdi:dots-horizontal"><path d="M16 12a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2m-6 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2"/></svg>@endif</span>
@endif
    <input @ocClass(['oc-input', 'oc-combobox-input', 'oc-input--ledger' => $ledger]) type="text" role="combobox" autocomplete="off" aria-expanded="false" aria-controls="{{ $id }}" aria-autocomplete="list" aria-label="{{ $triggerAriaLabel ?? $label }}" @if ($placeholder) placeholder="{{ $placeholder }}" @endif value="{{ $chosen['label'] ?? '' }}">
@if ($name)
    <input type="hidden" name="{{ $name }}" value="{{ $value }}">
@endif
@if ($footer)
    <div class="oc-combobox-list oc-combobox-list--panel">
    <ul class="oc-combobox-options" id="{{ $id }}" role="listbox" tabindex="-1" aria-label="{{ $label }}">
@else
    <ul class="oc-combobox-list" id="{{ $id }}" role="listbox" tabindex="-1" aria-label="{{ $label }}">
@endif
@if ($clearLabel)
        <li class="oc-combobox-option oc-combobox-clear" role="option" tabindex="-1" data-value="" aria-selected="false">{{ $clearLabel }}</li>
@endif
@foreach ($items as $optionValue => $option)
        <li class="oc-combobox-option" role="option" tabindex="-1" data-value="{{ $optionValue }}" aria-selected="{{ $value !== null && (string) $optionValue === (string) $value ? 'true' : 'false' }}" @if (! empty($option['disabled'])) aria-disabled="true" @endif>@if (! empty($option['icon']))<span class="oc-combobox-option-icon" aria-hidden="true"><x-oc::webicon :name="$option['icon']" bare fallback="iconify" /></span>@elseif (! empty($option['image']))<img class="oc-combobox-option-image" src="{{ $option['image'] }}" alt="">@elseif (! empty($option['emoji']))<span class="oc-combobox-option-emoji" aria-hidden="true">{{ $option['emoji'] }}</span>@endif @if (! empty($option['description']))<span class="oc-combobox-option-text"><span class="oc-combobox-option-label">{{ $option['label'] }}</span><span class="oc-combobox-option-description">{{ $option['description'] }}</span></span>@else{{ $option['label'] }}@endif</li>
@endforeach
@if ($allowCustomFromSearch)
        <li class="oc-combobox-option oc-combobox-custom" role="option" tabindex="-1" aria-selected="false" data-oc-custom-label="{{ $customLabel }}" hidden></li>
@endif
        <li class="oc-combobox-empty" role="presentation" hidden>{{ $empty }}</li>
    </ul>
@if ($footer)
    <div class="oc-combobox-footer"><a href="{{ $manageHref }}" tabindex="-1">{{ $manageLabel }}</a></div>
    </div>
@endif
</div>
