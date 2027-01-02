# Profile header

Source: https://omniaui.eu/ui/blocks/profile-header (version 0.19.11)

The top of a channel or profile page: a banner, an avatar that overlaps the banner edge, name, meta line, bio, actions and a tab bar of links. Install with `npx omniaui add profile-header`. [All blocks](./blocks.md).

## Examples

The banner uses a soft tint of the accent color; set `style="--oc-profile-banner: url(…)"` on the banner for an image. The active tab has `aria-current="page"`.

### Profile header

#### Profile header

HTML:

```html
<section class="oc-block-profile oc-accent--violet" aria-labelledby="oc-profile-name">
  <div class="oc-block-profile-banner" style="--oc-profile-banner: url(/img/blocks/auth-split-photo.webp)" aria-hidden="true"></div>
  <div class="oc-block-profile-bar">
    <span class="oc-avatar oc-block-profile-avatar" aria-hidden="true">C1</span>
    <div class="oc-block-profile-info">
      <h2 class="oc-block-profile-name" id="oc-profile-name">Company 1</h2>
      <p class="oc-block-profile-meta">@company1 · 12.4K followers · 86 videos</p>
      <p class="oc-block-profile-bio">Short tutorials about web design, CSS and building small business apps.</p>
    </div>
    <div class="oc-block-profile-actions">
      <button class="oc-btn" type="button">Follow</button>
      <button class="oc-btn oc-btn--outline" type="button">Share</button>
    </div>
  </div>
  <div class="oc-block-profile-tabs" role="radiogroup" aria-label="Profile sections">
    <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab" checked>Home</label>
    <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab">Videos</label>
    <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab">Playlists</label>
    <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab">About</label>
  </div>
  <div class="oc-block-profile-panels">
    <div class="oc-block-profile-panel">
      <ul class="oc-block-profile-grid"><li><img class="oc-block-profile-thumb" src="/img/blocks/hero-code.jpg" alt="" loading="lazy"><strong>Video 1</strong><small>Container queries in 8 minutes</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/charts.jpg" alt="" loading="lazy"><strong>Video 2</strong><small>Colors in OKLCH</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/form-page.jpg" alt="" loading="lazy"><strong>Video 3</strong><small>A form without JavaScript</small></li></ul>
    </div>
    <div class="oc-block-profile-panel">
      <ul class="oc-block-profile-grid"><li><img class="oc-block-profile-thumb" src="/img/blocks/hero-code.jpg" alt="" loading="lazy"><strong>Video 4</strong><small>Scroll snap carousel</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/charts.jpg" alt="" loading="lazy"><strong>Video 5</strong><small>Anchor positioning</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/form-page.jpg" alt="" loading="lazy"><strong>Video 6</strong><small>Dark mode with light-dark()</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/calendars.jpg" alt="" loading="lazy"><strong>Video 7</strong><small>Dialogs and popovers</small></li></ul>
    </div>
    <div class="oc-block-profile-panel">
      <ul class="oc-block-profile-grid"><li><img class="oc-block-profile-thumb" src="/img/blocks/hero-code.jpg" alt="" loading="lazy"><strong>Playlist 1</strong><small>Modern CSS · 12 videos</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/charts.jpg" alt="" loading="lazy"><strong>Playlist 2</strong><small>Small business apps · 8 videos</small></li></ul>
    </div>
    <div class="oc-block-profile-panel">
      <p class="oc-block-profile-bio oc-block-profile-bio--flush">Company 1 makes short tutorials about web design and CSS. New videos every Tuesday. Contact: info@company1.example.</p>
    </div>
  </div>
</section>
```

React:

```tsx
import { BlockProfileHeader, Button } from "@birdycom/omniaui-react";

const thumbs = ["/img/blocks/hero-code.jpg", "/img/blocks/charts.jpg", "/img/blocks/form-page.jpg", "/img/blocks/calendars.jpg"];

const grid = (items: [string, string][]) => (
  <ul className="oc-block-profile-grid">
    {items.map(([title, text], i) => <li key={title}><img className="oc-block-profile-thumb" src={thumbs[i % thumbs.length]} alt="" loading="lazy" /><strong>{title}</strong><small>{text}</small></li>)}
  </ul>
);

export function Example() {
  // tabs with content switch on the page (radios, no JavaScript); tabs with href are links
  return (
    <BlockProfileHeader
      className="oc-accent--violet"
      headingLevel={2}
      banner="/img/blocks/auth-split-photo.webp"
      avatar="C1"
      name="Company 1"
      meta="@company1 · 12.4K followers · 86 videos"
      bio="Short tutorials about web design, CSS and building small business apps."
      actions={<>
        <Button>Follow</Button>
        <Button variant="outline">Share</Button>
      </>}
      tabsLabel="Profile sections"
      tabs={[
        { label: "Home", current: true, content: grid([["Video 1", "Container queries in 8 minutes"], ["Video 2", "Colors in OKLCH"], ["Video 3", "A form without JavaScript"]]) },
        { label: "Videos", content: grid([["Video 4", "Scroll snap carousel"], ["Video 5", "Anchor positioning"], ["Video 6", "Dark mode with light-dark()"], ["Video 7", "Dialogs and popovers"]]) },
        { label: "Playlists", content: grid([["Playlist 1", "Modern CSS · 12 videos"], ["Playlist 2", "Small business apps · 8 videos"]]) },
        { label: "About", content: <p className="oc-block-profile-bio oc-block-profile-bio--flush">Company 1 makes short tutorials about web design and CSS. New videos every Tuesday. Contact: info@company1.example.</p> },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockProfileHeader, OcButton } from "@birdycom/omniaui-vue";

const thumbs = ["/img/blocks/hero-code.jpg", "/img/blocks/charts.jpg", "/img/blocks/form-page.jpg", "/img/blocks/calendars.jpg"];
const panels = [
  [["Video 1", "Container queries in 8 minutes"], ["Video 2", "Colors in OKLCH"], ["Video 3", "A form without JavaScript"]],
  [["Video 4", "Scroll snap carousel"], ["Video 5", "Anchor positioning"], ["Video 6", "Dark mode with light-dark()"], ["Video 7", "Dialogs and popovers"]],
  [["Playlist 1", "Modern CSS · 12 videos"], ["Playlist 2", "Small business apps · 8 videos"]],
];
</script>

<template>
  <!-- with panel-N slots the tabs switch on the page (radios, no JavaScript) -->
  <OcBlockProfileHeader
    :heading-level="2"
    class="oc-accent--violet"
    banner="/img/blocks/auth-split-photo.webp"
    initials="C1"
    name="Company 1"
    meta="@company1 · 12.4K followers · 86 videos"
    bio="Short tutorials about web design, CSS and building small business apps."
    tabs-label="Profile sections"
    :tabs="[{ label: 'Home', current: true }, { label: 'Videos' }, { label: 'Playlists' }, { label: 'About' }]"
  >
    <template #actions>
      <OcButton>Follow</OcButton>
      <OcButton variant="outline">Share</OcButton>
    </template>
    <template v-for="(items, i) in panels" :key="i" #[`panel-${i}`]>
      <ul class="oc-block-profile-grid">
        <li v-for="([title, text], n) in items" :key="title"><img class="oc-block-profile-thumb" :src="thumbs[n % thumbs.length]" alt="" loading="lazy"><strong>{{ title }}</strong><small>{{ text }}</small></li>
      </ul>
    </template>
    <template #panel-3>
      <p class="oc-block-profile-bio oc-block-profile-bio--flush">Company 1 makes short tutorials about web design and CSS. New videos every Tuesday. Contact: info@company1.example.</p>
    </template>
  </OcBlockProfileHeader>
</template>
```

Blade:

```blade
@php
    $panels = [
        ['Video 1' => 'Container queries in 8 minutes', 'Video 2' => 'Colors in OKLCH', 'Video 3' => 'A form without JavaScript'],
        ['Video 4' => 'Scroll snap carousel', 'Video 5' => 'Anchor positioning', 'Video 6' => 'Dark mode with light-dark()', 'Video 7' => 'Dialogs and popovers'],
        ['Playlist 1' => 'Modern CSS · 12 videos', 'Playlist 2' => 'Small business apps · 8 videos'],
    ];
    $thumbs = ['/img/blocks/hero-code.jpg', '/img/blocks/charts.jpg', '/img/blocks/form-page.jpg', '/img/blocks/calendars.jpg'];
@endphp
<x-oc::block.profile-header heading-level="2" class="oc-accent--violet" style="--oc-profile-banner: url(/img/blocks/auth-split-photo.webp)">
    <x-slot:avatar>C1</x-slot:avatar>
    <x-slot:name>Company 1</x-slot:name>
    <x-slot:meta>@company1 · 12.4K followers · 86 videos</x-slot:meta>
    <x-slot:bio>Short tutorials about web design, CSS and building small business apps.</x-slot:bio>
    <x-slot:actions>
        <x-oc::button>Follow</x-oc::button>
        <x-oc::button variant="outline">Share</x-oc::button>
    </x-slot:actions>
    <x-slot:tabs>
        @foreach (['Home', 'Videos', 'Playlists', 'About'] as $tab)
            <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab" @checked($loop->first)>{{ $tab }}</label>
        @endforeach
    </x-slot:tabs>
    @foreach ($panels as $items)
        <div class="oc-block-profile-panel">
            <ul class="oc-block-profile-grid">
                @foreach ($items as $title => $text)
                    <li><img class="oc-block-profile-thumb" src="{{ $thumbs[$loop->index % count($thumbs)] }}" alt="" loading="lazy"><strong>{{ $title }}</strong><small>{{ $text }}</small></li>
                @endforeach
            </ul>
        </div>
    @endforeach
    <div class="oc-block-profile-panel">
        <p class="oc-block-profile-bio oc-block-profile-bio--flush">Company 1 makes short tutorials about web design and CSS. New videos every Tuesday. Contact: info@company1.example.</p>
    </div>
</x-oc::block.profile-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProfileHeader extends Component
{
    public function render()
    {
        return view('livewire.profile-header');
    }
}

{{-- resources/views/livewire/profile-header.blade.php --}}
<div>
    @php
        $panels = [
            ['Video 1' => 'Container queries in 8 minutes', 'Video 2' => 'Colors in OKLCH', 'Video 3' => 'A form without JavaScript'],
            ['Video 4' => 'Scroll snap carousel', 'Video 5' => 'Anchor positioning', 'Video 6' => 'Dark mode with light-dark()', 'Video 7' => 'Dialogs and popovers'],
            ['Playlist 1' => 'Modern CSS · 12 videos', 'Playlist 2' => 'Small business apps · 8 videos'],
        ];
        $thumbs = ['/img/blocks/hero-code.jpg', '/img/blocks/charts.jpg', '/img/blocks/form-page.jpg', '/img/blocks/calendars.jpg'];
    @endphp
    <x-oc::block.profile-header heading-level="2" class="oc-accent--violet" style="--oc-profile-banner: url(/img/blocks/auth-split-photo.webp)">
        <x-slot:avatar>C1</x-slot:avatar>
        <x-slot:name>Company 1</x-slot:name>
        <x-slot:meta>@company1 · 12.4K followers · 86 videos</x-slot:meta>
        <x-slot:bio>Short tutorials about web design, CSS and building small business apps.</x-slot:bio>
        <x-slot:actions>
            <x-oc::button>Follow</x-oc::button>
            <x-oc::button variant="outline">Share</x-oc::button>
        </x-slot:actions>
        <x-slot:tabs>
            @foreach (['Home', 'Videos', 'Playlists', 'About'] as $tab)
                <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab" @checked($loop->first)>{{ $tab }}</label>
            @endforeach
        </x-slot:tabs>
        @foreach ($panels as $items)
            <div class="oc-block-profile-panel">
                <ul class="oc-block-profile-grid">
                    @foreach ($items as $title => $text)
                        <li><img class="oc-block-profile-thumb" src="{{ $thumbs[$loop->index % count($thumbs)] }}" alt="" loading="lazy"><strong>{{ $title }}</strong><small>{{ $text }}</small></li>
                    @endforeach
                </ul>
            </div>
        @endforeach
        <div class="oc-block-profile-panel">
            <p class="oc-block-profile-bio oc-block-profile-bio--flush">Company 1 makes short tutorials about web design and CSS. New videos every Tuesday. Contact: info@company1.example.</p>
        </div>
    </x-oc::block.profile-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-profile oc-accent--violet" aria-labelledby="oc-profile-name">
      <div class="oc-block-profile-banner" style="--oc-profile-banner: url(/img/blocks/auth-split-photo.webp)" aria-hidden="true"></div>
      <div class="oc-block-profile-bar">
        <span class="oc-avatar oc-block-profile-avatar" aria-hidden="true">C1</span>
        <div class="oc-block-profile-info">
          <h2 class="oc-block-profile-name" id="oc-profile-name">Company 1</h2>
          <p class="oc-block-profile-meta">@company1 · 12.4K followers · 86 videos</p>
          <p class="oc-block-profile-bio">Short tutorials about web design, CSS and building small business apps.</p>
        </div>
        <div class="oc-block-profile-actions">
          <button class="oc-btn" type="button">Follow</button>
          <button class="oc-btn oc-btn--outline" type="button">Share</button>
        </div>
      </div>
      <div class="oc-block-profile-tabs" role="radiogroup" aria-label="Profile sections">
        <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab" checked>Home</label>
        <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab">Videos</label>
        <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab">Playlists</label>
        <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-tab">About</label>
      </div>
      <div class="oc-block-profile-panels">
        <div class="oc-block-profile-panel">
          <ul class="oc-block-profile-grid"><li><img class="oc-block-profile-thumb" src="/img/blocks/hero-code.jpg" alt="" loading="lazy"><strong>Video 1</strong><small>Container queries in 8 minutes</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/charts.jpg" alt="" loading="lazy"><strong>Video 2</strong><small>Colors in OKLCH</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/form-page.jpg" alt="" loading="lazy"><strong>Video 3</strong><small>A form without JavaScript</small></li></ul>
        </div>
        <div class="oc-block-profile-panel">
          <ul class="oc-block-profile-grid"><li><img class="oc-block-profile-thumb" src="/img/blocks/hero-code.jpg" alt="" loading="lazy"><strong>Video 4</strong><small>Scroll snap carousel</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/charts.jpg" alt="" loading="lazy"><strong>Video 5</strong><small>Anchor positioning</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/form-page.jpg" alt="" loading="lazy"><strong>Video 6</strong><small>Dark mode with light-dark()</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/calendars.jpg" alt="" loading="lazy"><strong>Video 7</strong><small>Dialogs and popovers</small></li></ul>
        </div>
        <div class="oc-block-profile-panel">
          <ul class="oc-block-profile-grid"><li><img class="oc-block-profile-thumb" src="/img/blocks/hero-code.jpg" alt="" loading="lazy"><strong>Playlist 1</strong><small>Modern CSS · 12 videos</small></li><li><img class="oc-block-profile-thumb" src="/img/blocks/charts.jpg" alt="" loading="lazy"><strong>Playlist 2</strong><small>Small business apps · 8 videos</small></li></ul>
        </div>
        <div class="oc-block-profile-panel">
          <p class="oc-block-profile-bio oc-block-profile-bio--flush">Company 1 makes short tutorials about web design and CSS. New videos every Tuesday. Contact: info@company1.example.</p>
        </div>
      </div>
    </section>
    """
}
```

