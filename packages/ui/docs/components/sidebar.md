# Sidebar

Source: https://omniaui.eu/ui/components/sidebar (version 0.19.11)

Vertical navigation in two variants. The **app sidebar** (`.oc-sidebar`) is a panel with header, icons, badges, collapsible groups and a footer, for dashboards and back offices. The **docs sidebar** (`.oc-sidebar.oc-sidebar--docs`) is the navigation you see on the left of this very page: titled groups of outlined links, with the section you are in highlighted. Both share the same parts and the same `aria-current="page"` active state. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Both variants side by side

Same class family, different job. Left: the app sidebar. Right: the OmniaCSS docs sidebar, the markup the docs build generates for the left column of every documentation page.

#### App sidebar and docs sidebar

HTML:

```html
<div class="grow shrink basis-15 oc-demo-cell--min-15">
<p class="oc-demo-hint">App sidebar</p>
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
</div>
<div class="grow shrink basis-15 oc-demo-cell--min-15">
<p class="oc-demo-hint">Docs sidebar (<code>.oc-sidebar--docs</code>)</p>
<nav class="oc-sidebar oc-sidebar--docs" aria-label="OmniaCSS Docs">
  <h2 class="oc-sidebar-title">OmniaCSS Docs</h2>
  <p class="oc-sidebar-group-label">Getting started</p>
  <ul class="oc-sidebar-menu">
    <li><a class="oc-sidebar-menu-button" href="#">Introduction</a></li>
    <li><a class="oc-sidebar-menu-button" href="#">Installation</a></li>
  </ul>
  <p class="oc-sidebar-group-label">Layout</p>
  <ul class="oc-sidebar-menu">
    <li>
      <a class="oc-sidebar-menu-button is-active" href="#">Flexbox</a>
      <ul class="oc-sidebar-menu-sub">
        <li><a class="oc-sidebar-menu-button" aria-current="page" href="#">Flex direction</a></li>
        <li><a class="oc-sidebar-menu-button" href="#">Flex wrap</a></li>
        <li><a class="oc-sidebar-menu-button" href="#">Gap</a></li>
      </ul>
    </li>
    <li><a class="oc-sidebar-menu-button" href="#">Grid</a></li>
    <li><a class="oc-sidebar-menu-button" href="#">Container queries</a></li>
  </ul>
</nav>
</div>
```

React:

```tsx
<div className="min-inline-size-15 grow shrink basis-15">
  <p className="oc-demo-hint">App sidebar</p>
  <Sidebar
    aria-label="Main navigation"
    header={<SidebarMenuButton href="/" size="lg" icon={<Webicon name="mdi:home-outline" bare className="oc-sidebar-menu-icon" />}><strong>Company 1</strong></SidebarMenuButton>}
    footer={<User name="User 1" email="user1@company1.example" initials="U1" avatarSize="sm" />}
  >
    <SidebarGroup label="Platform">
      <SidebarMenu>
        <SidebarMenuItem><SidebarMenuButton href="/" current icon={<Webicon name="mdi:home-outline" bare className="oc-sidebar-menu-icon" />}>Dashboard</SidebarMenuButton></SidebarMenuItem>
        <SidebarMenuItem><SidebarMenuButton href="/customers" icon={<Webicon name="mdi:account-outline" bare className="oc-sidebar-menu-icon" />}>Customers</SidebarMenuButton></SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarCollapsible defaultOpen label="Invoices" icon={<Webicon name="mdi:file-document-outline" bare className="oc-sidebar-menu-icon" />}>
            <SidebarMenuItem><SidebarMenuButton href="/invoices/sales" label={false}>Sales</SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton href="/invoices/purchases" label={false}>Purchases</SidebarMenuButton></SidebarMenuItem>
          </SidebarCollapsible>
        </SidebarMenuItem>
        <SidebarMenuItem><SidebarMenuButton href="/reports" icon={<Webicon name="mdi:chart-bar" bare className="oc-sidebar-menu-icon" />}>Reports</SidebarMenuButton></SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
    <SidebarSeparator />
    <SidebarGroup>
      <SidebarMenu>
        <SidebarMenuItem><SidebarMenuButton href="/settings" icon={<Webicon name="mdi:cog-outline" bare className="oc-sidebar-menu-icon" />}>Settings</SidebarMenuButton></SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  </Sidebar>
</div>
<div className="min-inline-size-15 grow shrink basis-15">
  <p className="oc-demo-hint">Docs sidebar (<code>variant="docs"</code>)</p>
  <Sidebar variant="docs" title="OmniaCSS Docs" aria-label="OmniaCSS Docs">
    <SidebarGroup label="Getting started">
      <SidebarMenu>
        <SidebarMenuItem><SidebarMenuButton href="/docs/introduction">Introduction</SidebarMenuButton></SidebarMenuItem>
        <SidebarMenuItem><SidebarMenuButton href="/docs/installation">Installation</SidebarMenuButton></SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
    <SidebarGroup label="Layout">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton href="/docs/flexbox" active>Flexbox</SidebarMenuButton>
          <SidebarMenu sub>
            <SidebarMenuItem><SidebarMenuButton href="/docs/flex-direction" current>Flex direction</SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton href="/docs/flex-wrap">Flex wrap</SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton href="/docs/gap">Gap</SidebarMenuButton></SidebarMenuItem>
          </SidebarMenu>
        </SidebarMenuItem>
        <SidebarMenuItem><SidebarMenuButton href="/docs/grid">Grid</SidebarMenuButton></SidebarMenuItem>
        <SidebarMenuItem><SidebarMenuButton href="/docs/container-queries">Container queries</SidebarMenuButton></SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  </Sidebar>
</div>
```

Vue:

```vue
<div class="min-inline-size-15 grow shrink basis-15">
  <p class="oc-demo-hint">App sidebar</p>
  <OcSidebar label="Main navigation">
    <template #header>
      <OcSidebarMenuButton href="/" large>
        <template #icon><OcWebicon name="mdi:home-outline" bare class="oc-sidebar-menu-icon" /></template>
        <strong>Company 1</strong>
      </OcSidebarMenuButton>
    </template>
    <OcSidebarGroup label="Platform">
      <OcSidebarMenu>
        <li><OcSidebarMenuButton href="/" current><template #icon><OcWebicon name="mdi:home-outline" bare class="oc-sidebar-menu-icon" /></template>Dashboard</OcSidebarMenuButton></li>
        <li><OcSidebarMenuButton href="/customers"><template #icon><OcWebicon name="mdi:account-outline" bare class="oc-sidebar-menu-icon" /></template>Customers</OcSidebarMenuButton></li>
        <li>
          <OcSidebarCollapsible label="Invoices" :open="true">
            <template #icon><OcWebicon name="mdi:file-document-outline" bare class="oc-sidebar-menu-icon" /></template>
            <li><OcSidebarMenuButton href="/invoices/sales">Sales</OcSidebarMenuButton></li>
            <li><OcSidebarMenuButton href="/invoices/purchases">Purchases</OcSidebarMenuButton></li>
          </OcSidebarCollapsible>
        </li>
        <li><OcSidebarMenuButton href="/reports"><template #icon><OcWebicon name="mdi:chart-bar" bare class="oc-sidebar-menu-icon" /></template>Reports</OcSidebarMenuButton></li>
      </OcSidebarMenu>
    </OcSidebarGroup>
    <OcSidebarSeparator />
    <OcSidebarGroup>
      <OcSidebarMenu>
        <li><OcSidebarMenuButton href="/settings"><template #icon><OcWebicon name="mdi:cog-outline" bare class="oc-sidebar-menu-icon" /></template>Settings</OcSidebarMenuButton></li>
      </OcSidebarMenu>
    </OcSidebarGroup>
    <template #footer>
      <OcUser name="User 1" email="user1@company1.example" initials="U1" avatar-size="sm" />
    </template>
  </OcSidebar>
</div>
<div class="min-inline-size-15 grow shrink basis-15">
  <p class="oc-demo-hint">Docs sidebar (<code>variant="docs"</code>)</p>
  <OcSidebar variant="docs" title="OmniaCSS Docs" label="OmniaCSS Docs">
    <OcSidebarGroup label="Getting started">
      <OcSidebarMenu>
        <li><OcSidebarMenuButton href="/docs/introduction">Introduction</OcSidebarMenuButton></li>
        <li><OcSidebarMenuButton href="/docs/installation">Installation</OcSidebarMenuButton></li>
      </OcSidebarMenu>
    </OcSidebarGroup>
    <OcSidebarGroup label="Layout">
      <OcSidebarMenu>
        <li>
          <OcSidebarMenuButton href="/docs/flexbox" active>Flexbox</OcSidebarMenuButton>
          <OcSidebarMenu sub>
            <li><OcSidebarMenuButton href="/docs/flex-direction" current>Flex direction</OcSidebarMenuButton></li>
            <li><OcSidebarMenuButton href="/docs/flex-wrap">Flex wrap</OcSidebarMenuButton></li>
            <li><OcSidebarMenuButton href="/docs/gap">Gap</OcSidebarMenuButton></li>
          </OcSidebarMenu>
        </li>
        <li><OcSidebarMenuButton href="/docs/grid">Grid</OcSidebarMenuButton></li>
        <li><OcSidebarMenuButton href="/docs/container-queries">Container queries</OcSidebarMenuButton></li>
      </OcSidebarMenu>
    </OcSidebarGroup>
  </OcSidebar>
</div>
```

Blade:

