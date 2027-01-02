# Scroll area

Source: https://omniaui.eu/ui/components/scroll-area (version 0.19.10)

A bounded region that scrolls, with a thin themed scrollbar. `.oc-scroll-area` is the panel; the older `.oc-scrollbar` utilities style the scrollbar on any element. Optional edge shadows show where more content is hiding. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/scroll-area.html`. Scroll inside the panels, or Tab into them and use the arrow keys.

### As a React component

#### Scroll area

HTML:

```html
<div class="oc-scroll-area oc-scroll-area--shadows inline-size-cap-20 oc-scroll-area--max-11" tabindex="0" role="region" aria-label="Release notes">
  <h4 class="mh-0 mb-0.5 mt-0">Release notes</h4>
  <p>Version 0.9.0 – light-dark() tokens for every component.</p>
  <p>Version 0.8.0 – sheet, popover and command on native dialog and popover.</p>
  <p>Version 0.6.0 – toast with CSS auto-dismiss.</p>
  <p>Version 0.6.0 – segmented control and stepper.</p>
  <p>Version 0.5.0 – otp input, tag input and copy field.</p>
  <p>Version 0.4.0 – sidebar with icon-only mode.</p>
  <p>Version 0.3.0 – tabs, accordion on details.</p>
  <p>Version 0.2.0 – alerts and badges.</p>
</div>
```

React:

```tsx
import { ScrollArea } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <ScrollArea shadows label="Release notes" className="inline-size-cap-20 max-block-size-11">
      <h4 className="mh-0 mb-0.5 mt-0">Release notes</h4>
      <p>Version 0.9.0 – light-dark() tokens for every component.</p>
      <p>Version 0.8.0 – sheet, popover and command on native dialog and popover.</p>
      <p>Version 0.6.0 – toast with CSS auto-dismiss.</p>
      <p>Version 0.6.0 – segmented control and stepper.</p>
      <p>Version 0.5.0 – otp input, tag input and copy field.</p>
      <p>Version 0.4.0 – sidebar with icon-only mode.</p>
      <p>Version 0.3.0 – tabs, accordion on details.</p>
      <p>Version 0.2.0 – alerts and badges.</p>
    </ScrollArea>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcScrollArea } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcScrollArea shadows label="Release notes" class="inline-size-cap-20 oc-scroll-area--max-11">
    <h4 class="mh-0 mb-0.5 mt-0">Release notes</h4>
    <p>Version 0.9.0 – light-dark() tokens for every component.</p>
    <p>Version 0.8.0 – sheet, popover and command on native dialog and popover.</p>
    <p>Version 0.6.0 – toast with CSS auto-dismiss.</p>
    <p>Version 0.6.0 – segmented control and stepper.</p>
    <p>Version 0.5.0 – otp input, tag input and copy field.</p>
    <p>Version 0.4.0 – sidebar with icon-only mode.</p>
    <p>Version 0.3.0 – tabs, accordion on details.</p>
    <p>Version 0.2.0 – alerts and badges.</p>
  </OcScrollArea>
</template>
```

Blade:

```blade
<x-oc::scroll-area shadows label="Release notes" class="inline-size-cap-20 oc-scroll-area--max-11">
  <h4 class="mh-0 mb-0.5 mt-0">Release notes</h4>
  <p>Version 0.9.0 &ndash; light-dark() tokens for every component.</p>
  <p>Version 0.8.0 &ndash; sheet, popover and command on native dialog and popover.</p>
  <p>Version 0.6.0 &ndash; toast with CSS auto-dismiss.</p>
  <p>Version 0.6.0 &ndash; segmented control and stepper.</p>
  <p>Version 0.5.0 &ndash; otp input, tag input and copy field.</p>
  <p>Version 0.4.0 &ndash; sidebar with icon-only mode.</p>
  <p>Version 0.3.0 &ndash; tabs, accordion on details.</p>
  <p>Version 0.2.0 &ndash; alerts and badges.</p>
