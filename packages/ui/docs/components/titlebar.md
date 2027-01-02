# Title bar

Source: https://omniaui.eu/ui/components/titlebar (version 0.19.10)

The top bar of a frameless desktop window (Electron, Tauri) or a widget: a title, an optional subtitle and compact icon buttons. You move the window by dragging the bar; buttons, links and fields in it stay clickable. Once the body scrolls, the bar gets a hairline and a light surface, with a scroll-driven animation and no JavaScript. Pairs with [glass](./glass.md). [All components](../components.md).

## Examples

Scroll the body: the bar gets its hairline. The close button turns red on hover.

#### Title bar - window

HTML:

```html
<div class="oc-card oc-titlebar-window w-full p-0 overflow-hidden max-inline-size-sm block-size-16">
  <header class="oc-titlebar">
    <div class="oc-titlebar__main"><span class="oc-titlebar__title">App 1</span><span class="oc-titlebar__subtitle">Usage</span></div>
    <div class="oc-titlebar__actions">
      <button type="button" class="oc-titlebar__btn" aria-label="Refresh"><svg data-icon="mdi:refresh" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 0 0-8 8a8 8 0 0 0 8 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18a6 6 0 0 1-6-6a6 6 0 0 1 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z" /></svg></button>
      <button type="button" class="oc-titlebar__btn" aria-label="Minimize"><svg data-icon="mdi:window-minimize" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14H4v-4h16" /></svg></button>
      <button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg data-icon="mdi:close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z" /></svg></button>
    </div>
  </header>
  <div class="oc-titlebar-body p-1">
    <p class="m-0">Scroll this area: the bar gets a hairline.</p>
    <p>Drag the bar to move a frameless window; the buttons stay clickable.</p>
    <p>Line 3</p><p>Line 4</p><p>Line 5</p><p>Line 6</p><p>Line 7</p><p>Line 8</p>
  </div>
</div>
```

React:

```tsx
import { Titlebar, TitlebarBody, TitlebarButton, TitlebarWindow, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  // TitlebarWindow + TitlebarBody: the bar gets a hairline as soon as the body scrolls
  return (
    <TitlebarWindow className="oc-card w-full p-0 overflow-hidden max-inline-size-sm block-size-16">
      <Titlebar title="App 1" subtitle="Usage">
        <TitlebarButton label="Refresh"><Webicon name="mdi:refresh" /></TitlebarButton>
        <TitlebarButton label="Minimize"><Webicon name="mdi:window-minimize" /></TitlebarButton>
        <TitlebarButton label="Close" close><Webicon name="mdi:close" /></TitlebarButton>
      </Titlebar>
      <TitlebarBody className="p-1">
        <p className="m-0">Scroll this area: the bar gets a hairline.</p>
        <p>Drag the bar to move a frameless window; the buttons stay clickable.</p>
        <p>Line 3</p><p>Line 4</p><p>Line 5</p><p>Line 6</p><p>Line 7</p><p>Line 8</p>
      </TitlebarBody>
    </TitlebarWindow>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTitlebar, OcTitlebarBody, OcTitlebarButton, OcTitlebarWindow, OcWebicon } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- OcTitlebarWindow + OcTitlebarBody: the bar gets a hairline as soon as the body scrolls -->
  <OcTitlebarWindow class="oc-card w-full p-0 overflow-hidden max-inline-size-sm block-size-16">
    <OcTitlebar title="App 1" subtitle="Usage">
      <OcTitlebarButton label="Refresh"><OcWebicon name="mdi:refresh" /></OcTitlebarButton>
      <OcTitlebarButton label="Minimize"><OcWebicon name="mdi:window-minimize" /></OcTitlebarButton>
      <OcTitlebarButton label="Close" close><OcWebicon name="mdi:close" /></OcTitlebarButton>
    </OcTitlebar>
    <OcTitlebarBody class="p-1">
      <p class="m-0">Scroll this area: the bar gets a hairline.</p>
      <p>Drag the bar to move a frameless window; the buttons stay clickable.</p>
      <p>Line 3</p><p>Line 4</p><p>Line 5</p><p>Line 6</p><p>Line 7</p><p>Line 8</p>
    </OcTitlebarBody>
  </OcTitlebarWindow>
</template>
```

Blade:

