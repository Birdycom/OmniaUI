# Status dot

Source: https://omniaui.eu/ui/components/status-dot (version 0.19.11)

A small light that shows the live state of a job, an AI agent, a sync or a server: working (a ring pulses), waiting, done, error or idle. Always with the state in words next to it; the dot only adds the color. Plain CSS. For a version notice see the [version banner](./version-banner.md). [All components](../components.md).

## Examples

Status rows: the text cuts off with … in a narrow card, the time stays on the right.

#### Status rows

HTML:

```html
<div class="grid gap-0.5 inline-size-cap-22">
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Working · Reading src/styles/theme.css and three other files</span><span class="oc-status__meta">2:14</span></p>
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__text">Waiting for your answer</span></p>
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--done" aria-hidden="true"></span><span class="oc-status__text">Done · 3 files changed</span><span class="oc-status__meta">12 min</span></p>
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--error" aria-hidden="true"></span><span class="oc-status__text">Stopped: the build failed</span></p>
  <p class="oc-status"><span class="oc-status-dot oc-status-dot--idle" aria-hidden="true"></span><span class="oc-status__text">Idle</span></p>
</div>
```

React:

```tsx
import { Status } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="grid gap-0.5 inline-size-cap-22">
      <Status tone="working" meta="2:14">Working · Reading src/styles/theme.css and three other files</Status>
      <Status tone="waiting">Waiting for your answer</Status>
      <Status tone="done" meta="12 min">Done · 3 files changed</Status>
      <Status tone="error">Stopped: the build failed</Status>
      <Status tone="idle">Idle</Status>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStatus } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="grid gap-0.5 inline-size-cap-22">
    <OcStatus tone="working" meta="2:14">Working · Reading src/styles/theme.css and three other files</OcStatus>
    <OcStatus tone="waiting">Waiting for your answer</OcStatus>
    <OcStatus tone="done" meta="12 min">Done · 3 files changed</OcStatus>
    <OcStatus tone="error">Stopped: the build failed</OcStatus>
    <OcStatus tone="idle">Idle</OcStatus>
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-0.5 inline-size-cap-22">
    <x-oc::status tone="working" meta="2:14">Working · Reading src/styles/theme.css and three other files</x-oc::status>
    <x-oc::status tone="waiting">Waiting for your answer</x-oc::status>
    <x-oc::status tone="done" meta="12 min">Done · 3 files changed</x-oc::status>
    <x-oc::status tone="error">Stopped: the build failed</x-oc::status>
    <x-oc::status tone="idle">Idle</x-oc::status>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StatusDotStatusRows extends Component
{
    public function render()
    {
        return view('livewire.status-dot-status-rows');
    }
}

{{-- resources/views/livewire/status-dot-status-rows.blade.php --}}
<div class="grid gap-0.5 inline-size-cap-22">
    <x-oc::status tone="working" meta="2:14">Working · Reading src/styles/theme.css and three other files</x-oc::status>
    <x-oc::status tone="waiting">Waiting for your answer</x-oc::status>
    <x-oc::status tone="done" meta="12 min">Done · 3 files changed</x-oc::status>
    <x-oc::status tone="error">Stopped: the build failed</x-oc::status>
    <x-oc::status tone="idle">Idle</x-oc::status>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-0.5 inline-size-cap-22">
      <p class="oc-status"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Working · Reading src/styles/theme.css and three other files</span><span class="oc-status__meta">2:14</span></p>
      <p class="oc-status"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__text">Waiting for your answer</span></p>
      <p class="oc-status"><span class="oc-status-dot oc-status-dot--done" aria-hidden="true"></span><span class="oc-status__text">Done · 3 files changed</span><span class="oc-status__meta">12 min</span></p>
      <p class="oc-status"><span class="oc-status-dot oc-status-dot--error" aria-hidden="true"></span><span class="oc-status__text">Stopped: the build failed</span></p>
      <p class="oc-status"><span class="oc-status-dot oc-status-dot--idle" aria-hidden="true"></span><span class="oc-status__text">Idle</span></p>
    </div>
    """
}
```

### Sizes, in a card and on its own

`--sm` and `--lg` set the size. A dot without text next to it needs `role="img"` and an `aria-label`. `--oc-status-dot-color` takes any color.

