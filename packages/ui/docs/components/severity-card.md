# Severity card

Source: https://omniaui.eu/ui/components/severity-card (version 0.19.11)

An expandable card colored by risk: a security finding, an incident or an audit item. It is a native `<details>`, so it opens without JavaScript. Cards with the same `name` open one at a time. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Finding with actions

The head shows an icon, the title, small tags and the level badge. The body holds the explanation and actions. `.is-resolved` returns the card to neutral colors. Snippet: `packages/ui/snippets/severity-card.html`.

#### Severity cards

HTML:

```html
<div class="w-full">
<details class="oc-severity-card oc-severity-card--high" name="oc-findings-docs" open>
  <summary class="oc-severity-card-head">
    <span class="oc-severity-card-icon" aria-hidden="true"><svg data-icon="mdi:alert-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L1 21h22M12 6l7.53 13H4.47M11 10v4h2v-4m-2 6v2h2v-2" /></svg></span>
    <span class="oc-severity-card-main">
      <span class="oc-severity-card-title">shop-example.com data breach</span>
      <span class="oc-severity-card-tags"><span class="oc-severity-card-tag">email</span><span class="oc-severity-card-tag">password</span><span class="oc-severity-card-tag">phone</span></span>
    </span>
    <span class="oc-severity-card-level">High</span>
  </summary>
  <div class="oc-severity-card-body">
    <p>Your e-mail address and a hashed password appeared in a leak from March 2026. Change the password on this site and everywhere you reused it.</p>
    <div class="oc-severity-card-actions">
      <a class="oc-btn oc-btn--sm" href="#demo">Change password</a>
      <button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Mark as resolved</button>
    </div>
  </div>
</details>
<details class="oc-severity-card oc-severity-card--low is-resolved" name="oc-findings-docs">
  <summary class="oc-severity-card-head">
    <span class="oc-severity-card-main"><span class="oc-severity-card-title">Old forum profile</span></span>
    <span class="oc-severity-card-level">Resolved</span>
  </summary>
  <div class="oc-severity-card-body"><p>The profile was removed on 2 October 2026.</p></div>
</details>
</div>
```

React:

```tsx
import { Button, ButtonLink, SeverityCard, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="w-full">
      <SeverityCard
        level="high"
        title="shop-example.com data breach"
        tags={["email", "password", "phone"]}
        icon={<Webicon name="mdi:alert-outline" />}
        name="oc-findings-docs"
        open
        actions={
          <>
            <ButtonLink size="sm" href="#demo">Change password</ButtonLink>
            <Button type="button" variant="outline" size="sm">Mark as resolved</Button>
          </>
        }
      >
        <p>Your e-mail address and a hashed password appeared in a leak from March 2026. Change the password on this site and everywhere you reused it.</p>
      </SeverityCard>
      <SeverityCard level="low" title="Old forum profile" levelLabel="Resolved" resolved name="oc-findings-docs">
        <p>The profile was removed on 2 October 2026.</p>
      </SeverityCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcSeverityCard, OcWebicon } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="w-full">
    <OcSeverityCard level="high" title="shop-example.com data breach" :tags="['email', 'password', 'phone']" name="oc-findings-docs" open>
      <template #icon><OcWebicon name="mdi:alert-outline" /></template>
      <p>Your e-mail address and a hashed password appeared in a leak from March 2026. Change the password on this site and everywhere you reused it.</p>
      <template #actions>
        <OcButton size="sm" href="#demo">Change password</OcButton>
        <OcButton variant="outline" size="sm">Mark as resolved</OcButton>
      </template>
    </OcSeverityCard>
    <OcSeverityCard level="low" title="Old forum profile" level-label="Resolved" resolved name="oc-findings-docs">
      <p>The profile was removed on 2 October 2026.</p>
    </OcSeverityCard>
  </div>
</template>
```

Blade:

