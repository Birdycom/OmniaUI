# Mode badge

Source: https://omniaui.eu/ui/components/mode-badge (version 0.19.10)

Shows at a glance whether something belongs to the test round, the live round, or both: a code, a link, a QR code, a set of settings. The colors are fixed (amber for test, green for live) and the same in the light and the dark theme, so they also read on a photo or a print. Pair it with the [accent card](./card.md#accent) and the [code plate](./code-plate.md). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/mode-badge.html`.

Three modes in three sizes (`--sm`, the default, `--lg`). The colors are the same in the light and the dark theme and are printed as they are, so a code on paper or on a photo still says which round it is for. Switch the theme of this page to compare.

#### Mode badge - test, live, both

HTML:

```html
<span class="oc-mode-badge oc-mode-badge--sm" data-mode="test">Test</span>
<span class="oc-mode-badge" data-mode="test">Test</span>
<span class="oc-mode-badge oc-mode-badge--lg" data-mode="test">Test</span>
<span class="oc-mode-badge oc-mode-badge--sm" data-mode="live">Live</span>
<span class="oc-mode-badge" data-mode="live">Live</span>
<span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
<span class="oc-mode-badge oc-mode-badge--sm" data-mode="both"><span>Test</span><span>Live</span></span>
<span class="oc-mode-badge" data-mode="both"><span>Test</span><span>Live</span></span>
<span class="oc-mode-badge oc-mode-badge--lg" data-mode="both"><span>Test</span><span>Live</span></span>
```

React:

```tsx
<ModeBadge mode="test" size="sm" />
<ModeBadge mode="live" />
<ModeBadge mode="both" size="lg" labels={{ test: "Test", live: "Live" }} />
```

Vue:

```vue
<OcModeBadge mode="test" size="sm" />
<OcModeBadge mode="live" />
<OcModeBadge mode="both" size="lg" :labels="{ test: 'Test', live: 'Live' }" />
```

Blade:

```blade
<x-oc::mode-badge mode="test" size="sm" />
<x-oc::mode-badge mode="live" />
<x-oc::mode-badge mode="both" size="lg" test="Test" live="Live" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ModeBadgeTestLiveBoth extends Component
{
    public function render()
    {
        return view('livewire.mode-badge-test-live-both');
    }
}

{{-- resources/views/livewire/mode-badge-test-live-both.blade.php --}}
<div>
    <x-oc::mode-badge mode="test" size="sm" />
    <x-oc::mode-badge mode="live" />
    <x-oc::mode-badge mode="both" size="lg" test="Test" live="Live" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-mode-badge oc-mode-badge--sm" data-mode="test">Test</span>
    <span class="oc-mode-badge" data-mode="test">Test</span>
    <span class="oc-mode-badge oc-mode-badge--lg" data-mode="test">Test</span>
    <span class="oc-mode-badge oc-mode-badge--sm" data-mode="live">Live</span>
    <span class="oc-mode-badge" data-mode="live">Live</span>
    <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
    <span class="oc-mode-badge oc-mode-badge--sm" data-mode="both"><span>Test</span><span>Live</span></span>
    <span class="oc-mode-badge" data-mode="both"><span>Test</span><span>Live</span></span>
    <span class="oc-mode-badge oc-mode-badge--lg" data-mode="both"><span>Test</span><span>Live</span></span>
    """
}
```

### In a line of text

The badge sits on the text line, so it can stand next to a status, a code or a link. Its text is a real word (translate it with `labels`), never only a color.

#### Mode badge - in a line of text

HTML:

```html
<div class="oc-card w-full max-inline-size-xl">
  <div class="oc-card-content grid gap-1">
    <div class="flex flex-wrap gap-1 align-items-center">Now running: <span class="oc-mode-badge" data-mode="test">Test</span> <span class="oc-text-muted">Round 2, started at 10:00</span></div>
    <div class="flex flex-wrap gap-1 align-items-center">Team code T-4821 works in: <span class="oc-mode-badge oc-mode-badge--sm" data-mode="test">Test</span></div>
    <div class="flex flex-wrap gap-1 align-items-center">Join link works in: <span class="oc-mode-badge oc-mode-badge--sm" data-mode="both"><span>Test</span><span>Live</span></span></div>
  </div>
</div>
```

React:

```tsx
<p>Now running: <ModeBadge mode="test" /> <span className="oc-text-muted">Round 2, started at 10:00</span></p>
<p>Team code T-4821 works in: <ModeBadge mode="test" size="sm" /></p>
<p>Join link works in: <ModeBadge mode="both" size="sm" /></p>
```

Vue:

```vue
<p>Now running: <OcModeBadge mode="test" /></p>
<p>Join link works in: <OcModeBadge mode="both" size="sm" /></p>
```

Blade:

```blade
<p>Now running: <x-oc::mode-badge mode="test" /></p>
<p>Join link works in: <x-oc::mode-badge mode="both" size="sm" /></p>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ModeBadgeInALineOfText extends Component
{
    public function render()
    {
        return view('livewire.mode-badge-in-a-line-of-text');
    }
}

{{-- resources/views/livewire/mode-badge-in-a-line-of-text.blade.php --}}
<div>
    <p>Now running: <x-oc::mode-badge mode="test" /></p>
    <p>Join link works in: <x-oc::mode-badge mode="both" size="sm" /></p>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card w-full max-inline-size-xl">
      <div class="oc-card-content grid gap-1">
        <div class="flex flex-wrap gap-1 align-items-center">Now running: <span class="oc-mode-badge" data-mode="test">Test</span> <span class="oc-text-muted">Round 2, started at 10:00</span></div>
        <div class="flex flex-wrap gap-1 align-items-center">Team code T-4821 works in: <span class="oc-mode-badge oc-mode-badge--sm" data-mode="test">Test</span></div>
        <div class="flex flex-wrap gap-1 align-items-center">Join link works in: <span class="oc-mode-badge oc-mode-badge--sm" data-mode="both"><span>Test</span><span>Live</span></span></div>
      </div>
    </div>
    """
}
```

### Your own mode colors

The two mode colors and the text on them are tokens: `--oc-mode-test`, `--oc-mode-live` and `--oc-mode-ink`. Set them on `:root` for the whole app, or on any parent for one part of it: the badges, the accent cards with `data-tone="test"` or `"live"` (border and band) and the caption of a [code plate](./code-plate.md) all follow. Here they are pink and cyan for the part inside the frame only. Keep the ink above 4.5:1 on both colors.

#### Mode badge - your own mode colors

HTML:

```html
<div class="grid gap-2 w-full max-w-xl" style="--oc-mode-test: var(--color-pink-20); --oc-mode-live: var(--color-skycyan-20); --oc-mode-ink: var(--color-duskblue-90)">
  <div class="flex flex-wrap gap-1 align-items-center"><span class="oc-mode-badge" data-mode="test">Test</span> <span class="oc-mode-badge" data-mode="live">Live</span> <span class="oc-mode-badge" data-mode="both"><span>Test</span><span>Live</span></span></div>
  <article class="oc-card oc-card--accent" data-tone="live">
    <div class="oc-card-band">
      <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
      <p class="oc-card-band__title">Codes for the live round<small>For the players on the day itself.</small></p>
    </div>
    <div class="oc-card-content">Team codes start with L. Hand them out on the day.</div>
  </article>
</div>

<!-- or for the whole app, in your CSS -->
<style>
  :root { --oc-mode-test: var(--color-pink-20); --oc-mode-live: var(--color-skycyan-20); }
</style>
```

React:

```tsx
<div style={{ "--oc-mode-test": "var(--color-pink-20)", "--oc-mode-live": "var(--color-skycyan-20)" } as React.CSSProperties}>
  <ModeBadge mode="test" /> <ModeBadge mode="live" /> <ModeBadge mode="both" />
  <Card accent="live">
    <CardBand start={<ModeBadge mode="live" size="lg" />} title="Codes for the live round" description="For the players on the day itself." />
    <CardContent>Team codes start with L. Hand them out on the day.</CardContent>
  </Card>
</div>
```

Vue:

```vue
<div style="--oc-mode-test: var(--color-pink-20); --oc-mode-live: var(--color-skycyan-20)">
  <OcModeBadge mode="test" /> <OcModeBadge mode="live" /> <OcModeBadge mode="both" />
  <OcCard accent="live">
    <template #band><OcCardBand title="Codes for the live round" description="For the players on the day itself."><template #start><OcModeBadge mode="live" size="lg" /></template></OcCardBand></template>
    Team codes start with L. Hand them out on the day.
  </OcCard>
</div>
```

Blade:

```blade
<div style="--oc-mode-test: var(--color-pink-20); --oc-mode-live: var(--color-skycyan-20)">
    <x-oc::mode-badge mode="test" /> <x-oc::mode-badge mode="live" /> <x-oc::mode-badge mode="both" />
    <x-oc::card accent="live">
        <x-slot:band><x-oc::card-band title="Codes for the live round" description="For the players on the day itself."><x-slot:start><x-oc::mode-badge mode="live" size="lg" /></x-slot:start></x-oc::card-band></x-slot:band>
        Team codes start with L. Hand them out on the day.
    </x-oc::card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ModeBadgeYourOwnModeColors extends Component
{
    public function render()
    {
        return view('livewire.mode-badge-your-own-mode-colors');
    }
}

{{-- resources/views/livewire/mode-badge-your-own-mode-colors.blade.php --}}
<div style="--oc-mode-test: var(--color-pink-20); --oc-mode-live: var(--color-skycyan-20)">
    <x-oc::mode-badge mode="test" /> <x-oc::mode-badge mode="live" /> <x-oc::mode-badge mode="both" />
    <x-oc::card accent="live">
        <x-slot:band><x-oc::card-band title="Codes for the live round" description="For the players on the day itself."><x-slot:start><x-oc::mode-badge mode="live" size="lg" /></x-slot:start></x-oc::card-band></x-slot:band>
        Team codes start with L. Hand them out on the day.
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-2 w-full max-w-xl" style="--oc-mode-test: var(--color-pink-20); --oc-mode-live: var(--color-skycyan-20); --oc-mode-ink: var(--color-duskblue-90)">
      <div class="flex flex-wrap gap-1 align-items-center"><span class="oc-mode-badge" data-mode="test">Test</span> <span class="oc-mode-badge" data-mode="live">Live</span> <span class="oc-mode-badge" data-mode="both"><span>Test</span><span>Live</span></span></div>
      <article class="oc-card oc-card--accent" data-tone="live">
        <div class="oc-card-band">
          <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
          <p class="oc-card-band__title">Codes for the live round<small>For the players on the day itself.</small></p>
        </div>
        <div class="oc-card-content">Team codes start with L. Hand them out on the day.</div>
      </article>
    </div>

    <!-- or for the whole app, in your CSS -->
    <style>
      :root { --oc-mode-test: var(--color-pink-20); --oc-mode-live: var(--color-skycyan-20); }
    </style>
    """
}
```

### Staging, offline and a frame around the app

Two more modes: `staging` (calm blue, `--oc-mode-staging`) and `offline` (gray, `--oc-mode-offline`). `.oc-env-frame` draws a line in the mode color around the whole viewport, so nobody mistakes the live app for a test: it is fixed above the page with `pointer-events: none`, so it never blocks a click, and it is left out of a print. In these cards it uses `--contained` (inside a container with `position: relative`). Say the mode in text too, with a badge: a color alone is not enough.

#### Mode badge - staging, offline and frame

HTML:

```html
<div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-48 align-items-stretch">
  <div class="oc-card oc-card--p-1.5 gap-0.5 grid grid-rows-auto-1fr justify-items-center align-items-start text-center relative block-size-full">
    <div class="oc-env-frame oc-env-frame--contained" data-mode="live" aria-hidden="true"></div>
    <span class="oc-mode-badge" data-mode="live">Live</span>
    <small>Frame around the app in live mode</small>
  </div>
  <div class="oc-card oc-card--p-1.5 gap-0.5 grid grid-rows-auto-1fr justify-items-center align-items-start text-center relative block-size-full">
    <div class="oc-env-frame oc-env-frame--contained" data-mode="staging" aria-hidden="true"></div>
    <span class="oc-mode-badge" data-mode="staging">Staging</span>
    <small>Acceptance environment</small>
  </div>
  <div class="oc-card oc-card--p-1.5 gap-0.5 grid grid-rows-auto-1fr justify-items-center align-items-start text-center relative block-size-full">
    <div class="oc-env-frame oc-env-frame--contained" data-mode="offline" aria-hidden="true"></div>
    <span class="oc-mode-badge" data-mode="offline">Offline</span>
    <small>The app works without a network</small>
  </div>
</div>

<!-- around the whole app (in the layout, once) -->
<div class="oc-env-frame" data-mode="live" aria-hidden="true"></div>
```

React:

```tsx
import { EnvFrame, ModeBadge } from "@birdycom/omniaui-react";

export function AppChrome({ mode }: { mode: "test" | "live" | "staging" | "offline" }) {
  return (
    <>
      <EnvFrame mode={mode} />
      <ModeBadge mode={mode} />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcEnvFrame, OcModeBadge } from "@birdycom/omniaui-vue";

defineProps<{ mode: "test" | "live" | "staging" | "offline" }>();
</script>

<template>
  <OcEnvFrame :mode="mode" />
  <OcModeBadge :mode="mode" />
</template>
```

Blade:

```blade
{{-- in the layout, once --}}
<x-oc::env-frame mode="staging" />
<x-oc::mode-badge mode="staging" />
<x-oc::mode-badge mode="offline" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class GameMode extends Component
{
    public string $mode = 'test';

    public function goLive(): void
    {
        $this->mode = 'live';
    }

    public function render()
    {
        return view('livewire.game-mode');
    }
}

{{-- resources/views/livewire/game-mode.blade.php --}}
<div>
    <x-oc::env-frame :mode="$mode" />
    <x-oc::mode-badge :mode="$mode" />
    <button type="button" class="oc-btn oc-btn--outline" wire:click="goLive">Go live</button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-48 align-items-stretch">
      <div class="oc-card oc-card--p-1.5 gap-0.5 grid grid-rows-auto-1fr justify-items-center align-items-start text-center relative block-size-full">
        <div class="oc-env-frame oc-env-frame--contained" data-mode="live" aria-hidden="true"></div>
        <span class="oc-mode-badge" data-mode="live">Live</span>
        <small>Frame around the app in live mode</small>
      </div>
      <div class="oc-card oc-card--p-1.5 gap-0.5 grid grid-rows-auto-1fr justify-items-center align-items-start text-center relative block-size-full">
        <div class="oc-env-frame oc-env-frame--contained" data-mode="staging" aria-hidden="true"></div>
        <span class="oc-mode-badge" data-mode="staging">Staging</span>
        <small>Acceptance environment</small>
      </div>
      <div class="oc-card oc-card--p-1.5 gap-0.5 grid grid-rows-auto-1fr justify-items-center align-items-start text-center relative block-size-full">
        <div class="oc-env-frame oc-env-frame--contained" data-mode="offline" aria-hidden="true"></div>
        <span class="oc-mode-badge" data-mode="offline">Offline</span>
        <small>The app works without a network</small>
      </div>
    </div>

    <!-- around the whole app (in the layout, once) -->
    <div class="oc-env-frame" data-mode="live" aria-hidden="true"></div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/app-mode-badge.css`. The mode colors are tokens: `--oc-mode-test`, `--oc-mode-live` and `--oc-mode-ink` (the dark text on both).

| Class / attribute | Description |
| --- | --- |
| `.oc-mode-badge[data-mode]` | The badge: `test` (amber), `live` (green), `both` (two child spans, each in its own color). Uppercase, bold, letter-spaced. |
| `[data-mode="staging"]` / `[data-mode="offline"]` | 0.18.0: a staging environment (`--oc-mode-staging`, cornflower blue) and an app that runs offline (`--oc-mode-offline`, light gray). |
| `.oc-env-frame[data-mode]` | 0.18.0: a line in the mode color around the viewport: fixed, `pointer-events: none`, hidden in print. `--oc-env-frame-width` (4px), `--oc-env-color`. `--contained`: inside a container with `position: relative`. Wrappers `EnvFrame`, `OcEnvFrame`, `<x-oc::env-frame>`. |
| `--sm` / `--lg` | Smaller (in a list of codes) or larger (in the band of an accent card) |
| `--oc-mode-test` / `--oc-mode-live` / `--oc-mode-ink` | The two mode colors (default `--color-orange-20` and `--color-green-10`) and the text on them (`--color-duskblue-90`); also used by `.oc-card--accent[data-tone="test\|live"]` and `.oc-code-plate[data-mode]`. Set them on `:root` or on any parent ([example](./mode-badge.md#tokens)) |
| `@media print` | `print-color-adjust: exact`: the colors are printed, not dropped |

### Accessibility

- The mode is a word in the badge, not only a color, so it reads without color vision and in forced colors (where the badge gets a border).
- The dark text on amber and on green is above 7:1.

## Framework wrappers

`mode` (`test`, `live`, `both`), `size` (`sm`, `md`, `lg`) and the words: `labels` in React and Vue, `test` / `live` in Blade.

```html
<!-- React -->
<ModeBadge mode="live" size="lg" labels={{ test: "Test", live: "Live" }} />
<!-- Vue -->
<OcModeBadge mode="both" size="sm" />
<!-- Laravel Blade -->
<x-oc::mode-badge mode="test" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/mode-badge.json` (also in the npm package).

### React

#### `<ModeBadge>`

`.oc-mode-badge`: TEST, LIVE, or TEST and LIVE side by side.

| Prop | Type | Description |
| --- | --- | --- |
| `mode` _required_ | `Mode` |  |
| `size` | `"sm" \| "md" \| "lg"` |  |
| `labels` | `{ test?: ReactNode; live?: ReactNode; staging?: ReactNode; offline?: ReactNode }` | Words for the parts (translate them): default { test: "Test", live: "Live", staging: "Staging", offline: "Offline" }. |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcEnvFrame>`

0.18.0: a colored line around the viewport in the mode color (test | live | staging | offline); pointer-events: none. contained: inside a container (position: relative) instead of the viewport. Say the mode in text too (OcModeBadge).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` _required_ | `'test' \| 'live' \| 'staging' \| 'offline'` | — |  |
| `contained` | `boolean` | — |  |

#### `<OcModeBadge>`

Test / live at a glance in fixed colors. Props: mode (test | live | both | staging | offline (0.18.0)), size (sm | md | lg), labels (translations).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` _required_ | `'test' \| 'live' \| 'both' \| 'staging' \| 'offline'` | — |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `labels` | `{ test?: string; live?: string; staging?: string; offline?: string }` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::env-frame>`

| Prop | Default |
| --- | --- |
| `mode` | `'test'` |
| `contained` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`print-color-adjust`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust) | ✓ 136 (earlier ◐ -webkit- 17) | ✓ 136 (earlier ◐ -webkit- 79) | ✓ 97 (earlier ◐ 48) | ✓ 15.4 (earlier ◐ -webkit- 6) | ✓ 121 (earlier ◐ -webkit- 15) | ✓ 136 (earlier ◐ -webkit- 18) | ✓ 97 (earlier ◐ 48) | ✓ 15.4 (earlier ◐ -webkit- 6) | ✓ 29.0 (earlier ◐ -webkit- 1.0) | ✓ 90 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: print-color-adjust](https://developer.mozilla.org/en-US/docs/Web/CSS/print-color-adjust).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-mode-badge.css` | Styles (mode badge, accent card, code plate) |
| `packages/ui/snippets/mode-badge.html` | Copy-paste markup |
| `packages/react/src/components/ModeBadge.tsx / packages/vue/src/components/OcModeBadge.vue` | Wrappers |
| `resources/views/components/mode-badge.blade.php` | Laravel: `<x-oc::mode-badge>` |

### Related pages

[Card: accent band](./card.md#accent) · [Code plate](./code-plate.md) · [Badge](./badge.md)
