# Upgrade banner

Source: https://omniaui.eu/ui/components/upgrade-banner (version 0.19.10)

A soft callout for users on a free plan: what the limits are, how much they used, and a way to upgrade. Usage is shown with a native `<meter>` element. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Free plan with usage

The warning tone is friendly, not alarming. The dismiss button is optional: your app sets `hidden` on the banner and remembers the choice. Snippet: `packages/ui/snippets/upgrade-banner.html`.

#### Upgrade banner

HTML:

```html
<aside class="oc-upgrade-banner w-full" aria-label="Plan limits">
  <span class="oc-upgrade-banner-icon" aria-hidden="true"><svg data-icon="mdi:creation-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 4l2.5 5.5L17 12l-5.5 2.5L9 20l-2.5-5.5L1 12l5.5-2.5zm0 4.83L8 11l-2.17 1L8 13l1 2.17L10 13l2.17-1L10 11zM19 9l-1.26-2.74L15 5l2.74-1.25L19 1l1.25 2.75L23 5l-2.75 1.26zm0 14l-1.26-2.74L15 19l2.74-1.25L19 15l1.25 2.75L23 19l-2.75 1.26z" /></svg></span>
  <div class="oc-upgrade-banner-body">
    <p class="oc-upgrade-banner-title">You are on the free plan <span class="oc-upgrade-banner-plan">Free</span></p>
    <p class="oc-upgrade-banner-text">Free accounts keep up to 5 projects. Groups, exports and unlimited history come with <a href="#demo">Premium</a>.</p>
    <div class="oc-upgrade-banner-usage">
      <span>Projects</span>
      <meter class="oc-upgrade-banner-meter" min="0" max="5" low="3" high="4" optimum="0" value="4" aria-label="Projects used">4 of 5</meter>
      <span>4 / 5</span>
    </div>
  </div>
  <div class="oc-upgrade-banner-actions">
    <a class="oc-btn oc-btn--sm" href="#demo">Upgrade</a>
    <a class="oc-btn oc-btn--ghost oc-btn--sm" href="#demo">Compare plans</a>
  </div>
  <button class="oc-upgrade-banner-dismiss" type="button" aria-label="Dismiss">×</button>
</aside>
```

React:

```tsx
import { useState } from "react";
import { ButtonLink, UpgradeBanner, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  const [shown, setShown] = useState(true);
  if (!shown) return null;
  return (
    <UpgradeBanner
      aria-label="Plan limits"
      className="w-full"
      icon={<Webicon name="mdi:creation-outline" />}
      title="You are on the free plan"
      plan="Free"
      text={<>Free accounts keep up to 5 projects. Groups, exports and unlimited history come with <a href="/pricing">Premium</a>.</>}
      usage={{ label: "Projects", value: 4, max: 5 }}
      actions={
        <>
          <ButtonLink size="sm" href="/billing/upgrade">Upgrade</ButtonLink>
          <ButtonLink variant="ghost" size="sm" href="/pricing">Compare plans</ButtonLink>
        </>
      }
      onDismiss={() => setShown(false)}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcButton, OcUpgradeBanner, OcWebicon } from '@birdycom/omniaui-vue'

const shown = ref(true)
</script>

<template>
  <OcUpgradeBanner
    v-if="shown"
    class="w-full"
    title="You are on the free plan"
    plan="Free"
    :usage="{ label: 'Projects', value: 4, max: 5 }"
    dismissible
    @dismiss="shown = false"
  >
    <template #icon><OcWebicon name="mdi:creation-outline" /></template>
    Free accounts keep up to 5 projects. Groups, exports and unlimited history come with <a href="/pricing">Premium</a>.
    <template #actions>
      <OcButton size="sm" href="/billing/upgrade">Upgrade</OcButton>
      <OcButton variant="ghost" size="sm" href="/pricing">Compare plans</OcButton>
    </template>
  </OcUpgradeBanner>
</template>
```

Blade:

```blade
{{-- dismiss-attributes: what the × does; here it removes the banner (Alpine), or use dismiss="method" in Livewire --}}
<x-oc::upgrade-banner title="You are on the free plan" plan="Free" usage="Projects" :used="4" :max="5" class="w-full"
    :dismiss-attributes="['x-data' => '', 'x-on:click' => '$el.closest(\'aside\').remove()']">
    <x-slot:icon><x-oc::webicon name="mdi:creation-outline" /></x-slot:icon>
    Free accounts keep up to 5 projects. Groups, exports and unlimited history come with <a href="/pricing">Premium</a>.
    <x-slot:actions>
        <x-oc::button size="sm" href="/billing/upgrade">Upgrade</x-oc::button>
        <x-oc::button variant="ghost" size="sm" href="/pricing">Compare plans</x-oc::button>
    </x-slot:actions>
</x-oc::upgrade-banner>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PlanLimits extends Component
{
    public int $projects = 4;

    public bool $dismissed = false;

    public function dismiss(): void
    {
        $this->dismissed = true;
    }

    public function render()
    {
        return view('livewire.plan-limits');
    }
}

{{-- resources/views/livewire/plan-limits.blade.php --}}
<div>
    {{-- dismiss="dismiss": the × runs dismiss() (wire:click); "Not now" does the same --}}
    @unless ($dismissed)
        <x-oc::upgrade-banner title="You are on the free plan" plan="Free" usage="Projects" :used="$projects" :max="5" dismiss="dismiss" class="w-full">
            <x-slot:icon><x-oc::webicon name="mdi:creation-outline" /></x-slot:icon>
            Free accounts keep up to 5 projects. Groups, exports and unlimited history come with <a href="/pricing">Premium</a>.
            <x-slot:actions>
                <x-oc::button size="sm" href="/billing/upgrade">Upgrade</x-oc::button>
                <x-oc::button variant="ghost" size="sm" wire:click="dismiss">Not now</x-oc::button>
            </x-slot:actions>
        </x-oc::upgrade-banner>
    @endunless
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <aside class="oc-upgrade-banner w-full" aria-label="Plan limits">
      <span class="oc-upgrade-banner-icon" aria-hidden="true"><svg data-icon="mdi:creation-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 4l2.5 5.5L17 12l-5.5 2.5L9 20l-2.5-5.5L1 12l5.5-2.5zm0 4.83L8 11l-2.17 1L8 13l1 2.17L10 13l2.17-1L10 11zM19 9l-1.26-2.74L15 5l2.74-1.25L19 1l1.25 2.75L23 5l-2.75 1.26zm0 14l-1.26-2.74L15 19l2.74-1.25L19 15l1.25 2.75L23 19l-2.75 1.26z" /></svg></span>
      <div class="oc-upgrade-banner-body">
        <p class="oc-upgrade-banner-title">You are on the free plan <span class="oc-upgrade-banner-plan">Free</span></p>
        <p class="oc-upgrade-banner-text">Free accounts keep up to 5 projects. Groups, exports and unlimited history come with <a href="#demo">Premium</a>.</p>
        <div class="oc-upgrade-banner-usage">
          <span>Projects</span>
          <meter class="oc-upgrade-banner-meter" min="0" max="5" low="3" high="4" optimum="0" value="4" aria-label="Projects used">4 of 5</meter>
          <span>4 / 5</span>
        </div>
      </div>
      <div class="oc-upgrade-banner-actions">
        <a class="oc-btn oc-btn--sm" href="#demo">Upgrade</a>
        <a class="oc-btn oc-btn--ghost oc-btn--sm" href="#demo">Compare plans</a>
      </div>
      <button class="oc-upgrade-banner-dismiss" type="button" aria-label="Dismiss">×</button>
    </aside>
    """
}
```

### Premium and compact

`--premium` draws the brand gradient as the frame and uses the primary tone. `--compact` puts everything on one line, for the top of a list or a sidebar.

#### Premium and compact

HTML:

```html
<div class="gap-0.7 grid w-full">
  <aside class="oc-upgrade-banner oc-upgrade-banner--premium" aria-label="Try Premium">
    <span class="oc-upgrade-banner-icon" aria-hidden="true"><svg data-icon="mdi:creation-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 4l2.5 5.5L17 12l-5.5 2.5L9 20l-2.5-5.5L1 12l5.5-2.5zm0 4.83L8 11l-2.17 1L8 13l1 2.17L10 13l2.17-1L10 11zM19 9l-1.26-2.74L15 5l2.74-1.25L19 1l1.25 2.75L23 5l-2.75 1.26zm0 14l-1.26-2.74L15 19l2.74-1.25L19 15l1.25 2.75L23 19l-2.75 1.26z" /></svg></span>
    <div class="oc-upgrade-banner-body">
      <p class="oc-upgrade-banner-title">Try Premium free for 14 days <span class="oc-upgrade-banner-plan">New</span></p>
      <p class="oc-upgrade-banner-text">Shared groups, a category sidebar and an unlimited feed.</p>
    </div>
    <div class="oc-upgrade-banner-actions"><a class="oc-btn oc-btn--sm" href="#premium-compact">Start trial</a></div>
  </aside>
  <aside class="oc-upgrade-banner oc-upgrade-banner--compact" aria-label="Plan limits">
    <div class="oc-upgrade-banner-body">
      <p class="oc-upgrade-banner-title">Free plan</p>
      <p class="oc-upgrade-banner-text">The sidebar shows at most 50 of your 72 subscriptions.</p>
    </div>
    <div class="oc-upgrade-banner-actions"><a class="oc-btn oc-btn--outline oc-btn--sm" href="#premium-compact">Upgrade</a></div>
  </aside>
</div>
```

