# Demo panel

Source: https://omniaui.eu/ui/components/demo-panel (version 0.19.11)

**Demo panel**: the frame every example on this site lives in. A live preview on top, the code below, or both behind tabs. `.oc-demo` works without any build step; the docs build only fills in the code block for you. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/demo-panel.html`.

### Preview and code in tabs

#### Demo panel

```
<button class="oc-btn">Save</button>
<button class="oc-btn oc-btn--outline">Cancel</button>
```

HTML:

```html
<div class="oc-demo oc-demo--tabs">
  <div class="oc-demo__tablist" role="radiogroup" aria-label="View">
    <label class="oc-demo__tab"><input type="radio" name="oc-demo-view" checked> Preview</label>
    <label class="oc-demo__tab"><input type="radio" name="oc-demo-view"> Code</label>
  </div>
  <div class="oc-demo__preview">
    <button class="oc-btn">Save</button>
    <button class="oc-btn oc-btn--outline">Cancel</button>
  </div>
  <div class="oc-demo__code">
    <pre class="oc-code-window__body"><code>&lt;button class="oc-btn"&gt;Save&lt;/button&gt;
&lt;button class="oc-btn oc-btn--outline"&gt;Cancel&lt;/button&gt;</code></pre>
  </div>
</div>
```

React:

```tsx
import { Button, DemoPanel } from "@birdycom/omniaui-react";

const code = '<button class="oc-btn">Save</button>\n<button class="oc-btn oc-btn--outline">Cancel</button>';

