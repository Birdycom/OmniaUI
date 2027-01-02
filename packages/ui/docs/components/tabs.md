# Tabs

Source: https://omniaui.eu/ui/components/tabs (version 0.19.10)

Switch between panels without JavaScript. A hidden radio input in every tab holds the state and `:has()` shows the panel at the same position, so the browser handles clicks, keyboard (arrow keys) and form state. Line tabs by default, with pill and vertical variants. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/tabs.html`. Every tab set needs its own radio `name`.

#### Tabs

HTML:

```html
<div class="oc-tabset">
  <div class="oc-tab-list" role="tablist">
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-line" checked> Account</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-line"> Password</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-line"> Notifications</label>
  </div>
  <div class="oc-tab-panel">Make changes to your account here.</div>
  <div class="oc-tab-panel">Change your password here.</div>
  <div class="oc-tab-panel">Choose which e-mails you receive.</div>
</div>
```

React:

```tsx
import { Tabs } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Tabs
      name="oc-tabs-line"
      tabs={[
        { value: "account", label: "Account", content: "Make changes to your account here." },
        { value: "password", label: "Password", content: "Change your password here." },
        { value: "notifications", label: "Notifications", content: "Choose which e-mails you receive." },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTabs } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const tab = ref("account");
const tabs = [
  { value: "account", label: "Account" },
  { value: "password", label: "Password" },
  { value: "notifications", label: "Notifications" },
];
</script>

<template>
  <OcTabs v-model="tab" name="oc-tabs-line" :tabs="tabs">
    <template #account>Make changes to your account here.</template>
    <template #password>Change your password here.</template>
    <template #notifications>Choose which e-mails you receive.</template>
  </OcTabs>
</template>
```

Blade:

```blade
<x-oc::tabs name="oc-tabs-line" :tabs="['Account', 'Password', 'Notifications']">
    <x-oc::tabs.panel>Make changes to your account here.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Change your password here.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Choose which e-mails you receive.</x-oc::tabs.panel>
</x-oc::tabs>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Tabs extends Component
{
    public function render()
    {
        return view('livewire.tabs');
    }
}

{{-- resources/views/livewire/tabs.blade.php --}}
<div>
    <x-oc::tabs name="oc-tabs-line" :tabs="['Account', 'Password', 'Notifications']">
        <x-oc::tabs.panel>Make changes to your account here.</x-oc::tabs.panel>
        <x-oc::tabs.panel>Change your password here.</x-oc::tabs.panel>
        <x-oc::tabs.panel>Choose which e-mails you receive.</x-oc::tabs.panel>
    </x-oc::tabs>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tabset">
      <div class="oc-tab-list" role="tablist">
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-line" checked> Account</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-line"> Password</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-line"> Notifications</label>
      </div>
      <div class="oc-tab-panel">Make changes to your account here.</div>
      <div class="oc-tab-panel">Change your password here.</div>
      <div class="oc-tab-panel">Choose which e-mails you receive.</div>
    </div>
    """
}
```

### Pill

`.oc-tab-list--pill` puts the tabs in a muted track; the active one becomes a raised pill.

#### Tabs - pill

HTML:

```html
<div class="oc-tabset">
  <div class="oc-tab-list oc-tab-list--pill" role="tablist">
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-pill" checked> Overview</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-pill"> Analytics</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-pill"> Reports</label>
  </div>
  <div class="oc-tab-panel">Overview: sales are up 12% this month.</div>
  <div class="oc-tab-panel">Analytics: 3,240 visits, 4.1% conversion.</div>
  <div class="oc-tab-panel">Reports: the monthly report is ready to download.</div>
</div>
```

React:

```tsx
import { Tabs } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Tabs
      name="oc-tabs-pill"
      variant="pill"
      tabs={[
        { value: "overview", label: "Overview", content: "Overview: sales are up 12% this month." },
        { value: "analytics", label: "Analytics", content: "Analytics: 3,240 visits, 4.1% conversion." },
        { value: "reports", label: "Reports", content: "Reports: the monthly report is ready to download." },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTabs } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const tab = ref("overview");
const tabs = [
  { value: "overview", label: "Overview" },
  { value: "analytics", label: "Analytics" },
  { value: "reports", label: "Reports" },
];
</script>

<template>
  <OcTabs v-model="tab" name="oc-tabs-pill" variant="pill" :tabs="tabs">
    <template #overview>Overview: sales are up 12% this month.</template>
    <template #analytics>Analytics: 3,240 visits, 4.1% conversion.</template>
    <template #reports>Reports: the monthly report is ready to download.</template>
  </OcTabs>
</template>
```

Blade:

```blade
<x-oc::tabs name="oc-tabs-pill" variant="pill" :tabs="['Overview', 'Analytics', 'Reports']">
    <x-oc::tabs.panel>Overview: sales are up 12% this month.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Analytics: 3,240 visits, 4.1% conversion.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Reports: the monthly report is ready to download.</x-oc::tabs.panel>
</x-oc::tabs>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TabsPill extends Component
{
    public function render()
    {
        return view('livewire.tabs-pill');
    }
}

{{-- resources/views/livewire/tabs-pill.blade.php --}}
<div>
    <x-oc::tabs name="oc-tabs-pill" variant="pill" :tabs="['Overview', 'Analytics', 'Reports']">
        <x-oc::tabs.panel>Overview: sales are up 12% this month.</x-oc::tabs.panel>
        <x-oc::tabs.panel>Analytics: 3,240 visits, 4.1% conversion.</x-oc::tabs.panel>
        <x-oc::tabs.panel>Reports: the monthly report is ready to download.</x-oc::tabs.panel>
    </x-oc::tabs>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tabset">
      <div class="oc-tab-list oc-tab-list--pill" role="tablist">
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-pill" checked> Overview</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-pill"> Analytics</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-pill"> Reports</label>
      </div>
      <div class="oc-tab-panel">Overview: sales are up 12% this month.</div>
      <div class="oc-tab-panel">Analytics: 3,240 visits, 4.1% conversion.</div>
      <div class="oc-tab-panel">Reports: the monthly report is ready to download.</div>
    </div>
    """
}
```

### Vertical

`.oc-tab-list--vertical` places the tabs beside the panels, for settings pages with many sections.

#### Tabs - vertical

HTML:

```html
<div class="oc-tabset">
  <div class="oc-tab-list oc-tab-list--vertical" role="tablist">
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-vertical" checked> General</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-vertical"> Billing</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-vertical"> Members</label>
  </div>
  <div class="oc-tab-panel">General: company name, language and time zone.</div>
  <div class="oc-tab-panel">Billing: plan, invoices and payment method.</div>
  <div class="oc-tab-panel">Members: invite people and set their role.</div>
