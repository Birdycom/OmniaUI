# Progress

Source: https://omniaui.eu/ui/components/progress (version 0.19.11)

A bar that shows how far a task is: an upload, a quota or the steps of a form. Give it `role="progressbar"` with the values, so screen readers read the percentage. For a bar at the top of the page while it loads, see [top progress](./top-progress.md). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/progress.html`.

A bar at 60 %. Screen readers read the value from `aria-valuenow`.

#### Progress

HTML:

```html
<div class="oc-progress oc-progress--cap-28" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Upload">
  <div class="oc-progress-bar w-perc-3/5"></div>
</div>
```

React:

```tsx
<Progress value={60} aria-label="Upload" className="inline-size-cap-28" />
```

Vue:

```vue
<OcProgress :value="60" label="Upload" class="oc-progress--cap-28" />
```

Blade:

```blade
<x-oc::progress :value="60" label="Upload" class="oc-progress--cap-28" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class UploadProgress extends Component
{
    public int $uploaded = 60;

    public function render()
    {
        return view('livewire.upload-progress');
    }
}

{{-- resources/views/livewire/upload-progress.blade.php --}}
<div>
    <x-oc::progress :value="$uploaded" label="Upload" class="oc-progress--cap-28" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-progress oc-progress--cap-28" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Upload">
      <div class="oc-progress-bar w-perc-3/5"></div>
    </div>
    """
}
```

### Variants

`--success`, `--warning` and `--danger` on the bar, for quotas and health.

#### Progress - variants

HTML:

```html
<div class="oc-progress" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Backup"><div class="oc-progress-bar oc-progress-bar--success w-full"></div></div>
<div class="oc-progress" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="Storage"><div class="oc-progress-bar oc-progress-bar--warning w-perc-4/5"></div></div>
<div class="oc-progress" role="progressbar" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100" aria-label="Quota"><div class="oc-progress-bar oc-progress-bar--danger" style="--oc-progress-value: 95%"></div></div>
```

React:

```tsx
<Progress value={100} variant="success" aria-label="Backup" />
<Progress value={80} variant="warning" aria-label="Storage" />
<Progress value={95} variant="danger" aria-label="Quota" />
```

Vue:

```vue
<OcProgress :value="100" variant="success" label="Backup" />
<OcProgress :value="80" variant="warning" label="Storage" />
<OcProgress :value="95" variant="danger" label="Quota" />
```

Blade:

```blade
<x-oc::progress :value="100" variant="success" label="Backup" />
<x-oc::progress :value="80" variant="warning" label="Storage" />
<x-oc::progress :value="95" variant="danger" label="Quota" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AccountUsage extends Component
{
    public int $backup = 100;

    public int $storage = 80;

    public int $quota = 95;

    public function render()
    {
        return view('livewire.account-usage');
    }
}

{{-- resources/views/livewire/account-usage.blade.php --}}
<div>
    {{-- levels: warning from 70 %, danger from 90 %; an explicit variant wins --}}
    <x-oc::progress :value="$backup" variant="success" label="Backup" />
    <x-oc::progress :value="$storage" levels label="Storage" />
    <x-oc::progress :value="$quota" levels label="Quota" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-progress" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Backup"><div class="oc-progress-bar oc-progress-bar--success w-full"></div></div>
    <div class="oc-progress" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="Storage"><div class="oc-progress-bar oc-progress-bar--warning w-perc-4/5"></div></div>
    <div class="oc-progress" role="progressbar" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100" aria-label="Quota"><div class="oc-progress-bar oc-progress-bar--danger" style="--oc-progress-value: 95%"></div></div>
    """
}
```

### Meter: glow, marker and levels

For usage, quota and budget meters. `--glow` gives the bar a light top edge and a soft glow in its color, `--sm` and `--xs` make it thinner, and `.oc-progress-marker` is a short upright line at a target or schedule point (`style="left: 20%"`). Levels: switch the bar to `--warning` from 70 % and `--danger` from 90 %; the React, Vue and Blade wrappers do that with `levels`.

#### Progress - meter with marker

HTML:

```html
<div class="oc-progress oc-progress--sm oc-progress--glow" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="Session usage, 34 %, schedule 20 %">
  <span class="oc-progress-bar" style="--oc-progress-value: 34%"></span><span class="oc-progress-marker" style="--oc-progress-at: 20%"></span>