```blade
<div class="oc-card oc-titlebar-window w-full p-0 overflow-hidden max-inline-size-sm block-size-16">
    <x-oc::titlebar title="App 1" subtitle="Usage">
        <x-oc::titlebar-button label="Refresh"><x-oc::webicon name="mdi:refresh" /></x-oc::titlebar-button>
        <x-oc::titlebar-button label="Minimize"><x-oc::webicon name="mdi:window-minimize" /></x-oc::titlebar-button>
        <x-oc::titlebar-button label="Close" close><x-oc::webicon name="mdi:close" /></x-oc::titlebar-button>
    </x-oc::titlebar>
    <x-oc::titlebar-body class="p-1">
        <p class="m-0">Scroll this area: the bar gets a hairline.</p>
        <p>Drag the bar to move a frameless window; the buttons stay clickable.</p>
        <p>Line 3</p><p>Line 4</p><p>Line 5</p><p>Line 6</p><p>Line 7</p><p>Line 8</p>
    </x-oc::titlebar-body>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TitlebarTitleBarWindow extends Component
{
    public function render()
    {
        return view('livewire.titlebar-title-bar-window');
    }
}

{{-- resources/views/livewire/titlebar-title-bar-window.blade.php --}}
<div>
    <div class="oc-card oc-titlebar-window w-full p-0 overflow-hidden max-inline-size-sm block-size-16">
        <x-oc::titlebar title="App 1" subtitle="Usage">
            <x-oc::titlebar-button label="Refresh"><x-oc::webicon name="mdi:refresh" /></x-oc::titlebar-button>
            <x-oc::titlebar-button label="Minimize"><x-oc::webicon name="mdi:window-minimize" /></x-oc::titlebar-button>
            <x-oc::titlebar-button label="Close" close><x-oc::webicon name="mdi:close" /></x-oc::titlebar-button>
        </x-oc::titlebar>
        <x-oc::titlebar-body class="p-1">
            <p class="m-0">Scroll this area: the bar gets a hairline.</p>
            <p>Drag the bar to move a frameless window; the buttons stay clickable.</p>
            <p>Line 3</p><p>Line 4</p><p>Line 5</p><p>Line 6</p><p>Line 7</p><p>Line 8</p>
        </x-oc::titlebar-body>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card oc-titlebar-window w-full p-0 overflow-hidden max-inline-size-sm block-size-16">
      <header class="oc-titlebar">
        <div class="oc-titlebar__main"><span class="oc-titlebar__title">App 1</span><span class="oc-titlebar__subtitle">Usage</span></div>
        <div class="oc-titlebar__actions">
          <button type="button" class="oc-titlebar__btn" aria-label="Refresh"><svg data-icon="mdi:refresh" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 0 0-8 8a8 8 0 0 0 8 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18a6 6 0 0 1-6-6a6 6 0 0 1 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z" /></svg></button>
          <button type="button" class="oc-titlebar__btn" aria-label="Minimize"><svg data-icon="mdi:window-minimize" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14H4v-4h16" /></svg></button>
          <button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg data-icon="mdi:close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z" /></svg></button>
        </div>
      </header>
      <div class="oc-titlebar-body p-1">
        <p class="m-0">Scroll this area: the bar gets a hairline.</p>
        <p>Drag the bar to move a frameless window; the buttons stay clickable.</p>
        <p>Line 3</p><p>Line 4</p><p>Line 5</p><p>Line 6</p><p>Line 7</p><p>Line 8</p>
      </div>
    </div>
    """
}
```

### Bordered and small

`--bordered` shows the hairline all the time (no scrolling body), `--sm` is a lower bar for a small widget.

#### Title bar - bordered and small

HTML:

```html
<div class="grid gap-1 w-full max-inline-size-sm">
  <div class="oc-card p-0 overflow-hidden">
    <header class="oc-titlebar oc-titlebar--bordered"><div class="oc-titlebar__main"><span class="oc-titlebar__title">Settings</span></div><div class="oc-titlebar__actions"><button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg data-icon="mdi:close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z" /></svg></button></div></header>
    <div class="p-1">Content</div>
  </div>
  <div class="oc-card p-0 overflow-hidden">
    <header class="oc-titlebar oc-titlebar--sm oc-titlebar--bordered"><div class="oc-titlebar__main"><span class="oc-titlebar__title">Timer</span><span class="oc-titlebar__subtitle">Focus block 2 of 4</span></div><div class="oc-titlebar__actions"><button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg data-icon="mdi:close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z" /></svg></button></div></header>
    <div class="p-1">Content</div>
  </div>
</div>
```

