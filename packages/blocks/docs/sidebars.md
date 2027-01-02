# Sidebars [Free + Pro](https://omniaui.eu/ui/pro)

Source: https://omniaui.eu/ui/blocks/sidebars (version 0.19.10)

Sixteen sidebar layouts built on the `.oc-sidebar` component: grouped, collapsible groups, submenus, floating, collapsible submenus, user dropdown, collapse to icons (CSS only), inset, double sidebar, team switcher, file tree, calendar, in a dialog, right, left plus right and sticky header. Each preview sits in a fixed-height frame; the grey placeholder blocks mark where page content goes. [All blocks](./blocks.md).

## Examples

Plain HTML and CSS. Each preview shows the markup that builds it, also available as a snippet in `packages/blocks/blocks/` (the variants marked Pro are part of [OmniaUI Pro](https://omniaui.eu/ui/pro)): `sidebar-01`, `sidebar-02`, `sidebar-03`, `sidebar-04`, `sidebar-05`, `sidebar-06`, `sidebar-07`, `sidebar-08`, `sidebar-09`, `sidebar-10`, `sidebar-11`, `sidebar-12`, `sidebar-13`, `sidebar-14`, `sidebar-15`, `sidebar-16`.

### Sidebar 01 - Simple with grouped navigation

The base layout: brand header, two labelled groups and a user footer. Snippet: `sidebar-01` (`npx omniaui add sidebar-01`).

#### Sidebar 01 - Simple with grouped navigation

HTML:

```html
<div class="oc-block-sb">
  <aside class="oc-sidebar" aria-label="Main navigation">
    <div class="oc-sidebar-header">
      <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
        <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
        <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
      </a>
    </div>
    <div class="oc-sidebar-content">
      <div class="oc-sidebar-group">
        <div class="oc-sidebar-group-label">Getting started</div>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.5c-1.35-.85-3.8-1.5-5.5-1.5c-1.65 0-3.35.3-4.75 1.05c-.1.05-.15.05-.25.05c-.25 0-.5-.25-.5-.5V6c.6-.45 1.25-.75 2-1c1.11-.35 2.33-.5 3.5-.5c1.95 0 4.05.4 5.5 1.5c1.45-1.1 3.55-1.5 5.5-1.5c1.17 0 2.39.15 3.5.5c.75.25 1.4.55 2 1v14.6c0 .25-.25.5-.5.5c-.1 0-.15 0-.25-.05c-1.4-.75-3.1-1.05-4.75-1.05c-1.7 0-4.15.65-5.5 1.5m-1-14c-1.36-.6-3.16-1-4.5-1c-1.2 0-2.4.15-3.5.5v11.5c1.1-.35 2.3-.5 3.5-.5c1.34 0 3.14.4 4.5 1zM13 19c1.36-.6 3.16-1 4.5-1c1.2 0 2.4.15 3.5.5V7c-1.1-.35-2.3-.5-3.5-.5c-1.34 0-3.14.4-4.5 1zm1-2.65c.96-.35 2.12-.52 3.5-.52c1.04 0 1.88.08 2.5.24v-1.5a13.9 13.9 0 0 0-6 .19zm0-2.66c.96-.35 2.12-.53 3.5-.53c1.04 0 1.88.08 2.5.24v-1.5c-.87-.16-1.71-.23-2.5-.23c-1.28 0-2.45.15-3.5.45zM14 11c.96-.33 2.12-.5 3.5-.5c.91 0 1.76.09 2.5.28V9.23c-.87-.15-1.71-.23-2.5-.23c-1.32 0-2.5.15-3.5.46z" /></svg><span class="oc-sidebar-menu-label">Introduction</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:code-tags" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.6 16.6l4.6-4.6l-4.6-4.6L16 6l6 6l-6 6zm-5.2 0L4.8 12l4.6-4.6L8 6l-6 6l6 6z" /></svg><span class="oc-sidebar-menu-label">Installation</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:cog-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z" /></svg><span class="oc-sidebar-menu-label">Configuration</span></a></li>
        </ul>
      </div>
      <div class="oc-sidebar-group">
        <div class="oc-sidebar-group-label">Building</div>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:layers-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg><span class="oc-sidebar-menu-label">Components</span><span class="oc-sidebar-menu-badge">24</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:file-document-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg><span class="oc-sidebar-menu-label">Blocks</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:chart-bar" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z" /></svg><span class="oc-sidebar-menu-label">Charts</span></a></li>
        </ul>
      </div>
    </div>
    <div class="oc-sidebar-footer">
      <div class="oc-user">
        <span class="oc-avatar oc-avatar--sm">U1</span>
        <span class="oc-user-text"><span class="oc-user-name">User 1</span><span class="oc-user-email">user1@company1.example</span></span>
      </div>
    </div>
  </aside>
  <div class="oc-block-sb-main">
    <header class="oc-block-sb-bar">
      <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
      <span class="oc-block-sb-sep"></span>
      <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
    </header>
    <div class="oc-block-sb-body">
      <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
      <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockSidebar01, type SidebarBlockGroup } from "@birdycom/omniaui-react";

/** The groups of the sidebar; `current` follows the route of the page (/docs/introduction here). */
const groupsFor = (pathname: string): SidebarBlockGroup[] => [
  {
    label: "Getting started",
    items: [
      { label: "Introduction", icon: "mdi:book-open-variant-outline", href: "/docs/introduction", current: pathname === "/docs/introduction" },
      { label: "Installation", icon: "mdi:code-tags", href: "/docs/installation", current: pathname === "/docs/installation" },
      { label: "Configuration", icon: "mdi:cog-outline", href: "/docs/configuration", current: pathname === "/docs/configuration" },
    ],
  },
  {
    label: "Building",
    items: [
      { label: "Components", icon: "mdi:layers-outline", href: "/docs/components", badge: "24", current: pathname === "/docs/components" },
      { label: "Blocks", icon: "mdi:file-document-outline", href: "/docs/blocks", current: pathname === "/docs/blocks" },
      { label: "Charts", icon: "mdi:chart-bar", href: "/docs/charts", current: pathname === "/docs/charts" },
    ],
  },
];

export function Example({ pathname = "/docs/introduction" }: { pathname?: string }) {
  return (
    <BlockSidebar01
      brand={{ title: "Documentation", sub: "v1.0.0", icon: "mdi:layers-outline", href: "/docs" }}
      groups={groupsFor(pathname)}
      user={{ name: "User 1", email: "user1@company1.example", initials: "U1" }}
      breadcrumbs={[{ label: "Building", href: "/docs", icon: "mdi:home-outline" }, { label: "Overview" }]}
    >
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph oc-block-sb-ph--wide" />
    </BlockSidebar01>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { OcBlockSidebar01 } from '@birdycom/omniaui-vue'

const props = withDefaults(defineProps<{ pathname?: string }>(), { pathname: '/docs/introduction' })

// current follows the route of the page
const groups = computed(() => [
  {
    label: 'Getting started',
    items: [
      { label: 'Introduction', icon: 'mdi:book-open-variant-outline', href: '/docs/introduction', current: props.pathname === '/docs/introduction' },
      { label: 'Installation', icon: 'mdi:code-tags', href: '/docs/installation', current: props.pathname === '/docs/installation' },
      { label: 'Configuration', icon: 'mdi:cog-outline', href: '/docs/configuration', current: props.pathname === '/docs/configuration' },
    ],
  },
  {
    label: 'Building',
    items: [
      { label: 'Components', icon: 'mdi:layers-outline', href: '/docs/components', badge: '24', current: props.pathname === '/docs/components' },
      { label: 'Blocks', icon: 'mdi:file-document-outline', href: '/docs/blocks', current: props.pathname === '/docs/blocks' },
      { label: 'Charts', icon: 'mdi:chart-bar', href: '/docs/charts', current: props.pathname === '/docs/charts' },
    ],
  },
])
</script>

<template>
  <OcBlockSidebar01 :brand="{ title: 'Documentation', sub: 'v1.0.0', icon: 'mdi:layers-outline', href: '/docs' }" :groups="groups" :user="{ name: 'User 1', email: 'user1@company1.example', initials: 'U1' }"
    :breadcrumbs="[{ label: 'Building', href: '/docs', icon: 'mdi:home-outline' }, { label: 'Overview' }]">
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
  </OcBlockSidebar01>
</template>
```

Blade:

```blade
{{-- x-oc::block.sidebar-01: the frame (.oc-block-sb); the sidebar, breadcrumbs and body slots fill its regions --}}
<x-oc::block.sidebar-01>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Getting started">
                <x-oc::sidebar.item href="#" current>
                    <x-slot:icon><x-oc::webicon name="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Introduction
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:code-tags" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Installation
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:cog-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Configuration
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-oc::sidebar.group label="Building">
                <x-oc::sidebar.item href="#" badge="24">
                    <x-slot:icon><x-oc::webicon name="mdi:layers-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Components
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Blocks
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:chart-bar" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Charts
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-slot:footer>
                <x-oc::user name="User 1" email="user1@company1.example" initials="U1" size="sm" />
            </x-slot:footer>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:breadcrumbs><x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" /></x-slot:breadcrumbs>
    <x-slot:body>
        @yield('content')
    </x-slot:body>
</x-oc::block.sidebar-01>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SidebarGrouped extends Component
{
    public bool $collapsed = false;

    public string $page = 'introduction';

    /** @var array<string, list<array{key: string, label: string, icon: string, badge?: string}>> */
    public array $groups = [
        'Getting started' => [
            ['key' => 'introduction', 'label' => 'Introduction', 'icon' => 'mdi:book-open-variant-outline'],
            ['key' => 'installation', 'label' => 'Installation', 'icon' => 'mdi:code-tags'],
            ['key' => 'configuration', 'label' => 'Configuration', 'icon' => 'mdi:cog-outline'],
        ],
        'Building' => [
            ['key' => 'components', 'label' => 'Components', 'icon' => 'mdi:layers-outline', 'badge' => '24'],
            ['key' => 'blocks', 'label' => 'Blocks', 'icon' => 'mdi:file-document-outline'],
            ['key' => 'charts', 'label' => 'Charts', 'icon' => 'mdi:chart-bar'],
        ],
    ];

    public function toggleSidebar(): void
    {
        $this->collapsed = ! $this->collapsed;
    }

    public function open(string $page): void
    {
        $this->page = $page;
    }

    public function render()
    {
        return view('livewire.sidebar-grouped');
    }
}

{{-- resources/views/livewire/sidebar-grouped.blade.php --}}
{{-- x-oc::block.sidebar-01: the frame (.oc-block-sb); the sidebar, bar and body slots fill its regions --}}
<x-oc::block.sidebar-01>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation" :collapsed="$collapsed">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            @foreach ($groups as $label => $items)
                <x-oc::sidebar.group :label="$label" wire:key="group-{{ $loop->index }}">
                    @foreach ($items as $item)
                        <x-oc::sidebar.item href="#" :current="$page === $item['key']" :badge="$item['badge'] ?? null" wire:click.prevent="open('{{ $item['key'] }}')" wire:key="item-{{ $item['key'] }}">
                            <x-slot:icon><x-oc::webicon :name="$item['icon']" class="oc-sidebar-menu-icon" /></x-slot:icon>
                            {{ $item['label'] }}
                        </x-oc::sidebar.item>
                    @endforeach
                </x-oc::sidebar.group>
            @endforeach
            <x-slot:footer>
                <x-oc::user name="User 1" email="user1@company1.example" initials="U1" size="sm" />
            </x-slot:footer>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:bar>
        <x-oc::button variant="ghost" size="sm" icon aria-label="Toggle sidebar" wire:click="toggleSidebar" aria-pressed="{{ $collapsed ? 'true' : 'false' }}">
            <x-oc::webicon name="mdi:dock-left" />
        </x-oc::button>
        <span class="oc-block-sb-sep"></span>
        <x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" />
    </x-slot:bar>
    {{-- the body slot takes the page content --}}
</x-oc::block.sidebar-01>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-sb">
      <aside class="oc-sidebar" aria-label="Main navigation">
        <div class="oc-sidebar-header">
          <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
            <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
            <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
          </a>
        </div>
        <div class="oc-sidebar-content">
          <div class="oc-sidebar-group">
            <div class="oc-sidebar-group-label">Getting started</div>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.5c-1.35-.85-3.8-1.5-5.5-1.5c-1.65 0-3.35.3-4.75 1.05c-.1.05-.15.05-.25.05c-.25 0-.5-.25-.5-.5V6c.6-.45 1.25-.75 2-1c1.11-.35 2.33-.5 3.5-.5c1.95 0 4.05.4 5.5 1.5c1.45-1.1 3.55-1.5 5.5-1.5c1.17 0 2.39.15 3.5.5c.75.25 1.4.55 2 1v14.6c0 .25-.25.5-.5.5c-.1 0-.15 0-.25-.05c-1.4-.75-3.1-1.05-4.75-1.05c-1.7 0-4.15.65-5.5 1.5m-1-14c-1.36-.6-3.16-1-4.5-1c-1.2 0-2.4.15-3.5.5v11.5c1.1-.35 2.3-.5 3.5-.5c1.34 0 3.14.4 4.5 1zM13 19c1.36-.6 3.16-1 4.5-1c1.2 0 2.4.15 3.5.5V7c-1.1-.35-2.3-.5-3.5-.5c-1.34 0-3.14.4-4.5 1zm1-2.65c.96-.35 2.12-.52 3.5-.52c1.04 0 1.88.08 2.5.24v-1.5a13.9 13.9 0 0 0-6 .19zm0-2.66c.96-.35 2.12-.53 3.5-.53c1.04 0 1.88.08 2.5.24v-1.5c-.87-.16-1.71-.23-2.5-.23c-1.28 0-2.45.15-3.5.45zM14 11c.96-.33 2.12-.5 3.5-.5c.91 0 1.76.09 2.5.28V9.23c-.87-.15-1.71-.23-2.5-.23c-1.32 0-2.5.15-3.5.46z" /></svg><span class="oc-sidebar-menu-label">Introduction</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:code-tags" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.6 16.6l4.6-4.6l-4.6-4.6L16 6l6 6l-6 6zm-5.2 0L4.8 12l4.6-4.6L8 6l-6 6l6 6z" /></svg><span class="oc-sidebar-menu-label">Installation</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:cog-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z" /></svg><span class="oc-sidebar-menu-label">Configuration</span></a></li>
            </ul>
          </div>
          <div class="oc-sidebar-group">
            <div class="oc-sidebar-group-label">Building</div>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:layers-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg><span class="oc-sidebar-menu-label">Components</span><span class="oc-sidebar-menu-badge">24</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:file-document-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg><span class="oc-sidebar-menu-label">Blocks</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:chart-bar" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z" /></svg><span class="oc-sidebar-menu-label">Charts</span></a></li>
            </ul>
          </div>
        </div>
        <div class="oc-sidebar-footer">
          <div class="oc-user">
            <span class="oc-avatar oc-avatar--sm">U1</span>
            <span class="oc-user-text"><span class="oc-user-name">User 1</span><span class="oc-user-email">user1@company1.example</span></span>
          </div>
        </div>
      </aside>
      <div class="oc-block-sb-main">
        <header class="oc-block-sb-bar">
          <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
          <span class="oc-block-sb-sep"></span>
          <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
        </header>
        <div class="oc-block-sb-body">
          <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
          <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
        </div>
      </div>
    </div>
    """
}
```

### Sidebar 02 - Collapsible groups

Each group label is a native details element; click a label to fold the group. Snippet: `sidebar-02` (`npx omniaui add sidebar-02`).

#### Sidebar 02 - Collapsible groups

HTML:

```html
<div class="oc-block-sb">
  <aside class="oc-sidebar" aria-label="Main navigation">
    <div class="oc-sidebar-header">
      <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
        <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
        <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
      </a>
    </div>
    <div class="oc-sidebar-content">
      <details class="oc-block-sb-group" open>
        <summary>Getting started</summary>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.5c-1.35-.85-3.8-1.5-5.5-1.5c-1.65 0-3.35.3-4.75 1.05c-.1.05-.15.05-.25.05c-.25 0-.5-.25-.5-.5V6c.6-.45 1.25-.75 2-1c1.11-.35 2.33-.5 3.5-.5c1.95 0 4.05.4 5.5 1.5c1.45-1.1 3.55-1.5 5.5-1.5c1.17 0 2.39.15 3.5.5c.75.25 1.4.55 2 1v14.6c0 .25-.25.5-.5.5c-.1 0-.15 0-.25-.05c-1.4-.75-3.1-1.05-4.75-1.05c-1.7 0-4.15.65-5.5 1.5m-1-14c-1.36-.6-3.16-1-4.5-1c-1.2 0-2.4.15-3.5.5v11.5c1.1-.35 2.3-.5 3.5-.5c1.34 0 3.14.4 4.5 1zM13 19c1.36-.6 3.16-1 4.5-1c1.2 0 2.4.15 3.5.5V7c-1.1-.35-2.3-.5-3.5-.5c-1.34 0-3.14.4-4.5 1zm1-2.65c.96-.35 2.12-.52 3.5-.52c1.04 0 1.88.08 2.5.24v-1.5a13.9 13.9 0 0 0-6 .19zm0-2.66c.96-.35 2.12-.53 3.5-.53c1.04 0 1.88.08 2.5.24v-1.5c-.87-.16-1.71-.23-2.5-.23c-1.28 0-2.45.15-3.5.45zM14 11c.96-.33 2.12-.5 3.5-.5c.91 0 1.76.09 2.5.28V9.23c-.87-.15-1.71-.23-2.5-.23c-1.32 0-2.5.15-3.5.46z" /></svg><span class="oc-sidebar-menu-label">Introduction</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:code-tags" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.6 16.6l4.6-4.6l-4.6-4.6L16 6l6 6l-6 6zm-5.2 0L4.8 12l4.6-4.6L8 6l-6 6l6 6z" /></svg><span class="oc-sidebar-menu-label">Installation</span></a></li>
        </ul>
      </details>
      <details class="oc-block-sb-group" open>
        <summary>Building</summary>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:layers-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg><span class="oc-sidebar-menu-label">Components</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:file-document-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg><span class="oc-sidebar-menu-label">Blocks</span></a></li>
        </ul>
      </details>
      <details class="oc-block-sb-group">
        <summary>Reference</summary>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:cog-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z" /></svg><span class="oc-sidebar-menu-label">Configuration</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:chart-bar" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z" /></svg><span class="oc-sidebar-menu-label">Charts</span></a></li>
        </ul>
      </details>
    </div>
  </aside>
  <div class="oc-block-sb-main">
    <header class="oc-block-sb-bar">
      <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
      <span class="oc-block-sb-sep"></span>
      <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
    </header>
    <div class="oc-block-sb-body">
      <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
      <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockSidebar02, type SidebarBlockGroup } from "@birdycom/omniaui-react";

/** The groups of the sidebar; `current` follows the route of the page (/docs/introduction here). */
const groupsFor = (pathname: string): SidebarBlockGroup[] => [
  {
    label: "Getting started",
    items: [
      { label: "Introduction", icon: "mdi:book-open-variant-outline", href: "/docs/introduction", current: pathname === "/docs/introduction" },
      { label: "Installation", icon: "mdi:code-tags", href: "/docs/installation", current: pathname === "/docs/installation" },
    ],
  },
  {
    label: "Building",
    items: [
      { label: "Components", icon: "mdi:layers-outline", href: "/docs/components", current: pathname === "/docs/components" },
      { label: "Blocks", icon: "mdi:file-document-outline", href: "/docs/blocks", current: pathname === "/docs/blocks" },
    ],
  },
  {
    label: "Reference",
    open: false,
    items: [
      { label: "Configuration", icon: "mdi:cog-outline", href: "/docs/configuration", current: pathname === "/docs/configuration" },
      { label: "Charts", icon: "mdi:chart-bar", href: "/docs/charts", current: pathname === "/docs/charts" },
    ],
  },
];

export function Example({ pathname = "/docs/introduction" }: { pathname?: string }) {
  return (
    <BlockSidebar02
      brand={{ title: "Documentation", sub: "v1.0.0", icon: "mdi:layers-outline", href: "/docs" }}
      groups={groupsFor(pathname)}
      breadcrumbs={[{ label: "Building", href: "/docs", icon: "mdi:home-outline" }, { label: "Overview" }]}
    >
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph oc-block-sb-ph--wide" />
    </BlockSidebar02>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { OcBlockSidebar02 } from '@birdycom/omniaui-vue'

const props = withDefaults(defineProps<{ pathname?: string }>(), { pathname: '/docs/introduction' })

// current follows the route of the page
const groups = computed(() => [
  {
    label: 'Getting started',
    items: [
      { label: 'Introduction', icon: 'mdi:book-open-variant-outline', href: '/docs/introduction', current: props.pathname === '/docs/introduction' },
      { label: 'Installation', icon: 'mdi:code-tags', href: '/docs/installation', current: props.pathname === '/docs/installation' },
    ],
  },
  {
    label: 'Building',
    items: [
      { label: 'Components', icon: 'mdi:layers-outline', href: '/docs/components', current: props.pathname === '/docs/components' },
      { label: 'Blocks', icon: 'mdi:file-document-outline', href: '/docs/blocks', current: props.pathname === '/docs/blocks' },
    ],
  },
  {
    label: 'Reference',
    open: false,
    items: [
      { label: 'Configuration', icon: 'mdi:cog-outline', href: '/docs/configuration', current: props.pathname === '/docs/configuration' },
      { label: 'Charts', icon: 'mdi:chart-bar', href: '/docs/charts', current: props.pathname === '/docs/charts' },
    ],
  },
])
</script>

<template>
  <OcBlockSidebar02 :brand="{ title: 'Documentation', sub: 'v1.0.0', icon: 'mdi:layers-outline', href: '/docs' }" :groups="groups"
    :breadcrumbs="[{ label: 'Building', href: '/docs', icon: 'mdi:home-outline' }, { label: 'Overview' }]">
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
  </OcBlockSidebar02>
</template>
```

Blade:

```blade
{{-- x-oc::block.sidebar-02: the frame (.oc-block-sb); the sidebar, breadcrumbs and body slots fill its regions --}}
<x-oc::block.sidebar-02>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <details class="oc-block-sb-group" open>
                <summary>Getting started</summary>
                <ul class="oc-sidebar-menu">
                    <x-oc::sidebar.item href="#" current>
                        <x-slot:icon><x-oc::webicon name="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Introduction
                    </x-oc::sidebar.item>
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:code-tags" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Installation
                    </x-oc::sidebar.item>
                </ul>
            </details>
            <details class="oc-block-sb-group" open>
                <summary>Building</summary>
                <ul class="oc-sidebar-menu">
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:layers-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Components
                    </x-oc::sidebar.item>
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Blocks
                    </x-oc::sidebar.item>
                </ul>
            </details>
            <details class="oc-block-sb-group">
                <summary>Reference</summary>
                <ul class="oc-sidebar-menu">
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:cog-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Configuration
                    </x-oc::sidebar.item>
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:chart-bar" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Charts
                    </x-oc::sidebar.item>
                </ul>
            </details>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:breadcrumbs><x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" /></x-slot:breadcrumbs>
    <x-slot:body>
        @yield('content')
    </x-slot:body>
</x-oc::block.sidebar-02>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SidebarCollapsibleGroups extends Component
{
    public bool $collapsed = false;

    public function toggleSidebar(): void
    {
        $this->collapsed = ! $this->collapsed;
    }

    public function render()
    {
        return view('livewire.sidebar-collapsible-groups');
    }
}

{{-- resources/views/livewire/sidebar-collapsible-groups.blade.php --}}
{{-- x-oc::block.sidebar-02: the frame (.oc-block-sb); the sidebar, bar and body slots fill its regions --}}
<x-oc::block.sidebar-02>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation" :collapsed="$collapsed">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <details class="oc-block-sb-group" open>
                <summary>Getting started</summary>
                <ul class="oc-sidebar-menu">
                    <x-oc::sidebar.item href="#" current>
                        <x-slot:icon><x-oc::webicon name="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Introduction
                    </x-oc::sidebar.item>
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:code-tags" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Installation
                    </x-oc::sidebar.item>
                </ul>
            </details>
            <details class="oc-block-sb-group" open>
                <summary>Building</summary>
                <ul class="oc-sidebar-menu">
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:layers-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Components
                    </x-oc::sidebar.item>
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Blocks
                    </x-oc::sidebar.item>
                </ul>
            </details>
            <details class="oc-block-sb-group">
                <summary>Reference</summary>
                <ul class="oc-sidebar-menu">
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:cog-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Configuration
                    </x-oc::sidebar.item>
                    <x-oc::sidebar.item href="#">
                        <x-slot:icon><x-oc::webicon name="mdi:chart-bar" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        Charts
                    </x-oc::sidebar.item>
                </ul>
            </details>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:bar>
        <x-oc::button variant="ghost" size="sm" icon aria-label="Toggle sidebar" wire:click="toggleSidebar" aria-pressed="{{ $collapsed ? 'true' : 'false' }}">
            <x-oc::webicon name="mdi:dock-left" />
        </x-oc::button>
        <span class="oc-block-sb-sep"></span>
        <x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" />
    </x-slot:bar>
    {{-- the body slot takes the page content --}}
</x-oc::block.sidebar-02>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-sb">
      <aside class="oc-sidebar" aria-label="Main navigation">
        <div class="oc-sidebar-header">
          <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
            <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
            <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
          </a>
        </div>
        <div class="oc-sidebar-content">
          <details class="oc-block-sb-group" open>
            <summary>Getting started</summary>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.5c-1.35-.85-3.8-1.5-5.5-1.5c-1.65 0-3.35.3-4.75 1.05c-.1.05-.15.05-.25.05c-.25 0-.5-.25-.5-.5V6c.6-.45 1.25-.75 2-1c1.11-.35 2.33-.5 3.5-.5c1.95 0 4.05.4 5.5 1.5c1.45-1.1 3.55-1.5 5.5-1.5c1.17 0 2.39.15 3.5.5c.75.25 1.4.55 2 1v14.6c0 .25-.25.5-.5.5c-.1 0-.15 0-.25-.05c-1.4-.75-3.1-1.05-4.75-1.05c-1.7 0-4.15.65-5.5 1.5m-1-14c-1.36-.6-3.16-1-4.5-1c-1.2 0-2.4.15-3.5.5v11.5c1.1-.35 2.3-.5 3.5-.5c1.34 0 3.14.4 4.5 1zM13 19c1.36-.6 3.16-1 4.5-1c1.2 0 2.4.15 3.5.5V7c-1.1-.35-2.3-.5-3.5-.5c-1.34 0-3.14.4-4.5 1zm1-2.65c.96-.35 2.12-.52 3.5-.52c1.04 0 1.88.08 2.5.24v-1.5a13.9 13.9 0 0 0-6 .19zm0-2.66c.96-.35 2.12-.53 3.5-.53c1.04 0 1.88.08 2.5.24v-1.5c-.87-.16-1.71-.23-2.5-.23c-1.28 0-2.45.15-3.5.45zM14 11c.96-.33 2.12-.5 3.5-.5c.91 0 1.76.09 2.5.28V9.23c-.87-.15-1.71-.23-2.5-.23c-1.32 0-2.5.15-3.5.46z" /></svg><span class="oc-sidebar-menu-label">Introduction</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:code-tags" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.6 16.6l4.6-4.6l-4.6-4.6L16 6l6 6l-6 6zm-5.2 0L4.8 12l4.6-4.6L8 6l-6 6l6 6z" /></svg><span class="oc-sidebar-menu-label">Installation</span></a></li>
            </ul>
          </details>
          <details class="oc-block-sb-group" open>
            <summary>Building</summary>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:layers-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg><span class="oc-sidebar-menu-label">Components</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:file-document-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg><span class="oc-sidebar-menu-label">Blocks</span></a></li>
            </ul>
          </details>
          <details class="oc-block-sb-group">
            <summary>Reference</summary>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:cog-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z" /></svg><span class="oc-sidebar-menu-label">Configuration</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:chart-bar" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z" /></svg><span class="oc-sidebar-menu-label">Charts</span></a></li>
            </ul>
          </details>
        </div>
      </aside>
      <div class="oc-block-sb-main">
        <header class="oc-block-sb-bar">
          <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
          <span class="oc-block-sb-sep"></span>
          <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
        </header>
        <div class="oc-block-sb-body">
          <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
          <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
        </div>
      </div>
    </div>
    """
}
```

### Sidebar 03 - With submenus

Menu items with nested lists that stay visible, guided by a vertical line. Snippet: `sidebar-03` (`npx omniaui add sidebar-03`).

#### Sidebar 03 - With submenus

HTML:

```html
<div class="oc-block-sb">
  <aside class="oc-sidebar" aria-label="Main navigation">
    <div class="oc-sidebar-header">
      <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
        <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
        <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
      </a>
    </div>
    <div class="oc-sidebar-content">
      <div class="oc-sidebar-group">
        <div class="oc-sidebar-group-label">Getting started</div>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.5c-1.35-.85-3.8-1.5-5.5-1.5c-1.65 0-3.35.3-4.75 1.05c-.1.05-.15.05-.25.05c-.25 0-.5-.25-.5-.5V6c.6-.45 1.25-.75 2-1c1.11-.35 2.33-.5 3.5-.5c1.95 0 4.05.4 5.5 1.5c1.45-1.1 3.55-1.5 5.5-1.5c1.17 0 2.39.15 3.5.5c.75.25 1.4.55 2 1v14.6c0 .25-.25.5-.5.5c-.1 0-.15 0-.25-.05c-1.4-.75-3.1-1.05-4.75-1.05c-1.7 0-4.15.65-5.5 1.5m-1-14c-1.36-.6-3.16-1-4.5-1c-1.2 0-2.4.15-3.5.5v11.5c1.1-.35 2.3-.5 3.5-.5c1.34 0 3.14.4 4.5 1zM13 19c1.36-.6 3.16-1 4.5-1c1.2 0 2.4.15 3.5.5V7c-1.1-.35-2.3-.5-3.5-.5c-1.34 0-3.14.4-4.5 1zm1-2.65c.96-.35 2.12-.52 3.5-.52c1.04 0 1.88.08 2.5.24v-1.5a13.9 13.9 0 0 0-6 .19zm0-2.66c.96-.35 2.12-.53 3.5-.53c1.04 0 1.88.08 2.5.24v-1.5c-.87-.16-1.71-.23-2.5-.23c-1.28 0-2.45.15-3.5.45zM14 11c.96-.33 2.12-.5 3.5-.5c.91 0 1.76.09 2.5.28V9.23c-.87-.15-1.71-.23-2.5-.23c-1.32 0-2.5.15-3.5.46z" /></svg><span class="oc-sidebar-menu-label">Introduction</span></a>
            <ul class="oc-sidebar-menu-sub">
              <li><a class="oc-sidebar-menu-button" href="#">Overview</a></li>
              <li><a class="oc-sidebar-menu-button" href="#">Quick start</a></li>
              <li><a class="oc-sidebar-menu-button" href="#">Tokens</a></li>
            </ul>
          </li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:layers-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg><span class="oc-sidebar-menu-label">Components</span></a>
            <ul class="oc-sidebar-menu-sub">
              <li><a class="oc-sidebar-menu-button" href="#">Buttons</a></li>
              <li><a class="oc-sidebar-menu-button" href="#">Forms</a></li>
              <li><a class="oc-sidebar-menu-button" href="#">Navigation</a></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </aside>
  <div class="oc-block-sb-main">
    <header class="oc-block-sb-bar">
      <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
      <span class="oc-block-sb-sep"></span>
      <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
    </header>
    <div class="oc-block-sb-body">
      <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
      <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockSidebar03, type SidebarBlockGroup } from "@birdycom/omniaui-react";

/** The groups of the sidebar; `current` follows the route of the page (/docs/introduction here). */
const groupsFor = (pathname: string): SidebarBlockGroup[] => [
  {
    label: "Getting started",
    items: [
      { label: "Introduction", icon: "mdi:book-open-variant-outline", href: "/docs/introduction", current: pathname === "/docs/introduction", items: [{ label: "Overview", href: "/docs/introduction/overview", current: pathname === "/docs/introduction/overview" }, { label: "Quick start", href: "/docs/introduction/quick-start", current: pathname === "/docs/introduction/quick-start" }, { label: "Tokens", href: "/docs/introduction/tokens", current: pathname === "/docs/introduction/tokens" }] },
      { label: "Components", icon: "mdi:layers-outline", href: "/docs/components", current: pathname === "/docs/components", items: [{ label: "Buttons", href: "/docs/components/buttons", current: pathname === "/docs/components/buttons" }, { label: "Forms", href: "/docs/components/forms", current: pathname === "/docs/components/forms" }, { label: "Navigation", href: "/docs/components/navigation", current: pathname === "/docs/components/navigation" }] },
    ],
  },
];

export function Example({ pathname = "/docs/introduction" }: { pathname?: string }) {
  return (
    <BlockSidebar03
      brand={{ title: "Documentation", sub: "v1.0.0", icon: "mdi:layers-outline", href: "/docs" }}
      groups={groupsFor(pathname)}
      breadcrumbs={[{ label: "Building", href: "/docs", icon: "mdi:home-outline" }, { label: "Overview" }]}
    >
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph oc-block-sb-ph--wide" />
    </BlockSidebar03>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { OcBlockSidebar03 } from '@birdycom/omniaui-vue'

const props = withDefaults(defineProps<{ pathname?: string }>(), { pathname: '/docs/introduction' })

// current follows the route of the page
const groups = computed(() => [
  {
    label: 'Getting started',
    items: [
      { label: 'Introduction', icon: 'mdi:book-open-variant-outline', href: '/docs/introduction', current: props.pathname === '/docs/introduction', items: [{ label: 'Overview', href: '/docs/introduction/overview', current: props.pathname === '/docs/introduction/overview' }, { label: 'Quick start', href: '/docs/introduction/quick-start', current: props.pathname === '/docs/introduction/quick-start' }, { label: 'Tokens', href: '/docs/introduction/tokens', current: props.pathname === '/docs/introduction/tokens' }] },
      { label: 'Components', icon: 'mdi:layers-outline', href: '/docs/components', current: props.pathname === '/docs/components', items: [{ label: 'Buttons', href: '/docs/components/buttons', current: props.pathname === '/docs/components/buttons' }, { label: 'Forms', href: '/docs/components/forms', current: props.pathname === '/docs/components/forms' }, { label: 'Navigation', href: '/docs/components/navigation', current: props.pathname === '/docs/components/navigation' }] },
    ],
  },
])
</script>

<template>
  <OcBlockSidebar03 :brand="{ title: 'Documentation', sub: 'v1.0.0', icon: 'mdi:layers-outline', href: '/docs' }" :groups="groups"
    :breadcrumbs="[{ label: 'Building', href: '/docs', icon: 'mdi:home-outline' }, { label: 'Overview' }]">
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
  </OcBlockSidebar03>
</template>
```

Blade:

```blade
{{-- x-oc::block.sidebar-03: the frame (.oc-block-sb); the sidebar, breadcrumbs and body slots fill its regions --}}
<x-oc::block.sidebar-03>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Getting started">
                <li>
                    <a class="oc-sidebar-menu-button" href="#" aria-current="page"><x-oc::webicon name="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" /><span class="oc-sidebar-menu-label">Introduction</span></a>
                    <ul class="oc-sidebar-menu-sub">
                        <x-oc::sidebar.item href="#">Overview</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Quick start</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Tokens</x-oc::sidebar.item>
                    </ul>
                </li>
                <li>
                    <a class="oc-sidebar-menu-button" href="#"><x-oc::webicon name="mdi:layers-outline" class="oc-sidebar-menu-icon" /><span class="oc-sidebar-menu-label">Components</span></a>
                    <ul class="oc-sidebar-menu-sub">
                        <x-oc::sidebar.item href="#">Buttons</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Forms</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Navigation</x-oc::sidebar.item>
                    </ul>
                </li>
            </x-oc::sidebar.group>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:breadcrumbs><x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" /></x-slot:breadcrumbs>
    <x-slot:body>
        @yield('content')
    </x-slot:body>
</x-oc::block.sidebar-03>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SidebarSubmenus extends Component
{
    public bool $collapsed = false;

    public function toggleSidebar(): void
    {
        $this->collapsed = ! $this->collapsed;
    }

    public function render()
    {
        return view('livewire.sidebar-submenus');
    }
}

{{-- resources/views/livewire/sidebar-submenus.blade.php --}}
{{-- x-oc::block.sidebar-03: the frame (.oc-block-sb); the sidebar, bar and body slots fill its regions --}}
<x-oc::block.sidebar-03>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation" :collapsed="$collapsed">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Getting started">
                <li>
                    <a class="oc-sidebar-menu-button" href="#" aria-current="page"><x-oc::webicon name="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" /><span class="oc-sidebar-menu-label">Introduction</span></a>
                    <ul class="oc-sidebar-menu-sub">
                        <x-oc::sidebar.item href="#">Overview</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Quick start</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Tokens</x-oc::sidebar.item>
                    </ul>
                </li>
                <li>
                    <a class="oc-sidebar-menu-button" href="#"><x-oc::webicon name="mdi:layers-outline" class="oc-sidebar-menu-icon" /><span class="oc-sidebar-menu-label">Components</span></a>
                    <ul class="oc-sidebar-menu-sub">
                        <x-oc::sidebar.item href="#">Buttons</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Forms</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Navigation</x-oc::sidebar.item>
                    </ul>
                </li>
            </x-oc::sidebar.group>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:bar>
        <x-oc::button variant="ghost" size="sm" icon aria-label="Toggle sidebar" wire:click="toggleSidebar" aria-pressed="{{ $collapsed ? 'true' : 'false' }}">
            <x-oc::webicon name="mdi:dock-left" />
        </x-oc::button>
        <span class="oc-block-sb-sep"></span>
        <x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" />
    </x-slot:bar>
    {{-- the body slot takes the page content --}}
</x-oc::block.sidebar-03>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-sb">
      <aside class="oc-sidebar" aria-label="Main navigation">
        <div class="oc-sidebar-header">
          <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
            <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
            <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
          </a>
        </div>
        <div class="oc-sidebar-content">
          <div class="oc-sidebar-group">
            <div class="oc-sidebar-group-label">Getting started</div>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.5c-1.35-.85-3.8-1.5-5.5-1.5c-1.65 0-3.35.3-4.75 1.05c-.1.05-.15.05-.25.05c-.25 0-.5-.25-.5-.5V6c.6-.45 1.25-.75 2-1c1.11-.35 2.33-.5 3.5-.5c1.95 0 4.05.4 5.5 1.5c1.45-1.1 3.55-1.5 5.5-1.5c1.17 0 2.39.15 3.5.5c.75.25 1.4.55 2 1v14.6c0 .25-.25.5-.5.5c-.1 0-.15 0-.25-.05c-1.4-.75-3.1-1.05-4.75-1.05c-1.7 0-4.15.65-5.5 1.5m-1-14c-1.36-.6-3.16-1-4.5-1c-1.2 0-2.4.15-3.5.5v11.5c1.1-.35 2.3-.5 3.5-.5c1.34 0 3.14.4 4.5 1zM13 19c1.36-.6 3.16-1 4.5-1c1.2 0 2.4.15 3.5.5V7c-1.1-.35-2.3-.5-3.5-.5c-1.34 0-3.14.4-4.5 1zm1-2.65c.96-.35 2.12-.52 3.5-.52c1.04 0 1.88.08 2.5.24v-1.5a13.9 13.9 0 0 0-6 .19zm0-2.66c.96-.35 2.12-.53 3.5-.53c1.04 0 1.88.08 2.5.24v-1.5c-.87-.16-1.71-.23-2.5-.23c-1.28 0-2.45.15-3.5.45zM14 11c.96-.33 2.12-.5 3.5-.5c.91 0 1.76.09 2.5.28V9.23c-.87-.15-1.71-.23-2.5-.23c-1.32 0-2.5.15-3.5.46z" /></svg><span class="oc-sidebar-menu-label">Introduction</span></a>
                <ul class="oc-sidebar-menu-sub">
                  <li><a class="oc-sidebar-menu-button" href="#">Overview</a></li>
                  <li><a class="oc-sidebar-menu-button" href="#">Quick start</a></li>
                  <li><a class="oc-sidebar-menu-button" href="#">Tokens</a></li>
                </ul>
              </li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:layers-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg><span class="oc-sidebar-menu-label">Components</span></a>
                <ul class="oc-sidebar-menu-sub">
                  <li><a class="oc-sidebar-menu-button" href="#">Buttons</a></li>
                  <li><a class="oc-sidebar-menu-button" href="#">Forms</a></li>
                  <li><a class="oc-sidebar-menu-button" href="#">Navigation</a></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </aside>
      <div class="oc-block-sb-main">
        <header class="oc-block-sb-bar">
          <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
          <span class="oc-block-sb-sep"></span>
          <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
        </header>
        <div class="oc-block-sb-body">
          <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
          <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
        </div>
      </div>
    </div>
    """
}
```

### Sidebar 04 - Floating

The sidebar floats as a rounded, shadowed panel over a muted page. Snippet: `sidebar-04` (`npx omniaui add sidebar-04`).

#### Sidebar 04 - Floating

HTML:

```html
<div class="oc-block-sb oc-block-sb--floating">
  <aside class="oc-sidebar oc-sidebar--floating" aria-label="Main navigation">
    <div class="oc-sidebar-header">
      <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
        <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
        <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
      </a>
    </div>
    <div class="oc-sidebar-content">
      <div class="oc-sidebar-group">
        <div class="oc-sidebar-group-label">Getting started</div>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.5c-1.35-.85-3.8-1.5-5.5-1.5c-1.65 0-3.35.3-4.75 1.05c-.1.05-.15.05-.25.05c-.25 0-.5-.25-.5-.5V6c.6-.45 1.25-.75 2-1c1.11-.35 2.33-.5 3.5-.5c1.95 0 4.05.4 5.5 1.5c1.45-1.1 3.55-1.5 5.5-1.5c1.17 0 2.39.15 3.5.5c.75.25 1.4.55 2 1v14.6c0 .25-.25.5-.5.5c-.1 0-.15 0-.25-.05c-1.4-.75-3.1-1.05-4.75-1.05c-1.7 0-4.15.65-5.5 1.5m-1-14c-1.36-.6-3.16-1-4.5-1c-1.2 0-2.4.15-3.5.5v11.5c1.1-.35 2.3-.5 3.5-.5c1.34 0 3.14.4 4.5 1zM13 19c1.36-.6 3.16-1 4.5-1c1.2 0 2.4.15 3.5.5V7c-1.1-.35-2.3-.5-3.5-.5c-1.34 0-3.14.4-4.5 1zm1-2.65c.96-.35 2.12-.52 3.5-.52c1.04 0 1.88.08 2.5.24v-1.5a13.9 13.9 0 0 0-6 .19zm0-2.66c.96-.35 2.12-.53 3.5-.53c1.04 0 1.88.08 2.5.24v-1.5c-.87-.16-1.71-.23-2.5-.23c-1.28 0-2.45.15-3.5.45zM14 11c.96-.33 2.12-.5 3.5-.5c.91 0 1.76.09 2.5.28V9.23c-.87-.15-1.71-.23-2.5-.23c-1.32 0-2.5.15-3.5.46z" /></svg><span class="oc-sidebar-menu-label">Introduction</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:code-tags" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.6 16.6l4.6-4.6l-4.6-4.6L16 6l6 6l-6 6zm-5.2 0L4.8 12l4.6-4.6L8 6l-6 6l6 6z" /></svg><span class="oc-sidebar-menu-label">Installation</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:cog-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z" /></svg><span class="oc-sidebar-menu-label">Configuration</span></a></li>
        </ul>
      </div>
      <div class="oc-sidebar-group">
        <div class="oc-sidebar-group-label">Building</div>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:layers-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg><span class="oc-sidebar-menu-label">Components</span><span class="oc-sidebar-menu-badge">24</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:file-document-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg><span class="oc-sidebar-menu-label">Blocks</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:chart-bar" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z" /></svg><span class="oc-sidebar-menu-label">Charts</span></a></li>
        </ul>
      </div>
    </div>
    <div class="oc-sidebar-footer">
      <div class="oc-user">
        <span class="oc-avatar oc-avatar--sm">U1</span>
        <span class="oc-user-text"><span class="oc-user-name">User 1</span><span class="oc-user-email">user1@company1.example</span></span>
      </div>
    </div>
  </aside>
  <div class="oc-block-sb-main">
    <header class="oc-block-sb-bar">
      <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
      <span class="oc-block-sb-sep"></span>
      <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
    </header>
    <div class="oc-block-sb-body">
      <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
      <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockSidebar04, type SidebarBlockGroup } from "@birdycom/omniaui-react";

/** The groups of the sidebar; `current` follows the route of the page (/docs/introduction here). */
const groupsFor = (pathname: string): SidebarBlockGroup[] => [
  {
    label: "Getting started",
    items: [
      { label: "Introduction", icon: "mdi:book-open-variant-outline", href: "/docs/introduction", current: pathname === "/docs/introduction" },
      { label: "Installation", icon: "mdi:code-tags", href: "/docs/installation", current: pathname === "/docs/installation" },
      { label: "Configuration", icon: "mdi:cog-outline", href: "/docs/configuration", current: pathname === "/docs/configuration" },
    ],
  },
  {
    label: "Building",
    items: [
      { label: "Components", icon: "mdi:layers-outline", href: "/docs/components", badge: "24", current: pathname === "/docs/components" },
      { label: "Blocks", icon: "mdi:file-document-outline", href: "/docs/blocks", current: pathname === "/docs/blocks" },
      { label: "Charts", icon: "mdi:chart-bar", href: "/docs/charts", current: pathname === "/docs/charts" },
    ],
  },
];

export function Example({ pathname = "/docs/introduction" }: { pathname?: string }) {
  return (
    <BlockSidebar04
      brand={{ title: "Documentation", sub: "v1.0.0", icon: "mdi:layers-outline", href: "/docs" }}
      groups={groupsFor(pathname)}
      user={{ name: "User 1", email: "user1@company1.example", initials: "U1" }}
      breadcrumbs={[{ label: "Building", href: "/docs", icon: "mdi:home-outline" }, { label: "Overview" }]}
    >
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph oc-block-sb-ph--wide" />
    </BlockSidebar04>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { OcBlockSidebar04 } from '@birdycom/omniaui-vue'

const props = withDefaults(defineProps<{ pathname?: string }>(), { pathname: '/docs/introduction' })

// current follows the route of the page
const groups = computed(() => [
  {
    label: 'Getting started',
    items: [
      { label: 'Introduction', icon: 'mdi:book-open-variant-outline', href: '/docs/introduction', current: props.pathname === '/docs/introduction' },
      { label: 'Installation', icon: 'mdi:code-tags', href: '/docs/installation', current: props.pathname === '/docs/installation' },
      { label: 'Configuration', icon: 'mdi:cog-outline', href: '/docs/configuration', current: props.pathname === '/docs/configuration' },
    ],
  },
  {
    label: 'Building',
    items: [
      { label: 'Components', icon: 'mdi:layers-outline', href: '/docs/components', badge: '24', current: props.pathname === '/docs/components' },
      { label: 'Blocks', icon: 'mdi:file-document-outline', href: '/docs/blocks', current: props.pathname === '/docs/blocks' },
      { label: 'Charts', icon: 'mdi:chart-bar', href: '/docs/charts', current: props.pathname === '/docs/charts' },
    ],
  },
])
</script>

<template>
  <OcBlockSidebar04 :brand="{ title: 'Documentation', sub: 'v1.0.0', icon: 'mdi:layers-outline', href: '/docs' }" :groups="groups" :user="{ name: 'User 1', email: 'user1@company1.example', initials: 'U1' }"
    :breadcrumbs="[{ label: 'Building', href: '/docs', icon: 'mdi:home-outline' }, { label: 'Overview' }]">
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
  </OcBlockSidebar04>
</template>
```

Blade:

```blade
{{-- x-oc::block.sidebar-04: the frame (.oc-block-sb oc-block-sb--floating); its default slot takes the sidebar and the main column --}}
<x-oc::block.sidebar-04>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation" floating>
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Getting started">
                <x-oc::sidebar.item href="#" current>
                    <x-slot:icon><x-oc::webicon name="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Introduction
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:code-tags" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Installation
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:cog-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Configuration
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-oc::sidebar.group label="Building">
                <x-oc::sidebar.item href="#" badge="24">
                    <x-slot:icon><x-oc::webicon name="mdi:layers-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Components
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Blocks
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:chart-bar" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Charts
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-slot:footer>
                <x-oc::user name="User 1" email="user1@company1.example" initials="U1" size="sm" />
            </x-slot:footer>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:breadcrumbs><x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" /></x-slot:breadcrumbs>
    <x-slot:body>
        @yield('content')
    </x-slot:body>
</x-oc::block.sidebar-04>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SidebarFloating extends Component
{
    public bool $collapsed = false;

    public function toggleSidebar(): void
    {
        $this->collapsed = ! $this->collapsed;
    }

    public function render()
    {
        return view('livewire.sidebar-floating');
    }
}

{{-- resources/views/livewire/sidebar-floating.blade.php --}}
{{-- x-oc::block.sidebar-04: the frame (.oc-block-sb oc-block-sb--floating); its default slot takes the sidebar and the main column --}}
<x-oc::block.sidebar-04>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation" floating :collapsed="$collapsed">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Getting started">
                <x-oc::sidebar.item href="#" current>
                    <x-slot:icon><x-oc::webicon name="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Introduction
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:code-tags" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Installation
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:cog-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Configuration
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-oc::sidebar.group label="Building">
                <x-oc::sidebar.item href="#" badge="24">
                    <x-slot:icon><x-oc::webicon name="mdi:layers-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Components
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Blocks
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="#">
                    <x-slot:icon><x-oc::webicon name="mdi:chart-bar" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Charts
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-slot:footer>
                <x-oc::user name="User 1" email="user1@company1.example" initials="U1" size="sm" />
            </x-slot:footer>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:bar>
        <x-oc::button variant="ghost" size="sm" icon aria-label="Toggle sidebar" wire:click="toggleSidebar" aria-pressed="{{ $collapsed ? 'true' : 'false' }}">
            <x-oc::webicon name="mdi:dock-left" />
        </x-oc::button>
        <span class="oc-block-sb-sep"></span>
        <x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" />
    </x-slot:bar>
    {{-- the body slot takes the page content --}}
</x-oc::block.sidebar-04>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-sb oc-block-sb--floating">
      <aside class="oc-sidebar oc-sidebar--floating" aria-label="Main navigation">
        <div class="oc-sidebar-header">
          <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
            <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
            <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
          </a>
        </div>
        <div class="oc-sidebar-content">
          <div class="oc-sidebar-group">
            <div class="oc-sidebar-group-label">Getting started</div>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:book-open-variant-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.5c-1.35-.85-3.8-1.5-5.5-1.5c-1.65 0-3.35.3-4.75 1.05c-.1.05-.15.05-.25.05c-.25 0-.5-.25-.5-.5V6c.6-.45 1.25-.75 2-1c1.11-.35 2.33-.5 3.5-.5c1.95 0 4.05.4 5.5 1.5c1.45-1.1 3.55-1.5 5.5-1.5c1.17 0 2.39.15 3.5.5c.75.25 1.4.55 2 1v14.6c0 .25-.25.5-.5.5c-.1 0-.15 0-.25-.05c-1.4-.75-3.1-1.05-4.75-1.05c-1.7 0-4.15.65-5.5 1.5m-1-14c-1.36-.6-3.16-1-4.5-1c-1.2 0-2.4.15-3.5.5v11.5c1.1-.35 2.3-.5 3.5-.5c1.34 0 3.14.4 4.5 1zM13 19c1.36-.6 3.16-1 4.5-1c1.2 0 2.4.15 3.5.5V7c-1.1-.35-2.3-.5-3.5-.5c-1.34 0-3.14.4-4.5 1zm1-2.65c.96-.35 2.12-.52 3.5-.52c1.04 0 1.88.08 2.5.24v-1.5a13.9 13.9 0 0 0-6 .19zm0-2.66c.96-.35 2.12-.53 3.5-.53c1.04 0 1.88.08 2.5.24v-1.5c-.87-.16-1.71-.23-2.5-.23c-1.28 0-2.45.15-3.5.45zM14 11c.96-.33 2.12-.5 3.5-.5c.91 0 1.76.09 2.5.28V9.23c-.87-.15-1.71-.23-2.5-.23c-1.32 0-2.5.15-3.5.46z" /></svg><span class="oc-sidebar-menu-label">Introduction</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:code-tags" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.6 16.6l4.6-4.6l-4.6-4.6L16 6l6 6l-6 6zm-5.2 0L4.8 12l4.6-4.6L8 6l-6 6l6 6z" /></svg><span class="oc-sidebar-menu-label">Installation</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:cog-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z" /></svg><span class="oc-sidebar-menu-label">Configuration</span></a></li>
            </ul>
          </div>
          <div class="oc-sidebar-group">
            <div class="oc-sidebar-group-label">Building</div>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:layers-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg><span class="oc-sidebar-menu-label">Components</span><span class="oc-sidebar-menu-badge">24</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:file-document-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg><span class="oc-sidebar-menu-label">Blocks</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:chart-bar" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z" /></svg><span class="oc-sidebar-menu-label">Charts</span></a></li>
            </ul>
          </div>
        </div>
        <div class="oc-sidebar-footer">
          <div class="oc-user">
            <span class="oc-avatar oc-avatar--sm">U1</span>
            <span class="oc-user-text"><span class="oc-user-name">User 1</span><span class="oc-user-email">user1@company1.example</span></span>
          </div>
        </div>
      </aside>
      <div class="oc-block-sb-main">
        <header class="oc-block-sb-bar">
          <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
          <span class="oc-block-sb-sep"></span>
          <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
        </header>
        <div class="oc-block-sb-body">
          <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
          <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
        </div>
      </div>
    </div>
    """
}
```

### Sidebar 05 - Collapsible submenus

Menu items that expand a submenu with details and summary. Snippet: `sidebar-05` (`npx omniaui add sidebar-05`).

#### Sidebar 05 - Collapsible submenus

HTML:

```html
<div class="oc-block-sb">
  <aside class="oc-sidebar" aria-label="Main navigation">
    <div class="oc-sidebar-header">
      <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
        <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
        <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
      </a>
    </div>
    <div class="oc-sidebar-content">
      <div class="oc-sidebar-group">
        <div class="oc-sidebar-group-label">Platform</div>
        <ul class="oc-sidebar-menu">
          <li>
            <details class="oc-sidebar-collapsible" open>
              <summary class="oc-sidebar-menu-button"><svg data-icon="mdi:home-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg><span class="oc-sidebar-menu-label">Dashboard</span></summary>
              <ul class="oc-sidebar-menu-sub">
                <li><a class="oc-sidebar-menu-button" href="#">Overview</a></li>
                <li><a class="oc-sidebar-menu-button" href="#">Analytics</a></li>
                <li><a class="oc-sidebar-menu-button" href="#">Reports</a></li>
              </ul>
            </details>
          </li>
          <li>
            <details class="oc-sidebar-collapsible">
              <summary class="oc-sidebar-menu-button"><svg data-icon="mdi:folder-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2" /></svg><span class="oc-sidebar-menu-label">Projects</span></summary>
              <ul class="oc-sidebar-menu-sub">
                <li><a class="oc-sidebar-menu-button" href="#">Active</a></li>
                <li><a class="oc-sidebar-menu-button" href="#">Archived</a></li>
              </ul>
            </details>
          </li>
          <li>
            <details class="oc-sidebar-collapsible">
              <summary class="oc-sidebar-menu-button"><svg data-icon="mdi:account-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg><span class="oc-sidebar-menu-label">Team</span></summary>
              <ul class="oc-sidebar-menu-sub">
                <li><a class="oc-sidebar-menu-button" href="#">Members</a></li>
                <li><a class="oc-sidebar-menu-button" href="#">Roles</a></li>
                <li><a class="oc-sidebar-menu-button" href="#">Invitations</a></li>
              </ul>
            </details>
          </li>
        </ul>
      </div>
    </div>
  </aside>
  <div class="oc-block-sb-main">
    <header class="oc-block-sb-bar">
      <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
      <span class="oc-block-sb-sep"></span>
      <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
    </header>
    <div class="oc-block-sb-body">
      <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
      <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockSidebar05, type SidebarBlockGroup } from "@birdycom/omniaui-react";

/** The groups of the sidebar; `current` follows the route of the page (/dashboard/overview here). */
const groupsFor = (pathname: string): SidebarBlockGroup[] => [
  {
    label: "Platform",
    items: [
      { label: "Dashboard", icon: "mdi:home-outline", open: pathname.startsWith("/dashboard"), items: [{ label: "Overview", href: "/dashboard/overview", current: pathname === "/dashboard/overview" }, { label: "Analytics", href: "/dashboard/analytics", current: pathname === "/dashboard/analytics" }, { label: "Reports", href: "/dashboard/reports", current: pathname === "/dashboard/reports" }] },
      { label: "Projects", icon: "mdi:folder-outline", open: pathname.startsWith("/projects"), items: [{ label: "Active", href: "/projects/active", current: pathname === "/projects/active" }, { label: "Archived", href: "/projects/archived", current: pathname === "/projects/archived" }] },
      { label: "Team", icon: "mdi:account-outline", open: pathname.startsWith("/team"), items: [{ label: "Members", href: "/team/members", current: pathname === "/team/members" }, { label: "Roles", href: "/team/roles", current: pathname === "/team/roles" }, { label: "Invitations", href: "/team/invitations", current: pathname === "/team/invitations" }] },
    ],
  },
];

export function Example({ pathname = "/dashboard/overview" }: { pathname?: string }) {
  return (
    <BlockSidebar05
      brand={{ title: "Documentation", sub: "v1.0.0", icon: "mdi:layers-outline", href: "/docs" }}
      groups={groupsFor(pathname)}
      breadcrumbs={[{ label: "Building", href: "/docs", icon: "mdi:home-outline" }, { label: "Overview" }]}
    >
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph" />
      <div className="oc-block-sb-ph oc-block-sb-ph--wide" />
    </BlockSidebar05>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { OcBlockSidebar05 } from '@birdycom/omniaui-vue'

const props = withDefaults(defineProps<{ pathname?: string }>(), { pathname: '/dashboard/overview' })

// current follows the route of the page
const groups = computed(() => [
  {
    label: 'Platform',
    items: [
      { label: 'Dashboard', icon: 'mdi:home-outline', open: props.pathname.startsWith('/dashboard'), items: [{ label: 'Overview', href: '/dashboard/overview', current: props.pathname === '/dashboard/overview' }, { label: 'Analytics', href: '/dashboard/analytics', current: props.pathname === '/dashboard/analytics' }, { label: 'Reports', href: '/dashboard/reports', current: props.pathname === '/dashboard/reports' }] },
      { label: 'Projects', icon: 'mdi:folder-outline', open: props.pathname.startsWith('/projects'), items: [{ label: 'Active', href: '/projects/active', current: props.pathname === '/projects/active' }, { label: 'Archived', href: '/projects/archived', current: props.pathname === '/projects/archived' }] },
      { label: 'Team', icon: 'mdi:account-outline', open: props.pathname.startsWith('/team'), items: [{ label: 'Members', href: '/team/members', current: props.pathname === '/team/members' }, { label: 'Roles', href: '/team/roles', current: props.pathname === '/team/roles' }, { label: 'Invitations', href: '/team/invitations', current: props.pathname === '/team/invitations' }] },
    ],
  },
])
</script>

<template>
  <OcBlockSidebar05 :brand="{ title: 'Documentation', sub: 'v1.0.0', icon: 'mdi:layers-outline', href: '/docs' }" :groups="groups"
    :breadcrumbs="[{ label: 'Building', href: '/docs', icon: 'mdi:home-outline' }, { label: 'Overview' }]">
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph"></div>
    <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
  </OcBlockSidebar05>
</template>
```

Blade:

```blade
{{-- x-oc::block.sidebar-05: the frame (.oc-block-sb); the sidebar, breadcrumbs and body slots fill its regions --}}
<x-oc::block.sidebar-05>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Platform">
                <x-oc::sidebar.item current>
                    <x-slot:icon><x-oc::webicon name="mdi:home-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Dashboard
                    <x-slot:sub>
                        <x-oc::sidebar.item href="#">Overview</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Analytics</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Reports</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
                <x-oc::sidebar.item>
                    <x-slot:icon><x-oc::webicon name="mdi:folder-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Projects
                    <x-slot:sub>
                        <x-oc::sidebar.item href="#">Active</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Archived</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
                <x-oc::sidebar.item>
                    <x-slot:icon><x-oc::webicon name="mdi:account-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Team
                    <x-slot:sub>
                        <x-oc::sidebar.item href="#">Members</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Roles</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Invitations</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:breadcrumbs><x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" /></x-slot:breadcrumbs>
    <x-slot:body>
        @yield('content')
    </x-slot:body>
</x-oc::block.sidebar-05>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SidebarCollapsibleSubmenus extends Component
{
    public bool $collapsed = false;

    public function toggleSidebar(): void
    {
        $this->collapsed = ! $this->collapsed;
    }

    public function render()
    {
        return view('livewire.sidebar-collapsible-submenus');
    }
}

{{-- resources/views/livewire/sidebar-collapsible-submenus.blade.php --}}
{{-- x-oc::block.sidebar-05: the frame (.oc-block-sb); the sidebar, bar and body slots fill its regions --}}
<x-oc::block.sidebar-05>
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation" :collapsed="$collapsed">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <span class="oc-block-sb-tile"><x-oc::webicon name="mdi:layers-outline" /></span>
                    <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Platform">
                <x-oc::sidebar.item current>
                    <x-slot:icon><x-oc::webicon name="mdi:home-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Dashboard
                    <x-slot:sub>
                        <x-oc::sidebar.item href="#">Overview</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Analytics</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Reports</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
                <x-oc::sidebar.item>
                    <x-slot:icon><x-oc::webicon name="mdi:folder-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Projects
                    <x-slot:sub>
                        <x-oc::sidebar.item href="#">Active</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Archived</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
                <x-oc::sidebar.item>
                    <x-slot:icon><x-oc::webicon name="mdi:account-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Team
                    <x-slot:sub>
                        <x-oc::sidebar.item href="#">Members</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Roles</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#">Invitations</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:bar>
        <x-oc::button variant="ghost" size="sm" icon aria-label="Toggle sidebar" wire:click="toggleSidebar" aria-pressed="{{ $collapsed ? 'true' : 'false' }}">
            <x-oc::webicon name="mdi:dock-left" />
        </x-oc::button>
        <span class="oc-block-sb-sep"></span>
        <x-oc::breadcrumb separator="chevron" :items="[['label' => 'Building', 'href' => '#', 'icon' => 'mdi:home-outline'], ['label' => 'Overview']]" />
    </x-slot:bar>
    {{-- the body slot takes the page content --}}
</x-oc::block.sidebar-05>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-sb">
      <aside class="oc-sidebar" aria-label="Main navigation">
        <div class="oc-sidebar-header">
          <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
            <span class="oc-block-sb-tile"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
            <span class="oc-sidebar-menu-label"><strong>Documentation</strong><span class="oc-block-sb-sub">v1.0.0</span></span>
          </a>
        </div>
        <div class="oc-sidebar-content">
          <div class="oc-sidebar-group">
            <div class="oc-sidebar-group-label">Platform</div>
            <ul class="oc-sidebar-menu">
              <li>
                <details class="oc-sidebar-collapsible" open>
                  <summary class="oc-sidebar-menu-button"><svg data-icon="mdi:home-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg><span class="oc-sidebar-menu-label">Dashboard</span></summary>
                  <ul class="oc-sidebar-menu-sub">
                    <li><a class="oc-sidebar-menu-button" href="#">Overview</a></li>
                    <li><a class="oc-sidebar-menu-button" href="#">Analytics</a></li>
                    <li><a class="oc-sidebar-menu-button" href="#">Reports</a></li>
                  </ul>
                </details>
              </li>
              <li>
                <details class="oc-sidebar-collapsible">
                  <summary class="oc-sidebar-menu-button"><svg data-icon="mdi:folder-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2" /></svg><span class="oc-sidebar-menu-label">Projects</span></summary>
                  <ul class="oc-sidebar-menu-sub">
                    <li><a class="oc-sidebar-menu-button" href="#">Active</a></li>
                    <li><a class="oc-sidebar-menu-button" href="#">Archived</a></li>
                  </ul>
                </details>
              </li>
              <li>
                <details class="oc-sidebar-collapsible">
                  <summary class="oc-sidebar-menu-button"><svg data-icon="mdi:account-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg><span class="oc-sidebar-menu-label">Team</span></summary>
                  <ul class="oc-sidebar-menu-sub">
                    <li><a class="oc-sidebar-menu-button" href="#">Members</a></li>
                    <li><a class="oc-sidebar-menu-button" href="#">Roles</a></li>
                    <li><a class="oc-sidebar-menu-button" href="#">Invitations</a></li>
                  </ul>
                </details>
              </li>
            </ul>
          </div>
        </div>
      </aside>
      <div class="oc-block-sb-main">
        <header class="oc-block-sb-bar">
          <span class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" aria-hidden="true"><svg data-icon="mdi:dock-left" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H9V6h11Z" /></svg></span>
          <span class="oc-block-sb-sep"></span>
          <nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Building</a></li><li class="oc-breadcrumb-item" aria-current="page">Overview</li></ol></nav>
        </header>
        <div class="oc-block-sb-body">
          <div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div><div class="oc-block-sb-ph"></div>
          <div class="oc-block-sb-ph oc-block-sb-ph--wide"></div>
        </div>
      </div>
    </div>
    """
}
```

### Sidebar 06 - User footer with dropdown menu

The footer user opens an account menu (popover, no JavaScript). Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 06 - User footer with dropdown menu Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 07 - Collapsible to icons

A checkbox and :has() collapse the sidebar to an icon rail. Click the panel icon in the bar. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 07 - Collapsible to icons Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 08 - Inset with secondary navigation

The page sits in a rounded inset card; the sidebar blends into the page background and carries a secondary nav. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 08 - Inset with secondary navigation Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 09 - Double sidebar (rail and panel)

An icon rail selects the section; the second sidebar lists that section. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 09 - Double sidebar (rail and panel) Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 10 - Team switcher header

A header button opens a popover menu to switch between workspaces. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 10 - Team switcher header Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 11 - File tree

Nested folders from details elements, using the submenu guide lines as tree lines. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 11 - File tree Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 12 - Calendar sidebar

A date calendar and a calendar list inside the sidebar, for planner and agenda apps. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 12 - Calendar sidebar Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 13 - Sidebar in a dialog

A settings dialog with a sidebar for its sections; opens with invoker commands, no JavaScript. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 13 - Sidebar in a dialog Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 14 - Right sidebar

The sidebar sits on the right edge (oc-sidebar--right). Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 14 - Right sidebar Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 15 - Left and right sidebars

Navigation on the left, an inspector panel on the right. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 15 - Left and right sidebars Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Sidebar 16 - Sticky header

The bar stays pinned while the page content scrolls underneath. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Sidebar 16 - Sticky header Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Interactions are native HTML and CSS (details, popover, dialog, `:has()`).

| Class / attribute | Description |
| --- | --- |
| `.oc-block-sb` | Frame: grid of sidebar + main. Minimum height via --oc-block-sb-height (grows with the menu; fixed with a sticky bar). Modifiers: --right, --both, --double, --floating, --inset |
| `.oc-block-sb-main / -bar / -body` | Main column, top bar (modifier --sticky) and placeholder body (modifier --scroll) |
| `.oc-block-sb-ph` | Content placeholder block (replace with real content) |
| `.oc-block-sb-toggle` | Hidden checkbox: its label collapses the sidebar to icons (CSS only, :has()) |
| `.oc-block-sb-group` | details element that makes a sidebar group label collapsible |
| `.oc-block-sb-rail` | Narrow icon rail for the double sidebar |
| `.oc-block-sb-tile / -sub` | Square brand tile and small secondary line inside a menu button |
| `.oc-sidebar` | The sidebar component (modifiers --collapsed, --right, --floating); see Sidebar |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`dialog`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog) | ✓ 37 | ✓ 79 | ✓ 98 | ✓ 15.4 | ✓ 24 | ✓ 37 | ✓ 98 | ✓ 15.4 | ✓ 3.0 | ✓ 24 |
| `button command` | ✓ 135 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 120 | ✓ 135 | ✓ 144 | ✓ 26.2 | ✓ 29.0 | ✓ 89 |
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
