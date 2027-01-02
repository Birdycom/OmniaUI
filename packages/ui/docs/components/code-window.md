# Code window

Source: https://omniaui.eu/ui/components/code-window (version 0.19.10)

**Code window**: a code sample in a window frame with traffic-light dots, a file name and a **copy button**. The syntax colors come from the [Code block](./code.md); the window and the button are the pieces the docs and the homepage use. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/code-window.html`.

### As a React, Vue and Blade component

Press Copy: the code goes to your clipboard and the button says Copied for a moment. This one example needs the few lines of script in the HTML tab for the copy button.

#### Code window

HTML:

```html
<div class="oc-code-window">
  <div class="oc-code-window__bar">
    <i></i><i></i><i></i>
    <span class="oc-code-window__title">index.html</span>
    <button type="button" class="oc-code-copy" data-copy-target="#sample .code-preview">Copy</button>
  </div>
  <!-- Highlighted code: an .oc-code-block (or pre.code-preview) with .hl-tag, .hl-attr, .hl-string … spans -->
  <div class="oc-code-block" id="sample">…</div>
</div>

<script>
  // Copy button: copy the text of the element named in data-copy-target, then say "Copied" for 1.5 s.
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy-target]"); if (!b) return;
    await navigator.clipboard.writeText(document.querySelector(b.dataset.copyTarget).textContent);
    b.classList.add("is-copied"); b.textContent = "Copied";
    setTimeout(() => { b.classList.remove("is-copied"); b.textContent = "Copy"; }, 1500);
  });
</script>
```

React:

```tsx
import { CodeWindow } from "@birdycom/omniaui-react";

