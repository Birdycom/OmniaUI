# Code block

Source: https://omniaui.eu/ui/components/code (version 0.19.10)

Syntax-highlighted code with line numbers in the Omnia Dark theme, the same on light and dark pages. Tokens are wrapped in `.hl-*` spans ahead of time (at build time or on the server), so the page needs no highlighting script. [Full syntax theme in the OmniaCSS docs](https://omniacss.eu/docs/code-syntax).

## Examples

Plain HTML and CSS: a gutter with line numbers next to `pre.code-preview`; the colors come from the `.hl-*` spans.

#### Code block

HTML:

```html
<div class="oc-code-block inline-size-full">
  <pre class="oc-code-block__gutter" aria-hidden="true">1
2
3
4</pre>
  <pre class="code-preview"><code><span class="hl-comment">&lt;!-- Primary action --&gt;</span>
<span class="hl-tag">&lt;button</span> <span class="hl-attr">class</span>=<span class="hl-string">"oc-btn"</span> <span class="hl-attr">type</span>=<span class="hl-string">"submit"</span><span class="hl-tag">&gt;</span>
  Save changes
<span class="hl-tag">&lt;/button&gt;</span></code></pre>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="oc-code-block inline-size-full">
      <pre className="oc-code-block__gutter" aria-hidden="true">{"1\n2\n3\n4"}</pre>
      <pre className="code-preview"><code><span className="hl-comment">{"<!-- Primary action -->"}</span>{"\n"}<span className="hl-tag">{"<button"}</span>{" "}<span className="hl-attr">{"class"}</span>{"="}<span className="hl-string">{"\"oc-btn\""}</span>{" "}<span className="hl-attr">{"type"}</span>{"="}<span className="hl-string">{"\"submit\""}</span><span className="hl-tag">{">"}</span>{"\n  Save changes\n"}<span className="hl-tag">{"</button>"}</span></code></pre>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="oc-code-block inline-size-full">
    <pre class="oc-code-block__gutter" aria-hidden="true">1
2
3
4</pre>
    <pre class="code-preview"><code><span class="hl-comment">&lt;!-- Primary action --&gt;</span>
<span class="hl-tag">&lt;button</span> <span class="hl-attr">class</span>=<span class="hl-string">"oc-btn"</span> <span class="hl-attr">type</span>=<span class="hl-string">"submit"</span><span class="hl-tag">&gt;</span>
  Save changes
<span class="hl-tag">&lt;/button&gt;</span></code></pre>
  </div>
</template>
```

Blade:

```blade
<div class="oc-code-block inline-size-full">
  <pre class="oc-code-block__gutter" aria-hidden="true">1
2
3
4</pre>
  <pre class="code-preview"><code><span class="hl-comment">&lt;!-- Primary action --&gt;</span>
<span class="hl-tag">&lt;button</span> <span class="hl-attr">class</span>=<span class="hl-string">"oc-btn"</span> <span class="hl-attr">type</span>=<span class="hl-string">"submit"</span><span class="hl-tag">&gt;</span>
  Save changes
<span class="hl-tag">&lt;/button&gt;</span></code></pre>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CodeBlock extends Component
{
    public function render()
    {
        return view('livewire.code-block');
    }
}

{{-- resources/views/livewire/code-block.blade.php --}}
<div class="oc-code-block inline-size-full">
  <pre class="oc-code-block__gutter" aria-hidden="true">1
2
3
4</pre>
  <pre class="code-preview"><code><span class="hl-comment">&lt;!-- Primary action --&gt;</span>
<span class="hl-tag">&lt;button</span> <span class="hl-attr">class</span>=<span class="hl-string">"oc-btn"</span> <span class="hl-attr">type</span>=<span class="hl-string">"submit"</span><span class="hl-tag">&gt;</span>
  Save changes
<span class="hl-tag">&lt;/button&gt;</span></code></pre>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-code-block inline-size-full">
      <pre class="oc-code-block__gutter" aria-hidden="true">1
    2
    3
    4</pre>
      <pre class="code-preview"><code><span class="hl-comment">&lt;!-- Primary action --&gt;</span>
    <span class="hl-tag">&lt;button</span> <span class="hl-attr">class</span>=<span class="hl-string">"oc-btn"</span> <span class="hl-attr">type</span>=<span class="hl-string">"submit"</span><span class="hl-tag">&gt;</span>
      Save changes
    <span class="hl-tag">&lt;/button&gt;</span></code></pre>
    </div>
    """
}
```

### Without line numbers

`pre.code-preview` on its own gives the frame and colors without a gutter, for short inline examples.

#### Code block - without line numbers

HTML:

```html
<pre class="code-preview code-preview--flush inline-size-full"><code><span class="hl-prop">color</span>: <span class="hl-value">var(--oc-primary)</span>;
<span class="hl-prop">padding</span>: <span class="hl-number">0.5</span><span class="hl-unit">rem</span>;</code></pre>
```

React:

```tsx
export function Example() {
  return (
    <pre className="code-preview code-preview--flush inline-size-full"><code><span className="hl-prop">{"color"}</span>{": "}<span className="hl-value">{"var(--oc-primary)"}</span>{";\n"}<span className="hl-prop">{"padding"}</span>{": "}<span className="hl-number">{"0.5"}</span><span className="hl-unit">{"rem"}</span>{";"}</code></pre>
  );
}
```

Vue:

```vue
<template>
  <pre class="code-preview code-preview--flush inline-size-full"><code><span class="hl-prop">color</span>: <span class="hl-value">var(--oc-primary)</span>;
<span class="hl-prop">padding</span>: <span class="hl-number">0.5</span><span class="hl-unit">rem</span>;</code></pre>
</template>
```

Blade:

```blade
<pre class="code-preview code-preview--flush inline-size-full"><code><span class="hl-prop">color</span>: <span class="hl-value">var(--oc-primary)</span>;
<span class="hl-prop">padding</span>: <span class="hl-number">0.5</span><span class="hl-unit">rem</span>;</code></pre>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CodeBlockWithoutLineNumbers extends Component
{
    public function render()
    {
        return view('livewire.code-block-without-line-numbers');
    }
}

{{-- resources/views/livewire/code-block-without-line-numbers.blade.php --}}
<pre class="code-preview code-preview--flush inline-size-full"><code><span class="hl-prop">color</span>: <span class="hl-value">var(--oc-primary)</span>;
<span class="hl-prop">padding</span>: <span class="hl-number">0.5</span><span class="hl-unit">rem</span>;</code></pre>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <pre class="code-preview code-preview--flush inline-size-full"><code><span class="hl-prop">color</span>: <span class="hl-value">var(--oc-primary)</span>;
    <span class="hl-prop">padding</span>: <span class="hl-number">0.5</span><span class="hl-unit">rem</span>;</code></pre>
    """
}
```

### In your own project

Load the stylesheet and wrap tokens in the same spans; escape `<` and `>` inside the code.

```html
<link rel="stylesheet" href="node_modules/@birdycom/omniaui/dist/code-block.css">

<pre class="code-preview"><code><span class="hl-tag">&lt;h1&gt;</span>Headline<span class="hl-tag">&lt;/h1&gt;</span></code></pre>
```

## Reference

Styles live in `packages/ui/src/code-block.css`. The block always uses the dark syntax theme (`color-scheme: dark`), also on light pages.

| Class / variable | Description |
| --- | --- |
| `.oc-code-block` | Wrapper: gutter and code side by side, border and radius. |
| `.oc-code-block__gutter` | A `<pre>` with the line numbers (`aria-hidden`). |
| `pre.code-preview` | The code itself: monospace, keeps spaces and line breaks, scrolls sideways. |
| `.hl-tag`, `.hl-attr`, `.hl-string`, `.hl-comment` | HTML tokens. |
| `.hl-prop`, `.hl-value`, `.hl-number`, `.hl-unit` | CSS tokens. |
| `.hl-keyword`, `.hl-variable`, `.hl-function`, `.hl-operator` | Script tokens (JS, PHP, Python). |
| `--oc-syntax-*` | The theme colors (`--oc-syntax-bg`, `-fg`, `-tag`, `-string`, …), from Omnia palette tokens. |
| `--oc-code-block-tab-size` | Tab width (default 2). |

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/code.json` (also in the npm package).

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`tab-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/tab-size) | ✓ 21 | ✓ 79 | ✓ 91 (earlier ◐ -moz- 4) | ✓ 7 | ✓ 15 | ✓ 25 | ✓ 91 (earlier ◐ -moz- 4) | ✓ 7 | ✓ 1.5 | ✓ 14 |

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
| `packages/ui/snippets/code.html` | Copy-paste markup |