```blade
<div class="min-inline-size-15 grow shrink basis-15">
    <p class="oc-demo-hint">App sidebar</p>
    <x-oc::sidebar label="Main navigation">
        <x-slot:header>
            <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="/"><x-oc::webicon name="mdi:home-outline" bare class="oc-sidebar-menu-icon" /><span class="oc-sidebar-menu-label"><strong>Company 1</strong></span></a>
        </x-slot:header>
        <x-oc::sidebar.group label="Platform">
            <x-oc::sidebar.item href="/" :current="request()->is('/')"><x-slot:icon><x-oc::webicon name="mdi:home-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Dashboard</x-oc::sidebar.item>
            <x-oc::sidebar.item href="/customers" :current="request()->is('customers*')"><x-slot:icon><x-oc::webicon name="mdi:account-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Customers</x-oc::sidebar.item>
            <x-oc::sidebar.item current>
                <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>
                Invoices
                <x-slot:sub>
                    <x-oc::sidebar.item href="/invoices/sales">Sales</x-oc::sidebar.item>
                    <x-oc::sidebar.item href="/invoices/purchases">Purchases</x-oc::sidebar.item>
                </x-slot:sub>
            </x-oc::sidebar.item>
            <x-oc::sidebar.item href="/reports" :current="request()->is('reports*')"><x-slot:icon><x-oc::webicon name="mdi:chart-bar" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Reports</x-oc::sidebar.item>
        </x-oc::sidebar.group>
        <x-oc::sidebar.group separator>
            <x-oc::sidebar.item href="/settings" :current="request()->is('settings*')"><x-slot:icon><x-oc::webicon name="mdi:cog-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Settings</x-oc::sidebar.item>
        </x-oc::sidebar.group>
        <x-slot:footer>
            <x-oc::user name="User 1" email="user1@company1.example" initials="U1" size="sm" />
        </x-slot:footer>
    </x-oc::sidebar>
</div>
<div class="min-inline-size-15 grow shrink basis-15">
    <p class="oc-demo-hint">Docs sidebar (<code>variant="docs"</code>)</p>
    @php($docs = [
        'Getting started' => ['Introduction' => '/docs/introduction', 'Installation' => '/docs/installation'],
        'Layout' => ['Flexbox' => ['/docs/flexbox', ['Flex direction' => '/docs/flex-direction', 'Flex wrap' => '/docs/flex-wrap', 'Gap' => '/docs/gap']], 'Grid' => '/docs/grid', 'Container queries' => '/docs/container-queries'],
    ])
    <x-oc::sidebar variant="docs" title="OmniaCSS Docs" label="OmniaCSS Docs">
        @foreach ($docs as $group => $pages)
            <x-oc::sidebar.group :label="$group">
                @foreach ($pages as $label => $page)
                    @php([$href, $sub] = is_array($page) ? $page : [$page, []])
                    <x-oc::sidebar.item :href="$href" :current="request()->is(ltrim($href, '/'))" :active="collect($sub)->contains(fn ($u) => request()->is(ltrim($u, '/')))">
                        {{ $label }}
                        <x-slot:sub>
                            @foreach ($sub as $subLabel => $subHref)
                                <x-oc::sidebar.item :href="$subHref" :current="request()->is(ltrim($subHref, '/'))">{{ $subLabel }}</x-oc::sidebar.item>
                            @endforeach
                        </x-slot:sub>
                    </x-oc::sidebar.item>
                @endforeach
            </x-oc::sidebar.group>
        @endforeach
    </x-oc::sidebar>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AppNavigation extends Component
{
    public string $section = 'dashboard';

    public function render()
    {
        return view('livewire.app-navigation');
    }
}

{{-- resources/views/livewire/app-navigation.blade.php --}}
<div class="gap-1 flex flex-wrap">
    <div class="min-inline-size-15 grow shrink basis-15">
        <x-oc::sidebar label="Main navigation">
            <x-slot:header>
                <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="/"><x-oc::webicon name="mdi:home-outline" bare class="oc-sidebar-menu-icon" /><span class="oc-sidebar-menu-label"><strong>Company 1</strong></span></a>
            </x-slot:header>
            <x-oc::sidebar.group label="Platform">
                <x-oc::sidebar.item href="/" :current="$section === 'dashboard'"><x-slot:icon><x-oc::webicon name="mdi:home-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Dashboard</x-oc::sidebar.item>
                <x-oc::sidebar.item href="/customers" :current="$section === 'customers'"><x-slot:icon><x-oc::webicon name="mdi:account-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Customers</x-oc::sidebar.item>
                <x-oc::sidebar.item current>
                    <x-slot:icon><x-oc::webicon name="mdi:file-document-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Invoices
                    <x-slot:sub>
                        <x-oc::sidebar.item href="/invoices/sales">Sales</x-oc::sidebar.item>
                        <x-oc::sidebar.item href="/invoices/purchases">Purchases</x-oc::sidebar.item>
                    </x-slot:sub>
                </x-oc::sidebar.item>
                <x-oc::sidebar.item href="/reports" :current="$section === 'reports'"><x-slot:icon><x-oc::webicon name="mdi:chart-bar" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Reports</x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-oc::sidebar.group separator>
                <x-oc::sidebar.item href="/settings" :current="$section === 'settings'"><x-slot:icon><x-oc::webicon name="mdi:cog-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Settings</x-oc::sidebar.item>
            </x-oc::sidebar.group>
            <x-slot:footer>
                <x-oc::user name="User 1" email="user1@company1.example" initials="U1" size="sm" />
            </x-slot:footer>
        </x-oc::sidebar>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grow shrink basis-15 oc-demo-cell--min-15">
    <p class="oc-demo-hint">App sidebar</p>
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
    </div>
    <div class="grow shrink basis-15 oc-demo-cell--min-15">
    <p class="oc-demo-hint">Docs sidebar (<code>.oc-sidebar--docs</code>)</p>
    <nav class="oc-sidebar oc-sidebar--docs" aria-label="OmniaCSS Docs">
      <h2 class="oc-sidebar-title">OmniaCSS Docs</h2>
      <p class="oc-sidebar-group-label">Getting started</p>
      <ul class="oc-sidebar-menu">
        <li><a class="oc-sidebar-menu-button" href="#">Introduction</a></li>
        <li><a class="oc-sidebar-menu-button" href="#">Installation</a></li>
      </ul>
      <p class="oc-sidebar-group-label">Layout</p>
      <ul class="oc-sidebar-menu">
        <li>
          <a class="oc-sidebar-menu-button is-active" href="#">Flexbox</a>
          <ul class="oc-sidebar-menu-sub">
            <li><a class="oc-sidebar-menu-button" aria-current="page" href="#">Flex direction</a></li>
            <li><a class="oc-sidebar-menu-button" href="#">Flex wrap</a></li>
            <li><a class="oc-sidebar-menu-button" href="#">Gap</a></li>
          </ul>
        </li>
        <li><a class="oc-sidebar-menu-button" href="#">Grid</a></li>
        <li><a class="oc-sidebar-menu-button" href="#">Container queries</a></li>
      </ul>
    </nav>
    </div>
    """
}
```

|  | App sidebar `.oc-sidebar` | Docs sidebar `.oc-sidebar--docs` |
| --- | --- | --- |
| Purpose | Application navigation: modules, settings, user. | Documentation navigation: many pages in titled groups. |
| Surface | Own card surface, border, fixed width (`--oc-sidebar-width`, 16rem). | Transparent, takes the width of its column; the page shell provides background, border and scrolling. |
| Items | Icon + label + optional badge; filled hover and active state. | Text only; outlined pill, the active item gets a primary colored border and a tint. |
| Groups | `.oc-sidebar-group` with optional label, separators, header and footer slots. | A `.oc-sidebar-group-label` (uppercase) followed by a `.oc-sidebar-menu` list; title via `.oc-sidebar-title`. |
| Sub items | Native `<details class="oc-sidebar-collapsible">`, open and close with the keyboard. | Always visible under the current page (`.oc-sidebar-menu-sub`, dashed guide line). `details` works here too. |
| Collapse | `.oc-sidebar--collapsed`: icon-only rail. | No icon rail; hide the whole sidebar on small screens (see below). |

### Meta line in the footer

A ready-made foot for an app sidebar: the brand, the version and the copyright on one quiet line (`.oc-sidebar-meta`). When the sidebar is narrow the copyright ends in "…", the brand never. In the collapsed sidebar on the right only the version stays; hover it or Tab to it and the whole line shows as a tooltip.

#### Sidebar - meta footer

HTML:

```html
<div class="flex flex-wrap gap-2 w-full">
<aside class="oc-sidebar oc-sidebar--h-19" aria-label="Main navigation">
  <div class="oc-sidebar-content">
    <ul class="oc-sidebar-menu">
      <li><a class="oc-sidebar-menu-button" tabindex="0" aria-current="page"><iconify-icon icon="mdi:view-dashboard-outline" class="oc-sidebar-menu-icon" aria-hidden="true"></iconify-icon><span class="oc-sidebar-menu-label">Dashboard</span></a></li>
      <li><a class="oc-sidebar-menu-button" tabindex="0"><iconify-icon icon="mdi:map-marker-path" class="oc-sidebar-menu-icon" aria-hidden="true"></iconify-icon><span class="oc-sidebar-menu-label">Routes</span></a></li>
      <li><a class="oc-sidebar-menu-button" tabindex="0"><iconify-icon icon="mdi:account-group-outline" class="oc-sidebar-menu-icon" aria-hidden="true"></iconify-icon><span class="oc-sidebar-menu-label">Teams</span></a></li>
      <li><a class="oc-sidebar-menu-button" tabindex="0"><iconify-icon icon="mdi:cog-outline" class="oc-sidebar-menu-icon" aria-hidden="true"></iconify-icon><span class="oc-sidebar-menu-label">Settings</span></a></li>
    </ul>
  </div>
  <div class="oc-sidebar-footer">
    <div class="oc-sidebar-meta oc-tooltip oc-tooltip--right" data-tooltip="App 1 2.4.0 &middot; &copy; 2026 Company 1" tabindex="0">
      <span class="oc-sidebar-meta__brand">App 1</span>
      <span class="oc-sidebar-meta__version">2.4.0</span>
      <span class="oc-sidebar-meta__copy">&copy; 2026 Company 1</span>
    </div>
  </div>
</aside>
<aside class="oc-sidebar oc-sidebar--collapsed oc-sidebar--h-19" aria-label="Main navigation, collapsed">
  <div class="oc-sidebar-content">
    <ul class="oc-sidebar-menu">
      <li><a class="oc-sidebar-menu-button" tabindex="0" aria-current="page"><iconify-icon icon="mdi:view-dashboard-outline" class="oc-sidebar-menu-icon" aria-hidden="true"></iconify-icon><span class="oc-sidebar-menu-label">Dashboard</span></a></li>
      <li><a class="oc-sidebar-menu-button" tabindex="0"><iconify-icon icon="mdi:map-marker-path" class="oc-sidebar-menu-icon" aria-hidden="true"></iconify-icon><span class="oc-sidebar-menu-label">Routes</span></a></li>
      <li><a class="oc-sidebar-menu-button" tabindex="0"><iconify-icon icon="mdi:account-group-outline" class="oc-sidebar-menu-icon" aria-hidden="true"></iconify-icon><span class="oc-sidebar-menu-label">Teams</span></a></li>
      <li><a class="oc-sidebar-menu-button" tabindex="0"><iconify-icon icon="mdi:cog-outline" class="oc-sidebar-menu-icon" aria-hidden="true"></iconify-icon><span class="oc-sidebar-menu-label">Settings</span></a></li>
    </ul>
  </div>
  <div class="oc-sidebar-footer">
    <div class="oc-sidebar-meta oc-tooltip oc-tooltip--right" data-tooltip="App 1 2.4.0 &middot; &copy; 2026 Company 1" tabindex="0">
      <span class="oc-sidebar-meta__brand">App 1</span>
      <span class="oc-sidebar-meta__version">2.4.0</span>
      <span class="oc-sidebar-meta__copy">&copy; 2026 Company 1</span>
    </div>
  </div>
</aside>
</div>
```

