# Section block

Source: https://omniaui.eu/ui/components/section-block (version 0.19.10)

A section card in three parts: a **header** with title, badges and description, the **content** and an optional **footer**. Use it to group a topic on a page, such as a settings group or a documentation chapter. For the header on its own, see [Section header](./section-header.md).

## Examples

Plain HTML and CSS: `.oc-section` with `.oc-section-header`, `.oc-section-content` and `.oc-section-footer`. As a component: `SectionBlock` (React), `OcSectionBlock` (Vue) and `<x-oc::section-block>` (Blade).

### Header, content and footer

Props for the header (`title`, `source`, `scss`, `file`, `version`, `description`) and the footer (`footerTitle`, `footerDescription`); the children are the content. Parts you leave out are not rendered.

#### Section block

HTML:

```html
<section class="oc-section oc-section--flush inline-size-cap-40">
  <div class="oc-section-header">
    <h2 class="oc-section-header__title">Notifications</h2>
    <span class="oc-section-header__badge-source oc-badge-source">Settings</span>
    <span class="oc-section-header__badge-version oc-badge-version">v1.2</span>
    <p class="oc-section-header__desc">Choose which e-mails you receive.</p>
  </div>
  <div class="oc-section-content">
    <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
  </div>
  <div class="oc-section-footer">
    <h3 class="oc-section-footer__title">Need more control?</h3>
    <p class="oc-section-footer__desc">Per-project settings live on each project page.</p>
  </div>
</section>
```

React:

```tsx
import { SectionBlock } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <SectionBlock
      title="Notifications"
      source="Settings"
      version="v1.2"
      description="Choose which e-mails you receive."
      footerTitle="Need more control?"
      footerDescription="Per-project settings live on each project page."
      className="m-0 inline-size-cap-40"
    >
      <p className="m-0">Weekly summary, new invoices and payment reminders are on.</p>
    </SectionBlock>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSectionBlock } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcSectionBlock
    title="Notifications"
    source="Settings"
    version="v1.2"
    description="Choose which e-mails you receive."
    footer-title="Need more control?"
    footer-description="Per-project settings live on each project page."
    class="m-0 inline-size-cap-40"
  >
    <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
  </OcSectionBlock>
</template>
```

Blade:

```blade
<x-oc::section-block title="Notifications" source="Settings" version="v1.2" description="Choose which e-mails you receive."
    footer-title="Need more control?" footer-description="Per-project settings live on each project page." class="m-0 inline-size-cap-40">
    <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
</x-oc::section-block>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SectionBlock extends Component
{
    public function render()
    {
        return view('livewire.section-block');
    }
}

{{-- resources/views/livewire/section-block.blade.php --}}
<x-oc::section-block title="Notifications" source="Settings" version="v1.2" description="Choose which e-mails you receive."
    footer-title="Need more control?" footer-description="Per-project settings live on each project page." class="m-0 inline-size-cap-40">
    <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
</x-oc::section-block>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-section oc-section--flush inline-size-cap-40">
      <div class="oc-section-header">
        <h2 class="oc-section-header__title">Notifications</h2>
        <span class="oc-section-header__badge-source oc-badge-source">Settings</span>
        <span class="oc-section-header__badge-version oc-badge-version">v1.2</span>
        <p class="oc-section-header__desc">Choose which e-mails you receive.</p>
      </div>
      <div class="oc-section-content">
        <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
      </div>
      <div class="oc-section-footer">
        <h3 class="oc-section-footer__title">Need more control?</h3>
        <p class="oc-section-footer__desc">Per-project settings live on each project page.</p>
      </div>
    </section>
    """
}
```

### Header and content only

Every part is optional: leave out the badges and the footer for a plain titled card.

#### Section block - header and content

HTML:

```html
<section class="oc-section oc-section--flush inline-size-cap-40">
  <div class="oc-section-header">
    <h2 class="oc-section-header__title">Billing</h2>
    <p class="oc-section-header__desc">Invoices, payment method and VAT number.</p>
  </div>
  <div class="oc-section-content">
    <p class="m-0">Next invoice: 1 November.</p>
  </div>
</section>
```

