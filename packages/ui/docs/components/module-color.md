# Module colour

Source: https://omniaui.eu/ui/components/module-color (version 0.19.10)

Give each part of an app its own accent with one attribute: `data-module="green"` on a wrapper, or the `module` prop on a component. Buttons, tabs, fields, launcher cards, form sections, the module header and the sidebar follow; without it everything stays in the primary colour. [All components](../components.md).

## Examples

Plain HTML and CSS: the colour comes from `packages/ui/src/parts/app-module-color.css`, no JavaScript.

### One attribute for a whole module

Put `data-module="green"` on the element around a module (the page, a panel, the app shell). Inside it the primary button, the link button, the active tab and the focus ring of every field take the module colour; the other button variants keep their own look. A badge only follows when you ask: `variant="module"` is a soft tint, a badge with its own `module` is solid. Click in the field to see the ring.

#### Module colour - scope

HTML:

```html
<div data-module="green" class="gap-1 grid inline-size-full">
  <div class="gap-0.5 flex flex-wrap align-items-center">
    <button class="oc-btn" type="button">New invoice</button>
    <button class="oc-btn oc-btn--outline" type="button">Export</button>
    <button class="oc-btn oc-btn--link" type="button">Settings</button>
    <span class="oc-badge oc-badge--module">Sales</span>
    <span class="oc-badge" data-module="green">12 open</span>
  </div>
  <div class="oc-tabset">
    <div class="oc-tab-list" role="tablist">
      <label class="oc-tab-trigger"><input type="radio" name="oc-module-tabs" checked=""> Invoices</label>
      <label class="oc-tab-trigger"><input type="radio" name="oc-module-tabs"> Quotes</label>
      <label class="oc-tab-trigger"><input type="radio" name="oc-module-tabs"> Payments</label>
    </div>
    <div class="oc-tab-panel">Invoices of Company 1.</div>
    <div class="oc-tab-panel">Quotes waiting for an answer.</div>
    <div class="oc-tab-panel">Payments received this month.</div>
  </div>
  <div class="oc-field max-inline-size-xs">
    <label class="oc-field-label" for="oc-module-customer">Customer</label>
    <input class="oc-input" id="oc-module-customer" value="Customer 1">
  </div>
</div>
```

React:

