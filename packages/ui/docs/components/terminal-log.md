# Terminal log

Source: https://omniaui.eu/ui/components/terminal-log (version 0.19.10)

A console window for live output: traffic-light title bar, a "Live" status dot, time-stamped lines with colored levels and a prompt with a blinking cursor. It is always dark, in both themes, thanks to `color-scheme: dark`. The cursor stops blinking with reduced motion. [All components](../components.md).

## Examples

Plain HTML and CSS. Your app appends `.oc-terminal-log__line` elements; `role="log"` lets screen readers announce them.

#### Scan log

HTML:

```html
<div class="oc-terminal-log max-inline-size-40">
  <div class="oc-terminal-log__bar">
    <i></i><i></i><i></i>
    <span class="oc-terminal-log__title">scan — example.com</span>
    <span class="oc-terminal-log__status">Live</span>
  </div>
  <div class="oc-terminal-log__body" role="log" aria-live="polite" aria-label="Scan output" tabindex="0">
    <p class="oc-terminal-log__line oc-terminal-log__line--info"><time class="oc-terminal-log__time">09:41:02</time><span class="oc-terminal-log__level">info</span><span class="oc-terminal-log__msg">Starting scan of https://example.com</span></p>
    <p class="oc-terminal-log__line oc-terminal-log__line--debug"><time class="oc-terminal-log__time">09:41:02</time><span class="oc-terminal-log__level">debug</span><span class="oc-terminal-log__msg">Resolved 3 hosts, 14 paths queued</span></p>
    <p class="oc-terminal-log__line oc-terminal-log__line--success"><time class="oc-terminal-log__time">09:41:04</time><span class="oc-terminal-log__level">ok</span><span class="oc-terminal-log__msg">TLS certificate valid for 82 days</span></p>
    <p class="oc-terminal-log__line oc-terminal-log__line--warn"><time class="oc-terminal-log__time">09:41:06</time><span class="oc-terminal-log__level">warn</span><span class="oc-terminal-log__msg">Missing header: Content-Security-Policy</span></p>
    <p class="oc-terminal-log__line oc-terminal-log__line--error"><time class="oc-terminal-log__time">09:41:07</time><span class="oc-terminal-log__level">error</span><span class="oc-terminal-log__msg">/admin answered 200 without login</span></p>
    <p class="oc-terminal-log__prompt">waiting for next host</p>
  </div>
</div>
```

React:

```tsx
import { TerminalLog, type TerminalLogLine } from "@birdycom/omniaui-react";

const lines: TerminalLogLine[] = [
  { time: "09:41:02", level: "info", message: "Starting scan of https://example.com" },
  { time: "09:41:02", level: "debug", message: "Resolved 3 hosts, 14 paths queued" },
  { time: "09:41:04", level: "success", message: "TLS certificate valid for 82 days" },
  { time: "09:41:06", level: "warn", message: "Missing header: Content-Security-Policy" },
  { time: "09:41:07", level: "error", message: "/admin answered 200 without login" },
];

export function Example() {
  return (
    <TerminalLog
      title="scan — example.com"
      status="Live"
      lines={lines}
      prompt="waiting for next host"
      aria-label="Scan output"
      className="max-inline-size-40"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTerminalLog } from "@birdycom/omniaui-vue";

const lines = [
  { time: "09:41:02", level: "info", message: "Starting scan of https://example.com" },
  { time: "09:41:02", level: "debug", message: "Resolved 3 hosts, 14 paths queued" },
  { time: "09:41:04", level: "success", message: "TLS certificate valid for 82 days" },
  { time: "09:41:06", level: "warn", message: "Missing header: Content-Security-Policy" },
  { time: "09:41:07", level: "error", message: "/admin answered 200 without login" },
] as const;
</script>

<template>
  <OcTerminalLog
    title="scan — example.com"
    status="Live"
    :lines="[...lines]"
    prompt="waiting for next host"
    label="Scan output"
    class="max-inline-size-40"
  />
</template>
```

Blade:

```blade
<x-oc::terminal-log title="scan — example.com" status="Live" prompt="waiting for next host" label="Scan output" class="max-inline-size-40" :lines="[
    ['time' => '09:41:02', 'level' => 'info', 'message' => 'Starting scan of https://example.com'],
    ['time' => '09:41:02', 'level' => 'debug', 'message' => 'Resolved 3 hosts, 14 paths queued'],
    ['time' => '09:41:04', 'level' => 'success', 'message' => 'TLS certificate valid for 82 days'],
    ['time' => '09:41:06', 'level' => 'warn', 'message' => 'Missing header: Content-Security-Policy'],
    ['time' => '09:41:07', 'level' => 'error', 'message' => '/admin answered 200 without login'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TerminalLogScanLog extends Component
{
    public function render()
    {
        return view('livewire.terminal-log-scan-log');
    }
}

{{-- resources/views/livewire/terminal-log-scan-log.blade.php --}}
<div>
    <x-oc::terminal-log title="scan — example.com" status="Live" prompt="waiting for next host" label="Scan output" class="max-inline-size-40" :lines="[
        ['time' => '09:41:02', 'level' => 'info', 'message' => 'Starting scan of https://example.com'],
        ['time' => '09:41:02', 'level' => 'debug', 'message' => 'Resolved 3 hosts, 14 paths queued'],
        ['time' => '09:41:04', 'level' => 'success', 'message' => 'TLS certificate valid for 82 days'],
        ['time' => '09:41:06', 'level' => 'warn', 'message' => 'Missing header: Content-Security-Policy'],
        ['time' => '09:41:07', 'level' => 'error', 'message' => '/admin answered 200 without login'],
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-terminal-log max-inline-size-40">
      <div class="oc-terminal-log__bar">
        <i></i><i></i><i></i>
        <span class="oc-terminal-log__title">scan — example.com</span>
        <span class="oc-terminal-log__status">Live</span>
      </div>
      <div class="oc-terminal-log__body" role="log" aria-live="polite" aria-label="Scan output" tabindex="0">
        <p class="oc-terminal-log__line oc-terminal-log__line--info"><time class="oc-terminal-log__time">09:41:02</time><span class="oc-terminal-log__level">info</span><span class="oc-terminal-log__msg">Starting scan of https://example.com</span></p>
        <p class="oc-terminal-log__line oc-terminal-log__line--debug"><time class="oc-terminal-log__time">09:41:02</time><span class="oc-terminal-log__level">debug</span><span class="oc-terminal-log__msg">Resolved 3 hosts, 14 paths queued</span></p>
        <p class="oc-terminal-log__line oc-terminal-log__line--success"><time class="oc-terminal-log__time">09:41:04</time><span class="oc-terminal-log__level">ok</span><span class="oc-terminal-log__msg">TLS certificate valid for 82 days</span></p>
        <p class="oc-terminal-log__line oc-terminal-log__line--warn"><time class="oc-terminal-log__time">09:41:06</time><span class="oc-terminal-log__level">warn</span><span class="oc-terminal-log__msg">Missing header: Content-Security-Policy</span></p>
        <p class="oc-terminal-log__line oc-terminal-log__line--error"><time class="oc-terminal-log__time">09:41:07</time><span class="oc-terminal-log__level">error</span><span class="oc-terminal-log__msg">/admin answered 200 without login</span></p>
        <p class="oc-terminal-log__prompt">waiting for next host</p>
      </div>
    </div>
    """
}
```

### Without time stamps, fixed height

Leave out the `<time>`: the line drops to two columns by itself (`:has()`). `--oc-terminal-log-height` limits the height; the body scrolls.

#### Build output

HTML:

```html
<div class="oc-terminal-log max-inline-size-lg oc-terminal-log--h-9">
  <div class="oc-terminal-log__bar"><i></i><i></i><i></i><span class="oc-terminal-log__title">npm run build</span></div>
  <div class="oc-terminal-log__body" role="log" aria-label="Build output" tabindex="0">
    <p class="oc-terminal-log__line oc-terminal-log__line--info"><span class="oc-terminal-log__level">info</span><span class="oc-terminal-log__msg">Building 43 parts…</span></p>
    <p class="oc-terminal-log__line oc-terminal-log__line--success"><span class="oc-terminal-log__level">ok</span><span class="oc-terminal-log__msg">dist/components.css (212 kB)</span></p>
    <p class="oc-terminal-log__line oc-terminal-log__line--success"><span class="oc-terminal-log__level">ok</span><span class="oc-terminal-log__msg">dist/components.min.css (148 kB)</span></p>
    <p class="oc-terminal-log__line oc-terminal-log__line--warn"><span class="oc-terminal-log__level">warn</span><span class="oc-terminal-log__msg">2 snippets without a header comment</span></p>
    <p class="oc-terminal-log__line oc-terminal-log__line--success"><span class="oc-terminal-log__level">done</span><span class="oc-terminal-log__msg">Finished in 4.2 s</span></p>
    <p class="oc-terminal-log__prompt"></p>
  </div>
</div>
```