`--compact`: a lower banner and a smaller avatar, here with the green accent.

#### Compact, green accent

HTML:

```html
<section class="oc-block-profile oc-block-profile--compact oc-accent--green" aria-labelledby="oc-profile-compact-name">
  <div class="oc-block-profile-banner" aria-hidden="true"></div>
  <div class="oc-block-profile-bar">
    <span class="oc-avatar oc-block-profile-avatar" aria-hidden="true">C1</span>
    <div class="oc-block-profile-info">
      <h2 class="oc-block-profile-name" id="oc-profile-compact-name">Customer 1</h2>
      <p class="oc-block-profile-meta">City 1 · Customer since 2021</p>
    </div>
    <div class="oc-block-profile-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Edit</button></div>
  </div>
  <div class="oc-block-profile-tabs" role="radiogroup" aria-label="Customer sections">
    <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-compact-tab" checked>Overview</label>
    <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-compact-tab">Invoices</label>
    <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-compact-tab">Projects</label>
  </div>
  <div class="oc-block-profile-panels">
    <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">Customer 1 · info@customer1.example · 3 open quotes.</p></div>
    <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">INV-2026-0418 · € 360,58 · paid. INV-2026-0421 · € 180,29 · open.</p></div>
    <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">Project 1 · kitchen · in progress.</p></div>
  </div>
</section>
```

