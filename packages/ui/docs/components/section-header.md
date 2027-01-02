# Section header

Source: https://omniaui.eu/ui/components/section-header (version 0.19.10)

Header for a content section: a title with optional badges (source, SCSS file, page file, version) on one row and a short description below. A CSS grid keeps the badges next to the title and the version badge at the far right. Every section of these docs uses it.

## Examples

Plain HTML and CSS. Put a heading with `.oc-section-header__title`, the badges you need and a `.oc-section-header__desc` paragraph inside one `div.oc-section-header`. Badges you leave out simply take no space.

### Full header

As a component: `SectionHeader` (React), `OcSectionHeader` (Vue) and `<x-oc::section-header>` (Blade) with `title`, `as` (heading tag), `source`, `scss`, `file`, `version` and `description`. For the whole card use [Section block](./section-block.md).

#### Full header in a section card

HTML:

```html
<section class="oc-docs-section w-full m-0">
  <div class="oc-section-header">
    <h2 class="oc-section-header__title">Justify Content</h2>
    <span class="oc-section-header__badge-source oc-badge-source">CSS class</span>
    <span class="oc-section-header__badge-scss oc-badge-source-scss">_alignment.scss</span>
    <span class="oc-section-header__badge-file oc-badge-source-file">justify-content.html</span>
    <span class="oc-section-header__badge-version oc-badge-version">v0.2.0</span>
    <p class="oc-section-header__desc">
      Aligns flex or grid items along the
      <strong>main axis</strong>
      . Generated from the
      <code>$justifycontent</code>
      map as
      <code>.justify-{key}</code>
      .
    </p>
  </div>
  <div class="oc-section-content">
    <p class="m-0">Section content goes here.</p>
  </div>
</section>
```

React:

```tsx
import { SectionHeader } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <section className="oc-docs-section w-full m-0">
      <SectionHeader
        title="Justify Content"
        source="CSS class"
        scss="_alignment.scss"
        file="justify-content.html"
        version="v0.2.0"
        description={<>Aligns flex or grid items along the <strong>main axis</strong>. Generated from the <code>$justifycontent</code> map as <code>{".justify-{key}"}</code>.</>}
      />
      <div className="oc-section-content">
        <p className="m-0">Section content goes here.</p>
      </div>
    </section>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSectionHeader } from "@birdycom/omniaui-vue";
</script>

<template>
  <section class="oc-docs-section w-full m-0">
    <OcSectionHeader title="Justify Content" source="CSS class" scss="_alignment.scss" file="justify-content.html" version="v0.2.0">
      <template #description>Aligns flex or grid items along the <strong>main axis</strong>. Generated from the <code>$justifycontent</code> map as <code>.justify-{key}</code>.</template>
    </OcSectionHeader>
    <div class="oc-section-content">
      <p class="m-0">Section content goes here.</p>
    </div>
  </section>
</template>
```

Blade:

```blade
<section class="oc-docs-section w-full m-0">
    <x-oc::section-header title="Justify Content" source="CSS class" scss="_alignment.scss" file="justify-content.html" version="v0.2.0">
        <p class="oc-section-header__desc">Aligns flex or grid items along the <strong>main axis</strong>. Generated from the <code>$justifycontent</code> map as <code>.justify-{key}</code>.</p>
    </x-oc::section-header>
    <div class="oc-section-content">
        <p class="m-0">Section content goes here.</p>
    </div>
</section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SectionHeaderFullHeaderInASectionCard extends Component
{
    public string $version = 'v0.2.0';

    public function render()
    {
        return view('livewire.section-header-full-header-in-a-section-card');
    }
}

{{-- resources/views/livewire/section-header-full-header-in-a-section-card.blade.php --}}
<section class="oc-docs-section w-full m-0">
    <x-oc::section-header title="Justify Content" source="CSS class" scss="_alignment.scss" file="justify-content.html" :version="$version">
        <p class="oc-section-header__desc">Aligns flex or grid items along the <strong>main axis</strong>. Generated from the <code>$justifycontent</code> map as <code>.justify-{key}</code>.</p>
    </x-oc::section-header>
    <div class="oc-section-content">
        <p class="m-0">Section content goes here.</p>
    </div>
</section>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-docs-section w-full m-0">
      <div class="oc-section-header">
        <h2 class="oc-section-header__title">Justify Content</h2>
        <span class="oc-section-header__badge-source oc-badge-source">CSS class</span>
        <span class="oc-section-header__badge-scss oc-badge-source-scss">_alignment.scss</span>
        <span class="oc-section-header__badge-file oc-badge-source-file">justify-content.html</span>
        <span class="oc-section-header__badge-version oc-badge-version">v0.2.0</span>
        <p class="oc-section-header__desc">
          Aligns flex or grid items along the
          <strong>main axis</strong>
          . Generated from the
          <code>$$justifycontent</code>
          map as
          <code>.justify-{key}</code>
          .
        </p>
      </div>
      <div class="oc-section-content">
        <p class="m-0">Section content goes here.</p>
      </div>
    </section>
    """
}
```

