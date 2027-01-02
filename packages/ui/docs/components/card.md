# Card

Source: https://omniaui.eu/ui/components/card (version 0.19.11)

A surface that groups related content: a header with title and description, the content and a footer with actions. Every part is optional. Use `.oc-card--sm` for compact cards in lists and dashboards.

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/card.html`.

A card with a header, content and a footer: here a small form. The parts set their own padding, so a card needs no spacing classes.

#### Card

HTML:

```html
<div class="oc-card inline-size-cap-24">
  <div class="oc-card-header">
    <h3 class="oc-card-title">Create project</h3>
    <p class="oc-card-description">Deploy your new project in one click.</p>
  </div>
  <div class="oc-card-content">
    <div class="oc-field">
      <label class="oc-field-label" for="card-project-name">Name</label>
      <input class="oc-input" id="card-project-name" placeholder="My project">
    </div>
    <div class="oc-field">
      <label class="oc-field-label" for="card-framework">Framework</label>
      <select class="oc-select" id="card-framework"><option>Laravel</option><option>Vue</option><option>React</option></select>
    </div>
  </div>
  <div class="oc-card-footer">
    <button type="button" class="oc-btn oc-btn--outline">Cancel</button>
    <button type="button" class="oc-btn">Deploy</button>
  </div>
</div>
```

React:

```tsx
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormField, Input, Select } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [name, setName] = useState("");
  const [framework, setFramework] = useState("Laravel");

  return (
    <Card className="inline-size-cap-24">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one click.</CardDescription>
      </CardHeader>
      <CardContent>
        <FormField label="Name">
          <Input id="card-project-name" placeholder="My project" value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>
        <FormField label="Framework">
          <Select id="card-framework" options={["Laravel", "Vue", "React"]} value={framework} onChange={(e) => setFramework(e.target.value)} />
        </FormField>
      </CardContent>
      <CardFooter>
        <Button type="button" variant="outline">Cancel</Button>
        <Button type="button">Deploy</Button>
      </CardFooter>
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcCard, OcFormField, OcInput, OcSelect } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const name = ref("");
const framework = ref("Laravel");
</script>

<template>
  <OcCard title="Create project" description="Deploy your new project in one click." class="inline-size-cap-24">
    <OcFormField label="Name" for="card-project-name">
      <OcInput id="card-project-name" v-model="name" placeholder="My project" />
    </OcFormField>
    <OcFormField label="Framework" for="card-framework">
      <OcSelect id="card-framework" v-model="framework" :options="['Laravel', 'Vue', 'React']" />
    </OcFormField>
    <template #footer>
      <OcButton variant="outline">Cancel</OcButton>
      <OcButton>Deploy</OcButton>
    </template>
  </OcCard>
</template>
```

Blade:

```blade
<x-oc::card title="Create project" description="Deploy your new project in one click." class="inline-size-cap-24">
    <x-oc::form-field label="Name" for="card-project-name" name="name">
        <x-oc::input id="card-project-name" name="name" placeholder="My project" />
    </x-oc::form-field>
    <x-oc::form-field label="Framework" for="card-framework" name="framework">
        <x-oc::select id="card-framework" name="framework" :options="['laravel' => 'Laravel', 'vue' => 'Vue', 'react' => 'React']" />
    </x-oc::form-field>
    <x-slot:footer>
        <x-oc::button variant="outline">Cancel</x-oc::button>
        <x-oc::button type="submit">Deploy</x-oc::button>
    </x-slot:footer>
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class Card extends Component
{
    #[Validate('required|min:2')]
    public string $name = '';

    #[Validate('required|in:laravel,vue,react')]
    public string $framework = 'laravel';

    public function cancel(): void
    {
        $this->reset();
    }

    public function deploy(): void
    {
        $this->validate();
        // Create the project and start the deploy.
    }

    public function render()
    {
        return view('livewire.card');
    }
}

{{-- resources/views/livewire/card.blade.php --}}
<x-oc::card title="Create project" description="Deploy your new project in one click." class="inline-size-cap-24">
    <x-oc::form-field label="Name" for="card-project-name" name="name">
        <x-oc::wire.input id="card-project-name" model="name" placeholder="My project" />
    </x-oc::form-field>
    <x-oc::form-field label="Framework" for="card-framework" name="framework">
        <x-oc::wire.select id="card-framework" model="framework" :options="['laravel' => 'Laravel', 'vue' => 'Vue', 'react' => 'React']" />
    </x-oc::form-field>
    <x-slot:footer>
        <x-oc::button variant="outline" wire:click="cancel">Cancel</x-oc::button>
        <x-oc::button wire:click="deploy">Deploy</x-oc::button>
    </x-slot:footer>