React:

```tsx
import { Sidebar, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMeta, Webicon } from "@birdycom/omniaui-react";

const items = [
  { href: "/", icon: "mdi:view-dashboard-outline", label: "Dashboard" },
  { href: "/routes", icon: "mdi:map-marker-path", label: "Routes" },
  { href: "/teams", icon: "mdi:account-group-outline", label: "Teams" },
  { href: "/settings", icon: "mdi:cog-outline", label: "Settings" },
];

function Nav({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Sidebar
      collapsed={collapsed}
      aria-label={collapsed ? "Main navigation, collapsed" : "Main navigation"}
      className="h-19"
      footer={<SidebarMeta brand="App 1" version="2.4.0" copyright="© 2026 Company 1" />}
    >
      <SidebarMenu>
        {items.map((item, i) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton href={item.href} current={i === 0} icon={<Webicon name={item.icon} bare className="oc-sidebar-menu-icon" />}>{item.label}</SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}

export function Example() {
  return (
    <div className="flex flex-wrap gap-2 w-full">
      <Nav />
      <Nav collapsed />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSidebar, OcSidebarMenu, OcSidebarMenuButton, OcSidebarMeta, OcWebicon } from '@birdycom/omniaui-vue'

const items = [
  { href: '/', icon: 'mdi:view-dashboard-outline', label: 'Dashboard' },
  { href: '/routes', icon: 'mdi:map-marker-path', label: 'Routes' },
  { href: '/teams', icon: 'mdi:account-group-outline', label: 'Teams' },
  { href: '/settings', icon: 'mdi:cog-outline', label: 'Settings' },
]
</script>

<template>
  <div class="flex flex-wrap gap-2 w-full">
    <OcSidebar
      v-for="collapsed in [false, true]"
      :key="String(collapsed)"
      :collapsed="collapsed"
      :label="collapsed ? 'Main navigation, collapsed' : 'Main navigation'"
      class="oc-sidebar--h-19"
    >
      <OcSidebarMenu>
        <li v-for="(item, i) in items" :key="item.href">
          <OcSidebarMenuButton :href="item.href" :current="i === 0">
            <template #icon><OcWebicon :name="item.icon" bare class="oc-sidebar-menu-icon" /></template>
            {{ item.label }}
          </OcSidebarMenuButton>
        </li>
      </OcSidebarMenu>
      <template #footer><OcSidebarMeta brand="App 1" version="2.4.0" copyright="© 2026 Company 1" /></template>
    </OcSidebar>
  </div>
</template>
```

Blade:

```blade
@php($items = ['/' => ['mdi:view-dashboard-outline', 'Dashboard'], '/routes' => ['mdi:map-marker-path', 'Routes'], '/teams' => ['mdi:account-group-outline', 'Teams'], '/settings' => ['mdi:cog-outline', 'Settings']])
<div class="flex flex-wrap gap-2 w-full">
    @foreach ([false, true] as $collapsed)
        <x-oc::sidebar :collapsed="$collapsed" :label="$collapsed ? 'Main navigation, collapsed' : 'Main navigation'" class="oc-sidebar--h-19">
            <x-oc::sidebar.group>
                @foreach ($items as $href => [$icon, $label])
                    <x-oc::sidebar.item :href="$href" :current="$loop->first"><x-slot:icon><x-oc::webicon :name="$icon" bare class="oc-sidebar-menu-icon" /></x-slot:icon>{{ $label }}</x-oc::sidebar.item>
                @endforeach
            </x-oc::sidebar.group>
            <x-slot:footer><x-oc::sidebar.meta brand="App 1" :version="config('app.version', '2.4.0')" copyright="© 2026 Company 1" /></x-slot:footer>
        </x-oc::sidebar>
    @endforeach
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CollapsibleSidebar extends Component
{
    public bool $collapsed = false;

    public function toggle(): void
    {
        $this->collapsed = ! $this->collapsed;
    }

    public function render()
    {
        return view('livewire.collapsible-sidebar');
    }
}

{{-- resources/views/livewire/collapsible-sidebar.blade.php --}}
<div>
    <x-oc::sidebar :collapsed="$collapsed" label="Main navigation">
        <x-oc::sidebar.group>
            <x-oc::sidebar.item href="/" current><x-slot:icon><x-oc::webicon name="mdi:home-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Dashboard</x-oc::sidebar.item>
            <x-oc::sidebar.item href="/customers"><x-slot:icon><x-oc::webicon name="mdi:account-outline" bare class="oc-sidebar-menu-icon" /></x-slot:icon>Customers</x-oc::sidebar.item>
        </x-oc::sidebar.group>
        <x-slot:footer>
            <x-oc::sidebar.meta brand="App 1" :version="config('app.version', '2.4.0')" copyright="© 2026 Company 1" />
        </x-slot:footer>
    </x-oc::sidebar>
    <x-oc::button variant="ghost" size="sm" wire:click="toggle">{{ $collapsed ? 'Expand' : 'Collapse' }}</x-oc::button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:account-group-outline mdi:cog-outline mdi:map-marker-path mdi:view-dashboard-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-2 w-full">
    <aside class="oc-sidebar oc-sidebar--h-19" aria-label="Main navigation">
      <div class="oc-sidebar-content">
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" tabindex="0" aria-current="page"><span class="oc-sidebar-menu-icon">${my_app.icons.webicon("mdi:view-dashboard-outline")}</span><span class="oc-sidebar-menu-label">Dashboard</span></a></li>
          <li><a class="oc-sidebar-menu-button" tabindex="0"><span class="oc-sidebar-menu-icon">${my_app.icons.webicon("mdi:map-marker-path")}</span><span class="oc-sidebar-menu-label">Routes</span></a></li>
          <li><a class="oc-sidebar-menu-button" tabindex="0"><span class="oc-sidebar-menu-icon">${my_app.icons.webicon("mdi:account-group-outline")}</span><span class="oc-sidebar-menu-label">Teams</span></a></li>
          <li><a class="oc-sidebar-menu-button" tabindex="0"><span class="oc-sidebar-menu-icon">${my_app.icons.webicon("mdi:cog-outline")}</span><span class="oc-sidebar-menu-label">Settings</span></a></li>
        </ul>
      </div>
      <div class="oc-sidebar-footer">
        <div class="oc-sidebar-meta oc-tooltip oc-tooltip--right" data-tooltip="App 1 2.4.0 &middot; &copy; 2026 Company 1" tabindex="0">
          <span class="oc-sidebar-meta__brand">App 1</span>
          <span class="oc-sidebar-meta__version">2.4.0</span>
          <span class="oc-sidebar-meta__copy">&copy; 2026 Company 1</span>
        </div>
      </div>
    </aside>
    <aside class="oc-sidebar oc-sidebar--collapsed oc-sidebar--h-19" aria-label="Main navigation, collapsed">
      <div class="oc-sidebar-content">
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button" tabindex="0" aria-current="page"><span class="oc-sidebar-menu-icon">${my_app.icons.webicon("mdi:view-dashboard-outline")}</span><span class="oc-sidebar-menu-label">Dashboard</span></a></li>
          <li><a class="oc-sidebar-menu-button" tabindex="0"><span class="oc-sidebar-menu-icon">${my_app.icons.webicon("mdi:map-marker-path")}</span><span class="oc-sidebar-menu-label">Routes</span></a></li>
          <li><a class="oc-sidebar-menu-button" tabindex="0"><span class="oc-sidebar-menu-icon">${my_app.icons.webicon("mdi:account-group-outline")}</span><span class="oc-sidebar-menu-label">Teams</span></a></li>
          <li><a class="oc-sidebar-menu-button" tabindex="0"><span class="oc-sidebar-menu-icon">${my_app.icons.webicon("mdi:cog-outline")}</span><span class="oc-sidebar-menu-label">Settings</span></a></li>
        </ul>
      </div>
      <div class="oc-sidebar-footer">
        <div class="oc-sidebar-meta oc-tooltip oc-tooltip--right" data-tooltip="App 1 2.4.0 &middot; &copy; 2026 Company 1" tabindex="0">
          <span class="oc-sidebar-meta__brand">App 1</span>
          <span class="oc-sidebar-meta__version">2.4.0</span>
          <span class="oc-sidebar-meta__copy">&copy; 2026 Company 1</span>
        </div>
      </div>
    </aside>
    </div>
    """
}
```

### Meta line on two lines, and collapsed in your own rail

