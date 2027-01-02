# Features Block

Source: https://omniaui.eu/ui/blocks/features (version 0.19.11)

Grid of feature cards: title and description on the left, the icon large and faint in the bottom-right corner of the card. [All blocks](./blocks.md).

## Example

Four feature cards. The icon sits large and faint in the corner, partly clipped by the card; on hover the border and the icon take a little more accent color. Cards in one grid keep the same height. Live block with the HTML that builds it (HTML tab). Colors come from the theme tokens, so it follows light and dark mode.

### Features

#### Features

HTML:

```html
<div class="oc-block-features">
  <h2>What we do</h2>
  <p>Four services from one team, with one contact person.</p>
  <div class="oc-block-features-grid">
    <div class="oc-block-feature-card">
      <div class="oc-block-feature-icon"><iconify-icon icon="mdi:application-cog-outline" aria-hidden="true"></iconify-icon></div>
      <h3>Business apps</h3>
      <p>Software built around how your company works.</p>
    </div>
    <div class="oc-block-feature-card">
      <div class="oc-block-feature-icon"><iconify-icon icon="mdi:web" aria-hidden="true"></iconify-icon></div>
      <h3>Websites</h3>
      <p>Fast sites that you edit yourself, without a developer.</p>
    </div>
    <div class="oc-block-feature-card">
      <div class="oc-block-feature-icon"><iconify-icon icon="mdi:monitor" aria-hidden="true"></iconify-icon></div>
      <h3>Hardware</h3>
      <p>Computers, screens and networks, installed on site.</p>
    </div>
    <div class="oc-block-feature-card">
      <div class="oc-block-feature-icon"><iconify-icon icon="mdi:headset" aria-hidden="true"></iconify-icon></div>
      <h3>Support</h3>
      <p>One phone number for every question, answered the same day.</p>
    </div>
  </div>
</div>
```

React:

```tsx
<BlockFeatures
  title="What we do"
  description="Four services from one team, with one contact person."
  features={[
    { icon: <Webicon name="mdi:application-cog-outline" />, title: "Business apps", description: "Software built around how your company works." },
    { icon: <Webicon name="mdi:web" />, title: "Websites", description: "Fast sites that you edit yourself, without a developer." },
    { icon: <Webicon name="mdi:monitor" />, title: "Hardware", description: "Computers, screens and networks, installed on site." },
    { icon: <Webicon name="mdi:headset" />, title: "Support", description: "One phone number for every question, answered the same day." },
  ]}
/>
```

Vue:

```vue
<OcBlockFeatures
  title="What we do"
  description="Four services from one team, with one contact person."
  :items="[
    { icon: 'mdi:application-cog-outline', title: 'Business apps', text: 'Software built around how your company works.' },
    { icon: 'mdi:web', title: 'Websites', text: 'Fast sites that you edit yourself, without a developer.' },
    { icon: 'mdi:monitor', title: 'Hardware', text: 'Computers, screens and networks, installed on site.' },
    { icon: 'mdi:headset', title: 'Support', text: 'One phone number for every question, answered the same day.' },
  ]"
>
  <template #icon="{ item }"><OcWebicon :name="item.icon ?? ''" /></template>
</OcBlockFeatures>
```

Blade:

```blade
@php($features = [
    ['icon' => 'mdi:application-cog-outline', 'title' => 'Business apps', 'text' => 'Software built around how your company works.'],
    ['icon' => 'mdi:web', 'title' => 'Websites', 'text' => 'Fast sites that you edit yourself, without a developer.'],
    ['icon' => 'mdi:monitor', 'title' => 'Hardware', 'text' => 'Computers, screens and networks, installed on site.'],
    ['icon' => 'mdi:headset', 'title' => 'Support', 'text' => 'One phone number for every question, answered the same day.'],
])
<x-oc::block.features title="What we do" text="Four services from one team, with one contact person.">
    @foreach ($features as $feature)
        <div class="oc-block-feature-card">
            <div class="oc-block-feature-icon"><x-oc::webicon :name="$feature['icon']" /></div>
            <h3>{{ $feature['title'] }}</h3>
            <p>{{ $feature['text'] }}</p>
        </div>
    @endforeach
</x-oc::block.features>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ServicesBlock extends Component
{
    /** @var list<array{icon: string, title: string, text: string}> */
    public array $features = [
        ['icon' => 'mdi:application-cog-outline', 'title' => 'Business apps', 'text' => 'Software built around how your company works.'],
        ['icon' => 'mdi:web', 'title' => 'Websites', 'text' => 'Fast sites that you edit yourself, without a developer.'],
        ['icon' => 'mdi:monitor', 'title' => 'Hardware', 'text' => 'Computers, screens and networks, installed on site.'],
        ['icon' => 'mdi:headset', 'title' => 'Support', 'text' => 'One phone number for every question, answered the same day.'],
    ];

    public function render()
    {
        return view('livewire.services-block');
    }
}

{{-- resources/views/livewire/services-block.blade.php --}}
<div>
    <x-oc::block.features title="What we do" text="Four services from one team, with one contact person.">
        @foreach ($features as $feature)
            <div class="oc-block-feature-card" wire:key="feature-{{ $loop->index }}">
                <div class="oc-block-feature-icon"><x-oc::webicon :name="$feature['icon']" /></div>
                <h3>{{ $feature['title'] }}</h3>
                <p>{{ $feature['text'] }}</p>
            </div>
        @endforeach
    </x-oc::block.features>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:application-cog-outline mdi:headset mdi:monitor mdi:web --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-features">
      <h2>What we do</h2>
      <p>Four services from one team, with one contact person.</p>
      <div class="oc-block-features-grid">
        <div class="oc-block-feature-card">
          <div class="oc-block-feature-icon">${my_app.icons.webicon("mdi:application-cog-outline")}</div>
          <h3>Business apps</h3>
          <p>Software built around how your company works.</p>
        </div>
        <div class="oc-block-feature-card">
          <div class="oc-block-feature-icon">${my_app.icons.webicon("mdi:web")}</div>
          <h3>Websites</h3>
          <p>Fast sites that you edit yourself, without a developer.</p>
        </div>
        <div class="oc-block-feature-card">
          <div class="oc-block-feature-icon">${my_app.icons.webicon("mdi:monitor")}</div>
          <h3>Hardware</h3>
          <p>Computers, screens and networks, installed on site.</p>
        </div>
        <div class="oc-block-feature-card">
          <div class="oc-block-feature-icon">${my_app.icons.webicon("mdi:headset")}</div>
          <h3>Support</h3>
          <p>One phone number for every question, answered the same day.</p>
        </div>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add features
# React, Vue and Blade
npx omniaui add features -f react
npx omniaui add features -f vue
npx omniaui add features -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-block-features` | Section wrapper |
| `.oc-block-features-grid` | Auto-fit grid for cards |
| `.oc-block-feature-card` | Individual feature card |
| `.oc-block-feature-icon` | Icon in the bottom-right corner: 5rem, accent color at low strength, partly clipped by the card (no tile) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockFeatures } from "@birdycom/omniaui-react";
<BlockFeatures />
<!-- Vue -->
import { OcBlockFeatures } from "@birdycom/omniaui-vue";
<OcBlockFeatures />
<!-- Laravel Blade -->
<x-oc::block.features />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`grid-template-columns`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns) | ✓ 57 | ✓ 16 | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| `corner` | ✓ 160 | ✓ 160 | ✕ | ✕ | ✓ 143 | ✓ 160 | ✕ | ✕ | ✕ | ✕ |

Notes:

- display: grid, Samsung Internet: Samsung Browser added this earlier than the corresponding Chrome version would indicate.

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
| `packages/blocks/src/blocks.css` | Styles |
| `packages/blocks/blocks/features.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockFeatures.tsx` / `packages/vue/src/blocks/OcBlockFeatures.vue` | Wrappers |
| `resources/views/components/block/features.blade.php` | Laravel: `<x-oc::block.features>` |
