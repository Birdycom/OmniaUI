# Result

Source: https://omniaui.eu/ui/components/result (version 0.19.11)

After a form is sent, the result takes its place: an icon tile, a title, a short text and one or two buttons (_Send another message_). Give it `role="status"` and `tabindex="-1"` and move the focus to it, so a screen reader reads it. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/result.html`.

### Message sent

The page after a form was sent: an icon, a title, what happens next and a way back.

#### Result - message sent

HTML:

```html
<div class="oc-panel inline-size-cap-34">
  <div class="oc-result" role="status" tabindex="-1">
    <span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true"><iconify-icon icon="mdi:check"></iconify-icon></span>
    <h2 class="oc-result__title">Thank you, your message was sent</h2>
    <p class="oc-result__text">You will get a confirmation by e-mail.<br>Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.</p>
    <div class="oc-result__actions">
      <a class="oc-btn oc-btn--outline" href="#contact-form">Send another message</a>
    </div>
  </div>
</div>
```

React:

```tsx
<Panel className="inline-size-cap-34">
  <Result
    icon="mdi:check"
    accent="green"
    title="Thank you, your message was sent"
    actions={<ButtonLink variant="outline" href="#contact-form">Send another message</ButtonLink>}
  >
    You will get a confirmation by e-mail.<br />Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.
  </Result>
</Panel>
```

Vue:

```vue
<OcPanel class="inline-size-cap-34">
  <OcResult icon="mdi:check" accent="green" title="Thank you, your message was sent">
    You will get a confirmation by e-mail.<br>Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.
    <template #actions>
      <OcButton variant="outline" href="#contact-form">Send another message</OcButton>
    </template>
  </OcResult>
</OcPanel>
```

Blade:

```blade
<x-oc::panel class="inline-size-cap-34">
    <x-oc::result icon="mdi:check" accent="green" title="Thank you, your message was sent">
        You will get a confirmation by e-mail.<br>Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.
        <x-slot:actions>
            <x-oc::button variant="outline" href="#contact-form">Send another message</x-oc::button>
        </x-slot:actions>
    </x-oc::result>
</x-oc::panel>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactSent extends Component
{
    public bool $sent = true;

    public function again(): void
    {
        $this->sent = false;
    }

    public function render()
    {
        return view('livewire.contact-sent');
    }
}