</x-oc::scroll-area>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ScrollArea extends Component
{
    public function render()
    {
        return view('livewire.scroll-area');
    }
}

{{-- resources/views/livewire/scroll-area.blade.php --}}
<x-oc::scroll-area shadows label="Release notes" class="inline-size-cap-20 oc-scroll-area--max-11">
  <h4 class="mh-0 mb-0.5 mt-0">Release notes</h4>
  <p>Version 0.9.0 &ndash; light-dark() tokens for every component.</p>
  <p>Version 0.8.0 &ndash; sheet, popover and command on native dialog and popover.</p>
  <p>Version 0.6.0 &ndash; toast with CSS auto-dismiss.</p>
  <p>Version 0.6.0 &ndash; segmented control and stepper.</p>
  <p>Version 0.5.0 &ndash; otp input, tag input and copy field.</p>
  <p>Version 0.4.0 &ndash; sidebar with icon-only mode.</p>
  <p>Version 0.3.0 &ndash; tabs, accordion on details.</p>
  <p>Version 0.2.0 &ndash; alerts and badges.</p>
</x-oc::scroll-area>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-scroll-area oc-scroll-area--shadows inline-size-cap-20 oc-scroll-area--max-11" tabindex="0" role="region" aria-label="Release notes">
      <h4 class="mh-0 mb-0.5 mt-0">Release notes</h4>
      <p>Version 0.9.0 – light-dark() tokens for every component.</p>
      <p>Version 0.8.0 – sheet, popover and command on native dialog and popover.</p>
      <p>Version 0.6.0 – toast with CSS auto-dismiss.</p>
      <p>Version 0.6.0 – segmented control and stepper.</p>
      <p>Version 0.5.0 – otp input, tag input and copy field.</p>
      <p>Version 0.4.0 – sidebar with icon-only mode.</p>
      <p>Version 0.3.0 – tabs, accordion on details.</p>
      <p>Version 0.2.0 – alerts and badges.</p>
    </div>
    """
}
```

### Horizontal

`--x` scrolls sideways and keeps the content on one line.

#### Scroll area - horizontal

HTML:

```html
<div class="oc-scroll-area oc-scroll-area--x inline-size-cap-22" tabindex="0" role="region" aria-label="Tags">
  <span class="oc-badge">design</span> <span class="oc-badge">tokens</span> <span class="oc-badge">dark mode</span> <span class="oc-badge">anchor positioning</span> <span class="oc-badge">popover</span> <span class="oc-badge">container queries</span> <span class="oc-badge">scroll snap</span> <span class="oc-badge">view transitions</span> <span class="oc-badge">oklch</span> <span class="oc-badge">light-dark</span> <span class="oc-badge">color-mix</span>
</div>
```

React:

```tsx
import { Badge, ScrollArea } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <ScrollArea horizontal label="Tags" className="inline-size-cap-22">
      <Badge>design</Badge> <Badge>tokens</Badge> <Badge>dark mode</Badge> <Badge>anchor positioning</Badge> <Badge>popover</Badge> <Badge>container queries</Badge> <Badge>scroll snap</Badge> <Badge>view transitions</Badge> <Badge>oklch</Badge> <Badge>light-dark</Badge> <Badge>color-mix</Badge>
    </ScrollArea>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcScrollArea } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcScrollArea horizontal label="Tags" class="inline-size-cap-22">
    <OcBadge>design</OcBadge> <OcBadge>tokens</OcBadge> <OcBadge>dark mode</OcBadge> <OcBadge>anchor positioning</OcBadge> <OcBadge>popover</OcBadge> <OcBadge>container queries</OcBadge> <OcBadge>scroll snap</OcBadge> <OcBadge>view transitions</OcBadge> <OcBadge>oklch</OcBadge> <OcBadge>light-dark</OcBadge> <OcBadge>color-mix</OcBadge>
  </OcScrollArea>
</template>
```

Blade:

```blade
<x-oc::scroll-area x label="Tags" class="inline-size-cap-22">
  <x-oc::badge>design</x-oc::badge> <x-oc::badge>tokens</x-oc::badge> <x-oc::badge>dark mode</x-oc::badge> <x-oc::badge>anchor positioning</x-oc::badge> <x-oc::badge>popover</x-oc::badge> <x-oc::badge>container queries</x-oc::badge> <x-oc::badge>scroll snap</x-oc::badge> <x-oc::badge>view transitions</x-oc::badge> <x-oc::badge>oklch</x-oc::badge> <x-oc::badge>light-dark</x-oc::badge> <x-oc::badge>color-mix</x-oc::badge>
</x-oc::scroll-area>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ScrollAreaHorizontal extends Component
{
    public function render()
    {
        return view('livewire.scroll-area-horizontal');
    }
}

{{-- resources/views/livewire/scroll-area-horizontal.blade.php --}}
<x-oc::scroll-area x label="Tags" class="inline-size-cap-22">
  <x-oc::badge>design</x-oc::badge> <x-oc::badge>tokens</x-oc::badge> <x-oc::badge>dark mode</x-oc::badge> <x-oc::badge>anchor positioning</x-oc::badge> <x-oc::badge>popover</x-oc::badge> <x-oc::badge>container queries</x-oc::badge> <x-oc::badge>scroll snap</x-oc::badge> <x-oc::badge>view transitions</x-oc::badge> <x-oc::badge>oklch</x-oc::badge> <x-oc::badge>light-dark</x-oc::badge> <x-oc::badge>color-mix</x-oc::badge>
</x-oc::scroll-area>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-scroll-area oc-scroll-area--x inline-size-cap-22" tabindex="0" role="region" aria-label="Tags">
      <span class="oc-badge">design</span> <span class="oc-badge">tokens</span> <span class="oc-badge">dark mode</span> <span class="oc-badge">anchor positioning</span> <span class="oc-badge">popover</span> <span class="oc-badge">container queries</span> <span class="oc-badge">scroll snap</span> <span class="oc-badge">view transitions</span> <span class="oc-badge">oklch</span> <span class="oc-badge">light-dark</span> <span class="oc-badge">color-mix</span>
    </div>
    """
}
```

### Scrollbar tokens

Four tokens restyle the bar of `.oc-scroll-area` and `.oc-scrollbar`: `--oc-scrollbar-thumb`, `--oc-scrollbar-thumb-hover`, `--oc-scrollbar-track` and `--oc-scrollbar-size` (the width in Chrome, Edge and Safari; Firefox keeps its thin bar). Set them on the element, a parent or `:root`. Without them the bar looks as it always did, in light and dark mode.

#### Scroll area - tokens

HTML:

```html
<div class="oc-scroll-area oc-scrollbar oc-scrollbar--primary inline-size-cap-20 oc-scroll-area--max-11" tabindex="0" role="region" aria-label="Activity">
  <p>Order 1 shipped</p>
  <p>Invoice 2 paid</p>
  <p>Customer 1 added</p>
  <p>Quote 3 sent</p>
  <p>Order 4 packed</p>
  <p>Invoice 5 overdue</p>
  <p>Customer 2 updated</p>
  <p>Order 6 returned</p>