</div>
```

React:

```tsx
import { Tabs } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Tabs
      name="oc-tabs-vertical"
      variant="vertical"
      tabs={[
        { value: "general", label: "General", content: "General: company name, language and time zone." },
        { value: "billing", label: "Billing", content: "Billing: plan, invoices and payment method." },
        { value: "members", label: "Members", content: "Members: invite people and set their role." },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTabs } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const tab = ref("general");
const tabs = [
  { value: "general", label: "General" },
  { value: "billing", label: "Billing" },
  { value: "members", label: "Members" },
];
</script>

<template>
  <OcTabs v-model="tab" name="oc-tabs-vertical" variant="vertical" :tabs="tabs">
    <template #general>General: company name, language and time zone.</template>
    <template #billing>Billing: plan, invoices and payment method.</template>
    <template #members>Members: invite people and set their role.</template>
  </OcTabs>
</template>
```

Blade:

```blade
<x-oc::tabs name="oc-tabs-vertical" variant="vertical" :tabs="['General', 'Billing', 'Members']">
    <x-oc::tabs.panel>General: company name, language and time zone.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Billing: plan, invoices and payment method.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Members: invite people and set their role.</x-oc::tabs.panel>
</x-oc::tabs>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TabsVertical extends Component
{
    public function render()
    {
        return view('livewire.tabs-vertical');
    }
}

{{-- resources/views/livewire/tabs-vertical.blade.php --}}
<div>
    <x-oc::tabs name="oc-tabs-vertical" variant="vertical" :tabs="['General', 'Billing', 'Members']">
        <x-oc::tabs.panel>General: company name, language and time zone.</x-oc::tabs.panel>
        <x-oc::tabs.panel>Billing: plan, invoices and payment method.</x-oc::tabs.panel>
        <x-oc::tabs.panel>Members: invite people and set their role.</x-oc::tabs.panel>
    </x-oc::tabs>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tabset">
      <div class="oc-tab-list oc-tab-list--vertical" role="tablist">
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-vertical" checked> General</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-vertical"> Billing</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-vertical"> Members</label>
      </div>
      <div class="oc-tab-panel">General: company name, language and time zone.</div>
      <div class="oc-tab-panel">Billing: plan, invoices and payment method.</div>
      <div class="oc-tab-panel">Members: invite people and set their role.</div>
    </div>
    """
}
```

### Class-toggle tabs (for existing scripts)

When a script already manages the state, use buttons with `role="tab"` and set `aria-selected="true"` (or `.is-active`) on the active tab and `.is-active` on its panel. The script `oc-tabs.js` does exactly that, with arrow keys, Home and End between the tabs (`npx omniaui copy-js tabs`, or `import { initTabs } from "@birdycom/omniaui/tabs.js"`); it also drives `<x-oc::tabs mode="buttons">`. In React and Vue, `mode="buttons"` on `Tabs` / `OcTabs` renders the same markup and holds the state itself. Or write the few lines below yourself; the same classes work with `.oc-tab-list--pill`.

#### Tabs - class toggle

HTML:

```html
<div class="oc-tab-list oc-tab-list--pill" role="tablist" data-oc-tabs="">
  <button class="oc-tab-trigger" type="button" role="tab" aria-selected="true" aria-controls="oc-tabs-js-1">Omnia palette</button>
  <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-js-2">HTML palette</button>
  <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-js-3" disabled>RAL palette</button>
</div>
<div class="oc-tab-panel is-active" id="oc-tabs-js-1" role="tabpanel">The Omnia scale: every color in steps of 10.</div>
<div class="oc-tab-panel" id="oc-tabs-js-2" role="tabpanel">The 148 named HTML colors.</div>
<div class="oc-tab-panel" id="oc-tabs-js-3" role="tabpanel">The RAL Classic colors.</div>
```

React:

```tsx
import { Tabs } from "@birdycom/omniaui-react";

// mode="buttons": button[role=tab] with aria-selected and .is-active on the panel; the component holds the state.
export function Example() {
  return (
    <Tabs
      name="oc-tabs-js"
      mode="buttons"
      variant="pill"
      tabs={[
        { value: "omnia", label: "Omnia palette", content: "The Omnia scale: every color in steps of 10." },
        { value: "html", label: "HTML palette", content: "The 148 named HTML colors." },
        { value: "ral", label: "RAL palette", content: "The RAL Classic colors.", disabled: true },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTabs } from "@birdycom/omniaui-vue";
import { ref } from "vue";

// mode="buttons": button[role=tab] with aria-selected and .is-active on the panel; the component holds the state.
const palette = ref("omnia");
const tabs = [
  { value: "omnia", label: "Omnia palette" },
  { value: "html", label: "HTML palette" },
  { value: "ral", label: "RAL palette", disabled: true },
];
</script>

<template>
  <OcTabs v-model="palette" name="oc-tabs-js" mode="buttons" variant="pill" :tabs="tabs">
    <template #omnia>The Omnia scale: every color in steps of 10.</template>
    <template #html>The 148 named HTML colors.</template>
    <template #ral>The RAL Classic colors.</template>
  </OcTabs>
</template>
```

Blade:

```blade
{{-- mode="buttons": the panels carry id="{name}-1", "{name}-2", ...; oc-tabs.js handles clicks and arrow keys. --}}
<x-oc::tabs name="oc-tabs-js" mode="buttons" variant="pill" :tabs="['Omnia palette', 'HTML palette', ['label' => 'RAL palette', 'disabled' => true]]">
    <x-oc::tabs.panel id="oc-tabs-js-1" active>The Omnia scale: every color in steps of 10.</x-oc::tabs.panel>
    <x-oc::tabs.panel id="oc-tabs-js-2">The 148 named HTML colors.</x-oc::tabs.panel>
    <x-oc::tabs.panel id="oc-tabs-js-3">The RAL Classic colors.</x-oc::tabs.panel>
</x-oc::tabs>

<script type="module" src="/js/oc-tabs.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TabsClassToggle extends Component
{
    public function render()
    {
        return view('livewire.tabs-class-toggle');
    }
}

{{-- resources/views/livewire/tabs-class-toggle.blade.php --}}
<div>
    {{-- oc-tabs.js switches the tabs in the browser; wire:ignore keeps the chosen tab when Livewire redraws. --}}
    <div wire:ignore>
        <x-oc::tabs name="oc-tabs-js" mode="buttons" variant="pill" :tabs="['Omnia palette', 'HTML palette', ['label' => 'RAL palette', 'disabled' => true]]">
            <x-oc::tabs.panel id="oc-tabs-js-1" active>The Omnia scale: every color in steps of 10.</x-oc::tabs.panel>
            <x-oc::tabs.panel id="oc-tabs-js-2">The 148 named HTML colors.</x-oc::tabs.panel>
            <x-oc::tabs.panel id="oc-tabs-js-3">The RAL Classic colors.</x-oc::tabs.panel>
        </x-oc::tabs>
    </div>
    <script type="module" src="/js/oc-tabs.js"></script>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tab-list oc-tab-list--pill" role="tablist" data-oc-tabs="">
      <button class="oc-tab-trigger" type="button" role="tab" aria-selected="true" aria-controls="oc-tabs-js-1">Omnia palette</button>
      <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-js-2">HTML palette</button>
      <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-js-3" disabled>RAL palette</button>
    </div>
    <div class="oc-tab-panel is-active" id="oc-tabs-js-1" role="tabpanel">The Omnia scale: every color in steps of 10.</div>
    <div class="oc-tab-panel" id="oc-tabs-js-2" role="tabpanel">The 148 named HTML colors.</div>
    <div class="oc-tab-panel" id="oc-tabs-js-3" role="tabpanel">The RAL Classic colors.</div>
    """
}
```

```html
<script>
  // Tabs with data-oc-tabs: a click selects the tab and shows the panel named in aria-controls.
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-oc-tabs] [role="tab"]');
    if (!tab || tab.disabled) return;
    for (const other of tab.parentElement.querySelectorAll('[role="tab"]')) {
      const on = other === tab;
      other.setAttribute('aria-selected', String(on));
      document.getElementById(other.getAttribute('aria-controls'))?.classList.toggle('is-active', on);
    }
  });
