# Avatar

Source: https://omniaui.eu/ui/components/avatar (version 0.19.10)

A round picture of a person or company: initials, or a photo with an `alt` text. Four sizes and an overlapping group for teams. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/avatar.html`.

A circle with initials, or with a photo when you have one.

#### Avatar

HTML:

```html
<span class="oc-avatar">U1</span>
<span class="oc-avatar"><img src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs"></span>
```

React:

```tsx
import { Avatar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Avatar>U1</Avatar>
      <Avatar src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAvatar } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcAvatar>U1</OcAvatar>
  <OcAvatar src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs" />
</template>
```

Blade:

```blade
<x-oc::avatar>U1</x-oc::avatar>
<x-oc::avatar src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Avatar extends Component
{
    public function render()
    {
        return view('livewire.avatar');
    }
}

{{-- resources/views/livewire/avatar.blade.php --}}
<div class="flex align-items-center gap-1">
    <x-oc::avatar>U1</x-oc::avatar>
    <x-oc::avatar src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-avatar">U1</span>
    <span class="oc-avatar"><img src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs"></span>
    """
}
```

### Sizes

`--sm`, default, `--lg` and `--xl`.

#### Avatar - sizes

HTML:

```html
<span class="oc-avatar oc-avatar--sm">SM</span>
<span class="oc-avatar">MD</span>
<span class="oc-avatar oc-avatar--lg">LG</span>
<span class="oc-avatar oc-avatar--xl">XL</span>
```

React:

```tsx
import { Avatar } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Avatar size="sm">SM</Avatar>
      <Avatar>MD</Avatar>
      <Avatar size="lg">LG</Avatar>
      <Avatar size="xl">XL</Avatar>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAvatar } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcAvatar size="sm">SM</OcAvatar>
  <OcAvatar>MD</OcAvatar>
  <OcAvatar size="lg">LG</OcAvatar>
  <OcAvatar size="xl">XL</OcAvatar>
</template>
```

Blade:

```blade
<x-oc::avatar size="sm">SM</x-oc::avatar>
<x-oc::avatar>MD</x-oc::avatar>
<x-oc::avatar size="lg">LG</x-oc::avatar>
<x-oc::avatar size="xl">XL</x-oc::avatar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AvatarSizes extends Component
{
    public function render()
    {
        return view('livewire.avatar-sizes');
    }
}

{{-- resources/views/livewire/avatar-sizes.blade.php --}}
<div class="flex align-items-center gap-1">
    <x-oc::avatar size="sm">SM</x-oc::avatar>
    <x-oc::avatar>MD</x-oc::avatar>
    <x-oc::avatar size="lg">LG</x-oc::avatar>
    <x-oc::avatar size="xl">XL</x-oc::avatar>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-avatar oc-avatar--sm">SM</span>
    <span class="oc-avatar">MD</span>
    <span class="oc-avatar oc-avatar--lg">LG</span>
    <span class="oc-avatar oc-avatar--xl">XL</span>
    """
}
```

### Group

`.oc-avatar-group` overlaps the avatars, with a ring in the page color between them.

#### Avatar - group

HTML:

```html
<div class="oc-avatar-group">
  <span class="oc-avatar">U1</span>
  <span class="oc-avatar">U2</span>
  <span class="oc-avatar">U3</span>
  <span class="oc-avatar">+4</span>
</div>
```

React:

```tsx
import { Avatar, AvatarGroup } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <AvatarGroup>
      <Avatar>U1</Avatar>
      <Avatar>U2</Avatar>
      <Avatar>U3</Avatar>
      <Avatar>+4</Avatar>
    </AvatarGroup>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAvatar, OcAvatarGroup } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcAvatarGroup>
    <OcAvatar>U1</OcAvatar>
    <OcAvatar>U2</OcAvatar>
    <OcAvatar>U3</OcAvatar>
    <OcAvatar>+4</OcAvatar>
  </OcAvatarGroup>
</template>
```

Blade:

```blade
<x-oc::avatar.group>
    <x-oc::avatar>U1</x-oc::avatar>
    <x-oc::avatar>U2</x-oc::avatar>
    <x-oc::avatar>U3</x-oc::avatar>
    <x-oc::avatar>+4</x-oc::avatar>
</x-oc::avatar.group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AvatarGroup extends Component
{
    public array $members = ['U1', 'U2', 'U3'];

    public int $more = 4;

    public function render()
    {
        return view('livewire.avatar-group');
    }
}

{{-- resources/views/livewire/avatar-group.blade.php --}}
<div>
    <x-oc::avatar.group>
        @foreach ($members as $initials)
            <x-oc::avatar>{{ $initials }}</x-oc::avatar>
        @endforeach
        @if ($more > 0)
            <x-oc::avatar>+{{ $more }}</x-oc::avatar>
        @endif
    </x-oc::avatar.group>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-avatar-group">
      <span class="oc-avatar">U1</span>
      <span class="oc-avatar">U2</span>
      <span class="oc-avatar">U3</span>
      <span class="oc-avatar">+4</span>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-avatar` | The circle. Holds initials or an `<img>` (cropped with `object-fit: cover`). Modifiers: `--sm`, `--lg`, `--xl`. |
| `.oc-avatar-group` | Overlapping row of avatars. |
| `img[alt]` | Give a photo an `alt` with the name; initials need none. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<Avatar size="lg" src="/img/blocks/auth-split-photo.webp" alt="User 1" />
<!-- Vue -->
<OcAvatar size="lg" src="/img/blocks/auth-split-photo.webp" alt="User 1" />
<!-- Laravel Blade -->
<x-oc::avatar size="lg" :src="$user->photo_url" :alt="$user->name">{{ $user->initials }}</x-oc::avatar>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/avatar.json` (also in the npm package).

### React

#### `<Avatar>`

`<span class="oc-avatar oc-avatar--{size}">SC</span>`

| Prop | Type | Description |
| --- | --- | --- |
| `size` | `AvatarSize` |  |
| `src` | `string` | Image URL; when set the avatar renders an <img>. Otherwise `children` (initials) are shown. |
| `alt` | `string` |  |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcAvatar>`

Avatar (initials via the default slot, or an image via `src`). Classes: .oc-avatar--sm/lg/xl

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |  |
| `src` | `string` | — |  |
| `alt` | `string` | `''` |  |

| Slot |
| --- |
| `default` |

#### `<OcAvatarGroup>`

Overlapping avatars. Put <OcAvatar> elements in the default slot.

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::avatar>`

| Prop | Default |
| --- | --- |
| `size` | `null` |
| `src` | `null` |
| `alt` | `''` |

#### `<x-oc::avatar.group>`

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-avatar-change` | form-extras |
| `oc-avatar-invalid` | form-extras |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |
| [`border-radius`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius) | ✓ 4 (earlier ◐ -webkit- 1) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 4 | ✓ 5 (earlier ◐ -webkit- 3) | ✓ 10.5 | ✓ 18 | ✓ 4 | ✓ 4.2 (earlier ◐ -webkit- 1) | ✓ 1.0 | ✓ 11 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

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

See [MDN: object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/avatar.html` | Copy-paste markup |
| `packages/react/src/components/Avatar.tsx` / `packages/vue/src/components/OcAvatar.vue` | Wrappers |
| `resources/views/components/avatar.blade.php` | Laravel: `<x-oc::avatar>` |

### Related pages

[User](./user.md) · [Entity card](./entity-card.md)