</div>
```

React:

```tsx
import { ScrollArea } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <ScrollArea label="Activity" className="oc-scrollbar oc-scrollbar--primary inline-size-cap-20 oc-scroll-area--max-11">
      <p>Order 1 shipped</p>
      <p>Invoice 2 paid</p>
      <p>Customer 1 added</p>
      <p>Quote 3 sent</p>
      <p>Order 4 packed</p>
      <p>Invoice 5 overdue</p>
      <p>Customer 2 updated</p>
      <p>Order 6 returned</p>
    </ScrollArea>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcScrollArea } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcScrollArea label="Activity" class="oc-scrollbar oc-scrollbar--primary inline-size-cap-20 oc-scroll-area--max-11">
    <p>Order 1 shipped</p>
    <p>Invoice 2 paid</p>
    <p>Customer 1 added</p>
    <p>Quote 3 sent</p>
    <p>Order 4 packed</p>
    <p>Invoice 5 overdue</p>
    <p>Customer 2 updated</p>
    <p>Order 6 returned</p>
  </OcScrollArea>
</template>
```

Blade:

```blade
<x-oc::scroll-area class="oc-scrollbar oc-scrollbar--primary inline-size-cap-20 oc-scroll-area--max-11" label="Activity">
    <p>Order 1 shipped</p>
    <p>Invoice 2 paid</p>
    <p>Customer 1 added</p>
    <p>Quote 3 sent</p>
    <p>Order 4 packed</p>
    <p>Invoice 5 overdue</p>
    <p>Customer 2 updated</p>
    <p>Order 6 returned</p>
