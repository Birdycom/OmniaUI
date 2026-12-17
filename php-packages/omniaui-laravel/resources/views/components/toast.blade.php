{{-- OmniaCSS toast. Props: variant (success|error|warning|info), title, icon (glyph, default per variant), dismissible, auto (CSS auto-dismiss),
     action (0.18.0: the label of a button in the toast, e.g. "Undo"). Slots: description (default), action (your own button markup;
     give it class="oc-toast-action", e.g. wire:click="undo").
     0.18.0: what the action button does: action-click (Livewire method: wire:click), action-href (a link instead of a button)
     or action-attributes (any attributes, e.g. ['x-on:click' => 'undo()'] or ['form' => 'undo-form', 'type' => 'submit']).
     0.18.1: attribute arrays (form, …Attributes, item attributes) go through Attrs::bag: values escaped (no
       attribute break-out with '"><script>'), names checked, href / src / action via Href::safe (no javascript:).
      0.19.1: action-href via Href::safe (empty or unsafe = no href, the action stays a button).
--}}
@props(['variant' => 'info', 'title' => null, 'icon' => null, 'dismissible' => true, 'auto' => false, 'action' => null, 'actionClick' => null, 'actionHref' => null, 'actionAttributes' => []])
@php $actionHref = \Omniacss\Laravel\Href::safe($actionHref); @endphp
@php
    $glyph = $icon ?? match ($variant) {
        'success' => '✓',
        'info' => 'i',
        default => '!',
    };
@endphp
<div {{ $attributes->class(['oc-toast', 'oc-toast--'.$variant => $variant, 'oc-toast--auto' => $auto])->merge(['role' => $variant === 'error' ? 'alert' : 'status']) }}>
    <span class="oc-toast-icon" aria-hidden="true">{{ $glyph }}</span>
    <div class="oc-toast-body">
        @if ($title)
            <p class="oc-toast-title">{{ $title }}</p>
        @endif
        @if (! $slot->isEmpty())
            <p class="oc-toast-description">{{ $slot }}</p>
        @endif
    </div>
    @if ($action instanceof \Illuminate\View\ComponentSlot)
        {{ $action }}
    @elseif ($action)
        @if ($actionHref)
            <a {{ (\Omniacss\Laravel\Attrs::bag($actionAttributes))->merge(['class' => 'oc-toast-action', 'href' => $actionHref]) }}>{{ $action }}</a>
        @else
            <button {{ (\Omniacss\Laravel\Attrs::bag($actionAttributes))->merge(array_filter(['class' => 'oc-toast-action', 'type' => 'button', 'wire:click' => $actionClick])) }}>{{ $action }}</button>
        @endif
    @endif
    @if ($dismissible)
        <button class="oc-toast-close" type="button" aria-label="Dismiss">&times;</button>
    @endif
</div>
