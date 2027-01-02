# Badge

Source: https://omniaui.eu/ui/components/badge (version 0.19.11)

Small labels for a status, a count or a category next to text or in a table cell. Seven variants plus a set of status badges with icons, all on theme tokens, so they follow light and dark mode. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/badge.html`.

The four base variants. Each panel says when to use one.

#### Badge

HTML:

```html
<span class="oc-badge">New</span>
<span class="oc-badge oc-badge--secondary">Draft</span>
<span class="oc-badge oc-badge--outline">v2.1</span>
<span class="oc-badge oc-badge--destructive">Overdue</span>
```

React:

```tsx
import { Badge } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Badge>New</Badge>{" "}
      <Badge variant="secondary">Draft</Badge>{" "}
      <Badge variant="outline">v2.1</Badge>{" "}
      <Badge variant="destructive">Overdue</Badge>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBadge>New</OcBadge>
  <OcBadge variant="secondary">Draft</OcBadge>
  <OcBadge variant="outline">v2.1</OcBadge>
  <OcBadge variant="destructive">Overdue</OcBadge>
</template>
```

Blade:

```blade
<x-oc::badge>New</x-oc::badge>
<x-oc::badge variant="secondary">Draft</x-oc::badge>
<x-oc::badge variant="outline">v2.1</x-oc::badge>
<x-oc::badge variant="destructive">Overdue</x-oc::badge>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Badge extends Component
{
    public function render()
    {
        return view('livewire.badge');
    }
}

{{-- resources/views/livewire/badge.blade.php --}}
<div>
    <x-oc::badge>New</x-oc::badge>
    <x-oc::badge variant="secondary">Draft</x-oc::badge>
    <x-oc::badge variant="outline">v2.1</x-oc::badge>
    <x-oc::badge variant="destructive">Overdue</x-oc::badge>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-badge">New</span>
    <span class="oc-badge oc-badge--secondary">Draft</span>
    <span class="oc-badge oc-badge--outline">v2.1</span>
    <span class="oc-badge oc-badge--destructive">Overdue</span>
    """
}
```

### Status colors

`--success`, `--warning` and `--info` for states in lists and tables.

#### Badge - status

HTML:

```html
<span class="oc-badge oc-badge--success">Paid</span>
<span class="oc-badge oc-badge--warning">Pending</span>
<span class="oc-badge oc-badge--info">Sent</span>
```

React:

```tsx
import { Badge } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Badge variant="success">Paid</Badge>{" "}
      <Badge variant="warning">Pending</Badge>{" "}
      <Badge variant="info">Sent</Badge>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBadge variant="success">Paid</OcBadge>
  <OcBadge variant="warning">Pending</OcBadge>
  <OcBadge variant="info">Sent</OcBadge>
</template>
```

Blade:

```blade
<x-oc::badge variant="success">Paid</x-oc::badge>
<x-oc::badge variant="warning">Pending</x-oc::badge>
<x-oc::badge variant="info">Sent</x-oc::badge>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BadgeStatus extends Component
{
    public function render()
    {
        return view('livewire.badge-status');
    }
}

{{-- resources/views/livewire/badge-status.blade.php --}}
<div>
    <x-oc::badge variant="success">Paid</x-oc::badge>
    <x-oc::badge variant="warning">Pending</x-oc::badge>
    <x-oc::badge variant="info">Sent</x-oc::badge>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-badge oc-badge--success">Paid</span>
    <span class="oc-badge oc-badge--warning">Pending</span>
    <span class="oc-badge oc-badge--info">Sent</span>
    """
}
```

### In context

Next to a heading or inside a button.

#### Badge - in context

HTML:

```html
<div class="gap-0.7 grid">
  <div class="font-semibold text-foreground">Invoices <span class="oc-badge oc-badge--secondary">12</span></div>
  <button class="oc-btn oc-btn--outline" type="button">Inbox <span class="oc-badge">3</span></button>