export function Example() {
  // The copy button copies the text of the body and says "Copied" for 1.5 s
  return (
    <CodeWindow title="index.html">
      {/* Highlighted code: an .oc-code-block (or pre.code-preview) with .hl-tag, .hl-attr, .hl-string … spans */}
      <div className="oc-code-block">
        <pre className="code-preview"><code>…</code></pre>
      </div>
    </CodeWindow>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCodeWindow } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- The copy button copies the text of the body and says "Copied" for 1.5 s -->
  <OcCodeWindow title="index.html">
    <!-- Highlighted code: an .oc-code-block (or pre.code-preview) with .hl-tag, .hl-attr, .hl-string … spans -->
    <div class="oc-code-block">
      <pre class="code-preview"><code>…</code></pre>
    </div>
  </OcCodeWindow>
</template>
```

Blade:

```blade
{{-- The component brings the copy script along (once per page) --}}
<x-oc::code-window title="index.html">
    <div class="oc-code-block">
        <pre class="code-preview"><code>{{ $code ?? '…' }}</code></pre>
    </div>
</x-oc::code-window>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CodeSample extends Component
{
    public string $file = 'index.html';

    public string $code = '<button class="oc-btn" type="button">Save</button>';

    public function render()
    {
        return view('livewire.code-sample');
    }
}

{{-- resources/views/livewire/code-sample.blade.php --}}
{{-- copying happens in the browser (the script of the component), no round trip --}}
<div>
    <x-oc::code-window :title="$file" :code="$code" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-code-window">
      <div class="oc-code-window__bar">
        <i></i><i></i><i></i>
        <span class="oc-code-window__title">index.html</span>
        <button type="button" class="oc-code-copy" data-copy-target="#sample .code-preview">Copy</button>
      </div>
      <!-- Highlighted code: an .oc-code-block (or pre.code-preview) with .hl-tag, .hl-attr, .hl-string … spans -->
      <div class="oc-code-block" id="sample">…</div>
    </div>

    <script>
      // Copy button: copy the text of the element named in data-copy-target, then say "Copied" for 1.5 s.
      document.addEventListener("click", async (e) => {
        const b = e.target.closest("[data-copy-target]"); if (!b) return;
        await navigator.clipboard.writeText(document.querySelector(b.dataset.copyTarget).textContent);
        b.classList.add("is-copied"); b.textContent = "Copied";
        setTimeout(() => { b.classList.remove("is-copied"); b.textContent = "Copy"; }, 1500);
      });
    </script>
    """
}
```

### Always dark

The window follows the page theme. `.oc-code-window--dark` keeps it dark on a light page too, as an editor screenshot in a hero (the [hero with code](https://omniaui.eu/ui/blocks/hero-code) block uses it).

#### Code window - dark

HTML:

```html
<div class="oc-code-window oc-code-window--dark">
  <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">omnia.config.json</span></div>
  <div class="oc-code-block">
    <pre class="oc-code-block__gutter" aria-hidden="true">1
2
3
4
5</pre>
    <pre class="code-preview"><code>{
  <span class="hl-string">"content"</span>: [<span class="hl-string">"resources/**/*.blade.php"</span>, <span class="hl-string">"src/**/*.vue"</span>],
  <span class="hl-string">"pro"</span>: <span class="hl-keyword">true</span>,
  <span class="hl-string">"theme"</span>: { <span class="hl-string">"primary"</span>: <span class="hl-string">"vividblue"</span> }
}</code></pre>
  </div>
</div>
```

React:

```tsx
import { CodeWindow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <CodeWindow title="omnia.config.json" dark copy={false}>
      <div className="oc-code-block">
        <pre className="oc-code-block__gutter" aria-hidden="true">{"1\n2\n3\n4\n5"}</pre>
        <pre className="code-preview"><code>{"{\n  "}<span className="hl-string">{"\"content\""}</span>{": ["}<span className="hl-string">{"\"resources/**/*.blade.php\""}</span>{", "}<span className="hl-string">{"\"src/**/*.vue\""}</span>{"],\n  "}<span className="hl-string">{"\"pro\""}</span>{": "}<span className="hl-keyword">{"true"}</span>{",\n  "}<span className="hl-string">{"\"theme\""}</span>{": { "}<span className="hl-string">{"\"primary\""}</span>{": "}<span className="hl-string">{"\"vividblue\""}</span>{" }\n}"}</code></pre>
      </div>
    </CodeWindow>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCodeWindow } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcCodeWindow title="omnia.config.json" dark :copy="false">
    <div class="oc-code-block">
      <pre class="oc-code-block__gutter" aria-hidden="true">1
2
3
4
5</pre>
      <pre class="code-preview"><code>{
  <span class="hl-string">"content"</span>: [<span class="hl-string">"resources/**/*.blade.php"</span>, <span class="hl-string">"src/**/*.vue"</span>],
  <span class="hl-string">"pro"</span>: <span class="hl-keyword">true</span>,
  <span class="hl-string">"theme"</span>: { <span class="hl-string">"primary"</span>: <span class="hl-string">"vividblue"</span> }
}</code></pre>
    </div>
  </OcCodeWindow>
</template>
```

Blade:

```blade
<x-oc::code-window title="omnia.config.json" dark :copy="false">
  <div class="oc-code-block">
    <pre class="oc-code-block__gutter" aria-hidden="true">1
2
3
4
5</pre>
    <pre class="code-preview"><code>{
  <span class="hl-string">"content"</span>: [<span class="hl-string">"resources/**/*.blade.php"</span>, <span class="hl-string">"src/**/*.vue"</span>],
  <span class="hl-string">"pro"</span>: <span class="hl-keyword">true</span>,
  <span class="hl-string">"theme"</span>: { <span class="hl-string">"primary"</span>: <span class="hl-string">"vividblue"</span> }
}</code></pre>
  </div>
</x-oc::code-window>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CodeWindowDark extends Component
{
    public function render()
    {
        return view('livewire.code-window-dark');
    }
}

{{-- resources/views/livewire/code-window-dark.blade.php --}}
<div>
<x-oc::code-window title="omnia.config.json" dark :copy="false">
  <div class="oc-code-block">
    <pre class="oc-code-block__gutter" aria-hidden="true">1
2
3
4
5</pre>
    <pre class="code-preview"><code>{
  <span class="hl-string">"content"</span>: [<span class="hl-string">"resources/**/*.blade.php"</span>, <span class="hl-string">"src/**/*.vue"</span>],
  <span class="hl-string">"pro"</span>: <span class="hl-keyword">true</span>,
  <span class="hl-string">"theme"</span>: { <span class="hl-string">"primary"</span>: <span class="hl-string">"vividblue"</span> }
}</code></pre>
  </div>
</x-oc::code-window>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-code-window oc-code-window--dark">
      <div class="oc-code-window__bar"><i></i><i></i><i></i><span class="oc-code-window__title">omnia.config.json</span></div>
      <div class="oc-code-block">
        <pre class="oc-code-block__gutter" aria-hidden="true">1
    2
    3
    4
    5</pre>
        <pre class="code-preview"><code>{
      <span class="hl-string">"content"</span>: [<span class="hl-string">"resources/**/*.blade.php"</span>, <span class="hl-string">"src/**/*.vue"</span>],
      <span class="hl-string">"pro"</span>: <span class="hl-keyword">true</span>,
      <span class="hl-string">"theme"</span>: { <span class="hl-string">"primary"</span>: <span class="hl-string">"vividblue"</span> }
    }</code></pre>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/docs-ui.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-code-window` | Frame |
| `.oc-code-window__bar` | Title bar with the three dots |
| `.oc-code-window__title` | File name |
| `.oc-code-window__body` | Plain code area |
| `.oc-code-window--dark` | Always dark (editor look in a hero), also on light pages |
| `.oc-code-copy` | Copy button; state `.is-copied` |

### Anatomy

- `.oc-code-window`: rounded frame with a border.
- `.oc-code-window__bar`: title bar. Three`<i>`elements draw the dots (palette colors),`.oc-code-window__title`the file name.
- `.oc-code-copy`: the copy button. Inside the bar it sits at the right; on its own it is positioned in the top right corner of a`.oc-code-window`or any relatively positioned code block.
- `.oc-code-window__body`for plain code, or an`.oc-code-block`for line numbers and syntax colors. The window follows the page theme (light syntax colors in light mode);`.oc-code-window--dark`keeps it dark.

### Copy button: the one piece that needs JavaScript

Writing to the clipboard is a script-only capability, so the button carries a `data-copy-target` attribute with the selector of the code element and one small event handler (shown in the snippet) does the rest. The button is a real `<button type="button">`: focusable, Enter/Space activate it. After copying it gets `.is-copied` (success color) for 1.5 seconds. Without JavaScript the button is simply inert; hide it with `.no-js .oc-code-copy { display: none }` if that matters to you.

### Accessibility and responsive behaviour

- The dots are decorative; the title is plain text. Long lines scroll horizontally inside the window (`overflow-x: auto`) so the frame never grows wider than its container.
- Announce the result for screen readers by putting`aria-live="polite"`on the button, since its label changes to "Copied".
- Text is selectable, so the code can also be copied by hand.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { CodeWindow } from "@birdycom/omniaui-react";
<CodeWindow />
<!-- Vue -->
import { OcCodeWindow } from "@birdycom/omniaui-vue";
<OcCodeWindow />
<!-- Laravel Blade -->
<x-oc::code-window />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/code-window.json` (also in the npm package).

### React

#### `<CodeWindow>`

Window frame around code with a copy button (`.oc-code-window`).

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | File name in the bar (`.oc-code-window__title`). |
| `code` | `string` | Plain code: shown in `pre.oc-code-window__body` and copied. Children (e.g. an `.oc-code-block`) replace the body. |
| `copy` | `boolean` | Copy button in the bar (default true). It copies `code`, else the text of the body. |
| `copyLabel` | `string` | Button text (default "Copy"). |
| `copiedLabel` | `string` | Button text right after copying (default "Copied"). |
| `dark` | `boolean` | Always dark, also on a light page (`oc-code-window--dark`). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcCodeWindow>`

Window frame around code with a copy button (same markup as packages/ui/snippets/code-window.html). `code` is shown in pre.oc-code-window__body and copied; the default slot (e.g. an .oc-code-block) replaces the body and its text is copied. Classes: .oc-code-window(--dark), __bar, __title, __body, .oc-code-copy(.is-copied)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `code` | `string` | — |  |
| `copy` | `boolean` | `true` |  |
| `copyLabel` | `string` | `'Copy'` |  |
| `copiedLabel` | `string` | `'Copied'` |  |
| `dark` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::code-window>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `code` | `null` |
| `copy` | `true` |
| `copyLabel` | `'Copy'` |
| `copiedLabel` | `'Copied'` |
| `dark` | `false` |
| `id` | `null` |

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
| `packages/ui/snippets/code-window.html` | Copy-paste markup |
| `packages/react/src/components/CodeWindow.tsx` / `packages/vue/src/components/OcCodeWindow.vue` | Wrappers |
| `resources/views/components/code-window.blade.php` | Laravel: `<x-oc::code-window>` |