</x-oc::card>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card inline-size-cap-24">
      <div class="oc-card-header">
        <h3 class="oc-card-title">Create project</h3>
        <p class="oc-card-description">Deploy your new project in one click.</p>
      </div>
      <div class="oc-card-content">
        <div class="oc-field">
          <label class="oc-field-label" for="card-project-name">Name</label>
          <input class="oc-input" id="card-project-name" placeholder="My project">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="card-framework">Framework</label>
          <select class="oc-select" id="card-framework"><option>Laravel</option><option>Vue</option><option>React</option></select>
        </div>
      </div>
      <div class="oc-card-footer">
        <button type="button" class="oc-btn oc-btn--outline">Cancel</button>
        <button type="button" class="oc-btn">Deploy</button>
      </div>
    </div>
    """
}
```

### Header action

`.oc-card-action` inside the header sits in the top-right corner: a menu, a badge or a close button. React: `CardAction`, `CardText` and `CardLink`; Vue and Blade: the `action` slot, the `text` prop and `OcCardLink` / `<x-oc::card.link>`.

#### Card - header action

HTML:

```html
<div class="oc-card inline-size-cap-24">
  <div class="oc-card-header">
    <h3 class="oc-card-title">Team members</h3>
    <p class="oc-card-description">Invite colleagues to this project.</p>
    <div class="oc-card-action"><span class="oc-badge oc-badge--secondary">3 / 5</span></div>
  </div>
  <div class="oc-card-content">
    <p class="oc-card-text">User 1, User 2 and User 3 have access. Two seats are left on your plan.</p>
  </div>
  <div class="oc-card-footer">
    <a class="oc-card-link" href="/projects/1/members">Manage members</a>
  </div>
</div>
```

React:

```tsx
import { Badge, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardLink, CardText, CardTitle } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Card className="inline-size-cap-24">
      <CardHeader>
        <CardTitle>Team members</CardTitle>
        <CardDescription>Invite colleagues to this project.</CardDescription>
        <CardAction><Badge variant="secondary">3 / 5</Badge></CardAction>
      </CardHeader>
      <CardContent>
        <CardText>User 1, User 2 and User 3 have access. Two seats are left on your plan.</CardText>
      </CardContent>
      <CardFooter>
        <CardLink href="/projects/1/members">Manage members</CardLink>
      </CardFooter>
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcCard, OcCardLink } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcCard
    class="inline-size-cap-24"
    title="Team members"
    description="Invite colleagues to this project."
    text="User 1, User 2 and User 3 have access. Two seats are left on your plan."
  >
    <template #action><OcBadge variant="secondary">3 / 5</OcBadge></template>
    <template #footer>
      <OcCardLink href="/projects/1/members">Manage members</OcCardLink>
    </template>
  </OcCard>
</template>
```

Blade:

```blade
<x-oc::card class="inline-size-cap-24" title="Team members" description="Invite colleagues to this project."
    text="User 1, User 2 and User 3 have access. Two seats are left on your plan.">
    <x-slot:action><x-oc::badge variant="secondary">3 / 5</x-oc::badge></x-slot:action>
    <x-slot:footer>
        <x-oc::card.link href="/projects/1/members">Manage members</x-oc::card.link>
    </x-slot:footer>
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CardHeaderAction extends Component
{
    public function render()
    {
        return view('livewire.card-header-action');
    }
}

{{-- resources/views/livewire/card-header-action.blade.php --}}
<x-oc::card class="inline-size-cap-24" title="Team members" description="Invite colleagues to this project."
    text="User 1, User 2 and User 3 have access. Two seats are left on your plan.">
    <x-slot:action><x-oc::badge variant="secondary">3 / 5</x-oc::badge></x-slot:action>
    <x-slot:footer>
        <x-oc::card.link href="/projects/1/members" wire:navigate>Manage members</x-oc::card.link>
    </x-slot:footer>
</x-oc::card>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card inline-size-cap-24">
      <div class="oc-card-header">
        <h3 class="oc-card-title">Team members</h3>
        <p class="oc-card-description">Invite colleagues to this project.</p>
        <div class="oc-card-action"><span class="oc-badge oc-badge--secondary">3 / 5</span></div>
      </div>
      <div class="oc-card-content">
        <p class="oc-card-text">User 1, User 2 and User 3 have access. Two seats are left on your plan.</p>
      </div>
      <div class="oc-card-footer">
        <a class="oc-card-link" href="/projects/1/members">Manage members</a>
      </div>
    </div>
    """
}
```

### Compact cards in a grid

`.oc-card--sm` reduces the padding of every part. In a grid the cards fill their column.

#### Card - compact grid

HTML:

```html
<div class="gap-1 grid inline-size-full grid-cols-fill-48">
  <div class="oc-card oc-card--sm">
    <div class="oc-card-header"><h3 class="oc-card-title">Revenue</h3><p class="oc-card-description">This month</p></div>
    <div class="oc-card-content"><strong>€ 12,480</strong></div>
  </div>
  <div class="oc-card oc-card--sm">
    <div class="oc-card-header"><h3 class="oc-card-title">Invoices</h3><p class="oc-card-description">Open</p></div>
    <div class="oc-card-content"><strong>14</strong></div>
  </div>
  <div class="oc-card oc-card--sm">
    <div class="oc-card-header"><h3 class="oc-card-title">Customers</h3><p class="oc-card-description">Active</p></div>
    <div class="oc-card-content"><strong>238</strong></div>
  </div>
</div>
```

React:

```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@birdycom/omniaui-react";

const stats = [
  { title: "Revenue", description: "This month", value: "€ 12,480" },
  { title: "Invoices", description: "Open", value: "14" },
  { title: "Customers", description: "Active", value: "238" },
];

