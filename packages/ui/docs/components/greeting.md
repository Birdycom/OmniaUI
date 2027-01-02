# Greeting

Source: https://omniaui.eu/ui/components/greeting (version 0.19.10)

The header of a dashboard: a time-of-day greeting ("Good morning, Ada"), today's date and a few actions. CSS cannot read the clock, so your app or the wrapper picks the time-of-day modifier. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Morning

The modifier only tints the icon tile, the eyebrow and the name. The date is a `<time datetime>` element. Snippet: `packages/ui/snippets/greeting.html`.

#### Morning greeting

HTML:

```html
<header class="oc-greeting oc-greeting--morning w-full">
  <span class="oc-greeting-icon" aria-hidden="true"><svg data-icon="mdi:white-balance-sunny" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg></span>
  <div class="oc-greeting-body">
    <p class="oc-greeting-eyebrow">Dashboard</p>
    <h2 class="oc-greeting-title">Good morning, <span class="oc-greeting-name">Ada</span></h2>
    <time class="oc-greeting-date" datetime="2026-10-15">Thursday 15 October 2026</time>
  </div>
  <div class="oc-greeting-actions">
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Agenda</button>
    <button class="oc-btn oc-btn--sm" type="button">New project</button>
  </div>
</header>
```

React:

```tsx
{/* The time of day (morning, afternoon, evening) and the date come from the current time */}
<Greeting
  className="w-full"
  name="Ada"
  eyebrow="Dashboard"
  icon={<Webicon name="mdi:white-balance-sunny" bare />}
  actions={<>
    <Button variant="outline" size="sm">Agenda</Button>
    <Button size="sm">New project</Button>
  </>}
/>
```

Vue:

```vue
<OcGreeting class="w-full" name="Ada" eyebrow="Dashboard">
  <template #icon><OcWebicon name="mdi:white-balance-sunny" bare /></template>
  <template #actions>
    <OcButton variant="outline" size="sm">Agenda</OcButton>
    <OcButton size="sm">New project</OcButton>
  </template>
</OcGreeting>
```

Blade:

```blade
<x-oc::greeting class="w-full" :name="auth()->user()?->name ?? 'Ada'" eyebrow="Dashboard">
    <x-slot:icon><x-oc::webicon name="mdi:white-balance-sunny" bare /></x-slot:icon>
    <x-slot:actions>
        <x-oc::button variant="outline" size="sm" href="/agenda">Agenda</x-oc::button>
        <x-oc::button size="sm" href="/projects/create">New project</x-oc::button>
    </x-slot:actions>
</x-oc::greeting>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DashboardGreeting extends Component
{
    public string $name = 'Ada';

    public function newProject(): void
    {
        $this->redirect('/projects/create', navigate: true);
    }

    public function render()
    {
        return view('livewire.dashboard-greeting');
    }
}

{{-- resources/views/livewire/dashboard-greeting.blade.php --}}
<div>
    <x-oc::greeting class="w-full" :name="$name" eyebrow="Dashboard">
        <x-slot:icon><x-oc::webicon name="mdi:white-balance-sunny" bare /></x-slot:icon>
        <x-slot:actions>
            <x-oc::button variant="outline" size="sm" href="/agenda" wire:navigate>Agenda</x-oc::button>
            <x-oc::button size="sm" wire:click="newProject">New project</x-oc::button>
        </x-slot:actions>
    </x-oc::greeting>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-greeting oc-greeting--morning w-full">
      <span class="oc-greeting-icon" aria-hidden="true"><svg data-icon="mdi:white-balance-sunny" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg></span>
      <div class="oc-greeting-body">
        <p class="oc-greeting-eyebrow">Dashboard</p>
        <h2 class="oc-greeting-title">Good morning, <span class="oc-greeting-name">Ada</span></h2>
        <time class="oc-greeting-date" datetime="2026-10-15">Thursday 15 October 2026</time>
      </div>
      <div class="oc-greeting-actions">
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Agenda</button>
        <button class="oc-btn oc-btn--sm" type="button">New project</button>
      </div>
    </header>
    """
}
```

### Evening, large

`--evening` uses a violet tint and a moon. `--lg` gives a bigger title for a start page. The date below is written the way some locales do (lower-case weekday); `::first-letter` capitalises it.

#### Evening greeting, large

HTML:

```html
<header class="oc-greeting oc-greeting--evening oc-greeting--lg w-full">
  <span class="oc-greeting-icon" aria-hidden="true"><svg data-icon="mdi:weather-night" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg></span>
  <div class="oc-greeting-body">
    <h2 class="oc-greeting-title">Bonsoir, <span class="oc-greeting-name">Ada</span></h2>
    <time class="oc-greeting-date" datetime="2026-10-15" lang="fr">jeudi 15 octobre 2026</time>
  </div>
</header>
```

React:

```tsx
<Greeting
  className="w-full"
  size="lg"
  name="Ada"
  timeOfDay="evening"
  words={{ morning: "Bonjour", afternoon: "Bon après-midi", evening: "Bonsoir" }}
  locale="fr"
  lang="fr"
  icon={<Webicon name="mdi:weather-night" bare />}
/>
```

Vue:

```vue
<OcGreeting
  class="w-full"
  size="lg"
  name="Ada"
  time-of-day="evening"
  :words="{ morning: 'Bonjour', afternoon: 'Bon après-midi', evening: 'Bonsoir' }"
  locale="fr"
  lang="fr"
>
  <template #icon><OcWebicon name="mdi:weather-night" bare /></template>
</OcGreeting>
```

Blade:

```blade
<x-oc::greeting
    class="w-full"
    lg
    name="Ada"
    time="evening"
    :words="['morning' => 'Bonjour', 'afternoon' => 'Bon après-midi', 'evening' => 'Bonsoir']"
    :date="now()->locale('fr')"
    lang="fr"
>
    <x-slot:icon><x-oc::webicon name="mdi:weather-night" bare /></x-slot:icon>
</x-oc::greeting>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class FrenchGreeting extends Component
{
    public string $name = 'Ada';

    /** @var array<string, string> */
    public array $words = ['morning' => 'Bonjour', 'afternoon' => 'Bon après-midi', 'evening' => 'Bonsoir'];

    public function render()
    {
        return view('livewire.french-greeting');
    }
}

{{-- resources/views/livewire/french-greeting.blade.php --}}
<div>
    <x-oc::greeting class="w-full" lg :name="$name" :words="$words" :date="now()->locale('fr')" lang="fr">
        <x-slot:icon><x-oc::webicon name="mdi:weather-night" bare /></x-slot:icon>
    </x-oc::greeting>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-greeting oc-greeting--evening oc-greeting--lg w-full">
      <span class="oc-greeting-icon" aria-hidden="true"><svg data-icon="mdi:weather-night" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg></span>
      <div class="oc-greeting-body">
        <h2 class="oc-greeting-title">Bonsoir, <span class="oc-greeting-name">Ada</span></h2>
        <time class="oc-greeting-date" datetime="2026-10-15" lang="fr">jeudi 15 octobre 2026</time>
      </div>
    </header>
    """
}
```

### Picking the modifier

Morning is 05:00 to 12:00, afternoon 12:00 to 18:00, evening the rest. The React and Vue wrappers do this for you (pass `name` and optionally `date`); in Blade the component uses `now()`. Format the date with `Intl.DateTimeFormat` in the user's locale.

## Reference

Slots: icon, eyebrow, title, date, actions. Tint: `--oc-greeting-color`.

| Class / attribute | Description |
| --- | --- |
| `.oc-greeting` | Header row (wraps). Modifiers: `--morning`, `--afternoon`, `--evening`, `--lg` |
| `.oc-greeting-icon` | Tinted icon tile |
| `.oc-greeting-body / -eyebrow / -title / -name` | Text column, small label, heading, highlighted name |
| `time.oc-greeting-date` | Today's date |
| `.oc-greeting-actions` | Buttons at the end |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Greeting } from "@birdycom/omniaui-react";
<Greeting />
<!-- Vue -->
import { OcGreeting } from "@birdycom/omniaui-vue";
<OcGreeting />
<!-- Laravel Blade -->
<x-oc::greeting />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/greeting.json` (also in the npm package).

### React

#### `<Greeting>`

`.oc-greeting`: dashboard greeting with date and actions.

| Prop | Type | Description |
| --- | --- | --- |
| `name` | `ReactNode` |  |
| `date` | `Date` | The moment to greet for (default: now). Also shown as the date. |
| `timeOfDay` | `GreetingTimeOfDay` | Force a time of day instead of computing it. |
| `words` | `Partial<Record<GreetingTimeOfDay, string>>` | Translated greetings, e.g. `{ morning: "Goedemorgen", ... }`. |
| `locale` | `string` | Locale for the date text (default: the browser locale). |
| `hideDate` | `boolean` | Hide the date line. |
| `eyebrow` | `ReactNode` |  |
| `icon` | `ReactNode` |  |
| `actions` | `ReactNode` |  |
| `size` | `"lg"` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcGreeting>`

Dashboard greeting. The time of day comes from `date` (default now): morning 05-12, afternoon 12-18, evening otherwise. Slots: icon, actions. Classes: .oc-greeting(--morning/--afternoon/--evening/--lg), -icon, -body, -eyebrow, -title, -name, -date, -actions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — |  |
| `date` | `Date` | — |  |
| `timeOfDay` | `TimeOfDay` | — |  |
| `words` | `Partial<Record<TimeOfDay, string>>` | — | Translated greetings, e.g. { morning: 'Goedemorgen' }. |
| `locale` | `string` | — |  |
| `hideDate` | `boolean` | — |  |
| `eyebrow` | `string` | — |  |
| `size` | `'lg'` | — |  |

| Slot |
| --- |
| `icon` |
| `actions` |

### Blade

#### `<x-oc::greeting>`

| Prop | Default |
| --- | --- |
| `name` | `null` |
| `time` | `null` |
| `words` | `[]` |
| `date` | `null` |
| `format` | `'dddd D MMMM YYYY'` |
| `eyebrow` | `null` |
| `lg` | `false` |
| `hideDate` | `false` |
| `icon` | `null` |
| `actions` | `null` |

## Browser support

Plain layout CSS; `text-wrap: balance` is an enhancement.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`text-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap) | ✓ 114 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 100 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 23.0 | ✓ 76 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`clamp()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/clamp) | ✓ 79 | ✓ 79 | ✓ 75 | ✓ 13.1 | ✓ 66 | ✓ 79 | ✓ 79 | ✓ 13.4 | ✓ 12.0 | ✓ 57 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-greeting.css`. Wrappers: React `Greeting`, Vue `OcGreeting`, Blade `<x-oc::greeting>`.

- [Page header](./page-header.md)
- [Stat card](./stat-card.md)
- [MDN: Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-greeting.css` | Styles |
| `packages/ui/snippets/greeting.html` | Copy-paste markup |
| `packages/react/src/components/Greeting.tsx` / `packages/vue/src/components/OcGreeting.vue` | Wrappers |
| `resources/views/components/greeting.blade.php` | Laravel: `<x-oc::greeting>` |