</script>
```

### Compound API

Build the tabs from parts instead of a `tabs` array: `TabsList`, `TabsTrigger` and `TabsContent` in React (`OcTabsList`, `OcTabsTrigger`, `OcTabsContent` in Vue, `<x-oc::tabs.list>`, `.trigger`, `.content` in Blade). Leave out `tabs` and the root switches to this mode. The value is controlled with `value` + `onValueChange` (Vue `v-model`, Blade `active`); arrow keys, Home and End move between the enabled tabs. Underneath it is the class-toggle markup above, so panels can hold anything, including forms. In Livewire, `wire:model` on `<x-oc::tabs>` makes every trigger set the property.

#### Tabs - compound

HTML:

```html
<div class="oc-tabs">
  <div class="oc-tab-list" role="tablist" aria-label="Company settings" data-oc-tabs="">
    <button class="oc-tab-trigger" type="button" role="tab" id="oc-tabs-cmp-tab-profile" aria-selected="true" aria-controls="oc-tabs-cmp-profile">Profile</button>
    <button class="oc-tab-trigger" type="button" role="tab" id="oc-tabs-cmp-tab-team" aria-selected="false" aria-controls="oc-tabs-cmp-team">Team</button>
    <button class="oc-tab-trigger" type="button" role="tab" id="oc-tabs-cmp-tab-billing" aria-selected="false" aria-controls="oc-tabs-cmp-billing">Billing</button>
  </div>
  <div class="oc-tab-panel is-active" id="oc-tabs-cmp-profile" role="tabpanel" aria-labelledby="oc-tabs-cmp-tab-profile" tabindex="0">Company 1, info@company1.example.</div>
  <div class="oc-tab-panel" id="oc-tabs-cmp-team" role="tabpanel" aria-labelledby="oc-tabs-cmp-tab-team" tabindex="0">Three members: Contact 1, Contact 2 and Contact 3.</div>
  <div class="oc-tab-panel" id="oc-tabs-cmp-billing" role="tabpanel" aria-labelledby="oc-tabs-cmp-tab-billing" tabindex="0">Invoices go to billing@company1.example.</div>
</div>
```

React:

```tsx
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@birdycom/omniaui-react";