#### Status dot - sizes and in a card

HTML:

```html
<div class="grid gap-1 inline-size-cap-24">
  <div class="flex align-items-center gap-1">
    <span class="oc-status-dot oc-status-dot--done oc-status-dot--sm" role="img" aria-label="Online"></span>
    <span class="oc-status-dot oc-status-dot--done" role="img" aria-label="Online"></span>
    <span class="oc-status-dot oc-status-dot--done oc-status-dot--lg" role="img" aria-label="Online"></span>
    <span class="oc-status-dot oc-status-dot--lg" style="--oc-status-dot-color: var(--color-violet-60)" role="img" aria-label="Paused"></span>
  </div>
  <article class="oc-card p-1 grid gap-0.5">
    <div class="flex align-items-center justify-between gap-0.5"><strong>Code review agent</strong><span class="oc-badge oc-badge--outline">Model 1</span></div>
    <p class="oc-status"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Checking the engine tests</span><span class="oc-status__meta">0:42</span></p>
  </article>
</div>
```

React:

```tsx
import { Badge, Status, StatusDot } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div className="grid gap-1 inline-size-cap-24">
      <div className="flex align-items-center gap-1">
        <StatusDot tone="done" size="sm" label="Online" />
        <StatusDot tone="done" label="Online" />
        <StatusDot tone="done" size="lg" label="Online" />
        <StatusDot size="lg" style={{ "--oc-status-dot-color": "var(--color-violet-60)" } as CSSProperties} label="Paused" />
      </div>
      <article className="oc-card p-1 grid gap-0.5">
        <div className="flex align-items-center justify-between gap-0.5"><strong>Code review agent</strong><Badge variant="outline">Model 1</Badge></div>
        <Status tone="working" meta="0:42">Checking the engine tests</Status>
      </article>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcStatus, OcStatusDot } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="grid gap-1 inline-size-cap-24">
    <div class="flex align-items-center gap-1">
      <OcStatusDot tone="done" size="sm" label="Online" />
      <OcStatusDot tone="done" label="Online" />
      <OcStatusDot tone="done" size="lg" label="Online" />
      <OcStatusDot size="lg" style="--oc-status-dot-color: var(--color-violet-60)" label="Paused" />
    </div>
    <article class="oc-card p-1 grid gap-0.5">
      <div class="flex align-items-center justify-between gap-0.5"><strong>Code review agent</strong><OcBadge variant="outline">Model 1</OcBadge></div>
      <OcStatus tone="working" meta="0:42">Checking the engine tests</OcStatus>
    </article>
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-1 inline-size-cap-24">
    <div class="flex align-items-center gap-1">
        <x-oc::status-dot tone="done" size="sm" label="Online" />
        <x-oc::status-dot tone="done" label="Online" />
        <x-oc::status-dot tone="done" size="lg" label="Online" />
        <x-oc::status-dot size="lg" style="--oc-status-dot-color: var(--color-violet-60)" label="Paused" />
    </div>
    <article class="oc-card p-1 grid gap-0.5">
        <div class="flex align-items-center justify-between gap-0.5"><strong>Code review agent</strong><x-oc::badge variant="outline">Model 1</x-oc::badge></div>
        <x-oc::status tone="working" meta="0:42">Checking the engine tests</x-oc::status>
    </article>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StatusDotSizesAndInACard extends Component
{
    public function render()
    {
        return view('livewire.status-dot-sizes-and-in-a-card');
    }
}

{{-- resources/views/livewire/status-dot-sizes-and-in-a-card.blade.php --}}
<div class="grid gap-1 inline-size-cap-24">
    <div class="flex align-items-center gap-1">
        <x-oc::status-dot tone="done" size="sm" label="Online" />
        <x-oc::status-dot tone="done" label="Online" />
        <x-oc::status-dot tone="done" size="lg" label="Online" />
        <x-oc::status-dot size="lg" style="--oc-status-dot-color: var(--color-violet-60)" label="Paused" />
    </div>
    <article class="oc-card p-1 grid gap-0.5">
        <div class="flex align-items-center justify-between gap-0.5"><strong>Code review agent</strong><x-oc::badge variant="outline">Model 1</x-oc::badge></div>
        <x-oc::status tone="working" meta="0:42">Checking the engine tests</x-oc::status>
    </article>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 inline-size-cap-24">
      <div class="flex align-items-center gap-1">
        <span class="oc-status-dot oc-status-dot--done oc-status-dot--sm" role="img" aria-label="Online"></span>
        <span class="oc-status-dot oc-status-dot--done" role="img" aria-label="Online"></span>
        <span class="oc-status-dot oc-status-dot--done oc-status-dot--lg" role="img" aria-label="Online"></span>
        <span class="oc-status-dot oc-status-dot--lg" style="--oc-status-dot-color: var(--color-violet-60)" role="img" aria-label="Paused"></span>
      </div>
      <article class="oc-card p-1 grid gap-0.5">
        <div class="flex align-items-center justify-between gap-0.5"><strong>Code review agent</strong><span class="oc-badge oc-badge--outline">Model 1</span></div>
        <p class="oc-status"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Checking the engine tests</span><span class="oc-status__meta">0:42</span></p>
      </article>
    </div>
    """
}
```

