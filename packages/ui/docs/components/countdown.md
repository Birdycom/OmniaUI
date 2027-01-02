# Countdown

Source: https://omniaui.eu/ui/components/countdown (version 0.19.11)

The time left for a task, a round of a game or a reservation. Inline next to a title, as a small pill in a header, or in large digits on a screen people look at from a distance, with an optional bar that shrinks. It turns orange when little time is left and red at zero, and it is a `role="timer"`, so a screen reader does not read every second. [All components](../components.md).

## Examples

The clocks below really run (the small script `oc-countdown.js`). The pill starts in its orange "low" state; the bar shrinks every second.

### Inline, pill and bar

#### Countdown

HTML:

```html
<div class="gap-1.5 grid inline-size-full align-items-center grid-cols-fit-56 justify-items-start">
  <div class="oc-countdown" role="timer" aria-label="Time left" data-oc-countdown data-oc-countdown-seconds="300">
    <span class="oc-countdown-label">Time left</span>
    <b class="oc-countdown-time">5:00</b>
  </div>
  <div class="oc-countdown oc-countdown--pill" role="timer" aria-label="Round ends in" data-oc-countdown data-oc-countdown-seconds="75" data-oc-countdown-total="300" data-oc-countdown-low="90">
    <span class="oc-countdown-label">Round ends in</span>
    <b class="oc-countdown-time">1:15</b>
  </div>
  <div class="oc-countdown oc-countdown--bar inline-size-full" role="timer" aria-label="Answer within" data-oc-countdown data-oc-countdown-seconds="45" data-oc-countdown-total="120">
    <span class="oc-countdown-label">Answer within</span>
    <b class="oc-countdown-time">0:45</b>
  </div>
</div>
<script type="module" src="/js/oc-countdown.js"></script>
```

React:

```tsx
<Countdown seconds={300} />
<Countdown variant="pill" until={round.endsAt} total={300} low={90} label="Round ends in" />
<Countdown bar seconds={45} total={120} label="Answer within" onEnd={submit} />
```

Vue:

```vue
<OcCountdown :seconds="300" />
<OcCountdown variant="pill" :until="round.endsAt" :total="300" :low="90" label="Round ends in" />
<OcCountdown bar :seconds="45" :total="120" label="Answer within" @end="submit" />
```

Blade:

```blade
<x-oc::countdown :seconds="300" />
<x-oc::countdown variant="pill" :until="$round->ends_at" :total="300" :low="90" label="Round ends in" />
{{-- + <script type="module" src="/js/oc-countdown.js"></script> --}}
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class QuizTimers extends Component
{
    public int $roundSeconds = 75;

    public bool $timeUp = false;

    public function timeUp(): void
    {
        $this->timeUp = true;
        // close the round, save the answers …
    }

    public function render()
    {
        return view('livewire.quiz-timers');
    }
}

{{-- resources/views/livewire/quiz-timers.blade.php --}}
<div class="gap-1.5 grid inline-size-full align-items-center grid-cols-fit-56 justify-items-start">
    {{-- oc-countdown.js ticks in the browser (wire:ignore) and fires oc-countdown-end at zero --}}
    <x-oc::countdown wire:ignore :seconds="300" />
    <x-oc::countdown wire:ignore variant="pill" :seconds="$roundSeconds" :total="300" :low="90" label="Round ends in" x-on:oc-countdown-end="$wire.timeUp()" />
    <x-oc::countdown wire:ignore bar :seconds="45" :total="120" label="Answer within" class="inline-size-full" />
    @if ($timeUp)
        <p role="status">Time is up.</p>
    @endif
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.5 grid inline-size-full align-items-center grid-cols-fit-56 justify-items-start">
      <div class="oc-countdown" role="timer" aria-label="Time left" data-oc-countdown data-oc-countdown-seconds="300">
        <span class="oc-countdown-label">Time left</span>
        <b class="oc-countdown-time">5:00</b>
      </div>
      <div class="oc-countdown oc-countdown--pill" role="timer" aria-label="Round ends in" data-oc-countdown data-oc-countdown-seconds="75" data-oc-countdown-total="300" data-oc-countdown-low="90">
        <span class="oc-countdown-label">Round ends in</span>
        <b class="oc-countdown-time">1:15</b>
      </div>
      <div class="oc-countdown oc-countdown--bar inline-size-full" role="timer" aria-label="Answer within" data-oc-countdown data-oc-countdown-seconds="45" data-oc-countdown-total="120">
        <span class="oc-countdown-label">Answer within</span>
        <b class="oc-countdown-time">0:45</b>
      </div>
    </div>
    <script type="module" src="/js/oc-countdown.js"></script>
    """
}
```

### Large digits

For a screen on a wall or a laptop at a desk: `--display` puts the time in large digits, here with the bar under it.

#### Countdown - large digits

HTML:

```html
<div class="grid inline-size-full justify-items-center">
  <div class="oc-countdown oc-countdown--display oc-countdown--bar inline-size-cap-22" role="timer" aria-label="Until the finish" data-oc-countdown data-oc-countdown-seconds="1800" data-oc-countdown-total="3600">
    <span class="oc-countdown-label">Until the finish</span>
    <b class="oc-countdown-time">30:00</b>
  </div>
</div>
```

React:

```tsx
import { Countdown } from "@birdycom/omniaui-react";

export function Example({ onFinish }: { onFinish: () => void }) {
  return (
    <div className="grid inline-size-full justify-items-center">
      <Countdown variant="display" bar seconds={1800} total={3600} label="Until the finish" className="inline-size-cap-22" onEnd={onFinish} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCountdown } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ finish: [] }>()
</script>

<template>
  <div class="grid inline-size-full justify-items-center">
    <OcCountdown variant="display" bar :seconds="1800" :total="3600" label="Until the finish" class="inline-size-cap-22" @end="emit('finish')" />
  </div>
</template>
```

Blade:

```blade
<div class="grid inline-size-full justify-items-center">
    <x-oc::countdown variant="display" bar :seconds="1800" :total="3600" label="Until the finish" class="inline-size-cap-22" />
</div>
<script type="module" src="/js/oc-countdown.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FinishCountdown extends Component
{
    public function finish(): void
    {
        // the time is up: close the race …
    }

    public function render()
    {
        return view('livewire.finish-countdown');
    }
}

{{-- resources/views/livewire/finish-countdown.blade.php --}}
<div class="grid inline-size-full justify-items-center">
    {{-- oc-countdown.js (loaded once in the layout) ticks in the browser and fires oc-countdown-end at zero --}}
    <x-oc::countdown wire:ignore variant="display" bar :seconds="1800" :total="3600" label="Until the finish" class="inline-size-cap-22" x-on:oc-countdown-end="$wire.finish()" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid inline-size-full justify-items-center">
      <div class="oc-countdown oc-countdown--display oc-countdown--bar inline-size-cap-22" role="timer" aria-label="Until the finish" data-oc-countdown data-oc-countdown-seconds="1800" data-oc-countdown-total="3600">
        <span class="oc-countdown-label">Until the finish</span>
        <b class="oc-countdown-time">30:00</b>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/app-countdown.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-countdown[role=timer]` | The countdown: `.oc-countdown-label` and `.oc-countdown-time`. Give it an `aria-label`. |
| `--pill / --display / --bar` | A small tinted pill, large digits, a bar that shrinks (`--oc-countdown-left`, 1 to 0) |
| `[data-state=low\|done]` | Orange when little time is left, red at zero |
| `[data-oc-countdown]` | Turns on `oc-countdown.js`: `data-oc-countdown-end` (ISO or ms) or `-seconds`, `-total` (for the bar), `-low` (seconds; default 20% of the total, at most 60). Event: `oc-countdown-end`. |

## Framework wrappers

`until` (an end time) or `seconds` (from when it appears), `total`, `low`, `label`, `variant` (`inline`, `pill`, `display`), `bar`, `paused`; React `onEnd`, Vue `@end`. Blade renders the time and needs `oc-countdown.js` to tick. `formatCountdown(seconds)` gives "1:30" or "1:02:05".

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/countdown.json` (also in the npm package).

### React

#### `<Countdown>`

`.oc-countdown`: time left, ticking every 250ms; `data-state` low / done; `onEnd` once at zero.

| Prop | Type | Description |
| --- | --- | --- |
| `until` | `Date \| string \| number` | End time (a Date, an ISO string or a timestamp in ms). |
| `seconds` | `number` | Or a duration in seconds, counted from when the component appears. |
| `total` | `number` | Full time in seconds, for the bar (default: the time left at the start). |
| `low` | `number` | Seconds from which it turns orange (default: 20% of the total, at most 60). |
| `label` | `ReactNode` | Text before the time, also the accessible name ("Time left"). |
| `variant` | `"inline" \| "pill" \| "display"` |  |
| `bar` | `boolean` | A bar under the time that shrinks from full to empty. |
| `paused` | `boolean` | Stop the clock (the time stays). |
| `onEnd` | `() => void` |  |
| `format` | `(secondsLeft: number) => string` | Your own text for the time. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "children">`.

### Vue

#### `<OcCountdown>`

Time left (.oc-countdown): inline, a pill or large digits (variant), optionally with a shrinking bar. `until` (Date, ISO string or ms) or `seconds` from mount; `total` for the bar, `low` for the orange state. role="timer". Emits `end` once at zero.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `until` | `Date \| string \| number` | — |  |
| `seconds` | `number` | — |  |
| `total` | `number` | — |  |
| `low` | `number` | — |  |
| `label` | `string` | `'Time left'` |  |
| `variant` | `'inline' \| 'pill' \| 'display'` | `'inline'` |  |
| `bar` | `boolean` | — |  |
| `paused` | `boolean` | — |  |

| Event | Arguments |
| --- | --- |
| `end` | — |

### Blade

#### `<x-oc::countdown>`

| Prop | Default |
| --- | --- |
| `until` | `null` |
| `seconds` | `null` |
| `total` | `null` |
| `low` | `null` |
| `label` | `'Time left'` |
| `variant` | `'inline'` |
| `bar` | `false` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-countdown-end` | countdown |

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

See [MDN: ARIA timer role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/timer_role).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-countdown.css` | Styles |
| `packages/ui/src/countdown.js` | Ticking (`formatCountdown`, `bindCountdown`, `initCountdown`) |
| `packages/ui/snippets/countdown.html` | Copy-paste markup |
| `packages/react/src/components/Countdown.tsx / packages/vue/src/components/OcCountdown.vue` | Wrappers |