</div>
```

React:

```tsx
import { Badge, Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-0.7 grid">
      <div className="font-semibold text-foreground">Invoices <Badge variant="secondary">12</Badge></div>
      <Button variant="outline">Inbox <Badge>3</Badge></Button>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-0.7 grid">
    <div class="font-semibold text-foreground">Invoices <OcBadge variant="secondary">12</OcBadge></div>
    <OcButton variant="outline">Inbox <OcBadge>3</OcBadge></OcButton>
  </div>
</template>
```

Blade:

```blade
<div class="gap-0.7 grid">
    <div class="font-semibold text-foreground">Invoices <x-oc::badge variant="secondary">12</x-oc::badge></div>
    <x-oc::button variant="outline">Inbox <x-oc::badge>3</x-oc::badge></x-oc::button>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BadgeInContext extends Component
{
    public function render()
    {
        return view('livewire.badge-in-context');
    }
}

{{-- resources/views/livewire/badge-in-context.blade.php --}}
<div>
    <div class="gap-0.7 grid">
        <div class="font-semibold text-foreground">Invoices <x-oc::badge variant="secondary">12</x-oc::badge></div>
        <x-oc::button variant="outline">Inbox <x-oc::badge>3</x-oc::badge></x-oc::button>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid">
      <div class="font-semibold text-foreground">Invoices <span class="oc-badge oc-badge--secondary">12</span></div>
      <button class="oc-btn oc-btn--outline" type="button">Inbox <span class="oc-badge">3</span></button>
    </div>
    """
}
```

### Source and version badges

The small labels at the top of every docs section on omniacss.eu and omniaui.eu: where the code lives and since which version. One color per kind; each has its own `--oc-badge-*` tokens. Components: `BadgeSource` / `VersionBadge` (React), `OcBadgeSource` / `OcVersionBadge` (Vue), `<x-oc::badge-source>` / `<x-oc::version-badge>` (Blade); `kind="mdi"` gives the icon-set badge.

#### Badge - source and version

HTML:

```html
<span class="oc-badge-source">Component</span>
<span class="oc-badge-source-file">snippets/badge.html</span>
<span class="oc-badge-source-scss">_badges.scss</span>
<span class="oc-badge-version">v0.12.1</span>
<span class="oc-badge-version-mdi">MDI 7.4</span>
```

React:

```tsx
import { BadgeSource, VersionBadge } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <BadgeSource>Component</BadgeSource>{" "}
      <BadgeSource kind="file">snippets/badge.html</BadgeSource>{" "}
      <BadgeSource kind="scss">_badges.scss</BadgeSource>{" "}
      <VersionBadge>v0.12.1</VersionBadge>{" "}
      <VersionBadge kind="mdi">MDI 7.4</VersionBadge>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadgeSource, OcVersionBadge } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBadgeSource>Component</OcBadgeSource>
  <OcBadgeSource kind="file">snippets/badge.html</OcBadgeSource>
  <OcBadgeSource kind="scss">_badges.scss</OcBadgeSource>
  <OcVersionBadge>v0.12.1</OcVersionBadge>
  <OcVersionBadge kind="mdi">MDI 7.4</OcVersionBadge>
</template>
```

Blade:

```blade
<x-oc::badge-source>Component</x-oc::badge-source>
<x-oc::badge-source kind="file">snippets/badge.html</x-oc::badge-source>
<x-oc::badge-source kind="scss">_badges.scss</x-oc::badge-source>
<x-oc::version-badge>v0.12.1</x-oc::version-badge>
<x-oc::version-badge kind="mdi">MDI 7.4</x-oc::version-badge>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BadgeSourceAndVersion extends Component
{
    public string $version = 'v0.12.1';

    public function render()
    {
        return view('livewire.badge-source-and-version');
    }
}

{{-- resources/views/livewire/badge-source-and-version.blade.php --}}
<div>
    <x-oc::badge-source>Component</x-oc::badge-source>
    <x-oc::badge-source kind="file">snippets/badge.html</x-oc::badge-source>
    <x-oc::badge-source kind="scss">_badges.scss</x-oc::badge-source>
    <x-oc::version-badge>{{ $version }}</x-oc::version-badge>
    <x-oc::version-badge kind="mdi">MDI 7.4</x-oc::version-badge>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-badge-source">Component</span>
    <span class="oc-badge-source-file">snippets/badge.html</span>
    <span class="oc-badge-source-scss">_badges.scss</span>
    <span class="oc-badge-version">v0.12.1</span>
    <span class="oc-badge-version-mdi">MDI 7.4</span>
    """
}
```

### With an icon and a tooltip

A webicon before the text makes a status quicker to read; `title` adds the detail on hover. A badge with only an icon gets its name from the title (`role="img"` + `aria-label`), so a screen reader still says what it means. React, Vue and Blade: `icon` (a webicon name; React also takes a node) and `title`.

#### Badge - icon and title

HTML:

```html
<div class="gap-0.5 flex flex-wrap align-items-center">
  <span class="oc-badge oc-badge--success oc-tooltip" data-tooltip="Paid on 3 March">
    <iconify-icon icon="mdi:check" aria-hidden="true"></iconify-icon>
    Paid
  </span>
  <span class="oc-badge oc-badge--warning oc-tooltip" data-tooltip="Due in 3 days">
    <iconify-icon icon="mdi:clock-outline" aria-hidden="true"></iconify-icon>
    Due soon
  </span>
  <span class="oc-badge oc-badge--outline oc-tooltip" data-tooltip="Verified customer" role="img" aria-label="Verified customer">
    <iconify-icon icon="mdi:check-decagram-outline" aria-hidden="true"></iconify-icon>
  </span>
</div>
```

React:

```tsx
import { Badge } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Badge variant="success" icon="mdi:check" title="Paid on 3 March">Paid</Badge>
      <Badge variant="warning" icon="mdi:clock-outline" title="Due in 3 days">Due soon</Badge>
      <Badge variant="outline" icon="mdi:check-decagram-outline" title="Verified customer" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBadge variant="success" icon="mdi:check" title="Paid on 3 March">Paid</OcBadge>
  <OcBadge variant="warning" icon="mdi:clock-outline" title="Due in 3 days">Due soon</OcBadge>
  <OcBadge variant="outline" icon="mdi:check-decagram-outline" title="Verified customer" />
</template>
```

Blade:

```blade
<x-oc::badge variant="success" icon="mdi:check" title="Paid on 3 March">Paid</x-oc::badge>
<x-oc::badge variant="warning" icon="mdi:clock-outline" title="Due in 3 days">Due soon</x-oc::badge>
<x-oc::badge variant="outline" icon="mdi:check-decagram-outline" title="Verified customer" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceStatus extends Component
{
    public function render()
    {
        return view('livewire.invoice-status');
    }
}