export function Example() {
  const [tab, setTab] = useState("profile");
  return (
    <Tabs name="oc-tabs-cmp" value={tab} onValueChange={setTab}>
      <TabsList aria-label="Company settings">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">Company 1, info@company1.example.</TabsContent>
      <TabsContent value="team">Three members: Contact 1, Contact 2 and Contact 3.</TabsContent>
      <TabsContent value="billing">Invoices go to billing@company1.example.</TabsContent>
    </Tabs>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTabs, OcTabsContent, OcTabsList, OcTabsTrigger } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const tab = ref("profile");
</script>

<template>
  <OcTabs v-model="tab" name="oc-tabs-cmp">
    <OcTabsList aria-label="Company settings">
      <OcTabsTrigger value="profile">Profile</OcTabsTrigger>
      <OcTabsTrigger value="team">Team</OcTabsTrigger>
      <OcTabsTrigger value="billing">Billing</OcTabsTrigger>
    </OcTabsList>
    <OcTabsContent value="profile">Company 1, info@company1.example.</OcTabsContent>
    <OcTabsContent value="team">Three members: Contact 1, Contact 2 and Contact 3.</OcTabsContent>
    <OcTabsContent value="billing">Invoices go to billing@company1.example.</OcTabsContent>
  </OcTabs>
</template>
```

Blade:

```blade
{{-- Leave out :tabs; active = the selected value. oc-tabs.js handles clicks and arrow keys. --}}
<x-oc::tabs name="oc-tabs-cmp" active="profile">
    <x-oc::tabs.list label="Company settings">
        <x-oc::tabs.trigger value="profile">Profile</x-oc::tabs.trigger>
        <x-oc::tabs.trigger value="team">Team</x-oc::tabs.trigger>
        <x-oc::tabs.trigger value="billing">Billing</x-oc::tabs.trigger>
    </x-oc::tabs.list>
    <x-oc::tabs.content value="profile">Company 1, info@company1.example.</x-oc::tabs.content>
    <x-oc::tabs.content value="team">Three members: Contact 1, Contact 2 and Contact 3.</x-oc::tabs.content>
    <x-oc::tabs.content value="billing">Invoices go to billing@company1.example.</x-oc::tabs.content>
</x-oc::tabs>

<script type="module" src="/js/oc-tabs.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CompanySettings extends Component
{
    public string $tab = 'profile';

    public function render()
    {
        return view('livewire.company-settings');
    }
}

{{-- resources/views/livewire/company-settings.blade.php --}}
<div>
    {{-- wire:model: every trigger sets $tab; active keeps the server render on the same tab. --}}
    <x-oc::tabs name="oc-tabs-cmp" wire:model="tab" :active="$tab">
        <x-oc::tabs.list label="Company settings">
            <x-oc::tabs.trigger value="profile">Profile</x-oc::tabs.trigger>
            <x-oc::tabs.trigger value="team">Team</x-oc::tabs.trigger>
            <x-oc::tabs.trigger value="billing">Billing</x-oc::tabs.trigger>
        </x-oc::tabs.list>
        <x-oc::tabs.content value="profile">Company 1, info@company1.example.</x-oc::tabs.content>
        <x-oc::tabs.content value="team">Three members: Contact 1, Contact 2 and Contact 3.</x-oc::tabs.content>
        <x-oc::tabs.content value="billing">Invoices go to billing@company1.example.</x-oc::tabs.content>
    </x-oc::tabs>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tabs">
      <div class="oc-tab-list" role="tablist" aria-label="Company settings" data-oc-tabs="">
        <button class="oc-tab-trigger" type="button" role="tab" id="oc-tabs-cmp-tab-profile" aria-selected="true" aria-controls="oc-tabs-cmp-profile">Profile</button>
        <button class="oc-tab-trigger" type="button" role="tab" id="oc-tabs-cmp-tab-team" aria-selected="false" aria-controls="oc-tabs-cmp-team">Team</button>
        <button class="oc-tab-trigger" type="button" role="tab" id="oc-tabs-cmp-tab-billing" aria-selected="false" aria-controls="oc-tabs-cmp-billing">Billing</button>
      </div>
      <div class="oc-tab-panel is-active" id="oc-tabs-cmp-profile" role="tabpanel" aria-labelledby="oc-tabs-cmp-tab-profile" tabindex="0">Company 1, info@company1.example.</div>
      <div class="oc-tab-panel" id="oc-tabs-cmp-team" role="tabpanel" aria-labelledby="oc-tabs-cmp-tab-team" tabindex="0">Three members: Contact 1, Contact 2 and Contact 3.</div>
      <div class="oc-tab-panel" id="oc-tabs-cmp-billing" role="tabpanel" aria-labelledby="oc-tabs-cmp-tab-billing" tabindex="0">Invoices go to billing@company1.example.</div>
    </div>
    """
}
```

### With icons and counts

The type tabs of a list (as in the [Data table](./data-table.md) and the Pro block [Relations list](https://omniaui.eu/ui/blocks/relations-list)): an icon, the label and a count. Add `.oc-data-table-tabs` to the tab list and a `.oc-data-table-tab-count` to every tab; `--success`, `--info` and `--warning` color the count like the type badge in the table. In a data table the tabs filter a column (`data-oc-col-filter`); here they switch panels with the script above.

#### Tabs - icons and counts

HTML:

```html
<div class="oc-tab-list oc-data-table-tabs" role="tablist" aria-label="Relation type" data-oc-tabs="">
  <button class="oc-tab-trigger" type="button" role="tab" aria-selected="true" aria-controls="oc-tabs-count-1"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:account-group-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 5a3.5 3.5 0 0 0-3.5 3.5A3.5 3.5 0 0 0 12 12a3.5 3.5 0 0 0 3.5-3.5A3.5 3.5 0 0 0 12 5m0 2a1.5 1.5 0 0 1 1.5 1.5A1.5 1.5 0 0 1 12 10a1.5 1.5 0 0 1-1.5-1.5A1.5 1.5 0 0 1 12 7M5.5 8A2.5 2.5 0 0 0 3 10.5c0 .94.53 1.75 1.29 2.18c.36.2.77.32 1.21.32s.85-.12 1.21-.32c.37-.21.68-.51.91-.87A5.42 5.42 0 0 1 6.5 8.5v-.28c-.3-.14-.64-.22-1-.22m13 0c-.36 0-.7.08-1 .22v.28c0 1.2-.39 2.36-1.12 3.31c.12.19.25.34.4.49a2.48 2.48 0 0 0 1.72.7c.44 0 .85-.12 1.21-.32c.76-.43 1.29-1.24 1.29-2.18A2.5 2.5 0 0 0 18.5 8M12 14c-2.34 0-7 1.17-7 3.5V19h14v-1.5c0-2.33-4.66-3.5-7-3.5m-7.29.55C2.78 14.78 0 15.76 0 17.5V19h3v-1.93c0-1.01.69-1.85 1.71-2.52m14.58 0c1.02.67 1.71 1.51 1.71 2.52V19h3v-1.5c0-1.74-2.78-2.72-4.71-2.95M12 16c1.53 0 3.24.5 4.23 1H7.77c.99-.5 2.7-1 4.23-1" /></svg>All<span class="oc-data-table-tab-count">11</span></button>
  <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-count-2"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:account-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg>Customers<span class="oc-data-table-tab-count oc-data-table-tab-count--success">5</span></button>
  <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-count-3"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:domain" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18 15h-2v2h2m0-6h-2v2h2m2 6h-8v-2h2v-2h-2v-2h2v-2h-2V9h8M10 7H8V5h2m0 6H8V9h2m0 6H8v-2h2m0 6H8v-2h2M6 7H4V5h2m0 6H4V9h2m0 6H4v-2h2m0 6H4v-2h2m6-10V3H2v18h20V7z" /></svg>Companies<span class="oc-data-table-tab-count oc-data-table-tab-count--info">4</span></button>
  <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-count-4"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:truck-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18 18.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5s.67 1.5 1.5 1.5m1.5-9H17V12h4.46zM6 18.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5s.67 1.5 1.5 1.5M20 8l3 4v5h-2c0 1.66-1.34 3-3 3s-3-1.34-3-3H9c0 1.66-1.34 3-3 3s-3-1.34-3-3H1V6c0-1.11.89-2 2-2h14v4zM3 6v9h.76c.55-.61 1.35-1 2.24-1s1.69.39 2.24 1H15V6z" /></svg>Suppliers<span class="oc-data-table-tab-count oc-data-table-tab-count--warning">2</span></button>
</div>
<div class="oc-tab-panel is-active" id="oc-tabs-count-1" role="tabpanel">All 11 relations: customers, companies and suppliers.</div>
<div class="oc-tab-panel" id="oc-tabs-count-2" role="tabpanel">5 customers: Customer 1 to Customer 5.</div>
<div class="oc-tab-panel" id="oc-tabs-count-3" role="tabpanel">4 companies: Company 1 to Company 4.</div>
<div class="oc-tab-panel" id="oc-tabs-count-4" role="tabpanel">2 suppliers: Supplier 1 and Supplier 2.</div>
```

React:

```tsx
import { Tabs } from "@birdycom/omniaui-react";

// A count gives the tab list .oc-data-table-tabs; countTone colors it like the type badge in a data table.
export function Example() {
  return (
    <Tabs
      name="oc-tabs-count"
      mode="buttons"
      listLabel="Relation type"
      tabs={[
        { value: "all", label: "All", icon: "mdi:account-group-outline", count: 11, content: "All 11 relations: customers, companies and suppliers." },
        { value: "customers", label: "Customers", icon: "mdi:account-outline", count: 5, countTone: "success", content: "5 customers: Customer 1 to Customer 5." },
        { value: "companies", label: "Companies", icon: "mdi:domain", count: 4, countTone: "info", content: "4 companies: Company 1 to Company 4." },
        { value: "suppliers", label: "Suppliers", icon: "mdi:truck-outline", count: 2, countTone: "warning", content: "2 suppliers: Supplier 1 and Supplier 2." },
      ]}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTabs } from "@birdycom/omniaui-vue";
import { ref } from "vue";

// A count gives the tab list .oc-data-table-tabs; countTone colors it like the type badge in a data table.
const type = ref("all");
const tabs = [
  { value: "all", label: "All", icon: "mdi:account-group-outline", count: 11 },
  { value: "customers", label: "Customers", icon: "mdi:account-outline", count: 5, countTone: "success" as const },
  { value: "companies", label: "Companies", icon: "mdi:domain", count: 4, countTone: "info" as const },
  { value: "suppliers", label: "Suppliers", icon: "mdi:truck-outline", count: 2, countTone: "warning" as const },
];
</script>

<template>
  <OcTabs v-model="type" name="oc-tabs-count" mode="buttons" list-label="Relation type" :tabs="tabs">
    <template #all>All 11 relations: customers, companies and suppliers.</template>
    <template #customers>5 customers: Customer 1 to Customer 5.</template>
    <template #companies>4 companies: Company 1 to Company 4.</template>
    <template #suppliers>2 suppliers: Supplier 1 and Supplier 2.</template>
  </OcTabs>
</template>
```

Blade:

```blade
{{-- Every tab: label, icon (webicon name), count and tone (success|info|warning). oc-tabs.js switches the panels. --}}
<x-oc::tabs name="oc-tabs-count" mode="buttons" label="Relation type" :tabs="[
    ['label' => 'All', 'icon' => 'mdi:account-group-outline', 'count' => 11],
    ['label' => 'Customers', 'icon' => 'mdi:account-outline', 'count' => 5, 'tone' => 'success'],
    ['label' => 'Companies', 'icon' => 'mdi:domain', 'count' => 4, 'tone' => 'info'],
    ['label' => 'Suppliers', 'icon' => 'mdi:truck-outline', 'count' => 2, 'tone' => 'warning'],
]">
    <x-oc::tabs.panel id="oc-tabs-count-1" active>All 11 relations: customers, companies and suppliers.</x-oc::tabs.panel>
    <x-oc::tabs.panel id="oc-tabs-count-2">5 customers: Customer 1 to Customer 5.</x-oc::tabs.panel>
    <x-oc::tabs.panel id="oc-tabs-count-3">4 companies: Company 1 to Company 4.</x-oc::tabs.panel>
    <x-oc::tabs.panel id="oc-tabs-count-4">2 suppliers: Supplier 1 and Supplier 2.</x-oc::tabs.panel>
</x-oc::tabs>

<script type="module" src="/js/oc-tabs.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TabsIconsAndCounts extends Component
{
    /** Relations per type (from the database in a real app). */
    public array $counts = ['customers' => 5, 'companies' => 4, 'suppliers' => 2];

    public function render()
    {
        return view('livewire.tabs-icons-and-counts');
    }
}

{{-- resources/views/livewire/tabs-icons-and-counts.blade.php --}}
<div>
    {{-- oc-tabs.js switches the tabs in the browser; wire:ignore keeps the chosen tab when Livewire redraws. --}}
    <div wire:ignore>
        <x-oc::tabs name="oc-tabs-count" mode="buttons" label="Relation type" :tabs="[
            ['label' => 'All', 'icon' => 'mdi:account-group-outline', 'count' => array_sum($counts)],
            ['label' => 'Customers', 'icon' => 'mdi:account-outline', 'count' => $counts['customers'], 'tone' => 'success'],
            ['label' => 'Companies', 'icon' => 'mdi:domain', 'count' => $counts['companies'], 'tone' => 'info'],
            ['label' => 'Suppliers', 'icon' => 'mdi:truck-outline', 'count' => $counts['suppliers'], 'tone' => 'warning'],
        ]">
            <x-oc::tabs.panel id="oc-tabs-count-1" active>All {{ array_sum($counts) }} relations: customers, companies and suppliers.</x-oc::tabs.panel>
            <x-oc::tabs.panel id="oc-tabs-count-2">{{ $counts['customers'] }} customers: Customer 1 to Customer 5.</x-oc::tabs.panel>
            <x-oc::tabs.panel id="oc-tabs-count-3">{{ $counts['companies'] }} companies: Company 1 to Company 4.</x-oc::tabs.panel>
            <x-oc::tabs.panel id="oc-tabs-count-4">{{ $counts['suppliers'] }} suppliers: Supplier 1 and Supplier 2.</x-oc::tabs.panel>
        </x-oc::tabs>
    </div>
    <script type="module" src="/js/oc-tabs.js"></script>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tab-list oc-data-table-tabs" role="tablist" aria-label="Relation type" data-oc-tabs="">
      <button class="oc-tab-trigger" type="button" role="tab" aria-selected="true" aria-controls="oc-tabs-count-1"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:account-group-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 5a3.5 3.5 0 0 0-3.5 3.5A3.5 3.5 0 0 0 12 12a3.5 3.5 0 0 0 3.5-3.5A3.5 3.5 0 0 0 12 5m0 2a1.5 1.5 0 0 1 1.5 1.5A1.5 1.5 0 0 1 12 10a1.5 1.5 0 0 1-1.5-1.5A1.5 1.5 0 0 1 12 7M5.5 8A2.5 2.5 0 0 0 3 10.5c0 .94.53 1.75 1.29 2.18c.36.2.77.32 1.21.32s.85-.12 1.21-.32c.37-.21.68-.51.91-.87A5.42 5.42 0 0 1 6.5 8.5v-.28c-.3-.14-.64-.22-1-.22m13 0c-.36 0-.7.08-1 .22v.28c0 1.2-.39 2.36-1.12 3.31c.12.19.25.34.4.49a2.48 2.48 0 0 0 1.72.7c.44 0 .85-.12 1.21-.32c.76-.43 1.29-1.24 1.29-2.18A2.5 2.5 0 0 0 18.5 8M12 14c-2.34 0-7 1.17-7 3.5V19h14v-1.5c0-2.33-4.66-3.5-7-3.5m-7.29.55C2.78 14.78 0 15.76 0 17.5V19h3v-1.93c0-1.01.69-1.85 1.71-2.52m14.58 0c1.02.67 1.71 1.51 1.71 2.52V19h3v-1.5c0-1.74-2.78-2.72-4.71-2.95M12 16c1.53 0 3.24.5 4.23 1H7.77c.99-.5 2.7-1 4.23-1" /></svg>All<span class="oc-data-table-tab-count">11</span></button>
      <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-count-2"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:account-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" /></svg>Customers<span class="oc-data-table-tab-count oc-data-table-tab-count--success">5</span></button>
      <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-count-3"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:domain" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18 15h-2v2h2m0-6h-2v2h2m2 6h-8v-2h2v-2h-2v-2h2v-2h-2V9h8M10 7H8V5h2m0 6H8V9h2m0 6H8v-2h2m0 6H8v-2h2M6 7H4V5h2m0 6H4V9h2m0 6H4v-2h2m0 6H4v-2h2m6-10V3H2v18h20V7z" /></svg>Companies<span class="oc-data-table-tab-count oc-data-table-tab-count--info">4</span></button>
      <button class="oc-tab-trigger" type="button" role="tab" aria-selected="false" aria-controls="oc-tabs-count-4"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:truck-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18 18.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5s.67 1.5 1.5 1.5m1.5-9H17V12h4.46zM6 18.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5s.67 1.5 1.5 1.5M20 8l3 4v5h-2c0 1.66-1.34 3-3 3s-3-1.34-3-3H9c0 1.66-1.34 3-3 3s-3-1.34-3-3H1V6c0-1.11.89-2 2-2h14v4zM3 6v9h.76c.55-.61 1.35-1 2.24-1s1.69.39 2.24 1H15V6z" /></svg>Suppliers<span class="oc-data-table-tab-count oc-data-table-tab-count--warning">2</span></button>
    </div>
    <div class="oc-tab-panel is-active" id="oc-tabs-count-1" role="tabpanel">All 11 relations: customers, companies and suppliers.</div>
    <div class="oc-tab-panel" id="oc-tabs-count-2" role="tabpanel">5 customers: Customer 1 to Customer 5.</div>
    <div class="oc-tab-panel" id="oc-tabs-count-3" role="tabpanel">4 companies: Company 1 to Company 4.</div>
    <div class="oc-tab-panel" id="oc-tabs-count-4" role="tabpanel">2 suppliers: Supplier 1 and Supplier 2.</div>
    """
}
```

### Many tabs on a narrow screen

A row of tabs that does not fit scrolls sideways, without a scroll bar, and the page does not move along at the end (`overscroll-behavior-x: contain`). The line of the active tab and the focus ring are not cut off. `oc-tabs.js` and the React and Vue tabs scroll the chosen tab into view; in the CSS-only tabset the browser does it when the radio gets focus. Vertical lists do not scroll. This demo is 20rem wide: swipe or use the arrow keys.

#### Tabs - scrolling tab list

HTML:

```html
<div class="oc-tabset inline-size-cap-20">
  <div class="oc-tab-list" role="tablist">
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll" checked> Overview</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Teams</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Questions</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Photos</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Scores</label>
    <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Settings</label>
  </div>
  <div class="oc-tab-panel">The round at a glance.</div>
  <div class="oc-tab-panel">Six teams, 18 players.</div>
  <div class="oc-tab-panel">15 questions in 5 stops.</div>
  <div class="oc-tab-panel">42 photos to review.</div>
  <div class="oc-tab-panel">Team 1 leads with 235 points.</div>
  <div class="oc-tab-panel">Time limits and hints.</div>