```tsx
import { Badge, Button, FormField, Input, Tabs } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div data-module="green">
      <Button>New invoice</Button>
      <Button variant="outline">Export</Button>
      <Button variant="link">Settings</Button>
      <Badge variant="module">Sales</Badge>
      <Badge module="green">12 open</Badge>
      <Tabs
        name="oc-module-tabs"
        tabs={[
          { value: "invoices", label: "Invoices", content: "Invoices of Company 1." },
          { value: "quotes", label: "Quotes", content: "Quotes waiting for an answer." },
          { value: "payments", label: "Payments", content: "Payments received this month." },
        ]}
      />
      <FormField label="Customer">
        <Input defaultValue="Customer 1" />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcButton, OcFormField, OcInput, OcTabs } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const tab = ref("invoices");
const customer = ref("Customer 1");
const tabs = [
  { value: "invoices", label: "Invoices" },
  { value: "quotes", label: "Quotes" },
  { value: "payments", label: "Payments" },
];
</script>

<template>
  <div data-module="green">
    <OcButton>New invoice</OcButton>
    <OcButton variant="outline">Export</OcButton>
    <OcButton variant="link">Settings</OcButton>
    <OcBadge variant="module">Sales</OcBadge>
    <OcBadge module="green">12 open</OcBadge>
    <OcTabs v-model="tab" name="oc-module-tabs" :tabs="tabs">
      <template #invoices>Invoices of Company 1.</template>
      <template #quotes>Quotes waiting for an answer.</template>
      <template #payments>Payments received this month.</template>
    </OcTabs>
    <OcFormField label="Customer">
      <OcInput v-model="customer" />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
<div data-module="green">
    <x-oc::button>New invoice</x-oc::button>
    <x-oc::button variant="outline">Export</x-oc::button>
    <x-oc::button variant="link" href="/settings">Settings</x-oc::button>
    <x-oc::badge variant="module">Sales</x-oc::badge>
    <x-oc::badge module="green">12 open</x-oc::badge>

    <x-oc::tabs name="oc-module-tabs" :tabs="['Invoices', 'Quotes', 'Payments']">
        <x-oc::tabs.panel>Invoices of Company 1.</x-oc::tabs.panel>
        <x-oc::tabs.panel>Quotes waiting for an answer.</x-oc::tabs.panel>
        <x-oc::tabs.panel>Payments received this month.</x-oc::tabs.panel>
    </x-oc::tabs>

    <x-oc::form-field label="Customer" for="customer">
        <x-oc::input id="customer" name="customer" value="Customer 1" />
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SalesToolbar extends Component
{
    public string $customer = 'Customer 1';

    public int $open = 12;

    public function newInvoice(): void
    {
        $this->redirect('/invoices/create', navigate: true);
    }

    public function render()
    {
        return view('livewire.sales-toolbar');
    }
}

{{-- resources/views/livewire/sales-toolbar.blade.php --}}
<div>
    <div data-module="green">
        <x-oc::button wire:click="newInvoice">New invoice</x-oc::button>
        <x-oc::button variant="outline">Export</x-oc::button>
        <x-oc::button variant="link" href="/settings">Settings</x-oc::button>
        <x-oc::badge variant="module">Sales</x-oc::badge>
        <x-oc::badge module="green">12 open</x-oc::badge>

        <x-oc::tabs name="oc-module-tabs" :tabs="['Invoices', 'Quotes', 'Payments']">
            <x-oc::tabs.panel>Invoices of Company 1.</x-oc::tabs.panel>
            <x-oc::tabs.panel>Quotes waiting for an answer.</x-oc::tabs.panel>
            <x-oc::tabs.panel>Payments received this month.</x-oc::tabs.panel>
        </x-oc::tabs>

        <x-oc::form-field label="Customer" for="customer">
            <x-oc::input id="customer" wire:model.blur="customer" />
        </x-oc::form-field>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div data-module="green" class="gap-1 grid inline-size-full">
      <div class="gap-0.5 flex flex-wrap align-items-center">
        <button class="oc-btn" type="button">New invoice</button>
        <button class="oc-btn oc-btn--outline" type="button">Export</button>
        <button class="oc-btn oc-btn--link" type="button">Settings</button>
        <span class="oc-badge oc-badge--module">Sales</span>
        <span class="oc-badge" data-module="green">12 open</span>
      </div>
      <div class="oc-tabset">
        <div class="oc-tab-list" role="tablist">
          <label class="oc-tab-trigger"><input type="radio" name="oc-module-tabs" checked=""> Invoices</label>
          <label class="oc-tab-trigger"><input type="radio" name="oc-module-tabs"> Quotes</label>
          <label class="oc-tab-trigger"><input type="radio" name="oc-module-tabs"> Payments</label>
        </div>
        <div class="oc-tab-panel">Invoices of Company 1.</div>
        <div class="oc-tab-panel">Quotes waiting for an answer.</div>
        <div class="oc-tab-panel">Payments received this month.</div>
      </div>
      <div class="oc-field max-inline-size-xs">
        <label class="oc-field-label" for="oc-module-customer">Customer</label>
        <input class="oc-input" id="oc-module-customer" value="Customer 1">
      </div>
    </div>
    """
}
```

### The ten colours

Generic colour names, each a `light-dark()` pair from the OmniaCSS palette: a dark tone with white text in light mode, a light tone with dark text in dark mode. Every pair reaches 4.5:1 for the text on the button and for module text on the page, so a badge or a link in the module colour stays readable. Switch the theme to compare.

#### Module colour - ten colours

HTML:

```html
<!-- blue, green, purple, gold, cyan, pink, red, orange, teal, slate -->
<div class="gap-0.7 grid inline-size-full align-items-stretch grid-cols-fill-30">
  <div data-module="blue" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>blue</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="green" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>green</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="purple" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>purple</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="gold" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>gold</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="cyan" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>cyan</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="pink" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>pink</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="red" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>red</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="orange" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>orange</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="teal" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>teal</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
  <div data-module="slate" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
    <code>slate</code>
    <button class="oc-btn oc-btn--sm" type="button">Save</button>
    <span class="oc-badge oc-badge--module justify-self-start">Module</span>
  </div>
</div>
```

React:

```tsx
import { Badge, Button } from "@birdycom/omniaui-react";

const modules = ["blue", "green", "purple", "gold", "cyan", "pink", "red", "orange", "teal", "slate"];

export function Example() {
  return (
    <div className="grid gap-3">
      {modules.map((name) => (
        <div key={name} data-module={name}>
          <code>{name}</code>
          <Button size="sm">Save</Button>
          <Badge variant="module">Module</Badge>
        </div>
      ))}
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcButton } from "@birdycom/omniaui-vue";

const modules = ["blue", "green", "purple", "gold", "cyan", "pink", "red", "orange", "teal", "slate"];
</script>

<template>
  <div class="grid gap-3">
    <div v-for="name in modules" :key="name" :data-module="name">
      <code>{{ name }}</code>
      <OcButton size="sm">Save</OcButton>
      <OcBadge variant="module">Module</OcBadge>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-3">
    @foreach (['blue', 'green', 'purple', 'gold', 'cyan', 'pink', 'red', 'orange', 'teal', 'slate'] as $name)
        <div data-module="{{ $name }}">
            <code>{{ $name }}</code>
            <x-oc::button size="sm">Save</x-oc::button>
            <x-oc::badge variant="module">Module</x-oc::badge>
        </div>
    @endforeach
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ModuleSwatches extends Component
{
    /** @var list<string> */
    public array $modules = ['blue', 'green', 'purple', 'gold', 'cyan', 'pink', 'red', 'orange', 'teal', 'slate'];

    public string $saved = '';

    public function save(string $module): void
    {
        $this->saved = $module;
    }

    public function render()
    {
        return view('livewire.module-swatches');
    }
}

{{-- resources/views/livewire/module-swatches.blade.php --}}
<div class="grid gap-3">
    @foreach ($modules as $name)
        <div data-module="{{ $name }}" wire:key="module-{{ $name }}">
            <code>{{ $name }}</code>
            <x-oc::button size="sm" wire:click="save('{{ $name }}')">Save</x-oc::button>
            <x-oc::badge variant="module">Module</x-oc::badge>
        </div>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- blue, green, purple, gold, cyan, pink, red, orange, teal, slate -->
    <div class="gap-0.7 grid inline-size-full align-items-stretch grid-cols-fill-30">
      <div data-module="blue" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>blue</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="green" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>green</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="purple" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>purple</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="gold" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>gold</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="cyan" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>cyan</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="pink" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>pink</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="red" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>red</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="orange" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>orange</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="teal" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>teal</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
      <div data-module="slate" class="p-0.7 round-theme border border-solid border-border gap-0.5 grid align-start bg-card">
        <code>slate</code>
        <button class="oc-btn oc-btn--sm" type="button">Save</button>
        <span class="oc-badge oc-badge--module justify-self-start">Module</span>
      </div>
    </div>
    """
}
```

### Your own colour

A name that is not in the list sets no colour, so you choose it: set `--oc-module` on the same element (a `light-dark()` pair: dark in light mode, light in dark mode). `--oc-module-soft` is mixed from it; set `--oc-module-fg` too when white (light mode) and near-black (dark mode) do not fit your colour.

#### Module colour - your own colour

HTML:

```html
<div data-module="brand" class="gap-1 grid inline-size-full align-items-stretch grid-cols-fit-60" style="--oc-module: light-dark(var(--color-violet-95), var(--color-violet-50))">
  <div class="gap-0.7 grid align-start">
    <div class="gap-0.5 flex flex-wrap align-items-center">
      <button class="oc-btn" type="button">New project</button>
      <span class="oc-badge oc-badge--module">Projects</span>
    </div>
    <div class="oc-field">
      <label class="oc-field-label" for="oc-module-project">Project</label>
      <input class="oc-input" id="oc-module-project" value="Project 1">
    </div>
  </div>
  <a class="oc-launcher" href="#own" aria-current="true">
    <span class="oc-launcher-icon" aria-hidden="true">
      <svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1"></path></svg>
    </span>
    <h3 class="oc-launcher-title">Projects</h3>
    <p class="oc-launcher-description">Plans, hours and files per customer.</p>
  </a>
</div>
```

React:

```tsx
import type { CSSProperties } from "react";
import { Badge, Button, FormField, Input, LauncherCard, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div data-module="brand" style={{ "--oc-module": "light-dark(var(--color-violet-95), var(--color-violet-50))" } as CSSProperties}>
      <Button>New project</Button>
      <Badge variant="module">Projects</Badge>
      <FormField label="Project">
        <Input defaultValue="Project 1" />
      </FormField>
      <LauncherCard
        href="/projects"
        active
        icon={<Webicon name="mdi:account-outline" />}
        title="Projects"
        description="Plans, hours and files per customer."
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcButton, OcFormField, OcInput, OcLauncherCard, OcWebicon } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const project = ref("Project 1");
</script>

<template>
  <div data-module="brand" style="--oc-module: light-dark(var(--color-violet-95), var(--color-violet-50))">
    <OcButton>New project</OcButton>
    <OcBadge variant="module">Projects</OcBadge>
    <OcFormField label="Project">
      <OcInput v-model="project" />
    </OcFormField>
    <OcLauncherCard href="/projects" current title="Projects" description="Plans, hours and files per customer.">
      <template #icon><OcWebicon name="mdi:account-outline" /></template>
    </OcLauncherCard>
  </div>
</template>
```

Blade:

```blade
<div data-module="brand" style="--oc-module: light-dark(var(--color-violet-95), var(--color-violet-50))">
    <x-oc::button>New project</x-oc::button>
    <x-oc::badge variant="module">Projects</x-oc::badge>
    <x-oc::form-field label="Project" for="project">
        <x-oc::input id="project" name="project" value="Project 1" />
    </x-oc::form-field>
    <x-oc::launcher-card href="/projects" active title="Projects" description="Plans, hours and files per customer.">
        <x-slot:icon><x-oc::webicon name="mdi:account-outline" /></x-slot:icon>
    </x-oc::launcher-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectsToolbar extends Component
{
    // A colour per tenant, from your own settings (a light-dark() pair keeps both themes readable).
    public string $color = 'light-dark(var(--color-violet-95), var(--color-violet-50))';

    public function create(): void
    {
        $this->redirect('/projects/create', navigate: true);
    }

    public function render()
    {
        return view('livewire.projects-toolbar');
    }
}

{{-- resources/views/livewire/projects-toolbar.blade.php --}}
<div>
    <div data-module="brand" style="--oc-module: {{ $color }}">
        <x-oc::button wire:click="create">New project</x-oc::button>
        <x-oc::badge variant="module">Projects</x-oc::badge>
        <x-oc::form-field label="Project" for="project">
            <x-oc::input id="project" name="project" value="Project 1" />
        </x-oc::form-field>
        <x-oc::launcher-card href="/projects" active title="Projects" description="Plans, hours and files per customer.">
            <x-slot:icon><x-oc::webicon name="mdi:account-outline" /></x-slot:icon>
        </x-oc::launcher-card>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div data-module="brand" class="gap-1 grid inline-size-full align-items-stretch grid-cols-fit-60" style="--oc-module: light-dark(var(--color-violet-95), var(--color-violet-50))">
      <div class="gap-0.7 grid align-start">
        <div class="gap-0.5 flex flex-wrap align-items-center">
          <button class="oc-btn" type="button">New project</button>
          <span class="oc-badge oc-badge--module">Projects</span>
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="oc-module-project">Project</label>
          <input class="oc-input" id="oc-module-project" value="Project 1">
        </div>
      </div>
      <a class="oc-launcher" href="#own" aria-current="true">
        <span class="oc-launcher-icon" aria-hidden="true">
          <svg data-icon="mdi:account-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1"></path></svg>
        </span>
        <h3 class="oc-launcher-title">Projects</h3>
        <p class="oc-launcher-description">Plans, hours and files per customer.</p>
      </a>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/app-module-color.css` (module header: `packages/blocks/src/parts/app-modulehead-module.css`). Every consumer falls back on the primary token, so a page without a module looks as before.

| Attribute / token | Description |
| --- | --- |
| `data-module="<name>"` | On any element: sets the module tokens for everything inside. Names: blue, green, purple, gold, cyan, pink, red, orange, teal, slate. Another name sets no colour (set `--oc-module` yourself). |
| `--oc-module` | Solid accent: primary button, active tab line, focus ring, launcher border and icon, module header icon. Read as `var(--oc-module, var(--oc-primary))`. |
| `--oc-module-soft` | Tint (12%) for backgrounds: module badge, launcher icon tile, form section icon, sidebar row, module header band. |
| `--oc-module-fg` | Text on the solid accent (white in light mode, near-black in dark mode). Falls back on `--oc-primary-foreground`. |
| `module` prop | React, Vue and Blade on Badge, Button / ButtonLink, LauncherCard, FormSection, Tabs, the form fields and BlockModuleHeader: `data-module` on that component's root. |
| `.oc-badge--module` | Badge in the soft module tint with module text (`variant="module"`); a default badge with its own `data-module` is solid. |

### Palette steps

The OmniaCSS palette tokens (`--color-<name>-<step>`) behind each name; a + is a `color-mix()` in oklab (even, unless a ratio is given).

| Name | Light mode | Dark mode |
| --- | --- | --- |
| `blue` | `blue-40` (chroma max 0.2) | `blue-2` (chroma max 0.12) |
| `green` | `green-60` | `green-10` |
| `purple` | `indigo-20` | `indigo-2` |
| `gold` | `orange-95 + green-95 (80/20)` | `gold-70` |
| `cyan` | `teal-70` | `cyan-90` |
| `pink` | `magenta-95 + pink-95` | `magenta-60 + pink-80` |
| `red` | `red-90` | `red-30` |
| `orange` | `red-90 + orange-95 (35/65)` | `red-30 + orange-60 (35/65)` |
| `teal` | `teal-70 + green-70` | `teal-10 + green-10` |
| `slate` | `stormblue-30` | `stormblue-2` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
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
| `packages/ui/src/parts/app-module-color.css` | Styles |
