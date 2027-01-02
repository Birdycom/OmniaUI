# Group

Source: https://omniaui.eu/ui/components/group (version 0.19.10)

One section inside a panel or a widget: a title, a short status on the right in a color (`2 busy`), a muted line under it and the content. Consecutive groups get a hairline between them. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/group.html`.

### Groups in a panel

#### Group - groups in a panel

HTML:

```html
<div class="oc-card oc-card--px-1 inline-size-cap-26 oc-card--pt-0 oc-card--pb-0.5">
  <section class="oc-group">
    <header class="oc-group__head"><h2 class="oc-group__title">Service 1</h2><span class="oc-group__aside" data-tone="busy">2 busy</span></header>
    <p class="oc-group__meta">Plan Team · resets Monday</p>
    <div class="oc-meter-list oc-meter-list--dense">
    <div class="oc-meter-row" style="--oc-meter: 46%"><span class="oc-meter-row__label">Session</span><span class="oc-meter-row__value"><strong>46%</strong> · 23k / 50k</span><span class="oc-meter-row__bar" role="meter" aria-label="Session" aria-valuemin="0" aria-valuemax="100" aria-valuenow="46"></span></div>
    <div class="oc-meter-row" data-level="warn" style="--oc-meter: 78%"><span class="oc-meter-row__label">Week</span><span class="oc-meter-row__value"><strong>78%</strong> · 1.6M / 2M</span><span class="oc-meter-row__bar" role="meter" aria-label="Week" aria-valuemin="0" aria-valuemax="100" aria-valuenow="78"></span></div>
    </div>
  </section>
  <section class="oc-group">
    <header class="oc-group__head"><h2 class="oc-group__title">Service 2</h2><span class="oc-group__aside">idle</span></header>
    <p class="oc-group__meta">Plan Free</p>
    <div class="oc-meter-list oc-meter-list--dense">
    <div class="oc-meter-row" style="--oc-meter: 12%"><span class="oc-meter-row__label">Day</span><span class="oc-meter-row__value"><strong>12%</strong> · 6 / 50 requests</span><span class="oc-meter-row__bar" role="meter" aria-label="Day" aria-valuemin="0" aria-valuemax="100" aria-valuenow="12"></span></div>
    </div>
  </section>
  <section class="oc-group">
    <header class="oc-group__head"><h2 class="oc-group__title">Service 3</h2><span class="oc-group__aside" data-tone="error">limit reached</span></header>
    <p class="oc-group__meta">Plan Free · resets in 3 h</p>
    <div class="oc-meter-list oc-meter-list--dense">
    <div class="oc-meter-row" data-level="critical" style="--oc-meter: 100%"><span class="oc-meter-row__label">Day</span><span class="oc-meter-row__value"><strong>100%</strong> · 50 / 50 requests</span><span class="oc-meter-row__bar" role="meter" aria-label="Day" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"></span></div>
    </div>
  </section>
</div>
```

React:

```tsx
import { Card, Group, MeterList, MeterRow } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Card className="p-inline-1 inline-size-cap-26 pt-0 pb-0.5">
      <Group title="Service 1" aside="2 busy" asideTone="busy" meta="Plan Team · resets Monday">
        <MeterList variant="dense">
          <MeterRow label="Session" percent={46} value="23k / 50k" />
          <MeterRow label="Week" percent={78} value="1.6M / 2M" level="warn" />
        </MeterList>
      </Group>
      <Group title="Service 2" aside="idle" meta="Plan Free">
        <MeterList variant="dense">
          <MeterRow label="Day" percent={12} value="6 / 50 requests" />
        </MeterList>
      </Group>
      <Group title="Service 3" aside="limit reached" asideTone="error" meta="Plan Free · resets in 3 h">
        <MeterList variant="dense">
          <MeterRow label="Day" percent={100} value="50 / 50 requests" level="critical" />
        </MeterList>
      </Group>
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard, OcGroup, OcMeterList, OcMeterRow } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcCard class="oc-card--px-1 inline-size-cap-26 oc-card--pt-0 oc-card--pb-0.5">
    <OcGroup title="Service 1" aside="2 busy" aside-tone="busy" meta="Plan Team · resets Monday">
      <OcMeterList variant="dense">
        <OcMeterRow label="Session" :percent="46" value="23k / 50k" />
        <OcMeterRow label="Week" :percent="78" value="1.6M / 2M" level="warn" />
      </OcMeterList>
    </OcGroup>
    <OcGroup title="Service 2" aside="idle" meta="Plan Free">
      <OcMeterList variant="dense">
        <OcMeterRow label="Day" :percent="12" value="6 / 50 requests" />
      </OcMeterList>
    </OcGroup>
    <OcGroup title="Service 3" aside="limit reached" aside-tone="error" meta="Plan Free · resets in 3 h">
      <OcMeterList variant="dense">
        <OcMeterRow label="Day" :percent="100" value="50 / 50 requests" level="critical" />
      </OcMeterList>
    </OcGroup>
  </OcCard>
