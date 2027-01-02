# Version banner

Source: https://omniaui.eu/ui/components/version-banner (version 0.19.10)

A small "new version available - reload" chip, for single-page apps that keep running an old build in an open tab. The reload is a plain link with `href=""`, which loads the current page again. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### In the app header

Place it at the end of the header or breadcrumb row. Below 40rem the long text is replaced by the short one. It has `role="status"`, so screen readers announce it when it appears. Snippet: `packages/ui/snippets/version-banner.html`.

#### Version banner

HTML:

```html
<div class="round-theme border border-solid border-border gap-1 pv-0.5 ph-0.7 flex w-full align-items-center">
  <strong>Projects</strong>
  <span class="m-inline-start-auto"></span>
  <div class="oc-version-banner" role="status">
    <span class="oc-version-banner-dot" aria-hidden="true"></span>
    <span class="oc-version-banner-text">New version (v0.6.0) available - reload the page</span>
    <span class="oc-version-banner-short">New version</span>
    <a class="oc-version-banner-action" href="">Reload</a>
  </div>
</div>
```

React:

```tsx
import { VersionBanner } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="round-theme border border-solid border-border gap-1 pv-0.5 ph-0.7 flex w-full align-items-center">
      <strong>Projects</strong>
      <span className="m-inline-start-auto" />
      {/* renders nothing while version is empty: set it when your build check finds a new one */}
      <VersionBanner version="v0.6.0" />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcVersionBanner } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="round-theme border border-solid border-border gap-1 pv-0.5 ph-0.7 flex w-full align-items-center">
    <strong>Projects</strong>
    <span class="m-inline-start-auto"></span>
    <!-- renders nothing while version is empty: set it when your build check finds a new one -->
    <OcVersionBanner version="v0.6.0" />
  </div>
</template>
```

Blade:

```blade
<div class="round-theme border border-solid border-border gap-1 pv-0.5 ph-0.7 flex w-full align-items-center">
    <strong>Projects</strong>
    <span class="m-inline-start-auto"></span>
    <x-oc::version-banner version="v0.6.0" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class VersionBanner extends Component
{
    public function render()
    {
        return view('livewire.version-banner');
    }
}

{{-- resources/views/livewire/version-banner.blade.php --}}
<div>
    <div class="round-theme border border-solid border-border gap-1 pv-0.5 ph-0.7 flex w-full align-items-center">
        <strong>Projects</strong>
        <span class="m-inline-start-auto"></span>
        <x-oc::version-banner version="v0.6.0" />
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="round-theme border border-solid border-border gap-1 pv-0.5 ph-0.7 flex w-full align-items-center">
      <strong>Projects</strong>
      <span class="m-inline-start-auto"></span>
      <div class="oc-version-banner" role="status">
        <span class="oc-version-banner-dot" aria-hidden="true"></span>
        <span class="oc-version-banner-text">New version (v0.6.0) available - reload the page</span>
        <span class="oc-version-banner-short">New version</span>
        <a class="oc-version-banner-action" href="">Reload</a>
      </div>
    </div>
    """
}
```

### Tones

Default is the warning tone. `--info` uses the primary color, `--success` the success color. `--floating` pins the chip to the bottom end of the window instead.

#### Tones

HTML:

```html
<div class="oc-version-banner oc-version-banner--info" role="status">
  <span class="oc-version-banner-dot" aria-hidden="true"></span>
  <span class="oc-version-banner-text">Update ready</span>
  <button class="oc-version-banner-action" type="button">Install</button>
</div>
<div class="oc-version-banner oc-version-banner--success" role="status">
  <span class="oc-version-banner-dot" aria-hidden="true"></span>
  <span class="oc-version-banner-text">Updated to v0.6.0</span>
  <button class="oc-version-banner-action" type="button">What's new</button>
</div>
```

React:

```tsx
import { VersionBanner } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      {/* onReload: the action is a button */}
      <VersionBanner version="v0.6.0" tone="info" text="Update ready" short="" actionLabel="Install" onReload={() => location.reload()} />
      {/* href: the action links elsewhere, here to the release notes */}
      <VersionBanner version="v0.6.0" tone="success" text="Updated to v0.6.0" short="" actionLabel="What's new" href="/changelog" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcVersionBanner } from "@birdycom/omniaui-vue";

const install = () => location.reload();
</script>

<template>
  <!-- on-reload: the action is a button -->
  <OcVersionBanner version="v0.6.0" tone="info" short="" action-label="Install" :on-reload="install">Update ready</OcVersionBanner>
  <!-- href: the action links elsewhere, here to the release notes -->
  <OcVersionBanner version="v0.6.0" tone="success" short="" action-label="What's new" href="/changelog">Updated to v0.6.0</OcVersionBanner>
</template>
```

Blade:

```blade
{{-- button: the action is a <button>; action-attributes go on it (here an onclick) --}}
<x-oc::version-banner version="v0.6.0" tone="info" short="" action="Install" button :action-attributes="['onclick' => 'location.reload()']">Update ready</x-oc::version-banner>
{{-- href: the action links elsewhere, here to the release notes --}}
<x-oc::version-banner version="v0.6.0" tone="success" short="" action="What's new" href="/changelog">Updated to v0.6.0</x-oc::version-banner>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class VersionBannerTones extends Component
{
    public string $version = 'v0.6.0';

    public bool $installed = false;

    public function install(): void
    {
        // Install the update here; afterwards the banner turns green and links to the release notes.
        $this->installed = true;
    }

    public function render()
    {
        return view('livewire.version-banner-tones');
    }
}

{{-- resources/views/livewire/version-banner-tones.blade.php --}}
<div>
    @if (! $installed)
        <x-oc::version-banner :version="$version" tone="info" short="" :action="'Install'" button :action-attributes="['wire:click' => 'install']">Update ready</x-oc::version-banner>
    @else
        <x-oc::version-banner :version="$version" tone="success" short="" action="What's new" href="/changelog">Updated to v0.6.0</x-oc::version-banner>
    @endif
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-version-banner oc-version-banner--info" role="status">
      <span class="oc-version-banner-dot" aria-hidden="true"></span>
      <span class="oc-version-banner-text">Update ready</span>
      <button class="oc-version-banner-action" type="button">Install</button>
    </div>
    <div class="oc-version-banner oc-version-banner--success" role="status">
      <span class="oc-version-banner-dot" aria-hidden="true"></span>
      <span class="oc-version-banner-text">Updated to v0.6.0</span>
      <button class="oc-version-banner-action" type="button">What's new</button>
    </div>
    """
}
```

### When to show it

Keep the chip `hidden` by default. Your app compares its own build number with a small `version.json` on the server (every few minutes or when the tab gets focus) and removes `hidden` when they differ. The React and Vue wrappers take a `version` prop and render nothing when it is empty.

## Reference

Slots: text, short text, action. Tone color: `--oc-version-banner-color`.

| Class / attribute | Description |
| --- | --- |
| `.oc-version-banner[role=status]` | The chip. Modifiers: `--info`, `--success`, `--floating`. State: `hidden` |
| `.oc-version-banner-dot` | Pulsing dot |
| `.oc-version-banner-text / -short` | Long text; short text below 40rem |
| `.oc-version-banner-action` | Reload link (`href=""`) or button |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { VersionBanner } from "@birdycom/omniaui-react";
<VersionBanner />
<!-- Vue -->
import { OcVersionBanner } from "@birdycom/omniaui-vue";
<OcVersionBanner />
<!-- Laravel Blade -->
<x-oc::version-banner />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/version-banner.json` (also in the npm package).

### React

#### `<VersionBanner>`

`.oc-version-banner`: "new version available - reload" chip.

| Prop | Type | Description |
| --- | --- | --- |
| `version` | `string \| null` | The new version, e.g. "v0.6.0". Empty = no banner. |
| `text` | `ReactNode` | Long text; default "New version (vX) available - reload the page". |
| `short` | `ReactNode` | Short text below 40rem; default "New version". Empty (`""` or `null`): no short text, the long text stays. |
| `actionLabel` | `ReactNode` |  |
| `onReload` | `() => void` | Custom reload; without it the action is a plain link to the current page. |
| `href` | `string` | Link for the action instead of the current page (e.g. the release notes); ignored with `onReload`. |
| `tone` | `"warning" \| "info" \| "success"` |  |
| `floating` | `boolean` |  |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcVersionBanner>`

"New version available - reload" chip. Renders nothing while `version` is empty. Without an @reload listener the action is a plain link to the current page (or to `href`); with one it is a button. An empty `short` leaves the short text out (the long text then stays on narrow screens). Slots: default (long text). Classes: .oc-version-banner(--info/--success/--floating), -dot, -text, -short, -action

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `version` | `string \| null` | `null` |  |
| `short` | `string` | `'New version'` |  |
| `actionLabel` | `string` | `'Reload'` |  |
| `tone` | `'warning' \| 'info' \| 'success'` | `'warning'` |  |
| `floating` | `boolean` | — |  |
| `href` | `string` | `''` | Link for the action instead of the current page (ignored with |
| `onReload` | `() => void` | `undefined` | Declared as a prop so the component can see whether a listener is set. |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::version-banner>`

| Prop | Default |
| --- | --- |
| `version` | `null` |
| `short` | `'New version'` |
| `action` | `'Reload'` |
| `href` | `''` |
| `button` | `false` |
| `actionAttributes` | `[]` |
| `tone` | `'warning'` |
| `floating` | `false` |
| `hidden` | `false` |

## Browser support

The fade-in uses `@starting-style`; older browsers show the chip at once.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 24.0 | ✓ 78 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-version-banner.css`. Wrappers: React `VersionBanner`, Vue `OcVersionBanner`, Blade `<x-oc::version-banner>`.

- [Toast](./toast.md)
- [Badge](./badge.md)
- [MDN: status role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-version-banner.css` | Styles |
| `packages/ui/snippets/version-banner.html` | Copy-paste markup |
| `packages/react/src/components/VersionBanner.tsx` / `packages/vue/src/components/OcVersionBanner.vue` | Wrappers |
| `resources/views/components/version-banner.blade.php` | Laravel: `<x-oc::version-banner>` |