</div>
```

React:

```tsx
import { Tabs } from "@birdycom/omniaui-react";

export function RoundTabs() {
  return (
    <div className="inline-size-cap-20">
      <Tabs
        name="oc-tabs-scroll"
        tabs={[
        { value: "overview", label: "Overview", content: "The round at a glance." },
        { value: "teams", label: "Teams", content: "Six teams, 18 players." },
        { value: "questions", label: "Questions", content: "15 questions in 5 stops." },
        { value: "photos", label: "Photos", content: "42 photos to review." },
        { value: "scores", label: "Scores", content: "Team 1 leads with 235 points." },
        { value: "settings", label: "Settings", content: "Time limits and hints." },
        ]}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcTabs } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const tab = ref("overview");
const tabs = [
  { value: "overview", label: "Overview" },
  { value: "teams", label: "Teams" },
  { value: "questions", label: "Questions" },
  { value: "photos", label: "Photos" },
  { value: "scores", label: "Scores" },
  { value: "settings", label: "Settings" },
];
</script>

<template>
  <OcTabs v-model="tab" name="oc-tabs-scroll" :tabs="tabs" class="inline-size-cap-20">
    <template #overview>The round at a glance.</template>
    <template #teams>Six teams, 18 players.</template>
    <template #questions>15 questions in 5 stops.</template>
    <template #photos>42 photos to review.</template>
    <template #scores>Team 1 leads with 235 points.</template>
    <template #settings>Time limits and hints.</template>
  </OcTabs>
</template>
```

Blade:

```blade
<x-oc::tabs name="oc-tabs-scroll" :tabs="['Overview', 'Teams', 'Questions', 'Photos', 'Scores', 'Settings']" class="inline-size-cap-20">
    <x-oc::tabs.panel>The round at a glance.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Six teams, 18 players.</x-oc::tabs.panel>
    <x-oc::tabs.panel>15 questions in 5 stops.</x-oc::tabs.panel>
    <x-oc::tabs.panel>42 photos to review.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Team 1 leads with 235 points.</x-oc::tabs.panel>
    <x-oc::tabs.panel>Time limits and hints.</x-oc::tabs.panel>
</x-oc::tabs>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RoundTabs extends Component
{
    public array $tabs = ['Overview', 'Teams', 'Questions', 'Photos', 'Scores', 'Settings'];

    public function render()
    {
        return view('livewire.round-tabs');
    }
}

{{-- resources/views/livewire/round-tabs.blade.php --}}
<div class="inline-size-cap-20">
    <x-oc::tabs name="oc-tabs-scroll" :tabs="$tabs">
        @foreach ($tabs as $tab)
            <x-oc::tabs.panel>{{ $tab }}</x-oc::tabs.panel>
        @endforeach
    </x-oc::tabs>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tabset inline-size-cap-20">
      <div class="oc-tab-list" role="tablist">
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll" checked> Overview</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Teams</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Questions</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Photos</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Scores</label>
        <label class="oc-tab-trigger"><input type="radio" name="oc-tabs-scroll"> Settings</label>
      </div>
      <div class="oc-tab-panel">The round at a glance.</div>
      <div class="oc-tab-panel">Six teams, 18 players.</div>
      <div class="oc-tab-panel">15 questions in 5 stops.</div>
      <div class="oc-tab-panel">42 photos to review.</div>
      <div class="oc-tab-panel">Team 1 leads with 235 points.</div>
      <div class="oc-tab-panel">Time limits and hints.</div>
    </div>
    """
}
```

### Tabs that link to pages

Each tab is a real link to its own page; `aria-current="page"` marks the page you are on. No JavaScript and no tab panels: put the list in a `<nav>` with an `aria-label`. Also works with `.oc-tab-list--pill`.

#### Tabs - links with aria-current

HTML:

```html
<nav aria-label="Account">
  <div class="oc-tab-list">
    <a class="oc-tab-trigger" href="#links" aria-current="page">Profile</a>
    <a class="oc-tab-trigger" href="#links">Orders</a>
    <a class="oc-tab-trigger" href="#links">Invoices</a>
    <a class="oc-tab-trigger" href="#links">Settings</a>
  </div>
</nav>
<div class="mt-1"></div>
<nav aria-label="Reports">
  <div class="oc-tab-list oc-tab-list--pill">
    <a class="oc-tab-trigger" href="#links">Day</a>
    <a class="oc-tab-trigger" href="#links" aria-current="page">Week</a>
    <a class="oc-tab-trigger" href="#links">Month</a>
  </div>
</nav>
```

## Reference

Styles live in `packages/ui/src/components.css`. The CSS-only version supports up to six tabs per set.

| Class / attribute | Description |
| --- | --- |
| `.oc-tabset` | Wrapper of the CSS-only tabs: the tab list first, then one `.oc-tab-panel` per tab in the same order. |
| `.oc-tab-list` | Row of tabs (`role="tablist"`). Modifiers: `--pill`, `--vertical`. Since 0.18.0 a row that does not fit scrolls sideways (no scroll bar, `overscroll-behavior-x: contain`); the base line is an inset shadow, so the active line is not cut off. `revealTab(tab)` from `tabs.js` scrolls a tab into view. |
| `label.oc-tab-trigger > input[type=radio]` | One tab. The radio is visually hidden; the checked one marks the active tab. Give all radios of a set the same unique `name`. |
| `.oc-tab-panel` | A panel. In `.oc-tabset` the panel at the position of the checked tab shows. |
| `button.oc-tab-trigger[aria-selected]` / `.is-active` | Class-toggle version: the active tab (`aria-selected="true"` or `.is-active`) and the visible panel (`.oc-tab-panel.is-active`). |
| `.oc-data-table-tabs` + `.oc-data-table-tab-count` | Tabs with an icon and a count (`--success`, `--info`, `--warning` color the count). Styles in `parts/app-data-table-rich.css`. |
| `:disabled` / `[aria-disabled="true"]` | A tab that cannot be selected (dimmed). |
| `.oc-tabs` | Root of the compound tabs (0.17.0): the tab list and the panels of class-toggle tabs; with a `--vertical` list the tabs sit beside the panels. Styles in `parts/app-compound-overlays.css`. |
| `[data-state="active"]` | Compound tabs: set on the active trigger and panel (`inactive` on the others), for your own styling. |

## Framework wrappers

By default all three render the CSS-only tab set (radio inputs), so tabs also work before JavaScript has loaded. With `mode="buttons"` they render the class-toggle tabs.

```html
<!-- React (variant: pill or vertical; mode="buttons": class-toggle tabs; items take icon, count, countTone, disabled) -->
<Tabs name="account" tabs={[{ value: "account", label: "Account", content: <AccountForm /> }, { value: "password", label: "Password", content: <PasswordForm /> }]} />
<!-- Vue: one named slot per tab value -->
<OcTabs name="account" :tabs="[{ label: 'Account', value: 'account' }, { label: 'Password', value: 'password' }]">
  <template #account>…</template>
  <template #password>…</template>
</OcTabs>
<!-- Laravel Blade (variant: pill or vertical; mode="buttons" + /js/oc-tabs.js; a tab may be [label, icon, count, tone, disabled]) -->
<x-oc::tabs name="account" :tabs="['Account', 'Password']" variant="pill">
  <x-oc::tabs.panel>…</x-oc::tabs.panel>
  <x-oc::tabs.panel>…</x-oc::tabs.panel>
</x-oc::tabs>
```

```html
<!-- Compound (0.17.0): leave out tabs; value / onValueChange (Vue v-model, Blade active + model / wire:model) -->
<Tabs value={tab} onValueChange={setTab}><TabsList><TabsTrigger value="a">A</TabsTrigger></TabsList><TabsContent value="a">…</TabsContent></Tabs>
<OcTabs v-model="tab"><OcTabsList><OcTabsTrigger value="a">A</OcTabsTrigger></OcTabsList><OcTabsContent value="a">…</OcTabsContent></OcTabs>
<x-oc::tabs name="t" active="a"><x-oc::tabs.list><x-oc::tabs.trigger value="a">A</x-oc::tabs.trigger></x-oc::tabs.list><x-oc::tabs.content value="a">…</x-oc::tabs.content></x-oc::tabs>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/tabs.json` (also in the npm package).

### React

#### `<Tabs>`

`.oc-tabset`: radio triggers + panels; CSS (`:has()`) shows the selected panel. `mode="buttons"`: class-toggle tabs.

| Prop | Type | Description |
| --- | --- | --- |
| `tabs` | `TabItem[]` | The tabs (props API). Leave it out for the compound API: `<TabsList>`, `<TabsTrigger>` and `<TabsContent>` as children. |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `onValueChange` | `(value: string) => void` | Called with the new value (same as `onChange`; the compound name). |
| `module` | `string` | Module color (`data-module` on the root). |
| `name` | `string` | Radio group name (generated when omitted); in buttons mode the base of the tab and panel ids. |
| `variant` | `"pill" \| "vertical"` | Line tabs (default), a muted track with a raised pill (`pill`) or the tabs beside the panels (`vertical`). |
| `mode` | `"radio" \| "buttons"` | `radio` (default): radio inputs and `:has()`, no state needed. `buttons`: class-toggle tabs, `button[role=tab]` with `aria-selected` and `.is-active` on the panel (the component holds the state). |
| `listLabel` | `string` | `aria-label` of the tab list. |
| `listClassName` | `string` | Extra class for the tab list. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcTabs>`

Tabs with radio inputs and :has() (the CSS switches the panels). v-model = value of the active tab. One named slot per tab value renders its panel: <template #account>...</template>. variant: pill | vertical. mode="buttons": class-toggle tabs (button role=tab, aria-selected, .is-active on the panel). Tab items may have an icon (webicon name), a count (+ countTone) and disabled. Compound (0.17.0): leave out `tabs` and use OcTabsList / OcTabsTrigger / OcTabsContent as children (class-toggle tabs, arrow keys); v-model / default-value = the active value. module = data-module on the root. Classes: .oc-tabs (compound root), .oc-tabset, .oc-tab-list(--pill/--vertical), .oc-tab-trigger, .oc-tab-panel, .oc-data-table-tabs, .oc-data-table-tab-count

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `TabItem[]` | — | The tabs (props API). Leave it out for the compound API. |
| `defaultValue` | `string` | — | Compound API: active value when v-model is not bound. |
| `module` | `string` | — | Module color (data-module on the root). |
| `name` | `string` | — |  |
| `variant` | `'pill' \| 'vertical'` | — |  |
| `mode` | `'radio' \| 'buttons'` | `'radio'` | radio (default): radio inputs + :has(). buttons: class-toggle tabs (the component holds the state). |
| `listLabel` | `string` | — | aria-label of the tab list. |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | — |

| Slot |
| --- |
| `default` |
| `key(tab)` |

#### `<OcTabsContent>`

Panel of the compound OcTabs (0.17.0): .oc-tab-panel[role=tabpanel], .is-active when `value` is selected. force-mount (default true) keeps the content in the DOM while hidden; false renders only the active panel's content. Classes: .oc-tab-panel, .is-active

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` _required_ | `string` | — |  |
| `forceMount` | `boolean` | `true` |  |

| Slot |
| --- |
| `default` |

#### `<OcTabsList>`

Tab list of the compound OcTabs (0.17.0): .oc-tab-list[role=tablist]. Arrow keys (Up/Down when vertical), Home and End move between the enabled OcTabsTrigger buttons. variant overrides the one of OcTabs; counts adds .oc-data-table-tabs. Classes: .oc-tab-list(--pill/--vertical), .oc-data-table-tabs

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'pill' \| 'vertical'` | — |  |
| `counts` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcTabsTrigger>`

Tab of the compound OcTabs (0.17.0): button.oc-tab-trigger[role=tab] that selects `value`. icon = webicon name before the label, count (+ count-tone) after it. Classes: .oc-tab-trigger, .oc-data-table-tab-count(--success/--info/--warning)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` _required_ | `string` | — |  |
| `icon` | `string` | — |  |
| `count` | `string \| number` | — |  |
| `countTone` | `'success' \| 'info' \| 'warning'` | — |  |
| `disabled` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::tabs>`

| Prop | Default |
| --- | --- |
| `name` | — |
| `tabs` | `[]` |
| `active` | `0` |
| `variant` | `null` |
| `mode` | `'radio'` |
| `label` | `null` |
| `model` | `null` |
| `module` | `null` |

#### `<x-oc::tabs.content>`

| Prop | Default |
| --- | --- |
| `value` | `''` |
| `name` | `'oc-tabs'` |
| `active` | `null` |

#### `<x-oc::tabs.list>`

| Prop | Default |
| --- | --- |
| `counts` | `false` |
| `variant` | `null` |
| `label` | `null` |

#### `<x-oc::tabs.panel>`

| Prop | Default |
| --- | --- |
| `active` | `false` |

#### `<x-oc::tabs.trigger>`

| Prop | Default |
| --- | --- |
| `value` | `''` |
| `icon` | `null` |
| `count` | `null` |
| `tone` | `null` |
| `disabled` | `false` |
| `name` | `'oc-tabs'` |
| `active` | `null` |
| `model` | `null` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-tabs-change` | tabs |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::checked`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:checked) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 3.1 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`::nth-child`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:nth-child) | ✓ 1 | ✓ 12 | ✓ 3.5 | ✓ 3.1 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`input type_radio`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/input/radio) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 15 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- ::checked, Chrome: On macOS, styling <option> elements has no effect.
- ::checked, Edge: On macOS, styling <option> elements has no effect.
- ::checked, Firefox: From Firefox 56, <option> elements cannot be styled.; On macOS, styling <option> elements has no effect.
- ::checked, Safari: Styling <option> elements has no effect.
- ::checked, Opera: On macOS, styling <option> elements has no effect.
- ::checked, Firefox Android: From Firefox 56, <option> elements cannot be styled.
- ::checked, Safari iOS: Styling <option> elements has no effect.
- ::nth-child, Opera: Before Opera 15, Opera does not handle dynamically inserted elements for :nth-child().
- ::nth-child, Opera Android: Before Opera 15, Opera does not handle dynamically inserted elements for :nth-child().

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [WAI-ARIA: Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) and [MDN: :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/:has).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles (tab list, variants, CSS-only tab set) |
| `packages/ui/src/parts/app-compound-overlays.css` | Compound root (`.oc-tabs`), 0.17.0 |
| `packages/ui/snippets/tabs.html` | Copy-paste markup |
| `packages/react/src/components/Tabs.tsx` / `packages/vue/src/components/OcTabs.vue` | Wrappers |
| `resources/views/components/tabs.blade.php` | Laravel: `<x-oc::tabs>` |

### Related pages

[Alpha tabs](./alpha-tabs.md) · [Segmented control](./segmented.md) · [Accordion](./accordion.md)