{{-- resources/views/livewire/contact-sent.blade.php --}}
<div>
    <x-oc::panel class="inline-size-cap-34">
        @if ($sent)
            <x-oc::result icon="mdi:check" accent="green" title="Thank you, your message was sent">
                You will get a confirmation by e-mail.<br>Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.
                <x-slot:actions>
                    <x-oc::button variant="outline" wire:click="again">Send another message</x-oc::button>
                </x-slot:actions>
            </x-oc::result>
        @else
            {{-- the contact form --}}
        @endif
    </x-oc::panel>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:check --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-panel inline-size-cap-34">
      <div class="oc-result" role="status" tabindex="-1">
        <span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true">${my_app.icons.webicon("mdi:check")}</span>
        <h2 class="oc-result__title">Thank you, your message was sent</h2>
        <p class="oc-result__text">You will get a confirmation by e-mail.<br>Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.</p>
        <div class="oc-result__actions">
          <a class="oc-btn oc-btn--outline" href="#contact-form">Send another message</a>
        </div>
      </div>
    </div>
    """
}
```

### Centered

The same in the middle, for a page on its own.

#### Result - centered

HTML:

```html
<div class="oc-panel inline-size-cap-34">
  <div class="oc-result oc-result--center" role="status" tabindex="-1">
    <span class="oc-icon-tile oc-icon-tile--sm oc-accent--orange" aria-hidden="true"><iconify-icon icon="mdi:clock-outline"></iconify-icon></span>
    <h2 class="oc-result__title">Your request is waiting for approval</h2>
    <p class="oc-result__text">Customer 1 gets an e-mail as soon as it is approved.</p>
    <div class="oc-result__actions">
      <a class="oc-btn" href="#orders">Back to the orders</a>
      <a class="oc-btn oc-btn--ghost" href="#request">View the request</a>
    </div>
  </div>
</div>
```

React:

```tsx
<Panel className="inline-size-cap-34">
  <Result
    center
    icon="mdi:clock-outline"
    accent="orange"
    title="Your request is waiting for approval"
    actions={<>
      <ButtonLink href="#orders">Back to the orders</ButtonLink>
      <ButtonLink variant="ghost" href="#request">View the request</ButtonLink>
    </>}
  >
    Customer 1 gets an e-mail as soon as it is approved.
  </Result>
</Panel>
```

Vue:

```vue
<OcPanel class="inline-size-cap-34">
  <OcResult center icon="mdi:clock-outline" accent="orange" title="Your request is waiting for approval">
    Customer 1 gets an e-mail as soon as it is approved.
    <template #actions>
      <OcButton href="#orders">Back to the orders</OcButton>
      <OcButton variant="ghost" href="#request">View the request</OcButton>
    </template>
  </OcResult>
</OcPanel>
```

Blade:

```blade
<x-oc::panel class="inline-size-cap-34">
    <x-oc::result center icon="mdi:clock-outline" accent="orange" title="Your request is waiting for approval">
        Customer 1 gets an e-mail as soon as it is approved.
        <x-slot:actions>
            <x-oc::button href="#orders">Back to the orders</x-oc::button>
            <x-oc::button variant="ghost" href="#request">View the request</x-oc::button>
        </x-slot:actions>
    </x-oc::result>
</x-oc::panel>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RequestPending extends Component
{
    public string $customer = 'Customer 1';

    public int $request = 1;

    public function render()
    {
        return view('livewire.request-pending');
    }
}

{{-- resources/views/livewire/request-pending.blade.php --}}
<div>
    <x-oc::panel class="inline-size-cap-34">
        <x-oc::result center icon="mdi:clock-outline" accent="orange" title="Your request is waiting for approval">
            {{ $customer }} gets an e-mail as soon as it is approved.
            <x-slot:actions>
                <x-oc::button href="/orders" wire:navigate>Back to the orders</x-oc::button>
                <x-oc::button variant="ghost" href="/requests/{{ $request }}" wire:navigate>View the request</x-oc::button>
            </x-slot:actions>
        </x-oc::result>
    </x-oc::panel>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:clock-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-panel inline-size-cap-34">
      <div class="oc-result oc-result--center" role="status" tabindex="-1">
        <span class="oc-icon-tile oc-icon-tile--sm oc-accent--orange" aria-hidden="true">${my_app.icons.webicon("mdi:clock-outline")}</span>
        <h2 class="oc-result__title">Your request is waiting for approval</h2>
        <p class="oc-result__text">Customer 1 gets an e-mail as soon as it is approved.</p>
        <div class="oc-result__actions">
          <a class="oc-btn" href="#orders">Back to the orders</a>
          <a class="oc-btn oc-btn--ghost" href="#request">View the request</a>
        </div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-result` | The result: tile, title, text and actions stacked, aligned at the start. |
| `.oc-result__title` | The title (1.2rem). |
| `.oc-result__text` | Muted text; links in the primary color, underlined. |
| `.oc-result__actions` | Row of buttons under the text. |
| `.oc-result--center` | Centers everything (an empty state or a full page). |
| `role="status" tabindex="-1"` | Announces the result and lets the script move the focus to it. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Result } from "@birdycom/omniaui-react";
<Result />
<!-- Vue -->
import { OcResult } from "@birdycom/omniaui-vue";
<OcResult />
<!-- Laravel Blade -->
<x-oc::result />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/result.json` (also in the npm package).

### React

#### `<Result>`

Outcome of an action in place of the form (`.oc-result`, role="status"); children = the text.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `icon` | `ReactNode` | Icon in the tile: a webicon name ("mdi:check", drawn as inline SVG), an <Icon> or any node. |
| `accent` | `string` | Accent preset of the tile (green, orange, red …). |
| `actions` | `ReactNode` | Buttons under the text. |
| `center` | `boolean` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcResult>`

Outcome of an action in place of the form (snippets/result.html). icon = webicon name; slots: default (text), icon, actions.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `icon` | `string` | — |  |
| `accent` | `string` | — |  |
| `center` | `boolean` | — |  |

| Slot |
| --- |
| `icon` |
| `default` |
| `actions` |

### Blade

#### `<x-oc::result>`

| Prop | Default |
| --- | --- |
| `title` | `''` |
| `icon` | `null` |
| `accent` | `null` |
| `center` | `false` |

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
| `packages/ui/src/parts/app-result.css` | Styles |
| `packages/ui/snippets/result.html` | Copy-paste markup |
| `packages/react/src/components/Result.tsx` / `packages/vue/src/components/OcResult.vue` | Wrappers |
| `resources/views/components/result.blade.php` | Laravel: `<x-oc::result>` |