</div>
<div class="oc-progress oc-progress--sm oc-progress--glow" role="progressbar" aria-valuenow="76" aria-valuemin="0" aria-valuemax="100" aria-label="Week usage, 76 %, schedule 60 %">
  <span class="oc-progress-bar oc-progress-bar--warning" style="--oc-progress-value: 76%"></span><span class="oc-progress-marker" style="--oc-progress-at: 60%"></span>
</div>
<div class="oc-progress oc-progress--sm oc-progress--glow" role="progressbar" aria-valuenow="93" aria-valuemin="0" aria-valuemax="100" aria-label="Monthly budget, 93 %">
  <span class="oc-progress-bar oc-progress-bar--danger" style="--oc-progress-value: 93%"></span>
</div>
<div class="oc-progress oc-progress--xs" role="progressbar" aria-valuenow="48" aria-valuemin="0" aria-valuemax="100" aria-label="GPU memory">
  <span class="oc-progress-bar" style="--oc-progress-value: 48%"></span>
</div>
```

React:

```tsx
<Progress value={34} marker={20} size="sm" glow aria-label="Session usage, 34 %, schedule 20 %" />
<Progress value={76} marker={60} variant="warning" size="sm" glow aria-label="Week usage, 76 %, schedule 60 %" />
<Progress value={93} variant="danger" size="sm" glow aria-label="Monthly budget, 93 %" />
<Progress value={48} size="xs" aria-label="GPU memory" />
```

Vue:

```vue
<OcProgress :value="34" :marker="20" size="sm" glow label="Session usage, 34 %, schedule 20 %" />
<OcProgress :value="76" :marker="60" variant="warning" size="sm" glow label="Week usage, 76 %, schedule 60 %" />
<OcProgress :value="93" variant="danger" size="sm" glow label="Monthly budget, 93 %" />
<OcProgress :value="48" size="xs" label="GPU memory" />
```

Blade:

```blade
<x-oc::progress :value="34" :marker="20" size="sm" glow label="Session usage, 34 %, schedule 20 %" />
<x-oc::progress :value="76" :marker="60" variant="warning" size="sm" glow label="Week usage, 76 %, schedule 60 %" />
<x-oc::progress :value="93" variant="danger" size="sm" glow label="Monthly budget, 93 %" />
<x-oc::progress :value="48" size="xs" label="GPU memory" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class UsageMeters extends Component
{
    public int $session = 34;

    public int $week = 76;

    public int $budget = 93;

    public function render()
    {
        return view('livewire.usage-meters');
    }
}

