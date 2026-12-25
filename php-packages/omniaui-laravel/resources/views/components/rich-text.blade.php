{{-- File: resources/views/components/rich-text.blade.php | Map: props -> div.oc-rich-text[data-oc-rich-text] -> toolbar (toggle groups, webicons, tooltips) -> content -> link popover -> file input -> hidden value -> notice
     OmniaUI rich text (0.18.0): a small editor for mail texts and signatures, by rich-text.js with the engine squire-rte and the
     sanitizer DOMPurify (npm install squire-rte dompurify, then npx omniaui copy-js squire purify rich-text; load the three script
     tags in that order). No Alpine needed. The HTML goes to the form in a hidden input (name); the value is only read from that
     input by the script and sanitized there, never printed as HTML. Sanitize it on the server too before you store or send it.
     Props: name, value, placeholder, label (accessible name, default "Message"), paper (light canvas in both themes), invalid,
     disabled, readonly, upload-url (POST an image as "file" with the CSRF token, JSON { url } back; else data: images up to
     max-image-size bytes, default 256 KB), min-height (CSS length), labels (array: bold, italic, underline, bulletList, numberedList,
     link, image, clear, undo, redo, toolbar, linkUrl, linkApply, linkRemove), toolbar (array of commands, "|" starts a group), id. --}}
@props([
    'name' => null, 'value' => '', 'placeholder' => null, 'label' => null, 'paper' => false, 'invalid' => false, 'disabled' => false,
    'readonly' => false, 'uploadUrl' => null, 'maxImageSize' => null, 'minHeight' => null, 'labels' => [], 'toolbar' => null, 'id' => null,
])
@php
    $id = $id ?: 'oc-rich-text-'.substr(md5(uniqid('', true)), 0, 6);
    $text = array_merge([
        'toolbar' => 'Formatting', 'content' => 'Message', 'bold' => 'Bold', 'italic' => 'Italic', 'underline' => 'Underline',
        'bulletList' => 'Bulleted list', 'numberedList' => 'Numbered list', 'link' => 'Link', 'image' => 'Image',
        'clear' => 'Clear formatting', 'undo' => 'Undo', 'redo' => 'Redo', 'linkUrl' => 'Link address', 'linkApply' => 'Apply',
        'linkRemove' => 'Remove link',
    ], (array) $labels);
    $icons = [
        'bold' => 'mdi:format-bold', 'italic' => 'mdi:format-italic', 'underline' => 'mdi:format-underline',
        'bulletList' => 'mdi:format-list-bulleted', 'numberedList' => 'mdi:format-list-numbered', 'link' => 'mdi:link-variant',
        'image' => 'mdi:image-outline', 'clear' => 'mdi:format-clear', 'undo' => 'mdi:undo', 'redo' => 'mdi:redo',
    ];
    $keys = ['bold' => 'B', 'italic' => 'I', 'underline' => 'U', 'link' => 'K', 'undo' => 'Z', 'redo' => 'Y'];
    $pressable = ['bold', 'italic', 'underline', 'bulletList', 'numberedList', 'link'];
    $commands = $toolbar ?? ['bold', 'italic', 'underline', '|', 'bulletList', 'numberedList', '|', 'link', 'image', '|', 'clear', '|', 'undo', 'redo'];
    $groups = [[]];
    foreach ($commands as $cmd) {
        if ($cmd === '|') { $groups[] = []; } elseif (isset($icons[$cmd])) { $groups[count($groups) - 1][] = $cmd; }
    }
    $groups = array_values(array_filter($groups));
    // the core script reads the texts it shows itself (link errors, notices) from data-oc-labels
    $root = array_filter([
        'id' => $id,
        'data-oc-rich-text' => '',
        'data-name' => $name,
        'data-placeholder' => $placeholder,
        'data-oc-upload-url' => $uploadUrl,
        'data-oc-max-image-size' => $maxImageSize,
        'data-oc-disabled' => $disabled ? '' : null,
        'data-oc-readonly' => $readonly ? '' : null,
        'data-oc-labels' => count((array) $labels) ? json_encode((array) $labels) : null,
        'aria-invalid' => $invalid ? 'true' : null,
        'style' => $minHeight ? '--oc-rich-text-min-height: '.\Omniacss\Laravel\Attrs::css($minHeight) : null,
    ], fn ($v) => $v !== null && $v !== false);
@endphp
<div {{ $attributes->class(['oc-rich-text', 'oc-rich-text--paper' => $paper, 'oc-rich-text--error' => $invalid])->merge($root) }}>
    <div class="oc-rich-text__toolbar" role="toolbar" aria-label="{{ $text['toolbar'] }}" aria-controls="{{ $id }}-content">
        @foreach ($groups as $group)
            <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
                @foreach ($group as $cmd)
                    <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="{{ $cmd }}" aria-label="{{ $text[$cmd] }}" data-tooltip="{{ $text[$cmd] }}{{ isset($keys[$cmd]) ? ' (Ctrl+'.$keys[$cmd].')' : '' }}"@if (in_array($cmd, $pressable, true)) aria-pressed="false"@endif @if ($cmd === 'link') popovertarget="{{ $id }}-link"@endif @disabled($disabled || $readonly)><x-oc::webicon :name="$icons[$cmd]" /></button>
                @endforeach
            </div>
        @endforeach
    </div>
    <div class="oc-rich-text__content" id="{{ $id }}-content" aria-label="{{ $label ?? $text['content'] }}"@if ($placeholder) data-placeholder="{{ $placeholder }}"@endif></div>
    @if (in_array('link', $commands, true))
        <div class="oc-popover oc-rich-text__link" id="{{ $id }}-link" popover>
            <label class="oc-field-label" for="{{ $id }}-link-url">{{ $text['linkUrl'] }}</label>
            <input class="oc-input" id="{{ $id }}-link-url" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://" aria-describedby="{{ $id }}-link-error">
            <p class="oc-field-error oc-rich-text__link-error" id="{{ $id }}-link-error"></p>
            <div class="oc-rich-text__link-actions">
                <button type="button" class="oc-btn oc-btn--sm" data-oc-rt-link="apply">{{ $text['linkApply'] }}</button>
                <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">{{ $text['linkRemove'] }}</button>
            </div>
        </div>
    @endif
    @if (in_array('image', $commands, true))
        <input type="file" class="oc-rich-text__file" accept="image/png,image/jpeg,image/gif,image/webp" hidden tabindex="-1" aria-hidden="true">
    @endif
    <input type="hidden" class="oc-rich-text__value"@if ($name) name="{{ $name }}"@endif value="{{ $value }}" @disabled($disabled)>
    <p class="oc-rich-text__notice" id="{{ $id }}-notice" role="status" aria-live="polite"></p>
</div>
