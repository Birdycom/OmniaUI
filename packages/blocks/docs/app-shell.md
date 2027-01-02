# App shell

Source: https://omniaui.eu/ui/blocks/app-shell (version 0.19.10)

The frame of an application. Left: the sidebar component. Right: header bar, breadcrumb strip and a scrolling content area. A hidden checkbox plus `:has()` collapses the sidebar to icons (no JavaScript); below 48rem the sidebar is hidden and meant to move into a sheet. [All blocks](./blocks.md).

## Example

A complete app frame: a sidebar with groups, a badge and a folding Invoices menu, a top bar with breadcrumbs, and the page area. Click Invoices to fold its submenu. Snippet: `packages/blocks/blocks/app-shell.html`.

### App shell

#### App shell

HTML:

```html
<div class="oc-block-shell oc-block-shell--h-30">
  <input class="oc-block-shell-toggle" type="checkbox" id="oc-shell-toggle" aria-label="Toggle sidebar">
  <aside class="oc-sidebar" aria-label="Main navigation">
    <div class="oc-sidebar-header">
      <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
        <svg data-icon="mdi:home-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>
        <span class="oc-sidebar-menu-label"><strong>Company 1</strong></span>
      </a>
    </div>
    <div class="oc-sidebar-content">
      <div class="oc-sidebar-group">
        <div class="oc-sidebar-group-label">Platform</div>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:home-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg><span class="oc-sidebar-menu-label">Dashboard</span></a></li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:account-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg><span class="oc-sidebar-menu-label">Contacts</span><span class="oc-sidebar-menu-badge">12</span></a></li>
          <li>
            <details class="oc-sidebar-collapsible" open>
              <summary class="oc-sidebar-menu-button"><svg data-icon="mdi:file-document-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg><span class="oc-sidebar-menu-label">Invoices</span></summary>
              <ul class="oc-sidebar-menu-sub">
                <li><a class="oc-sidebar-menu-button" href="#">Sales</a></li>
                <li><a class="oc-sidebar-menu-button" href="#">Purchases</a></li>
              </ul>
            </details>
          </li>
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:chart-bar" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z" /></svg><span class="oc-sidebar-menu-label">Reports</span></a></li>
        </ul>
      </div>
      <div class="oc-sidebar-separator"></div>
      <div class="oc-sidebar-group">
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:cog-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z" /></svg><span class="oc-sidebar-menu-label">Settings</span></a></li>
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
  <div class="oc-block-shell-main">
    <header class="oc-block-appbar">
      <label class="oc-btn oc-btn--ghost oc-btn--icon oc-tooltip oc-tooltip--bottom" for="oc-shell-toggle" data-tooltip="Toggle sidebar"><svg data-icon="mdi:menu" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" /></svg><span class="oc-visually-hidden">Toggle sidebar</span></label>
      <nav class="oc-block-appbar-nav" aria-label="Module navigation" data-oc-nav-overflow="" data-more-label="More">
        <ul class="oc-navmenu">
          <li><a class="oc-navmenu-link" href="#" aria-current="page">Contacts</a></li>
          <li><a class="oc-navmenu-link" href="#">Companies</a></li>
          <li><a class="oc-navmenu-link" href="#">Segments</a></li>
        </ul>
      </nav>
      <div class="oc-block-appbar-actions">
        <div class="oc-theme-switch" role="radiogroup" aria-label="Theme">
          <label><input type="radio" name="oc-shell-theme" value="light"> Light</label>
          <label><input type="radio" name="oc-shell-theme" value="dark"> Dark</label>
        </div>
        <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" popovertarget="oc-shell-user" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
        <div class="oc-dropdown-menu" id="oc-shell-user" popover="">
          <div class="oc-dropdown-label">user1@company1.example</div>
          <a class="oc-dropdown-item" href="#">Profile</a>
          <a class="oc-dropdown-item" href="#">Settings</a>
          <div class="oc-dropdown-separator"></div>
          <a class="oc-dropdown-item" href="#">Log out</a>
        </div>
      </div>
    </header>
    <div class="oc-block-shell-breadcrumbs"><nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Home</a></li><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:account-group-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 5a3.5 3.5 0 0 0-3.5 3.5A3.5 3.5 0 0 0 12 12a3.5 3.5 0 0 0 3.5-3.5A3.5 3.5 0 0 0 12 5m0 2a1.5 1.5 0 0 1 1.5 1.5A1.5 1.5 0 0 1 12 10a1.5 1.5 0 0 1-1.5-1.5A1.5 1.5 0 0 1 12 7M5.5 8A2.5 2.5 0 0 0 3 10.5c0 .94.53 1.75 1.29 2.18c.36.2.77.32 1.21.32s.85-.12 1.21-.32c.37-.21.68-.51.91-.87A5.42 5.42 0 0 1 6.5 8.5v-.28c-.3-.14-.64-.22-1-.22m13 0c-.36 0-.7.08-1 .22v.28c0 1.2-.39 2.36-1.12 3.31c.12.19.25.34.4.49a2.48 2.48 0 0 0 1.72.7c.44 0 .85-.12 1.21-.32c.76-.43 1.29-1.24 1.29-2.18A2.5 2.5 0 0 0 18.5 8M12 14c-2.34 0-7 1.17-7 3.5V19h14v-1.5c0-2.33-4.66-3.5-7-3.5m-7.29.55C2.78 14.78 0 15.76 0 17.5V19h3v-1.93c0-1.01.69-1.85 1.71-2.52m14.58 0c1.02.67 1.71 1.51 1.71 2.52V19h3v-1.5c0-1.74-2.78-2.72-4.71-2.95M12 16c1.53 0 3.24.5 4.23 1H7.77c.99-.5 2.7-1 4.23-1" /></svg>CRM</a></li><li class="oc-breadcrumb-item" aria-current="page"><svg data-icon="mdi:card-account-details-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 3H2c-1.09.04-1.96.91-2 2v14c.04 1.09.91 1.96 2 2h20c1.09-.04 1.96-.91 2-2V5a2.074 2.074 0 0 0-2-2m0 16H2V5h20zm-8-2v-1.25c0-1.66-3.34-2.5-5-2.5s-5 .84-5 2.5V17zM9 7a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 9 12a2.5 2.5 0 0 0 2.5-2.5A2.5 2.5 0 0 0 9 7m5 0v1h6V7zm0 2v1h6V9zm0 2v1h4v-1z" /></svg>Contacts</li></ol></nav></div>
    <main class="oc-block-shell-content">
      <h2 class="oc-heading-title">Contacts</h2>
      <p class="oc-heading-description">Page content scrolls here.</p>
    </main>
  </div>
</div>
```