</template>
```

Blade:

```blade
<x-oc::card class="oc-card--px-1 inline-size-cap-26 oc-card--pt-0 oc-card--pb-0.5">
    <x-oc::group title="Service 1" aside="2 busy" tone="busy" meta="Plan Team · resets Monday">
        <x-oc::meter-list variant="dense">
            <x-oc::meter-row label="Session" :percent="46" value="23k / 50k" />
            <x-oc::meter-row label="Week" :percent="78" value="1.6M / 2M" level="warn" />
        </x-oc::meter-list>
    </x-oc::group>
    <x-oc::group title="Service 2" aside="idle" meta="Plan Free">
        <x-oc::meter-list variant="dense">
            <x-oc::meter-row label="Day" :percent="12" value="6 / 50 requests" />
        </x-oc::meter-list>
    </x-oc::group>
    <x-oc::group title="Service 3" aside="limit reached" tone="error" meta="Plan Free · resets in 3 h">
        <x-oc::meter-list variant="dense">
            <x-oc::meter-row label="Day" :percent="100" value="50 / 50 requests" level="critical" />
        </x-oc::meter-list>
    </x-oc::group>
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class GroupGroupsInAPanel extends Component
{
    /** Usage per service; meter-row picks warn from 75% and critical from 90%. */
    public array $services = [
        ['title' => 'Service 1', 'aside' => '2 busy', 'tone' => 'busy', 'meta' => 'Plan Team · resets Monday', 'meters' => [
            ['label' => 'Session', 'percent' => 46, 'value' => '23k / 50k'],
            ['label' => 'Week', 'percent' => 78, 'value' => '1.6M / 2M'],
        ]],
        ['title' => 'Service 2', 'aside' => 'idle', 'tone' => null, 'meta' => 'Plan Free', 'meters' => [
            ['label' => 'Day', 'percent' => 12, 'value' => '6 / 50 requests'],
        ]],
        ['title' => 'Service 3', 'aside' => 'limit reached', 'tone' => 'error', 'meta' => 'Plan Free · resets in 3 h', 'meters' => [
            ['label' => 'Day', 'percent' => 100, 'value' => '50 / 50 requests'],
        ]],
    ];

    public function render()
    {
        return view('livewire.group-groups-in-a-panel');
    }
}

{{-- resources/views/livewire/group-groups-in-a-panel.blade.php --}}
<x-oc::card class="oc-card--px-1 inline-size-cap-26 oc-card--pt-0 oc-card--pb-0.5">
    @foreach ($services as $service)
        <x-oc::group :title="$service['title']" :aside="$service['aside']" :tone="$service['tone']" :meta="$service['meta']">
            <x-oc::meter-list variant="dense">
                @foreach ($service['meters'] as $meter)
                    <x-oc::meter-row :label="$meter['label']" :percent="$meter['percent']" :value="$meter['value']" />
                @endforeach
            </x-oc::meter-list>
        </x-oc::group>
    @endforeach