`.oc-sidebar-meta--wrap` is for a narrow rail: brand and version on the first line, the copyright whole on a second line (no dot, no "…", and no tooltip because everything is visible). `.oc-sidebar-meta--collapsed` gives the collapsed look (only the version, the whole line as a tooltip) in a rail that is not an `.oc-sidebar`; set it from your own state or media query. Hover the version on the right or Tab to it.

#### Sidebar - meta line wrapped and collapsed

HTML:

```html
<div class="gap-1 flex align-items-flex-start">
  <div class="round-theme border border-solid border-border pv-0.7 ph-0.5 flex inline-size-11 flex-column justify-flex-end block-size-9 bg-surface">
    <div class="oc-sidebar-meta oc-sidebar-meta--wrap oc-tooltip oc-tooltip--right" data-tooltip="App 1 2.4.0 &middot; &copy; 2026 Company 1" tabindex="0">
      <span class="oc-sidebar-meta__brand">App 1</span>
      <span class="oc-sidebar-meta__version">2.4.0</span>
      <span class="oc-sidebar-meta__copy">&copy; 2026 Company 1</span>
    </div>
  </div>
  <div class="round-theme border border-solid border-border pv-0.7 ph-0.5 flex flex-column justify-flex-end block-size-9 inline-size-3.5 bg-surface">
    <div class="oc-sidebar-meta oc-sidebar-meta--collapsed oc-tooltip oc-tooltip--right" data-tooltip="App 1 2.4.0 &middot; &copy; 2026 Company 1" tabindex="0">
      <span class="oc-sidebar-meta__brand">App 1</span>
      <span class="oc-sidebar-meta__version">2.4.0</span>
      <span class="oc-sidebar-meta__copy">&copy; 2026 Company 1</span>
    </div>
  </div>
</div>
```

React:

```tsx
import { SidebarMeta } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-1 flex align-items-flex-start">
      <div className="round-theme border border-solid border-border pv-0.7 ph-0.5 flex inline-size-11 flex-column justify-flex-end block-size-9 bg-surface">
        <SidebarMeta wrap brand="App 1" version="2.4.0" copyright="© 2026 Company 1" />
      </div>
      <div className="round-theme border border-solid border-border pv-0.7 ph-0.5 flex flex-column justify-flex-end block-size-9 inline-size-3.5 bg-surface">
        <SidebarMeta collapsed brand="App 1" version="2.4.0" copyright="© 2026 Company 1" />
      </div>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSidebarMeta } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="gap-1 flex align-items-flex-start">
    <div class="round-theme border border-solid border-border pv-0.7 ph-0.5 flex inline-size-11 flex-column justify-flex-end block-size-9 bg-surface">
      <OcSidebarMeta wrap brand="App 1" version="2.4.0" copyright="© 2026 Company 1" />
    </div>
    <div class="round-theme border border-solid border-border pv-0.7 ph-0.5 flex flex-column justify-flex-end block-size-9 inline-size-3.5 bg-surface">
      <OcSidebarMeta collapsed brand="App 1" version="2.4.0" copyright="© 2026 Company 1" />
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 flex align-items-flex-start">
    <div class="round-theme border border-solid border-border pv-0.7 ph-0.5 flex inline-size-11 flex-column justify-flex-end block-size-9 bg-surface">
        <x-oc::sidebar.meta wrap brand="App 1" :version="config('app.version', '2.4.0')" copyright="© 2026 Company 1" />
    </div>
    <div class="round-theme border border-solid border-border pv-0.7 ph-0.5 flex flex-column justify-flex-end block-size-9 inline-size-3.5 bg-surface">
        <x-oc::sidebar.meta collapsed brand="App 1" :version="config('app.version', '2.4.0')" copyright="© 2026 Company 1" />
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SidebarMetaLines extends Component
{
    public string $brand = 'App 1';

    public string $version = '2.4.0';

    public function render()
    {
        return view('livewire.sidebar-meta-lines');
    }
}

{{-- resources/views/livewire/sidebar-meta-lines.blade.php --}}
<div class="gap-1 grid">
    <x-oc::sidebar.meta wrap :brand="$brand" :version="$version" copyright="© 2026 Company 1" />
    <x-oc::sidebar.meta collapsed :brand="$brand" :version="$version" copyright="© 2026 Company 1" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 flex align-items-flex-start">
      <div class="round-theme border border-solid border-border pv-0.7 ph-0.5 flex inline-size-11 flex-column justify-flex-end block-size-9 bg-surface">
        <div class="oc-sidebar-meta oc-sidebar-meta--wrap oc-tooltip oc-tooltip--right" data-tooltip="App 1 2.4.0 &middot; &copy; 2026 Company 1" tabindex="0">
          <span class="oc-sidebar-meta__brand">App 1</span>
          <span class="oc-sidebar-meta__version">2.4.0</span>
          <span class="oc-sidebar-meta__copy">&copy; 2026 Company 1</span>
        </div>
      </div>
      <div class="round-theme border border-solid border-border pv-0.7 ph-0.5 flex flex-column justify-flex-end block-size-9 inline-size-3.5 bg-surface">
        <div class="oc-sidebar-meta oc-sidebar-meta--collapsed oc-tooltip oc-tooltip--right" data-tooltip="App 1 2.4.0 &middot; &copy; 2026 Company 1" tabindex="0">
          <span class="oc-sidebar-meta__brand">App 1</span>
          <span class="oc-sidebar-meta__version">2.4.0</span>
          <span class="oc-sidebar-meta__copy">&copy; 2026 Company 1</span>
        </div>
      </div>
    </div>
    """
}
```

### Provider, trigger, rail and inset

An app shell in one piece: `.oc-sidebar-provider` holds the state (expanded or collapsed) for the sidebar, a menu button in the page header (`.oc-sidebar-trigger`), a thin rail on the sidebar edge (`.oc-sidebar-rail`) and the page next to it (`.oc-sidebar-inset`). Ctrl/Cmd + B toggles it, `persist` remembers the choice (localStorage, or a cookie the server can read for the first paint), and below 768px the sidebar opens over the page and starts closed (Escape or a click outside closes it). `.oc-sidebar-menu-action` is a small button on the right of an item, optionally only on hover. React and Vue hold the state themselves (`SidebarProvider`, `useSidebar()`); plain HTML and Blade use `sidebar.js` (`npx omniaui copy-js sidebar`). A sidebar inside a provider follows it; its own `collapsed` still wins, and the checkbox toggle of the app shell block keeps working.

#### Sidebar - provider, trigger, rail and inset

HTML:

```html
<!-- Load sidebar.js once: <script type="module" src="/js/oc-sidebar.js"></script> -->
<div class="oc-sidebar-provider round-theme border border-solid border-border overflow-hidden oc-sidebar-provider--h-24" data-oc-sidebar-provider data-oc-persist="docs-demo">
  <aside class="oc-sidebar" aria-label="Main navigation">
    <div class="oc-sidebar-header">
      <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
        <svg class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3"/></svg>
        <span class="oc-sidebar-menu-label"><strong>Company 1</strong></span>
      </a>
    </div>
    <div class="oc-sidebar-content">
      <div class="oc-sidebar-group">
        <div class="oc-sidebar-group-label">Platform</div>
        <ul class="oc-sidebar-menu">
          <li><a class="oc-sidebar-menu-button oc-tooltip oc-tooltip--right" data-tooltip="Dashboard" href="#" aria-current="page"><svg class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 3v6h8V3m-8 18h8V11h-8M3 21h8v-6H3m0-2h8V3H3z"/></svg><span class="oc-sidebar-menu-label">Dashboard</span></a></li>
          <li>
            <a class="oc-sidebar-menu-button oc-tooltip oc-tooltip--right" data-tooltip="Projects" href="#"><svg class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg><span class="oc-sidebar-menu-label">Projects</span></a>
            <button class="oc-sidebar-menu-action oc-sidebar-menu-action--hover oc-tooltip oc-tooltip--bottom" type="button" aria-label="New project" data-tooltip="New project"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg></button>
          </li>
          <li><a class="oc-sidebar-menu-button oc-tooltip oc-tooltip--right" data-tooltip="Inbox" href="#"><svg class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 15h-4a3 3 0 0 1-3 3a3 3 0 0 1-3-3H5V5h14m0-2H5c-1.11 0-2 .9-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2"/></svg><span class="oc-sidebar-menu-label">Inbox</span><span class="oc-sidebar-menu-badge">4</span></a></li>
        </ul>
      </div>
    </div>
  </aside>
  <button class="oc-sidebar-rail" type="button" tabindex="-1" aria-label="Toggle sidebar" data-oc-sidebar-rail></button>
  <main class="oc-sidebar-inset">
    <div class="gap-0.5 pv-0.5 ph-0.7 flex align-items-center border-be-1 border-b-solid border-b-border">
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-sidebar-trigger oc-tooltip oc-tooltip--bottom" type="button" aria-label="Toggle sidebar" data-tooltip="Toggle sidebar" aria-expanded="true" data-oc-sidebar-trigger><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg></button>
      <strong>Dashboard</strong>
    </div>
    <div class="p-1">
      <p>Click the menu button, the edge of the sidebar or press <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>B</kbd>. The choice is remembered (reload the page). On a phone the sidebar opens over the page.</p>
    </div>
  </main>
</div>
```

React:

```tsx
import {
  Sidebar,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  Webicon,
} from "@birdycom/omniaui-react";

export function Example() {
  // persist: remembered in localStorage (storage="cookie": readable by the server). Below 768px it opens over the page.
  return (
    <SidebarProvider persist="app" className="block-size-24">
      <Sidebar
        aria-label="Main navigation"
        header={<SidebarMenuButton href="/" size="lg" icon={<Webicon name="mdi:home-outline" className="oc-sidebar-menu-icon" />}><strong>Company 1</strong></SidebarMenuButton>}
      >
        <SidebarGroup label="Platform">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/" current icon={<Webicon name="mdi:view-dashboard-outline" className="oc-sidebar-menu-icon" />}>Dashboard</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/projects" icon={<Webicon name="mdi:folder-outline" className="oc-sidebar-menu-icon" />}>Projects</SidebarMenuButton>
              <SidebarMenuAction label="New project" icon="mdi:plus" showOnHover />
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/inbox" badge={4} icon={<Webicon name="mdi:inbox-outline" className="oc-sidebar-menu-icon" />}>Inbox</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </Sidebar>
      <SidebarRail />
      <SidebarInset>
        <div className="gap-0.5 pv-0.5 ph-0.7 flex align-items-center border-be-1 border-b-solid border-b-border">
          <SidebarTrigger />
          <strong>Dashboard</strong>
        </div>
        <div className="p-1">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import {
  OcSidebar,
  OcSidebarGroup,
  OcSidebarInset,
  OcSidebarMenu,
  OcSidebarMenuAction,
  OcSidebarMenuButton,
  OcSidebarProvider,
  OcSidebarRail,
  OcSidebarTrigger,
  OcWebicon,
} from '@birdycom/omniaui-vue'
</script>

<template>
  <!-- persist: remembered in localStorage (storage="cookie": readable by the server). Below 768px it opens over the page. -->
  <OcSidebarProvider persist="app" class="oc-sidebar-provider--h-24">
    <OcSidebar label="Main navigation">
      <template #header>
        <OcSidebarMenuButton href="/" large><template #icon><OcWebicon name="mdi:home-outline" class="oc-sidebar-menu-icon" /></template><strong>Company 1</strong></OcSidebarMenuButton>
      </template>
      <OcSidebarGroup label="Platform">
        <OcSidebarMenu>
          <li><OcSidebarMenuButton href="/" current><template #icon><OcWebicon name="mdi:view-dashboard-outline" class="oc-sidebar-menu-icon" /></template>Dashboard</OcSidebarMenuButton></li>
          <li>
            <OcSidebarMenuButton href="/projects"><template #icon><OcWebicon name="mdi:folder-outline" class="oc-sidebar-menu-icon" /></template>Projects</OcSidebarMenuButton>
            <OcSidebarMenuAction label="New project" icon="mdi:plus" show-on-hover />
          </li>
          <li><OcSidebarMenuButton href="/inbox" :badge="4"><template #icon><OcWebicon name="mdi:inbox-outline" class="oc-sidebar-menu-icon" /></template>Inbox</OcSidebarMenuButton></li>
        </OcSidebarMenu>
      </OcSidebarGroup>
    </OcSidebar>
    <OcSidebarRail />
    <OcSidebarInset>
      <div class="gap-0.5 pv-0.5 ph-0.7 flex align-items-center border-be-1 border-b-solid border-b-border">
        <OcSidebarTrigger />
        <strong>Dashboard</strong>
      </div>
      <div class="p-1">Page content</div>
    </OcSidebarInset>
  </OcSidebarProvider>
</template>
```

Blade:

```blade
{{-- Load sidebar.js once (npx omniaui copy-js sidebar): <script type="module" src="/js/oc-sidebar.js"></script> --}}
<x-oc::sidebar.provider persist="app" class="oc-sidebar-provider--h-24">
    <x-oc::sidebar label="Main navigation">
        <x-slot:header>
            <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="/"><x-oc::webicon name="mdi:home-outline" class="oc-sidebar-menu-icon" /><span class="oc-sidebar-menu-label"><strong>Company 1</strong></span></a>
        </x-slot:header>
        <x-oc::sidebar.group label="Platform">
            <x-oc::sidebar.item href="/" current><x-slot:icon><x-oc::webicon name="mdi:view-dashboard-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>Dashboard</x-oc::sidebar.item>
            <x-oc::sidebar.item href="/projects">
                <x-slot:icon><x-oc::webicon name="mdi:folder-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                Projects
                <x-slot:action><x-oc::sidebar.menu-action label="New project" icon="mdi:plus" show-on-hover /></x-slot:action>
            </x-oc::sidebar.item>
            <x-oc::sidebar.item href="/inbox" badge="4"><x-slot:icon><x-oc::webicon name="mdi:inbox-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>Inbox</x-oc::sidebar.item>
        </x-oc::sidebar.group>
    </x-oc::sidebar>
    <x-oc::sidebar.rail />
    <x-oc::sidebar.inset>
        <div class="gap-0.5 pv-0.5 ph-0.7 flex align-items-center border-be-1 border-b-solid border-b-border">
            <x-oc::sidebar.trigger />
            <strong>Dashboard</strong>
        </div>
        <div class="p-1">Page content</div>
    </x-oc::sidebar.inset>
</x-oc::sidebar.provider>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

// The sidebar state lives in the browser (sidebar.js). With storage="cookie" the server reads it for the first paint
// (add 'oc-sidebar-app' to the encryptCookies(except: …) list in bootstrap/app.php: the browser writes it unencrypted).
class AppShell extends Component
{
    public bool $collapsed = false;

    public function mount(): void
    {
        $this->collapsed = request()->cookie('oc-sidebar-app') === '1';
    }

    public function render()
    {
        return view('livewire.app-shell');
    }
}

{{-- resources/views/livewire/app-shell.blade.php --}}
<div>
    {{-- wire:ignore: Livewire updates the page, sidebar.js keeps the sidebar state --}}
    <x-oc::sidebar.provider :collapsed="$collapsed" persist="app" storage="cookie" class="oc-sidebar-provider--h-24" wire:ignore>
        <x-oc::sidebar label="Main navigation" :collapsed="$collapsed">
            <x-oc::sidebar.group label="Platform">
                <x-oc::sidebar.item href="/" current><x-slot:icon><x-oc::webicon name="mdi:view-dashboard-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>Dashboard</x-oc::sidebar.item>
                <x-oc::sidebar.item href="/projects">
                    <x-slot:icon><x-oc::webicon name="mdi:folder-outline" class="oc-sidebar-menu-icon" /></x-slot:icon>
                    Projects
                    <x-slot:action><x-oc::sidebar.menu-action label="New project" icon="mdi:plus" show-on-hover /></x-slot:action>
                </x-oc::sidebar.item>
            </x-oc::sidebar.group>
        </x-oc::sidebar>
        <x-oc::sidebar.rail />
        <x-oc::sidebar.inset>
            <div class="gap-0.5 pv-0.5 ph-0.7 flex align-items-center">
                <x-oc::sidebar.trigger :expanded="! $collapsed" />
                <strong>Dashboard</strong>
            </div>
        </x-oc::sidebar.inset>
    </x-oc::sidebar.provider>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Load sidebar.js once: <script type="module" src="/js/oc-sidebar.js"></script> -->
    <div class="oc-sidebar-provider round-theme border border-solid border-border overflow-hidden oc-sidebar-provider--h-24" data-oc-sidebar-provider data-oc-persist="docs-demo">
      <aside class="oc-sidebar" aria-label="Main navigation">
        <div class="oc-sidebar-header">
          <a class="oc-sidebar-menu-button oc-sidebar-menu-button--lg" href="#">
            <svg class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3"/></svg>
            <span class="oc-sidebar-menu-label"><strong>Company 1</strong></span>
          </a>
        </div>
        <div class="oc-sidebar-content">
          <div class="oc-sidebar-group">
            <div class="oc-sidebar-group-label">Platform</div>
            <ul class="oc-sidebar-menu">
              <li><a class="oc-sidebar-menu-button oc-tooltip oc-tooltip--right" data-tooltip="Dashboard" href="#" aria-current="page"><svg class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 3v6h8V3m-8 18h8V11h-8M3 21h8v-6H3m0-2h8V3H3z"/></svg><span class="oc-sidebar-menu-label">Dashboard</span></a></li>
              <li>
                <a class="oc-sidebar-menu-button oc-tooltip oc-tooltip--right" data-tooltip="Projects" href="#"><svg class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 18H4V8h16m0-2h-8l-2-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2"/></svg><span class="oc-sidebar-menu-label">Projects</span></a>
                <button class="oc-sidebar-menu-action oc-sidebar-menu-action--hover oc-tooltip oc-tooltip--bottom" type="button" aria-label="New project" data-tooltip="New project"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg></button>
              </li>
              <li><a class="oc-sidebar-menu-button oc-tooltip oc-tooltip--right" data-tooltip="Inbox" href="#"><svg class="oc-sidebar-menu-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 15h-4a3 3 0 0 1-3 3a3 3 0 0 1-3-3H5V5h14m0-2H5c-1.11 0-2 .9-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2"/></svg><span class="oc-sidebar-menu-label">Inbox</span><span class="oc-sidebar-menu-badge">4</span></a></li>
            </ul>
          </div>
        </div>
      </aside>
      <button class="oc-sidebar-rail" type="button" tabindex="-1" aria-label="Toggle sidebar" data-oc-sidebar-rail></button>
      <main class="oc-sidebar-inset">
        <div class="gap-0.5 pv-0.5 ph-0.7 flex align-items-center border-be-1 border-b-solid border-b-border">
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-sidebar-trigger oc-tooltip oc-tooltip--bottom" type="button" aria-label="Toggle sidebar" data-tooltip="Toggle sidebar" aria-expanded="true" data-oc-sidebar-trigger><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg></button>
          <strong>Dashboard</strong>
        </div>
        <div class="p-1">
          <p>Click the menu button, the edge of the sidebar or press <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>B</kbd>. The choice is remembered (reload the page). On a phone the sidebar opens over the page.</p>
        </div>
      </main>
    </div>
    """
}
```

### OmniaCSS docs sidebar

The sidebar of this documentation. It is generated at build time from `public/data/oc-*-nav.json` and uses exactly this component. Snippet: `packages/ui/snippets/sidebar-docs.html`.

#### Docs sidebar

HTML:

```html
<nav class="oc-sidebar oc-sidebar--docs" aria-label="OmniaCSS Docs">
  <h2 class="oc-sidebar-title">OmniaCSS Docs</h2>
  <p class="oc-sidebar-group-label">Getting started</p>
  <ul class="oc-sidebar-menu">
    <li><a class="oc-sidebar-menu-button" href="#">Introduction</a></li>
    <li><a class="oc-sidebar-menu-button" href="#">Installation</a></li>
  </ul>
  <p class="oc-sidebar-group-label">Layout</p>
  <ul class="oc-sidebar-menu">
    <li>
      <a class="oc-sidebar-menu-button is-active" href="#">Flexbox</a>
      <ul class="oc-sidebar-menu-sub">
        <li><a class="oc-sidebar-menu-button" aria-current="page" href="#">Flex direction</a></li>
        <li><a class="oc-sidebar-menu-button" href="#">Flex wrap</a></li>
        <li><a class="oc-sidebar-menu-button" href="#">Gap</a></li>
      </ul>
    </li>
    <li><a class="oc-sidebar-menu-button" href="#">Grid</a></li>
    <li><a class="oc-sidebar-menu-button" href="#">Container queries</a></li>
  </ul>
</nav>
```

React:

```tsx
import { Sidebar, SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Sidebar variant="docs" title="OmniaCSS Docs" aria-label="OmniaCSS Docs">
      <SidebarGroup label="Getting started">
        <SidebarMenu>
          <SidebarMenuItem><SidebarMenuButton href="/docs/introduction">Introduction</SidebarMenuButton></SidebarMenuItem>
          <SidebarMenuItem><SidebarMenuButton href="/docs/installation">Installation</SidebarMenuButton></SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
      <SidebarGroup label="Layout">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/docs/flexbox" active>Flexbox</SidebarMenuButton>
            <SidebarMenu sub>
              <SidebarMenuItem><SidebarMenuButton href="/docs/flex-direction" current>Flex direction</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton href="/docs/flex-wrap">Flex wrap</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton href="/docs/gap">Gap</SidebarMenuButton></SidebarMenuItem>
            </SidebarMenu>
          </SidebarMenuItem>
          <SidebarMenuItem><SidebarMenuButton href="/docs/grid">Grid</SidebarMenuButton></SidebarMenuItem>
          <SidebarMenuItem><SidebarMenuButton href="/docs/container-queries">Container queries</SidebarMenuButton></SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </Sidebar>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSidebar, OcSidebarGroup, OcSidebarMenu, OcSidebarMenuButton } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcSidebar variant="docs" title="OmniaCSS Docs" label="OmniaCSS Docs">
    <OcSidebarGroup label="Getting started">
      <OcSidebarMenu>
        <li><OcSidebarMenuButton href="/docs/introduction">Introduction</OcSidebarMenuButton></li>
        <li><OcSidebarMenuButton href="/docs/installation">Installation</OcSidebarMenuButton></li>
      </OcSidebarMenu>
    </OcSidebarGroup>
    <OcSidebarGroup label="Layout">
      <OcSidebarMenu>
        <li>
          <OcSidebarMenuButton href="/docs/flexbox" active>Flexbox</OcSidebarMenuButton>
          <OcSidebarMenu sub>
            <li><OcSidebarMenuButton href="/docs/flex-direction" current>Flex direction</OcSidebarMenuButton></li>
            <li><OcSidebarMenuButton href="/docs/flex-wrap">Flex wrap</OcSidebarMenuButton></li>
            <li><OcSidebarMenuButton href="/docs/gap">Gap</OcSidebarMenuButton></li>
          </OcSidebarMenu>
        </li>
        <li><OcSidebarMenuButton href="/docs/grid">Grid</OcSidebarMenuButton></li>
        <li><OcSidebarMenuButton href="/docs/container-queries">Container queries</OcSidebarMenuButton></li>
      </OcSidebarMenu>
    </OcSidebarGroup>
  </OcSidebar>
</template>
```

Blade:

```blade
@php($docs = [
    'Getting started' => ['Introduction' => '/docs/introduction', 'Installation' => '/docs/installation'],
    'Layout' => ['Flexbox' => ['/docs/flexbox', ['Flex direction' => '/docs/flex-direction', 'Flex wrap' => '/docs/flex-wrap', 'Gap' => '/docs/gap']], 'Grid' => '/docs/grid', 'Container queries' => '/docs/container-queries'],
])
<x-oc::sidebar variant="docs" title="OmniaCSS Docs" label="OmniaCSS Docs">
    @foreach ($docs as $group => $pages)
        <x-oc::sidebar.group :label="$group">
            @foreach ($pages as $label => $page)
                @php([$href, $sub] = is_array($page) ? $page : [$page, []])
                <x-oc::sidebar.item :href="$href" :current="request()->is(ltrim($href, '/'))" :active="collect($sub)->contains(fn ($u) => request()->is(ltrim($u, '/')))">
                    {{ $label }}
                    <x-slot:sub>
                        @foreach ($sub as $subLabel => $subHref)
                            <x-oc::sidebar.item :href="$subHref" :current="request()->is(ltrim($subHref, '/'))">{{ $subLabel }}</x-oc::sidebar.item>
                        @endforeach
                    </x-slot:sub>
                </x-oc::sidebar.item>
            @endforeach
        </x-oc::sidebar.group>
    @endforeach
</x-oc::sidebar>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DocsNavigation extends Component
{
    /** @var array<string, array<string, string|array{0: string, 1: array<string, string>}>> */
    public array $docs = [
        'Getting started' => ['Introduction' => '/docs/introduction', 'Installation' => '/docs/installation'],
        'Layout' => ['Flexbox' => ['/docs/flexbox', ['Flex direction' => '/docs/flex-direction', 'Flex wrap' => '/docs/flex-wrap', 'Gap' => '/docs/gap']], 'Grid' => '/docs/grid', 'Container queries' => '/docs/container-queries'],
    ];

    public string $current = '/docs/flex-direction';

    public function render()
    {
        return view('livewire.docs-navigation');
    }
}

{{-- resources/views/livewire/docs-navigation.blade.php --}}
<div>
    <x-oc::sidebar variant="docs" title="OmniaCSS Docs" label="OmniaCSS Docs">
        @foreach ($docs as $group => $pages)
            <x-oc::sidebar.group :label="$group">
                @foreach ($pages as $label => $page)
                    @php([$href, $sub] = is_array($page) ? $page : [$page, []])
                    <x-oc::sidebar.item :href="$href" :current="$current === $href" :active="collect($sub)->contains(fn ($u) => $current === $u)">
                        {{ $label }}
                        <x-slot:sub>
                            @foreach ($sub as $subLabel => $subHref)
                                <x-oc::sidebar.item :href="$subHref" :current="$current === $subHref">{{ $subLabel }}</x-oc::sidebar.item>
                            @endforeach
                        </x-slot:sub>
                    </x-oc::sidebar.item>
                @endforeach
            </x-oc::sidebar.group>
        @endforeach
    </x-oc::sidebar>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-sidebar oc-sidebar--docs" aria-label="OmniaCSS Docs">
      <h2 class="oc-sidebar-title">OmniaCSS Docs</h2>
      <p class="oc-sidebar-group-label">Getting started</p>
      <ul class="oc-sidebar-menu">
        <li><a class="oc-sidebar-menu-button" href="#">Introduction</a></li>
        <li><a class="oc-sidebar-menu-button" href="#">Installation</a></li>
      </ul>
      <p class="oc-sidebar-group-label">Layout</p>
      <ul class="oc-sidebar-menu">
        <li>
          <a class="oc-sidebar-menu-button is-active" href="#">Flexbox</a>
          <ul class="oc-sidebar-menu-sub">
            <li><a class="oc-sidebar-menu-button" aria-current="page" href="#">Flex direction</a></li>
            <li><a class="oc-sidebar-menu-button" href="#">Flex wrap</a></li>
            <li><a class="oc-sidebar-menu-button" href="#">Gap</a></li>
          </ul>
        </li>
        <li><a class="oc-sidebar-menu-button" href="#">Grid</a></li>
        <li><a class="oc-sidebar-menu-button" href="#">Container queries</a></li>
      </ul>
    </nav>
    """
}
```

### How it is built

- **Root**: a`<nav>`with`.oc-sidebar.oc-sidebar--docs`and an`aria-label`that names the section, so a screen reader announces "OmniaCSS Docs, navigation".
- **Title**:`.oc-sidebar-title`, one per sidebar (an`h2`in the page outline).
- **Groups**: each group is a`.oc-sidebar-group-label`(a short uppercase heading) followed by a`ul.oc-sidebar-menu`. Groups are plain siblings without a wrapper; the label is purely visual.
- **Items**:`a.oc-sidebar-menu-button`inside an`li`. Every item is a real link, so middle click, copy link and no-JavaScript all work.
- **Active page**:`aria-current="page"`on the link of the page you are on. A parent section that contains the current page gets`.is-active`(highlighted without announcing it as the current page). Do not put`aria-current="page"`on two links.
- **Sub items**: a nested`ul.oc-sidebar-menu-sub`directly after the parent link, with a dashed guide line and smaller text.
- **Components**:`<Sidebar variant="docs" title="…">`(React),`<OcSidebar variant="docs">`(Vue) and`<x-oc::sidebar variant="docs">`(Blade) render this markup. Groups, menus and buttons inside follow the variant: no wrappers, no label spans, no tooltips.`active`sets`.is-active`on a parent;`SidebarMenu sub`,`OcSidebarMenu sub`or the`sub`slot of`x-oc::sidebar.item`give the`ul.oc-sidebar-menu-sub`.
- **Collapsible groups**: for very long lists swap the parent link for`<details class="oc-sidebar-collapsible"><summary class="oc-sidebar-menu-button">`. No script needed; the open state is native.

### Scrolling behaviour

The component itself does not scroll. The docs shell gives the left column `height: 100%; overflow: auto`, so a long menu scrolls inside its own column while the header stays put. After navigating, the docs restore the scroll position of the menu (a few lines of script in the layout; the component does not depend on it).

### "On this page" companion

The right column of the docs uses the sibling component [Table of contents](./toc.md) (`.oc-toc`) with the same outlined look.

#### Table of contents

HTML:

```html
<nav class="oc-toc" aria-label="On this page">
  <p class="oc-toc-title">On This Page</p>
  <ul class="oc-toc-list">
    <li><a class="oc-toc-link" href="#overview" aria-current="true">Overview</a></li>
    <li class="oc-toc-item--sub"><a class="oc-toc-link" href="#anatomy">Anatomy</a></li>
    <li><a class="oc-toc-link" href="#reference">Reference</a></li>
  </ul>
</nav>
```

