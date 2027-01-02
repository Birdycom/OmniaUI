# User info

Source: https://omniaui.eu/ui/components/user (version 0.19.10)

Avatar plus two text lines. Used in sidebar footers, menus and member lists. Hides the text inside a collapsed sidebar. [All components](../components.md).

## Example

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/user.html`.

#### User info

HTML:

```html
<div class="oc-user">
  <span class="oc-avatar">U1</span>
  <span class="oc-user-text">
    <span class="oc-user-name">User 1</span>
    <span class="oc-user-email">user1@company1.example</span>
  </span>
</div>
```

React:

```tsx
import { User } from "@birdycom/omniaui-react";

export function Example() {
  return <User name="User 1" email="user1@company1.example" initials="U1" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcUser } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcUser name="User 1" email="user1@company1.example" initials="U1" />
</template>
```

Blade:

```blade
<x-oc::user name="User 1" email="user1@company1.example" initials="U1" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class UserInfo extends Component
{
    public function render()
    {
        return view('livewire.user-info');
    }
}

{{-- resources/views/livewire/user-info.blade.php --}}
<div>
    <x-oc::user :name="auth()->user()?->name ?? 'User 1'" :email="auth()->user()?->email ?? 'user1@company1.example'" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-user">
      <span class="oc-avatar">U1</span>
      <span class="oc-user-text">
        <span class="oc-user-name">User 1</span>
        <span class="oc-user-email">user1@company1.example</span>
      </span>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-user` | Flex row wrapper |
| `.oc-avatar` | Avatar from the avatar component (initials or img) |
| `.oc-user-text` | Text column |
| `.oc-user-name` | Name (truncates) |
| `.oc-user-email` | Secondary line (truncates) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { User } from "@birdycom/omniaui-react";
<User />
<!-- Vue -->
import { OcUser } from "@birdycom/omniaui-vue";
<OcUser />
<!-- Laravel Blade -->
<x-oc::user />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/user.json` (also in the npm package).

### React

#### `<User>`

`.oc-user`: avatar with name and e-mail.

| Prop | Type | Description |
| --- | --- | --- |
| `name` _required_ | `ReactNode` |  |
| `email` | `ReactNode` |  |
| `initials` | `string` | Initials shown in the avatar (default: from the text of `name`, also when it is a ReactNode). |
| `avatarSrc` | `string` | Avatar image URL (wins over initials). |
| `avatarSize` | `AvatarSize` |  |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcUser>`

Avatar with name and e-mail (truncating). `initials` (default: from `name`) or `src` fill the avatar; slot `avatar` replaces it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` _required_ | `string` | — |  |
| `email` | `string` | — |  |
| `initials` | `string` | — |  |
| `src` | `string` | — |  |
| `avatarSize` | `'sm' \| 'md' \| 'lg' \| 'xl'` | — |  |

| Slot |
| --- |
| `avatar` |

### Blade

#### `<x-oc::user>`

| Prop | Default |
| --- | --- |
| `name` | `null` |
| `email` | `null` |
| `initials` | `null` |
| `src` | `null` |
| `size` | `null` |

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
| `packages/ui/snippets/user.html` | Copy-paste markup |
| `packages/react/src/components/User.tsx` / `packages/vue/src/components/OcUser.vue` | Wrappers |
| `resources/views/components/user.blade.php` | Laravel: `<x-oc::user>` |