React:

```tsx
import { BlockProfileHeader, Button } from "@birdycom/omniaui-react";

const bio = (text: string) => <p className="oc-block-profile-bio oc-block-profile-bio--flush">{text}</p>;

export function Example() {
  return (
    <BlockProfileHeader
      headingLevel={2}
      compact
      className="oc-accent--green"
      avatar="C1"
      name="Customer 1"
      meta="City 1 · Customer since 2021"
      actions={<Button size="sm" variant="outline">Edit</Button>}
      tabsLabel="Customer sections"
      tabs={[
        { label: "Overview", current: true, content: bio("Customer 1 · info@customer1.example · 3 open quotes.") },
        { label: "Invoices", content: bio("INV-2026-0418 · € 360,58 · paid. INV-2026-0421 · € 180,29 · open.") },
        { label: "Projects", content: bio("Project 1 · kitchen · in progress.") },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockProfileHeader, OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBlockProfileHeader
    :heading-level="2"
    compact
    class="oc-accent--green"
    initials="C1"
    name="Customer 1"
    meta="City 1 · Customer since 2021"
    tabs-label="Customer sections"
    :tabs="[{ label: 'Overview', current: true }, { label: 'Invoices' }, { label: 'Projects' }]"
  >
    <template #actions><OcButton size="sm" variant="outline">Edit</OcButton></template>
    <template #panel-0><p class="oc-block-profile-bio oc-block-profile-bio--flush">Customer 1 · info@customer1.example · 3 open quotes.</p></template>
    <template #panel-1><p class="oc-block-profile-bio oc-block-profile-bio--flush">INV-2026-0418 · € 360,58 · paid. INV-2026-0421 · € 180,29 · open.</p></template>
    <template #panel-2><p class="oc-block-profile-bio oc-block-profile-bio--flush">Project 1 · kitchen · in progress.</p></template>
  </OcBlockProfileHeader>
</template>
```

Blade:

```blade
<x-oc::block.profile-header heading-level="2" class="oc-block-profile--compact oc-accent--green" name-id="oc-profile-compact-name">
    <x-slot:avatar>C1</x-slot:avatar>
    <x-slot:name>Customer 1</x-slot:name>
    <x-slot:meta>City 1 · Customer since 2021</x-slot:meta>
    <x-slot:actions><x-oc::button size="sm" variant="outline">Edit</x-oc::button></x-slot:actions>
    <x-slot:tabs>
        @foreach (['Overview', 'Invoices', 'Projects'] as $tab)
            <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-compact-tab" @checked($loop->first)>{{ $tab }}</label>
        @endforeach
    </x-slot:tabs>
    <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">Customer 1 · info@customer1.example · 3 open quotes.</p></div>
    <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">INV-2026-0418 · € 360,58 · paid. INV-2026-0421 · € 180,29 · open.</p></div>
    <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">Project 1 · kitchen · in progress.</p></div>
</x-oc::block.profile-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProfileHeaderCompactGreenAccent extends Component
{
    public function render()
    {
        return view('livewire.profile-header-compact-green-accent');
    }
}

{{-- resources/views/livewire/profile-header-compact-green-accent.blade.php --}}
<div>
    <x-oc::block.profile-header heading-level="2" class="oc-block-profile--compact oc-accent--green" name-id="oc-profile-compact-name">
        <x-slot:avatar>C1</x-slot:avatar>
        <x-slot:name>Customer 1</x-slot:name>
        <x-slot:meta>City 1 · Customer since 2021</x-slot:meta>
        <x-slot:actions><x-oc::button size="sm" variant="outline">Edit</x-oc::button></x-slot:actions>
        <x-slot:tabs>
            @foreach (['Overview', 'Invoices', 'Projects'] as $tab)
                <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-compact-tab" @checked($loop->first)>{{ $tab }}</label>
            @endforeach
        </x-slot:tabs>
        <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">Customer 1 · info@customer1.example · 3 open quotes.</p></div>
        <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">INV-2026-0418 · € 360,58 · paid. INV-2026-0421 · € 180,29 · open.</p></div>
        <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">Project 1 · kitchen · in progress.</p></div>
    </x-oc::block.profile-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-profile oc-block-profile--compact oc-accent--green" aria-labelledby="oc-profile-compact-name">
      <div class="oc-block-profile-banner" aria-hidden="true"></div>
      <div class="oc-block-profile-bar">
        <span class="oc-avatar oc-block-profile-avatar" aria-hidden="true">C1</span>
        <div class="oc-block-profile-info">
          <h2 class="oc-block-profile-name" id="oc-profile-compact-name">Customer 1</h2>
          <p class="oc-block-profile-meta">City 1 · Customer since 2021</p>
        </div>
        <div class="oc-block-profile-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Edit</button></div>
      </div>
      <div class="oc-block-profile-tabs" role="radiogroup" aria-label="Customer sections">
        <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-compact-tab" checked>Overview</label>
        <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-compact-tab">Invoices</label>
        <label class="oc-block-profile-tab"><input type="radio" name="oc-profile-compact-tab">Projects</label>
      </div>
      <div class="oc-block-profile-panels">
        <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">Customer 1 · info@customer1.example · 3 open quotes.</p></div>
        <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">INV-2026-0418 · € 360,58 · paid. INV-2026-0421 · € 180,29 · open.</p></div>
        <div class="oc-block-profile-panel"><p class="oc-block-profile-bio oc-block-profile-bio--flush">Project 1 · kitchen · in progress.</p></div>
      </div>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add profile-header
# React, Vue and Blade
npx omniaui add profile-header -f react
npx omniaui add profile-header -f vue
npx omniaui add profile-header -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/site-profile-header.css`. The avatar is the avatar component (initials or an `img`).

| Class / attribute | Description |
| --- | --- |
| `.oc-block-profile` | Section. Modifier `--compact`: low banner, smaller avatar |
| `.oc-block-profile-banner` | Banner; `--oc-profile-banner` for an image |
| `.oc-block-profile-bar` | Avatar, info and actions row |
| `.oc-block-profile-avatar` | On an `.oc-avatar`: bigger, overlaps the banner |
| `-info / -name / -meta / -bio` | Text column |
| `.oc-block-profile-actions` | Buttons |
| `.oc-block-profile-tabs / -tab` | `nav` of links; `aria-current="page"` = active |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockProfileHeader } from "@birdycom/omniaui-react";
<BlockProfileHeader />
<!-- Vue -->
import { OcBlockProfileHeader } from "@birdycom/omniaui-vue";
<OcBlockProfileHeader />
<!-- Laravel Blade -->
<x-oc::block.profile-header />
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
| `packages/blocks/src/parts/site-profile-header.css` | Styles |
| `packages/blocks/blocks/profile-header.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockProfileHeader.tsx` / `packages/vue/src/blocks/OcBlockProfileHeader.vue` | Wrappers |
| `resources/views/components/block/profile-header.blade.php` | Laravel: `<x-oc::block.profile-header>` |