React:

```tsx
import { SectionBlock } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <SectionBlock title="Billing" description="Invoices, payment method and VAT number." className="m-0 inline-size-cap-40">
      <p className="m-0">Next invoice: 1 November.</p>
    </SectionBlock>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSectionBlock } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcSectionBlock title="Billing" description="Invoices, payment method and VAT number." class="m-0 inline-size-cap-40">
    <p class="m-0">Next invoice: 1 November.</p>
  </OcSectionBlock>
</template>
```

Blade:

```blade
<x-oc::section-block title="Billing" description="Invoices, payment method and VAT number." class="m-0 inline-size-cap-40">
    <p class="m-0">Next invoice: 1 November.</p>
</x-oc::section-block>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SectionBlockHeaderAndContent extends Component
{
    public string $nextInvoice = '1 November';

    public function render()
    {
        return view('livewire.section-block-header-and-content');
    }
}

{{-- resources/views/livewire/section-block-header-and-content.blade.php --}}
<x-oc::section-block title="Billing" description="Invoices, payment method and VAT number." class="m-0 inline-size-cap-40">
    <p class="m-0">Next invoice: {{ $nextInvoice }}.</p>
</x-oc::section-block>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-section oc-section--flush inline-size-cap-40">
      <div class="oc-section-header">
        <h2 class="oc-section-header__title">Billing</h2>
        <p class="oc-section-header__desc">Invoices, payment method and VAT number.</p>
      </div>
      <div class="oc-section-content">
        <p class="m-0">Next invoice: 1 November.</p>
      </div>
    </section>
    """
}
```

### Utilities only

The same structure with OmniaCSS utilities alone (border, padding, flex), when you do not want the component classes.

#### Section block - utilities only

HTML:

```html
<section class="border border-solid round-3 border-border inline-size-cap-40">
  <div class="p-2 border-b border-solid border-border">
    <h2 class="m-0 font-clamp-1.2">Notifications</h2>
    <p class="mt-1 mb-0">Choose which e-mails you receive.</p>
  </div>
  <div class="p-2">
    <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
  </div>
</section>
```

React:

```tsx
export function Example() {
  return (
    <section className="border border-solid round-3 border-border inline-size-cap-40">
      <div className="p-2 border-b border-solid border-border">
        <h2 className="m-0 font-clamp-1.2">Notifications</h2>
        <p className="mt-1 mb-0">Choose which e-mails you receive.</p>
      </div>
      <div className="p-2">
        <p className="m-0">Weekly summary, new invoices and payment reminders are on.</p>
      </div>
    </section>
  );
}
```

Vue:

```vue
<template>
  <section class="border border-solid round-3 border-border inline-size-cap-40">
    <div class="p-2 border-b border-solid border-border">
      <h2 class="m-0 font-clamp-1.2">Notifications</h2>
      <p class="mt-1 mb-0">Choose which e-mails you receive.</p>
    </div>
    <div class="p-2">
      <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
    </div>
  </section>
</template>
```

Blade:

```blade
<section class="border border-solid round-3 border-border inline-size-cap-40">
  <div class="p-2 border-b border-solid border-border">
    <h2 class="m-0 font-clamp-1.2">Notifications</h2>
    <p class="mt-1 mb-0">Choose which e-mails you receive.</p>
  </div>
  <div class="p-2">
    <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
  </div>
</section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SectionBlockUtilitiesOnly extends Component
{
    public function render()
    {
        return view('livewire.section-block-utilities-only');
    }
}

{{-- resources/views/livewire/section-block-utilities-only.blade.php --}}
<section class="border border-solid round-3 border-border inline-size-cap-40">
  <div class="p-2 border-b border-solid border-border">
    <h2 class="m-0 font-clamp-1.2">Notifications</h2>
    <p class="mt-1 mb-0">Choose which e-mails you receive.</p>
  </div>
  <div class="p-2">
    <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
  </div>
</section>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="border border-solid round-3 border-border inline-size-cap-40">
      <div class="p-2 border-b border-solid border-border">
        <h2 class="m-0 font-clamp-1.2">Notifications</h2>
        <p class="mt-1 mb-0">Choose which e-mails you receive.</p>
      </div>
      <div class="p-2">
        <p class="m-0">Weekly summary, new invoices and payment reminders are on.</p>
      </div>
    </section>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-section` | The card: border, background and radius. |
