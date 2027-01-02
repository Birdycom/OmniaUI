# Icon list

Source: https://omniaui.eu/ui/components/icon-list (version 0.19.10)

Three kinds of list next to a text: rows with an icon in a small frame (the kinds of work you do), points with an icon tile, a title and a text (what makes an offer different), and a plain list whose markers take the accent color. With a note under a block, a row of badges and a tagline in the accent color. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/icon-list.html`.

### Icon rows

#### Icon list - icon rows

HTML:

```html
<ul class="oc-icon-list inline-size-cap-26">
  <li><iconify-icon icon="mdi:shield-lock-outline" aria-hidden="true"></iconify-icon>Internal tools behind a login</li>
  <li><iconify-icon icon="mdi:database-sync-outline" aria-hidden="true"></iconify-icon>Links between existing systems</li>
  <li><iconify-icon icon="mdi:file-document-outline" aria-hidden="true"></iconify-icon>Reports and exports</li>
</ul>
```

React:

```tsx
import { IconList } from "@birdycom/omniaui-react";

const items = [
  { icon: "mdi:shield-lock-outline", text: "Internal tools behind a login" },
  { icon: "mdi:database-sync-outline", text: "Links between existing systems" },
  { icon: "mdi:file-document-outline", text: "Reports and exports" },
];

export function Example() {
  return <IconList items={items} className="inline-size-cap-26" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcIconList } from "@birdycom/omniaui-vue";

const items = [
  { icon: "mdi:shield-lock-outline", text: "Internal tools behind a login" },
  { icon: "mdi:database-sync-outline", text: "Links between existing systems" },
  { icon: "mdi:file-document-outline", text: "Reports and exports" },
];
</script>

<template>
  <OcIconList :items="items" class="inline-size-cap-26" />