{{-- resources/views/livewire/usage-meters.blade.php --}}
<div>
    <x-oc::progress :value="$session" :marker="20" size="sm" glow levels label="Session usage, {{ $session }} %, schedule 20 %" />
    <x-oc::progress :value="$week" :marker="60" size="sm" glow levels label="Week usage, {{ $week }} %, schedule 60 %" />
    <x-oc::progress :value="$budget" size="sm" glow levels label="Monthly budget, {{ $budget }} %" />
    <x-oc::progress :value="48" size="xs" label="GPU memory" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-progress oc-progress--sm oc-progress--glow" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="Session usage, 34 %, schedule 20 %">
      <span class="oc-progress-bar" style="--oc-progress-value: 34%"></span><span class="oc-progress-marker" style="--oc-progress-at: 20%"></span>
    </div>
    <div class="oc-progress oc-progress--sm oc-progress--glow" role="progressbar" aria-valuenow="76" aria-valuemin="0" aria-valuemax="100" aria-label="Week usage, 76 %, schedule 60 %">
      <span class="oc-progress-bar oc-progress-bar--warning" style="--oc-progress-value: 76%"></span><span class="oc-progress-marker" style="--oc-progress-at: 60%"></span>
    </div>
    <div class="oc-progress oc-progress--sm oc-progress--glow" role="progressbar" aria-valuenow="93" aria-valuemin="0" aria-valuemax="100" aria-label="Monthly budget, 93 %">
      <span class="oc-progress-bar oc-progress-bar--danger" style="--oc-progress-value: 93%"></span>
    </div>
    <div class="oc-progress oc-progress--xs" role="progressbar" aria-valuenow="48" aria-valuemin="0" aria-valuemax="100" aria-label="GPU memory">
      <span class="oc-progress-bar" style="--oc-progress-value: 48%"></span>
    </div>
    """
}
```

### Striped track and split bar

`track="striped"` (`.oc-progress--striped`) hatches the part still to do with flat stripes; the filled bar stays plain. A split bar (`.oc-progress--split`) puts parts side by side in their tones, for right / wrong or done / open / late: give `segments` as `{ value, tone, label }`. The total is `max` or the sum of the parts; the bar gets `role="img"` with the parts as its label. `SplitBar` adds a legend.

#### Progress - striped track and split bar

HTML:

```html
<div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-64 align-items-stretch">
  <div class="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
    <span class="oc-field-label">Stops 3 / 8, striped track</span>
    <div class="oc-progress oc-progress--striped" role="progressbar" aria-valuenow="3" aria-valuemin="0" aria-valuemax="8" aria-label="Stops 3 of 8">
      <span class="oc-progress-bar" style="--oc-progress-value: 37.5%"></span>
    </div>
  </div>
  <div class="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
    <span class="oc-field-label">Answers: split bar with legend</span>
    <div class="oc-progress oc-progress--split" role="img" aria-label="Right 12, Wrong 4, Open 4">
      <span class="oc-progress-segment oc-progress-segment--success oc-tooltip w-perc-3/5" data-tooltip="Right: 12"></span>
      <span class="oc-progress-segment oc-progress-segment--danger oc-tooltip w-perc-1/5" data-tooltip="Wrong: 4"></span>
      <span class="oc-progress-segment oc-progress-segment--muted oc-tooltip w-perc-1/5" data-tooltip="Open: 4"></span>
    </div>
    <ul class="oc-progress-legend">
      <li class="oc-progress-segment--success">Right 12</li>
      <li class="oc-progress-segment--danger">Wrong 4</li>
      <li class="oc-progress-segment--muted">Open 4</li>
    </ul>
  </div>
  <div class="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
    <span class="oc-field-label">Tasks of 20: rest on a striped track</span>
    <div class="oc-progress oc-progress--split oc-progress--striped oc-progress--sm" role="img" aria-label="Done 9, Late 3">
      <span class="oc-progress-segment oc-tooltip" style="--oc-progress-value: 45%" data-tooltip="Done: 9"></span>
      <span class="oc-progress-segment oc-progress-segment--warning oc-tooltip" style="--oc-progress-value: 15%" data-tooltip="Late: 3"></span>
    </div>
  </div>
</div>
```

React:

```tsx
import { Progress, SplitBar, Card, CardGrid } from "@birdycom/omniaui-react";

export function RoundProgress() {
  return (
    <CardGrid fit className="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-64 align-items-stretch">
      <Card fill className="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span className="oc-field-label">Stops 3 / 8, striped track</span>
        <Progress value={3} max={8} track="striped" aria-label="Stops 3 of 8" />
      </Card>
      <Card fill className="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span className="oc-field-label">Answers: split bar with legend</span>
        <SplitBar
          legend
          segments={[
            { value: 12, tone: "success", label: "Right" },
            { value: 4, tone: "danger", label: "Wrong" },
            { value: 4, tone: "muted", label: "Open" },
          ]}
        />
      </Card>
      <Card fill className="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span className="oc-field-label">Tasks of 20: rest on a striped track</span>
        <SplitBar
          max={20}
          size="sm"
          track="striped"
          segments={[
            { value: 9, label: "Done" },
            { value: 3, tone: "warning", label: "Late" },
          ]}
        />
      </Card>
    </CardGrid>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProgress, OcSplitBar, OcCard } from "@birdycom/omniaui-vue";

const answers = [
  { value: 12, tone: "success" as const, label: "Right" },
  { value: 4, tone: "danger" as const, label: "Wrong" },
  { value: 4, tone: "muted" as const, label: "Open" },
];
const tasks = [
  { value: 9, label: "Done" },
  { value: 3, tone: "warning" as const, label: "Late" },
];
</script>

<template>
  <div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-64 align-items-stretch">
    <OcCard class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
      <span class="oc-field-label">Stops 3 / 8, striped track</span>
      <OcProgress :value="3" :max="8" track="striped" label="Stops 3 of 8" />
    </OcCard>
    <OcCard class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
      <span class="oc-field-label">Answers: split bar with legend</span>
      <OcSplitBar legend :segments="answers" />
      <ul class="oc-progress-legend">
        <li class="oc-progress-segment--success">Right 12</li>
        <li class="oc-progress-segment--danger">Wrong 4</li>
        <li class="oc-progress-segment--muted">Open 4</li>
      </ul>
    </OcCard>
    <OcCard class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
      <span class="oc-field-label">Tasks of 20: rest on a striped track</span>
      <OcSplitBar :max="20" size="sm" track="striped" :segments="tasks" />
    </OcCard>
  </div>
</template>
```

Blade:

```blade
<x-oc::card.grid fit>
    <x-oc::card class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Stops 3 / 8, striped track</span>
        <x-oc::progress :value="3" :max="8" track="striped" label="Stops 3 of 8" />
    </x-oc::card>

    <x-oc::card class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Answers: split bar with legend</span>
        <x-oc::split-bar legend :segments="[
            ['value' => 12, 'tone' => 'success', 'label' => 'Right'],
            ['value' => 4, 'tone' => 'danger', 'label' => 'Wrong'],
            ['value' => 4, 'tone' => 'muted', 'label' => 'Open'],
        ]" />
        <ul class="oc-progress-legend">
            <li class="oc-progress-segment--success">Right 12</li>
            <li class="oc-progress-segment--danger">Wrong 4</li>
            <li class="oc-progress-segment--muted">Open 4</li>
        </ul>
    </x-oc::card>

    <x-oc::card class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Tasks of 20: rest on a striped track</span>
        <x-oc::split-bar :max="20" size="sm" track="striped" :segments="[
            ['value' => 9, 'label' => 'Done'],
            ['value' => 3, 'tone' => 'warning', 'label' => 'Late'],
        ]" />
    </x-oc::card>
</x-oc::card.grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RoundScore extends Component
{
    public int $right = 12;

    public int $wrong = 4;

    public int $open = 4;

    public function answer(bool $correct): void
    {
        if ($this->open === 0) {
            return;
        }
        $this->open--;
        $correct ? $this->right++ : $this->wrong++;
    }

    public function render()
    {
        return view('livewire.round-score');
    }
}

{{-- resources/views/livewire/round-score.blade.php --}}
<x-oc::card.grid fit>
    <x-oc::card class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Stops 3 / 8, striped track</span>
        <x-oc::progress :value="3" :max="8" track="striped" label="Stops 3 of 8" />
    </x-oc::card>

    <x-oc::card class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Answers: split bar with legend</span>
        <x-oc::split-bar legend :segments="[
            ['value' => $right, 'tone' => 'success', 'label' => 'Right'],
            ['value' => $wrong, 'tone' => 'danger', 'label' => 'Wrong'],
            ['value' => $open, 'tone' => 'muted', 'label' => 'Open'],
        ]" />
        <ul class="oc-progress-legend">
            <li class="oc-progress-segment--success">Right {{ $right }}</li>
            <li class="oc-progress-segment--danger">Wrong {{ $wrong }}</li>
            <li class="oc-progress-segment--muted">Open {{ $open }}</li>
        </ul>
        <button type="button" class="oc-btn oc-btn--outline" wire:click="answer(true)">Right answer</button>
    </x-oc::card>

    <x-oc::card class="oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Tasks of 20: rest on a striped track</span>
        <x-oc::split-bar :max="20" size="sm" track="striped" :segments="[
            ['value' => 9, 'label' => 'Done'],
            ['value' => 3, 'tone' => 'warning', 'label' => 'Late'],
        ]" />
    </x-oc::card>
</x-oc::card.grid>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-64 align-items-stretch">
      <div class="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Stops 3 / 8, striped track</span>
        <div class="oc-progress oc-progress--striped" role="progressbar" aria-valuenow="3" aria-valuemin="0" aria-valuemax="8" aria-label="Stops 3 of 8">
          <span class="oc-progress-bar" style="--oc-progress-value: 37.5%"></span>
        </div>
      </div>
      <div class="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Answers: split bar with legend</span>
        <div class="oc-progress oc-progress--split" role="img" aria-label="Right 12, Wrong 4, Open 4">
          <span class="oc-progress-segment oc-progress-segment--success oc-tooltip w-perc-3/5" data-tooltip="Right: 12"></span>
          <span class="oc-progress-segment oc-progress-segment--danger oc-tooltip w-perc-1/5" data-tooltip="Wrong: 4"></span>
          <span class="oc-progress-segment oc-progress-segment--muted oc-tooltip w-perc-1/5" data-tooltip="Open: 4"></span>
        </div>
        <ul class="oc-progress-legend">
          <li class="oc-progress-segment--success">Right 12</li>
          <li class="oc-progress-segment--danger">Wrong 4</li>
          <li class="oc-progress-segment--muted">Open 4</li>
        </ul>
      </div>
      <div class="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start">
        <span class="oc-field-label">Tasks of 20: rest on a striped track</span>
        <div class="oc-progress oc-progress--split oc-progress--striped oc-progress--sm" role="img" aria-label="Done 9, Late 3">
          <span class="oc-progress-segment oc-tooltip" style="--oc-progress-value: 45%" data-tooltip="Done: 9"></span>
          <span class="oc-progress-segment oc-progress-segment--warning oc-tooltip" style="--oc-progress-value: 15%" data-tooltip="Late: 3"></span>
        </div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-progress` | The track. Add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and an `aria-label`. |
| `.oc-progress-bar` | The filled part; set its `width` to the percentage. Modifiers: `--success`, `--warning`, `--danger`. Token: `--oc-progress-color`. |
| `--sm / --xs` | On `.oc-progress`: 6 px and 4 px high (default 8 px). |
| `--glow` | On `.oc-progress`: light top edge and a soft glow in the bar color. |
| `--live` | On `.oc-progress`: no width transition, for a bar that gets a new value every few seconds in a window that stays open. The track contains its own layout, so a width change never lays out the page around it. |
| `--striped` | On `.oc-progress` (0.18.0): flat diagonal stripes on the part still to do; the bar stays plain. Token `--oc-progress-stripe`. Prop `track="striped"`. |
| `--split` + `.oc-progress-segment` | Split bar (0.18.0): parts side by side with `style="inline-size: …%"`, a 2 px gap between them. Tones `.oc-progress-segment--success`, `--warning`, `--danger`, `--info`, `--muted`. Use `role="img"` and name the parts in the `aria-label`. Prop `segments`; `SplitBar` / `OcSplitBar` / `x-oc::split-bar`. |
| `.oc-progress-legend` | Legend under a split bar (0.18.0): one `li` per part with the tone class of its segment, a dot in that tone, tabular numbers. Prop `legend` on the split bar. |
| `.oc-progress-marker` | Upright line at a target, placed with `style="left: …%"`. `--muted` for a quieter line. Say the target in the `aria-label` or in text. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<Progress value={60} />
<Progress value={76} size="sm" glow levels marker={60} aria-label="Week usage" />
<!-- Vue -->
<OcProgress :value="60" variant="success" label="Upload" />
<OcProgress :value="76" size="sm" glow levels :marker="60" label="Week usage" />
<!-- Laravel Blade -->
<x-oc::progress :value="60" variant="success" label="Upload" />
<x-oc::progress :value="76" size="sm" glow levels :marker="60" label="Week usage" />
```

`levels` picks the bar color from the value: warning from 70 %, danger from 90 %. Other limits: `levels={[50, 80]}`. An explicit `variant` wins. `marker` is in the same unit as `value` and `max`.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/progress.json` (also in the npm package).

### React

#### `<Progress>`

`<div class="oc-progress" role="progressbar">` with an `oc-progress-bar` sized in percent.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `number` | Current value (default 0); not used with `segments`. |
| `max` | `number` | Maximum (default 100). With `segments`: the total (default the sum of the parts). |
| `variant` | `"default" \| "success" \| "warning" \| "danger"` | Bar color. Wins over `levels`. |
| `size` | `"xs" \| "sm" \| "md"` | Height: 4 px (xs), 6 px (sm) or 8 px (default). |
| `glow` | `boolean` | Light top edge and a soft glow in the bar color. |
| `levels` | `boolean \| [number, number]` | Color by the value: warning from 70 %, danger from 90 %; or your own [warning, danger] limits in percent. |
| `marker` | `number` | A target or schedule point, in the unit of `value`: an upright line on the track. |
| `track` | `"plain" \| "striped"` | 0.18.0: `"striped"` hatches the part still to do with flat stripes (`.oc-progress--striped`). |
| `segments` | `ProgressSegment[]` | 0.18.0: a split bar (`.oc-progress--split`): parts side by side in their tones; `value` is then ignored. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcProgress>`

Progress bar. `value` of `max` (default 100). Classes: .oc-progress(--sm/--xs/--glow), .oc-progress-bar--success/warning/danger, .oc-progress-marker. `levels`: warning from 70 %, danger from 90 % (or [warning, danger]); an explicit variant wins. `marker`: a target point in the unit of `value`. 0.18.0: `track="striped"` (.oc-progress--striped: flat stripes on the part still to do); `segments` [{ value, tone, label }] makes a split bar (.oc-progress--split, role img with the parts as label; `max` = total, default the sum).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `0` |  |
| `max` | `number` | `undefined` |  |
| `variant` | `'default' \| 'success' \| 'warning' \| 'danger'` | `'default'` |  |
| `size` | `'xs' \| 'sm' \| 'md'` | `'md'` |  |
| `glow` | `boolean` | — |  |
| `levels` | `boolean \| [number, number]` | `false` |  |
| `marker` | `number` | — |  |
| `label` | `string` | — |  |
| `track` | `'plain' \| 'striped'` | `'plain'` |  |
| `segments` | `{ value: number; tone?: 'default' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'muted'; label?: string }[]` | `undefined` |  |

#### `<OcSplitBar>`

0.18.0: a split bar (right / wrong, done / open): OcProgress with `segments` [{ value, tone, label }] and an optional legend (dot, label and value per part). `max` is the total (default the sum of the parts).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `segments` _required_ | `{ value: number; tone?: 'default' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'muted'; label?: string }[]` | — |  |
| `max` | `number` | `undefined` |  |
| `size` | `'xs' \| 'sm' \| 'md'` | `'md'` |  |
| `track` | `'plain' \| 'striped'` | `'plain'` |  |
| `label` | `string` | `undefined` |  |
| `legend` | `boolean` | `false` |  |

### Blade

#### `<x-oc::progress>`

| Prop | Default |
| --- | --- |
| `value` | `0` |
| `max` | `null` |
| `variant` | `null` |
| `label` | `null` |
| `size` | `'md'` |
| `glow` | `false` |
| `levels` | `false` |
| `marker` | `null` |
| `track` | `'plain'` |
| `segments` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`transition`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition) | ✓ 26 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 3.1) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 26 (earlier ◐ -webkit- 18) | ✓ 16 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 2) | ✓ 1.5 (earlier ◐ -webkit- 1.0) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`border-radius`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius) | ✓ 4 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 | ✓ 4 | ✓ 4.2 (earlier ◐ -webkit- 1) | ✓ 1.0 | ✓ 11 |

Notes:

- transition, Firefox: Before Firefox 57, transitions do not work when transitioning from a text-shadow with a color specified to a text-shadow without a color specified (see bug 726550).; Before Firefox 57, cancelling a filling animation (for example, with animation-fill-mode: forwards set) can trigger a transition set on the same element, although only once (see bug 1192592 and these test cases for more information).; Before Firefox 57, the background-position property can't be transitioned between two values containing different numbers of <position> values, for example background-position: 10px 10px; and background-position: 20px 20px, 30px 30px; (see bug 1390446).
- transition, Firefox Android: Before Firefox for Android 57, transitions do not work when transitioning from a text-shadow with a color specified to a text-shadow without a color specified (see bug 726550).; Before Firefox for Android 57, cancelling a filling animation (for example, with animation-fill-mode: forwards set) can trigger a transition set on the same element, although only once (see bug 1192592 and these test cases for more information).; Before Firefox for Android 57, the background-position property can't be transitioned between two values containing different numbers of <position> values, for example background-position: 10px 10px; and background-position: 20px 20px, 30px 30px; (see bug 1390446).
- border-radius, Chrome: Chrome ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Firefox: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.; To conform to the CSS3 standard, Firefox 4 changes the handling of <percentage> values to match the specification. You can specify an ellipse as a border on an arbitrary sized element with border-radius: 50%;. Firefox 4 also makes rounded corners clip content and images if overflow: visible is not set.
- border-radius, Safari: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.
- border-radius, Opera: Before Opera 11.60, replaced elements with border-radius do not have rounded corners.
- border-radius, Firefox Android: Before Firefox 50, border styles of rounded corners (with border-radius) were always rendered as if border-style was solid. This has been fixed in Firefox 50.
- border-radius, Safari iOS: Safari ignores border-radius on <select> elements unless -webkit-appearance is overridden to an appropriate value.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: ARIA progressbar role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role) and [MDN: progress](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/progress.html` | Copy-paste markup |
| `packages/react/src/components/Progress.tsx` / `packages/vue/src/components/OcProgress.vue` | Wrappers |
| `resources/views/components/progress.blade.php` | Laravel: `<x-oc::progress>` |

### Related pages

[Top progress](./top-progress.md) · [Stepper](./stepper.md) · [Busy overlay](./busy-overlay.md)