{{-- resources/views/livewire/invoice-status.blade.php --}}
<div>
    <x-oc::badge variant="success" icon="mdi:check" title="Paid on 3 March">Paid</x-oc::badge>
    <x-oc::badge variant="warning" icon="mdi:clock-outline" title="Due in 3 days">Due soon</x-oc::badge>
    <x-oc::badge variant="outline" icon="mdi:check-decagram-outline" title="Verified customer" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:check mdi:check-decagram-outline mdi:clock-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.5 flex flex-wrap align-items-center">
      <span class="oc-badge oc-badge--success oc-tooltip" data-tooltip="Paid on 3 March">
        ${my_app.icons.webicon("mdi:check")}
        Paid
      </span>
      <span class="oc-badge oc-badge--warning oc-tooltip" data-tooltip="Due in 3 days">
        ${my_app.icons.webicon("mdi:clock-outline")}
        Due soon
      </span>
      <span class="oc-badge oc-badge--outline oc-tooltip" data-tooltip="Verified customer" role="img" aria-label="Verified customer">
        ${my_app.icons.webicon("mdi:check-decagram-outline")}
      </span>
    </div>
    """
}
```

In a section header they sit next to the title, with the matching `oc-section-header__badge-*` class for the spacing:

```html
<div class="oc-section-header">
  <h2 class="oc-section-header__title">Demo</h2>
  <span class="oc-section-header__badge-source oc-badge-source">Block</span>
  <span class="oc-section-header__badge-file oc-badge-source-file">blocks/pricing.html</span>
  <span class="oc-section-header__badge-version oc-badge-version">v0.12.1</span>
</div>
```

### Module colour

`module` (`data-module`) gives a badge a [module colour](./module-color.md): a default badge becomes solid in that colour, `variant="module"` is the soft tint with module text. A badge inside a module only changes with `variant="module"`, so status badges (success, warning) keep their meaning. Top row solid, bottom row soft.

#### Badge - module colour

HTML:

```html
<!-- solid: a default badge with its own data-module -->
<span class="oc-badge" data-module="blue">Sales</span>
<!-- soft: variant module, from its own data-module or one on an ancestor -->
<span class="oc-badge oc-badge--module" data-module="green">Stock</span>
<div data-module="purple">
  <span class="oc-badge oc-badge--module">Projects</span>
</div>
<div class="gap-0.5 flex flex-wrap align-items-center">
  <span class="oc-badge" data-module="blue">Sales</span>
  <span class="oc-badge" data-module="green">Stock</span>
  <span class="oc-badge" data-module="purple">Projects</span>
  <span class="oc-badge oc-badge--module" data-module="blue">Sales</span>
  <span class="oc-badge oc-badge--module" data-module="green">Stock</span>
  <span class="oc-badge oc-badge--module" data-module="purple">Projects</span>
</div>
```

React:

```tsx
import { Badge } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Badge module="blue">Sales</Badge>
      <Badge variant="module" module="green">Stock</Badge>
      <div data-module="purple">
        <Badge variant="module">Projects</Badge>
      </div>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcBadge module="blue">Sales</OcBadge>
  <OcBadge variant="module" module="green">Stock</OcBadge>
  <div data-module="purple">
    <OcBadge variant="module">Projects</OcBadge>
  </div>
</template>
```

Blade:

```blade
<x-oc::badge module="blue">Sales</x-oc::badge>
<x-oc::badge variant="module" module="green">Stock</x-oc::badge>
<div data-module="purple">
    <x-oc::badge variant="module">Projects</x-oc::badge>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ModuleBadge extends Component
{
    public string $module = 'green';

    public string $label = 'Stock';

    public function render()
    {
        return view('livewire.module-badge');
    }
}

{{-- resources/views/livewire/module-badge.blade.php --}}
<div>
    <x-oc::badge module="blue">Sales</x-oc::badge>
    <x-oc::badge variant="module" module="green">Stock</x-oc::badge>
    <div data-module="purple">
        <x-oc::badge variant="module">Projects</x-oc::badge>
    </div>
    <div class="gap-0.5 flex flex-wrap align-items-center">
        <x-oc::badge module="blue">Sales</x-oc::badge>
        <x-oc::badge module="green">Stock</x-oc::badge>
        <x-oc::badge module="purple">Projects</x-oc::badge>
        <x-oc::badge variant="module" module="blue">Sales</x-oc::badge>
        <x-oc::badge variant="module" module="green">Stock</x-oc::badge>
        <x-oc::badge variant="module" module="purple">Projects</x-oc::badge>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- solid: a default badge with its own data-module -->
    <span class="oc-badge" data-module="blue">Sales</span>
    <!-- soft: variant module, from its own data-module or one on an ancestor -->
    <span class="oc-badge oc-badge--module" data-module="green">Stock</span>
    <div data-module="purple">
      <span class="oc-badge oc-badge--module">Projects</span>
    </div>
    <div class="gap-0.5 flex flex-wrap align-items-center">
      <span class="oc-badge" data-module="blue">Sales</span>
      <span class="oc-badge" data-module="green">Stock</span>
      <span class="oc-badge" data-module="purple">Projects</span>
      <span class="oc-badge oc-badge--module" data-module="blue">Sales</span>
      <span class="oc-badge oc-badge--module" data-module="green">Stock</span>
      <span class="oc-badge oc-badge--module" data-module="purple">Projects</span>
    </div>
    """
}
```

### Status badges

A ready-made set for the statuses an app shows all day: invoices, documents, reviews and tasks. One class, `.oc-badge--status`, with the status in `data-status`: the colour follows the meaning (green done, amber waiting, red needs action, blue on its way, grey over or quiet) and a webicon before the label makes it readable without colour. React, Vue and Blade take `status` and add the icon and the English label themselves; your own text (a translation) replaces the label, `icon` replaces the icon (`false`: none). Statuses: `paid`, `pending`, `overdue`, `refunded`, `draft`, `sent`, `scheduled`, `cancelled`, `archived`, `approved`, `rejected`, `read-only`, `active`, `inactive`, `in-progress`, `done`, `failed` (and `working`, `waiting`, `error`, `idle` of the status dot). Any other name gets the colour you give `--oc-badge-status`.

#### Badge - status set

HTML:

```html
<div class="gap-0.7 grid">
  <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
    <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Payments</span>
    <div class="gap-0.5 flex flex-wrap">
      <span class="oc-badge oc-badge--status" data-status="paid">
        <iconify-icon icon="mdi:check-circle-outline" aria-hidden="true"></iconify-icon>
        Paid
      </span>
      <span class="oc-badge oc-badge--status" data-status="pending">
        <iconify-icon icon="mdi:clock-outline" aria-hidden="true"></iconify-icon>
        Pending
      </span>
      <span class="oc-badge oc-badge--status" data-status="overdue">
        <iconify-icon icon="mdi:alert-circle-outline" aria-hidden="true"></iconify-icon>
        Overdue
      </span>
      <span class="oc-badge oc-badge--status" data-status="refunded">
        <iconify-icon icon="mdi:cash-refund" aria-hidden="true"></iconify-icon>
        Refunded
      </span>
    </div>
  </div>
  <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
    <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Documents</span>
    <div class="gap-0.5 flex flex-wrap">
      <span class="oc-badge oc-badge--status" data-status="draft">
        <iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon>
        Draft
      </span>
      <span class="oc-badge oc-badge--status" data-status="sent">
        <iconify-icon icon="mdi:send-outline" aria-hidden="true"></iconify-icon>
        Sent
      </span>
      <span class="oc-badge oc-badge--status" data-status="scheduled">
        <iconify-icon icon="mdi:calendar-clock-outline" aria-hidden="true"></iconify-icon>
        Scheduled
      </span>
      <span class="oc-badge oc-badge--status" data-status="cancelled">
        <iconify-icon icon="mdi:cancel" aria-hidden="true"></iconify-icon>
        Cancelled
      </span>
      <span class="oc-badge oc-badge--status" data-status="archived">
        <iconify-icon icon="mdi:archive-outline" aria-hidden="true"></iconify-icon>
        Archived
      </span>
    </div>
  </div>
  <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
    <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Review</span>
    <div class="gap-0.5 flex flex-wrap">
      <span class="oc-badge oc-badge--status" data-status="approved">
        <iconify-icon icon="mdi:check-decagram-outline" aria-hidden="true"></iconify-icon>
        Approved
      </span>
      <span class="oc-badge oc-badge--status" data-status="rejected">
        <iconify-icon icon="mdi:close-circle-outline" aria-hidden="true"></iconify-icon>
        Rejected
      </span>
      <span class="oc-badge oc-badge--status" data-status="read-only">
        <iconify-icon icon="mdi:lock-outline" aria-hidden="true"></iconify-icon>
        Read-only
      </span>
    </div>
  </div>
  <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
    <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Work</span>
    <div class="gap-0.5 flex flex-wrap">
      <span class="oc-badge oc-badge--status" data-status="active">
        <iconify-icon icon="mdi:circle-medium" aria-hidden="true"></iconify-icon>
        Active
      </span>
      <span class="oc-badge oc-badge--status" data-status="inactive">
        <iconify-icon icon="mdi:circle-off-outline" aria-hidden="true"></iconify-icon>
        Inactive
      </span>
      <span class="oc-badge oc-badge--status" data-status="in-progress">
        <iconify-icon icon="mdi:progress-clock" aria-hidden="true"></iconify-icon>
        In progress
      </span>
      <span class="oc-badge oc-badge--status" data-status="done">
        <iconify-icon icon="mdi:check" aria-hidden="true"></iconify-icon>
        Done
      </span>
      <span class="oc-badge oc-badge--status" data-status="failed">
        <iconify-icon icon="mdi:alert-octagon-outline" aria-hidden="true"></iconify-icon>
        Failed
      </span>
    </div>
  </div>