### Status badge and status list

`.oc-badge--status` with `data-status` takes the color of the dot with the same name, so a badge and a dot never disagree. `.oc-status-list` is a quiet list for what does not need attention: one line per item with a dot, a name and a muted text that cuts off.

#### Status dot - status badge and status list

HTML:

```html
<div class="grid gap-1 inline-size-cap-24">
  <div class="flex align-items-center gap-0.5 flex-wrap">
    <span class="oc-badge oc-badge--status" data-status="working"><span class="oc-status-dot oc-status-dot--working oc-status-dot--sm" aria-hidden="true"></span>Working</span>
    <span class="oc-badge oc-badge--status" data-status="waiting">Waiting</span>
    <span class="oc-badge oc-badge--status" data-status="done">Done</span>
    <span class="oc-badge oc-badge--status" data-status="error">Error</span>
    <span class="oc-badge oc-badge--status" data-status="idle">Idle</span>
  </div>
  <section class="oc-status-list oc-status-list--dim">
    <h3 class="oc-status-list__head">2 idle</h3>
    <ul>
      <li class="oc-status-list__item"><span class="oc-status-dot oc-status-dot--idle oc-status-dot--sm" aria-hidden="true"></span><span class="oc-status-list__name">Import agent</span><span class="oc-status-list__meta">finished the customer list an hour ago</span></li>
      <li class="oc-status-list__item"><span class="oc-status-dot oc-status-dot--idle oc-status-dot--sm" aria-hidden="true"></span><span class="oc-status-list__name">Mail agent</span><span class="oc-status-list__meta">nothing to send</span></li>
    </ul>
  </section>
</div>
```

React:

```tsx
import { StatusDot } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="grid gap-1 inline-size-cap-24">
      <div className="flex align-items-center gap-0.5 flex-wrap">
        <span className="oc-badge oc-badge--status" data-status="working"><StatusDot tone="working" size="sm" />Working</span>
        <span className="oc-badge oc-badge--status" data-status="waiting">Waiting</span>
        <span className="oc-badge oc-badge--status" data-status="done">Done</span>
        <span className="oc-badge oc-badge--status" data-status="error">Error</span>
        <span className="oc-badge oc-badge--status" data-status="idle">Idle</span>
      </div>
      <section className="oc-status-list oc-status-list--dim">
        <h3 className="oc-status-list__head">2 idle</h3>
        <ul>
          <li className="oc-status-list__item"><StatusDot tone="idle" size="sm" /><span className="oc-status-list__name">Import agent</span><span className="oc-status-list__meta">finished the customer list an hour ago</span></li>
          <li className="oc-status-list__item"><StatusDot tone="idle" size="sm" /><span className="oc-status-list__name">Mail agent</span><span className="oc-status-list__meta">nothing to send</span></li>
        </ul>
      </section>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcStatusDot } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="grid gap-1 inline-size-cap-24">
    <div class="flex align-items-center gap-0.5 flex-wrap">
      <span class="oc-badge oc-badge--status" data-status="working"><OcStatusDot tone="working" size="sm" />Working</span>
      <span class="oc-badge oc-badge--status" data-status="waiting">Waiting</span>
      <span class="oc-badge oc-badge--status" data-status="done">Done</span>
      <span class="oc-badge oc-badge--status" data-status="error">Error</span>
      <span class="oc-badge oc-badge--status" data-status="idle">Idle</span>
    </div>
    <section class="oc-status-list oc-status-list--dim">
      <h3 class="oc-status-list__head">2 idle</h3>
      <ul>
        <li class="oc-status-list__item"><OcStatusDot tone="idle" size="sm" /><span class="oc-status-list__name">Import agent</span><span class="oc-status-list__meta">finished the customer list an hour ago</span></li>
        <li class="oc-status-list__item"><OcStatusDot tone="idle" size="sm" /><span class="oc-status-list__name">Mail agent</span><span class="oc-status-list__meta">nothing to send</span></li>
      </ul>
    </section>
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-1 inline-size-cap-24">
    <div class="flex align-items-center gap-0.5 flex-wrap">
        <span class="oc-badge oc-badge--status" data-status="working"><x-oc::status-dot tone="working" size="sm" />Working</span>
        <span class="oc-badge oc-badge--status" data-status="waiting">Waiting</span>
        <span class="oc-badge oc-badge--status" data-status="done">Done</span>
        <span class="oc-badge oc-badge--status" data-status="error">Error</span>
        <span class="oc-badge oc-badge--status" data-status="idle">Idle</span>
    </div>
    <section class="oc-status-list oc-status-list--dim">
        <h3 class="oc-status-list__head">2 idle</h3>
        <ul>
            <li class="oc-status-list__item"><x-oc::status-dot tone="idle" size="sm" /><span class="oc-status-list__name">Import agent</span><span class="oc-status-list__meta">finished the customer list an hour ago</span></li>
            <li class="oc-status-list__item"><x-oc::status-dot tone="idle" size="sm" /><span class="oc-status-list__name">Mail agent</span><span class="oc-status-list__meta">nothing to send</span></li>
        </ul>
    </section>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StatusDotStatusBadgeAndStatusList extends Component
{
    public function render()
    {
        return view('livewire.status-dot-status-badge-and-status-list');
    }
}

{{-- resources/views/livewire/status-dot-status-badge-and-status-list.blade.php --}}
<div class="grid gap-1 inline-size-cap-24">
    <div class="flex align-items-center gap-0.5 flex-wrap">
        <span class="oc-badge oc-badge--status" data-status="working"><x-oc::status-dot tone="working" size="sm" />Working</span>
        <span class="oc-badge oc-badge--status" data-status="waiting">Waiting</span>
        <span class="oc-badge oc-badge--status" data-status="done">Done</span>
        <span class="oc-badge oc-badge--status" data-status="error">Error</span>
        <span class="oc-badge oc-badge--status" data-status="idle">Idle</span>
    </div>
    <section class="oc-status-list oc-status-list--dim">
        <h3 class="oc-status-list__head">2 idle</h3>
        <ul>
            <li class="oc-status-list__item"><x-oc::status-dot tone="idle" size="sm" /><span class="oc-status-list__name">Import agent</span><span class="oc-status-list__meta">finished the customer list an hour ago</span></li>
            <li class="oc-status-list__item"><x-oc::status-dot tone="idle" size="sm" /><span class="oc-status-list__name">Mail agent</span><span class="oc-status-list__meta">nothing to send</span></li>
        </ul>
    </section>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 inline-size-cap-24">
      <div class="flex align-items-center gap-0.5 flex-wrap">
        <span class="oc-badge oc-badge--status" data-status="working"><span class="oc-status-dot oc-status-dot--working oc-status-dot--sm" aria-hidden="true"></span>Working</span>
        <span class="oc-badge oc-badge--status" data-status="waiting">Waiting</span>
        <span class="oc-badge oc-badge--status" data-status="done">Done</span>
        <span class="oc-badge oc-badge--status" data-status="error">Error</span>
        <span class="oc-badge oc-badge--status" data-status="idle">Idle</span>
      </div>
      <section class="oc-status-list oc-status-list--dim">
        <h3 class="oc-status-list__head">2 idle</h3>
        <ul>
          <li class="oc-status-list__item"><span class="oc-status-dot oc-status-dot--idle oc-status-dot--sm" aria-hidden="true"></span><span class="oc-status-list__name">Import agent</span><span class="oc-status-list__meta">finished the customer list an hour ago</span></li>
          <li class="oc-status-list__item"><span class="oc-status-dot oc-status-dot--idle oc-status-dot--sm" aria-hidden="true"></span><span class="oc-status-list__name">Mail agent</span><span class="oc-status-list__meta">nothing to send</span></li>
        </ul>
      </section>
    </div>
    """
}
```