export function Example() {
  return (
    <div className="gap-1 grid inline-size-full grid-cols-fill-48">
      {stats.map((s) => (
        <Card key={s.title} className="oc-card--sm">
          <CardHeader><CardTitle>{s.title}</CardTitle><CardDescription>{s.description}</CardDescription></CardHeader>
          <CardContent><strong>{s.value}</strong></CardContent>
        </Card>
      ))}
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard } from "@birdycom/omniaui-vue";

const stats = [
  { title: "Revenue", description: "This month", value: "€ 12,480" },
  { title: "Invoices", description: "Open", value: "14" },
  { title: "Customers", description: "Active", value: "238" },
];
</script>

<template>
  <div class="gap-1 grid inline-size-full grid-cols-fill-48">
    <OcCard v-for="s in stats" :key="s.title" size="sm" :title="s.title" :description="s.description">
      <strong>{{ s.value }}</strong>
    </OcCard>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid inline-size-full grid-cols-fill-48">
    <x-oc::card size="sm" title="Revenue" description="This month"><strong>€ 12,480</strong></x-oc::card>
    <x-oc::card size="sm" title="Invoices" description="Open"><strong>14</strong></x-oc::card>
    <x-oc::card size="sm" title="Customers" description="Active"><strong>238</strong></x-oc::card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CardCompactGrid extends Component
{
    public array $stats = [
        ['title' => 'Revenue', 'description' => 'This month', 'value' => '€ 12,480'],
        ['title' => 'Invoices', 'description' => 'Open', 'value' => '14'],
        ['title' => 'Customers', 'description' => 'Active', 'value' => '238'],
    ];

    public function render()
    {
        return view('livewire.card-compact-grid');
    }
}

{{-- resources/views/livewire/card-compact-grid.blade.php --}}
<div class="gap-1 grid inline-size-full grid-cols-fill-48">
    @foreach ($stats as $stat)
        <x-oc::card size="sm" :title="$stat['title']" :description="$stat['description']"><strong>{{ $stat['value'] }}</strong></x-oc::card>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-cols-fill-48">
      <div class="oc-card oc-card--sm">
        <div class="oc-card-header"><h3 class="oc-card-title">Revenue</h3><p class="oc-card-description">This month</p></div>
        <div class="oc-card-content"><strong>€ 12,480</strong></div>
      </div>
      <div class="oc-card oc-card--sm">
        <div class="oc-card-header"><h3 class="oc-card-title">Invoices</h3><p class="oc-card-description">Open</p></div>
        <div class="oc-card-content"><strong>14</strong></div>
      </div>
      <div class="oc-card oc-card--sm">
        <div class="oc-card-header"><h3 class="oc-card-title">Customers</h3><p class="oc-card-description">Active</p></div>
        <div class="oc-card-content"><strong>238</strong></div>
      </div>
    </div>
    """
}
```

### Tone, footer line and equal height

`data-tone` gives a card a border in the tone and a bar on the start side, for a card that asks for attention. `.oc-card--fill` makes the card as high as its grid cell and keeps the footer at the bottom; `.oc-card-footer--divider` draws a line above the footer and `--end` puts the actions on the end side. The three cards are as high as the tallest one and their footers line up. Drag the preview to tablet width to see them wrap.

#### Card - tone, footer line and equal height

HTML:

```html
<div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-56">
  <article class="oc-card oc-card--sm oc-card--fill" data-tone="primary">
    <div class="oc-card-header"><h3 class="oc-card-title">Import</h3><p class="oc-card-description">Working</p></div>
    <div class="oc-card-content">Reading 240 of 1,200 rows.</div>
    <div class="oc-card-footer oc-card-footer--divider oc-card-footer--end"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Stop</button></div>
  </article>
  <article class="oc-card oc-card--sm oc-card--fill" data-tone="warning">
    <div class="oc-card-header"><h3 class="oc-card-title">Export</h3><p class="oc-card-description">Waiting for you</p></div>
    <div class="oc-card-content">Choose the period before the export can start. The file is ready a few seconds later.</div>
    <div class="oc-card-footer oc-card-footer--divider oc-card-footer--end"><button class="oc-btn oc-btn--sm" type="button">Choose</button></div>
  </article>
  <article class="oc-card oc-card--sm oc-card--fill" data-tone="destructive">
    <div class="oc-card-header"><h3 class="oc-card-title">Backup</h3><p class="oc-card-description">Failed</p></div>
    <div class="oc-card-content">The disk is full.</div>
    <div class="oc-card-footer oc-card-footer--divider oc-card-footer--end"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Try again</button></div>
  </article>
</div>
```

React:

```tsx
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@birdycom/omniaui-react";

// fill: as high as the grid cell, footer at the bottom. CardFooter divider: a line above it; end: actions on the end side.
export function Example() {
  return (
    <div className="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-56">
      <Card fill className="oc-card--sm" data-tone="primary">
        <CardHeader><CardTitle>Import</CardTitle><CardDescription>Working</CardDescription></CardHeader>
        <CardContent>Reading 240 of 1,200 rows.</CardContent>
        <CardFooter divider end><Button type="button" variant="outline" size="sm">Stop</Button></CardFooter>
      </Card>
      <Card fill className="oc-card--sm" data-tone="warning">
        <CardHeader><CardTitle>Export</CardTitle><CardDescription>Waiting for you</CardDescription></CardHeader>
        <CardContent>Choose the period before the export can start. The file is ready a few seconds later.</CardContent>
        <CardFooter divider end><Button type="button" size="sm">Choose</Button></CardFooter>
      </Card>
      <Card fill className="oc-card--sm" data-tone="destructive">
        <CardHeader><CardTitle>Backup</CardTitle><CardDescription>Failed</CardDescription></CardHeader>
        <CardContent>The disk is full.</CardContent>
        <CardFooter divider end><Button type="button" variant="outline" size="sm">Try again</Button></CardFooter>
      </Card>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- fill: as high as the grid cell, footer at the bottom. footer-divider: a line above the footer; footer-end: actions on the end side. -->
  <div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-56">
    <OcCard size="sm" fill footer-divider footer-end v-bind="{ 'data-tone': 'primary' }" title="Import" description="Working">
      Reading 240 of 1,200 rows.
      <template #footer><OcButton variant="outline" size="sm">Stop</OcButton></template>
    </OcCard>
    <OcCard size="sm" fill footer-divider footer-end v-bind="{ 'data-tone': 'warning' }" title="Export" description="Waiting for you">
      Choose the period before the export can start. The file is ready a few seconds later.
      <template #footer><OcButton size="sm">Choose</OcButton></template>
    </OcCard>
    <OcCard size="sm" fill footer-divider footer-end v-bind="{ 'data-tone': 'destructive' }" title="Backup" description="Failed">
      The disk is full.
      <template #footer><OcButton variant="outline" size="sm">Try again</OcButton></template>
    </OcCard>
  </div>
</template>
```

Blade:

```blade
{{-- fill: as high as the grid cell, footer at the bottom. footer-divider: a line above the footer; footer-end: actions on the end side. --}}
<div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-56">
    <x-oc::card size="sm" fill footer-divider footer-end data-tone="primary" title="Import" description="Working">
        Reading 240 of 1,200 rows.
        <x-slot:footer><x-oc::button variant="outline" size="sm">Stop</x-oc::button></x-slot:footer>
    </x-oc::card>
    <x-oc::card size="sm" fill footer-divider footer-end data-tone="warning" title="Export" description="Waiting for you">
        Choose the period before the export can start. The file is ready a few seconds later.
        <x-slot:footer><x-oc::button size="sm">Choose</x-oc::button></x-slot:footer>
    </x-oc::card>
    <x-oc::card size="sm" fill footer-divider footer-end data-tone="destructive" title="Backup" description="Failed">
        The disk is full.
        <x-slot:footer><x-oc::button variant="outline" size="sm">Try again</x-oc::button></x-slot:footer>
    </x-oc::card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CardToneFooterLineAndEqualHeight extends Component
{
    /** One card per job: tone, status and text. */
    public array $jobs = [
        'import' => ['tone' => 'primary', 'status' => 'Working', 'text' => 'Reading 240 of 1,200 rows.'],
        'export' => ['tone' => 'warning', 'status' => 'Waiting for you', 'text' => 'Choose the period before the export can start. The file is ready a few seconds later.'],
        'backup' => ['tone' => 'destructive', 'status' => 'Failed', 'text' => 'The disk is full.'],
    ];

    public function stop(): void
    {
        $this->jobs['import'] = ['tone' => 'warning', 'status' => 'Stopped', 'text' => 'Stopped after 240 of 1,200 rows.'];
    }

    public function retry(): void
    {
        $this->jobs['backup'] = ['tone' => 'primary', 'status' => 'Working', 'text' => 'Writing the backup again.'];
    }

    public function render()
    {
        return view('livewire.card-tone-footer-line-and-equal-height');
    }
}

{{-- resources/views/livewire/card-tone-footer-line-and-equal-height.blade.php --}}
<div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-56">
    <x-oc::card size="sm" fill footer-divider footer-end :data-tone="$jobs['import']['tone']" title="Import" :description="$jobs['import']['status']">
        {{ $jobs['import']['text'] }}
        <x-slot:footer><x-oc::button variant="outline" size="sm" wire:click="stop">Stop</x-oc::button></x-slot:footer>
    </x-oc::card>
    <x-oc::card size="sm" fill footer-divider footer-end :data-tone="$jobs['export']['tone']" title="Export" :description="$jobs['export']['status']">
        {{ $jobs['export']['text'] }}
        <x-slot:footer><x-oc::button size="sm">Choose</x-oc::button></x-slot:footer>
    </x-oc::card>
    <x-oc::card size="sm" fill footer-divider footer-end :data-tone="$jobs['backup']['tone']" title="Backup" :description="$jobs['backup']['status']">
        {{ $jobs['backup']['text'] }}
        <x-slot:footer><x-oc::button variant="outline" size="sm" wire:click="retry">Try again</x-oc::button></x-slot:footer>
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-56">
      <article class="oc-card oc-card--sm oc-card--fill" data-tone="primary">
        <div class="oc-card-header"><h3 class="oc-card-title">Import</h3><p class="oc-card-description">Working</p></div>
        <div class="oc-card-content">Reading 240 of 1,200 rows.</div>
        <div class="oc-card-footer oc-card-footer--divider oc-card-footer--end"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Stop</button></div>
      </article>
      <article class="oc-card oc-card--sm oc-card--fill" data-tone="warning">
        <div class="oc-card-header"><h3 class="oc-card-title">Export</h3><p class="oc-card-description">Waiting for you</p></div>
        <div class="oc-card-content">Choose the period before the export can start. The file is ready a few seconds later.</div>
        <div class="oc-card-footer oc-card-footer--divider oc-card-footer--end"><button class="oc-btn oc-btn--sm" type="button">Choose</button></div>
      </article>
      <article class="oc-card oc-card--sm oc-card--fill" data-tone="destructive">
        <div class="oc-card-header"><h3 class="oc-card-title">Backup</h3><p class="oc-card-description">Failed</p></div>
        <div class="oc-card-content">The disk is full.</div>
        <div class="oc-card-footer oc-card-footer--divider oc-card-footer--end"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Try again</button></div>
      </article>
    </div>
    """
}
```

### Accent band

A card that belongs to one mode or tone: `.oc-card--accent` with `data-tone` draws a 2px border in that color, and `.oc-card-band` puts a soft band in the same color at the top, with a [mode badge](./mode-badge.md), a title with one line under it, and a status. `data-active="false"` marks the set that is not in use now: a dashed border and a calm band, still easy to read. The band runs from border to border (an accent card has no padding of its own; the text sits in `.oc-card-content`) and has a fixed minimum height, `--oc-card-band-min-h` (4.25rem), so it does not jump when the status comes or goes. Here the cards sit in an `.oc-card-grid--bands` (see [bands in a row](./card.md#bands)): the bands share a row, so both are as high as the tallest one (the status wraps under the title on a narrow card), without a height to guess.

#### Card - accent band

HTML:

```html
<div class="oc-card-grid oc-card-grid--bands w-full oc-card-grid--min-16 oc-card-grid--gap-0.5">
  <article class="oc-card oc-card--accent oc-card--fill" data-tone="test">
    <div class="oc-card-band">
      <span class="oc-mode-badge oc-mode-badge--lg" data-mode="test">Test</span>
      <p class="oc-card-band__title">Codes for the test round<small>Try the route with your own team first.</small></p>
      <span class="oc-badge oc-badge--outline">Now active</span>
    </div>
    <div class="oc-card-content">Team codes start with T. They stop working when the live round starts.</div>
  </article>
  <article class="oc-card oc-card--accent oc-card--fill" data-tone="live" data-active="false">
    <div class="oc-card-band">
      <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
      <p class="oc-card-band__title">Codes for the live round<small>For the players on the day itself.</small></p>
    </div>
    <div class="oc-card-content">Team codes start with L. Hand them out on the day.</div>
  </article>
