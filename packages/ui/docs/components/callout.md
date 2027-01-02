# Callout

Source: https://omniaui.eu/ui/components/callout (version 0.19.10)

A small card with a short text on the left and one action on the right, centred vertically: a support request, a tip with a button, an update that is ready. When the card is narrower than about 300px the action moves under the text. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/callout.html`.

### Text and a button

A short message with one or two actions next to it. The second callout is narrower: the buttons drop under the text when there is no room beside it.

#### Callout - text and a button

HTML:

```html
<div class="gap-1 grid inline-size-full">
  <div class="oc-callout max-inline-size-26">
    <div class="oc-callout__text"><strong>Like the app?</strong><span>A small gift keeps it free for everyone.</span></div>
    <div class="oc-callout__action"><button type="button" class="oc-btn oc-btn--sm">Support</button></div>
  </div>
  <div class="oc-callout max-inline-size-17">
    <div class="oc-callout__text"><strong>Update 2.4 is ready</strong><span>Restart to install it.</span></div>
    <div class="oc-callout__action"><button type="button" class="oc-btn oc-btn--sm oc-btn--outline">Later</button><button type="button" class="oc-btn oc-btn--sm">Restart</button></div>
  </div>
</div>
```

React:

```tsx
import { Button, Callout } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-1 grid inline-size-full">
      <Callout className="max-inline-size-26" action={<Button size="sm">Support</Button>}>
        <strong>Like the app?</strong><span>A small gift keeps it free for everyone.</span>
      </Callout>
      <Callout
        className="max-inline-size-17"
        action={<><Button size="sm" variant="outline">Later</Button><Button size="sm">Restart</Button></>}
      >
        <strong>Update 2.4 is ready</strong><span>Restart to install it.</span>
      </Callout>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcCallout } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-1 grid inline-size-full">
    <OcCallout class="max-inline-size-26">
      <strong>Like the app?</strong><span>A small gift keeps it free for everyone.</span>
      <template #action><OcButton size="sm">Support</OcButton></template>
    </OcCallout>
    <OcCallout class="max-inline-size-17">
      <strong>Update 2.4 is ready</strong><span>Restart to install it.</span>
      <template #action>
        <OcButton size="sm" variant="outline">Later</OcButton>
        <OcButton size="sm">Restart</OcButton>
      </template>
    </OcCallout>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid inline-size-full">
    <x-oc::callout class="max-inline-size-26">
        <strong>Like the app?</strong><span>A small gift keeps it free for everyone.</span>
        <x-slot:action>
            <x-oc::button size="sm">Support</x-oc::button>
        </x-slot:action>
    </x-oc::callout>
    <x-oc::callout class="max-inline-size-17">
        <strong>Update 2.4 is ready</strong><span>Restart to install it.</span>
        <x-slot:action>
            <x-oc::button size="sm" variant="outline">Later</x-oc::button>
            <x-oc::button size="sm">Restart</x-oc::button>
        </x-slot:action>
    </x-oc::callout>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CalloutTextAndAButton extends Component
{
    public function render()
    {
        return view('livewire.callout-text-and-a-button');
    }
}

{{-- resources/views/livewire/callout-text-and-a-button.blade.php --}}
<div class="gap-1 grid inline-size-full">
    <x-oc::callout class="max-inline-size-26">
        <strong>Like the app?</strong><span>A small gift keeps it free for everyone.</span>
        <x-slot:action>
            <x-oc::button size="sm">Support</x-oc::button>
        </x-slot:action>
    </x-oc::callout>
    <x-oc::callout class="max-inline-size-17">
        <strong>Update 2.4 is ready</strong><span>Restart to install it.</span>
        <x-slot:action>
            <x-oc::button size="sm" variant="outline">Later</x-oc::button>
            <x-oc::button size="sm">Restart</x-oc::button>
        </x-slot:action>
    </x-oc::callout>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full">
      <div class="oc-callout max-inline-size-26">
        <div class="oc-callout__text"><strong>Like the app?</strong><span>A small gift keeps it free for everyone.</span></div>
        <div class="oc-callout__action"><button type="button" class="oc-btn oc-btn--sm">Support</button></div>
      </div>
      <div class="oc-callout max-inline-size-17">
        <div class="oc-callout__text"><strong>Update 2.4 is ready</strong><span>Restart to install it.</span></div>
        <div class="oc-callout__action"><button type="button" class="oc-btn oc-btn--sm oc-btn--outline">Later</button><button type="button" class="oc-btn oc-btn--sm">Restart</button></div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-callout` | The card: flex row, wraps, card colors and the padding of a small card (11px 13px). |
| `.oc-callout__text` | The text; a `<strong>` is the title on its own line, the rest is muted. |
| `.oc-callout__action` | One or more buttons; never shrinks. Under the text below about 300px. |

React `<Callout action={…}>`, Vue `<OcCallout>` with slot `action`, Blade `<x-oc::callout>` with `<x-slot:action>`. Inside `.oc-glass` it takes the glass card colors.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Callout } from "@birdycom/omniaui-react";
<Callout />
<!-- Vue -->
import { OcCallout } from "@birdycom/omniaui-vue";
<OcCallout />
<!-- Laravel Blade -->
<x-oc::callout />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/callout.json` (also in the npm package).

### React

#### `<Callout>`

Small card with a text (children) on the left and an action on the right (`.oc-callout`).

| Prop | Type | Description |
| --- | --- | --- |
| `action` | `ReactNode` | The button (or buttons) on the right. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcCallout>`

Small card with a text on the left (default slot) and an action on the right (slot `action`).

| Slot |
| --- |
| `default` |
| `action` |

### Blade

#### `<x-oc::callout>`

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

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
| `packages/ui/src/parts/app-callout.css` | Styles |
| `packages/ui/snippets/callout.html` | Copy-paste markup |
| `packages/react/src/components/Callout.tsx` / `packages/vue/src/components/OcCallout.vue` | Wrappers |
| `resources/views/components/callout.blade.php` | Laravel: `<x-oc::callout>` |
