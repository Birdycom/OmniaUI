# Route progress

Source: https://omniaui.eu/ui/blocks/route-progress (version 0.19.10)

What a visitor or a team sees while walking a route, a tour or a course: how far they are, the next step with its distance, and every step on one line with its state (done, wrong, current, to do, locked). It needs no JavaScript: your app sets the states and the numbers. Install with `npx omniaui add route-progress`. [All blocks](./blocks.md).

## Examples

Plain HTML and CSS: every step and the next-step card are buttons your app connects to its own screens.

### Route progress

Look at the markers on the route line: green with points for a step that is done, grey for a wrong answer, a blue ring for the step to go to now and a dashed circle for the finish that is still closed. Hover a row or press Tab to move through the steps.

#### Route progress

HTML:

```html
<section class="oc-block-route-progress" aria-labelledby="oc-rprogress-title">
  <div class="oc-block-route-progress-head">
    <div>
      <h2 class="oc-block-route-progress-title" id="oc-rprogress-title">Route 1</h2>
      <p class="oc-block-route-progress-meta">Team 1 · started at 10:05</p>
    </div>
    <div class="oc-block-route-progress-score"><b>40</b><span>points</span></div>
  </div>
  <div class="oc-block-route-progress-bar">
    <div class="oc-block-route-progress-bar-label"><span>3 of 6 steps done</span><span>50%</span></div>
    <div class="oc-progress" role="progressbar" aria-label="Steps done" aria-valuenow="3" aria-valuemin="0" aria-valuemax="6"><div class="oc-progress-bar w-perc-1/2"></div></div>
  </div>
  <button class="oc-block-route-progress-next" type="button">
    <span class="oc-block-route-progress-next-icon" aria-hidden="true"><iconify-icon icon="mdi:walk"></iconify-icon></span>
    <span class="oc-block-route-progress-next-text">
      <span class="oc-block-route-progress-next-label">Now</span>
      <span class="oc-block-route-progress-next-title">Walk to step 3 · Town hall</span>
      <span class="oc-block-route-progress-next-sub">Market street 1</span>
    </span>
    <span class="oc-block-route-progress-next-meta">240 m</span>
  </button>
  <ol class="oc-block-route-progress-list" aria-label="Steps">
    <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">1</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Old gate</span><span class="oc-block-route-progress-sub">Right answer</span></span><span class="oc-block-route-progress-value">+20</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--done oc-block-route-progress-item--wrong">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">2</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Market square</span><span class="oc-block-route-progress-sub">Wrong answer</span></span><span class="oc-block-route-progress-value">0</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker"><iconify-icon icon="mdi:camera-outline" aria-label="Photo task"></iconify-icon></span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Team photo</span><span class="oc-block-route-progress-sub">Photo sent</span></span><span class="oc-block-route-progress-value">+20</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--current">
      <button class="oc-block-route-progress-link" type="button" aria-current="step"><span class="oc-block-route-progress-marker">3</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Town hall</span><span class="oc-block-route-progress-sub">Market street 1</span></span><span class="oc-block-route-progress-value">240 m</span></button>
    </li>
    <li class="oc-block-route-progress-item">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">4</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">River bridge</span><span class="oc-block-route-progress-sub">Quay 1</span></span><span class="oc-block-route-progress-value">680 m</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--locked">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker"><iconify-icon icon="mdi:flag-checkered" aria-label="Finish"></iconify-icon></span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Finish</span><span class="oc-block-route-progress-sub">Opens after 4 steps</span></span><span class="oc-block-route-progress-value">1.1 km</span></button>
    </li>
  </ol>
</section>
```

React:

```tsx
import { BlockRouteProgress } from "@birdycom/omniaui-react";

<BlockRouteProgress
  title="Route 1"
  meta="Team 1 · started at 10:05"
  score={40}
  done={3}
  total={6}
  next={{ title: "Walk to step 3 · Town hall", sub: "Market street 1", meta: "240 m", onClick: () => open("s3") }}
  steps={[
    { name: "Old gate", sub: "Right answer", value: "+20", state: "done" },
    { name: "Market square", sub: "Wrong answer", value: "0", state: "wrong" },
    { name: "Team photo", sub: "Photo sent", value: "+20", state: "done", marker: "mdi:camera-outline", markerLabel: "Photo task" },
    { name: "Town hall", sub: "Market street 1", value: "240 m", state: "current", marker: 3 },
    { name: "Finish", sub: "Opens after 4 steps", value: "1.1 km", state: "locked", marker: "mdi:flag-checkered", markerLabel: "Finish" },
  ]}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockRouteProgress, type RouteProgressStep } from '@birdycom/omniaui-vue'

const steps: RouteProgressStep[] = [
  { name: 'Old gate', sub: 'Right answer', value: '+20', state: 'done' },
  { name: 'Town hall', sub: 'Market street 1', value: '240 m', state: 'current', marker: 2 },
  { name: 'Finish', sub: 'Opens after 4 steps', state: 'locked', marker: 'mdi:flag-checkered', markerLabel: 'Finish' },
]
const emit = defineEmits<{ open: [step: number] }>()
</script>

<template>
  <OcBlockRouteProgress title="Route 1" meta="Team 1" :score="40" :done="1" :total="3"
    :next="{ title: 'Walk to step 2 · Town hall', meta: '240 m' }" :steps="steps"
    @next="emit('open', 1)" @step="(index: number) => emit('open', index)" />
</template>
```

Blade:

```blade
<x-oc::block.route-progress :title="$route->name" :meta="$team->name.' · started at '.$team->started_at->format('H:i')"
    :score="$team->score" :done="$team->steps_done" :total="$route->steps->count()"
    :next="['title' => 'Walk to step '.$next->number.' · '.$next->name, 'sub' => $next->address, 'meta' => $next->distance]"
    :steps="$route->steps->map(fn ($step) => [
        'name' => $step->name,
        'sub' => $step->address,
        'marker' => $step->number,
        'value' => $step->done ? '+'.$step->points : $step->distance,
        'state' => $step->done ? 'done' : ($step->is($next) ? 'current' : 'todo'),
    ])->all()" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TeamRoute extends Component
{
    public string $route = 'Route 1';

    public string $team = 'Team 1';

    public int $score = 40;

    public ?int $opened = null;

    /** @var list<array<string, mixed>> */
    public array $steps = [
        ['name' => 'Old gate', 'sub' => 'Right answer', 'value' => '+20', 'state' => 'done', 'marker' => 1],
        ['name' => 'Market square', 'sub' => 'Wrong answer', 'value' => '0', 'state' => 'wrong', 'marker' => 2],
        ['name' => 'Team photo', 'sub' => 'Photo sent', 'value' => '+20', 'state' => 'done', 'marker' => 'mdi:camera-outline', 'markerLabel' => 'Photo task'],
        ['name' => 'Town hall', 'sub' => 'Market street 1', 'value' => '240 m', 'state' => 'current', 'marker' => 3],
        ['name' => 'River bridge', 'sub' => 'Quay 1', 'value' => '680 m', 'state' => 'todo', 'marker' => 4],
        ['name' => 'Finish', 'sub' => 'Opens after 4 steps', 'value' => '1.1 km', 'state' => 'locked', 'marker' => 'mdi:flag-checkered', 'markerLabel' => 'Finish'],
    ];

    public function open(int|string $index): void
    {
        $this->opened = (int) $index;
    }

    /** The steps with a wire:click per row (a locked step stays without one). */
    public function rows(): array
    {
        return collect($this->steps)->map(fn (array $step, int $i) => $step['state'] === 'locked' ? $step : $step + ['attributes' => ['wire:click' => "open({$i})"]])->all();
    }

    public function render()
    {
        return view('livewire.team-route', [
            'done' => collect($this->steps)->whereIn('state', ['done', 'wrong'])->count(),
        ]);
    }
}

{{-- resources/views/livewire/team-route.blade.php --}}
<div>
    <x-oc::block.route-progress :title="$route" :meta="$team.' · started at 10:05'" :score="$score" :done="$done" :total="count($steps)"
        :next="['title' => 'Walk to step 3 · Town hall', 'sub' => 'Market street 1', 'meta' => '240 m', 'attributes' => ['wire:click' => 'open(3)']]"
        :steps="$this->rows()" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:camera-outline mdi:flag-checkered mdi:walk --out icons.blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-route-progress" aria-labelledby="oc-rprogress-title">
      <div class="oc-block-route-progress-head">
        <div>
          <h2 class="oc-block-route-progress-title" id="oc-rprogress-title">Route 1</h2>
          <p class="oc-block-route-progress-meta">Team 1 · started at 10:05</p>
        </div>
        <div class="oc-block-route-progress-score"><b>40</b><span>points</span></div>
      </div>
      <div class="oc-block-route-progress-bar">
        <div class="oc-block-route-progress-bar-label"><span>3 of 6 steps done</span><span>50%</span></div>
        <div class="oc-progress" role="progressbar" aria-label="Steps done" aria-valuenow="3" aria-valuemin="0" aria-valuemax="6"><div class="oc-progress-bar w-perc-1/2"></div></div>
      </div>
      <button class="oc-block-route-progress-next" type="button">
        <span class="oc-block-route-progress-next-icon" aria-hidden="true">${my_app.icons.webicon("mdi:walk")}</span>
        <span class="oc-block-route-progress-next-text">
          <span class="oc-block-route-progress-next-label">Now</span>
          <span class="oc-block-route-progress-next-title">Walk to step 3 · Town hall</span>
          <span class="oc-block-route-progress-next-sub">Market street 1</span>
        </span>
        <span class="oc-block-route-progress-next-meta">240 m</span>
      </button>
      <ol class="oc-block-route-progress-list" aria-label="Steps">
        <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">1</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Old gate</span><span class="oc-block-route-progress-sub">Right answer</span></span><span class="oc-block-route-progress-value">+20</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--done oc-block-route-progress-item--wrong">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">2</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Market square</span><span class="oc-block-route-progress-sub">Wrong answer</span></span><span class="oc-block-route-progress-value">0</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker"><span role="img" aria-label="Photo task">${my_app.icons.webicon("mdi:camera-outline")}</span></span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Team photo</span><span class="oc-block-route-progress-sub">Photo sent</span></span><span class="oc-block-route-progress-value">+20</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--current">
          <button class="oc-block-route-progress-link" type="button" aria-current="step"><span class="oc-block-route-progress-marker">3</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Town hall</span><span class="oc-block-route-progress-sub">Market street 1</span></span><span class="oc-block-route-progress-value">240 m</span></button>
        </li>
        <li class="oc-block-route-progress-item">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">4</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">River bridge</span><span class="oc-block-route-progress-sub">Quay 1</span></span><span class="oc-block-route-progress-value">680 m</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--locked">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker"><span role="img" aria-label="Finish">${my_app.icons.webicon("mdi:flag-checkered")}</span></span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Finish</span><span class="oc-block-route-progress-sub">Opens after 4 steps</span></span><span class="oc-block-route-progress-value">1.1 km</span></button>
        </li>
      </ol>
    </section>
    """
}
```

### Finish open

The same block near the end of the route: `.oc-block-route-progress-next--finish` turns the next-step card green and the finish is the current step. `--over` (red) is for when the time is up.

#### Finish open

HTML:

```html
<section class="oc-block-route-progress" aria-labelledby="oc-rprogress-title-finish">
  <div class="oc-block-route-progress-head">
    <div>
      <h2 class="oc-block-route-progress-title" id="oc-rprogress-title-finish">Route 1</h2>
      <p class="oc-block-route-progress-meta">Team 1 · started at 10:05</p>
    </div>
    <div class="oc-block-route-progress-score"><b>80</b><span>points</span></div>
  </div>
  <div class="oc-block-route-progress-bar">
    <div class="oc-block-route-progress-bar-label"><span>5 of 6 steps done</span><span>83%</span></div>
    <div class="oc-progress" role="progressbar" aria-label="Steps done" aria-valuenow="5" aria-valuemin="0" aria-valuemax="6"><div class="oc-progress-bar" style="--oc-progress-value: 83%"></div></div>
  </div>
  <button class="oc-block-route-progress-next oc-block-route-progress-next--finish" type="button">
    <span class="oc-block-route-progress-next-icon" aria-hidden="true"><iconify-icon icon="mdi:flag-checkered"></iconify-icon></span>
    <span class="oc-block-route-progress-next-text">
      <span class="oc-block-route-progress-next-label">Now</span>
      <span class="oc-block-route-progress-next-title">The finish is open</span>
      <span class="oc-block-route-progress-next-sub">Check in at the finish to end the route</span>
    </span>
    <span class="oc-block-route-progress-next-meta">350 m</span>
  </button>
  <ol class="oc-block-route-progress-list" aria-label="Steps">
    <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">1</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Old gate</span><span class="oc-block-route-progress-sub">Right answer</span></span><span class="oc-block-route-progress-value">+20</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--done oc-block-route-progress-item--wrong">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">2</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Market square</span><span class="oc-block-route-progress-sub">Wrong answer</span></span><span class="oc-block-route-progress-value">0</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker"><iconify-icon icon="mdi:camera-outline" aria-label="Photo task"></iconify-icon></span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Team photo</span><span class="oc-block-route-progress-sub">Photo sent</span></span><span class="oc-block-route-progress-value">+20</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">3</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Town hall</span><span class="oc-block-route-progress-sub">Right answer</span></span><span class="oc-block-route-progress-value">+20</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
      <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">4</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">River bridge</span><span class="oc-block-route-progress-sub">Right answer</span></span><span class="oc-block-route-progress-value">+20</span></button>
    </li>
    <li class="oc-block-route-progress-item oc-block-route-progress-item--current">
      <button class="oc-block-route-progress-link" type="button" aria-current="step"><span class="oc-block-route-progress-marker"><iconify-icon icon="mdi:flag-checkered" aria-label="Finish"></iconify-icon></span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Finish</span><span class="oc-block-route-progress-sub">Open now</span></span><span class="oc-block-route-progress-value">350 m</span></button>
    </li>
  </ol>
</section>
```

React:

```tsx
<BlockRouteProgress
  title="Route 1"
  meta="Team 1 · started at 10:05"
  score={80}
  done={5}
  total={6}
  next={{ tone: "finish", icon: "mdi:flag-checkered", title: "The finish is open", sub: "Check in at the finish to end the route", meta: "350 m", onClick: () => open("finish") }}
  steps={[
    { name: "Old gate", sub: "Right answer", value: "+20", state: "done" },
    { name: "Market square", sub: "Wrong answer", value: "0", state: "wrong" },
    { name: "Team photo", sub: "Photo sent", value: "+20", state: "done", marker: "mdi:camera-outline", markerLabel: "Photo task" },
    { name: "Town hall", sub: "Right answer", value: "+20", state: "done", marker: 3 },
    { name: "River bridge", sub: "Right answer", value: "+20", state: "done", marker: 4 },
    { name: "Finish", sub: "Open now", value: "350 m", state: "current", marker: "mdi:flag-checkered", markerLabel: "Finish" },
  ]}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockRouteProgress, type RouteProgressStep } from '@birdycom/omniaui-vue'

const steps: RouteProgressStep[] = [
  { name: 'Old gate', sub: 'Right answer', value: '+20', state: 'done' },
  { name: 'Market square', sub: 'Wrong answer', value: '0', state: 'wrong' },
  { name: 'Team photo', sub: 'Photo sent', value: '+20', state: 'done', marker: 'mdi:camera-outline', markerLabel: 'Photo task' },
  { name: 'Town hall', sub: 'Right answer', value: '+20', state: 'done', marker: 3 },
  { name: 'River bridge', sub: 'Right answer', value: '+20', state: 'done', marker: 4 },
  { name: 'Finish', sub: 'Open now', value: '350 m', state: 'current', marker: 'mdi:flag-checkered', markerLabel: 'Finish' },
]
const emit = defineEmits<{ finish: [] }>()
</script>

<template>
  <OcBlockRouteProgress title="Route 1" meta="Team 1 · started at 10:05" :score="80" :done="5" :total="6"
    :next="{ tone: 'finish', icon: 'mdi:flag-checkered', title: 'The finish is open', sub: 'Check in at the finish to end the route', meta: '350 m' }"
    :steps="steps" @next="emit('finish')" />
</template>
```