### Save status for an editor

The same row, ready for the five states of an editor: saving (the dot pulses), saved (with the time), unsaved changes, not saved and offline. It is a polite live region, so a screen reader says the new state without breaking in. React `SaveStatus`, Vue `OcSaveStatus` and Blade `<x-oc::save-status>` take `state`, `savedAt` and `labels` for another language.

#### Status - save status

HTML:

```html
<div class="gap-0.7 grid inline-size-cap-24">
  <p class="oc-status" role="status" aria-live="polite" data-state="saving"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Saving…</span></p>
  <p class="oc-status" role="status" aria-live="polite" data-state="saved"><span class="oc-status-dot oc-status-dot--done" aria-hidden="true"></span><span class="oc-status__text">Saved</span><span class="oc-status__meta">12:04</span></p>
  <p class="oc-status" role="status" aria-live="polite" data-state="dirty"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__text">Unsaved changes</span></p>
  <p class="oc-status" role="status" aria-live="polite" data-state="error"><span class="oc-status-dot oc-status-dot--error" aria-hidden="true"></span><span class="oc-status__text">Not saved</span></p>
  <p class="oc-status" role="status" aria-live="polite" data-state="offline"><span class="oc-status-dot oc-status-dot--idle" aria-hidden="true"></span><span class="oc-status__text">Offline: changes are kept on this device</span></p>
</div>
```

React:

```tsx
<SaveStatus state={saving ? "saving" : dirty ? "dirty" : "saved"} savedAt={lastSave} />
<SaveStatus state="error" labels={{ error: "Niet bewaard" }} />
```

Vue:

```vue
<OcSaveStatus :state="state" :saved-at="lastSave" />
```

Blade:

```blade
<x-oc::save-status :state="$state" :saved-at="$page->updated_at" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StatusDotStatusSaveStatus extends Component
{
    public string $title = 'Quote 1';

    public ?string $savedAt = null;

    public function updatedTitle(): void
    {
        // Save the record here.
        $this->savedAt = now()->format('H:i');
    }

    public function render()
    {
        return view('livewire.status-dot-status-save-status');
    }
}

{{-- resources/views/livewire/status-dot-status-save-status.blade.php --}}
<div class="gap-0.7 grid inline-size-cap-24">
    <x-oc::input wire:model.live.debounce.800ms="title" wire:dirty.class="is-dirty" aria-label="Title" />
    <span wire:dirty wire:target="title"><x-oc::save-status state="dirty" /></span>
    <span wire:loading wire:target="title"><x-oc::save-status state="saving" /></span>
    <span wire:loading.remove wire:dirty.remove wire:target="title"><x-oc::save-status state="saved" :saved-at="$savedAt" /></span>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid inline-size-cap-24">
      <p class="oc-status" role="status" aria-live="polite" data-state="saving"><span class="oc-status-dot oc-status-dot--working" aria-hidden="true"></span><span class="oc-status__text">Saving…</span></p>
      <p class="oc-status" role="status" aria-live="polite" data-state="saved"><span class="oc-status-dot oc-status-dot--done" aria-hidden="true"></span><span class="oc-status__text">Saved</span><span class="oc-status__meta">12:04</span></p>
      <p class="oc-status" role="status" aria-live="polite" data-state="dirty"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__text">Unsaved changes</span></p>
      <p class="oc-status" role="status" aria-live="polite" data-state="error"><span class="oc-status-dot oc-status-dot--error" aria-hidden="true"></span><span class="oc-status__text">Not saved</span></p>
      <p class="oc-status" role="status" aria-live="polite" data-state="offline"><span class="oc-status-dot oc-status-dot--idle" aria-hidden="true"></span><span class="oc-status__text">Offline: changes are kept on this device</span></p>
    </div>
    """
}
```

### Sync status: online, queued, offline, compact