React:

```tsx
import { Card, Titlebar, TitlebarButton, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="grid gap-1 w-full max-inline-size-sm">
      <Card className="p-0 overflow-hidden">
        <Titlebar title="Settings" bordered>
          <TitlebarButton label="Close" close><Webicon name="mdi:close" /></TitlebarButton>
        </Titlebar>
        <div className="p-1">Content</div>
      </Card>
      <Card className="p-0 overflow-hidden">
        <Titlebar title="Timer" subtitle="Focus block 2 of 4" size="sm" bordered>
          <TitlebarButton label="Close" close><Webicon name="mdi:close" /></TitlebarButton>
        </Titlebar>
        <div className="p-1">Content</div>
      </Card>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTitlebar, OcTitlebarButton, OcWebicon } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="grid gap-1 w-full max-inline-size-sm">
    <div class="oc-card p-0 overflow-hidden">
      <OcTitlebar title="Settings" bordered>
        <OcTitlebarButton label="Close" close><OcWebicon name="mdi:close" /></OcTitlebarButton>
      </OcTitlebar>
      <div class="p-1">Content</div>
    </div>
    <div class="oc-card p-0 overflow-hidden">
      <OcTitlebar title="Timer" subtitle="Focus block 2 of 4" size="sm" bordered>
        <OcTitlebarButton label="Close" close><OcWebicon name="mdi:close" /></OcTitlebarButton>
      </OcTitlebar>
      <div class="p-1">Content</div>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-1 w-full max-inline-size-sm">
    <div class="oc-card p-0 overflow-hidden">
        <x-oc::titlebar title="Settings" bordered>
            <x-oc::titlebar-button label="Close" close><x-oc::webicon name="mdi:close" /></x-oc::titlebar-button>
        </x-oc::titlebar>
        <div class="p-1">Content</div>
    </div>
    <div class="oc-card p-0 overflow-hidden">
        <x-oc::titlebar title="Timer" subtitle="Focus block 2 of 4" size="sm" bordered>
            <x-oc::titlebar-button label="Close" close><x-oc::webicon name="mdi:close" /></x-oc::titlebar-button>
        </x-oc::titlebar>
        <div class="p-1">Content</div>
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TitlebarTitleBarBorderedAndSmall extends Component
{
    public function render()
    {
        return view('livewire.titlebar-title-bar-bordered-and-small');
    }
}

{{-- resources/views/livewire/titlebar-title-bar-bordered-and-small.blade.php --}}
<div>
    <div class="grid gap-1 w-full max-inline-size-sm">
        <div class="oc-card p-0 overflow-hidden">
            <x-oc::titlebar title="Settings" bordered>
                <x-oc::titlebar-button label="Close" close><x-oc::webicon name="mdi:close" /></x-oc::titlebar-button>
            </x-oc::titlebar>
            <div class="p-1">Content</div>
        </div>
        <div class="oc-card p-0 overflow-hidden">
            <x-oc::titlebar title="Timer" subtitle="Focus block 2 of 4" size="sm" bordered>
                <x-oc::titlebar-button label="Close" close><x-oc::webicon name="mdi:close" /></x-oc::titlebar-button>
            </x-oc::titlebar>
            <div class="p-1">Content</div>
        </div>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 w-full max-inline-size-sm">
      <div class="oc-card p-0 overflow-hidden">
        <header class="oc-titlebar oc-titlebar--bordered"><div class="oc-titlebar__main"><span class="oc-titlebar__title">Settings</span></div><div class="oc-titlebar__actions"><button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg data-icon="mdi:close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z" /></svg></button></div></header>
        <div class="p-1">Content</div>
      </div>
      <div class="oc-card p-0 overflow-hidden">
        <header class="oc-titlebar oc-titlebar--sm oc-titlebar--bordered"><div class="oc-titlebar__main"><span class="oc-titlebar__title">Timer</span><span class="oc-titlebar__subtitle">Focus block 2 of 4</span></div><div class="oc-titlebar__actions"><button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg data-icon="mdi:close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z" /></svg></button></div></header>
        <div class="p-1">Content</div>
      </div>
    </div>
    """
}
```

## Electron and Tauri

The bar sets `app-region: drag`; the window has to be frameless for it to matter.