</x-oc::card>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card oc-card--px-1 inline-size-cap-26 oc-card--pt-0 oc-card--pb-0.5">
      <section class="oc-group">
        <header class="oc-group__head"><h2 class="oc-group__title">Service 1</h2><span class="oc-group__aside" data-tone="busy">2 busy</span></header>
        <p class="oc-group__meta">Plan Team · resets Monday</p>
        <div class="oc-meter-list oc-meter-list--dense">
        <div class="oc-meter-row" style="--oc-meter: 46%"><span class="oc-meter-row__label">Session</span><span class="oc-meter-row__value"><strong>46%</strong> · 23k / 50k</span><span class="oc-meter-row__bar" role="meter" aria-label="Session" aria-valuemin="0" aria-valuemax="100" aria-valuenow="46"></span></div>
        <div class="oc-meter-row" data-level="warn" style="--oc-meter: 78%"><span class="oc-meter-row__label">Week</span><span class="oc-meter-row__value"><strong>78%</strong> · 1.6M / 2M</span><span class="oc-meter-row__bar" role="meter" aria-label="Week" aria-valuemin="0" aria-valuemax="100" aria-valuenow="78"></span></div>
        </div>
      </section>
      <section class="oc-group">
        <header class="oc-group__head"><h2 class="oc-group__title">Service 2</h2><span class="oc-group__aside">idle</span></header>
        <p class="oc-group__meta">Plan Free</p>
        <div class="oc-meter-list oc-meter-list--dense">
        <div class="oc-meter-row" style="--oc-meter: 12%"><span class="oc-meter-row__label">Day</span><span class="oc-meter-row__value"><strong>12%</strong> · 6 / 50 requests</span><span class="oc-meter-row__bar" role="meter" aria-label="Day" aria-valuemin="0" aria-valuemax="100" aria-valuenow="12"></span></div>
        </div>
      </section>
      <section class="oc-group">
        <header class="oc-group__head"><h2 class="oc-group__title">Service 3</h2><span class="oc-group__aside" data-tone="error">limit reached</span></header>
        <p class="oc-group__meta">Plan Free · resets in 3 h</p>
        <div class="oc-meter-list oc-meter-list--dense">
        <div class="oc-meter-row" data-level="critical" style="--oc-meter: 100%"><span class="oc-meter-row__label">Day</span><span class="oc-meter-row__value"><strong>100%</strong> · 50 / 50 requests</span><span class="oc-meter-row__bar" role="meter" aria-label="Day" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"></span></div>
        </div>
      </section>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-group` | One section: padding 14px 0 6px; a hairline above every group that follows another. |
| `.oc-group__head` | Title and status on one line. |
| `.oc-group__title` | The title (an `h2` or `h3`); cut with an ellipsis when it is too long. |
| `.oc-group__aside[data-tone]` | Status on the right; `data-tone="busy\|ok\|warn\|error"` colors it. |
| `.oc-group__meta` | Muted line under the title. |
| `--oc-group-line` | Color of the hairline (glass hairline or border by default). |

React `<Group title aside asideTone meta>`, Vue `<OcGroup>`, Blade `<x-oc::group title aside tone meta>`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Group } from "@birdycom/omniaui-react";
<Group />
<!-- Vue -->
import { OcGroup } from "@birdycom/omniaui-vue";
<OcGroup />
<!-- Laravel Blade -->
<x-oc::group />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/group.json` (also in the npm package).

### React

#### `<Group>`

One section in a panel (`.oc-group`): title, status on the right, a muted line and the content.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `aside` | `ReactNode` | Short status on the right ("2 busy"). |
| `asideTone` | `"busy" \| "ok" \| "warn" \| "error"` | Color of the status. |
| `meta` | `ReactNode` | Muted line under the title. |
| `headingLevel` | `2 \| 3 \| 4` | Heading level of the title (default 2). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcGroup>`

One section in a panel: title, a status on the right (aside, asideTone), a muted line (meta) and the content.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `aside` | `string` | — |  |
| `asideTone` | `'busy' \| 'ok' \| 'warn' \| 'error'` | — |  |
| `meta` | `string` | — |  |
| `headingLevel` | `2 \| 3 \| 4` | `2` |  |

| Slot |
| --- |
| `aside` |
| `default` |

### Blade

#### `<x-oc::group>`

| Prop | Default |
| --- | --- |
| `title` | `''` |
| `aside` | `null` |
| `tone` | `null` |
| `meta` | `null` |
| `level` | `2` |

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
| `packages/ui/src/parts/app-group.css` | Styles |
| `packages/ui/snippets/group.html` | Copy-paste markup |
| `packages/react/src/components/Group.tsx` / `packages/vue/src/components/OcGroup.vue` | Wrappers |
| `resources/views/components/group.blade.php` | Laravel: `<x-oc::group>` |