React:

```tsx
import { TerminalLog, type TerminalLogLine } from "@birdycom/omniaui-react";

const lines: TerminalLogLine[] = [
  { level: "info", message: "Building 43 parts…" },
  { level: "success", message: "dist/components.css (212 kB)" },
  { level: "success", message: "dist/components.min.css (148 kB)" },
  { level: "warn", message: "2 snippets without a header comment" },
  { level: "success", label: "done", message: "Finished in 4.2 s" },
];

export function Example() {
  return <TerminalLog title="npm run build" lines={lines} prompt height="9rem" aria-label="Build output" className="max-inline-size-lg" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTerminalLog } from "@birdycom/omniaui-vue";

const lines = [
  { level: "info", message: "Building 43 parts…" },
  { level: "success", message: "dist/components.css (212 kB)" },
  { level: "success", message: "dist/components.min.css (148 kB)" },
  { level: "warn", message: "2 snippets without a header comment" },
  { level: "success", label: "done", message: "Finished in 4.2 s" },
] as const;
</script>

<template>
  <OcTerminalLog title="npm run build" :lines="[...lines]" prompt height="9rem" label="Build output" class="max-inline-size-lg" />
</template>
```

Blade:

```blade
<x-oc::terminal-log title="npm run build" :prompt="true" height="9rem" label="Build output" class="max-inline-size-lg" :lines="[
    ['level' => 'info', 'message' => 'Building 43 parts…'],
    ['level' => 'success', 'message' => 'dist/components.css (212 kB)'],
    ['level' => 'success', 'message' => 'dist/components.min.css (148 kB)'],
    ['level' => 'warn', 'message' => '2 snippets without a header comment'],
    ['level' => 'success', 'label' => 'done', 'message' => 'Finished in 4.2 s'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TerminalLogBuildOutput extends Component
{
    public function render()
    {
        return view('livewire.terminal-log-build-output');
    }
}

{{-- resources/views/livewire/terminal-log-build-output.blade.php --}}
<div>
    <x-oc::terminal-log title="npm run build" :prompt="true" height="9rem" label="Build output" class="max-inline-size-lg" :lines="[
        ['level' => 'info', 'message' => 'Building 43 parts…'],
        ['level' => 'success', 'message' => 'dist/components.css (212 kB)'],
        ['level' => 'success', 'message' => 'dist/components.min.css (148 kB)'],
        ['level' => 'warn', 'message' => '2 snippets without a header comment'],
        ['level' => 'success', 'label' => 'done', 'message' => 'Finished in 4.2 s'],
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-terminal-log max-inline-size-lg oc-terminal-log--h-9">
      <div class="oc-terminal-log__bar"><i></i><i></i><i></i><span class="oc-terminal-log__title">npm run build</span></div>
      <div class="oc-terminal-log__body" role="log" aria-label="Build output" tabindex="0">
        <p class="oc-terminal-log__line oc-terminal-log__line--info"><span class="oc-terminal-log__level">info</span><span class="oc-terminal-log__msg">Building 43 parts…</span></p>
        <p class="oc-terminal-log__line oc-terminal-log__line--success"><span class="oc-terminal-log__level">ok</span><span class="oc-terminal-log__msg">dist/components.css (212 kB)</span></p>
        <p class="oc-terminal-log__line oc-terminal-log__line--success"><span class="oc-terminal-log__level">ok</span><span class="oc-terminal-log__msg">dist/components.min.css (148 kB)</span></p>
        <p class="oc-terminal-log__line oc-terminal-log__line--warn"><span class="oc-terminal-log__level">warn</span><span class="oc-terminal-log__msg">2 snippets without a header comment</span></p>
        <p class="oc-terminal-log__line oc-terminal-log__line--success"><span class="oc-terminal-log__level">done</span><span class="oc-terminal-log__msg">Finished in 4.2 s</span></p>
        <p class="oc-terminal-log__prompt"></p>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-terminal-log.css`. Background and level colors are palette tokens.