React:

```tsx
import { ButtonLink, UpgradeBanner, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-0.7 grid w-full">
      <UpgradeBanner
        premium
        aria-label="Try Premium"
        icon={<Webicon name="mdi:creation-outline" />}
        title="Try Premium free for 14 days"
        plan="New"
        text="Shared groups, a category sidebar and an unlimited feed."
        actions={<ButtonLink size="sm" href="/billing/trial">Start trial</ButtonLink>}
      />
      <UpgradeBanner
        compact
        aria-label="Plan limits"
        title="Free plan"
        text="The sidebar shows at most 50 of your 72 subscriptions."
        actions={<ButtonLink variant="outline" size="sm" href="/billing/upgrade">Upgrade</ButtonLink>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcUpgradeBanner, OcWebicon } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="gap-0.7 grid w-full">
    <OcUpgradeBanner premium aria-label="Try Premium" title="Try Premium free for 14 days" plan="New" text="Shared groups, a category sidebar and an unlimited feed.">
      <template #icon><OcWebicon name="mdi:creation-outline" /></template>
      <template #actions><OcButton size="sm" href="/billing/trial">Start trial</OcButton></template>
    </OcUpgradeBanner>
    <OcUpgradeBanner compact aria-label="Plan limits" title="Free plan" text="The sidebar shows at most 50 of your 72 subscriptions.">
      <template #actions><OcButton variant="outline" size="sm" href="/billing/upgrade">Upgrade</OcButton></template>
    </OcUpgradeBanner>
  </div>
</template>
```

Blade:

```blade
<div class="gap-0.7 grid w-full">
    <x-oc::upgrade-banner premium title="Try Premium free for 14 days" plan="New" label="Try Premium">
        <x-slot:icon><x-oc::webicon name="mdi:creation-outline" /></x-slot:icon>
        Shared groups, a category sidebar and an unlimited feed.
        <x-slot:actions><x-oc::button size="sm" href="/billing/trial">Start trial</x-oc::button></x-slot:actions>
    </x-oc::upgrade-banner>
    <x-oc::upgrade-banner compact title="Free plan">
        The sidebar shows at most 50 of your 72 subscriptions.
        <x-slot:actions><x-oc::button variant="outline" size="sm" href="/billing/upgrade">Upgrade</x-oc::button></x-slot:actions>
    </x-oc::upgrade-banner>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PlanBanners extends Component
{
    public function render()
    {
        return view('livewire.plan-banners');
    }
}

{{-- resources/views/livewire/plan-banners.blade.php --}}
<div class="gap-0.7 grid w-full">
    <x-oc::upgrade-banner premium title="Try Premium free for 14 days" plan="New" label="Try Premium">
        <x-slot:icon><x-oc::webicon name="mdi:creation-outline" /></x-slot:icon>
        Shared groups, a category sidebar and an unlimited feed.
        <x-slot:actions><x-oc::button size="sm" href="/billing/trial">Start trial</x-oc::button></x-slot:actions>
    </x-oc::upgrade-banner>
    <x-oc::upgrade-banner compact title="Free plan">
        The sidebar shows at most 50 of your 72 subscriptions.
        <x-slot:actions><x-oc::button variant="outline" size="sm" href="/billing/upgrade">Upgrade</x-oc::button></x-slot:actions>
    </x-oc::upgrade-banner>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid w-full">
      <aside class="oc-upgrade-banner oc-upgrade-banner--premium" aria-label="Try Premium">
        <span class="oc-upgrade-banner-icon" aria-hidden="true"><svg data-icon="mdi:creation-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 4l2.5 5.5L17 12l-5.5 2.5L9 20l-2.5-5.5L1 12l5.5-2.5zm0 4.83L8 11l-2.17 1L8 13l1 2.17L10 13l2.17-1L10 11zM19 9l-1.26-2.74L15 5l2.74-1.25L19 1l1.25 2.75L23 5l-2.75 1.26zm0 14l-1.26-2.74L15 19l2.74-1.25L19 15l1.25 2.75L23 19l-2.75 1.26z" /></svg></span>
        <div class="oc-upgrade-banner-body">
          <p class="oc-upgrade-banner-title">Try Premium free for 14 days <span class="oc-upgrade-banner-plan">New</span></p>
          <p class="oc-upgrade-banner-text">Shared groups, a category sidebar and an unlimited feed.</p>
        </div>
        <div class="oc-upgrade-banner-actions"><a class="oc-btn oc-btn--sm" href="#premium-compact">Start trial</a></div>
      </aside>
      <aside class="oc-upgrade-banner oc-upgrade-banner--compact" aria-label="Plan limits">
        <div class="oc-upgrade-banner-body">
          <p class="oc-upgrade-banner-title">Free plan</p>
          <p class="oc-upgrade-banner-text">The sidebar shows at most 50 of your 72 subscriptions.</p>
        </div>
        <div class="oc-upgrade-banner-actions"><a class="oc-btn oc-btn--outline oc-btn--sm" href="#premium-compact">Upgrade</a></div>
      </aside>
    </div>
    """
}
```