React:

```tsx
import { Toc } from "@birdycom/omniaui-react";

export function Example() {
  // The scroll-spy (toc.js) marks the section in view.
  return (
    <Toc
      title="On This Page"
      items={[
        { href: "#overview", label: "Overview", current: true },
        { href: "#anatomy", label: "Anatomy", sub: true },
        { href: "#reference", label: "Reference" },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcToc } from "@birdycom/omniaui-vue";

const items = [
  { href: "#overview", label: "Overview", current: true },
  { href: "#anatomy", label: "Anatomy", sub: true },
  { href: "#reference", label: "Reference" },
];
</script>

<template>
  <!-- The scroll-spy (toc.js) marks the section in view. -->
  <OcToc title="On This Page" :items="items" />
</template>
```

Blade:

```blade
{{-- Load toc.js (npx omniaui copy-js toc) and aria-current follows the section in view. --}}
<x-oc::toc title="On This Page" :items="[
    ['href' => '#overview', 'label' => 'Overview', 'current' => true],
    ['href' => '#anatomy', 'label' => 'Anatomy', 'sub' => true],
    ['href' => '#reference', 'label' => 'Reference'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PageToc extends Component
{
    /** @var list<array{id: string, label: string, sub: bool}> */
    public array $headings = [
        ['id' => 'overview', 'label' => 'Overview', 'sub' => false],
        ['id' => 'anatomy', 'label' => 'Anatomy', 'sub' => true],
        ['id' => 'reference', 'label' => 'Reference', 'sub' => false],
    ];

    public function items(): array
    {
        return array_map(fn ($h, $i) => ['href' => '#'.$h['id'], 'label' => $h['label'], 'sub' => $h['sub'], 'current' => $i === 0], $this->headings, array_keys($this->headings));
    }

    public function render()
    {
        return view('livewire.page-toc');
    }
}

{{-- resources/views/livewire/page-toc.blade.php --}}
<div>
    <x-oc::toc title="On This Page" :items="$this->items()" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <nav class="oc-toc" aria-label="On this page">
      <p class="oc-toc-title">On This Page</p>
      <ul class="oc-toc-list">
        <li><a class="oc-toc-link" href="#overview" aria-current="true">Overview</a></li>
        <li class="oc-toc-item--sub"><a class="oc-toc-link" href="#anatomy">Anatomy</a></li>
        <li><a class="oc-toc-link" href="#reference">Reference</a></li>
      </ul>
    </nav>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css` (app sidebar) and `packages/ui/src/docs-ui.css` (docs variant, table of contents). Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-sidebar` | Root (`aside`/`nav`). Modifiers: `--collapsed` (icon only), `--right`, `--floating`, `--docs` (documentation navigation). Width via `--oc-sidebar-width` / `--oc-sidebar-width-icon`. |
| `.oc-sidebar-title` | Heading of a docs sidebar |
| `.oc-sidebar-header / -footer` | Fixed top / bottom area (logo, workspace switcher / user) |
| `.oc-sidebar-content` | Scrolling middle area |
| `.oc-sidebar-meta` | Brand, version and copyright line for the footer (`__brand`, `__version`, `__copy`). Collapsed: only the version, the line as a tooltip (`oc-tooltip oc-tooltip--right` + `data-tooltip`, `tabindex="0"`). React `<SidebarMeta>`, Vue `<OcSidebarMeta>`, Blade `<x-oc::sidebar.meta>`. |
| `.oc-sidebar--overlay` | For a tablet (v0.17.0): open, it lies over the content (the layout keeps only the rail width, so the page does not move) and the rest of the page darkens. React `overlay` + `onCollapsedChange`, Vue `overlay` + `v-model:collapsed`: a click outside or Esc collapses it again. |
| `.oc-sidebar-menu-button.oc-tooltip.oc-tooltip--right[data-tooltip]` | Collapsed sidebar: the label as a tooltip on hover and keyboard focus, anchored to the button so the scrolling menu does not clip it (v0.17.0). React, Vue and Blade add it from the label; `tooltip={false}` turns it off. |
| `.oc-sidebar-meta--wrap` / `--collapsed` | Copyright on its own second line / the collapsed look outside a collapsed `.oc-sidebar`. Prop `wrap` / `collapsed`. |
| `.oc-sidebar-group` | Group of items; optional `.oc-sidebar-group-label` heading |
| `.oc-sidebar-separator` | Divider line |
| `.oc-sidebar-menu` | `ul` of items |
| `.oc-sidebar-menu-button` | Link or button of an item. State: `aria-current="page"` or `.is-active`; `aria-disabled="true"`. Modifier: `--lg`. |
| `.oc-sidebar-menu-icon` | 16px icon (inline SVG) |
| `.oc-sidebar-menu-label` | Label (hidden when collapsed) |
| `.oc-sidebar-menu-badge` | Count pill on the right |
| `.oc-sidebar-menu-sub` | Nested `ul` with a guide line |
| `details.oc-sidebar-collapsible` | Expandable item: `<summary class="oc-sidebar-menu-button">` + `.oc-sidebar-menu-sub` |
| `.oc-sidebar-provider` | Flex row around sidebar, rail and inset; `data-state="expanded\|collapsed"`. With `sidebar.js`: `[data-oc-sidebar-provider]`, `data-oc-persist` (key), `data-oc-storage="cookie"`, `data-oc-mobile-breakpoint` (768), `data-oc-shortcut` ("b", empty = none); fires `oc-sidebar-change` { collapsed, mobile } |
| `.oc-sidebar-trigger` / `[data-oc-sidebar-trigger]` | Menu button that toggles the sidebar; `aria-expanded` follows the state |
| `.oc-sidebar-rail` | 8px hit area on the sidebar edge (takes no width); put it right after the sidebar |
| `.oc-sidebar-inset` | The page next to the sidebar: the remaining width, `min-inline-size: 0` |
| `.oc-sidebar-menu-action` (`--hover`) | Small button on the right of a menu item (in the `li`, after the link); `--hover` shows it only on hover or focus. Hidden in the icon rail |
| `.oc-sidebar[data-module]` | The active row in the module colour (`--oc-module-soft`, icon in `--oc-module`); without a module colour the primary colour |

### App sidebar

Anatomy, from top to bottom. Markup is also available as the snippet `packages/ui/snippets/sidebar.html`.

1. **Header**(`.oc-sidebar-header`): logo or workspace switcher. Use`.oc-sidebar-menu-button--lg`for the taller brand row.
2. **Content**(`.oc-sidebar-content`): the only part that scrolls, so header and footer stay visible.
3. **Group**(`.oc-sidebar-group`+ optional`.oc-sidebar-group-label`): a labelled section. Separate groups with`.oc-sidebar-separator`.
4. **Menu item**(`.oc-sidebar-menu-button`): a link (or button) with an icon (`.oc-sidebar-menu-icon`), a label (`.oc-sidebar-menu-label`, hidden in the icon rail) and optionally a count (`.oc-sidebar-menu-badge`).
5. **Collapsible group**(`details.oc-sidebar-collapsible`): the`summary`is the parent item, the chevron comes from CSS, the children live in`.oc-sidebar-menu-sub`. Add`open`to start expanded.
6. **Footer**(`.oc-sidebar-footer`): user, plan or help link, for example with the[User](./user.md)component.

Icon-only mode: add `.oc-sidebar--collapsed` (labels, badges and sub menus are hidden, items are centered). Other modifiers: `--right` (border on the other side) and `--floating` (rounded, shadowed card). The width comes from `--oc-sidebar-width` and `--oc-sidebar-width-icon`, so you can resize it with one custom property.

### Accessibility, keyboard and responsive behaviour

- **Landmarks**: use`<nav>`(or`<aside>`with a label) and give each navigation its own`aria-label`("Main navigation", "On this page"), so landmark lists are distinguishable.
- **Current page**:`aria-current="page"`is both the accessibility state and the styling hook. Color is not the only cue: the active item is also bolder (app) or outlined (docs).
- **Keyboard**:Tab/Shift+Tabmove through links,Enterfollows a link,SpaceorEnteron a`summary`opens or closes a collapsible group. Focus is shown with a 2px ring in`--oc-ring`.
- **Disabled**:`aria-disabled="true"`dims the item and blocks pointer events; also remove the`href`so it cannot be reached by keyboard.
- **Themes**: all colors are`--oc-*`tokens (light and dark), nothing to configure.

### Collapse on mobile with CSS only

Hide the sidebar below a breakpoint and reveal it with a checkbox. The label is a normal button and the checkbox state is read with `:has()`. Without CSS support the sidebar simply stays visible, which is the safe fallback.

```html
<!-- 1. A checkbox before the layout, a label that toggles it -->
<input type="checkbox" id="nav-open" class="visually-hidden">
<label for="nav-open" class="oc-btn oc-btn--outline nav-burger">Menu</label>

<div class="docs-layout">
  <nav class="oc-sidebar oc-sidebar--docs" aria-label="Docs">...</nav>
  <main>...</main>
</div>

