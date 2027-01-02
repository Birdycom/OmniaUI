# Hover card

Source: https://omniaui.eu/ui/components/hover-card (version 0.19.11)

A rich preview that appears when the pointer rests on a link or the trigger gets keyboard focus. One markup, two engines: browsers with `interestfor` open the content as a real popover; all others show it with CSS `:hover` and `:focus-within`. Anchor positioning keeps it next to the trigger. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/hover-card.html`.

### As a React component

#### Hover card

HTML:

```html
<span class="oc-hover-card">
  <a class="oc-hover-card-trigger" href="#omniacss" interestfor="oc-hc-demo">@omniacss</a>
  <div class="oc-hover-card-content" id="oc-hc-demo" popover="">
    <div class="oc-item oc-item--sm oc-item--flush">
      <div class="oc-item-media oc-item-media--icon"><svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg></div>
      <div class="oc-item-content">
        <p class="oc-item-title">OmniaCSS</p>
        <p class="oc-item-description">CSS-first components and utilities. Light, dark and no build step.</p>
      </div>
    </div>
  </div>
</span>
```

React:

```tsx
import { HoverCard, Item, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <HoverCard label="@omniacss" href="#omniacss">
      <Item size="sm" icon media={<Webicon name="mdi:account-outline" size="sm" />} className="oc-item--flush"
        title="OmniaCSS" description="CSS-first components and utilities. Light, dark and no build step." />
    </HoverCard>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcHoverCard, OcItem, OcWebicon } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcHoverCard label="@omniacss" href="#omniacss">
    <OcItem size="sm" icon title="OmniaCSS" description="CSS-first components and utilities. Light, dark and no build step." class="oc-item--flush">
      <template #media><OcWebicon name="mdi:account-outline" size="sm" /></template>
    </OcItem>
  </OcHoverCard>
</template>
```

Blade:

```blade
<x-oc::hover-card label="@omniacss" href="#omniacss" id="oc-hc-demo">
    <x-oc::item size="sm" title="OmniaCSS" description="CSS-first components and utilities. Light, dark and no build step." class="oc-item--flush">
        <x-slot:media>
            <div class="oc-item-media oc-item-media--icon"><x-oc::webicon name="mdi:account-outline" size="sm" /></div>
        </x-slot:media>
    </x-oc::item>
</x-oc::hover-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class HoverCard extends Component
{
    public function render()
    {
        return view('livewire.hover-card');
    }
}

{{-- resources/views/livewire/hover-card.blade.php --}}
<div>
    <x-oc::hover-card label="@omniacss" href="#omniacss" id="oc-hc-demo">
        <x-oc::item size="sm" title="OmniaCSS" description="CSS-first components and utilities. Light, dark and no build step." class="oc-item--flush">
            <x-slot:media>
                <div class="oc-item-media oc-item-media--icon"><x-oc::webicon name="mdi:account-outline" size="sm" /></div>
            </x-slot:media>
        </x-oc::item>
    </x-oc::hover-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-hover-card">
      <a class="oc-hover-card-trigger" href="#omniacss" interestfor="oc-hc-demo">@omniacss</a>
      <div class="oc-hover-card-content" id="oc-hc-demo" popover="">
        <div class="oc-item oc-item--sm oc-item--flush">
          <div class="oc-item-media oc-item-media--icon"><svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg></div>
          <div class="oc-item-content">
            <p class="oc-item-title">OmniaCSS</p>
            <p class="oc-item-description">CSS-first components and utilities. Light, dark and no build step.</p>
          </div>
        </div>
      </div>
    </span>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-hover-card` | Wrapper, anchor scope |
| `.oc-hover-card-trigger` | Anchor; add interestfor |
| `.oc-hover-card-content` | Card; popover attribute optional |
| `.oc-hover-card--top` | Open above the trigger |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `anchor-name` | Names the trigger as anchor |
| `anchor()` | Insets that pin the card below the trigger |
| `position-try-fallbacks` | Flips near the edge |
| `anchor-scope` | Isolates anchors per card |

### Anatomy

- **Wrapper**`.oc-hover-card`sets`anchor-scope`, so many cards on one page do not fight over the anchor.
- **Trigger**carries`anchor-name`; with`interestfor`the browser handles hover and focus delay and opens the popover.
- **Content**is`position: fixed`with`anchor()`insets; as a popover it also uses`position-try-fallbacks`to flip at screen edges (the hover fallback keeps its side). An invisible bridge keeps it open while the pointer travels to it.

### Accessibility and keyboard

### Accessibility

- Hover cards are supplementary: the information must also be reachable another way (the trigger link target). Never put essential actions only in the card.
- The card opens on keyboard focus as well (`:focus-within`, and the browser's interest handling), but touch devices have no hover: treat it as progressive enhancement.
- With`prefers-reduced-motion`the fade is removed.

### Keyboard

- Tabto the trigger shows the card, moving focus away orEsc(popover engine) hides it.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { HoverCard } from "@birdycom/omniaui-react";
<HoverCard />
<!-- Vue -->
import { OcHoverCard } from "@birdycom/omniaui-vue";
<OcHoverCard />
<!-- Laravel Blade -->
<x-oc::hover-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/hover-card.json` (also in the npm package).

### React

#### `<HoverCard>`

Preview on hover or focus (`interestfor` + `popover`, with a CSS hover fallback). Other props land on the content element (`.oc-hover-card-content`); children are the card content.

| Prop | Type | Description |
| --- | --- | --- |
| `label` | `ReactNode` | Text of the default trigger link. |
| `href` | `string` | Target of the default trigger link (0.19.1: no href="#"; without a safe href the trigger is a button). |
| `trigger` | `(id: string) => ReactNode` | Own trigger instead of the link: give it `interestfor={id}` and class `oc-hover-card-trigger`. |
| `top` | `boolean` | Open above the trigger (`oc-hover-card--top`). |
| `small` | `boolean` | Narrow card (`oc-hover-card-content--sm`). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcHoverCard>`

Preview on hover/focus (interestfor + popover, CSS hover fallback). The trigger is the `trigger` slot (scoped: { id }) or a link with `label` and `href`; default slot = card content. Classes: .oc-hover-card(--top), -trigger, -content(--sm). Attributes land on the content element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |
| `href` | `string` | — |  |
| `top` | `boolean` | — |  |
| `small` | `boolean` | — |  |

| Slot |
| --- |
| `trigger` |
| `default` |

### Blade

#### `<x-oc::hover-card>`

| Prop | Default |
| --- | --- |
| `label` | `null` |
| `href` | `null` |
| `id` | `null` |
| `top` | `false` |
| `sm` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`anchor-name`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-name) | ✓ 125 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 111 | ✓ 125 | ✓ 147 | ✓ 26 | ✓ 27.0 | ✓ 83 |
| [`position-try-fallbacks`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-fallbacks) | ✓ 128 | ✓ 128 | ✓ 147 | ✓ 26 | ✓ 114 | ✓ 128 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 85 |
| [`anchor-scope`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-scope) | ✓ 131 | ✓ 131 | ✓ 147 | ✓ 26 | ✓ 116 | ✓ 131 | ✓ 147 | ✓ 26 | ✓ 29.0 | ✓ 87 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |

Notes:

- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/hover-card.html` | Copy-paste markup |
| `packages/react/src/components/HoverCard.tsx` / `packages/vue/src/components/OcHoverCard.vue` | Wrappers |
| `resources/views/components/hover-card.blade.php` | Laravel: `<x-oc::hover-card>` |