## Reference

Slots: icon, title, plan, text, usage, actions. Tone: `--oc-upgrade-color`.

| Class / attribute | Description |
| --- | --- |
| `.oc-upgrade-banner` | Callout. Modifiers: `--premium`, `--compact`. State: `hidden` |
| `.oc-upgrade-banner-icon` | Icon in the tone color |
| `.oc-upgrade-banner-body / -title / -plan / -text` | Text column, title row, plan pill, explanation |
| `.oc-upgrade-banner-usage` + `meter.oc-upgrade-banner-meter` | Usage row with a native meter |
| `.oc-upgrade-banner-actions` | Upgrade button and secondary link |
| `.oc-upgrade-banner-dismiss` | Optional close button in the corner |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { UpgradeBanner } from "@birdycom/omniaui-react";
<UpgradeBanner />
<!-- Vue -->
import { OcUpgradeBanner } from "@birdycom/omniaui-vue";
<OcUpgradeBanner />
<!-- Laravel Blade -->
<x-oc::upgrade-banner />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/upgrade-banner.json` (also in the npm package).

### React

#### `<UpgradeBanner>`

`.oc-upgrade-banner`: free-plan limits callout with an upgrade action.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `plan` | `ReactNode` | Plan pill next to the title, e.g. "Free". |
| `text` | `ReactNode` | Explanation; also accepted as children. |
| `usage` | `UpgradeBannerUsage` |  |
| `icon` | `ReactNode` |  |
| `actions` | `ReactNode` |  |
| `premium` | `boolean` |  |
| `compact` | `boolean` |  |
| `onDismiss` | `() => void` |  |
| `dismissLabel` | `string` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcUpgradeBanner>`

Free-plan limits callout. `dismissible` adds an X that emits `dismiss` (your app hides the banner). Slots: icon, default (text, may hold links), actions. Classes: .oc-upgrade-banner(--premium/--compact), -icon, -body, -title, -plan, -text, -usage, meter.oc-upgrade-banner-meter, -actions, -dismiss

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `plan` | `string` | — |  |
| `text` | `string` | — |  |
| `usage` | `{ label: string; value: number; max: number }` | — |  |
| `premium` | `boolean` | — |  |
| `compact` | `boolean` | — |  |
| `dismissible` | `boolean` | — |  |
| `dismissLabel` | `string` | `'Dismiss'` |  |

| Event | Arguments |
| --- | --- |
| `dismiss` | — |

| Slot |
| --- |
| `icon` |
| `default` |
| `actions` |

### Blade

#### `<x-oc::upgrade-banner>`

| Prop | Default |
| --- | --- |
| `title` | — |
| `plan` | `null` |
| `used` | `null` |
| `max` | `null` |
| `usage` | `null` |
| `premium` | `false` |
| `compact` | `false` |
| `dismissible` | `false` |
| `label` | `'Plan limits'` |
| `icon` | `null` |
| `actions` | `null` |
| `dismiss` | `null` |
| `dismissAttributes` | `[]` |
| `dismissLabel` | `'Dismiss'` |

## Browser support

The meter styling uses engine pseudo-elements; unsupported engines show the default meter.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`meter`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/meter) | ✓ 6 | ✓ 13 | ✓ 16 | ✓ 6 | ✓ 11 | ✓ 18 | ✓ 16 | ✓ 10.3 | ✓ 1.0 | ✓ 11 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-upgrade-banner.css`. Wrappers: React `UpgradeBanner`, Vue `OcUpgradeBanner`, Blade `<x-oc::upgrade-banner>`.

- [Alert](./alert.md)
- [Pricing block](https://omniaui.eu/ui/blocks/pricing)
- [MDN: meter](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-upgrade-banner.css` | Styles |
| `packages/ui/snippets/upgrade-banner.html` | Copy-paste markup |
| `packages/react/src/components/UpgradeBanner.tsx` / `packages/vue/src/components/OcUpgradeBanner.vue` | Wrappers |
| `resources/views/components/upgrade-banner.blade.php` | Laravel: `<x-oc::upgrade-banner>` |