```blade
<div class="w-full">
    <x-oc::severity-card level="high" title="shop-example.com data breach" :tags="['email', 'password', 'phone']" name="oc-findings-docs" open>
        <x-slot:icon><x-oc::webicon name="mdi:alert-outline" /></x-slot:icon>
        <p>Your e-mail address and a hashed password appeared in a leak from March 2026. Change the password on this site and everywhere you reused it.</p>
        <x-slot:actions>
            <x-oc::button size="sm" href="#demo">Change password</x-oc::button>
            <x-oc::button variant="outline" size="sm">Mark as resolved</x-oc::button>
        </x-slot:actions>
    </x-oc::severity-card>
    <x-oc::severity-card level="low" title="Old forum profile" level-label="Resolved" resolved name="oc-findings-docs">
        <p>The profile was removed on 2 October 2026.</p>
    </x-oc::severity-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SeverityCardSeverityCards extends Component
{
    public bool $resolved = false;

    public function resolve(): void
    {
        $this->resolved = true;
    }

    public function render()
    {
        return view('livewire.severity-card-severity-cards');
    }
}

{{-- resources/views/livewire/severity-card-severity-cards.blade.php --}}
<div class="w-full">
    <x-oc::severity-card level="high" title="shop-example.com data breach" :tags="['email', 'password', 'phone']" name="oc-findings-docs" :resolved="$resolved" :level-label="$resolved ? 'Resolved' : null" :open="! $resolved">
        <x-slot:icon><x-oc::webicon name="mdi:alert-outline" /></x-slot:icon>
        <p>Your e-mail address and a hashed password appeared in a leak from March 2026. Change the password on this site and everywhere you reused it.</p>
        <x-slot:actions>
            <x-oc::button size="sm" href="#demo">Change password</x-oc::button>
            <x-oc::button variant="outline" size="sm" wire:click="resolve">Mark as resolved</x-oc::button>
        </x-slot:actions>
    </x-oc::severity-card>
    <x-oc::severity-card level="low" title="Old forum profile" level-label="Resolved" resolved name="oc-findings-docs">
        <p>The profile was removed on 2 October 2026.</p>
    </x-oc::severity-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="w-full">
    <details class="oc-severity-card oc-severity-card--high" name="oc-findings-docs" open>
      <summary class="oc-severity-card-head">
        <span class="oc-severity-card-icon" aria-hidden="true"><svg data-icon="mdi:alert-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L1 21h22M12 6l7.53 13H4.47M11 10v4h2v-4m-2 6v2h2v-2" /></svg></span>
        <span class="oc-severity-card-main">
          <span class="oc-severity-card-title">shop-example.com data breach</span>
          <span class="oc-severity-card-tags"><span class="oc-severity-card-tag">email</span><span class="oc-severity-card-tag">password</span><span class="oc-severity-card-tag">phone</span></span>
        </span>
        <span class="oc-severity-card-level">High</span>
      </summary>
      <div class="oc-severity-card-body">
        <p>Your e-mail address and a hashed password appeared in a leak from March 2026. Change the password on this site and everywhere you reused it.</p>
        <div class="oc-severity-card-actions">
          <a class="oc-btn oc-btn--sm" href="#demo">Change password</a>
          <button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Mark as resolved</button>
        </div>
      </div>
    </details>
    <details class="oc-severity-card oc-severity-card--low is-resolved" name="oc-findings-docs">
      <summary class="oc-severity-card-head">
        <span class="oc-severity-card-main"><span class="oc-severity-card-title">Old forum profile</span></span>
        <span class="oc-severity-card-level">Resolved</span>
      </summary>
      <div class="oc-severity-card-body"><p>The profile was removed on 2 October 2026.</p></div>
    </details>
    </div>
    """
}
```

### Levels

Four levels on theme tokens: `--low` (success), `--medium` (warning), `--high` (destructive) and `--critical` (a deeper red with a filled badge).

#### All levels

HTML:

```html
<div class="w-full">
  <details class="oc-severity-card oc-severity-card--low"><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Public profile photo</span></span><span class="oc-severity-card-level">Low</span></summary><div class="oc-severity-card-body"><p>Visible on two sites.</p></div></details>
  <details class="oc-severity-card oc-severity-card--medium"><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Phone number in a directory</span></span><span class="oc-severity-card-level">Medium</span></summary><div class="oc-severity-card-body"><p>Ask the directory to remove it.</p></div></details>
  <details class="oc-severity-card oc-severity-card--high"><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Password in a leak</span></span><span class="oc-severity-card-level">High</span></summary><div class="oc-severity-card-body"><p>Change it now.</p></div></details>
  <details class="oc-severity-card oc-severity-card--critical"><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Bank details on a dark web market</span></span><span class="oc-severity-card-level">Critical</span></summary><div class="oc-severity-card-body"><p>Call your bank.</p></div></details>
</div>
```