</div>
```

React:

```tsx
<Card accent="test" fill>
  <CardBand start={<ModeBadge mode="test" size="lg" />} title="Codes for the test round" description="Try the route with your own team first.">
    <Badge variant="outline">Now active</Badge>
  </CardBand>
  <CardContent>Team codes start with T. They stop working when the live round starts.</CardContent>
</Card>
<Card accent="live" inactive fill>
  <CardBand start={<ModeBadge mode="live" size="lg" />} title="Codes for the live round" description="For the players on the day itself." />
  <CardContent>Team codes start with L. Hand them out on the day.</CardContent>
</Card>
```

Vue:

```vue
<OcCard accent="test" fill>
  <template #band>
    <OcCardBand title="Codes for the test round" description="Try the route with your own team first.">
      <template #start><OcModeBadge mode="test" size="lg" /></template>
      <OcBadge variant="outline">Now active</OcBadge>
    </OcCardBand>
  </template>
  Team codes start with T. They stop working when the live round starts.
</OcCard>
<OcCard accent="live" inactive fill>
  <template #band><OcCardBand title="Codes for the live round" description="For the players on the day itself."><template #start><OcModeBadge mode="live" size="lg" /></template></OcCardBand></template>
  Team codes start with L. Hand them out on the day.
</OcCard>
```

Blade:

```blade
<x-oc::card accent="test" fill>
    <x-slot:band>
        <x-oc::card-band title="Codes for the test round" description="Try the route with your own team first.">
            <x-slot:start><x-oc::mode-badge mode="test" size="lg" /></x-slot:start>
            <x-oc::badge variant="outline">Now active</x-oc::badge>
        </x-oc::card-band>
    </x-slot:band>
    Team codes start with T. They stop working when the live round starts.
</x-oc::card>
<x-oc::card accent="live" inactive fill>
    <x-slot:band><x-oc::card-band title="Codes for the live round" description="For the players on the day itself."><x-slot:start><x-oc::mode-badge mode="live" size="lg" /></x-slot:start></x-oc::card-band></x-slot:band>
    Team codes start with L. Hand them out on the day.
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CardAccentBand extends Component
{
    public function render()
    {
        return view('livewire.card-accent-band');
    }
}