/* 2. Wide screens: two columns. Narrow screens: sidebar hidden until the checkbox is checked */
.docs-layout { display: grid; grid-template-columns: 16rem 1fr; gap: 1.5rem; }
.nav-burger { display: none; }
@media (max-width: 760px) {
  .docs-layout { grid-template-columns: 1fr; }
  .nav-burger { display: inline-flex; }
  .docs-layout .oc-sidebar { display: none; }
  body:has(#nav-open:checked) .docs-layout .oc-sidebar { display: flex; }
}
```

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Sidebar } from "@birdycom/omniaui-react";
<Sidebar />
<!-- Vue -->
import { OcSidebar } from "@birdycom/omniaui-vue";
<OcSidebar />
<!-- Laravel Blade -->
<x-oc::sidebar />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/sidebar.json` (also in the npm package).

### React

#### `<Sidebar>`

`<aside class="oc-sidebar">`: children go in the scrolling `oc-sidebar-content`.

| Prop | Type | Description |
| --- | --- | --- |
| `collapsed` | `boolean` | Icon-only mode. |
| `right` | `boolean` | Dock on the right. |
| `floating` | `boolean` | Floating card look. |
| `dark` | `boolean` | Dark panel that stays dark in the light theme (`--dark`). |
| `header` | `ReactNode` | Fixed top area (logo, workspace switcher). |
| `footer` | `ReactNode` | Fixed bottom area (user). |
| `overlay` | `boolean` | Open over the content instead of next to it (a tablet): the page darkens; a click outside or Escape collapses it. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | Called when the overlay asks to collapse (a click outside, Escape). |
| `variant` | `"app" \| "docs"` | app (default): the panel with header, scrolling content and footer. docs (0.17.0): the documentation navigation (`nav.oc-sidebar.oc-sidebar--docs`): an optional title, then groups of text links as plain siblings, no wrappers. |
| `title` | `ReactNode` | Docs variant: the heading on top (`h2.oc-sidebar-title`). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

#### `<SidebarMeta>`

`.oc-sidebar-meta` in `<Sidebar footer={…}>`.

| Prop | Type | Description |
| --- | --- | --- |
| `brand` | `string` |  |
| `version` | `string` |  |
| `copyright` | `string` | Copyright text, e.g. "© 2026 Company 1". |
| `wrap` | `boolean` | Two lines: brand + version, then the copyright (for a narrow rail). |
| `collapsed` | `boolean` | The collapsed look (only the version, the line as a tooltip) outside a collapsed `.oc-sidebar`. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "children">`.

### Vue

#### `<OcSidebar>`

Vertical navigation shell. Slots: header, default (scrolling content: OcSidebarGroup...), footer. Classes: .oc-sidebar(--collapsed/--right/--floating/--dark/--overlay), -header, -content, -footer. Compose with OcSidebarGroup, OcSidebarMenu, OcSidebarMenuButton, OcSidebarCollapsible, OcSidebarSeparator. overlay (0.17.0): open over the content (a tablet), the page darkens; a click outside or Escape emits update:collapsed (true), so v-model:collapsed closes it. variant="docs" (0.17.0): the documentation navigation, nav.oc-sidebar.oc-sidebar--docs with an optional title (h2.oc-sidebar-title, prop or #title slot) and groups of text links as plain siblings; OcSidebarGroup, OcSidebarMenu and OcSidebarMenuButton inside follow it (no wrappers, labels or tooltips). Inside an OcSidebarProvider (0.17.0) the sidebar follows the provider (collapsed, mobile overlay, closing); its own collapsed / overlay props win.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `collapsed` | `boolean` | `undefined` |  |
| `right` | `boolean` | — |  |
| `floating` | `boolean` | — |  |
| `dark` | `boolean` | — |  |
| `label` | `string` | — |  |
| `overlay` | `boolean` | `undefined` |  |
| `variant` | `'app' \| 'docs'` | — |  |
| `title` | `string` | — |  |

| Event | Arguments |
| --- | --- |
| `update:collapsed` | collapsed: boolean |

| Slot |
| --- |
| `title` |
| `default` |
| `header` |
| `footer` |

#### `<OcSidebarCollapsible>`

Expandable sidebar item (details). v-model:open. Slots: icon, label (or `label` prop), default (sub items as <li>).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Slot |
| --- |
| `icon` |
| `label` |
| `default` |

#### `<OcSidebarGroup>`

Group of sidebar items with an optional heading (`label`). In the docs sidebar: a p.oc-sidebar-group-label and the items, no wrapper.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcSidebarInset>`

The page next to the sidebar (0.17.0): main.oc-sidebar-inset takes the remaining width (min-inline-size 0).

| Slot |
| --- |
| `default` |

#### `<OcSidebarMenu>`

The <ul class="oc-sidebar-menu">; put <li> elements (each with an OcSidebarMenuButton or OcSidebarCollapsible) inside. sub (0.17.0): the nested ul.oc-sidebar-menu-sub under a parent link, as in the docs sidebar.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sub` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcSidebarMenuAction>`

A small button on the right of a sidebar menu item (more, add …) (0.17.0). Put it in the <li> next to the OcSidebarMenuButton. label: accessible name and tooltip; icon: webicon name (default "mdi:dots-vertical"); show-on-hover: only visible while the item is hovered or has focus.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` _required_ | `string` | — |  |
| `icon` | `string` | `'mdi:dots-vertical'` |  |
| `showOnHover` | `boolean` | `false` |  |

| Slot |
| --- |
| `default` |

#### `<OcSidebarMenuBadge>`

The count pill of a sidebar item (0.17.0), the same as the badge prop of OcSidebarMenuButton.

| Slot |
| --- |
| `default` |

#### `<OcSidebarMenuButton>`

Sidebar item: <a> with `href`, otherwise <button>. State: `current` (aria-current="page"), `disabled`. Slots: icon (inline svg with class oc-sidebar-menu-icon), default (label). `badge` shows a count pill. In a collapsed sidebar the label shows as a tooltip (`tooltip`, default: the text of the label; false: none). active (0.17.0): the section that holds the current page (.is-active). In the docs sidebar the text stands without a label span and without a tooltip.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — |  |
| `current` | `boolean` | — |  |
| `active` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `large` | `boolean` | — |  |
| `badge` | `string \| number` | — |  |
| `tooltip` | `string \| false` | — |  |

| Slot |
| --- |
| `icon` |
| `default` |

#### `<OcSidebarMenuSub>`

The nested list under a parent link (0.17.0), the same as <OcSidebarMenu sub>.

| Slot |
| --- |
| `default` |

#### `<OcSidebarMeta>`

Meta line for the footer of an app sidebar: brand, version, copyright. Collapsed: only the version, the line as tooltip. wrap: copyright on a second line; collapsed: the collapsed look outside a collapsed .oc-sidebar.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `string` | — |  |
| `version` | `string` | — |  |
| `copyright` | `string` | — |  |
| `wrap` | `boolean` | — |  |
| `collapsed` | `boolean` | — |  |

#### `<OcSidebarProvider>`

Holds the sidebar state (0.17.0) for OcSidebar, OcSidebarTrigger, OcSidebarRail and useSidebar(). An OcSidebar inside follows it unless it gets its own `collapsed`. v-model:collapsed (optional), default-collapsed, persist (true or a key: remember the desktop state), storage ("local" default or "cookie": oc-sidebar-<key>, readable by the server), mobile-breakpoint (px, default 768, 0 = never: below it the sidebar opens over the page and starts closed), shortcut (Ctrl/Cmd + key, default "b", false = none). Put OcSidebar, OcSidebarRail and OcSidebarInset inside.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `collapsed` | `boolean` | `undefined` |  |
| `defaultCollapsed` | `boolean` | `false` |  |
| `persist` | `string \| boolean` | `undefined` |  |
| `storage` | `'local' \| 'cookie'` | `'local'` |  |
| `mobileBreakpoint` | `number` | `768` |  |
| `shortcut` | `string \| false` | `'b'` |  |

| Event | Arguments |
| --- | --- |
| `update:collapsed` | collapsed: boolean |

| Slot |
| --- |
| `default` |

#### `<OcSidebarRail>`

A thin hit area on the sidebar edge that toggles it (0.17.0). Put it right after OcSidebar in OcSidebarProvider.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Toggle sidebar'` |  |

#### `<OcSidebarSeparator>`

Divider line between sidebar groups.

#### `<OcSidebarTrigger>`

Opens or collapses the sidebar of the OcSidebarProvider (0.17.0). label: accessible name (default "Toggle sidebar"); icon: webicon name (default "mdi:menu"); the default slot replaces the icon.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Toggle sidebar'` |  |
| `icon` | `string` | `'mdi:menu'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::sidebar>`

| Prop | Default |
| --- | --- |
| `label` | `'Main navigation'` |
| `collapsed` | `false` |
| `right` | `false` |
| `floating` | `false` |
| `dark` | `false` |
| `variant` | `'app'` |
| `title` | `null` |

#### `<x-oc::sidebar.group>`

| Prop | Default |
| --- | --- |
| `label` | `null` |
| `separator` | `false` |

#### `<x-oc::sidebar.inset>`

| Prop | Default |
| --- | --- |
| `as` | `'main'` |

#### `<x-oc::sidebar.item>`

| Prop | Default |
| --- | --- |
| `href` | `'#'` |
| `current` | `false` |
| `disabled` | `false` |
| `badge` | `null` |
| `tooltip` | `null` |
| `active` | `false` |

#### `<x-oc::sidebar.menu-action>`

| Prop | Default |
| --- | --- |
| `label` | — |
| `icon` | `'mdi:dots-vertical'` |
| `showOnHover` | `false` |

#### `<x-oc::sidebar.meta>`

| Prop | Default |
| --- | --- |
| `brand` | `null` |
| `version` | `null` |
| `copyright` | `null` |
| `wrap` | `false` |
| `collapsed` | `false` |

#### `<x-oc::sidebar.provider>`

| Prop | Default |
| --- | --- |
| `collapsed` | `false` |
| `persist` | `null` |
| `storage` | `'local'` |
| `mobileBreakpoint` | `768` |
| `shortcut` | `'b'` |

#### `<x-oc::sidebar.rail>`

| Prop | Default |
| --- | --- |
| `label` | `'Toggle sidebar'` |

#### `<x-oc::sidebar.trigger>`

| Prop | Default |
| --- | --- |
| `label` | `'Toggle sidebar'` |
| `icon` | `'mdi:menu'` |
| `expanded` | `true` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-sidebar-change` | sidebar |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`min-inline-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size) | ✓ 57 | ✓ 79 | ✓ 41 | ✓ 12.1 | ✓ 44 | ✓ 57 | ✓ 41 | ✓ 12.2 | ✓ 7.0 | ✓ 43 |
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
| `packages/ui/snippets/sidebar.html` | Copy-paste markup |
| `packages/react/src/components/Sidebar.tsx` / `packages/vue/src/components/OcSidebar.vue` | Wrappers |
| `resources/views/components/sidebar.blade.php` | Laravel: `<x-oc::sidebar>` |
