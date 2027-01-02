# Back link

Source: https://omniaui.eu/ui/components/back-link (version 0.19.10)

A link that says where it goes. The arrow comes from CSS; the label is yours. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/back-link.html`.

A link back to the list a detail page came from. Hover it or Tab to it: the background and the focus ring show it is a link. In this preview it goes nowhere.

#### Back link

HTML:

```html
<a class="oc-back-link" href="/products">Back to Products</a>
```

React:

```tsx
import { BackLink } from "@birdycom/omniaui-react";

export function Example() {
  return <BackLink href="/products">Back to Products</BackLink>;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBackLink } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBackLink href="/products">Back to Products</OcBackLink>
</template>
```

Blade:

```blade
<x-oc::back-link href="/products">Back to Products</x-oc::back-link>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BackLink extends Component
{
    public function render()
    {
        return view('livewire.back-link');
    }
}

{{-- resources/views/livewire/back-link.blade.php --}}
<div>
    <x-oc::back-link href="/products">Back to Products</x-oc::back-link>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-back-link" href="/products">Back to Products</a>
    """
}
```

### Back with a fallback

A detail page is often opened from a filtered list, but also from a bookmark or a mail. With a fallback the link goes back in the history when the visitor came from this site (same-origin referrer, or more than one history entry), so the filters and the scroll position stay. Otherwise it follows the fallback address and can show a fuller label. React and Vue do it themselves; plain HTML and Blade need `oc-back-link.js` (`npx omniaui copy-js`). Left: came from the list. Right: opened directly.

#### Back link - fallback

HTML:

```html
<div class="gap-0.7 flex flex-wrap align-items-center">
  <a class="oc-back-link" tabindex="0">Back</a>
  <a class="oc-back-link" tabindex="0">Back to Products</a>
</div>

<script type="module" src="/js/oc-back-link.js"></script>
```

React:

```tsx
import { BackLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BackLink fallbackHref="/products" fallbackLabel="Back to Products">
      Back
    </BackLink>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBackLink } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBackLink fallback-href="/products" fallback-label="Back to Products">Back</OcBackLink>
</template>
```

Blade:

```blade
<x-oc::back-link fallback-href="/products" fallback-label="Back to Products">Back</x-oc::back-link>

{{-- once in the layout --}}
<script type="module" src="/js/oc-back-link.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProductBack extends Component
{
    public function render()
    {
        return view('livewire.product-back');
    }
}

{{-- resources/views/livewire/product-back.blade.php --}}
<div>
    <x-oc::back-link fallback-href="/products" fallback-label="Back to Products">Back</x-oc::back-link>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 flex flex-wrap align-items-center">
      <a class="oc-back-link" tabindex="0">Back</a>
      <a class="oc-back-link" tabindex="0">Back to Products</a>
    </div>

    <script type="module" src="/js/oc-back-link.js"></script>
    """
}
```

### Your own back action and router link

React `onBack`: a plain click runs your own back action (close a panel, `navigate(-1)`) instead of following the link; Ctrl/Cmd/Shift and middle click still open the `href` in a new tab. `as` renders your router link with the back-link classes (`to` and other props fall through). Vue: `@back` and `as` (`RouterLink`). Plain HTML and Blade: with `oc-back-link.js` a click on a `[data-oc-back]` link first fires a cancelable `oc-back` event; call `preventDefault()` in a listener to run your own action.

**Blade has no callback prop.** A Blade component is rendered on the server and cannot hold a JavaScript function, so `<x-oc::back-link>` has no `onBack`. Listen for the `oc-back` event instead: with Alpine (included in Livewire) `x-on:oc-back.prevent="panelOpen = false"` cancels the navigation and runs your expression (see the Blade tab). The event only fires on a link with `fallback-href` (that adds `data-oc-back`) and with `oc-back-link.js` on the page. In Livewire you can also skip the event and put `wire:click.prevent` on a plain link, as in the Livewire tab.

#### Back link - own back action

HTML:

```html
<div class="grid gap-0.7 w-full">
  <a class="oc-back-link" href="#customers" data-oc-back id="back-to-customers">Back to Customers</a>
  <div class="oc-card" id="customer-panel"><div class="oc-card-content">Customer 1 · info@company1.example</div></div>
</div>
<script type="module" src="/js/oc-back-link.js"></script>
<script>
  document.getElementById("back-to-customers").addEventListener("oc-back", (event) => {
    event.preventDefault(); // no navigation: close the panel instead
    document.getElementById("customer-panel")?.setAttribute("hidden", "");
  });
</script>
```

React:

```tsx
import { BackLink } from "@birdycom/omniaui-react";
import type { AnchorHTMLAttributes } from "react";

