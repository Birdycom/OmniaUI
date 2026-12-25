{{-- File: resources/views/components/tree.blade.php | Map: box (+ head row) -> list -> item: folder (details/summary + nested list) or leaf (div row) -> row: icon, label, count, actions
     OmniaUI tree: nested list on details / summary, no JavaScript. Needs @birdycom/omniaui CSS.
     Props: items (nested list of ['label', 'href', 'icon' (webicon name), 'count', 'actions' (see <x-oc::tree.actions>), 'children', 'open',
            'current', 'muted']), head (sticky root row label), quiet, flush, ellipsis (long names end in an ellipsis with the full name as title), nested (internal: render only the list).
     Slot: head actions (shown in the head row). --}}
@props(['items' => [], 'head' => null, 'quiet' => false, 'flush' => false, 'ellipsis' => false, 'nested' => false])
@if ($nested)
    <ul class="oc-tree-list">
        @foreach ($items as $item)
            @php($current = ! empty($item['current']))
            @php($href = \Omniacss\Laravel\Href::safe($item['href'] ?? null))
            <li>
                @if (! empty($item['children']))
                    <details class="oc-tree-node" @if (! empty($item['open'])) open @endif>
                        <summary @ocClass(['oc-tree-row', 'is-muted' => ! empty($item['muted'])]) @if ($current) aria-current="true" @endif>@if (! empty($item['icon']))<span class="oc-tree-icon" aria-hidden="true"><x-oc::webicon :name="$item['icon']" bare fallback="iconify" /></span>@endif<span class="oc-tree-label oc-tooltip" data-tooltip="{{ $item['label'] }}">{{ $item['label'] }}</span>@isset($item['count'])<span class="oc-tree-count">{{ $item['count'] }}</span>@endisset @if (! empty($item['actions']))<x-oc::tree.actions :actions="$item['actions']" />@endif</summary>
                        <x-oc::tree :items="$item['children']" nested />
                    </details>
                @else
                    <div @ocClass(['oc-tree-row', 'is-muted' => ! empty($item['muted'])]) @if ($current && ! $href) aria-current="true" @endif>
                        @if (! empty($item['icon']))
                            <span class="oc-tree-icon" aria-hidden="true"><x-oc::webicon :name="$item['icon']" bare fallback="iconify" /></span>
                        @endif
                        @if ($href)
                            <a class="oc-tree-label oc-tooltip" href="{{ $href }}" data-tooltip="{{ $item['label'] }}" @if ($current) aria-current="true" @endif>{{ $item['label'] }}</a>
                        @else
                            <span class="oc-tree-label oc-tooltip" data-tooltip="{{ $item['label'] }}">{{ $item['label'] }}</span>
                        @endif
                        @isset($item['count'])<span class="oc-tree-count">{{ $item['count'] }}</span>@endisset
                        @if (! empty($item['actions']))
                            <x-oc::tree.actions :actions="$item['actions']" />
                        @endif
                    </div>
                @endif
            </li>
        @endforeach
    </ul>
@else
    <div {{ $attributes->class(['oc-tree', 'oc-tree--quiet' => $quiet, 'oc-tree--flush' => $flush, 'oc-tree--ellipsis' => $ellipsis]) }}>
        @if ($head)
            <div class="oc-tree-row oc-tree-head"><span class="oc-tree-label">{{ $head }}</span>@if (! $slot->isEmpty())<span class="oc-tree-actions">{{ $slot }}</span>@endif</div>
        @endif
        <x-oc::tree :items="$items" nested />
    </div>
@endif