export function Example() {
  // Preview / Code are two radios: CSS shows one of the two views, no JavaScript.
  return (
    <DemoPanel name="demo-view" code={code}>
      <Button>Save</Button>
      <Button variant="outline">Cancel</Button>
    </DemoPanel>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcDemoPanel } from "@birdycom/omniaui-vue";

const code = '<button class="oc-btn">Save</button>\n<button class="oc-btn oc-btn--outline">Cancel</button>';
</script>

<template>
  <!-- Preview / Code are two radios: CSS shows one of the two views, no JavaScript. -->
  <OcDemoPanel name="demo-view" :code="code">
    <OcButton>Save</OcButton>
    <OcButton variant="outline">Cancel</OcButton>
  </OcDemoPanel>
</template>
```

Blade:

```blade
{{-- Preview / Code are two radios: CSS shows one of the two views, no JavaScript. --}}
@php($code = '<button class="oc-btn">Save</button>'."\n".'<button class="oc-btn oc-btn--outline">Cancel</button>')
<x-oc::demo-panel name="demo-view" :code="$code">
    <x-oc::button>Save</x-oc::button>
    <x-oc::button variant="outline">Cancel</x-oc::button>
</x-oc::demo-panel>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonDemo extends Component
{
    public string $code = '<button class="oc-btn">Save</button>'."\n".'<button class="oc-btn oc-btn--outline">Cancel</button>';

    public function render()
    {
        return view('livewire.button-demo');
    }
}

{{-- resources/views/livewire/button-demo.blade.php --}}
<div>
    {{-- Preview / Code are two radios: CSS shows one of the two views, no JavaScript. --}}
    <x-oc::demo-panel name="demo-view" :code="$code">
        <x-oc::button>Save</x-oc::button>
        <x-oc::button variant="outline">Cancel</x-oc::button>
    </x-oc::demo-panel>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-demo oc-demo--tabs">
      <div class="oc-demo__tablist" role="radiogroup" aria-label="View">
        <label class="oc-demo__tab"><input type="radio" name="oc-demo-view" checked> Preview</label>
        <label class="oc-demo__tab"><input type="radio" name="oc-demo-view"> Code</label>
      </div>
      <div class="oc-demo__preview">
        <button class="oc-btn">Save</button>
        <button class="oc-btn oc-btn--outline">Cancel</button>
      </div>
      <div class="oc-demo__code">
        <pre class="oc-code-window__body"><code>&lt;button class="oc-btn"&gt;Save&lt;/button&gt;
    &lt;button class="oc-btn oc-btn--outline"&gt;Cancel&lt;/button&gt;</code></pre>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/docs-ui.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-demo` | Panel. Modifier `--tabs` |
| `.oc-preview__title` | Small heading ("Demo", "Code") |
| `.oc-demo__preview` | Live stage. Modifiers `--tall`, `--center` |
| `.oc-demo__tablist / .oc-demo__tab` | Radio tabs (tabs variant) |
| `.oc-demo__code` | Code panel (tabs variant) |

### Stacked variant (what the docs use)

Without `--tabs` the panel shows _Demo_, the preview, _Code_ and the code block under each other. On this site you write `<oc-demo title="Buttons">...</oc-demo>` and the build produces exactly this markup, generating the highlighted code from the preview when you do not provide it:

```html
<div class="oc-demo">
  <h4 class="oc-preview__title">Demo - Buttons</h4>
  <div class="oc-demo__preview">...live markup...</div>
  <h4 class="oc-preview__title">Code - Buttons</h4>
  <div class="oc-code-block">...</div>
</div>
```

### Anatomy

- `.oc-demo`: bordered, softly tinted panel.
- `.oc-demo__preview`: the stage, with the page background so the example is judged on a neutral surface. Items flow in a wrapping flex row; modifiers`--tall`(min-height 20rem, overflow visible for popovers) and`--center`.
- `.oc-demo__tablist`+`.oc-demo__tab`: segmented control made of two radio inputs. The first radio shows the preview, the second shows`.oc-demo__code`. Selection is read with`:has()`.

### Accessibility and responsive behaviour

- Radios are native:Arrowkeys move between Preview and Code,Tabenters and leaves the group. The checked tab is marked with a surface and a shadow, not only color.
- Both panels stay in the DOM, so the code can be selected and found with browser search only while visible; use the stacked variant when the code must always be reachable.
- The preview scrolls horizontally when an example is wider than the panel instead of breaking the page.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { DemoPanel } from "@birdycom/omniaui-react";
<DemoPanel />
<!-- Vue -->
import { OcDemoPanel } from "@birdycom/omniaui-vue";
<OcDemoPanel />
<!-- Laravel Blade -->
<x-oc::demo-panel />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/demo-panel.json` (also in the npm package).

### React

#### `<DemoPanel>`

`.oc-demo`: live preview with its code, stacked or in Preview / Code tabs.

| Prop | Type | Description |
| --- | --- | --- |
| `code` | `ReactNode` | The code: a string is shown in a `pre.oc-code-window__body`; any node (a highlighted block) as it is. |
| `title` | `ReactNode` | Small heading above the panel (`.oc-preview__title`). |
| `tabs` | `boolean` | Preview and code in tabs (`--tabs`, default); false stacks the preview above the code. |
| `previewLabel` | `ReactNode` |  |
| `codeLabel` | `ReactNode` |  |
| `label` | `string` | Accessible name of the tab group (default "View"). |
| `name` | `string` | Name of the two radios (generated when left out; must be unique on the page). |
| `defaultView` | `"preview" \| "code"` | Start on the code tab. |
| `tall` | `boolean` | Taller preview (`__preview--tall`). |
| `center` | `boolean` | Center the preview content (`__preview--center`). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcDemoPanel>`

Live preview with its code, stacked or in Preview / Code tabs (snippets/demo-panel.html). The tabs are two radios, no JavaScript. Props: code (string, shown in pre.oc-code-window__body), title, tabs (default true), previewLabel, codeLabel, label, name, defaultView (preview|code), tall, center. Slots: default (preview), code (a highlighted block instead of the string).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | — |  |
| `title` | `string` | — |  |
| `tabs` | `boolean` | `true` |  |
| `previewLabel` | `string` | `'Preview'` |  |
| `codeLabel` | `string` | `'Code'` |  |
| `label` | `string` | `'View'` |  |
| `name` | `string` | — |  |
| `defaultView` | `'preview' \| 'code'` | `'preview'` |  |
| `tall` | `boolean` | — |  |
| `center` | `boolean` | — |  |

| Slot |
| --- |
| `default` |
| `code` |

### Blade

#### `<x-oc::demo-panel>`

| Prop | Default |
| --- | --- |
| `code` | `null` |
| `title` | `null` |
| `tabs` | `true` |
| `previewLabel` | `'Preview'` |
| `codeLabel` | `'Code'` |
| `label` | `'View'` |
| `name` | `null` |
| `view` | `'preview'` |
| `tall` | `false` |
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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/demo-panel.html` | Copy-paste markup |
| `packages/react/src/components/DemoPanel.tsx` / `packages/vue/src/components/OcDemoPanel.vue` | Wrappers |
| `resources/views/components/demo-panel.blade.php` | Laravel: `<x-oc::demo-panel>` |