React:

```tsx
import { useState, type MouseEvent } from "react";
import {
  BlockAppHeader, BlockAppShell, Sidebar, SidebarCollapsible, SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarSeparator, ThemeSwitch, User, Webicon,
} from "@birdycom/omniaui-react";

const icon = (name: string) => <Webicon name={name} className="oc-sidebar-menu-icon" />;

export function Example() {
  const [page, setPage] = useState("contacts");
  const go = (key: string) => (e: MouseEvent) => { e.preventDefault(); setPage(key); };
  const item = (key: string, label: string, iconName: string, badge?: string) => (
    <SidebarMenuItem>
      <SidebarMenuButton href={`/${key}`} icon={icon(iconName)} badge={badge} current={page === key} onClick={go(key)}>{label}</SidebarMenuButton>
    </SidebarMenuItem>
  );

  return (
    <BlockAppShell
      height="30rem"
      toggleId="oc-shell-toggle"
      sidebar={
        <Sidebar
          aria-label="Main navigation"
          header={<SidebarMenuButton href="/" size="lg" icon={icon("mdi:home-outline")}><strong>Company 1</strong></SidebarMenuButton>}
          footer={<User name="User 1" email="user1@company1.example" initials="U1" avatarSize="sm" />}
        >
          <SidebarGroup label="Platform">
            <SidebarMenu>
              {item("dashboard", "Dashboard", "mdi:home-outline")}
              {item("contacts", "Contacts", "mdi:account-outline", "12")}
              <SidebarMenuItem>
                <SidebarCollapsible label="Invoices" icon={icon("mdi:file-document-outline")} defaultOpen>
                  <li><SidebarMenuButton href="/invoices/sales" label={false}>Sales</SidebarMenuButton></li>
                  <li><SidebarMenuButton href="/invoices/purchases" label={false}>Purchases</SidebarMenuButton></li>
                </SidebarCollapsible>
              </SidebarMenuItem>
              {item("reports", "Reports", "mdi:chart-bar")}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarMenu>{item("settings", "Settings", "mdi:cog-outline")}</SidebarMenu>
          </SidebarGroup>
        </Sidebar>
      }
      header={
        <BlockAppHeader
          toggleFor="oc-shell-toggle"
          overflow
          nav={[{ label: "Contacts", href: "/contacts", current: true }, { label: "Companies", href: "/companies" }, { label: "Segments", href: "/segments" }]}
          actions={<>
            <ThemeSwitch as="div" modes={["light", "dark"]} name="oc-shell-theme" aria-label="Theme" />
            <button className="oc-btn oc-btn--ghost oc-btn--icon" type="button" popoverTarget="oc-shell-user" aria-label="User menu"><span className="oc-avatar oc-avatar--sm">U1</span></button>
            <div className="oc-dropdown-menu" id="oc-shell-user" popover="">
              <div className="oc-dropdown-label">user1@company1.example</div>
              <a className="oc-dropdown-item" href="/profile">Profile</a>
              <a className="oc-dropdown-item" href="/settings">Settings</a>
              <div className="oc-dropdown-separator" />
              <a className="oc-dropdown-item" href="/logout">Log out</a>
            </div>
          </>}
        />
      }
      breadcrumbs={[{ label: "Home", href: "/", icon: "mdi:home-outline" }, { label: "CRM", href: "/crm", icon: "mdi:account-group-outline" }, { label: "Contacts", icon: "mdi:card-account-details-outline" }]}
    >
      <h2 className="oc-heading-title">Contacts</h2>
      <p className="oc-heading-description">Page content scrolls here.</p>
    </BlockAppShell>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  OcBlockAppHeader, OcBlockAppShell, OcBreadcrumb, OcSidebar, OcSidebarCollapsible, OcSidebarGroup, OcSidebarMenu, OcSidebarMenuButton,
  OcSidebarSeparator, OcThemeSwitch, OcUser, OcWebicon,
} from '@birdycom/omniaui-vue'

const page = ref('contacts')
const theme = ref<'light' | 'dark'>('light')
const platform = [
  { key: 'dashboard', label: 'Dashboard', icon: 'mdi:home-outline' },
  { key: 'contacts', label: 'Contacts', icon: 'mdi:account-outline', badge: 12 },
]
const nav = [{ label: 'Contacts', href: '/contacts', current: true }, { label: 'Companies', href: '/companies' }, { label: 'Segments', href: '/segments' }]
const crumbs = [
  { label: 'Home', href: '/', icon: 'mdi:home-outline' },
  { label: 'CRM', href: '/crm', icon: 'mdi:account-group-outline' },
  { label: 'Contacts', icon: 'mdi:card-account-details-outline' },
]
</script>

<template>
  <OcBlockAppShell height="30rem" toggle-id="oc-shell-toggle">
    <template #sidebar>
      <OcSidebar label="Main navigation">
        <template #header>
          <OcSidebarMenuButton href="/" large>
            <template #icon><OcWebicon name="mdi:home-outline" class="oc-sidebar-menu-icon" /></template>
            <strong>Company 1</strong>
          </OcSidebarMenuButton>
        </template>
        <OcSidebarGroup label="Platform">
          <OcSidebarMenu>
            <li v-for="item in platform" :key="item.key">
              <OcSidebarMenuButton :href="`/${item.key}`" :badge="item.badge" :current="page === item.key" @click.prevent="page = item.key">
                <template #icon><OcWebicon :name="item.icon" class="oc-sidebar-menu-icon" /></template>
                {{ item.label }}
              </OcSidebarMenuButton>
            </li>
            <li>
              <OcSidebarCollapsible label="Invoices" :open="true">
                <template #icon><OcWebicon name="mdi:file-document-outline" class="oc-sidebar-menu-icon" /></template>
                <li><OcSidebarMenuButton href="/invoices/sales">Sales</OcSidebarMenuButton></li>
                <li><OcSidebarMenuButton href="/invoices/purchases">Purchases</OcSidebarMenuButton></li>
              </OcSidebarCollapsible>
            </li>
            <li>
              <OcSidebarMenuButton href="/reports" :current="page === 'reports'" @click.prevent="page = 'reports'">
                <template #icon><OcWebicon name="mdi:chart-bar" class="oc-sidebar-menu-icon" /></template>
                Reports
              </OcSidebarMenuButton>
            </li>
          </OcSidebarMenu>
        </OcSidebarGroup>
        <OcSidebarSeparator />
        <OcSidebarGroup>
          <OcSidebarMenu>
            <li>
              <OcSidebarMenuButton href="/settings" :current="page === 'settings'" @click.prevent="page = 'settings'">
                <template #icon><OcWebicon name="mdi:cog-outline" class="oc-sidebar-menu-icon" /></template>
                Settings
              </OcSidebarMenuButton>
            </li>
          </OcSidebarMenu>
        </OcSidebarGroup>
        <template #footer><OcUser name="User 1" email="user1@company1.example" initials="U1" avatar-size="sm" /></template>
      </OcSidebar>
    </template>
    <template #header>
      <OcBlockAppHeader toggle-for="oc-shell-toggle" :nav-items="nav" overflow>
        <template #actions>
          <OcThemeSwitch v-model="theme" as="div" :options="['light', 'dark']" name="oc-shell-theme" label="Theme" />
          <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" popovertarget="oc-shell-user" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
          <div id="oc-shell-user" class="oc-dropdown-menu" popover>
            <div class="oc-dropdown-label">user1@company1.example</div>
            <a class="oc-dropdown-item" href="/profile">Profile</a>
            <a class="oc-dropdown-item" href="/settings">Settings</a>
            <div class="oc-dropdown-separator"></div>
            <a class="oc-dropdown-item" href="/logout">Log out</a>
          </div>
        </template>
      </OcBlockAppHeader>
    </template>
    <template #breadcrumbs><OcBreadcrumb separator="chevron" :items="crumbs" /></template>
    <h2 class="oc-heading-title">Contacts</h2>
    <p class="oc-heading-description">Page content scrolls here.</p>
  </OcBlockAppShell>
</template>
```