{{-- resources/views/livewire/card-accent-band.blade.php --}}
<div>
    <x-oc::card accent="test" fill>
        <x-slot:band>
            <x-oc::card-band title="Codes for the test round" description="Try the route with your own team first.">
                <x-slot:start><x-oc::mode-badge mode="test" size="lg" /></x-slot:start>
                <x-oc::badge variant="outline">Now active</x-oc::badge>
            </x-oc::card-band>
        </x-slot:band>
        Team codes start with T. They stop working when the live round starts.
    </x-oc::card>
    <x-oc::card accent="live" inactive fill>
        <x-slot:band><x-oc::card-band title="Codes for the live round" description="For the players on the day itself."><x-slot:start><x-oc::mode-badge mode="live" size="lg" /></x-slot:start></x-oc::card-band></x-slot:band>
        Team codes start with L. Hand them out on the day.
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--bands w-full oc-card-grid--min-16 oc-card-grid--gap-0.5">
      <article class="oc-card oc-card--accent oc-card--fill" data-tone="test">
        <div class="oc-card-band">
          <span class="oc-mode-badge oc-mode-badge--lg" data-mode="test">Test</span>
          <p class="oc-card-band__title">Codes for the test round<small>Try the route with your own team first.</small></p>
          <span class="oc-badge oc-badge--outline">Now active</span>
        </div>
        <div class="oc-card-content">Team codes start with T. They stop working when the live round starts.</div>
      </article>
      <article class="oc-card oc-card--accent oc-card--fill" data-tone="live" data-active="false">
        <div class="oc-card-band">
          <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
          <p class="oc-card-band__title">Codes for the live round<small>For the players on the day itself.</small></p>
        </div>
        <div class="oc-card-content">Team codes start with L. Hand them out on the day.</div>
      </article>
    </div>
    """
}
```

### Bands in a row, without a fixed height

Put the cards in an `.oc-card-grid--bands` (React `<CardGrid bands>`, Vue `<OcCardGrid bands>`, Blade `<x-oc::card.grid bands>`; `min` and `gap` set the column width and the gap): the cards share their rows (CSS subgrid), so the bands of the cards side by side are as high as the highest band, also with a longer translation or larger text, and the content below starts on one line. No `--oc-card-band-min-h` to guess. A card with a footer takes three rows, and the footers line up too.

#### Card - bands in a row

HTML:

```html
<div class="oc-card-grid oc-card-grid--bands w-full oc-card-grid--gap-1 oc-card-grid--min-15">
  <article class="oc-card oc-card--accent" data-tone="test">
    <div class="oc-card-band">
      <span class="oc-mode-badge oc-mode-badge--lg" data-mode="test">Test</span>
      <p class="oc-card-band__title">Codes for the test round<small>Try the route with your own team first, before the players arrive.</small></p>
      <span class="oc-badge oc-badge--outline">Now active</span>
    </div>
    <div class="oc-card-content">Team codes start with T.</div>
  </article>
  <article class="oc-card oc-card--accent" data-tone="live" data-active="false">
    <div class="oc-card-band">
      <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
      <p class="oc-card-band__title">Codes for the live round<small>For the players.</small></p>
    </div>
    <div class="oc-card-content">Team codes start with L. Hand them out on the day.</div>
  </article>
</div>
```

React:

```tsx
import { Badge, Card, CardBand, CardContent, CardGrid, ModeBadge } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <CardGrid bands min="15rem" gap="1rem" className="w-full">
      <Card accent="test">
        <CardBand
          start={<ModeBadge mode="test" size="lg" />}
          title="Codes for the test round"
          description="Try the route with your own team first, before the players arrive."
        >
          <Badge variant="outline">Now active</Badge>
        </CardBand>
        <CardContent>Team codes start with T.</CardContent>
      </Card>
      <Card accent="live" inactive>
        <CardBand start={<ModeBadge mode="live" size="lg" />} title="Codes for the live round" description="For the players." />
        <CardContent>Team codes start with L. Hand them out on the day.</CardContent>
      </Card>
    </CardGrid>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcCard, OcCardBand, OcCardGrid, OcModeBadge } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcCardGrid bands min="15rem" gap="1rem" class="w-full">
    <OcCard accent="test">
      <template #band>
        <OcCardBand title="Codes for the test round" description="Try the route with your own team first, before the players arrive.">
          <template #start><OcModeBadge mode="test" size="lg" /></template>
          <OcBadge variant="outline">Now active</OcBadge>
        </OcCardBand>
      </template>
      Team codes start with T.
    </OcCard>
    <OcCard accent="live" inactive>
      <template #band>
        <OcCardBand title="Codes for the live round" description="For the players.">
          <template #start><OcModeBadge mode="live" size="lg" /></template>
        </OcCardBand>
      </template>
      Team codes start with L. Hand them out on the day.
    </OcCard>
  </OcCardGrid>
</template>
```

Blade:

```blade
<x-oc::card.grid bands min="15rem" gap="1rem" class="w-full">
    <x-oc::card accent="test">
        <x-slot:band>
            <x-oc::card-band title="Codes for the test round" description="Try the route with your own team first, before the players arrive.">
                <x-slot:start><x-oc::mode-badge mode="test" size="lg" /></x-slot:start>
                <x-oc::badge variant="outline">Now active</x-oc::badge>
            </x-oc::card-band>
        </x-slot:band>
        Team codes start with T.
    </x-oc::card>
    <x-oc::card accent="live" inactive>
        <x-slot:band>
            <x-oc::card-band title="Codes for the live round" description="For the players.">
                <x-slot:start><x-oc::mode-badge mode="live" size="lg" /></x-slot:start>
            </x-oc::card-band>
        </x-slot:band>
        Team codes start with L. Hand them out on the day.
    </x-oc::card>
</x-oc::card.grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CardBandsInARow extends Component
{
    public function render()
    {
        return view('livewire.card-bands-in-a-row');
    }
}

{{-- resources/views/livewire/card-bands-in-a-row.blade.php --}}
<x-oc::card.grid bands min="15rem" gap="1rem" class="w-full">
    <x-oc::card accent="test">
        <x-slot:band>
            <x-oc::card-band title="Codes for the test round" description="Try the route with your own team first, before the players arrive.">
                <x-slot:start><x-oc::mode-badge mode="test" size="lg" /></x-slot:start>
                <x-oc::badge variant="outline">Now active</x-oc::badge>
            </x-oc::card-band>
        </x-slot:band>
        Team codes start with T.
    </x-oc::card>
    <x-oc::card accent="live" inactive>
        <x-slot:band>
            <x-oc::card-band title="Codes for the live round" description="For the players.">
                <x-slot:start><x-oc::mode-badge mode="live" size="lg" /></x-slot:start>
            </x-oc::card-band>
        </x-slot:band>
        Team codes start with L. Hand them out on the day.
    </x-oc::card>
</x-oc::card.grid>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--bands w-full oc-card-grid--gap-1 oc-card-grid--min-15">
      <article class="oc-card oc-card--accent" data-tone="test">
        <div class="oc-card-band">
          <span class="oc-mode-badge oc-mode-badge--lg" data-mode="test">Test</span>
          <p class="oc-card-band__title">Codes for the test round<small>Try the route with your own team first, before the players arrive.</small></p>
          <span class="oc-badge oc-badge--outline">Now active</span>
        </div>
        <div class="oc-card-content">Team codes start with T.</div>
      </article>
      <article class="oc-card oc-card--accent" data-tone="live" data-active="false">
        <div class="oc-card-band">
          <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
          <p class="oc-card-band__title">Codes for the live round<small>For the players.</small></p>
        </div>
        <div class="oc-card-content">Team codes start with L. Hand them out on the day.</div>
      </article>
    </div>
    """
}
```

### Cards in a grid: every part on one line

`.oc-card-grid--subgrid` (React `<CardGrid subgrid>`, Vue `<OcCardGrid subgrid>`, Blade `<x-oc::card.grid subgrid>`): the cards share the rows of the grid (CSS subgrid). Each part of a card takes a row, and a header with a title and a description takes two, so the titles, the descriptions, the content and the footers of the cards side by side start on one line, whether a description runs one line or three. The cards are equally high. It works for any card in the grid (product, tint, media and toggle field cards too); the grid counts the parts of its fullest card, up to ten. `tracks` (`--oc-card-tracks`) sizes those rows; give the part that differs in length a `1fr` row (here the description: `auto 1fr auto auto`) and the cards are equally high across rows too. For a card with bands use `--bands`.

#### Card - subgrid

HTML:

```html
<div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--gap-1 oc-card-grid--min-14 oc-card-grid--tracks-auto-1fr-auto-auto">
  <article class="oc-card">
    <div class="oc-card-header"><h3 class="oc-card-title">Starter</h3><p class="oc-card-description">For a small team that starts today.</p></div>
    <div class="oc-card-content">3 users</div>
    <div class="oc-card-footer"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Choose Starter</button></div>
  </article>
  <article class="oc-card">
    <div class="oc-card-header"><h3 class="oc-card-title">Business</h3><p class="oc-card-description">For a company with several departments, sites and their own approval flow.</p></div>
    <div class="oc-card-content">25 users</div>
    <div class="oc-card-footer"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Choose Business</button></div>
  </article>
  <article class="oc-card">
    <div class="oc-card-header"><h3 class="oc-card-title">Enterprise</h3><p class="oc-card-description">For groups.</p></div>
    <div class="oc-card-content">Unlimited users</div>
    <div class="oc-card-footer"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Contact us</button></div>
  </article>