| Class / attribute | Description |
| --- | --- |
| `.oc-terminal-log` | Dark window frame |
| `.oc-terminal-log__bar / __title / __status` | Title bar: three `<i>` dots, title, pulsing "Live" dot |
| `.oc-terminal-log__body` | Scrolling monospace area (`role="log"`) |
| `.oc-terminal-log__line` | Time \| level \| message |
| `--info / --success / --warn / --error / --debug` | Level modifiers on a line |
| `.oc-terminal-log__time / __level / __msg` | Parts of a line |
| `.oc-terminal-log__prompt` | "$ " prompt with a blinking block cursor |
| `--oc-terminal-log-height` | Max height of the body (default 18rem) |

### Accessibility and keyboard

- `role="log"`(with`aria-live="polite"`) makes screen readers read new lines without stealing focus. Use it only for output that really streams.
- The level is real text ("warn", "error"), not only a color, so the meaning survives for color-blind users and screen readers.
- `tabindex="0"`on the body lets keyboard users scroll a long log with the arrow keys.
- The traffic lights are decorative`<i>`elements without content.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { TerminalLog } from "@birdycom/omniaui-react";
<TerminalLog />
<!-- Vue -->
import { OcTerminalLog } from "@birdycom/omniaui-vue";
<OcTerminalLog />
<!-- Laravel Blade -->
<x-oc::terminal-log />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/terminal-log.json` (also in the npm package).

### React

#### `<TerminalLog>`

`.oc-terminal-log`: dark console window.

| Prop | Type | Description |
| --- | --- | --- |
| `lines` _required_ | `TerminalLogLine[]` |  |
| `title` | `ReactNode` |  |
| `status` | `ReactNode` | Text next to the pulsing dot ("Live"). No dot when empty. |
| `prompt` | `ReactNode \| true` | Prompt line with a blinking cursor. `true` = empty prompt. |
| `height` | `string` | Max height of the body, e.g. "12rem". |
| `autoScroll` | `boolean` | Keep the newest line in view. Default true. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title">`.

### Vue

#### `<OcTerminalLog>`

Dark console window (same markup as snippets/terminal-log.html). Props: lines ({ level: info|success|warn|error|debug, message, time?, label? }[]), title, status ("Live" + pulsing dot), prompt (text, or true for an empty prompt with cursor), height (max body height), autoScroll (default true), label. Classes: .oc-terminal-log, __bar, __title, __status, __body, __line(--info/--success/--warn/--error/--debug), __time, __level, __msg, __prompt

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` _required_ | `{ level: 'info' \| 'success' \| 'warn' \| 'error' \| 'debug'; message: string; time?: string; label?: string }[]` | — |  |
| `title` | `string` | — |  |
| `status` | `string` | — |  |
| `prompt` | `string \| boolean` | `false` |  |
| `height` | `string` | — |  |
| `autoScroll` | `boolean` | `true` |  |
| `label` | `string` | `'Log output'` |  |

### Blade

#### `<x-oc::terminal-log>`

| Prop | Default |
| --- | --- |
| `lines` | `[]` |
| `title` | `null` |
| `status` | `null` |
| `prompt` | `false` |
| `height` | `null` |
| `label` | `'Log output'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`@keyframes`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes) | ✓ 43 (earlier ◐ -webkit- 1) | ✓ 12 | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 30 (earlier ◐ -webkit- 15) | ✓ 43 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 4) | ✓ 4.0 (earlier ◐ -webkit- 1.0) | ✓ 30 (earlier ◐ -webkit- 14) |
| [`@media prefers-reduced-motion`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) | ✓ 74 | ✓ 79 | ✓ 63 | ✓ 10.1 | ✓ 62 | ✓ 74 | ✓ 64 | ✓ 10.3 | ✓ 11.0 | ✓ 53 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: ARIA log role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/log_role), [MDN: color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-terminal-log.css` | Styles |
| `packages/ui/snippets/terminal-log.html` | Markup |
| `packages/react/src/components/TerminalLog.tsx` · `packages/vue/src/components/OcTerminalLog.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/terminal-log.blade.php` | `<x-oc::terminal-log>` |
