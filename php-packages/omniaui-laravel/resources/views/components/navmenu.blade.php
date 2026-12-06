{{-- OmniaCSS navmenu. Props: items (list of ['label', 'href', 'current', 'children' => [['label', 'href'] | ['group' => ...]]]), label.
     Items with children render a caret button that opens a dropdown menu (popover). variant: site (outlined pill links,
     .oc-navmenu--site). Slot: extra <li> entries. --}}
@props(['items' => [], 'label' => 'Navigation', 'variant' => null])
<nav {{ $attributes->merge(['aria-label' => $label]) }}>
    <ul @class(['oc-navmenu', 'oc-navmenu--'.$variant => $variant])>
        @foreach ($items as $i => $item)
            <li>
                @if (! empty($item['children']))
                    @php($menuId = 'oc-navmenu-'.substr(md5(uniqid('', true)), 0, 6))
                    <button class="oc-navmenu-link oc-navmenu-link--caret" type="button" popovertarget="{{ $menuId }}">{{ $item['label'] }}</button>
                    <div class="oc-dropdown-menu" id="{{ $menuId }}" popover>
                        @foreach ($item['children'] as $child)
                            @if (! empty($child['group']))
                                <div class="oc-dropdown-label">{{ $child['group'] }}</div>
                            @else
                                <a class="oc-dropdown-item" href="{{ \Omniacss\Laravel\Href::safe($child['href'] ?? null) ?? '#' }}">{{ $child['label'] ?? '' }}</a>
                            @endif
                        @endforeach
                    </div>
                @else
                    <a class="oc-navmenu-link" href="{{ \Omniacss\Laravel\Href::safe($item['href'] ?? null) ?? '#' }}" @if (! empty($item['current'])) aria-current="page" @endif>{{ $item['label'] }}</a>
                @endif
            </li>
        @endforeach
        {{ $slot }}
    </ul>
</nav>