</div>
```

React:

```tsx
import { Button, Card, CardContent, CardDescription, CardFooter, CardGrid, CardHeader, CardTitle } from "@birdycom/omniaui-react";

const plans = [
  { name: "Starter", description: "For a small team that starts today.", content: "3 users", action: "Choose Starter" },
  { name: "Business", description: "For a company with several departments, sites and their own approval flow.", content: "25 users", action: "Choose Business" },
  { name: "Enterprise", description: "For groups.", content: "Unlimited users", action: "Contact us" },
];

export function Example() {
  return (
    <CardGrid subgrid min="14rem" gap="1rem" tracks="auto 1fr auto auto">
      {plans.map((plan) => (
        <Card key={plan.name}>
          <CardHeader><CardTitle>{plan.name}</CardTitle><CardDescription>{plan.description}</CardDescription></CardHeader>
          <CardContent>{plan.content}</CardContent>
          <CardFooter><Button variant="outline" size="sm">{plan.action}</Button></CardFooter>
        </Card>
      ))}
    </CardGrid>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcCard, OcCardGrid } from "@birdycom/omniaui-vue";

const plans = [
  { name: "Starter", description: "For a small team that starts today.", content: "3 users", action: "Choose Starter" },
  { name: "Business", description: "For a company with several departments, sites and their own approval flow.", content: "25 users", action: "Choose Business" },
  { name: "Enterprise", description: "For groups.", content: "Unlimited users", action: "Contact us" },
];
</script>

<template>
  <OcCardGrid subgrid min="14rem" gap="1rem" tracks="auto 1fr auto auto">
    <OcCard v-for="plan in plans" :key="plan.name" :title="plan.name" :description="plan.description">
      {{ plan.content }}
      <template #footer><OcButton variant="outline" size="sm">{{ plan.action }}</OcButton></template>
    </OcCard>
  </OcCardGrid>
</template>
```

Blade:

```blade
<x-oc::card.grid subgrid min="14rem" gap="1rem" tracks="auto 1fr auto auto">
    @foreach ([
        ['name' => 'Starter', 'description' => 'For a small team that starts today.', 'content' => '3 users', 'action' => 'Choose Starter'],
        ['name' => 'Business', 'description' => 'For a company with several departments, sites and their own approval flow.', 'content' => '25 users', 'action' => 'Choose Business'],
        ['name' => 'Enterprise', 'description' => 'For groups.', 'content' => 'Unlimited users', 'action' => 'Contact us'],
    ] as $plan)
        <x-oc::card :title="$plan['name']" :description="$plan['description']">
            {{ $plan['content'] }}
            <x-slot:footer><x-oc::button variant="outline" size="sm">{{ $plan['action'] }}</x-oc::button></x-slot:footer>
        </x-oc::card>
    @endforeach
</x-oc::card.grid>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PlanCards extends Component
{
    public array $plans = [
        ['name' => 'Starter', 'description' => 'For a small team that starts today.', 'content' => '3 users', 'action' => 'Choose Starter'],
        ['name' => 'Business', 'description' => 'For a company with several departments, sites and their own approval flow.', 'content' => '25 users', 'action' => 'Choose Business'],
        ['name' => 'Enterprise', 'description' => 'For groups.', 'content' => 'Unlimited users', 'action' => 'Contact us'],
    ];

    public function choose(string $name): void
    {
        // your own action
    }

    public function render()
    {
        return view('livewire.plan-cards');
    }
}

{{-- resources/views/livewire/plan-cards.blade.php --}}
<div>
    <x-oc::card.grid subgrid min="14rem" gap="1rem" tracks="auto 1fr auto auto">
        @foreach ($plans as $plan)
            <x-oc::card :title="$plan['name']" :description="$plan['description']" wire:key="plan-{{ $plan['name'] }}">
                {{ $plan['content'] }}
                <x-slot:footer><x-oc::button variant="outline" size="sm" wire:click="choose('{{ $plan['name'] }}')">{{ $plan['action'] }}</x-oc::button></x-slot:footer>
            </x-oc::card>
        @endforeach
    </x-oc::card.grid>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--gap-1 oc-card-grid--min-14 oc-card-grid--tracks-auto-1fr-auto-auto">
      <article class="oc-card">
        <div class="oc-card-header"><h3 class="oc-card-title">Starter</h3><p class="oc-card-description">For a small team that starts today.</p></div>
        <div class="oc-card-content">3 users</div>
        <div class="oc-card-footer"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Choose Starter</button></div>
      </article>
      <article class="oc-card">
        <div class="oc-card-header"><h3 class="oc-card-title">Business</h3><p class="oc-card-description">For a company with several departments, sites and their own approval flow.</p></div>
        <div class="oc-card-content">25 users</div>
        <div class="oc-card-footer"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Choose Business</button></div>
      </article>
      <article class="oc-card">
        <div class="oc-card-header"><h3 class="oc-card-title">Enterprise</h3><p class="oc-card-description">For groups.</p></div>
        <div class="oc-card-content">Unlimited users</div>
        <div class="oc-card-footer"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Contact us</button></div>
      </article>
    </div>
    """
}
```

### Bare card

A bare card is the surface without padding and without clipping (`.oc-card--bare`): your own parts go straight in, a table runs from edge to edge and a menu inside may stick out. React `<Card bare>`; Vue and Blade `bare` also leave out the `.oc-card-content` wrapper. `CardAction` (`.oc-card-action`) sits in the top-right corner of the header.

#### Card - bare

HTML:

```html
<div class="oc-card oc-card--bare max-inline-size-md">
  <div class="oc-card-header">
    <h3 class="oc-card-title">Open invoices</h3>
    <p class="oc-card-description">Waiting for payment</p>
    <div class="oc-card-action"><span class="oc-badge">2</span></div>
  </div>
  <table class="oc-table">
    <thead><tr><th>Customer</th><th>Amount</th></tr></thead>
    <tbody>
      <tr><td>Customer 1</td><td>&euro; 1.250,00</td></tr>
      <tr><td>Customer 2</td><td>&euro; 480,50</td></tr>
    </tbody>
  </table>
  <div class="oc-card-footer oc-card-footer--divider">Total &euro; 1.730,50</div>
</div>
```

React:

```tsx
import { Badge, Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Card bare className="max-inline-size-md">
      <CardHeader>
        <CardTitle>Open invoices</CardTitle>
        <CardDescription>Waiting for payment</CardDescription>
        <CardAction><Badge>2</Badge></CardAction>
      </CardHeader>
      <table className="oc-table">
        <thead><tr><th>Customer</th><th>Amount</th></tr></thead>
        <tbody>
          <tr><td>Customer 1</td><td>&euro; 1.250,00</td></tr>
          <tr><td>Customer 2</td><td>&euro; 480,50</td></tr>
        </tbody>
      </table>
      <CardFooter divider>Total &euro; 1.730,50</CardFooter>
    </Card>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcCard title="Open invoices" description="Waiting for payment" bare footer-divider class="max-inline-size-md">
    <template #action><OcBadge>2</OcBadge></template>
    <table class="oc-table">
      <thead><tr><th>Customer</th><th>Amount</th></tr></thead>
      <tbody>
        <tr><td>Customer 1</td><td>&euro; 1.250,00</td></tr>
        <tr><td>Customer 2</td><td>&euro; 480,50</td></tr>
      </tbody>
    </table>
    <template #footer>Total &euro; 1.730,50</template>
  </OcCard>
</template>
```

Blade:

```blade
<x-oc::card title="Open invoices" description="Waiting for payment" bare footer-divider class="max-inline-size-md">
    <x-slot:action><x-oc::badge>2</x-oc::badge></x-slot:action>
    <table class="oc-table">
        <thead><tr><th>Customer</th><th>Amount</th></tr></thead>
        <tbody>
            <tr><td>Customer 1</td><td>&euro; 1.250,00</td></tr>
            <tr><td>Customer 2</td><td>&euro; 480,50</td></tr>
        </tbody>
    </table>
    <x-slot:footer>Total &euro; 1.730,50</x-slot:footer>
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CardBare extends Component
{
    /** @var array<int, array{customer: string, amount: string}> */
    public array $invoices = [
        ['customer' => 'Customer 1', 'amount' => '1.250,00'],
        ['customer' => 'Customer 2', 'amount' => '480,50'],
    ];

    public function render()
    {
        return view('livewire.card-bare');
    }
}

{{-- resources/views/livewire/card-bare.blade.php --}}
<div>
    <x-oc::card title="Open invoices" description="Waiting for payment" bare footer-divider class="max-inline-size-md">
        <x-slot:action><x-oc::badge>{{ count($invoices) }}</x-oc::badge></x-slot:action>
        <table class="oc-table">
            <thead><tr><th>Customer</th><th>Amount</th></tr></thead>
            <tbody>
                @foreach ($invoices as $invoice)
                    <tr wire:key="invoice-{{ $loop->index }}"><td>{{ $invoice['customer'] }}</td><td>&euro; {{ $invoice['amount'] }}</td></tr>
                @endforeach
            </tbody>
        </table>
        <x-slot:footer>{{ count($invoices) }} open</x-slot:footer>
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card oc-card--bare max-inline-size-md">
      <div class="oc-card-header">
        <h3 class="oc-card-title">Open invoices</h3>
        <p class="oc-card-description">Waiting for payment</p>
        <div class="oc-card-action"><span class="oc-badge">2</span></div>
      </div>
      <table class="oc-table">
        <thead><tr><th>Customer</th><th>Amount</th></tr></thead>
        <tbody>
          <tr><td>Customer 1</td><td>&euro; 1.250,00</td></tr>
          <tr><td>Customer 2</td><td>&euro; 480,50</td></tr>
        </tbody>
      </table>
      <div class="oc-card-footer oc-card-footer--divider">Total &euro; 1.730,50</div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-card-background`, `--oc-card-foreground`, `--oc-card-border`), so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-card` | The surface: background, border and radius. |
| `.oc-card--sm` | Compact: less padding in header, content and footer. |
| `.oc-card-header` | Title and description, stacked. |
| `.oc-card-title` | The heading (any heading level that fits the page). |
| `.oc-card-description` | Muted line under the title. |
| `.oc-card-action` | Inside the header: placed in the top-right corner. |
| `.oc-card-content` | The body. |
| `.oc-card-footer` | Actions in a row. |
| `.oc-card-footer--divider / --end` | A line above the footer / the actions on the end side. |
| `.oc-card--fill` | The card takes the full height of its grid or flex cell; the content grows and the footer stays at the bottom. React / Vue / Blade: `fill`. |
| `data-tone="primary \| info \| success \| warning \| destructive"` | A border in the tone and a 3px bar on the start side. Own color: `--oc-card-tone`. |
| `.oc-card--accent[data-tone]` | A 2px border in the tone: `primary`, `info`, `success`, `warning`, `destructive`, or the modes `test` / `live`. `data-active="false"`: dashed, for a set that is not in use now. React / Vue / Blade: `accent`, `inactive`. |
| `.oc-card-grid--subgrid` | v0.18.0: on an `.oc-card-grid`: the cards share the rows of the grid (subgrid), one row per part (a header with a description: two), so every part lines up with the cards beside it. Prop `subgrid` on `CardGrid` / `OcCardGrid` / `<x-oc::card.grid>`; `--oc-card-rows` on the grid sets the number of rows yourself; `tracks` / `--oc-card-tracks` sizes them (`auto 1fr auto auto`: equally high across rows too). |
| `.oc-card-grid--bands` | On an `.oc-card-grid`: the cards share their rows (subgrid), so bands, content and footers of cards side by side line up without a fixed height. |
| `.oc-card-band` | Soft band at the top of an accent card, from border to border, at least `--oc-card-band-min-h` (4.25rem) high: a badge, `.oc-card-band__title` (with a `<small>` line) and a status. React `<CardBand>`, Vue `<OcCardBand>` (slot `band` of the card), Blade `<x-oc::card-band>`. |
| `.oc-card-link` / `.oc-card-text` | A text link in the primary color / muted body text. |
| `.oc-card--bare` | The card surface without padding and without clipping (`overflow: visible`): a table edge to edge, a menu that may stick out. React `bare`; Vue and Blade `bare` (also without the `.oc-card-content` wrapper). |

## Framework wrappers

React exports one component per part; Vue and Blade take `title`, `description` and `size` props with a `footer` slot. The footer line and end-side actions: `<CardFooter divider end>` in React, `footer-divider` / `footer-end` on the card in Vue and Blade; `bare` puts the content in without the `.oc-card-content` wrapper.

```html
<!-- React -->
<Card>
  <CardHeader><CardTitle>Create project</CardTitle><CardDescription>Deploy in one click.</CardDescription></CardHeader>
  <CardContent>…</CardContent>
  <CardFooter><button className="oc-btn">Deploy</button></CardFooter>
</Card>
<!-- Vue -->
<OcCard title="Create project" description="Deploy in one click.">
  …
  <template #footer><button class="oc-btn">Deploy</button></template>
</OcCard>
<!-- Laravel Blade -->
<x-oc::card title="Create project" description="Deploy in one click." size="sm">
  …
  <x-slot:footer><button class="oc-btn">Deploy</button></x-slot:footer>
</x-oc::card>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/card.json` (also in the npm package).

### React

#### `<Card>`

`.oc-card` (with `accent`: `.oc-card--accent[data-tone]`, with `bare`: `.oc-card--bare`)

| Prop | Type | Description |
| --- | --- | --- |
| `accent` | `CardTone` | A 2px border in this tone or mode (`oc-card--accent` + data-tone); pair with `<CardBand>` for a band at the top. |
| `inactive` | `boolean` | With `accent`: a set that is not in use now (dashed border, calm band). |
| `fill` | `boolean` | As high as its grid or flex cell, content grows, footer at the bottom (`oc-card--fill`): equal cards in a row. |
| `bare` | `boolean` | 0.18.0: no padding and no clipping (`oc-card--bare`): your own parts go straight in, a menu may stick out. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcCard>`

Card with header, content and footer. Slots: band (an OcCardBand at the top), header (replaces title/description), default (content), footer. Classes: .oc-card--sm accent: a 2px border in a tone or mode (.oc-card--accent[data-tone]); inactive: not in use now (dashed border, calm band). fill: as high as its grid or flex cell, footer at the bottom (.oc-card--fill), for equal cards in a row. footerDivider / footerEnd: a line above the footer / the actions on the end side; footerClass: more classes for the footer. bare: the default slot goes in as it is, without the .oc-card-content wrapper (a media block, a table, your own parts); 0.18.0: the card then also gets .oc-card--bare (no padding, no clipping: a menu inside may stick out). Slot action: in the header, top-right corner (.oc-card-action: a badge, a menu). text: body text in the muted color (p.oc-card-text) before the default slot.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `description` | `string` | — |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |
| `accent` | `'primary' \| 'info' \| 'success' \| 'warning' \| 'destructive' \| 'test' \| 'live'` | — |  |
| `inactive` | `boolean` | — |  |
| `fill` | `boolean` | — |  |
| `footerDivider` | `boolean` | — |  |
| `footerEnd` | `boolean` | — |  |
| `footerClass` | `string` | — |  |
| `bare` | `boolean` | — |  |
| `text` | `string` | — |  |

| Slot |
| --- |
| `band` |
| `header` |
| `action` |
| `default` |
| `footer` |

#### `<OcCardBand>`

The colored band at the top of an accent card (OcCard accent="test"). Slots: start (a badge), default (a status).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `description` | `string` | — |  |

| Slot |
| --- |
| `start` |
| `default` |

#### `<OcCardGrid>`

A responsive grid of cards (.oc-card-grid: auto-fill columns of at least `min`). min / gap: --oc-card-min (default 17rem) and --oc-card-gap (default 1.25rem); a number is read as rem. bands: the cards share their rows (subgrid), so bands, content and footers line up (.oc-card-grid--bands). wide: cards from 32rem, three in a row on a wide screen. fit: fewer cards than fit in a row stretch over the full width. subgrid (0.18.0): the cards share the rows of the grid, so every part of a card (title, description, price, button, footer) starts on one line with the cards beside it (.oc-card-grid--subgrid); tracks (--oc-card-tracks, e.g. "auto 1fr") sizes the rows of every card, so the cards are equally high across rows too.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `string \| number` | — |  |
| `gap` | `string \| number` | — |  |
| `bands` | `boolean` | — |  |
| `wide` | `boolean` | — |  |
| `fit` | `boolean` | — |  |
| `subgrid` | `boolean` | — |  |
| `tracks` | `string` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcCardLink>`

A small link in the primary color for a card footer ("Manage members"). Class: .oc-card-link

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::card>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `description` | `null` |
| `size` | `null` |
| `accent` | `null` |
| `inactive` | `false` |
| `fill` | `false` |
| `footerDivider` | `false` |
| `footerEnd` | `false` |
| `footerClass` | `null` |
| `bare` | `false` |
| `text` | `null` |

#### `<x-oc::card.grid>`

| Prop | Default |
| --- | --- |
| `min` | `null` |
| `gap` | `null` |
| `bands` | `false` |
| `wide` | `false` |
| `fit` | `false` |
| `subgrid` | `false` |
| `tracks` | `null` |

#### `<x-oc::card.link>`

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`overflow`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 14 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- overflow, Firefox: After Firefox 3.6, the overflow property is correctly applied to table group elements (<thead>, <tbody>, <tfoot>).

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
| `packages/ui/src/parts/app-name-card.css` | Styles |
| `packages/ui/snippets/card.html` | Copy-paste markup |
| `packages/react/src/components/Card.tsx` / `packages/vue/src/components/OcCard.vue` | Wrappers |
| `resources/views/components/card.blade.php` | Laravel: `<x-oc::card>` |
