{{-- OmniaCSS navmenu. Props: items (list of ['label', 'href', 'current', 'children' => [['label', 'href'] | ['group' => ...]]]), label.
     Items with children render a caret button that opens a dropdown menu (popover). variant: site (outlined pill links,
     .oc-navmenu--site). Slot: extra <li> entries.
     0.18.1: without a safe href (none, or javascript:, vbscript:, data:) a link is a <span> and a menu item a
     <button type="button">, with the same class (no href="#"). --}}
@props(['items' => [], 'label' => 'Navigation', 'variant' => null])
<nav {{ $attributes->merge(['aria-label' => $label]) }}>
    <ul @ocClass(['oc-navmenu', 'oc-navmenu--'.$variant => $variant])>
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
                                @php($ocHref = \Omniacss\Laravel\Href::safe($child['href'] ?? null))
                                @if ($ocHref !== null)
                                    <a class="oc-dropdown-item" href="{{ $ocHref }}">{{ $child['label'] ?? '' }}</a>
                                @else
                                    <button class="oc-dropdown-item" type="button">{{ $child['label'] ?? '' }}</button>
                                @endif
                            @endif
                        @endforeach
                    </div>
                @else
                    @php($ocHref = \Omniacss\Laravel\Href::safe($item['href'] ?? null))
                    @if ($ocHref !== null)
                        <a class="oc-navmenu-link" href="{{ $ocHref }}" @if (! empty($item['current'])) aria-current="page" @endif>{{ $item['label'] }}</a>
                    @else
                        <span class="oc-navmenu-link" @if (! empty($item['current'])) aria-current="page" @endif>{{ $item['label'] }}</span>
                    @endif
                @endif
            </li>
        @endforeach
        {{ $slot }}
    </ul>
</nav>
