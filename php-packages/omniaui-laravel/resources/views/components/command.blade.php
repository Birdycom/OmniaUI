{{-- OmniaCSS command palette markup. Props: items (list of ['group' => ...] | ['separator' => true] | ['label', 'value', 'id', 'shortcut', 'selected',
     'disabled']), placeholder, empty (text for the empty state), id (on the root; 0.18.1: also the base of the list and row ids),
     label (aria-label of the input; an aria-label or aria-labelledby on the component goes to the input too; default
     "Search commands", as in React and Vue). Slot: extra list items (0.18.0: <x-oc::command.group label="..."> with
     <x-oc::command.item shortcut="...">). Filter logic belongs to your own wrapper. --}}
@props(['items' => [], 'placeholder' => 'Type a command or search...', 'empty' => 'No results found.', 'label' => null])
@php
    // 0.18.1: the input is the combobox (ARIA 1.2): aria-controls the list, aria-activedescendant = the id of the selected row
    // (an item with 'selected', or an <x-oc::command.item selected> in the slot). Every row has an id: the base is the id
    // attribute, else a page-unique "oc-command-N" (in Livewire "oc-command-<wire id>-N"; give the palette an id there when
    // it renders outside a Livewire component); a row id is <base>-option-<value or label>, a repeat gets "--2".
    // Slot items without their own id carry data-oc-command-key; this palette turns that into its row id.
    // every character other than A-Z, a-z and 0-9 is written as "_<hex>_", so the repeat number after "--" ("x--2") never
    // comes from a value ("x~2" is "x_7e_2"); the same ids as React and Vue
    $ocPart = fn ($v) => preg_replace_callback('/[^A-Za-z0-9]/u', fn ($m) => '_'.dechex(mb_ord($m[0])).'_', (string) $v) ?? md5((string) $v);
    $ocOwnId = $attributes->get('id');
    $ocBase = is_scalar($ocOwnId) && trim((string) $ocOwnId) !== '' ? (string) $ocOwnId : \Omniacss\Laravel\Ids::next('oc-command');
    $ocSeen = [];
    $ocRowId = function (string $key) use (&$ocSeen, $ocBase, $ocPart): string {
        $ocSeen[$key] = ($ocSeen[$key] ?? 0) + 1;

        return $ocBase.'-option-'.$ocPart($key).($ocSeen[$key] === 1 ? '' : '--'.$ocSeen[$key]);
    };
    $ocRows = [];
    $ocActive = null;
    foreach (is_array($items) ? $items : [] as $ocItem) {
        if (! is_array($ocItem)) {
            continue;
        }
        if (empty($ocItem['group']) && empty($ocItem['separator'])) {
            $ocKey = $ocItem['value'] ?? $ocItem['label'] ?? '';
            $ocItem['_id'] = isset($ocItem['id']) && is_scalar($ocItem['id']) && (string) $ocItem['id'] !== '' ? (string) $ocItem['id'] : $ocRowId(is_scalar($ocKey) ? (string) $ocKey : '');
            if (! empty($ocItem['selected']) && $ocActive === null) {
                $ocActive = $ocItem['_id'];
            }
        }
        $ocRows[] = $ocItem;
    }
    $ocSlot = preg_replace_callback('/\bdata-oc-command-key="([^"]*)"/', fn ($m) => 'id="'.e($ocRowId(html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5))).'"', (string) $slot);
    if ($ocActive === null && preg_match('/<li\b(?=[^>]*\baria-selected="true")[^>]*\bid="([^"]+)"/', $ocSlot, $ocM)) {
        $ocActive = html_entity_decode($ocM[1], ENT_QUOTES);
    }
    $ocLabelledBy = $attributes->get('aria-labelledby');
    $ocLabel = is_scalar($label) && trim((string) $label) !== '' ? (string) $label : null;
    $ocAriaLabel = $attributes->get('aria-label');
    $ocName = $ocLabel ?? (is_scalar($ocAriaLabel) && trim((string) $ocAriaLabel) !== '' ? (string) $ocAriaLabel : 'Search commands');
@endphp
<div {{ $attributes->except(['aria-label', 'aria-labelledby'])->class(['oc-command'])->merge($ocBase === $ocOwnId ? [] : ['id' => $ocBase]) }}>
    <input class="oc-command-input" type="search" role="combobox" aria-expanded="true" aria-controls="{{ $ocBase }}-list" aria-autocomplete="list" @if ($ocActive !== null) aria-activedescendant="{{ $ocActive }}" @endif placeholder="{{ $placeholder }}" {!! $ocLabelledBy ? 'aria-labelledby="'.e($ocLabelledBy).'"' : 'aria-label="'.e($ocName).'"' !!}>
    <ul class="oc-command-list" role="listbox" tabindex="-1" id="{{ $ocBase }}-list">
        @foreach ($ocRows as $item)
            @if (! empty($item['group']))
                <li class="oc-command-group-label" role="presentation">{{ $item['group'] }}</li>
            @elseif (! empty($item['separator']))
                <li class="oc-command-separator" role="presentation" aria-hidden="true"></li>
            @else
                <li class="oc-command-item" id="{{ $item['_id'] }}" role="option" @if (! empty($item['selected'])) aria-selected="true" @endif @if (! empty($item['disabled'])) aria-disabled="true" @endif>{{ $item['label'] ?? '' }}@if (! empty($item['shortcut'])) <span class="oc-command-shortcut">{{ $item['shortcut'] }}</span>@endif</li>
            @endif
        @endforeach
        {!! $ocSlot !!}
    </ul>
    <div class="oc-command-empty" hidden>{{ $empty }}</div>
</div>