</template>
```

Blade:

```blade
<x-oc::icon-list class="inline-size-cap-26" :items="[
    ['icon' => 'mdi:shield-lock-outline', 'text' => 'Internal tools behind a login'],
    ['icon' => 'mdi:database-sync-outline', 'text' => 'Links between existing systems'],
    ['icon' => 'mdi:file-document-outline', 'text' => 'Reports and exports'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class IconListIconRows extends Component
{
    /** @var list<array{icon: string, text: string}> */
    public array $items = [
        ['icon' => 'mdi:shield-lock-outline', 'text' => 'Internal tools behind a login'],
        ['icon' => 'mdi:database-sync-outline', 'text' => 'Links between existing systems'],
        ['icon' => 'mdi:file-document-outline', 'text' => 'Reports and exports'],
    ];

    public function render()
    {
        return view('livewire.icon-list-icon-rows');
    }
}

{{-- resources/views/livewire/icon-list-icon-rows.blade.php --}}
<div>
    <x-oc::icon-list class="inline-size-cap-26" :items="$items" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:database-sync-outline mdi:file-document-outline mdi:shield-lock-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <ul class="oc-icon-list inline-size-cap-26">
      <li>${my_app.icons.webicon("mdi:shield-lock-outline")}Internal tools behind a login</li>
      <li>${my_app.icons.webicon("mdi:database-sync-outline")}Links between existing systems</li>
      <li>${my_app.icons.webicon("mdi:file-document-outline")}Reports and exports</li>
    </ul>
    """
}
```

### Points

#### Icon list - points

HTML:

```html
<ul class="oc-icon-list oc-icon-list--points inline-size-cap-30">
  <li><span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true"><iconify-icon icon="mdi:server-security"></iconify-icon></span><span class="oc-icon-list__title">Runs on your own server</span><span class="oc-icon-list__text">Your data does not leave the building.</span></li>
  <li><span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true"><iconify-icon icon="mdi:account-key-outline"></iconify-icon></span><span class="oc-icon-list__title">Only for your team</span><span class="oc-icon-list__text">Sign in with the accounts you already have.</span></li>
</ul>
```

React:

```tsx
import { IconList } from "@birdycom/omniaui-react";

const items = [
  { icon: "mdi:server-security", title: "Runs on your own server", text: "Your data does not leave the building." },
  { icon: "mdi:account-key-outline", title: "Only for your team", text: "Sign in with the accounts you already have." },
];

export function Example() {
  return <IconList variant="points" accent="violet" items={items} className="inline-size-cap-30" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcIconList } from "@birdycom/omniaui-vue";

const items = [
  { icon: "mdi:server-security", title: "Runs on your own server", text: "Your data does not leave the building." },
  { icon: "mdi:account-key-outline", title: "Only for your team", text: "Sign in with the accounts you already have." },
];
</script>

<template>
  <OcIconList variant="points" accent="violet" :items="items" class="inline-size-cap-30" />
</template>
```

Blade:

```blade
<x-oc::icon-list variant="points" accent="violet" class="inline-size-cap-30" :items="[
    ['icon' => 'mdi:server-security', 'title' => 'Runs on your own server', 'text' => 'Your data does not leave the building.'],
    ['icon' => 'mdi:account-key-outline', 'title' => 'Only for your team', 'text' => 'Sign in with the accounts you already have.'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class IconListPoints extends Component
{
    /** @var list<array{icon: string, title: string, text: string}> */
    public array $points = [
        ['icon' => 'mdi:server-security', 'title' => 'Runs on your own server', 'text' => 'Your data does not leave the building.'],
        ['icon' => 'mdi:account-key-outline', 'title' => 'Only for your team', 'text' => 'Sign in with the accounts you already have.'],
    ];

    public function render()
    {
        return view('livewire.icon-list-points');
    }
}

{{-- resources/views/livewire/icon-list-points.blade.php --}}
<div>
    <x-oc::icon-list variant="points" accent="violet" class="inline-size-cap-30" :items="$points" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:account-key-outline mdi:server-security --out icons.blood
pub fn example() -> html.Html {
    html"""
    <ul class="oc-icon-list oc-icon-list--points inline-size-cap-30">
      <li><span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true">${my_app.icons.webicon("mdi:server-security")}</span><span class="oc-icon-list__title">Runs on your own server</span><span class="oc-icon-list__text">Your data does not leave the building.</span></li>
      <li><span class="oc-icon-tile oc-icon-tile--sm oc-accent--violet" aria-hidden="true">${my_app.icons.webicon("mdi:account-key-outline")}</span><span class="oc-icon-list__title">Only for your team</span><span class="oc-icon-list__text">Sign in with the accounts you already have.</span></li>
    </ul>
    """
}
```

### Accent list, badges and tagline

`pills` and `tagline` go above the list, `note` under it; without them the component renders only the list.

#### Icon list - accent list, badges and tagline

HTML:

```html
<div class="oc-accent--green inline-size-cap-34">
  <div class="oc-badge-row"><span class="oc-pill">Web app</span><span class="oc-pill">Since 2020</span></div>
  <p class="oc-tagline--accent">Plan every shift in one view</p>
  <ul class="oc-list--accent">
    <li>Drag a shift to another day.</li>
    <li>Everyone sees their own schedule on the phone.</li>
  </ul>
  <p class="oc-note">The demo resets every hour.</p>
</div>
```

React:

```tsx
import { IconList } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="oc-accent--green inline-size-cap-34">
      <IconList
        variant="accent"
        pills={["Web app", "Since 2020"]}
        tagline="Plan every shift in one view"
        items={[{ text: "Drag a shift to another day." }, { text: "Everyone sees their own schedule on the phone." }]}
        note="The demo resets every hour."
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcIconList } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-accent--green inline-size-cap-34">
    <OcIconList
      variant="accent"
      :pills="['Web app', 'Since 2020']"
      tagline="Plan every shift in one view"
      :items="[{ text: 'Drag a shift to another day.' }, { text: 'Everyone sees their own schedule on the phone.' }]"
      note="The demo resets every hour."
    />
  </div>
</template>
```

Blade:

```blade
<div class="oc-accent--green inline-size-cap-34">
    <x-oc::icon-list variant="accent" :pills="['Web app', 'Since 2020']" tagline="Plan every shift in one view"
        :items="['Drag a shift to another day.', 'Everyone sees their own schedule on the phone.']" note="The demo resets every hour." />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class IconListAccentListBadgesAndTagline extends Component
{
    /** @var list<string> */
    public array $features = ['Drag a shift to another day.', 'Everyone sees their own schedule on the phone.'];

    public function render()
    {
        return view('livewire.icon-list-accent-list-badges-and-tagline');
    }
}

{{-- resources/views/livewire/icon-list-accent-list-badges-and-tagline.blade.php --}}
<div class="oc-accent--green inline-size-cap-34">
    <x-oc::icon-list variant="accent" :pills="['Web app', 'Since 2020']" tagline="Plan every shift in one view" :items="$features" note="The demo resets every hour." />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accent--green inline-size-cap-34">
      <div class="oc-badge-row"><span class="oc-pill">Web app</span><span class="oc-pill">Since 2020</span></div>
      <p class="oc-tagline--accent">Plan every shift in one view</p>
      <ul class="oc-list--accent">
        <li>Drag a shift to another day.</li>
        <li>Everyone sees their own schedule on the phone.</li>
      </ul>
      <p class="oc-note">The demo resets every hour.</p>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-icon-list` | Rows with an icon (svg, iconify-icon) in the primary color, each in a frame. |
| `.oc-icon-list--points` | Points: an icon tile next to `.oc-icon-list__title` and `.oc-icon-list__text`, no frames. |
| `.oc-list--accent` | Disc list in muted text with markers in `--oc-accent-from`. |
| `.oc-note` | Small muted note under a block (0.85rem). |
| `.oc-badge-row` | Row of badges or pills above a title. |
| `.oc-tagline--accent` | Tagline in the accent color, lighter in dark mode. |
| `.oc-note--md` | A note in the size of the running text around it (the body size) up to 60rem wide, under a grid. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { IconList } from "@birdycom/omniaui-react";
<IconList />
<!-- Vue -->
import { OcIconList } from "@birdycom/omniaui-vue";
<OcIconList />
<!-- Laravel Blade -->
<x-oc::icon-list />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/icon-list.json` (also in the npm package).

### React

#### `<IconList>`

`ul.oc-icon-list` (rows or points) or `ul.oc-list--accent`: lists for a company site.

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `IconListItem[]` |  |
| `variant` | `"icons" \| "points" \| "accent"` | icons = rows with an icon in a frame; points = icon tile, title and text; accent = disc list with accent markers. |
| `accent` | `string` | Accent preset for every tile of a points list. |
| `pills` | `ReactNode[]` | Pills above the list (`div.oc-badge-row` of `span.oc-pill`). |
| `tagline` | `ReactNode` | Tagline above the list, in the accent color (`p.oc-tagline--accent`). |
| `note` | `ReactNode` | Small muted note under the list (`p.oc-note`). |

Also accepts the attributes of `HTMLAttributes<HTMLUListElement>`.

### Vue

#### `<OcIconList>`

Lists for a company site (snippets/icon-list.html). items: { icon? (webicon name), text?, title? (points), accent? (tile) }[]. variant: icons (rows with an icon in a frame), points (icon tile, title, text), accent (disc list with accent markers). accent: tile accent. 0.17.0: pills (div.oc-badge-row of span.oc-pill) and tagline (p.oc-tagline--accent) above the list, note (p.oc-note) under it. Attributes (class, style) go to the ul; without extras the ul is the only root, as before.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` _required_ | `IconListItem[]` | — |  |
| `variant` | `'icons' \| 'points' \| 'accent'` | `'icons'` |  |
| `accent` | `string` | — |  |
| `pills` | `string[]` | — |  |
| `tagline` | `string` | — |  |
| `note` | `string` | — |  |

### Blade

#### `<x-oc::icon-list>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `variant` | `'icons'` |
| `accent` | `null` |
| `pills` | `[]` |
| `tagline` | `null` |
| `note` | `null` |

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/icon-list.html` | Copy-paste markup |
| `packages/react/src/components/IconList.tsx` / `packages/vue/src/components/OcIconList.vue` | Wrappers |
| `resources/views/components/icon-list.blade.php` | Laravel: `<x-oc::icon-list>` |