The save status doubles as a sync indicator for an app that works offline. `state="online"`, `state="queued"` with `count` ("3 changes waiting to sync") and `state="offline"`. `compact` (`.oc-status--compact`) shows only the dot, with the count next to it, for a menu button; the text stays for screen readers and as a tooltip (`title`). Own texts in `labels` may hold `{count}` (React, Vue) or `:count` (Blade).

#### Status - sync status

HTML:

```html
<div class="flex flex-wrap inline-size-full align-items-center gap-row-0.7 gap-x-2">
  <p class="oc-status" role="status" aria-live="polite" data-state="online"><span class="oc-status-dot oc-status-dot--done" aria-hidden="true"></span><span class="oc-status__text">Online</span></p>
  <p class="oc-status" role="status" aria-live="polite" data-state="queued"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__text">3 changes waiting to sync</span></p>
  <p class="oc-status" role="status" aria-live="polite" data-state="offline"><span class="oc-status-dot oc-status-dot--idle" aria-hidden="true"></span><span class="oc-status__text">Offline: changes are kept on this device</span></p>
  <button class="oc-btn oc-btn--outline oc-btn--sm gap-0.5" type="button" aria-label="Menu">Menu
    <span class="oc-status oc-status--compact oc-tooltip" role="status" aria-live="polite" data-state="queued" data-tooltip="3 changes waiting to sync"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__count" aria-hidden="true">3</span><span class="oc-status__text">3 changes waiting to sync</span></span>
  </button>
</div>
```

React:

```tsx
<SaveStatus state="online" />
<SaveStatus state="queued" count={3} />
<SaveStatus state="offline" />
<button className="oc-btn oc-btn--outline oc-btn--sm" type="button" aria-label="Menu">
  Menu <SaveStatus state="queued" count={3} compact />
</button>
```

Vue:

```vue
<OcSaveStatus state="online" />
<OcSaveStatus state="queued" :count="3" />
<OcSaveStatus state="offline" />
<button class="oc-btn oc-btn--outline oc-btn--sm" type="button" aria-label="Menu">
  Menu <OcSaveStatus state="queued" :count="3" compact />
</button>
```

Blade:

```blade
<x-oc::save-status state="online" />
<x-oc::save-status state="queued" :count="3" />
<x-oc::save-status state="offline" />
<button class="oc-btn oc-btn--outline oc-btn--sm" type="button" aria-label="Menu">
    Menu <x-oc::save-status state="queued" :count="3" compact />
</button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SyncIndicator extends Component
{
    public int $queued = 3;

    public function sync(): void
    {
        // Send the queued changes here.
        $this->queued = 0;
    }

    public function render()
    {
        return view('livewire.sync-indicator');
    }
}

{{-- resources/views/livewire/sync-indicator.blade.php --}}
<div class="gap-1 flex align-items-center">
    <x-oc::save-status :state="$queued ? 'queued' : 'online'" :count="$queued" />
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" wire:click="sync">Sync now</button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap inline-size-full align-items-center gap-row-0.7 gap-x-2">
      <p class="oc-status" role="status" aria-live="polite" data-state="online"><span class="oc-status-dot oc-status-dot--done" aria-hidden="true"></span><span class="oc-status__text">Online</span></p>
      <p class="oc-status" role="status" aria-live="polite" data-state="queued"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__text">3 changes waiting to sync</span></p>
      <p class="oc-status" role="status" aria-live="polite" data-state="offline"><span class="oc-status-dot oc-status-dot--idle" aria-hidden="true"></span><span class="oc-status__text">Offline: changes are kept on this device</span></p>
      <button class="oc-btn oc-btn--outline oc-btn--sm gap-0.5" type="button" aria-label="Menu">Menu
        <span class="oc-status oc-status--compact oc-tooltip" role="status" aria-live="polite" data-state="queued" data-tooltip="3 changes waiting to sync"><span class="oc-status-dot oc-status-dot--waiting" aria-hidden="true"></span><span class="oc-status__count" aria-hidden="true">3</span><span class="oc-status__text">3 changes waiting to sync</span></span>
      </button>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/app-status-dot.css`. Colors are theme tokens, so the dot follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-status-dot` | 8 px dot with a soft ring; muted without a tone |
| `--working / --waiting / --done / --error / --idle` | Primary (the ring pulses) / warning / success / destructive / muted. No pulse with reduced motion. The pulse only scales and fades, so the GPU draws it: no work per frame on the page, also in a window that stays open. |
| `--still`, `--oc-status-dot-pulses` | `--still`: working without the pulse. `--oc-status-dot-pulses: 3`: pulse three times and then stay a steady dot (default `infinite`). |
| `--sm / --lg` | 6 px / 10 px |
| `--oc-status-dot-color` | Token: any color for the dot and its ring |
| `.oc-status` | Row: dot + `.oc-status__text` (one line, cuts off with …) + `.oc-status__meta` (right, tabular numbers) |
| `.oc-status--compact` | 0.18.0: only the dot (and `.oc-status__count`); the text stays for screen readers. Save status `compact`; states `online`, `queued` (with `count`) and `offline` make a sync indicator. |
| `.oc-badge--status` + `data-status` | On an `.oc-badge`: `working` (info), `waiting` (warning), `done` (success), `error` (destructive), `idle` (outline). Own color: `--oc-badge-status`. |
| `.oc-status-list` | A compact list: `__head` (small uppercase heading), `__item` (one line), `__name`, `__meta` (muted, cuts off). `--dim` fades the items a little. |
| `aria-hidden="true"` / `role="img" aria-label` | Hide the dot when the text says the state; label it when it stands alone |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React (a dot alone gets role="img" and the label) -->
<StatusDot tone="working" label="Working" />
<Status tone="done" meta="12 min">Done · 3 files changed</Status>
<!-- Vue -->
<OcStatusDot tone="working" label="Working" />
<OcStatus tone="done" meta="12 min">Done · 3 files changed</OcStatus>
<!-- Blade -->
<x-oc::status-dot tone="working" label="Working" />
<x-oc::status tone="done" meta="12 min">Done · 3 files changed</x-oc::status>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/status-dot.json` (also in the npm package).