</x-oc::scroll-area>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ActivityList extends Component
{
    public function render()
    {
        return view('livewire.activity-list');
    }
}

{{-- resources/views/livewire/activity-list.blade.php --}}
<div>
    <x-oc::scroll-area class="oc-scrollbar oc-scrollbar--primary inline-size-cap-20 oc-scroll-area--max-11" label="Activity">
        <p>Order 1 shipped</p>
        <p>Invoice 2 paid</p>
        <p>Customer 1 added</p>
        <p>Quote 3 sent</p>
        <p>Order 4 packed</p>
        <p>Invoice 5 overdue</p>
        <p>Customer 2 updated</p>
        <p>Order 6 returned</p>
    </x-oc::scroll-area>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-scroll-area oc-scrollbar oc-scrollbar--primary inline-size-cap-20 oc-scroll-area--max-11" tabindex="0" role="region" aria-label="Activity">
      <p>Order 1 shipped</p>
      <p>Invoice 2 paid</p>
      <p>Customer 1 added</p>
      <p>Quote 3 sent</p>
      <p>Order 4 packed</p>
      <p>Invoice 5 overdue</p>
      <p>Customer 2 updated</p>
      <p>Order 6 returned</p>
    </div>
    """
}
```

### Bare scroll area

Only the scrolling, the themed scrollbar and the focus ring (`.oc-scroll-area--bare`): no padding, border, background or height cap. Size it with your layout, here `flex: 1` with `min-block-size: 0` inside a panel of your own.

#### Scroll area - bare

HTML:

```html
<div class="round-theme border border-solid border-border flex font-0.8 flex-column max-inline-size-sm block-size-10">
  <p class="m-0 pv-0.5 ph-0.7 font-semibold border-be-1 border-b-solid border-b-border">Activity</p>
  <div class="oc-scroll-area oc-scroll-area--bare flex-1 oc-scroll-area--py-0.5 oc-scroll-area--px-0.75 min-block-0" tabindex="0" role="region" aria-label="Activity">
    <p>Company 1 sent invoice 1.</p>
    <p>Customer 1 paid invoice 1.</p>
    <p>Customer 2 opened quote 2.</p>
    <p>Company 1 added product 3.</p>
    <p>Customer 3 signed contract 4.</p>
    <p>Customer 1 asked a question.</p>
  </div>
</div>
```

React:

```tsx
import { ScrollArea } from "@birdycom/omniaui-react";

const activity = ["Company 1 sent invoice 1.", "Customer 1 paid invoice 1.", "Customer 2 opened quote 2.", "Company 1 added product 3.", "Customer 3 signed contract 4.", "Customer 1 asked a question."];

export function Example() {
  return (
    <div className="round-theme border border-solid border-border flex font-0.8 flex-column max-inline-size-sm block-size-10">
      <p className="m-0 pv-0.5 ph-0.7 font-semibold border-be-1 border-b-solid border-b-border">Activity</p>
      <ScrollArea bare label="Activity" className="flex-1 pv-0.5 ph-0.7 min-block-0">
        {activity.map((line) => <p key={line}>{line}</p>)}
      </ScrollArea>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcScrollArea } from "@birdycom/omniaui-vue";

const activity = ["Company 1 sent invoice 1.", "Customer 1 paid invoice 1.", "Customer 2 opened quote 2.", "Company 1 added product 3.", "Customer 3 signed contract 4.", "Customer 1 asked a question."];
</script>

<template>
  <div class="round-theme border border-solid border-border flex font-0.8 flex-column max-inline-size-sm block-size-10">
    <p class="m-0 pv-0.5 ph-0.7 font-semibold border-be-1 border-b-solid border-b-border">Activity</p>
    <OcScrollArea bare label="Activity" class="flex-1 oc-scroll-area--py-0.5 oc-scroll-area--px-0.75 min-block-0">
      <p v-for="line in activity" :key="line">{{ line }}</p>
    </OcScrollArea>
  </div>
</template>
```

Blade:

```blade
<div class="round-theme border border-solid border-border flex font-0.8 flex-column max-inline-size-sm block-size-10">
    <p class="m-0 pv-0.5 ph-0.7 font-semibold border-be-1 border-b-solid border-b-border">Activity</p>
    <x-oc::scroll-area bare label="Activity" class="flex-1 oc-scroll-area--py-0.5 oc-scroll-area--px-0.75 min-block-0">
        @foreach ($activity as $line)
            <p>{{ $line }}</p>
        @endforeach
    </x-oc::scroll-area>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ScrollAreaBare extends Component
{
    /** @var list<string> */
    public array $activity = ['Company 1 sent invoice 1.', 'Customer 1 paid invoice 1.', 'Customer 2 opened quote 2.'];

    public function render()
    {
        return view('livewire.scroll-area-bare');
    }
}

{{-- resources/views/livewire/scroll-area-bare.blade.php --}}
<div>
    <div class="round-theme border border-solid border-border flex font-0.8 flex-column max-inline-size-sm block-size-10">
        <p class="m-0 pv-0.5 ph-0.7 font-semibold border-be-1 border-b-solid border-b-border">Activity</p>
        <x-oc::scroll-area bare label="Activity" class="flex-1 oc-scroll-area--py-0.5 oc-scroll-area--px-0.75 min-block-0" wire:poll.30s>
            @foreach ($activity as $line)
                <p wire:key="line-{{ $loop->index }}">{{ $line }}</p>
            @endforeach
        </x-oc::scroll-area>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="round-theme border border-solid border-border flex font-0.8 flex-column max-inline-size-sm block-size-10">
      <p class="m-0 pv-0.5 ph-0.7 font-semibold border-be-1 border-b-solid border-b-border">Activity</p>
      <div class="oc-scroll-area oc-scroll-area--bare flex-1 oc-scroll-area--py-0.5 oc-scroll-area--px-0.75 min-block-0" tabindex="0" role="region" aria-label="Activity">
        <p>Company 1 sent invoice 1.</p>
        <p>Customer 1 paid invoice 1.</p>
        <p>Customer 2 opened quote 2.</p>
        <p>Company 1 added product 3.</p>
        <p>Customer 3 signed contract 4.</p>
        <p>Customer 1 asked a question.</p>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components-extra.css` (extensions) and `components.css` (base). Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-scroll-area` | Bordered panel, scrolls on both axes. Set the limit with `max-block-size` or `block-size`. |
| `.oc-scroll-area--x` | Horizontal only, no wrapping. |
| `.oc-scroll-area--bare` | Only the scrolling, the themed scrollbar and the focus ring: no padding, border, background or height cap; size it with your layout. Wrappers: `bare` (Blade then leaves the edge shadows off unless `:shadows="true"`). |
| `.oc-scroll-area--shadows` | Edge shadows while content is hidden: local and scroll-attached gradients, so a shadow appears only at an edge with more content. |
| `.oc-scrollbar` | Thin themed scrollbar on any overflow element. |
| `--oc-scrollbar-thumb` / `-thumb-hover` / `-track` / `-size` | Restyle the bar of `.oc-scrollbar` and `.oc-scroll-area`. Defaults: `--oc-muted` (`.oc-scroll-area`: `--oc-border-strong`), `--oc-muted-foreground`, transparent, 8px (`--thin` 5px). |
| `tabindex="0"`, `role="region"`, `aria-label` | Make the region keyboard reachable and give it a name. Tab focuses it, then ↑ ↓ PageUp PageDown Home End scroll it. |

### Platform features used

| CSS feature | Role |
| --- | --- |
| `scrollbar-color` | Thumb and track colors from theme tokens; browsers without it keep their default scrollbar. |
| `scrollbar-width` | Thin scrollbar. |
| `background-attachment` | `local` vs `scroll` layers draw the edge shadows. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ScrollArea } from "@birdycom/omniaui-react";
<ScrollArea />
<!-- Vue -->
import { OcScrollArea } from "@birdycom/omniaui-vue";
<OcScrollArea />
<!-- Laravel Blade -->
<x-oc::scroll-area />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/scroll-area.json` (also in the npm package).

### React

#### `<ScrollArea>`

Bounded scroll region with a themed scrollbar: focusable, role="region" (`.oc-scroll-area`).

| Prop | Type | Description |
| --- | --- | --- |
| `horizontal` | `boolean` | Scroll sideways (`oc-scroll-area--x`). |
| `shadows` | `boolean` | Shadows at the edges that can still scroll (`oc-scroll-area--shadows`). |
| `bare` | `boolean` | 0.18.0: only the scrolling and the themed scrollbar, no padding, frame or height cap (`oc-scroll-area--bare`). |
| `label` | `string` | Accessible name (aria-label). |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcScrollArea>`

Bounded scroll region (focusable, role=region) with themed scrollbar. `label` = aria-label. Classes: .oc-scroll-area(--x/--shadows/--bare) bare (0.18.0): only the scrolling and the themed scrollbar, no padding, frame or height cap.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `horizontal` | `boolean` | — |  |
| `shadows` | `boolean` | — |  |
| `bare` | `boolean` | — |  |
| `label` | `string` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::scroll-area>`

| Prop | Default |
| --- | --- |
| `x` | `false` |
| `shadows` | `null` |
| `bare` | `false` |
| `label` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`max-block-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-block-size) | ✓ 57 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 44 | ✓ 57 | ✓ 41 | ✓ 12.2 | ✓ 5.0 | ✓ 43 |
| [`block-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size) | ✓ 57 (earlier ◐ 8) | ✓ 79 (earlier ◐ 79) | ✓ 41 | ✓ 12.1 (earlier ◐ 5.1) | ✓ 44 (earlier ◐ 15) | ✓ 57 (earlier ◐ 18) | ✓ 41 | ✓ 12.2 (earlier ◐ 5) | ✓ 7.0 (earlier ◐ 1.0) | ✓ 43 (earlier ◐ 14) |
| [`scrollbar-color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color) | ✓ 121 | ✓ 121 | ✓ 64 | ✓ 26.2 | ✓ 107 | ✓ 121 | ✓ 64 | ✓ 26.2 | ✓ 25.0 | ✓ 81 |
| [`scrollbar-width`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width) | ✓ 121 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 107 | ✓ 121 | ✓ 64 | ✓ 18.2 | ✓ 25.0 | ✓ 81 |
| [`background-attachment`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-attachment) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 10.1 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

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
| `packages/ui/snippets/scroll-area.html` | Copy-paste markup |
| `packages/react/src/components/ScrollArea.tsx` / `packages/vue/src/components/OcScrollArea.vue` | Wrappers |
| `resources/views/components/scroll-area.blade.php` | Laravel: `<x-oc::scroll-area>` |