React:

```tsx
import { SeverityCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="w-full">
      <SeverityCard level="low" title="Public profile photo"><p>Visible on two sites.</p></SeverityCard>
      <SeverityCard level="medium" title="Phone number in a directory"><p>Ask the directory to remove it.</p></SeverityCard>
      <SeverityCard level="high" title="Password in a leak"><p>Change it now.</p></SeverityCard>
      <SeverityCard level="critical" title="Bank details on a dark web market"><p>Call your bank.</p></SeverityCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSeverityCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="w-full">
    <OcSeverityCard level="low" title="Public profile photo"><p>Visible on two sites.</p></OcSeverityCard>
    <OcSeverityCard level="medium" title="Phone number in a directory"><p>Ask the directory to remove it.</p></OcSeverityCard>
    <OcSeverityCard level="high" title="Password in a leak"><p>Change it now.</p></OcSeverityCard>
    <OcSeverityCard level="critical" title="Bank details on a dark web market"><p>Call your bank.</p></OcSeverityCard>
  </div>
</template>
```

Blade:

```blade
<div class="w-full">
    <x-oc::severity-card level="low" title="Public profile photo"><p>Visible on two sites.</p></x-oc::severity-card>
    <x-oc::severity-card level="medium" title="Phone number in a directory"><p>Ask the directory to remove it.</p></x-oc::severity-card>
    <x-oc::severity-card level="high" title="Password in a leak"><p>Change it now.</p></x-oc::severity-card>
    <x-oc::severity-card level="critical" title="Bank details on a dark web market"><p>Call your bank.</p></x-oc::severity-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SeverityCardAllLevels extends Component
{
    public array $findings = [
        ['level' => 'low', 'title' => 'Public profile photo', 'advice' => 'Visible on two sites.'],
        ['level' => 'medium', 'title' => 'Phone number in a directory', 'advice' => 'Ask the directory to remove it.'],
        ['level' => 'high', 'title' => 'Password in a leak', 'advice' => 'Change it now.'],
        ['level' => 'critical', 'title' => 'Bank details on a dark web market', 'advice' => 'Call your bank.'],
    ];

    public function render()
    {
        return view('livewire.severity-card-all-levels');
    }
}

{{-- resources/views/livewire/severity-card-all-levels.blade.php --}}
<div class="w-full">
    @foreach ($findings as $finding)
        <x-oc::severity-card :level="$finding['level']" :title="$finding['title']"><p>{{ $finding['advice'] }}</p></x-oc::severity-card>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="w-full">
      <details class="oc-severity-card oc-severity-card--low"><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Public profile photo</span></span><span class="oc-severity-card-level">Low</span></summary><div class="oc-severity-card-body"><p>Visible on two sites.</p></div></details>
      <details class="oc-severity-card oc-severity-card--medium"><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Phone number in a directory</span></span><span class="oc-severity-card-level">Medium</span></summary><div class="oc-severity-card-body"><p>Ask the directory to remove it.</p></div></details>
      <details class="oc-severity-card oc-severity-card--high"><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Password in a leak</span></span><span class="oc-severity-card-level">High</span></summary><div class="oc-severity-card-body"><p>Change it now.</p></div></details>
      <details class="oc-severity-card oc-severity-card--critical"><summary class="oc-severity-card-head"><span class="oc-severity-card-main"><span class="oc-severity-card-title">Bank details on a dark web market</span></span><span class="oc-severity-card-level">Critical</span></summary><div class="oc-severity-card-body"><p>Call your bank.</p></div></details>
    </div>
    """
}
```

### Compact rows and the calm level

For a list of alerts ("Attention"): `compact` renders one row per alert, a `div` without a chevron or anything to open. The start border and the tint follow the level; the content is a line of text, tags and the level badge, actions go at the end of the row. The new level `--calm` (info color) marks an all-clear.

#### Severity card - compact rows

HTML:

```html
<div class="w-full">
  <div class="oc-severity-card oc-severity-card--critical oc-severity-card--compact">
    <div class="oc-severity-card-head">
      <span class="oc-severity-card-main">
        <span class="oc-severity-card-title">Team 3 left the game area</span>
        <span class="oc-severity-card-text">Outside the zone for 4 minutes.</span>
        <span class="oc-severity-card-tags"><span class="oc-severity-card-tag">Team 3</span></span>
      </span>
      <span class="oc-severity-card-level">Critical</span>
    </div>
  </div>
  <div class="oc-severity-card oc-severity-card--high oc-severity-card--compact">
    <div class="oc-severity-card-head">
      <span class="oc-severity-card-main">
        <span class="oc-severity-card-title">Location refused</span>
        <span class="oc-severity-card-text">No GPS since the last stop.</span>
        <span class="oc-severity-card-tags">
          <span class="oc-severity-card-tag">Team 5</span>
          <span class="oc-severity-card-tag">Team 6</span>
        </span>
      </span>
      <span class="oc-severity-card-level">High</span>
    </div>
  </div>
  <div class="oc-severity-card oc-severity-card--medium oc-severity-card--compact">
    <div class="oc-severity-card-head">
      <span class="oc-severity-card-main">
        <span class="oc-severity-card-title">Stop 4 takes long</span>
        <span class="oc-severity-card-text">Average 12 minutes, planned 8.</span>
      </span>
      <span class="oc-severity-card-level">Medium</span>
    </div>
  </div>
  <div class="oc-severity-card oc-severity-card--low oc-severity-card--compact">
    <div class="oc-severity-card-head">
      <span class="oc-severity-card-main">
        <span class="oc-severity-card-title">Hint used twice</span>
        <span class="oc-severity-card-text">Question 7.</span>
        <span class="oc-severity-card-tags"><span class="oc-severity-card-tag">Team 1</span></span>
      </span>
      <span class="oc-severity-card-level">Low</span>
    </div>
  </div>
  <div class="oc-severity-card oc-severity-card--calm oc-severity-card--compact">
    <div class="oc-severity-card-head">
      <span class="oc-severity-card-main">
        <span class="oc-severity-card-title">All teams on route</span>
        <span class="oc-severity-card-text">Last check 1 minute ago.</span>
      </span>
      <span class="oc-severity-card-level">Calm</span>
    </div>
  </div>
</div>
```

React:

```tsx
import { SeverityCard } from "@birdycom/omniaui-react";

export function AttentionList() {
  return (
    <div>
      <SeverityCard compact level="critical" title="Team 3 left the game area" tags={["Team 3"]}>Outside the zone for 4 minutes.</SeverityCard>
      <SeverityCard compact level="high" title="Location refused" tags={["Team 5", "Team 6"]}>No GPS since the last stop.</SeverityCard>
      <SeverityCard compact level="medium" title="Stop 4 takes long">Average 12 minutes, planned 8.</SeverityCard>
      <SeverityCard compact level="low" title="Hint used twice" tags={["Team 1"]}>Question 7.</SeverityCard>
      <SeverityCard compact level="calm" title="All teams on route">Last check 1 minute ago.</SeverityCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSeverityCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div>
    <OcSeverityCard compact level="critical" title="Team 3 left the game area" :tags="['Team 3']">Outside the zone for 4 minutes.</OcSeverityCard>
    <OcSeverityCard compact level="high" title="Location refused" :tags="['Team 5', 'Team 6']">No GPS since the last stop.</OcSeverityCard>
    <OcSeverityCard compact level="medium" title="Stop 4 takes long">Average 12 minutes, planned 8.</OcSeverityCard>
    <OcSeverityCard compact level="low" title="Hint used twice" :tags="['Team 1']">Question 7.</OcSeverityCard>
    <OcSeverityCard compact level="calm" title="All teams on route">Last check 1 minute ago.</OcSeverityCard>
  </div>
</template>
```

Blade:

```blade
<div>
    <x-oc::severity-card compact level="critical" title="Team 3 left the game area" :tags="['Team 3']">Outside the zone for 4 minutes.</x-oc::severity-card>
    <x-oc::severity-card compact level="high" title="Location refused" :tags="['Team 5', 'Team 6']">No GPS since the last stop.</x-oc::severity-card>
    <x-oc::severity-card compact level="medium" title="Stop 4 takes long">Average 12 minutes, planned 8.</x-oc::severity-card>
    <x-oc::severity-card compact level="low" title="Hint used twice" :tags="['Team 1']">Question 7.</x-oc::severity-card>
    <x-oc::severity-card compact level="calm" title="All teams on route">Last check 1 minute ago.</x-oc::severity-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AttentionList extends Component
{
    public array $alerts = [
        ['level' => 'critical', 'title' => 'Team 3 left the game area', 'text' => 'Outside the zone for 4 minutes.', 'tags' => ['Team 3']],
        ['level' => 'high', 'title' => 'Location refused', 'text' => 'No GPS since the last stop.', 'tags' => ['Team 5', 'Team 6']],
        ['level' => 'medium', 'title' => 'Stop 4 takes long', 'text' => 'Average 12 minutes, planned 8.', 'tags' => []],
        ['level' => 'low', 'title' => 'Hint used twice', 'text' => 'Question 7.', 'tags' => ['Team 1']],
        ['level' => 'calm', 'title' => 'All teams on route', 'text' => 'Last check 1 minute ago.', 'tags' => []],
    ];

    public function dismiss(int $index): void
    {
        unset($this->alerts[$index]);
    }

    public function render()
    {
        return view('livewire.attention-list');
    }
}

{{-- resources/views/livewire/attention-list.blade.php --}}
<div>
    @foreach ($alerts as $i => $alert)
        <x-oc::severity-card compact :level="$alert['level']" :title="$alert['title']" :tags="$alert['tags']" wire:key="alert-{{ $i }}">
            {{ $alert['text'] }}
            <x-slot:actions><button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" wire:click="dismiss({{ $i }})">Dismiss</button></x-slot:actions>
        </x-oc::severity-card>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="w-full">
      <div class="oc-severity-card oc-severity-card--critical oc-severity-card--compact">
        <div class="oc-severity-card-head">
          <span class="oc-severity-card-main">
            <span class="oc-severity-card-title">Team 3 left the game area</span>
            <span class="oc-severity-card-text">Outside the zone for 4 minutes.</span>
            <span class="oc-severity-card-tags"><span class="oc-severity-card-tag">Team 3</span></span>
          </span>
          <span class="oc-severity-card-level">Critical</span>
        </div>
      </div>
      <div class="oc-severity-card oc-severity-card--high oc-severity-card--compact">
        <div class="oc-severity-card-head">
          <span class="oc-severity-card-main">
            <span class="oc-severity-card-title">Location refused</span>
            <span class="oc-severity-card-text">No GPS since the last stop.</span>
            <span class="oc-severity-card-tags">
              <span class="oc-severity-card-tag">Team 5</span>
              <span class="oc-severity-card-tag">Team 6</span>
            </span>
          </span>
          <span class="oc-severity-card-level">High</span>
        </div>
      </div>
      <div class="oc-severity-card oc-severity-card--medium oc-severity-card--compact">
        <div class="oc-severity-card-head">
          <span class="oc-severity-card-main">
            <span class="oc-severity-card-title">Stop 4 takes long</span>
            <span class="oc-severity-card-text">Average 12 minutes, planned 8.</span>
          </span>
          <span class="oc-severity-card-level">Medium</span>
        </div>
      </div>
      <div class="oc-severity-card oc-severity-card--low oc-severity-card--compact">
        <div class="oc-severity-card-head">
          <span class="oc-severity-card-main">
            <span class="oc-severity-card-title">Hint used twice</span>
            <span class="oc-severity-card-text">Question 7.</span>
            <span class="oc-severity-card-tags"><span class="oc-severity-card-tag">Team 1</span></span>
          </span>
          <span class="oc-severity-card-level">Low</span>
        </div>
      </div>
      <div class="oc-severity-card oc-severity-card--calm oc-severity-card--compact">
        <div class="oc-severity-card-head">
          <span class="oc-severity-card-main">
            <span class="oc-severity-card-title">All teams on route</span>
            <span class="oc-severity-card-text">Last check 1 minute ago.</span>
          </span>
          <span class="oc-severity-card-level">Calm</span>
        </div>
      </div>
    </div>
    """
}
```

## Reference

Slots: icon, title, tags, level, body, actions. Level color: `--oc-severity-color`.

