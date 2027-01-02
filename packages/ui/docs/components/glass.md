# Glass

Source: https://omniaui.eu/ui/components/glass (version 0.19.10)

See-through surfaces in the "liquid glass" style: a see-through sheet with light inside its edge and a soft shadow, and lighter panels inside it. In Chrome and Edge the small script `oc-glass-lens.js` turns it into a real lens: the backdrop stays sharp and bends along the edge; other browsers show frosted glass. For a widget or a floating panel over a photo or a gradient, and for a desktop window (Electron, Tauri) with Windows acrylic or macOS vibrancy behind a transparent page. Cards inside a sheet turn into glass panels by themselves. With "reduce transparency" switched on, the surfaces turn solid. [All components](../components.md).

## Examples

The lens over a landscape, then a usage widget over a photo: the sheet, a panel with a meter, a card, a hairline. The backdrop stays recognisable through the glass. This page loads `oc-glass-lens.js`.

### Lens over a landscape

**Tip: drag the glass card with your mouse or finger (or focus it and use the arrow keys) to see the effect.** With `oc-glass-lens.js` on the page, Chrome and Edge show real liquid glass: the backdrop stays sharp in the middle and bends along the edge, as through a thick piece of glass. Drag the card over the landscape (with the mouse, a finger, or focus it and use the arrow keys) and watch the horizon and the sun bend at its edge. Firefox and Safari show frosted glass instead. See [Lens](./glass.md#lens) for how it works.

#### Glass - lens

HTML:

```html
<div class="oc-glass-stage oc-glass-stage--landscape relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-26">
  <div class="oc-glass p-1 grid gap-0.5 w-full max-inline-size-xs m-block-start-4" data-oc-glass-drag="">
    <div class="flex align-items-center justify-between gap-0.5"><strong>City 1</strong><span class="font-0.8">Today</span></div>
    <div class="flex align-items-center gap-0.5"><iconify-icon icon="mdi:weather-partly-cloudy" aria-hidden="true" class="oc-glass-icon--2"></iconify-icon><span class="font-semibold font-2.5 lineheight-none">21°</span></div>
    <p class="m-0 font-0.8">Sunny spells, light wind from the west.</p>
  </div>
  <nav class="oc-glass-bar" aria-label="Weather"><a class="oc-glass-bar__item" href="#lens-demo" aria-current="page"><iconify-icon icon="mdi:weather-sunny" aria-hidden="true"></iconify-icon><span>Today</span></a><a class="oc-glass-bar__item" href="#lens-demo"><iconify-icon icon="mdi:calendar-week" aria-hidden="true"></iconify-icon><span>Week</span></a><a class="oc-glass-bar__item" href="#lens-demo"><iconify-icon icon="mdi:map-outline" aria-hidden="true"></iconify-icon><span>Map</span></a></nav>
</div>
```

React:

```tsx
import { Glass, GlassBar, Webicon } from "@birdycom/omniaui-react";
// Glass and GlassBar load the lens themselves (lens={false} switches it off); draggable: move the card with mouse, finger or arrow keys.

const tabs = [
  { label: "Today", icon: "mdi:weather-sunny", href: "#today", current: true },
  { label: "Week", icon: "mdi:calendar-week", href: "#week" },
  { label: "Map", icon: "mdi:map-outline", href: "#map" },
];

export function Example() {
  return (
    <div className="oc-glass-stage oc-glass-stage--landscape relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-26">
      <Glass draggable className="p-1 grid gap-0.5 w-full max-inline-size-xs m-block-start-4">
        <div className="flex align-items-center justify-between gap-0.5"><strong>City 1</strong><span className="font-0.8">Today</span></div>
        <div className="flex align-items-center gap-0.5">
          <Webicon name="mdi:weather-partly-cloudy" size="xl" />
          <span className="font-semibold font-2.5 lineheight-none">21°</span>
        </div>
        <p className="m-0 font-0.8">Sunny spells, light wind from the west.</p>
      </Glass>
      <GlassBar label="Weather" items={tabs} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
// OcGlass and OcGlassBar load the lens themselves (:lens="false" switches it off); draggable: move the card with mouse, finger or arrow keys.
import { OcGlass, OcGlassBar, OcWebicon } from '@birdycom/omniaui-vue'

const tabs = [
  { label: 'Today', href: '#today', current: true },
  { label: 'Week', href: '#week' },
  { label: 'Map', href: '#map' },
]
</script>

<template>
  <div class="oc-glass-stage oc-glass-stage--landscape relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-26">
    <OcGlass draggable class="p-1 grid gap-0.5 w-full max-inline-size-xs m-block-start-4">
      <div class="flex align-items-center justify-between gap-0.5"><strong>City 1</strong><span class="font-0.8">Today</span></div>
      <div class="flex align-items-center gap-0.5">
        <OcWebicon name="mdi:weather-partly-cloudy" size="xl" />
        <span class="font-semibold font-2.5 lineheight-none">21°</span>
      </div>
      <p class="m-0 font-0.8">Sunny spells, light wind from the west.</p>
    </OcGlass>
    <OcGlassBar label="Weather" :items="tabs">
      <template #icon-0><OcWebicon name="mdi:weather-sunny" /></template>
      <template #icon-1><OcWebicon name="mdi:calendar-week" /></template>
      <template #icon-2><OcWebicon name="mdi:map-outline" /></template>
    </OcGlassBar>
  </div>
</template>
```

Blade:

```blade
{{-- Once in the layout (the lens and the drag): npx omniaui copy-js glass-lens, then --}}
{{-- <script type="module" src="/js/oc-glass-lens.js"></script> --}}
<div class="oc-glass-stage oc-glass-stage--landscape relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-26">
    <x-oc::glass draggable class="p-1 grid gap-0.5 w-full max-inline-size-xs m-block-start-4">
        <div class="flex align-items-center justify-between gap-0.5"><strong>City 1</strong><span class="font-0.8">Today</span></div>
        <div class="flex align-items-center gap-0.5">
            <x-oc::webicon name="mdi:weather-partly-cloudy" size="xl" />
            <span class="font-semibold font-2.5 lineheight-none">21°</span>
        </div>
        <p class="m-0 font-0.8">Sunny spells, light wind from the west.</p>
    </x-oc::glass>
    <x-oc::glass-bar label="Weather" :items="[
        ['label' => 'Today', 'icon' => 'mdi:weather-sunny', 'href' => '#today', 'current' => true],
        ['label' => 'Week', 'icon' => 'mdi:calendar-week', 'href' => '#week'],
        ['label' => 'Map', 'icon' => 'mdi:map-outline', 'href' => '#map'],
    ]" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class WeatherCard extends Component
{
    public string $city = 'City 1';

    public int $temperature = 21;

    public string $tab = 'today';

    public function render()
    {
        return view('livewire.weather-card');
    }
}

{{-- resources/views/livewire/weather-card.blade.php --}}
{{-- oc-glass-lens.js (loaded once in the layout) sizes the lens and moves the card; wire:ignore.self keeps their attributes when Livewire morphs --}}
<div class="oc-glass-stage oc-glass-stage--landscape relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-26">
    <x-oc::glass wire:ignore.self draggable class="p-1 grid gap-0.5 w-full max-inline-size-xs m-block-start-4">
        <div class="flex align-items-center justify-between gap-0.5"><strong>{{ $city }}</strong><span class="font-0.8">Today</span></div>
        <div class="flex align-items-center gap-0.5">
            <x-oc::webicon name="mdi:weather-partly-cloudy" size="xl" />
            <span class="font-semibold font-2.5 lineheight-none">{{ $temperature }}°</span>
        </div>
        <p class="m-0 font-0.8">Sunny spells, light wind from the west.</p>
    </x-oc::glass>
    <x-oc::glass-bar wire:ignore.self label="Weather" :items="[
        ['label' => 'Today', 'icon' => 'mdi:weather-sunny', 'href' => '#today', 'current' => $tab === 'today'],
        ['label' => 'Week', 'icon' => 'mdi:calendar-week', 'href' => '#week', 'current' => $tab === 'week'],
        ['label' => 'Map', 'icon' => 'mdi:map-outline', 'href' => '#map', 'current' => $tab === 'map'],
    ]" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:calendar-week mdi:map-outline mdi:weather-partly-cloudy mdi:weather-sunny --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-glass-stage oc-glass-stage--landscape relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-26">
      <div class="oc-glass p-1 grid gap-0.5 w-full max-inline-size-xs m-block-start-4" data-oc-glass-drag="">
        <div class="flex align-items-center justify-between gap-0.5"><strong>City 1</strong><span class="font-0.8">Today</span></div>
        <div class="flex align-items-center gap-0.5"><span class="oc-glass-icon--2">${my_app.icons.webicon("mdi:weather-partly-cloudy")}</span><span class="font-semibold font-2.5 lineheight-none">21°</span></div>
        <p class="m-0 font-0.8">Sunny spells, light wind from the west.</p>
      </div>
      <nav class="oc-glass-bar" aria-label="Weather"><a class="oc-glass-bar__item" href="#lens-demo" aria-current="page">${my_app.icons.webicon("mdi:weather-sunny")}<span>Today</span></a><a class="oc-glass-bar__item" href="#lens-demo">${my_app.icons.webicon("mdi:calendar-week")}<span>Week</span></a><a class="oc-glass-bar__item" href="#lens-demo">${my_app.icons.webicon("mdi:map-outline")}<span>Map</span></a></nav>
    </div>
    """
}
```

### Glass over a photo

**Tip: drag the glass widget over the photo to see the effect.** A widget with a lot of small text over a busy photo: `--frost` keeps the text readable (4.5:1 or more wherever you drag it), the lens still bends the edge.

#### Glass over a photo

HTML:

```html
<div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-26">
  <img class="absolute inset-0 w-full h-full object-cover object-y-40" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools">
  <div class="oc-glass oc-glass--frost p-1 grid gap-0.7 w-full max-inline-size-22" data-oc-glass-drag="">
    <div class="flex align-items-center justify-between gap-0.5"><strong>Usage today</strong><span class="oc-badge oc-badge--outline">Pro plan</span></div>
    <div class="oc-glass-panel p-0.7 grid gap-0.5">
      <div class="flex justify-between font-0.8"><span>Session</span><span class="font-num-tabular">34%</span></div>
      <div class="oc-progress oc-progress--sm oc-progress--glow" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="Session usage, schedule 20 %"><span class="oc-progress-bar" style="--oc-progress-value: 34%"></span><span class="oc-progress-marker" style="--oc-progress-at: 20%"></span></div>
    </div>
    <article class="oc-card p-0.7">
      <p class="oc-status"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Agent working on the docs</span><span class="oc-status__meta">4:10</span></p>
    </article>
    <hr class="oc-glass-divider">
    <p class="m-0 font-0.8 text-muted-foreground">Resets at 18:00.</p>
  </div>
</div>
```

React:

```tsx
import { Badge, Card, Glass, GlassPanel, Progress, Status } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-26">
      <img className="absolute inset-0 w-full h-full object-cover object-y-40" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" />
      <Glass draggable className="oc-glass--frost p-1 grid gap-0.7 w-full max-inline-size-22">
        <div className="flex align-items-center justify-between gap-0.5"><strong>Usage today</strong><Badge variant="outline">Pro plan</Badge></div>
        <GlassPanel className="p-0.7 grid gap-0.5">
          <div className="flex justify-between font-0.8"><span>Session</span><span className="font-num-tabular">34%</span></div>
          <Progress value={34} size="sm" glow marker={20} aria-label="Session usage, schedule 20 %" />
        </GlassPanel>
        <Card className="p-0.7">
          <Status tone="working" meta="4:10">Agent working on the docs</Status>
        </Card>
        <hr className="oc-glass-divider" />
        <p className="m-0 font-0.8 text-muted-foreground">Resets at 18:00.</p>
      </Glass>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcCard, OcGlass, OcGlassPanel, OcProgress, OcStatus } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-26">
    <img class="absolute inset-0 w-full h-full object-cover object-y-40" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" />
    <OcGlass draggable class="oc-glass--frost p-1 grid gap-0.7 w-full max-inline-size-22">
      <div class="flex align-items-center justify-between gap-0.5"><strong>Usage today</strong><OcBadge variant="outline">Pro plan</OcBadge></div>
      <OcGlassPanel class="p-0.7 grid gap-0.5">
        <div class="flex justify-between font-0.8"><span>Session</span><span class="font-num-tabular">34%</span></div>
        <OcProgress :value="34" size="sm" glow :marker="20" label="Session usage, schedule 20 %" />
      </OcGlassPanel>
      <OcCard class="p-0.7">
        <OcStatus tone="working" meta="4:10">Agent working on the docs</OcStatus>
      </OcCard>
      <hr class="oc-glass-divider" />
      <p class="m-0 font-0.8 text-muted-foreground">Resets at 18:00.</p>
    </OcGlass>
  </div>
</template>
```

Blade:

```blade
{{-- /js/oc-glass-lens.js once in the layout (the lens and the drag) --}}
<div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-26">
    <img class="absolute inset-0 w-full h-full object-cover object-y-40" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools">
    <x-oc::glass draggable class="oc-glass--frost p-1 grid gap-0.7 w-full max-inline-size-22">
        <div class="flex align-items-center justify-between gap-0.5"><strong>Usage today</strong><x-oc::badge variant="outline">Pro plan</x-oc::badge></div>
        <x-oc::glass-panel class="p-0.7 grid gap-0.5">
            <div class="flex justify-between font-0.8"><span>Session</span><span class="font-num-tabular">34%</span></div>
            <x-oc::progress :value="34" size="sm" glow :marker="20" label="Session usage, schedule 20 %" />
        </x-oc::glass-panel>
        <x-oc::card class="p-0.7">
            <x-oc::status tone="working" meta="4:10">Agent working on the docs</x-oc::status>
        </x-oc::card>
        <hr class="oc-glass-divider">
        <p class="m-0 font-0.8 text-muted-foreground">Resets at 18:00.</p>
    </x-oc::glass>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class UsageCard extends Component
{
    public int $session = 34;

    public function render()
    {
        return view('livewire.usage-card');
    }
}

{{-- resources/views/livewire/usage-card.blade.php --}}
{{-- /js/oc-glass-lens.js once in the layout; wire:ignore.self keeps the lens and the drag when Livewire morphs --}}
<div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-26">
    <img class="absolute inset-0 w-full h-full object-cover object-y-40" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools">
    <x-oc::glass wire:ignore.self draggable class="oc-glass--frost p-1 grid gap-0.7 w-full max-inline-size-22">
        <div class="flex align-items-center justify-between gap-0.5"><strong>Usage today</strong><x-oc::badge variant="outline">Pro plan</x-oc::badge></div>
        <x-oc::glass-panel class="p-0.7 grid gap-0.5">
            <div class="flex justify-between font-0.8"><span>Session</span><span class="font-num-tabular">{{ $session }}%</span></div>
            <x-oc::progress :value="$session" size="sm" glow :marker="20" label="Session usage, schedule 20 %" />
        </x-oc::glass-panel>
        <x-oc::card class="p-0.7">
            <x-oc::status tone="working" meta="4:10">Agent working on the docs</x-oc::status>
        </x-oc::card>
        <hr class="oc-glass-divider">
        <p class="m-0 font-0.8 text-muted-foreground">Resets at 18:00.</p>
    </x-oc::glass>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-26">
      <img class="absolute inset-0 w-full h-full object-cover object-y-40" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools">
      <div class="oc-glass oc-glass--frost p-1 grid gap-0.7 w-full max-inline-size-22" data-oc-glass-drag="">
        <div class="flex align-items-center justify-between gap-0.5"><strong>Usage today</strong><span class="oc-badge oc-badge--outline">Pro plan</span></div>
        <div class="oc-glass-panel p-0.7 grid gap-0.5">
          <div class="flex justify-between font-0.8"><span>Session</span><span class="font-num-tabular">34%</span></div>
          <div class="oc-progress oc-progress--sm oc-progress--glow" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="Session usage, schedule 20 %"><span class="oc-progress-bar" style="--oc-progress-value: 34%"></span><span class="oc-progress-marker" style="--oc-progress-at: 20%"></span></div>
        </div>
        <article class="oc-card p-0.7">
          <p class="oc-status"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Agent working on the docs</span><span class="oc-status__meta">4:10</span></p>
        </article>
        <hr class="oc-glass-divider">
        <p class="m-0 font-0.8 text-muted-foreground">Resets at 18:00.</p>
      </div>
    </div>
    """
}
```

### Desktop window

In a frameless Electron or Tauri window the OS draws the blur (acrylic, vibrancy) behind a transparent page. `--flat` drops the own blur and the drop shadow, so the window edge stays clean. Here a gradient stands in for the desktop. Together with the [title bar](./titlebar.md).

#### Glass - desktop window

HTML:

```html
<div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-20 oc-demo-bg--dusk">
  <div class="oc-glass oc-glass--flat oc-titlebar-window w-full max-inline-size-22 block-size-16">
    <header class="oc-titlebar">
      <div class="oc-titlebar__main"><span class="oc-titlebar__title">Widget</span><span class="oc-titlebar__subtitle">Overview</span></div>
      <div class="oc-titlebar__actions"><button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg data-icon="mdi:close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z" /></svg></button></div>
    </header>
    <div class="oc-titlebar-body p-1 grid gap-0.7 align-start">
      <div class="oc-glass-panel p-0.7">First panel</div>
      <div class="oc-glass-panel oc-glass-panel--strong p-0.7">Strong panel</div>
      <div class="oc-glass-panel p-0.7">Scroll for the hairline</div>
      <div class="oc-glass-panel p-0.7">Last panel</div>
    </div>
  </div>
</div>
```

React:

```tsx
import { Glass, GlassPanel, Titlebar, TitlebarBody, TitlebarButton, Webicon } from "@birdycom/omniaui-react";

export function Example({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-20 oc-demo-bg--dusk"
    >
      <Glass flat className="oc-titlebar-window w-full max-inline-size-22 block-size-16">
        <Titlebar title="Widget" subtitle="Overview">
          <TitlebarButton label="Close" close onClick={onClose}><Webicon name="mdi:close" /></TitlebarButton>
        </Titlebar>
        <TitlebarBody className="p-1 grid gap-0.7 align-start">
          <GlassPanel className="p-0.7">First panel</GlassPanel>
          <GlassPanel strong className="p-0.7">Strong panel</GlassPanel>
          <GlassPanel className="p-0.7">Scroll for the hairline</GlassPanel>
          <GlassPanel className="p-0.7">Last panel</GlassPanel>
        </TitlebarBody>
      </Glass>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcGlass, OcGlassPanel, OcTitlebar, OcTitlebarBody, OcTitlebarButton, OcWebicon } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-20 oc-demo-bg--dusk">
    <OcGlass flat class="oc-titlebar-window w-full max-inline-size-22 block-size-16">
      <OcTitlebar title="Widget" subtitle="Overview">
        <OcTitlebarButton label="Close" close @click="emit('close')"><OcWebicon name="mdi:close" /></OcTitlebarButton>
      </OcTitlebar>
      <OcTitlebarBody class="p-1 grid gap-0.7 align-start">
        <OcGlassPanel class="p-0.7">First panel</OcGlassPanel>
        <OcGlassPanel strong class="p-0.7">Strong panel</OcGlassPanel>
        <OcGlassPanel class="p-0.7">Scroll for the hairline</OcGlassPanel>
        <OcGlassPanel class="p-0.7">Last panel</OcGlassPanel>
      </OcTitlebarBody>
    </OcGlass>
  </div>
</template>
```

Blade:

```blade
<div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-20 oc-demo-bg--dusk">
    <x-oc::glass flat class="oc-titlebar-window w-full max-inline-size-22 block-size-16">
        <x-oc::titlebar title="Widget" subtitle="Overview">
            <x-oc::titlebar-button label="Close" close><x-oc::webicon name="mdi:close" /></x-oc::titlebar-button>
        </x-oc::titlebar>
        <x-oc::titlebar-body class="p-1 grid gap-0.7 align-start">
            <x-oc::glass-panel class="p-0.7">First panel</x-oc::glass-panel>
            <x-oc::glass-panel strong class="p-0.7">Strong panel</x-oc::glass-panel>
            <x-oc::glass-panel class="p-0.7">Scroll for the hairline</x-oc::glass-panel>
            <x-oc::glass-panel class="p-0.7">Last panel</x-oc::glass-panel>
        </x-oc::titlebar-body>
    </x-oc::glass>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class GlassWidget extends Component
{
    public function render()
    {
        return view('livewire.glass-widget');
    }
}

{{-- resources/views/livewire/glass-widget.blade.php --}}
<div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-20 oc-demo-bg--dusk">
    <x-oc::glass flat class="oc-titlebar-window w-full max-inline-size-22 block-size-16">
        <x-oc::titlebar title="Widget" subtitle="Overview">
            <x-oc::titlebar-button label="Close" close><x-oc::webicon name="mdi:close" /></x-oc::titlebar-button>
        </x-oc::titlebar>
        <x-oc::titlebar-body class="p-1 grid gap-0.7 align-start">
            <x-oc::glass-panel class="p-0.7">First panel</x-oc::glass-panel>
            <x-oc::glass-panel strong class="p-0.7">Strong panel</x-oc::glass-panel>
            <x-oc::glass-panel class="p-0.7">Scroll for the hairline</x-oc::glass-panel>
            <x-oc::glass-panel class="p-0.7">Last panel</x-oc::glass-panel>
        </x-oc::titlebar-body>
    </x-oc::glass>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="relative w-full grid place-items-center p-2 overflow-hidden rounded-lg min-block-size-20 oc-demo-bg--dusk">
      <div class="oc-glass oc-glass--flat oc-titlebar-window w-full max-inline-size-22 block-size-16">
        <header class="oc-titlebar">
          <div class="oc-titlebar__main"><span class="oc-titlebar__title">Widget</span><span class="oc-titlebar__subtitle">Overview</span></div>
          <div class="oc-titlebar__actions"><button type="button" class="oc-titlebar__btn oc-titlebar__btn--close" aria-label="Close"><svg data-icon="mdi:close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z" /></svg></button></div>
        </header>
        <div class="oc-titlebar-body p-1 grid gap-0.7 align-start">
          <div class="oc-glass-panel p-0.7">First panel</div>
          <div class="oc-glass-panel oc-glass-panel--strong p-0.7">Strong panel</div>
          <div class="oc-glass-panel p-0.7">Scroll for the hairline</div>
          <div class="oc-glass-panel p-0.7">Last panel</div>
        </div>
      </div>
    </div>
    """
}
```

### Liquid glass menu bar

`.oc-glass-bar`: a floating pill with a strong blur, extra colour from the backdrop, light inside the edge, a specular rim and a thin contrast line around it, so it keeps an edge on a plain page. The current item sits in a raised bubble (`aria-current`, `aria-pressed` or a checked radio). Next to it a round button (`--round`); `--icons` for a tool bar. `.oc-glass--liquid` gives any glass sheet the same look, and the [glass button](./button.md#showcase-buttons) (`.oc-btn--glass`) is made of the same glass: one set of `--oc-liquid-*` tokens. CSS only; with "reduce transparency" it becomes a solid bar.

#### Glass - liquid menu bar

HTML:

```html
<div class="oc-glass-stage relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-24">
  <img class="absolute inset-0 h-full object-cover oc-demo-photo--w-58" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
  <nav class="oc-glass-bar oc-glass-bar--icons" aria-label="Tools"><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Draw"><input type="radio" name="oc-glass-demo-tools" aria-label="Draw" checked><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></label><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Text"><input type="radio" name="oc-glass-demo-tools" aria-label="Text"><iconify-icon icon="mdi:format-text" aria-hidden="true"></iconify-icon></label><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Shapes"><input type="radio" name="oc-glass-demo-tools" aria-label="Shapes"><iconify-icon icon="mdi:shape-outline" aria-hidden="true"></iconify-icon></label><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Images"><input type="radio" name="oc-glass-demo-tools" aria-label="Images"><iconify-icon icon="mdi:image-outline" aria-hidden="true"></iconify-icon></label><span class="oc-glass-bar__sep" aria-hidden="true"></span><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Share"><input type="radio" name="oc-glass-demo-tools" aria-label="Share"><iconify-icon icon="mdi:share-variant-outline" aria-hidden="true"></iconify-icon></label></nav>
  <div class="oc-glass oc-glass--liquid p-1 grid gap-0.5 oc-glass--radius-22 max-inline-size-18">
    <strong>Now playing</strong>
    <span class="font-0.8">Track 1 · Artist 1</span>
  </div>
  <div class="flex flex-wrap justify-center align-items-center gap-0.5">
    <nav class="oc-glass-bar" aria-label="Main"><label class="oc-glass-bar__item"><input type="radio" name="oc-glass-demo-bar" checked><iconify-icon icon="mdi:home-variant" aria-hidden="true"></iconify-icon><span>Home</span></label><label class="oc-glass-bar__item"><input type="radio" name="oc-glass-demo-bar"><iconify-icon icon="mdi:compass-outline" aria-hidden="true"></iconify-icon><span>Explore</span></label><label class="oc-glass-bar__item"><input type="radio" name="oc-glass-demo-bar"><iconify-icon icon="mdi:play-box-multiple-outline" aria-hidden="true"></iconify-icon><span>Library</span></label><label class="oc-glass-bar__item"><input type="radio" name="oc-glass-demo-bar"><iconify-icon icon="mdi:account-circle-outline" aria-hidden="true"></iconify-icon><span>Profile</span></label></nav>
    <div class="oc-glass-bar oc-glass-bar--round"><button class="oc-glass-bar__item" type="button" aria-label="Search"><iconify-icon icon="mdi:magnify" aria-hidden="true"></iconify-icon></button></div>
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { GlassBar, Glass, Webicon } from "@birdycom/omniaui-react";

const tools = [
  { label: "Draw", icon: "mdi:pencil-outline" },
  { label: "Text", icon: "mdi:format-text" },
  { label: "Shapes", icon: "mdi:shape-outline" },
  { label: "Images", icon: "mdi:image-outline" },
  { label: "Share", icon: "mdi:share-variant-outline" },
];

const sections = [
  { label: "Home", icon: "mdi:home-variant" },
  { label: "Explore", icon: "mdi:compass-outline" },
  { label: "Library", icon: "mdi:play-box-multiple-outline" },
  { label: "Profile", icon: "mdi:account-circle-outline" },
];

export function Example() {
  const [tool, setTool] = useState(0);
  const [section, setSection] = useState(0);
  const toolItems = tools.map((t, i) => ({ ...t, current: i === tool, onClick: () => setTool(i) }));
  return (
    <div className="oc-glass-stage relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-24">
      <img className="absolute inset-0 h-full object-cover oc-demo-photo--w-58" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy" />
      {/* { sep: true } draws the divider before Share */}
      <GlassBar icons label="Tools" items={[...toolItems.slice(0, 4), { sep: true }, toolItems[4]]} />
      <Glass liquid className="p-1 grid gap-0.5 oc-glass--radius-22 max-inline-size-18">
        <strong>Now playing</strong>
        <span className="font-0.8">Track 1 · Artist 1</span>
      </Glass>
      <div className="flex flex-wrap justify-center align-items-center gap-0.5">
        <GlassBar label="Main" items={sections.map((s, i) => ({ ...s, current: i === section, onClick: () => setSection(i) }))} />
        <div className="oc-glass-bar oc-glass-bar--round"><button className="oc-glass-bar__item" type="button" aria-label="Search"><Webicon name="mdi:magnify" bare /></button></div>
      </div>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import { OcGlass, OcGlassBar, OcWebicon } from '@birdycom/omniaui-vue'

const tool = ref(0)
const toolItems = computed(() => [
  { label: 'Draw', current: tool.value === 0 },
  { label: 'Text', current: tool.value === 1 },
  { label: 'Shapes', current: tool.value === 2 },
  { label: 'Images', current: tool.value === 3 },
  { sep: true as const }, // the divider counts in the index, so Share is 5
  { label: 'Share', current: tool.value === 5 },
])

const section = ref(0)
const sections = [
  { label: 'Home', icon: 'mdi:home-variant' },
  { label: 'Explore', icon: 'mdi:compass-outline' },
  { label: 'Library', icon: 'mdi:play-box-multiple-outline' },
  { label: 'Profile', icon: 'mdi:account-circle-outline' },
]
const items = computed(() => sections.map((s, i) => ({ ...s, current: i === section.value })))
</script>

<template>
  <div class="oc-glass-stage relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-24">
    <img class="absolute inset-0 h-full object-cover oc-demo-photo--w-58" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy" />
    <OcGlassBar icons label="Tools" :items="toolItems" @select="tool = $event">
      <template #icon-0><OcWebicon name="mdi:pencil-outline" bare /></template>
      <template #icon-1><OcWebicon name="mdi:format-text" bare /></template>
      <template #icon-2><OcWebicon name="mdi:shape-outline" bare /></template>
      <template #icon-3><OcWebicon name="mdi:image-outline" bare /></template>
      <template #icon-5><OcWebicon name="mdi:share-variant-outline" bare /></template>
    </OcGlassBar>
    <OcGlass liquid class="p-1 grid gap-0.5 oc-glass--radius-22 max-inline-size-18">
      <strong>Now playing</strong>
      <span class="font-0.8">Track 1 · Artist 1</span>
    </OcGlass>
    <div class="flex flex-wrap justify-center align-items-center gap-0.5">
      <OcGlassBar label="Main" :items="items" @select="section = $event">
        <template #icon-0><OcWebicon name="mdi:home-variant" bare /></template>
        <template #icon-1><OcWebicon name="mdi:compass-outline" bare /></template>
        <template #icon-2><OcWebicon name="mdi:play-box-multiple-outline" bare /></template>
        <template #icon-3><OcWebicon name="mdi:account-circle-outline" bare /></template>
      </OcGlassBar>
      <div class="oc-glass-bar oc-glass-bar--round"><button class="oc-glass-bar__item" type="button" aria-label="Search"><OcWebicon name="mdi:magnify" bare /></button></div>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="oc-glass-stage relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-24">
    <img class="absolute inset-0 h-full object-cover oc-demo-photo--w-58" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
    {{-- ['sep' => true] draws the divider before Share --}}
    <x-oc::glass-bar icons label="Tools" :items="[
        ['label' => 'Draw', 'icon' => 'mdi:pencil-outline', 'href' => '?tool=draw', 'current' => true],
        ['label' => 'Text', 'icon' => 'mdi:format-text', 'href' => '?tool=text'],
        ['label' => 'Shapes', 'icon' => 'mdi:shape-outline', 'href' => '?tool=shapes'],
        ['label' => 'Images', 'icon' => 'mdi:image-outline', 'href' => '?tool=images'],
        ['sep' => true],
        ['label' => 'Share', 'icon' => 'mdi:share-variant-outline', 'href' => '?tool=share'],
    ]" />
    <x-oc::glass liquid class="p-1 grid gap-0.5 oc-glass--radius-22 max-inline-size-18">
        <strong>Now playing</strong>
        <span class="font-0.8">Track 1 · Artist 1</span>
    </x-oc::glass>
    <div class="flex flex-wrap justify-center align-items-center gap-0.5">
        <x-oc::glass-bar label="Main" :items="[
            ['label' => 'Home', 'icon' => 'mdi:home-variant', 'href' => '/home', 'current' => true],
            ['label' => 'Explore', 'icon' => 'mdi:compass-outline', 'href' => '/explore'],
            ['label' => 'Library', 'icon' => 'mdi:play-box-multiple-outline', 'href' => '/library'],
            ['label' => 'Profile', 'icon' => 'mdi:account-circle-outline', 'href' => '/profile'],
        ]" />
        <div class="oc-glass-bar oc-glass-bar--round"><button class="oc-glass-bar__item" type="button" aria-label="Search"><x-oc::webicon name="mdi:magnify" bare /></button></div>
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Url;
use Livewire\Component;

class MediaBars extends Component
{
    #[Url]
    public string $tool = 'draw';

    public string $section = 'home';

    public array $tools = [
        'draw' => ['Draw', 'mdi:pencil-outline'],
        'text' => ['Text', 'mdi:format-text'],
        'shapes' => ['Shapes', 'mdi:shape-outline'],
        'images' => ['Images', 'mdi:image-outline'],
        'share' => ['Share', 'mdi:share-variant-outline'],
    ];

    public array $sections = [
        'home' => ['Home', 'mdi:home-variant'],
        'explore' => ['Explore', 'mdi:compass-outline'],
        'library' => ['Library', 'mdi:play-box-multiple-outline'],
        'profile' => ['Profile', 'mdi:account-circle-outline'],
    ];

    /** Items for x-oc::glass-bar, with a divider before Share. */
    public function toolItems(): array
    {
        $items = [];
        foreach ($this->tools as $key => [$label, $icon]) {
            if ($key === 'share') {
                $items[] = ['sep' => true];
            }
            $items[] = ['label' => $label, 'icon' => $icon, 'href' => '?tool='.$key, 'current' => $this->tool === $key];
        }

        return $items;
    }

    public function render()
    {
        return view('livewire.media-bars');
    }
}

{{-- resources/views/livewire/media-bars.blade.php --}}
<div class="oc-glass-stage relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-24">
    <img class="absolute inset-0 h-full object-cover oc-demo-photo--w-58" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
    {{-- ['sep' => true] draws the divider before Share; the links set ?tool= --}}
    <x-oc::glass-bar icons label="Tools" :items="$this->toolItems()" />
    <x-oc::glass liquid class="p-1 grid gap-0.5 oc-glass--radius-22 max-inline-size-18">
        <strong>Now playing</strong>
        <span class="font-0.8">Track 1 · Artist 1</span>
    </x-oc::glass>
    <div class="flex flex-wrap justify-center align-items-center gap-0.5">
        <nav class="oc-glass-bar" aria-label="Main">
            @foreach ($sections as $key => [$label, $icon])
                <button type="button" class="oc-glass-bar__item" wire:click="$set('section', '{{ $key }}')" aria-pressed="{{ $section === $key ? 'true' : 'false' }}"><x-oc::webicon :name="$icon" bare /><span>{{ $label }}</span></button>
            @endforeach
        </nav>
        <div class="oc-glass-bar oc-glass-bar--round"><button class="oc-glass-bar__item" type="button" aria-label="Search"><x-oc::webicon name="mdi:magnify" bare /></button></div>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:account-circle-outline mdi:compass-outline mdi:format-text mdi:home-variant mdi:image-outline mdi:magnify mdi:pencil-outline mdi:play-box-multiple-outline mdi:shape-outline mdi:share-variant-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-glass-stage relative w-full grid p-2 overflow-hidden rounded-lg justify-items-center align-between min-block-size-24">
      <img class="absolute inset-0 h-full object-cover oc-demo-photo--w-58" src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy">
      <nav class="oc-glass-bar oc-glass-bar--icons" aria-label="Tools"><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Draw"><input type="radio" name="oc-glass-demo-tools" aria-label="Draw" checked>${my_app.icons.webicon("mdi:pencil-outline")}</label><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Text"><input type="radio" name="oc-glass-demo-tools" aria-label="Text">${my_app.icons.webicon("mdi:format-text")}</label><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Shapes"><input type="radio" name="oc-glass-demo-tools" aria-label="Shapes">${my_app.icons.webicon("mdi:shape-outline")}</label><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Images"><input type="radio" name="oc-glass-demo-tools" aria-label="Images">${my_app.icons.webicon("mdi:image-outline")}</label><span class="oc-glass-bar__sep" aria-hidden="true"></span><label class="oc-glass-bar__item oc-tooltip" data-tooltip="Share"><input type="radio" name="oc-glass-demo-tools" aria-label="Share">${my_app.icons.webicon("mdi:share-variant-outline")}</label></nav>
      <div class="oc-glass oc-glass--liquid p-1 grid gap-0.5 oc-glass--radius-22 max-inline-size-18">
        <strong>Now playing</strong>
        <span class="font-0.8">Track 1 · Artist 1</span>
      </div>
      <div class="flex flex-wrap justify-center align-items-center gap-0.5">
        <nav class="oc-glass-bar" aria-label="Main"><label class="oc-glass-bar__item"><input type="radio" name="oc-glass-demo-bar" checked>${my_app.icons.webicon("mdi:home-variant")}<span>Home</span></label><label class="oc-glass-bar__item"><input type="radio" name="oc-glass-demo-bar">${my_app.icons.webicon("mdi:compass-outline")}<span>Explore</span></label><label class="oc-glass-bar__item"><input type="radio" name="oc-glass-demo-bar">${my_app.icons.webicon("mdi:play-box-multiple-outline")}<span>Library</span></label><label class="oc-glass-bar__item"><input type="radio" name="oc-glass-demo-bar">${my_app.icons.webicon("mdi:account-circle-outline")}<span>Profile</span></label></nav>
        <div class="oc-glass-bar oc-glass-bar--round"><button class="oc-glass-bar__item" type="button" aria-label="Search">${my_app.icons.webicon("mdi:magnify")}</button></div>
      </div>
    </div>
    """
}
```

### Amount of glass

`--clear` lets more of the backdrop through, `--frost` hides more of it; without either you get the default. Works on `.oc-glass`, `.oc-glass--liquid` and `.oc-glass-bar`.

#### Glass - amount

HTML:

```html
<!-- Over a photo or a gradient -->
<div class="oc-glass oc-glass--liquid oc-glass--clear p-1 grid gap-0.3 relative oc-glass--round-9">
  <strong>Now playing</strong>
  <span class="font-0.8">Track 1 · Artist 1</span>
</div>
<div class="oc-glass oc-glass--liquid p-1 grid gap-0.3 relative oc-glass--round-9">
  <strong>Now playing</strong>
  <span class="font-0.8">Track 1 · Artist 1</span>
</div>
<div class="oc-glass oc-glass--liquid oc-glass--frost p-1 grid gap-0.3 relative oc-glass--round-9">
  <strong>Now playing</strong>
  <span class="font-0.8">Track 1 · Artist 1</span>
</div>
```

React:

```tsx
import { Glass } from "@birdycom/omniaui-react";

// Over a photo or a gradient; --clear and --frost set the amount of blur.
export function Example() {
  return (
    <>
      <Glass liquid className="oc-glass--clear p-1 grid gap-0.3 round-9"><strong>Now playing</strong><span className="font-0.8">Track 1 · Artist 1</span></Glass>
      <Glass liquid className="p-1 grid gap-0.3 round-9"><strong>Now playing</strong><span className="font-0.8">Track 1 · Artist 1</span></Glass>
      <Glass liquid className="oc-glass--frost p-1 grid gap-0.3 round-9"><strong>Now playing</strong><span className="font-0.8">Track 1 · Artist 1</span></Glass>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcGlass } from '@birdycom/omniaui-vue'
</script>

<template>
  <!-- Over a photo or a gradient; --clear and --frost set the amount of blur -->
  <OcGlass liquid class="oc-glass--clear p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></OcGlass>
  <OcGlass liquid class="p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></OcGlass>
  <OcGlass liquid class="oc-glass--frost p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></OcGlass>
</template>
```

Blade:

```blade
{{-- Over a photo or a gradient; --clear and --frost set the amount of blur --}}
<x-oc::glass liquid class="oc-glass--clear p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></x-oc::glass>
<x-oc::glass liquid class="p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></x-oc::glass>
<x-oc::glass liquid class="oc-glass--frost p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></x-oc::glass>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class GlassAmounts extends Component
{
    public function render()
    {
        return view('livewire.glass-amounts');
    }
}

{{-- resources/views/livewire/glass-amounts.blade.php --}}
<div>
    <x-oc::glass liquid class="oc-glass--clear p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></x-oc::glass>
    <x-oc::glass liquid class="p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></x-oc::glass>
    <x-oc::glass liquid class="oc-glass--frost p-1 grid gap-0.3 oc-glass--round-9"><strong>Now playing</strong><span class="font-0.8">Track 1 · Artist 1</span></x-oc::glass>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Over a photo or a gradient -->
    <div class="oc-glass oc-glass--liquid oc-glass--clear p-1 grid gap-0.3 relative oc-glass--round-9">
      <strong>Now playing</strong>
      <span class="font-0.8">Track 1 · Artist 1</span>
    </div>
    <div class="oc-glass oc-glass--liquid p-1 grid gap-0.3 relative oc-glass--round-9">
      <strong>Now playing</strong>
      <span class="font-0.8">Track 1 · Artist 1</span>
    </div>
    <div class="oc-glass oc-glass--liquid oc-glass--frost p-1 grid gap-0.3 relative oc-glass--round-9">
      <strong>Now playing</strong>
      <span class="font-0.8">Track 1 · Artist 1</span>
    </div>
    """
}
```

## Lens

Liquid glass is five things: a see-through fill, light inside the edge, a map, one filter and a fallback.

1. **Fill**: a very light white tint (`--oc-glass-sheet`, 12 %) and a thin white border (35 %), radius 28px.
2. **Thickness**: only inset shadows: a bright line just inside the top edge, a weaker one along the bottom and a soft glow all round. No gradient, no rim.
3. **Map**: an image the exact size of the sheet. Red runs from left to right, blue from top to bottom; a blurred purple rectangle (half red, half blue: no shift) covers the middle, so only the edge moves.
4. **Filter**: an SVG filter reads the map (`feImage`) and shifts the backdrop with it (`feDisplacementMap`, scale -80: a bigger number bends more, the minus sign turns the direction);`backdrop-filter: url(#…) blur(2px) saturate(160%)`applies it.
5. **Fallback**: only Chromium (Chrome, Edge, Opera, Electron) applies an SVG filter in`backdrop-filter`. Elsewhere, and without the script, the sheet is frosted glass:`blur(12px) saturate(160%)`. With "reduce transparency" it is solid.

`oc-glass-lens.js` does the map and the filter for you: one hidden `<svg>` with one filter per sheet size (shared, and removed when no sheet uses it), kept in step with a ResizeObserver. It sets `--oc-glass-lens` and `data-oc-lens` on the sheet; outside Chromium it only adds `html.oc-no-lens`. It skips `--flat` and `data-oc-glass-lens="off"`. The same script makes a sheet with `data-oc-glass-drag` draggable over its backdrop, in every browser: mouse, pen and touch (no page scroll under the finger), and the keyboard (the sheet takes focus, arrow keys move it 16px, Shift 64px, Home puts it back). It stays inside its parent, or the closest `data-oc-glass-drag-area`; it moves with `translate`, so the lens filter stays the same, and with reduced motion the keyboard steps do not glide. Links and buttons inside keep their clicks. The React and Vue wrappers load it themselves (`lens`, default on); in plain HTML and Blade put the script on the page once.

```html
<!-- npx omniaui copy-js glass-lens -->
<script type="module" src="/js/oc-glass-lens.js"></script>

<div class="oc-glass p-1">…</div>
<div class="oc-glass" data-oc-glass-lens-scale="-40">…</div>   <!-- a softer lens -->
<div class="oc-glass" data-oc-glass-lens="off">…</div>         <!-- frosted, also in Chrome -->
<div class="oc-glass" data-oc-glass-drag>…</div>              <!-- people can move it -->
```

**Pitfall:** in Chrome an outer shadow on the element that carries the lens filter shifts the map, and the glass breaks. Shadows on the glass layer itself are always inset. In `.oc-glass` the filter sits on a `::after` layer inside the sheet, so the sheet's own drop shadow is safe; on your own element, put a drop shadow on a wrapper. OmniaUI Pro's [Glass navigation block](https://omniaui.eu/ui/blocks/glass-nav) keeps its own lens (`.oc-glass--lens`, a wavy water filter); the free script leaves those sheets alone.

## Tokens

Every value is a `light-dark()` token on `:root`; override them for another tint.

```css
:root {
  --oc-glass-sheet: light-dark(oklch(100% 0 0deg / 0.12), oklab(from var(--oc-background) l a b / 0.2));
  --oc-glass-edge: light-dark(oklch(100% 0 0deg / 0.35), …);   /* the border */
  --oc-glass-edge-hi: …;  --oc-glass-edge-low: …;  --oc-glass-glow: …;   /* inset light: top line, bottom line, glow all round */
  --oc-glass-sheen: …;  /* light falloff, only on --frost */
  --oc-glass-panel: …;  --oc-glass-panel-strong: …;   /* never denser than the sheet */
  --oc-glass-hairline: …;
  --oc-glass-shadow: …; --oc-glass-panel-shadow: …;   /* drop shadow on the sheet, never on the lens layer */
  --oc-glass-blur: 12px;       /* frosted glass (no lens); the backdrop also gets saturate(160%) */
  --oc-glass-lens-blur: 2px;   /* blur under the lens */
  --oc-glass-radius: 28px; --oc-glass-panel-radius: 16px;
  --oc-glass-fg: var(--oc-foreground);   /* text on glass */
  --oc-glass-fg-muted: …;   /* muted text on glass, closer to the foreground than the page's grey; also used for --oc-muted-foreground inside a sheet */
  /* set per sheet by oc-glass-lens.js: --oc-glass-lens: url(#oc-lens-WxH) */
}
```

## Reference

Styles live in `packages/ui/src/parts/media-glass.css`.

| Class / attribute | Description |
| --- | --- |
| `.oc-glass` | The sheet: a see-through white fill, a thin white border, light inside the edge (inset shadows only) and a soft drop shadow. Frosted glass by default; a lens in Chromium with `oc-glass-lens.js`. Put it over colour and shapes, as in the demos. `.oc-card` inside becomes a glass panel. Fill, light and filter sit on a `::after` layer behind the content, so a tooltip inside still appears next to its anchor and the drop shadow does not break the lens. |
| `oc-glass-lens.js` | The lens for `.oc-glass`, `.oc-glass--liquid` and `.oc-glass-bar` (and any `[data-oc-glass-lens]`): one SVG filter per sheet size, `--oc-glass-lens` + `data-oc-lens` on the sheet. Exports `initGlassLens`, `bindGlassLens`, `supportsGlassLens`, `lensMap`. |
| `data-oc-glass-drag` / `data-oc-glass-drag-area` | The sheet can be moved over its backdrop (mouse, touch, arrow keys, Home) / the element it stays inside (default: the parent). Fires `oc-glass-move` with `{ x, y }`. Exports `initGlassDrag`, `bindGlassDrag`, `moveGlass`. |
| `data-oc-glass-lens="off"` / `data-oc-glass-lens-scale` | No lens on this sheet (frosted glass) / a different strength (default `-80`) |
| `html.oc-no-lens` | Set by the script outside Chromium: frosted glass (`blur(12px) saturate(160%)`) |
| `.oc-glass-panel` | A lighter layer inside a sheet |
| `--strong` | On the sheet or a panel: more opaque, for text-heavy content |
| `.oc-glass--flat` | Desktop window where the OS draws the blur: no own blur, no lens, no drop shadow |
| `.oc-glass-divider` | Hairline (`<hr>`) in the glass color |
| `.oc-glass--liquid` | Liquid glass: clear tint, strong blur and saturation, light inside the edge, specular rim |
| `.oc-glass-bar` / `__item` | Floating menu bar of items (icon + label); the current item (`aria-current`, `aria-pressed`, checked radio) sits in a raised bubble |
| `--icons` / `--round` / `__sep` | Icon-only items / a single round button next to the bar / a divider |
| `--clear` / `--frost` | More see-through / more frosted glass with a fine grain (on `.oc-glass`, `--liquid` and `.oc-glass-bar`) |
| `.oc-glass-bar--light` | White icons and labels for a dark or colourful backdrop |
| `.oc-glass-stage` / `--landscape` | Moving colour background to show glass on (stops with reduced motion) / a still landscape: sky, sun and hills (night in dark mode) |
| `--oc-liquid-tint / -edge / -blur / -boost` | Tint, edge colour, blur and colour boost (saturate, brightness, contrast) of the liquid glass; with `-inner`, `-shadow` and `-rim` one set of tokens for the sheet, the bar, the glass header and the glass button (`.oc-btn--glass`). Set them on `:root`, a parent or one sheet. `--oc-liquid-filter` is the whole filter for other glass that reads it (OmniaCSS `.glass`); change the glass through `-blur` and `-boost` |
| `--oc-liquid-line` / `--oc-liquid-line-strength` | A 1px contrast line just outside the edge (black in light mode, white in dark mode, mixed at 50%), so the sheet, the bar and the glass button keep a visible edge on a plain or light page (3:1 or more). Lower the strength to soften it; `0%` hides it |
| `prefers-reduced-transparency` | Solid surfaces and no blur when the person asks for less transparency |
| `@supports not (backdrop-filter)` | Without backdrop-filter the sheet turns nearly solid, so text stays readable |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. `lens` (default on) gives the sheet and the bar the lens; React and Vue load it themselves, Blade needs `oc-glass-lens.js` on the page.

```html
<!-- React -->
<Glass className="p-1"><GlassPanel strong>…</GlassPanel></Glass>
<Glass lens={false}>…</Glass>
<!-- Vue -->
<OcGlass flat><OcGlassPanel>…</OcGlassPanel></OcGlass>
<!-- Blade -->
<x-oc::glass as="section"><x-oc::glass-panel>…</x-oc::glass-panel></x-oc::glass>
<x-oc::glass :lens="false">…</x-oc::glass>
<!-- draggable: React <Glass draggable>, Vue <OcGlass draggable>, Blade <x-oc::glass draggable> -->
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/glass.json` (also in the npm package).

### React

#### `<Glass>`

`.oc-glass`: see-through sheet with a light top edge; .oc-card inside becomes a glass panel.

| Prop | Type | Description |
| --- | --- | --- |
| `strong` | `boolean` | More opaque, for text-heavy content. |
| `flat` | `boolean` | Desktop window where the OS draws the blur: no own blur, no drop shadow. |
| `liquid` | `boolean` | Liquid glass: clear tint, strong blur and saturation, specular rim. |
| `lens` | `boolean` | The lens: in Chromium the backdrop bends at the edge (glass-lens.js); elsewhere frosted glass. Default true. |
| `draggable` | `boolean` | People can move the sheet over its backdrop: mouse, touch, arrow keys (Shift: further), Home back; it stays inside its parent (or the closest [data-oc-glass-drag-area]). Not the native HTML drag-and-drop attribute. |
| `as` | `"div" \| "section" \| "aside" \| "article" \| "main"` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "draggable">`.

#### `<GlassBar>`

`.oc-glass-bar`: a floating liquid glass menu bar; the current item sits in a raised bubble.

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `(GlassBarItem \| GlassBarSep)[]` | Items, and `{ sep: true }` where a divider goes. |
| `icons` | `boolean` | Icons only (the label becomes the accessible name). |
| `label` | `string` | Accessible name of the bar. |
| `lens` | `boolean` | The lens: in Chromium the backdrop bends at the edge (glass-lens.js); elsewhere frosted glass. Default true. |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcGlass>`

See-through glass sheet with a light top edge; .oc-card inside becomes a glass panel. Classes: .oc-glass + --strong, --flat (desktop window where the OS draws the blur), --liquid (liquid glass). lens (default true): in Chromium the backdrop bends at the edge (glass-lens.js); elsewhere frosted glass. draggable: people can move the sheet over its backdrop (mouse, touch, arrow keys, Home), inside its parent.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `strong` | `boolean` | — |  |
| `flat` | `boolean` | — |  |
| `liquid` | `boolean` | — |  |
| `lens` | `boolean` | `true` |  |
| `draggable` | `boolean` | `false` |  |
| `as` | `'div' \| 'section' \| 'aside' \| 'article' \| 'main'` | `'div'` |  |

| Slot |
| --- |
| `default` |

#### `<OcGlassBar>`

Liquid glass menu bar: items with an icon and a label; the current item sits in a raised bubble. Slots: icon-<index> (the icon of an item). Emits select(index) for items without href. A `{ sep: true }` entry draws a thin divider (.oc-glass-bar__sep); it counts in the index like an item. lens (default true): in Chromium the backdrop bends at the edge (glass-lens.js); elsewhere frosted glass.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` _required_ | `(GlassBarItem \| { sep: true })[]` | — |  |
| `icons` | `boolean` | — |  |
| `label` | `string` | `'Main'` |  |
| `lens` | `boolean` | `true` |  |

| Event | Arguments |
| --- | --- |
| `select` | index: number |

| Slot |
| --- |
| `` `icon-${i}` `` |

#### `<OcGlassPanel>`

A lighter layer inside a glass sheet. Classes: .oc-glass-panel(--strong)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `strong` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::glass>`

| Prop | Default |
| --- | --- |
| `strong` | `false` |
| `flat` | `false` |
| `liquid` | `false` |
| `lens` | `true` |
| `draggable` | `false` |
| `as` | `'div'` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-glass-move` | glass-lens |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@supports`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports) | ✓ 28 | ✓ 12 | ✓ 22 | ✓ 9 | ✓ 12.1 | ✓ 28 | ✓ 22 | ✓ 9 | ✓ 1.5 | ✓ 12.1 |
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
| `packages/ui/src/parts/media-glass.css` | Styles |
| `packages/ui/snippets/glass.html` | Copy-paste markup |
| `packages/react/src/components/Glass.tsx` / `packages/vue/src/components/OcGlass.vue` | Wrappers |
| `resources/views/components/glass.blade.php` | Laravel: `<x-oc::glass>` |