| `.oc-section-header` | Title and badges on one row, description below; see [Section header](./section-header.md). |
| `.oc-section-content` | The body, with padding. `.oc-section-content__title` and `__desc` for sub-headings. |
| `.oc-section-footer` | Optional footer with a top border. `.oc-section-footer__title` and `__desc` inside. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { SectionBlock } from "@birdycom/omniaui-react";
<SectionBlock />
<!-- Vue -->
import { OcSectionBlock } from "@birdycom/omniaui-vue";
<OcSectionBlock />
<!-- Laravel Blade -->
<x-oc::section-block />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/section-block.json` (also in the npm package).

### React

#### `<SectionBlock>`

`section.oc-section`: header, content (the children, in `oc-section-content`) and an optional footer.

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header parts (see SectionHeader). Without a title and badges the header is left out. |
| `titleAs` | `ElementType` |  |
| `source` | `ReactNode` |  |
| `scss` | `ReactNode` |  |
| `file` | `ReactNode` |  |
| `version` | `ReactNode` |  |
| `description` | `ReactNode` |  |
| `header` | `ReactNode` | Own header content in place of the props above (rendered inside `div.oc-section-header`). |
| `footerTitle` | `ReactNode` | Footer title and text (`oc-section-footer__title` / `__desc`). |
| `footerDescription` | `ReactNode` |  |
| `footer` | `ReactNode` | Own footer content (inside `div.oc-section-footer`, after the title and text). |
| `docs` | `boolean` | The docs section look (`section.oc-docs-section`) instead of the card (`section.oc-section`). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcSectionBlock>`

Section card in three parts (section-block page): header (title, badges, description), content and an optional footer. Props: title, titleAs, source, scss, file, version, description, footerTitle, footerDescription, docs (section.oc-docs-section). Slots: default (content, in .oc-section-content), header (extra header content), footer (extra footer content).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `titleAs` | `string` | — |  |
| `source` | `string` | — |  |
| `scss` | `string` | — |  |
| `file` | `string` | — |  |
| `version` | `string` | — |  |
| `description` | `string` | — |  |
| `footerTitle` | `string` | — |  |
| `footerDescription` | `string` | — |  |
| `docs` | `boolean` | — |  |

| Slot |
| --- |
| `header` |
| `default` |
| `footer` |

### Blade

#### `<x-oc::section-block>`

| Prop | Default |
| --- | --- |
| `title` | `null` |
| `titleAs` | `'h2'` |
| `source` | `null` |
| `scss` | `null` |
| `file` | `null` |
| `version` | `null` |
| `description` | `null` |
| `footerTitle` | `null` |
| `footerDescription` | `null` |
| `docs` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `display: grid` | ✓ 57 | ✓ 16 (earlier ◐ -ms- 12) | ✓ 52 | ✓ 10.1 | ✓ 44 | ✓ 57 | ✓ 52 | ✓ 10.3 | ✓ 6.0 | ✓ 43 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

Notes:

- display: grid, Samsung Internet: Samsung Browser added this earlier than the corresponding Chrome version would indicate.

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
| `packages/ui/snippets/section-block.html` | Copy-paste markup |
| `packages/react/src/components/SectionBlock.tsx` / `packages/vue/src/components/OcSectionBlock.vue` | Wrappers |
| `resources/views/components/section-block.blade.php` | Laravel: `<x-oc::section-block>` |
