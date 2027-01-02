# Page header

Source: https://omniaui.eu/ui/components/page-header (version 0.19.10)

The top of an app page: an optional back link, the title, a subtitle, a meta row and the page actions. It is a lighter version of the [module header block](https://omniaui.eu/ui/blocks/module-header), as a component. The header is a size container, so it adapts to its own width, not the window. [All components](../components.md).

## Examples

Plain HTML and CSS; each example shows its markup in the HTML tab.

### Full header

From 36rem of header width the actions sit at the end of the title row. `--bordered` adds the line below. Snippet: `packages/ui/snippets/page-header.html`.

#### Page header

HTML:

```html
<header class="oc-page-header oc-page-header--bordered w-full">
  <div class="oc-page-header-back"><a class="oc-back-link" href="#demo">Projects</a></div>
  <div class="oc-page-header-main">
    <div class="oc-page-header-text">
      <h2 class="oc-page-header-title">Kitchen renovation <span class="oc-badge oc-badge--success">Active</span></h2>
      <p class="oc-page-header-subtitle">Street 1, City 1 - started 2 September 2026.</p>
      <div class="oc-page-header-meta"><span>Owner: Contact 1</span><span>Updated 2 hours ago</span></div>
    </div>
    <div class="oc-page-header-actions">
      <button class="oc-btn oc-btn--outline" type="button">Share</button>
      <button class="oc-btn" type="button">New quote</button>
    </div>
  </div>
</header>
```

React:

```tsx
<PageHeader
  className="w-full"
  bordered
  level={2}
  back={<BackLink href="/projects">Projects</BackLink>}
  title={<>Kitchen renovation <Badge variant="success">Active</Badge></>}
  subtitle="Street 1, City 1 - started 2 September 2026."
  meta={<><span>Owner: Contact 1</span><span>Updated 2 hours ago</span></>}
  actions={<>
    <Button variant="outline" onClick={share}>Share</Button>
    <Button onClick={newQuote}>New quote</Button>
  </>}
/>
```

Vue:

```vue
<OcPageHeader class="w-full" bordered :level="2" subtitle="Street 1, City 1 - started 2 September 2026.">
  <template #back><OcBackLink href="/projects">Projects</OcBackLink></template>
  <template #title>Kitchen renovation <OcBadge variant="success">Active</OcBadge></template>
  <template #meta><span>Owner: Contact 1</span><span>Updated 2 hours ago</span></template>
  <template #actions>
    <OcButton variant="outline" @click="share">Share</OcButton>
    <OcButton @click="newQuote">New quote</OcButton>
  </template>
</OcPageHeader>
```

Blade:

```blade
<x-oc::page-header class="w-full" bordered :level="2" title="Kitchen renovation" subtitle="Street 1, City 1 - started 2 September 2026.">
    <x-slot:back><x-oc::back-link href="/projects">Projects</x-oc::back-link></x-slot:back>
    <x-oc::badge variant="success">Active</x-oc::badge>
    <x-slot:meta><span>Owner: Contact 1</span><span>Updated 2 hours ago</span></x-slot:meta>
    <x-slot:actions>
        <x-oc::button variant="outline">Share</x-oc::button>
        <x-oc::button href="/quotes/create">New quote</x-oc::button>
    </x-slot:actions>
</x-oc::page-header>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectHeader extends Component
{
    public string $project = 'Kitchen renovation';

    public string $address = 'Street 1, City 1';

    public string $owner = 'Contact 1';

    public bool $active = true;

    public function share(): void
    {
        // copy a share link, then toast
    }

    public function newQuote(): void
    {
        $this->redirect('/quotes/create', navigate: true);
    }

    public function render()
    {
        return view('livewire.project-header');
    }
}

{{-- resources/views/livewire/project-header.blade.php --}}
<div>
    <x-oc::page-header class="w-full" bordered :level="2" :title="$project" subtitle="{{ $address }} - started 2 September 2026.">
        <x-slot:back><x-oc::back-link href="/projects" wire:navigate>Projects</x-oc::back-link></x-slot:back>
        @if ($active)
            <x-oc::badge variant="success">Active</x-oc::badge>
        @endif
        <x-slot:meta><span>Owner: {{ $owner }}</span><span>Updated 2 hours ago</span></x-slot:meta>
        <x-slot:actions>
            <x-oc::button variant="outline" wire:click="share">Share</x-oc::button>
            <x-oc::button wire:click="newQuote">New quote</x-oc::button>
        </x-slot:actions>
    </x-oc::page-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <header class="oc-page-header oc-page-header--bordered w-full">
      <div class="oc-page-header-back"><a class="oc-back-link" href="#demo">Projects</a></div>
      <div class="oc-page-header-main">
        <div class="oc-page-header-text">
          <h2 class="oc-page-header-title">Kitchen renovation <span class="oc-badge oc-badge--success">Active</span></h2>
          <p class="oc-page-header-subtitle">Street 1, City 1 - started 2 September 2026.</p>
          <div class="oc-page-header-meta"><span>Owner: Contact 1</span><span>Updated 2 hours ago</span></div>
        </div>
        <div class="oc-page-header-actions">
          <button class="oc-btn oc-btn--outline" type="button">Share</button>
          <button class="oc-btn" type="button">New quote</button>
        </div>
      </div>
    </header>
    """
}
```

### Small, in a narrow column

The same markup in a 20rem box: the actions wrap under the title because the container is narrow, even on a wide screen. `--sm` shrinks the title for sub pages. `--sticky` keeps the header on top while the page scrolls.

#### Small page header

HTML:

```html
<div class="round-theme border border-solid border-border p-inline-1 pv-0 w-full max-w-xs">
  <header class="oc-page-header oc-page-header--sm">
    <div class="oc-page-header-main">
      <div class="oc-page-header-text">
        <h2 class="oc-page-header-title">Invoices</h2>
        <p class="oc-page-header-subtitle">128 invoices, 3 overdue.</p>
      </div>
      <div class="oc-page-header-actions"><button class="oc-btn oc-btn--sm" type="button">New invoice</button></div>
    </div>
  </header>
</div>
```

React:

```tsx
<div className="round-theme border border-solid border-border p-inline-1 pv-0 w-full max-w-xs">
  <PageHeader size="sm" level={2} title="Invoices" subtitle="128 invoices, 3 overdue."
    actions={<Button size="sm" onClick={newInvoice}>New invoice</Button>} />
</div>
```

Vue:

```vue
<div class="round-theme border border-solid border-border p-inline-1 pv-0 w-full max-w-xs">
  <OcPageHeader size="sm" :level="2" title="Invoices" subtitle="128 invoices, 3 overdue.">
    <template #actions><OcButton size="sm" @click="newInvoice">New invoice</OcButton></template>
  </OcPageHeader>
</div>
```

Blade:

```blade
<div class="round-theme border border-solid border-border p-inline-1 pv-0 w-full max-w-xs">
    <x-oc::page-header sm :level="2" title="Invoices" subtitle="128 invoices, 3 overdue.">
        <x-slot:actions><x-oc::button size="sm" href="/invoices/create">New invoice</x-oc::button></x-slot:actions>
    </x-oc::page-header>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoicesHeader extends Component
{
    public int $total = 128;

    public int $overdue = 3;

    public function newInvoice(): void
    {
        $this->redirect('/invoices/create', navigate: true);
    }

    public function render()
    {
        return view('livewire.invoices-header');
    }
}

{{-- resources/views/livewire/invoices-header.blade.php --}}
<div class="round-theme border border-solid border-border p-inline-1 pv-0 w-full max-w-xs">
    <x-oc::page-header sm :level="2" title="Invoices" subtitle="{{ $total }} invoices, {{ $overdue }} overdue.">
        <x-slot:actions><x-oc::button size="sm" wire:click="newInvoice">New invoice</x-oc::button></x-slot:actions>
    </x-oc::page-header>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="round-theme border border-solid border-border p-inline-1 pv-0 w-full max-w-xs">
      <header class="oc-page-header oc-page-header--sm">
        <div class="oc-page-header-main">
          <div class="oc-page-header-text">
            <h2 class="oc-page-header-title">Invoices</h2>
            <p class="oc-page-header-subtitle">128 invoices, 3 overdue.</p>
          </div>
          <div class="oc-page-header-actions"><button class="oc-btn oc-btn--sm" type="button">New invoice</button></div>
        </div>
      </header>
    </div>
    """
}
```

## Reference

Slots: back, title, subtitle, meta, actions. Use an `h1` for the title on a real page.

| Class / attribute | Description |
| --- | --- |
| `.oc-page-header` | Header (size container). Modifiers: `--bordered`, `--sticky`, `--sm` |
| `.oc-page-header-back` | Row for an `.oc-back-link` |
| `.oc-page-header-main` | Text block + actions (side by side from 36rem) |
| `.oc-page-header-text / -title / -subtitle / -meta` | Text column, title (may hold a badge), sub line, meta row |
| `.oc-page-header-actions` | Buttons |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { PageHeader } from "@birdycom/omniaui-react";
<PageHeader />
<!-- Vue -->
import { OcPageHeader } from "@birdycom/omniaui-vue";
<OcPageHeader />
<!-- Laravel Blade -->
<x-oc::page-header />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/page-header.json` (also in the npm package).

### React

#### `<PageHeader>`

`.oc-page-header`: title row of an app page.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `subtitle` | `ReactNode` |  |
| `meta` | `ReactNode` | Meta row items (owner, updated, ...). |
| `back` | `ReactNode` | Back link, e.g. `<BackLink href="/projects">Projects</BackLink>`. |
| `actions` | `ReactNode` |  |
| `level` | `1 \| 2 \| 3` | Heading level of the title (default 1). |
| `bordered` | `boolean` |  |
| `sticky` | `boolean` |  |
| `size` | `"sm"` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcPageHeader>`

Title row of an app page (size container: actions sit next to the title from a 36rem header width). Slots: back, title, subtitle, meta, actions. Classes: .oc-page-header(--bordered/--sticky/--sm), -back, -main, -text, -title, -subtitle, -meta, -actions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `subtitle` | `string` | — |  |
| `level` | `1 \| 2 \| 3` | `1` | Heading level of the title (default 1). |
| `bordered` | `boolean` | — |  |
| `sticky` | `boolean` | — |  |
| `size` | `'sm'` | — |  |

| Slot |
| --- |
| `back` |
| `title` |
| `subtitle` |
| `meta` |
| `actions` |

### Blade

#### `<x-oc::page-header>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `subtitle` | `null` |
| `level` | `1` |
| `bordered` | `false` |
| `sticky` | `false` |
| `sm` | `false` |
| `back` | `null` |
| `meta` | `null` |
| `actions` | `null` |

## Browser support

Without container queries the actions simply stay under the title.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@container`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`container-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`text-wrap`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap) | ✓ 114 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 100 | ✓ 114 | ✓ 121 | ✓ 17.4 | ✓ 23.0 | ✓ 76 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/app-page-header.css`. Wrappers: React `PageHeader`, Vue `OcPageHeader`, Blade `<x-oc::page-header>`.

- [Module header block](https://omniaui.eu/ui/blocks/module-header)
- [Back link](./back-link.md)
- [MDN: container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-page-header.css` | Styles |
| `packages/ui/snippets/page-header.html` | Copy-paste markup |
| `packages/react/src/components/PageHeader.tsx` / `packages/vue/src/components/OcPageHeader.vue` | Wrappers |
| `resources/views/components/page-header.blade.php` | Laravel: `<x-oc::page-header>` |