```js
// Electron (main process)
new BrowserWindow({ frame: false, transparent: true, backgroundMaterial: "acrylic" /* Windows 11 */ });

// Tauri (tauri.conf.json, app.windows[0])
{ "decorations": false, "transparent": true }
```

The close and minimize buttons call your own code (`window.close()`, an IPC message, `getCurrentWindow().minimize()`). Tauri also reads `data-tauri-drag-region`: add it to `.oc-titlebar` if your Tauri version ignores `app-region`.

## Reference

Styles live in `packages/ui/src/parts/app-titlebar.css`. Inside a `.oc-glass` sheet the bar uses the glass hairline and surfaces.

| Class / attribute | Description |
| --- | --- |
| `.oc-titlebar-window` | Column around bar and body; shares the scroll timeline (`timeline-scope`) |
| `.oc-titlebar` | The bar, 46 px; `app-region: drag`, controls in it `no-drag` |
| `__main / __icon / __title / __subtitle` | Title area; the subtitle gets a · before it and cuts off with … |
| `__actions / __btn / __btn--close` | Window buttons in the top right corner (40 × 34 px, give each an `aria-label`); the close button turns red on hover and follows the rounded corner |
| `.oc-titlebar-body` | The part that scrolls; the bar gets its hairline over the first 48 px of scrolling |
| `--bordered / --sm` | Hairline all the time / 36 px bar with 34 × 28 px buttons |
| `--oc-titlebar-radius` | Corner of the last button; set it when the window has another radius than `--oc-radius` |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<TitlebarWindow>
  <Titlebar title="App 1" subtitle="Usage">
    <TitlebarButton label="Close" close onClick={() => window.close()}>✕</TitlebarButton>
  </Titlebar>
  <TitlebarBody>…</TitlebarBody>
</TitlebarWindow>
<!-- Vue -->
<OcTitlebar title="App 1" subtitle="Usage"><OcTitlebarButton label="Close" close @click="close">✕</OcTitlebarButton></OcTitlebar>
<!-- Blade -->
<x-oc::titlebar title="App 1" subtitle="Usage"><x-oc::titlebar-button label="Close" close>✕</x-oc::titlebar-button></x-oc::titlebar>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/titlebar.json` (also in the npm package).

### React

#### `<Titlebar>`

`<header class="oc-titlebar">`: drag area of a frameless window; the buttons stay clickable.

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` |  |
| `subtitle` | `ReactNode` | Muted text after a ·, cuts off with …. |
| `icon` | `ReactNode` | An app icon or logo before the title. |
| `bordered` | `boolean` | Hairline all the time (no scrolling body). |
| `size` | `"sm" \| "md"` |  |
| `children` | `ReactNode` | The action buttons (TitlebarButton). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcTitlebar>`

Drag area of a frameless desktop window (app-region: drag); buttons in it stay clickable. Slots: icon, title, subtitle, default (the OcTitlebarButton actions). Classes: .oc-titlebar(--bordered/--sm), __main, __icon, __title, __subtitle, __actions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `bordered` | `boolean` | — |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |

| Slot |
| --- |
| `icon` |
| `title` |
| `subtitle` |
| `default` |

#### `<OcTitlebarBody>`

The part of the window that scrolls; the title bar gets its hairline once it does. Class: .oc-titlebar-body

| Slot |
| --- |
| `default` |

#### `<OcTitlebarButton>`

Compact icon button in the title bar; `label` names it for screen readers, `close` turns it red on hover. Classes: .oc-titlebar__btn(--close)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` _required_ | `string` | — |  |
| `close` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcTitlebarWindow>`

Column around the title bar and the body, so the bar sees the body scroll. Class: .oc-titlebar-window

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::titlebar>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `subtitle` | `null` |
| `bordered` | `false` |
| `size` | `'md'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`timeline-scope`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-scope) | ✓ 116 | ✓ 116 | ◷ Preview | ✓ 26 | ✓ 102 | ✓ 116 | ✕ | ✓ 26 | ✓ 24.0 | ✓ 78 |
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
| `packages/ui/src/parts/app-titlebar.css` | Styles |
| `packages/ui/snippets/titlebar.html` | Copy-paste markup |
| `packages/react/src/components/Titlebar.tsx` / `packages/vue/src/components/OcTitlebar.vue` | Wrappers |
| `resources/views/components/titlebar.blade.php` | Laravel: `<x-oc::titlebar>` |
