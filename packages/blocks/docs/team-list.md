# Team list

Source: https://omniaui.eu/ui/blocks/team-list (version 0.19.11)

A bordered list of members. Each row is a user info component, a role badge and a dropdown for actions. [All blocks](./blocks.md).

## Example

Team members with avatar, e-mail and a role badge; the invited one has not accepted yet. Snippet: `packages/blocks/blocks/team-list.html`.

#### Team list

HTML:

```html
<div class="oc-block-team">
  <div class="oc-block-team-row">
    <div class="oc-user"><span class="oc-avatar">C1</span><span class="oc-user-text"><span class="oc-user-name">Contact 1</span><span class="oc-user-email">info@contact1.example</span></span></div>
    <div class="oc-block-team-meta"><span class="oc-badge">Owner</span></div>
  </div>
  <div class="oc-block-team-row">
    <div class="oc-user"><span class="oc-avatar">C2</span><span class="oc-user-text"><span class="oc-user-name">Contact 2</span><span class="oc-user-email">info@contact2.example</span></span></div>
    <div class="oc-block-team-meta">
      <span class="oc-badge oc-badge--secondary">Accountant</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" popovertarget="oc-team-menu" aria-label="Member actions">…</button>
      <div class="oc-dropdown-menu" id="oc-team-menu" popover="">
        <a class="oc-dropdown-item" href="#">View profile</a>
        <a class="oc-dropdown-item" href="#">Change role</a>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item" type="button">Remove</button>
      </div>
    </div>
  </div>
  <div class="oc-block-team-row">
    <div class="oc-user"><span class="oc-avatar">C3</span><span class="oc-user-text"><span class="oc-user-name">Contact 3</span><span class="oc-user-email">info@contact3.example</span></span></div>
    <div class="oc-block-team-meta"><span class="oc-badge oc-badge--warning">Invited</span></div>
  </div>
</div>
```

React:

```tsx
import { BlockTeamList, DropdownItem, DropdownSeparator } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockTeamList
      members={[
        { name: "Contact 1", email: "info@contact1.example", initials: "C1", role: "Owner" },
        {
          name: "Contact 2",
          email: "info@contact2.example",
          initials: "C2",
          role: "Accountant",
          roleVariant: "secondary",
          menuLabel: "Member actions",
          menu: <>
            <DropdownItem href="#">View profile</DropdownItem>
            <DropdownItem href="#">Change role</DropdownItem>
            <DropdownSeparator />
            <DropdownItem onClick={() => console.log("remove")}>Remove</DropdownItem>
          </>,
        },
        { name: "Contact 3", email: "info@contact3.example", initials: "C3", role: "Invited", roleVariant: "warning" },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockTeamList, type TeamAction, type TeamMember } from "@birdycom/omniaui-vue";

const members: TeamMember[] = [
  { name: "Contact 1", email: "info@contact1.example", initials: "C1", role: "Owner" },
  {
    name: "Contact 2", email: "info@contact2.example", initials: "C2", role: "Accountant", roleVariant: "secondary",
    actions: [{ label: "View profile", href: "#" }, { label: "Change role", href: "#" }, { label: "Remove", separator: true }],
  },
  { name: "Contact 3", email: "info@contact3.example", initials: "C3", role: "Invited", roleVariant: "warning" },
];
const onAction = ({ member, action }: { member: TeamMember; action: TeamAction }) => console.log(action.label, member.name);
</script>

<template>
  <OcBlockTeamList :members="members" actions-label="Member actions" @action="onAction" />
</template>
```

Blade:

```blade
@php
    $members = [
        ['name' => 'Contact 1', 'email' => 'info@contact1.example', 'initials' => 'C1', 'role' => 'Owner', 'variant' => 'default', 'menu' => false],
        ['name' => 'Contact 2', 'email' => 'info@contact2.example', 'initials' => 'C2', 'role' => 'Accountant', 'variant' => 'secondary', 'menu' => true],
        ['name' => 'Contact 3', 'email' => 'info@contact3.example', 'initials' => 'C3', 'role' => 'Invited', 'variant' => 'warning', 'menu' => false],
    ];
@endphp
<x-oc::block.team-list>
    @foreach ($members as $i => $member)
        <div class="oc-block-team-row">
            <x-oc::user :name="$member['name']" :email="$member['email']" :initials="$member['initials']" />
            <div class="oc-block-team-meta">
                <x-oc::badge :variant="$member['variant']">{{ $member['role'] }}</x-oc::badge>
                @if ($member['menu'])
                    <x-oc::button variant="ghost" size="sm" icon popovertarget="oc-team-menu-{{ $i }}" aria-label="Member actions">…</x-oc::button>
                    <div class="oc-dropdown-menu" id="oc-team-menu-{{ $i }}" popover>
                        <a class="oc-dropdown-item" href="#">View profile</a>
                        <a class="oc-dropdown-item" href="#">Change role</a>
                        <div class="oc-dropdown-separator"></div>
                        <button class="oc-dropdown-item" type="button">Remove</button>
                    </div>
                @endif
            </div>
        </div>
    @endforeach
</x-oc::block.team-list>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TeamMembers extends Component
{
    public array $members = [
        ['id' => 1, 'name' => 'Contact 1', 'email' => 'info@contact1.example', 'initials' => 'C1', 'role' => 'Owner', 'variant' => 'default'],
        ['id' => 2, 'name' => 'Contact 2', 'email' => 'info@contact2.example', 'initials' => 'C2', 'role' => 'Accountant', 'variant' => 'secondary'],
        ['id' => 3, 'name' => 'Contact 3', 'email' => 'info@contact3.example', 'initials' => 'C3', 'role' => 'Invited', 'variant' => 'warning'],
    ];

    public function remove(int|string $id): void
    {
        $this->members = array_values(array_filter($this->members, fn ($m) => $m['id'] !== (int) $id));
    }

    public function render()
    {
        return view('livewire.team-members');
    }
}

{{-- resources/views/livewire/team-members.blade.php --}}
<div>
    <x-oc::block.team-list>
        @foreach ($members as $member)
            <div class="oc-block-team-row" wire:key="member-{{ $member['id'] }}">
                <x-oc::user :name="$member['name']" :email="$member['email']" :initials="$member['initials']" />
                <div class="oc-block-team-meta">
                    <x-oc::badge :variant="$member['variant']">{{ $member['role'] }}</x-oc::badge>
                    @if ($member['role'] !== 'Owner')
                        <x-oc::button variant="ghost" size="sm" icon popovertarget="oc-team-menu-{{ $member['id'] }}" aria-label="Member actions">…</x-oc::button>
                        <div class="oc-dropdown-menu" id="oc-team-menu-{{ $member['id'] }}" popover>
                            <a class="oc-dropdown-item" href="#">View profile</a>
                            <a class="oc-dropdown-item" href="#">Change role</a>
                            <div class="oc-dropdown-separator"></div>
                            <button class="oc-dropdown-item" type="button" wire:click="remove({{ $member['id'] }})" wire:confirm="Remove {{ $member['name'] }} from the team?">Remove</button>
                        </div>
                    @endif
                </div>
            </div>
        @endforeach
    </x-oc::block.team-list>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-team">
      <div class="oc-block-team-row">
        <div class="oc-user"><span class="oc-avatar">C1</span><span class="oc-user-text"><span class="oc-user-name">Contact 1</span><span class="oc-user-email">info@contact1.example</span></span></div>
        <div class="oc-block-team-meta"><span class="oc-badge">Owner</span></div>
      </div>
      <div class="oc-block-team-row">
        <div class="oc-user"><span class="oc-avatar">C2</span><span class="oc-user-text"><span class="oc-user-name">Contact 2</span><span class="oc-user-email">info@contact2.example</span></span></div>
        <div class="oc-block-team-meta">
          <span class="oc-badge oc-badge--secondary">Accountant</span>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" popovertarget="oc-team-menu" aria-label="Member actions">…</button>
          <div class="oc-dropdown-menu" id="oc-team-menu" popover="">
            <a class="oc-dropdown-item" href="#">View profile</a>
            <a class="oc-dropdown-item" href="#">Change role</a>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item" type="button">Remove</button>
          </div>
        </div>
      </div>
      <div class="oc-block-team-row">
        <div class="oc-user"><span class="oc-avatar">C3</span><span class="oc-user-text"><span class="oc-user-name">Contact 3</span><span class="oc-user-email">info@contact3.example</span></span></div>
        <div class="oc-block-team-meta"><span class="oc-badge oc-badge--warning">Invited</span></div>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add team-list
# React, Vue and Blade
npx omniaui add team-list -f react
npx omniaui add team-list -f vue
npx omniaui add team-list -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-team` | List container |
| `.oc-block-team-row` | One member |
| `.oc-user` | Avatar + name + e-mail |
| `.oc-block-team-meta` | Right side (badges, actions) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockTeamList } from "@birdycom/omniaui-react";
<BlockTeamList />
<!-- Vue -->
import { OcBlockTeamList } from "@birdycom/omniaui-vue";
<OcBlockTeamList />
<!-- Laravel Blade -->
<x-oc::block.team-list />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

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
| `packages/blocks/blocks/team-list.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockTeamList.tsx` / `packages/vue/src/blocks/OcBlockTeamList.vue` | Wrappers |
| `resources/views/components/block/team-list.blade.php` | Laravel: `<x-oc::block.team-list>` |
