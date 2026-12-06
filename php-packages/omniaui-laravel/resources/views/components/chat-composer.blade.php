{{-- File: resources/views/components/chat-composer.blade.php | Map: props -> form -> label + textarea -> bar (tools slot, hint, send)
     OmniaUI chat composer. Props: action, method (default post), name (field name, default message), id, placeholder, label,
     hint, inline, disabled. Slot: tools (.oc-chat-composer__tool buttons). 0.18.0: a non-GET form gets @csrf itself.
     0.18.1: action goes through Href::safe (no javascript:, vbscript: or data:); an unsafe action leaves the attribute out. --}}
@props(['action' => '#', 'method' => 'post', 'name' => 'message', 'id' => null, 'placeholder' => 'Write a message…', 'label' => 'Message', 'hint' => null, 'inline' => false, 'disabled' => false])
@php($id = $id ?: 'oc-chat-'.substr(md5(uniqid('', true)), 0, 6))
<form {{ $attributes->class(['oc-chat-composer', 'oc-chat-composer--inline' => $inline])->merge(array_filter(['action' => \Omniacss\Laravel\Href::safe($action), 'method' => $method], fn ($v) => $v !== null)) }}>
    @if (strtolower((string) $method) !== 'get')
    @csrf
    @endif
    {{ $slot }}
    <label class="oc-visually-hidden" for="{{ $id }}">{{ $label }}</label>
    <textarea class="oc-chat-composer__input" id="{{ $id }}" name="{{ $name }}" rows="1" placeholder="{{ $placeholder }}" required @disabled($disabled)></textarea>
    <div class="oc-chat-composer__bar">
        @if (isset($tools) && trim((string) $tools) !== '')
            <div class="oc-chat-composer__tools">{{ $tools }}</div>
        @endif
        @if ($hint)
            <span class="oc-chat-composer__hint">{{ $hint }}</span>
        @endif
        <button type="submit" class="oc-chat-composer__send" aria-label="Send" @disabled($disabled)><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z"/></svg></button>
    </div>
</form>