### React

#### `<StatusDot>`

`<span class="oc-status-dot oc-status-dot--{tone}">`: a live state light; --working pulses.

| Prop | Type | Description |
| --- | --- | --- |
| `tone` | `StatusTone` |  |
| `size` | `"sm" \| "md" \| "lg"` |  |
| `label` | `string` | Says the state when the dot stands alone (role="img"); without it the dot is aria-hidden. |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcSaveStatus>`

Save state of an editor (0.17.0): saving | saved | dirty | error | offline, with its dot, announced politely. `labels` for another language (a label may hold {count}), `savedAt` shows the time of the last save on the right. 0.18.0 sync indicator: states queued (with `count`) and online; `compact` shows only the dot (text for screen readers + an Omnia tooltip).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state` _required_ | `SaveState` | — |  |
| `labels` | `Partial<Record<SaveState, string>>` | — |  |
| `savedAt` | `Date \| string \| number` | — |  |
| `count` | `number` | — |  |
| `compact` | `boolean` | — |  |

#### `<OcStatus>`

Status row: dot + one line of state text (slot, cuts off with …) + optional meta on the right. Classes: .oc-status, .oc-status__text, .oc-status__meta

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'default' \| 'working' \| 'waiting' \| 'done' \| 'error' \| 'idle'` | `'default'` |  |
| `meta` | `string` | — |  |

| Slot |
| --- |
| `default` |
| `meta` |

#### `<OcStatusDot>`

A live state light; --working pulses. With `label` the dot stands alone (role="img"), without it is decoration. Classes: .oc-status-dot + --working/--waiting/--done/--error/--idle, --sm/--lg

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'default' \| 'working' \| 'waiting' \| 'done' \| 'error' \| 'idle'` | `'default'` |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `label` | `string` | — |  |

### Blade

#### `<x-oc::save-status>`

| Prop | Default |
| --- | --- |
| `state` | `'saved'` |
| `labels` | `[]` |
| `savedAt` | `null` |
| `count` | `null` |
| `compact` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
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
| `packages/ui/src/parts/app-status-dot.css` | Styles |
| `packages/ui/snippets/status-dot.html` | Copy-paste markup |
| `packages/react/src/components/StatusDot.tsx` / `packages/vue/src/components/OcStatusDot.vue` | Wrappers |
| `resources/views/components/status-dot.blade.php` | Laravel: `<x-oc::status-dot>` |