// Your router link (React Router, Next.js, TanStack): any component that renders an <a>.
function Link({ to, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  return <a href={to} {...rest} />;
}

export function Example({ onClose }: { onClose: () => void }) {
  return (
    <div className="gap-0.5 flex flex-wrap align-items-center">
      <BackLink href="/customers" onBack={onClose}>Back to Customers</BackLink>
      <BackLink as={Link} to="/customers">Back to Customers</BackLink>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBackLink } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const panelOpen = ref(true);
</script>

<template>
  <!-- With Vue Router: <OcBackLink :as="RouterLink" to="/customers">Back to Customers</OcBackLink> -->
  <OcBackLink href="/customers" @back="panelOpen = false">Back to Customers</OcBackLink>
</template>
```

Blade:

```blade
<div x-data="{ panelOpen: true }">
    <x-oc::back-link fallback-href="/customers" x-on:oc-back.prevent="panelOpen = false">Back to Customers</x-oc::back-link>
</div>
<script type="module" src="/js/oc-back-link.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BackLinkOwnBackAction extends Component
{
    public bool $panelOpen = true;

    public function close(): void
    {
        $this->panelOpen = false;
    }

    public function render()
    {
        return view('livewire.back-link-own-back-action');
    }
}

{{-- resources/views/livewire/back-link-own-back-action.blade.php --}}
<div>
    <x-oc::back-link href="/customers" wire:click.prevent="close">Back to Customers</x-oc::back-link>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-0.7 w-full">
      <a class="oc-back-link" href="#customers" data-oc-back id="back-to-customers">Back to Customers</a>
      <div class="oc-card" id="customer-panel"><div class="oc-card-content">Customer 1 · info@company1.example</div></div>
    </div>
    <script type="module" src="/js/oc-back-link.js"></script>
    <script>
      document.getElementById("back-to-customers").addEventListener("oc-back", (event) => {
        event.preventDefault(); // no navigation: close the panel instead
        document.getElementById("customer-panel")?.setAttribute("hidden", "");
      });
    </script>
    """
}
```

### Event details: reason, source and cancel()

Since v0.19.0 every `oc-*` event of the OmniaUI scripts carries `detail.reason` (why it fired), `detail.source` ("user", "api" or "system") and `detail.cancel()`. On `oc-back`, `event.detail.cancel()` does the same as `preventDefault()`; on events that cannot be cancelled (`oc-tabs-change`, `oc-sidebar-change`, ...) `cancel()` does nothing and logs a console warning. The helper ships as `@birdycom/omniaui/events.js` (`emitOcEvent`, `OC_EVENT_REASONS`, `OC_EVENT_SOURCES`).

#### Back link - event details

HTML:

```html
<div class="grid gap-0.7 w-full">
  <div class="gap-0.5 flex flex-wrap align-items-center">
    <a class="oc-back-link" href="#customers" data-oc-back id="back-to-list">Back to Customers</a>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" id="customer-reopen" hidden>Open Customer 2 again</button>
  </div>
  <div class="oc-card" id="customer-card"><div class="oc-card-content">Customer 2 · info@company2.example</div></div>
  <p class="oc-text-muted m-0" id="back-event-log" role="status">Click the link: the event details show here.</p>
</div>
<script type="module" src="/js/oc-back-link.js"></script>
<script>
  {
    const card = document.getElementById("customer-card");
    const reopen = document.getElementById("customer-reopen");
    const log = document.getElementById("back-event-log");
    document.getElementById("back-to-list").addEventListener("oc-back", (event) => {
      const { reason, source } = event.detail; // "back", "user"
      event.detail.cancel(); // same as preventDefault(): no navigation
      card.hidden = true;
      reopen.hidden = false;
      log.textContent = `oc-back: reason "${reason}", source "${source}", cancelled: ${event.defaultPrevented}`;
    });
    reopen.addEventListener("click", () => {
      card.hidden = false;
      reopen.hidden = true;
      log.textContent = "Click the link: the event details show here.";
      document.getElementById("back-to-list").focus(); // the button hides itself: keep the focus on the page
    });
  }
</script>
```

React:

```tsx
import { BackLink } from "@birdycom/omniaui-react";

export function Example({ onClose }: { onClose: () => void }) {
  return (
    <div className="gap-0.5 flex flex-wrap align-items-center">
      <BackLink href="/customers" onBack={onClose}>Back to Customers</BackLink>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBackLink } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const panelOpen = ref(true);
</script>

<template>
  <OcBackLink href="/customers" @back="panelOpen = false">Back to Customers</OcBackLink>
</template>
```

Blade:

```blade
<div x-data="{ panelOpen: true }">
    <x-oc::back-link fallback-href="/customers" x-on:oc-back="$event.detail.cancel(); panelOpen = false">Back to Customers</x-oc::back-link>
</div>
<script type="module" src="/js/oc-back-link.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BackLinkEventDetails extends Component
{
    public bool $panelOpen = true;

    public function close(): void
    {
        $this->panelOpen = false;
    }

    public function render()
    {
        return view('livewire.back-link-event-details');
    }
}

{{-- resources/views/livewire/back-link-event-details.blade.php --}}
<div>
    <x-oc::back-link href="/customers" wire:click.prevent="close">Back to Customers</x-oc::back-link>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-0.7 w-full">
      <div class="gap-0.5 flex flex-wrap align-items-center">
        <a class="oc-back-link" href="#customers" data-oc-back id="back-to-list">Back to Customers</a>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" id="customer-reopen" hidden>Open Customer 2 again</button>
      </div>
      <div class="oc-card" id="customer-card"><div class="oc-card-content">Customer 2 · info@company2.example</div></div>
      <p class="oc-text-muted m-0" id="back-event-log" role="status">Click the link: the event details show here.</p>
    </div>
    <script type="module" src="/js/oc-back-link.js"></script>
    <script>
      {
        const card = document.getElementById("customer-card");
        const reopen = document.getElementById("customer-reopen");
        const log = document.getElementById("back-event-log");
        document.getElementById("back-to-list").addEventListener("oc-back", (event) => {
          const { reason, source } = event.detail; // "back", "user"
          event.detail.cancel(); // same as preventDefault(): no navigation
          card.hidden = true;
          reopen.hidden = false;
          log.textContent = `oc-back: reason "$${reason}", source "$${source}", cancelled: $${event.defaultPrevented}`;
        });
        reopen.addEventListener("click", () => {
          card.hidden = false;
          reopen.hidden = true;
          log.textContent = "Click the link: the event details show here.";
          document.getElementById("back-to-list").focus(); // the button hides itself: keep the focus on the page
        });
      }
    </script>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-back-link` | Anchor styled as an outline button with a leading arrow |
| `[data-oc-back]` | With `oc-back-link.js`: a click goes back in the history when the visitor came from this site; otherwise the link follows its `href` (the fallback). Ctrl/Cmd-click still opens the href in a new tab. React and Vue: `fallbackHref`; Blade: `fallback-href`. |
| `data-oc-fallback-label` | The label while the link goes to the fallback (e.g. "Back to Products" where the history label is "Back"). React and Vue: `fallbackLabel`; Blade: `fallback-label`. |
| `oc-back` event | With `oc-back-link.js`: fired (bubbling, cancelable) on a plain click of a `[data-oc-back]` link; `preventDefault()` replaces the navigation with your own action. Since v0.19.0 `event.detail` has `reason` ("back"), `source` ("user") and `cancel()` (same as `preventDefault()`). React: `onBack`; Vue: `@back`. |
| `as` | React and Vue: render your router link (`Link`, `RouterLink`) with the back-link classes; `to` and other props fall through. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BackLink } from "@birdycom/omniaui-react";
<BackLink />
<!-- Vue -->
import { OcBackLink } from "@birdycom/omniaui-vue";
<OcBackLink />
<!-- Laravel Blade -->
<x-oc::back-link />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/back-link.json` (also in the npm package).

### React

#### `<BackLink>`

`<a class="oc-back-link">Back to Products</a>`; with `fallbackHref` it goes back in the history when it can, with `onBack` a plain click runs your own back action, with `as` it renders your router link.

| Prop | Type | Description |
| --- | --- | --- |
| `fallbackHref` | `string` | Where the link goes when there is no page of this site to go back to (opened from a bookmark, a mail, a new tab). With it, a click goes back in the history (filters and scroll position stay) when the visitor came from this site. |
| `fallbackLabel` | `ReactNode` | Label shown when the link goes to `fallbackHref` (e.g. "Back to Products" where the history label is "Back"). |
| `onBack` | `() => void` | 0.18.0: your own back action (router navigate, close a panel). A plain click calls it instead of following the link or going back in the history; Ctrl/Cmd/Shift and middle click keep the browser behaviour (open href in a new tab). |
| `as` | `ElementType` | 0.18.0: render this element or component instead of `<a>` (a router `Link`); other props such as `to` fall through. |

Also accepts the attributes of `AnchorHTMLAttributes<HTMLAnchorElement>`.

### Vue

#### `<OcBackLink>`

Outline link that names its destination (Back to Products). fallbackHref: where the link goes when there is no page of this site to go back to; with it, a click goes back in the history (filters and scroll position stay) when the visitor came from this site (same-origin referrer or more than one history entry). fallbackLabel (or slot `fallback`): the label while the link goes to fallbackHref. 0.18.0: @back — with a listener a plain click emits `back` instead of navigating (Ctrl/Cmd/Shift/middle click keep the browser behaviour); `as` renders another tag or component (RouterLink …; `to` and other attributes fall through).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — |  |
| `fallbackHref` | `string` | — |  |
| `fallbackLabel` | `string` | — |  |
| `as` | `string \| Component` | — |  |

| Event | Arguments |
| --- | --- |
| `back` | — |

| Slot |
| --- |
| `fallback` |
| `default` |

### Blade

#### `<x-oc::back-link>`

| Prop | Default |
| --- | --- |
| `href` | `null` |
| `fallbackHref` | `null` |
| `fallbackLabel` | `null` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-back` | back-link |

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/back-link.html` | Copy-paste markup |
| `packages/react/src/components/BackLink.tsx` / `packages/vue/src/components/OcBackLink.vue` | Wrappers |
| `resources/views/components/back-link.blade.php` | Laravel: `<x-oc::back-link>` |