Blade:

```blade
<x-oc::block.app-shell height="30rem">
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="{{ url('/') }}">
                    <x-oc::webicon name="mdi:home-outline" class="oc-sidebar-menu-icon" />
                    <span class="oc-sidebar-menu-label"><strong>Company 1</strong></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Platform">
                <x-oc::sidebar.item href="/dashboard">
                    <x-slot:icon><x-oc::webicon name="mdi:home-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Dashboard
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="/contacts" current badge="12">
                    <x-slot:icon><x-oc::webicon name="mdi:account-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Contacts
                </x-oc::sidebar.item>
                <x-oc::sidebar.item current>
                    <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Invoices
                    <x-slot:sub>
                        <x-oc::sidebar.item href="/invoices/sales">Sales</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="/invoices/purchases">Purchases</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="/reports">
                    <x-slot:icon><x-oc::webicon name="mdi:chart-bar" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Reports
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-oc::sidebar.group separator>
                <x-oc::sidebar.item href="/settings">
                    <x-slot:icon><x-oc::webicon name="mdi:cog-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Settings
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-slot:footer>
                <x-oc::user name="User 1" email="user1@company1.example" initials="U1" size="sm" />
            </x-slot:footer>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:header>
        {{-- the toggle points at the checkbox of the shell (id oc-shell-toggle); :overflow + oc-nav-overflow.js: links that do not fit go into a More menu --}}
        <x-oc::block.app-header toggle-for="oc-shell-toggle" :overflow="true">
            <x-slot:nav>
                <ul class="oc-navmenu">
                    <li><a class="oc-navmenu-link" href="/contacts" aria-current="page">Contacts</a></li>
                    <li><a class="oc-navmenu-link" href="/companies">Companies</a></li>
                    <li><a class="oc-navmenu-link" href="/segments">Segments</a></li>
                </ul>
            </x-slot:nav>
            <x-slot:actions>
                <x-oc::theme-switch name="oc-shell-theme" label="Theme" :options="['light', 'dark']" value="light" />
                <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" popovertarget="oc-shell-user" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
                <div class="oc-dropdown-menu" id="oc-shell-user" popover>
                    <div class="oc-dropdown-label">user1@company1.example</div>
                    <a class="oc-dropdown-item" href="/profile">Profile</a>
                    <a class="oc-dropdown-item" href="/settings">Settings</a>
                    <div class="oc-dropdown-separator"></div>
                    <a class="oc-dropdown-item" href="/logout">Log out</a>
                </div>
            </x-slot:actions>
        </x-oc::block.app-header>
    </x-slot:header>
    <x-slot:breadcrumbs>
        <x-oc::breadcrumb separator="chevron" :items="[
            ['label' => 'Home', 'href' => '/', 'icon' => 'mdi:home-outline'],
            ['label' => 'CRM', 'href' => '/crm', 'icon' => 'mdi:account-group-outline'],
            ['label' => 'Contacts', 'icon' => 'mdi:card-account-details-outline'],
        ]" />
    </x-slot:breadcrumbs>
    <h2 class="oc-heading-title">Contacts</h2>
    <p class="oc-heading-description">Page content scrolls here.</p>
</x-oc::block.app-shell>

<script type="module" src="/js/oc-nav-overflow.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AppShell extends Component
{
    public string $page = 'contacts';

    /** @var list<array{key: string, label: string, icon: string, badge?: string}> */
    public array $platform = [
        ['key' => 'dashboard', 'label' => 'Dashboard', 'icon' => 'mdi:home-outline'],
        ['key' => 'contacts', 'label' => 'Contacts', 'icon' => 'mdi:account-outline', 'badge' => '12'],
        ['key' => 'reports', 'label' => 'Reports', 'icon' => 'mdi:chart-bar'],
    ];

    public function open(string $page): void
    {
        $this->page = $page;
    }

    public function render()
    {
        return view('livewire.app-shell');
    }
}

{{-- resources/views/livewire/app-shell.blade.php --}}
<x-oc::block.app-shell height="30rem">
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
                    <x-oc::webicon name="mdi:home-outline" class="oc-sidebar-menu-icon" />
                    <span class="oc-sidebar-menu-label"><strong>Company 1</strong></span>
                </a>
            </x-slot:header>
            <x-oc::sidebar.group label="Platform">
                @foreach ($platform as $item)
                    <x-oc::sidebar.item href="#" :current="$page === $item['key']" :badge="$item['badge'] ?? null" wire:click.prevent="open('{{ $item['key'] }}')" wire:key="nav-{{ $item['key'] }}">
                        <x-slot:icon><x-oc::webicon :name="$item['icon']" class="oc-sidebar-menu-icon" /></x-slot:icon>
                        {{ $item['label'] }}
                    </x-oc::sidebar.item>
                @endforeach
                <x-oc::sidebar.item current>
                    <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Invoices
                    <x-slot:sub>
                        <x-oc::sidebar.item href="#" :current="$page === 'sales'" wire:click.prevent="open('sales')">Sales</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="#" :current="$page === 'purchases'" wire:click.prevent="open('purchases')">Purchases</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-oc::sidebar.group separator>
                <x-oc::sidebar.item href="#" :current="$page === 'settings'" wire:click.prevent="open('settings')">
                    <x-slot:icon><x-oc::webicon name="mdi:cog-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Settings
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-slot:footer>
                <x-oc::user name="User 1" email="user1@company1.example" initials="U1" size="sm" />
            </x-slot:footer>
        </x-oc::sidebar>
    </x-slot:sidebar>
    <x-slot:header>
        {{-- the toggle points at the checkbox of the shell (id oc-shell-toggle); :overflow + oc-nav-overflow.js: links that do not fit go into a More menu --}}
        <x-oc::block.app-header toggle-for="oc-shell-toggle" :overflow="true">
            <x-slot:nav>
                <ul class="oc-navmenu">
                    <li><a class="oc-navmenu-link" href="/contacts" wire:navigate aria-current="page">Contacts</a></li>
                    <li><a class="oc-navmenu-link" href="/companies" wire:navigate>Companies</a></li>
                    <li><a class="oc-navmenu-link" href="/segments" wire:navigate>Segments</a></li>
                </ul>
            </x-slot:nav>
            <x-slot:actions>
                <x-oc::theme-switch name="oc-shell-theme" label="Theme" :options="['light', 'dark']" value="light" />
                <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" popovertarget="oc-shell-user" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
                <div class="oc-dropdown-menu" id="oc-shell-user" popover>
                    <div class="oc-dropdown-label">user1@company1.example</div>
                    <a class="oc-dropdown-item" href="/profile">Profile</a>
                    <a class="oc-dropdown-item" href="/logout">Log out</a>
                </div>
            </x-slot:actions>
        </x-oc::block.app-header>
    </x-slot:header>
    <x-slot:breadcrumbs>
        <x-oc::breadcrumb separator="chevron" :items="[['label' => 'Home', 'href' => '/'], ['label' => 'CRM', 'href' => '/crm'], ['label' => ucfirst($page)]]" />
    </x-slot:breadcrumbs>
    <h2 class="oc-heading-title">{{ ucfirst($page) }}</h2>
    <p class="oc-heading-description">Page content scrolls here.</p>
</x-oc::block.app-shell>

<script type="module" src="/js/oc-nav-overflow.js"></script>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-shell oc-block-shell--h-30">
      <input class="oc-block-shell-toggle" type="checkbox" id="oc-shell-toggle" aria-label="Toggle sidebar">
      <aside class="oc-sidebar" aria-label="Main navigation">
        <div class="oc-sidebar-header">
          <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
            <svg data-icon="mdi:home-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>
            <span class="oc-sidebar-menu-label"><strong>Company 1</strong></span>
          </a>
        </div>
        <div class="oc-sidebar-content">
          <div class="oc-sidebar-group">
            <div class="oc-sidebar-group-label">Platform</div>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#" aria-current="page"><svg data-icon="mdi:home-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg><span class="oc-sidebar-menu-label">Dashboard</span></a></li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:account-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg><span class="oc-sidebar-menu-label">Contacts</span><span class="oc-sidebar-menu-badge">12</span></a></li>
              <li>
                <details class="oc-sidebar-collapsible" open>
                  <summary class="oc-sidebar-menu-button"><svg data-icon="mdi:file-document-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z" /></svg><span class="oc-sidebar-menu-label">Invoices</span></summary>
                  <ul class="oc-sidebar-menu-sub">
                    <li><a class="oc-sidebar-menu-button" href="#">Sales</a></li>
                    <li><a class="oc-sidebar-menu-button" href="#">Purchases</a></li>
                  </ul>
                </details>
              </li>
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:chart-bar" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z" /></svg><span class="oc-sidebar-menu-label">Reports</span></a></li>
            </ul>
          </div>
          <div class="oc-sidebar-separator"></div>
          <div class="oc-sidebar-group">
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button" href="#"><svg data-icon="mdi:cog-outline" class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z" /></svg><span class="oc-sidebar-menu-label">Settings</span></a></li>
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
      <div class="oc-block-shell-main">
        <header class="oc-block-appbar">
          <label class="oc-btn oc-btn--ghost oc-btn--icon oc-tooltip oc-tooltip--bottom" for="oc-shell-toggle" data-tooltip="Toggle sidebar"><svg data-icon="mdi:menu" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" /></svg><span class="oc-visually-hidden">Toggle sidebar</span></label>
          <nav class="oc-block-appbar-nav" aria-label="Module navigation" data-oc-nav-overflow="" data-more-label="More">
            <ul class="oc-navmenu">
              <li><a class="oc-navmenu-link" href="#" aria-current="page">Contacts</a></li>
              <li><a class="oc-navmenu-link" href="#">Companies</a></li>
              <li><a class="oc-navmenu-link" href="#">Segments</a></li>
            </ul>
          </nav>
          <div class="oc-block-appbar-actions">
            <div class="oc-theme-switch" role="radiogroup" aria-label="Theme">
              <label><input type="radio" name="oc-shell-theme" value="light"> Light</label>
              <label><input type="radio" name="oc-shell-theme" value="dark"> Dark</label>
            </div>
            <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" popovertarget="oc-shell-user" aria-label="User menu"><span class="oc-avatar oc-avatar--sm">U1</span></button>
            <div class="oc-dropdown-menu" id="oc-shell-user" popover="">
              <div class="oc-dropdown-label">user1@company1.example</div>
              <a class="oc-dropdown-item" href="#">Profile</a>
              <a class="oc-dropdown-item" href="#">Settings</a>
              <div class="oc-dropdown-separator"></div>
              <a class="oc-dropdown-item" href="#">Log out</a>
            </div>
          </div>
        </header>
        <div class="oc-block-shell-breadcrumbs"><nav aria-label="Breadcrumb"><ol class="oc-breadcrumb oc-breadcrumb--chevron"><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg>Home</a></li><li class="oc-breadcrumb-item"><a href="#"><svg data-icon="mdi:account-group-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 5a3.5 3.5 0 0 0-3.5 3.5A3.5 3.5 0 0 0 12 12a3.5 3.5 0 0 0 3.5-3.5A3.5 3.5 0 0 0 12 5m0 2a1.5 1.5 0 0 1 1.5 1.5A1.5 1.5 0 0 1 12 10a1.5 1.5 0 0 1-1.5-1.5A1.5 1.5 0 0 1 12 7M5.5 8A2.5 2.5 0 0 0 3 10.5c0 .94.53 1.75 1.29 2.18c.36.2.77.32 1.21.32s.85-.12 1.21-.32c.37-.21.68-.51.91-.87A5.42 5.42 0 0 1 6.5 8.5v-.28c-.3-.14-.64-.22-1-.22m13 0c-.36 0-.7.08-1 .22v.28c0 1.2-.39 2.36-1.12 3.31c.12.19.25.34.4.49a2.48 2.48 0 0 0 1.72.7c.44 0 .85-.12 1.21-.32c.76-.43 1.29-1.24 1.29-2.18A2.5 2.5 0 0 0 18.5 8M12 14c-2.34 0-7 1.17-7 3.5V19h14v-1.5c0-2.33-4.66-3.5-7-3.5m-7.29.55C2.78 14.78 0 15.76 0 17.5V19h3v-1.93c0-1.01.69-1.85 1.71-2.52m14.58 0c1.02.67 1.71 1.51 1.71 2.52V19h3v-1.5c0-1.74-2.78-2.72-4.71-2.95M12 16c1.53 0 3.24.5 4.23 1H7.77c.99-.5 2.7-1 4.23-1" /></svg>CRM</a></li><li class="oc-breadcrumb-item" aria-current="page"><svg data-icon="mdi:card-account-details-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 3H2c-1.09.04-1.96.91-2 2v14c.04 1.09.91 1.96 2 2h20c1.09-.04 1.96-.91 2-2V5a2.074 2.074 0 0 0-2-2m0 16H2V5h20zm-8-2v-1.25c0-1.66-3.34-2.5-5-2.5s-5 .84-5 2.5V17zM9 7a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 9 12a2.5 2.5 0 0 0 2.5-2.5A2.5 2.5 0 0 0 9 7m5 0v1h6V7zm0 2v1h6V9zm0 2v1h4v-1z" /></svg>Contacts</li></ol></nav></div>
        <main class="oc-block-shell-content">
          <h2 class="oc-heading-title">Contacts</h2>
          <p class="oc-heading-description">Page content scrolls here.</p>
        </main>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add app-shell
# React, Vue and Blade
npx omniaui add app-shell -f react
npx omniaui add app-shell -f vue
npx omniaui add app-shell -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: sidebar, header bar (see App header), breadcrumbs, content (default).

| Class / attribute | Description |
| --- | --- |
| `.oc-block-shell` | Grid root. Height via `--oc-block-shell-height` (default `100dvh`). |
| `.oc-block-shell-toggle` | Hidden checkbox flipped by a label `for` it in the header bar. Wide shell: folds the sidebar to icons. Narrow shell (icon rail) or small screen: opens the sidebar as an overlay; a click outside closes it. |
| `.oc-sidebar` | Sidebar component (first grid child) |
| `.oc-block-shell-main` | Column holding the header bar, breadcrumbs and content |
| `.oc-block-shell-breadcrumbs` | Strip under the header bar |
| `.oc-block-shell-content` | Scrolling page content (the only scroll container) |
| `.oc-block-shell-menu-button` | Shown below 48rem to open the sidebar sheet |
| `toggleLabel` | Accessible name of the hidden checkbox and the header button (React, Vue, Blade, Livewire; HTML: `aria-label`). Default "Toggle sidebar": on a wide screen it folds the sidebar, on a small one it opens it over the page. With the keyboard the checkbox is the first stop: the header button shows the focus ring and its tooltip. |
| `app-shell.js` | Below 48rem (or in a shell of 44rem or less) a link in the open sidebar and Escape close it, and the focus goes back to the menu button. React and Vue do this themselves, Blade and Livewire carry the script inline; plain HTML loads `<script type="module" src="/js/oc-app-shell.js"></script>` (`npx omniaui copy-js app-shell`). A wide shell (folded to icons) is not touched. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockAppShell } from "@birdycom/omniaui-react";
<BlockAppShell />
<!-- Vue -->
import { OcBlockAppShell } from "@birdycom/omniaui-vue";
<OcBlockAppShell />
<!-- Laravel Blade -->
<x-oc::block.app-shell />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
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
| `packages/blocks/blocks/app-shell.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockAppShell.tsx` / `packages/vue/src/blocks/OcBlockAppShell.vue` | Wrappers |
| `resources/views/components/block/app-shell.blade.php` | Laravel: `<x-oc::block.app-shell>` |