</div>
<!-- one class for all: .oc-badge--status + data-status; in plain HTML the icon and the label are yours -->
<span class="oc-badge oc-badge--status" data-status="on-hold" style="--oc-badge-status: var(--oc-warning)">On hold</span>
```

React:

```tsx
import { Badge } from "@birdycom/omniaui-react";
import type { BadgeStatus } from "@birdycom/omniaui-react";

const groups: { label: string; statuses: BadgeStatus[] }[] = [
  { label: "Payments", statuses: ["paid", "pending", "overdue", "refunded"] },
  { label: "Documents", statuses: ["draft", "sent", "scheduled", "cancelled", "archived"] },
  { label: "Review", statuses: ["approved", "rejected", "read-only"] },
  { label: "Work", statuses: ["active", "inactive", "in-progress", "done", "failed"] },
];

export function Example() {
  return (
    <div className="gap-0.7 grid">
      {groups.map((group) => (
        <div key={group.label} className="gap-0.7 grid align-items-center grid-cols-26-1fr">
          <span className="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">
            {group.label}
          </span>
          <div className="gap-0.5 flex flex-wrap">
            {group.statuses.map((status) => (
              <Badge key={status} status={status} />
            ))}
          </div>
        </div>
      ))}
      {/* your own words keep the icon and the colour */}
      <Badge status="overdue" title="Due on 3 March">12 days late</Badge>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge } from "@birdycom/omniaui-vue";
import type { BadgeStatus } from "@birdycom/omniaui-vue";

const groups: { label: string; statuses: BadgeStatus[] }[] = [
  { label: "Payments", statuses: ["paid", "pending", "overdue", "refunded"] },
  { label: "Documents", statuses: ["draft", "sent", "scheduled", "cancelled", "archived"] },
  { label: "Review", statuses: ["approved", "rejected", "read-only"] },
  { label: "Work", statuses: ["active", "inactive", "in-progress", "done", "failed"] },
];
</script>

<template>
  <div class="gap-0.7 grid">
    <div v-for="group in groups" :key="group.label" class="gap-0.7 grid align-items-center grid-cols-26-1fr">
      <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">
        {{ group.label }}
      </span>
      <div class="gap-0.5 flex flex-wrap">
        <OcBadge v-for="status in group.statuses" :key="status" :status="status" />
      </div>
    </div>
    <!-- your own words keep the icon and the colour -->
    <OcBadge status="overdue" title="Due on 3 March">12 days late</OcBadge>
  </div>
</template>
```

Blade:

```blade
<div class="gap-0.7 grid">
    @foreach ([
        ['label' => 'Payments', 'statuses' => ['paid', 'pending', 'overdue', 'refunded']],
        ['label' => 'Documents', 'statuses' => ['draft', 'sent', 'scheduled', 'cancelled', 'archived']],
        ['label' => 'Review', 'statuses' => ['approved', 'rejected', 'read-only']],
        ['label' => 'Work', 'statuses' => ['active', 'inactive', 'in-progress', 'done', 'failed']],
    ] as $group)
        <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
            <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">{{ $group['label'] }}</span>
            <div class="gap-0.5 flex flex-wrap">
                @foreach ($group['statuses'] as $status)
                    <x-oc::badge :status="$status" />
                @endforeach
            </div>
        </div>
    @endforeach
    <!-- your own words keep the icon and the colour -->
    <x-oc::badge status="overdue" title="Due on 3 March">12 days late</x-oc::badge>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BadgeStatusSet extends Component
{
    public string $number = 'INV-2026-0142';

    public string $status = 'sent';

    public function markPaid(): void
    {
        $this->status = 'paid';
    }

    public function render()
    {
        return view('livewire.badge-status-set');
    }
}

{{-- resources/views/livewire/badge-status-set.blade.php --}}
<div class="gap-0.7 grid">
    <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
        <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Payments</span>
        <div class="gap-0.5 flex flex-wrap">
            <x-oc::badge status="paid" />
            <x-oc::badge status="pending" />
            <x-oc::badge status="overdue" />
            <x-oc::badge status="refunded" />
        </div>
    </div>
    <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
        <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Documents</span>
        <div class="gap-0.5 flex flex-wrap">
            <x-oc::badge status="draft" />
            <x-oc::badge status="sent" />
            <x-oc::badge status="scheduled" />
            <x-oc::badge status="cancelled" />
            <x-oc::badge status="archived" />
        </div>
    </div>
    <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
        <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Review</span>
        <div class="gap-0.5 flex flex-wrap">
            <x-oc::badge status="approved" />
            <x-oc::badge status="rejected" />
            <x-oc::badge status="read-only" />
        </div>
    </div>
    <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
        <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Work</span>
        <div class="gap-0.5 flex flex-wrap">
            <x-oc::badge status="active" />
            <x-oc::badge status="inactive" />
            <x-oc::badge status="in-progress" />
            <x-oc::badge status="done" />
            <x-oc::badge status="failed" />
        </div>
    </div>
    <div class="gap-0.7 flex align-items-center">
        <span>{{ $number }}</span>
        <x-oc::badge :status="$status" />
        <x-oc::button size="sm" variant="outline" wire:click="markPaid">Mark as paid</x-oc::button>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:alert-circle-outline mdi:alert-octagon-outline mdi:archive-outline mdi:calendar-clock-outline mdi:cancel mdi:cash-refund mdi:check mdi:check-circle-outline mdi:check-decagram-outline mdi:circle-medium mdi:circle-off-outline mdi:clock-outline mdi:close-circle-outline mdi:lock-outline mdi:pencil-outline mdi:progress-clock mdi:send-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid">
      <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
        <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Payments</span>
        <div class="gap-0.5 flex flex-wrap">
          <span class="oc-badge oc-badge--status" data-status="paid">
            ${my_app.icons.webicon("mdi:check-circle-outline")}
            Paid
          </span>
          <span class="oc-badge oc-badge--status" data-status="pending">
            ${my_app.icons.webicon("mdi:clock-outline")}
            Pending
          </span>
          <span class="oc-badge oc-badge--status" data-status="overdue">
            ${my_app.icons.webicon("mdi:alert-circle-outline")}
            Overdue
          </span>
          <span class="oc-badge oc-badge--status" data-status="refunded">
            ${my_app.icons.webicon("mdi:cash-refund")}
            Refunded
          </span>
        </div>
      </div>
      <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
        <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Documents</span>
        <div class="gap-0.5 flex flex-wrap">
          <span class="oc-badge oc-badge--status" data-status="draft">
            ${my_app.icons.webicon("mdi:pencil-outline")}
            Draft
          </span>
          <span class="oc-badge oc-badge--status" data-status="sent">
            ${my_app.icons.webicon("mdi:send-outline")}
            Sent
          </span>
          <span class="oc-badge oc-badge--status" data-status="scheduled">
            ${my_app.icons.webicon("mdi:calendar-clock-outline")}
            Scheduled
          </span>
          <span class="oc-badge oc-badge--status" data-status="cancelled">
            ${my_app.icons.webicon("mdi:cancel")}
            Cancelled
          </span>
          <span class="oc-badge oc-badge--status" data-status="archived">
            ${my_app.icons.webicon("mdi:archive-outline")}
            Archived
          </span>
        </div>
      </div>
      <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
        <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Review</span>
        <div class="gap-0.5 flex flex-wrap">
          <span class="oc-badge oc-badge--status" data-status="approved">
            ${my_app.icons.webicon("mdi:check-decagram-outline")}
            Approved
          </span>
          <span class="oc-badge oc-badge--status" data-status="rejected">
            ${my_app.icons.webicon("mdi:close-circle-outline")}
            Rejected
          </span>
          <span class="oc-badge oc-badge--status" data-status="read-only">
            ${my_app.icons.webicon("mdi:lock-outline")}
            Read-only
          </span>
        </div>
      </div>
      <div class="gap-0.7 grid align-items-center grid-cols-26-1fr">
        <span class="font-semibold font-0.7 uppercase letterspacing-7 text-muted-foreground">Work</span>
        <div class="gap-0.5 flex flex-wrap">
          <span class="oc-badge oc-badge--status" data-status="active">
            ${my_app.icons.webicon("mdi:circle-medium")}
            Active
          </span>
          <span class="oc-badge oc-badge--status" data-status="inactive">
            ${my_app.icons.webicon("mdi:circle-off-outline")}
            Inactive
          </span>
          <span class="oc-badge oc-badge--status" data-status="in-progress">
            ${my_app.icons.webicon("mdi:progress-clock")}
            In progress
          </span>
          <span class="oc-badge oc-badge--status" data-status="done">
            ${my_app.icons.webicon("mdi:check")}
            Done
          </span>
          <span class="oc-badge oc-badge--status" data-status="failed">
            ${my_app.icons.webicon("mdi:alert-octagon-outline")}
            Failed
          </span>
        </div>
      </div>
    </div>
    <!-- one class for all: .oc-badge--status + data-status; in plain HTML the icon and the label are yours -->
    <span class="oc-badge oc-badge--status" data-status="on-hold" style="--oc-badge-status: var(--oc-warning)">On hold</span>
    """
}
```

### Read-only value

`variant="readonly"` shows a value the user sees but cannot change here: the customer of an invoice, the account a booking goes to, a linked record. Squarer and calmer than a status pill, at the size of body text, with the icon in the muted colour; a long name is cut off with an ellipsis and `title` shows it in full. In plain HTML wrap the text in a `<span>` so it can be cut off.

#### Badge - read-only value

HTML:

```html
<div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-52">
  <div class="oc-field min-inline-0">
    <span class="oc-field-label">Customer</span>
    <span class="oc-badge oc-badge--readonly oc-tooltip" data-tooltip="Customer 1">
      <iconify-icon icon="mdi:account-outline" aria-hidden="true"></iconify-icon>
      <span>Customer 1</span>
    </span>
  </div>
  <div class="oc-field min-inline-0">
    <span class="oc-field-label">Account</span>
    <span class="oc-badge oc-badge--readonly oc-tooltip" data-tooltip="700000 - Sales of goods">
      <iconify-icon icon="mdi:book-outline" aria-hidden="true"></iconify-icon>
      <span>700000 - Sales of goods</span>
    </span>
  </div>
  <div class="oc-field min-inline-0">
    <span class="oc-field-label">Project</span>
    <span class="oc-badge oc-badge--readonly oc-tooltip" data-tooltip="Company 1 - Kitchen and dining room, ground floor, phase 2">
      <iconify-icon icon="mdi:folder-outline" aria-hidden="true"></iconify-icon>
      <span>Company 1 - Kitchen and dining room, ground floor, phase 2</span>
    </span>
  </div>
</div>
```

React:

```tsx
import { Badge, FormField } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-1 grid inline-size-full align-items-start grid-cols-fit-52">
      <FormField label="Customer" className="min-inline-0">
        <Badge variant="readonly" icon="mdi:account-outline" title="Customer 1">
          Customer 1
        </Badge>
      </FormField>
      <FormField label="Account" className="min-inline-0">
        <Badge variant="readonly" icon="mdi:book-outline" title="700000 - Sales of goods">
          700000 - Sales of goods
        </Badge>
      </FormField>
      <FormField label="Project" className="min-inline-0">
        <Badge
          variant="readonly"
          icon="mdi:folder-outline"
          title="Company 1 - Kitchen and dining room, ground floor, phase 2"
        >
          Company 1 - Kitchen and dining room, ground floor, phase 2
        </Badge>
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcFormField } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-52">
    <OcFormField label="Customer" class="min-inline-0">
      <OcBadge variant="readonly" icon="mdi:account-outline" title="Customer 1">Customer 1</OcBadge>
    </OcFormField>
    <OcFormField label="Account" class="min-inline-0">
      <OcBadge variant="readonly" icon="mdi:book-outline" title="700000 - Sales of goods">700000 - Sales of goods</OcBadge>
    </OcFormField>
    <OcFormField label="Project" class="min-inline-0">
      <OcBadge variant="readonly" icon="mdi:folder-outline" title="Company 1 - Kitchen and dining room, ground floor, phase 2">Company 1 - Kitchen and dining room, ground floor, phase 2</OcBadge>
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-52">
    <x-oc::form-field label="Customer" class="min-inline-0">
        <x-oc::badge variant="readonly" icon="mdi:account-outline" title="Customer 1">Customer 1</x-oc::badge>
    </x-oc::form-field>
    <x-oc::form-field label="Account" class="min-inline-0">
        <x-oc::badge variant="readonly" icon="mdi:book-outline" title="700000 - Sales of goods">700000 - Sales of goods</x-oc::badge>
    </x-oc::form-field>
    <x-oc::form-field label="Project" class="min-inline-0">
        <x-oc::badge variant="readonly" icon="mdi:folder-outline" title="Company 1 - Kitchen and dining room, ground floor, phase 2">Company 1 - Kitchen and dining room, ground floor, phase 2</x-oc::badge>
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceCustomer extends Component
{
    public string $customer = 'Customer 1';
    public string $account = '700000 - Sales of goods';
    public string $project = 'Company 1 - Kitchen and dining room, ground floor, phase 2';

    public function render()
    {
        return view('livewire.invoice-customer');
    }
}

{{-- resources/views/livewire/invoice-customer.blade.php --}}
<div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-52">
    <x-oc::form-field label="Customer" class="min-inline-0">
        <x-oc::badge variant="readonly" icon="mdi:account-outline" :title="$customer">{{ $customer }}</x-oc::badge>
    </x-oc::form-field>
    <x-oc::form-field label="Account" class="min-inline-0">
        <x-oc::badge variant="readonly" icon="mdi:book-outline" :title="$account">{{ $account }}</x-oc::badge>
    </x-oc::form-field>
    <x-oc::form-field label="Project" class="min-inline-0">
        <x-oc::badge variant="readonly" icon="mdi:folder-outline" :title="$project">{{ $project }}</x-oc::badge>
    </x-oc::form-field>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:account-outline mdi:book-outline mdi:folder-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full align-items-start grid-cols-fit-52">
      <div class="oc-field min-inline-0">
        <span class="oc-field-label">Customer</span>
        <span class="oc-badge oc-badge--readonly oc-tooltip" data-tooltip="Customer 1">
          ${my_app.icons.webicon("mdi:account-outline")}
          <span>Customer 1</span>
        </span>
      </div>
      <div class="oc-field min-inline-0">
        <span class="oc-field-label">Account</span>
        <span class="oc-badge oc-badge--readonly oc-tooltip" data-tooltip="700000 - Sales of goods">
          ${my_app.icons.webicon("mdi:book-outline")}
          <span>700000 - Sales of goods</span>
        </span>
      </div>
      <div class="oc-field min-inline-0">
        <span class="oc-field-label">Project</span>
        <span class="oc-badge oc-badge--readonly oc-tooltip" data-tooltip="Company 1 - Kitchen and dining room, ground floor, phase 2">
          ${my_app.icons.webicon("mdi:folder-outline")}
          <span>Company 1 - Kitchen and dining room, ground floor, phase 2</span>
        </span>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-badge` | Default: primary color. |
| `--secondary` / `--outline` | Muted fill, or only a border. |
| `--success` / `--warning` / `--info` / `--destructive` | Status colors. |
| `<svg>` / `<iconify-icon>` inside | A webicon before the text: 1em, with a small gap. React, Vue and Blade: `icon`. With `title` and no text the badge is `role="img"` with that title as `aria-label`. |
| `.oc-badge--status` + `data-status` | A status from the set (paid, pending, overdue, draft, sent, cancelled, approved, rejected, active, inactive, archived, failed, refunded, scheduled, in-progress, done, read-only, working, waiting, error, idle). Your own status: `--oc-badge-status`. React, Vue and Blade: `status` (icon and label included). |
| `.oc-badge--readonly` | A read-only value (customer, account): squarer, body text size, muted icon; the inner `<span>` is cut off with an ellipsis. |
| `.oc-badge-source` | What it is or where it comes from (Component, Block, Utility). Teal. |
| `.oc-badge-source-file` | A file path (snippet, block, CSS file). Purple. |
| `.oc-badge-source-scss` | A SCSS source file. Red. |
| `.oc-badge-version` / `.oc-badge-version-mdi` | Since which version (or which icon set version). Green. |
| `--oc-badge-source-color`, `--oc-badge-version-color` … | One set of tokens per kind (color, background, border, padding, radius, font size) to restyle them. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<Badge variant="success">Paid</Badge>
<!-- Vue -->
<OcBadge variant="success">Paid</OcBadge>
<!-- Laravel Blade -->
<x-oc::badge variant="success">Paid</x-oc::badge>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/badge.json` (also in the npm package).

### React

#### `<Badge>`

`<span class="oc-badge oc-badge--{variant}">`; with `status` a status badge with its icon before the label.

| Prop | Type | Description |
| --- | --- | --- |
| `variant` | `BadgeVariant` | `readonly` (0.17.1): a read-only value chip (a contact, an account), squarer and calmer, text cut off with … |
| `status` | `BadgeStatus \| (string & {})` | 0.17.1: a ready-made status (`"paid"`, `"overdue"`, `"in-progress"` …): `.oc-badge--status` + `data-status`, its webicon and its English label. Children replace the label (translations), `icon` replaces the icon (`false`: none). Any other name only sets `data-status` (give it a colour with `--oc-badge-status`). |
| `icon` | `ReactNode` | Leading icon: a webicon name (`"mdi:check"`) or any node. Decorative; the text (or `title`) names the badge. |
| `title` | `string` | Tooltip; on a badge without text it is also the accessible name (`role="img"` + `aria-label`). |
| `module` | `string` | 0.17.0: module colour (`data-module`): blue, green, purple, gold, cyan, pink, red, orange, teal, slate, or your own name. A default badge then takes the solid module colour; `variant="module"` is the soft tint (also from a module on an ancestor). |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

#### `<BadgeSource>`

`.oc-badge-source` / `.oc-badge-source-file` / `.oc-badge-source-scss`.

| Prop | Type | Description |
| --- | --- | --- |
| `kind` | `"source" \| "file" \| "scss"` | source = a component or package (teal), file = a file path (purple), scss = a stylesheet (orange). |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcBadge>`

Badge. Classes: .oc-badge + --secondary/--outline/--destructive/--success/--warning/--info/--module/--readonly icon: webicon name before the text (or slot `icon`); `false` hides the icon of a status. title: tooltip; on a badge without text also its accessible name. module (0.17.0): data-module (blue, green, purple, gold, cyan, pink, red, orange, teal, slate, or your own name): a default badge takes the solid module colour; variant="module" is the soft tint (also from a module on an ancestor). status (0.17.1): a ready-made status (paid, pending, overdue, draft, sent, cancelled, approved, rejected, active, inactive, archived, failed, refunded, scheduled, in-progress, done, read-only, working, waiting, error, idle): .oc-badge--status + data-status, its webicon and its English label (the default slot replaces the label). variant="readonly" (0.17.1): a read-only value chip (a contact, an account); the text is cut off with an ellipsis.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'destructive' \| 'success' \| 'warning' \| 'info' \| 'module' \| 'readonly'` | `'default'` |  |
| `status` | `BadgeStatus \| (string & {})` | — |  |
| `icon` | `string \| false` | `undefined` |  |
| `title` | `string` | — |  |
| `module` | `string` | — |  |

| Slot |
| --- |
| `icon` |
| `default` |

#### `<OcBadgeSource>`

Small pill that says where a piece comes from. kind: source (component, teal), file (path, purple), scss (stylesheet, orange).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `'source' \| 'file' \| 'scss'` | `'source'` |  |

| Slot |
| --- |
| `default` |

#### `<OcVersionBadge>`

The small "since v0.17.0" pill next to a title. kind: version (since which version, green), mdi (which version of an icon set).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `'version' \| 'mdi'` | `'version'` |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::badge>`

| Prop | Default |
| --- | --- |
| `variant` | `'default'` |
| `status` | `null` |
| `icon` | `null` |
| `title` | `null` |
| `module` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| `display: inline-flex` | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 16 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 20 | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 16 (earlier ◐ -webkit- 14) |

Notes:

- display: inline-flex, Firefox: Firefox 28 added multi-line flexbox support.
- display: inline-flex, Firefox Android: Firefox for Android 28 added multi-line flexbox support.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: color-mix()](https://developer.mozilla.org/en-US/docs/Web/CSS/color-mix).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css`, `parts/app-badge-status.css` | Styles (status set and read-only since 0.17.1) |
| `packages/ui/snippets/badge.html` | Copy-paste markup |
| `packages/react/src/components/Badge.tsx` / `packages/vue/src/components/OcBadge.vue` | Wrappers |
| `resources/views/components/badge.blade.php` | Laravel: `<x-oc::badge>` |

### Related pages

[Chip filter](./chip-filter.md) · [Kbd](./kbd.md) · [Stat card](./stat-card.md)