| Class / attribute | Description |
| --- | --- |
| `details.oc-severity-card` | Card. Levels: `--calm` (0.18.0, info color), `--low`, `--medium`, `--high`, `--critical`. State: `.is-resolved` |
| `summary.oc-severity-card-head` | Head row with chevron |
| `.oc-severity-card-icon / -main / -title` | Icon, text column, title in the level color |
| `.oc-severity-card-tags / -tag` | Small monospace tags |
| `.oc-severity-card-level` | Level badge |
| `.oc-severity-card-body / -actions` | Explanation and buttons |
| `div.oc-severity-card--compact` | One row for a list of alerts (0.18.0): start border and tint of the level, no chevron, nothing to open; actions at the end of the row. Prop `compact`. |
| `.oc-severity-card-text` | A line of text under the title in a compact row (0.18.0); the children of the wrapper. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { SeverityCard } from "@birdycom/omniaui-react";
<SeverityCard />
<!-- Vue -->
import { OcSeverityCard } from "@birdycom/omniaui-vue";
<OcSeverityCard />
<!-- Laravel Blade -->
<x-oc::severity-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/severity-card.json` (also in the npm package).

### React

#### `<SeverityCard>`

`details.oc-severity-card`: expandable card colored by risk level.

| Prop | Type | Description |
| --- | --- | --- |
| `level` _required_ | `SeverityLevel` |  |
| `title` _required_ | `ReactNode` |  |
| `tags` | `ReactNode[]` | Small tags under the title, e.g. ["email", "password"]. |
| `levelLabel` | `ReactNode` | Badge text; default the level name ("High"). |
| `icon` | `ReactNode` |  |
| `resolved` | `boolean` | Neutral colors (the finding is handled). |
| `actions` | `ReactNode` |  |
| `name` | `string` | Exclusive group: cards with the same name open one at a time. |
| `compact` | `boolean` | 0.18.0: one row for a list of alerts (`.oc-severity-card--compact`, a div): children are a line of text, actions at the end. |

Also accepts the attributes of `Omit<DetailsHTMLAttributes<HTMLDetailsElement>, "title">`.

### Vue

#### `<OcSeverityCard>`

Expandable card colored by risk level. v-model:open. Cards with the same `name` open one at a time. Slots: icon, default (body), actions. Classes: details.oc-severity-card(--low/--medium/--high/--critical, .is-resolved), -head, -icon, -main, -title, -tags, -tag, -level, -body, -actions 0.18.0: level "calm"; `compact`: one row (div, no details, .oc-severity-card--compact): default slot as a line of text (-text), actions at the end.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` _required_ | `'calm' \| 'low' \| 'medium' \| 'high' \| 'critical'` | — |  |
| `title` _required_ | `string` | — |  |
| `tags` | `string[]` | — |  |
| `levelLabel` | `string` | — |  |
| `resolved` | `boolean` | — |  |
| `name` | `string` | — |  |
| `compact` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Slot |
| --- |
| `icon` |
| `default` |
| `actions` |

### Blade

#### `<x-oc::severity-card>`

| Prop | Default |
| --- | --- |
| `level` | `'medium'` |
| `title` | — |
| `tags` | `[]` |
| `levelLabel` | `null` |
| `resolved` | `false` |
| `name` | `null` |
| `open` | `false` |
| `icon` | `null` |
| `actions` | `null` |
| `compact` | `false` |

## Browser support

The open animation needs `::details-content` and `interpolate-size`; elsewhere the card opens instantly.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `details name` | ✓ 120 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 106 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 25.0 | ✓ 80 |
| [`::details-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::details-content) | ✓ 131 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 116 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 29.0 | ✓ 87 |
| [`interpolate-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size) | ✓ 129 | ✓ 129 | ✕ | ✕ | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- ::details-content, Safari: Does not support chaining pseudo-elements after ::details-content. See bug 283446.
- ::details-content, Safari iOS: Does not support chaining pseudo-elements after ::details-content. See bug 283446.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-severity-card.css`. Wrappers: React `SeverityCard`, Vue `OcSeverityCard`, Blade `<x-oc::severity-card>`.

- [Accordion](./accordion.md)
- [Alert](./alert.md)
- [MDN: ::details-content](https://developer.mozilla.org/en-US/docs/Web/CSS/::details-content)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-severity-card.css` | Styles |
| `packages/ui/snippets/severity-card.html` | Copy-paste markup |
| `packages/react/src/components/SeverityCard.tsx` / `packages/vue/src/components/OcSeverityCard.vue` | Wrappers |
| `resources/views/components/severity-card.blade.php` | Laravel: `<x-oc::severity-card>` |