### Smaller variants

#### Title only, title + version, title + description

HTML:

```html
<div class="grid gap-2 w-full">
  <section class="oc-docs-section m-0"><div class="oc-section-header"><h2 class="oc-section-header__title">Title only</h2></div></section>
  <section class="oc-docs-section m-0"><div class="oc-section-header"><h2 class="oc-section-header__title">Title + version</h2><span class="oc-section-header__badge-version oc-badge-version">v0.4.0</span></div></section>
  <section class="oc-docs-section m-0"><div class="oc-section-header"><h2 class="oc-section-header__title">Title + description</h2><p class="oc-section-header__desc">A short explanation of the section below the title.</p></div></section>
</div>
```

React:

```tsx
import { SectionBlock } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="grid gap-2 w-full">
      <SectionBlock docs className="m-0" title="Title only" />
      <SectionBlock docs className="m-0" title="Title + version" version="v0.4.0" />
      <SectionBlock docs className="m-0" title="Title + description" description="A short explanation of the section below the title." />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcSectionBlock } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="grid gap-2 w-full">
    <OcSectionBlock docs class="m-0" title="Title only" />
    <OcSectionBlock docs class="m-0" title="Title + version" version="v0.4.0" />
    <OcSectionBlock docs class="m-0" title="Title + description" description="A short explanation of the section below the title." />
  </div>
</template>
```

Blade:

```blade
<div class="grid gap-2 w-full">
    <x-oc::section-block docs class="m-0" title="Title only" />
    <x-oc::section-block docs class="m-0" title="Title + version" version="v0.4.0" />
    <x-oc::section-block docs class="m-0" title="Title + description" description="A short explanation of the section below the title." />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SectionHeaderTitleOnlyTitleVersionTitleDescription extends Component
{
    public function render()
    {
        return view('livewire.section-header-title-only-title-version-title-description');
    }
}

{{-- resources/views/livewire/section-header-title-only-title-version-title-description.blade.php --}}
<div class="grid gap-2 w-full">
    <x-oc::section-block docs class="m-0" title="Title only" />
    <x-oc::section-block docs class="m-0" title="Title + version" version="v0.4.0" />
    <x-oc::section-block docs class="m-0" title="Title + description" description="A short explanation of the section below the title." />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-2 w-full">
      <section class="oc-docs-section m-0"><div class="oc-section-header"><h2 class="oc-section-header__title">Title only</h2></div></section>
      <section class="oc-docs-section m-0"><div class="oc-section-header"><h2 class="oc-section-header__title">Title + version</h2><span class="oc-section-header__badge-version oc-badge-version">v0.4.0</span></div></section>
      <section class="oc-docs-section m-0"><div class="oc-section-header"><h2 class="oc-section-header__title">Title + description</h2><p class="oc-section-header__desc">A short explanation of the section below the title.</p></div></section>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-section-header` | Grid wrapper: row 1 = title + badges, row 2 = description |
| `.oc-section-header__title` | Title (any heading level) |
| `.oc-section-header__badge-source` + `.oc-badge-source` | Source badge (cyan), e.g. "CSS class" |
| `.oc-section-header__badge-scss` + `.oc-badge-source-scss` | SCSS file badge (orange) |
| `.oc-section-header__badge-file` + `.oc-badge-source-file` | Page / file badge (magenta) |
| `.oc-section-header__badge-version` + `.oc-badge-version` | Version badge (green), always at the right |
| `.oc-section-header__desc` | Description below the title row |
| `.oc-docs-section` / `.oc-section-content` | Section card and its body |

## Framework wrappers

The same markup and classes as Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- Vue -->
import { OcSectionHeader } from "@birdycom/omniaui-vue";
<OcSectionHeader />
<!-- Laravel Blade -->
<x-oc::section-header />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/section-header.json` (also in the npm package).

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

#### `<OcSectionHeader>`

Header for a content section (section-header page): title and badges on one row, the description below. Every part is optional. Props: title, as (heading tag, default h2), source, scss, file, version, description. Slots: title, description, default (after the description).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `as` | `string` | `'h2'` |  |
| `source` | `string` | — |  |
| `scss` | `string` | — |  |
| `file` | `string` | — |  |
| `version` | `string` | — |  |
| `description` | `string` | — |  |

| Slot |
| --- |
| `title` |
| `description` |
| `default` |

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
| `packages/ui/snippets/section-header.html` | Copy-paste markup |
| `packages/vue/src/components/OcSectionHeader.vue` | Wrappers |
| `resources/views/components/section-header.blade.php` | Laravel: `<x-oc::section-header>` |