Blade:

```blade
<x-oc::block.route-progress title="Route 1" meta="Team 1 · started at 10:05" :score="80" :done="5" :total="6" title-id="rprogress-finish"
    :next="['tone' => 'finish', 'icon' => 'mdi:flag-checkered', 'title' => 'The finish is open', 'sub' => 'Check in at the finish to end the route', 'meta' => '350 m']"
    :steps="[
        ['name' => 'Old gate', 'sub' => 'Right answer', 'value' => '+20', 'state' => 'done'],
        ['name' => 'Market square', 'sub' => 'Wrong answer', 'value' => '0', 'state' => 'wrong'],
        ['name' => 'Team photo', 'sub' => 'Photo sent', 'value' => '+20', 'state' => 'done', 'marker' => 'mdi:camera-outline', 'markerLabel' => 'Photo task'],
        ['name' => 'Town hall', 'sub' => 'Right answer', 'value' => '+20', 'state' => 'done', 'marker' => 3],
        ['name' => 'River bridge', 'sub' => 'Right answer', 'value' => '+20', 'state' => 'done', 'marker' => 4],
        ['name' => 'Finish', 'sub' => 'Open now', 'value' => '350 m', 'state' => 'current', 'marker' => 'mdi:flag-checkered', 'markerLabel' => 'Finish'],
    ]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RouteFinish extends Component
{
    public int $score = 80;

    /** @var list<array<string, mixed>> */
    public array $steps = [
        ['name' => 'Old gate', 'sub' => 'Right answer', 'value' => '+20', 'state' => 'done', 'marker' => 1],
        ['name' => 'Market square', 'sub' => 'Wrong answer', 'value' => '0', 'state' => 'wrong', 'marker' => 2],
        ['name' => 'Team photo', 'sub' => 'Photo sent', 'value' => '+20', 'state' => 'done', 'marker' => 'mdi:camera-outline', 'markerLabel' => 'Photo task'],
        ['name' => 'Town hall', 'sub' => 'Right answer', 'value' => '+20', 'state' => 'done', 'marker' => 3],
        ['name' => 'River bridge', 'sub' => 'Right answer', 'value' => '+20', 'state' => 'done', 'marker' => 4],
        ['name' => 'Finish', 'sub' => 'Open now', 'value' => '350 m', 'state' => 'current', 'marker' => 'mdi:flag-checkered', 'markerLabel' => 'Finish'],
    ];

    public function checkIn(): void
    {
        $this->redirect('/route/finish', navigate: true);
    }

    public function done(): int
    {
        return collect($this->steps)->whereIn('state', ['done', 'wrong'])->count();
    }

    public function render()
    {
        return view('livewire.route-finish');
    }
}

{{-- resources/views/livewire/route-finish.blade.php --}}
<div>
    <x-oc::block.route-progress title="Route 1" meta="Team 1 · started at 10:05" :score="$score" :done="$this->done()" :total="count($steps)" title-id="rprogress-finish"
        :next="['tone' => 'finish', 'icon' => 'mdi:flag-checkered', 'title' => 'The finish is open', 'sub' => 'Check in at the finish to end the route', 'meta' => '350 m', 'attributes' => ['wire:click' => 'checkIn']]"
        :steps="$steps" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:camera-outline mdi:flag-checkered --out icons.blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-route-progress" aria-labelledby="oc-rprogress-title-finish">
      <div class="oc-block-route-progress-head">
        <div>
          <h2 class="oc-block-route-progress-title" id="oc-rprogress-title-finish">Route 1</h2>
          <p class="oc-block-route-progress-meta">Team 1 · started at 10:05</p>
        </div>
        <div class="oc-block-route-progress-score"><b>80</b><span>points</span></div>
      </div>
      <div class="oc-block-route-progress-bar">
        <div class="oc-block-route-progress-bar-label"><span>5 of 6 steps done</span><span>83%</span></div>
        <div class="oc-progress" role="progressbar" aria-label="Steps done" aria-valuenow="5" aria-valuemin="0" aria-valuemax="6"><div class="oc-progress-bar" style="--oc-progress-value: 83%"></div></div>
      </div>
      <button class="oc-block-route-progress-next oc-block-route-progress-next--finish" type="button">
        <span class="oc-block-route-progress-next-icon" aria-hidden="true">${my_app.icons.webicon("mdi:flag-checkered")}</span>
        <span class="oc-block-route-progress-next-text">
          <span class="oc-block-route-progress-next-label">Now</span>
          <span class="oc-block-route-progress-next-title">The finish is open</span>
          <span class="oc-block-route-progress-next-sub">Check in at the finish to end the route</span>
        </span>
        <span class="oc-block-route-progress-next-meta">350 m</span>
      </button>
      <ol class="oc-block-route-progress-list" aria-label="Steps">
        <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">1</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Old gate</span><span class="oc-block-route-progress-sub">Right answer</span></span><span class="oc-block-route-progress-value">+20</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--done oc-block-route-progress-item--wrong">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">2</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Market square</span><span class="oc-block-route-progress-sub">Wrong answer</span></span><span class="oc-block-route-progress-value">0</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker"><span role="img" aria-label="Photo task">${my_app.icons.webicon("mdi:camera-outline")}</span></span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Team photo</span><span class="oc-block-route-progress-sub">Photo sent</span></span><span class="oc-block-route-progress-value">+20</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">3</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Town hall</span><span class="oc-block-route-progress-sub">Right answer</span></span><span class="oc-block-route-progress-value">+20</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--done">
          <button class="oc-block-route-progress-link" type="button"><span class="oc-block-route-progress-marker">4</span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">River bridge</span><span class="oc-block-route-progress-sub">Right answer</span></span><span class="oc-block-route-progress-value">+20</span></button>
        </li>
        <li class="oc-block-route-progress-item oc-block-route-progress-item--current">
          <button class="oc-block-route-progress-link" type="button" aria-current="step"><span class="oc-block-route-progress-marker"><span role="img" aria-label="Finish">${my_app.icons.webicon("mdi:flag-checkered")}</span></span><span class="oc-block-route-progress-text"><span class="oc-block-route-progress-name">Finish</span><span class="oc-block-route-progress-sub">Open now</span></span><span class="oc-block-route-progress-value">350 m</span></button>
        </li>
      </ol>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add route-progress
# React, Vue and Blade
npx omniaui add route-progress -f react
npx omniaui add route-progress -f vue
npx omniaui add route-progress -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/app-route-progress.css`. The bar is the free `.oc-progress` component.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-route-progress` | Frame. Container query: the distance of the next step goes under its text below 24rem |
| `.oc-block-route-progress-head / -title / -meta / -score` | Heading, one line and the score (`b` = the number, `span` = the unit) |
| `.oc-block-route-progress-bar / -bar-label` | Label row and the `.oc-progress` bar |
| `button.oc-block-route-progress-next` | Next step: `-next-icon`, `-next-text` (`-next-label`, `-next-title`, `-next-sub`) and `-next-meta`. Tones `--finish` and `--over` |
| `ol.oc-block-route-progress-list` | The steps on one route line |
| `li.oc-block-route-progress-item` | One step. States: `--done`, `--wrong` (together with `--done`), `--current`, `--locked` |
| `button.oc-block-route-progress-link` | `-marker` (number or icon), `-text` (`-name`, `-sub`) and `-value` (distance or points). `aria-current="step"` on the current one |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockRouteProgress } from "@birdycom/omniaui-react";
<BlockRouteProgress />
<!-- Vue -->
import { OcBlockRouteProgress } from "@birdycom/omniaui-vue";
<OcBlockRouteProgress />
<!-- Laravel Blade -->
<x-oc::block.route-progress />
```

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
| `packages/blocks/src/parts/app-route-progress.css` | Styles |
| `packages/blocks/blocks/route-progress.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockRouteProgress.tsx` / `packages/vue/src/blocks/OcBlockRouteProgress.vue` | Wrappers |
| `resources/views/components/block/route-progress.blade.php` | Laravel: `<x-oc::block.route-progress>` |
