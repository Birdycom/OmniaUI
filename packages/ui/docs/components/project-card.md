# Project card

Source: https://omniaui.eu/ui/components/project-card (version 0.19.10)

A portfolio card: a small browser-like window with the screenshot, then the project type, name, sector and a "View" link. The whole card is one link. Without an image the preview shows a soft tint of the accent color. [All components](../components.md).

## Examples

Hover: the card lifts, the border takes the accent and the arrow moves. Snippet: `packages/ui/snippets/project-card.html`.

A portfolio card: a browser frame with the screenshot, a type badge, the client and a link. Hover it: the screenshot zooms in a little.

#### Project card

HTML:

```html
<a class="oc-project-card oc-accent--green" href="#project">
  <span class="oc-project-card__frame">
    <span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="oc-project-card__shot" role="img" aria-label="Customer 1 website, screenshot"></span>
  </span>
  <span class="oc-project-card__body">
    <span class="oc-project-card__type">Website</span>
    <span class="oc-project-card__name">Customer 1</span>
    <span class="oc-project-card__meta">Food &amp; retail · Antwerp</span>
    <span class="oc-project-card__more">View project</span>
  </span>
</a>
```

React:

```tsx
import { ProjectCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <ProjectCard href="#project" className="oc-accent--green" type="Website" name="Customer 1" meta="Food & retail · Antwerp" imageAlt="Customer 1 website, screenshot" />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProjectCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcProjectCard href="#project" class="oc-accent--green" type="Website" name="Customer 1" meta="Food & retail · Antwerp" image-alt="Customer 1 website, screenshot" />
</template>
```

Blade:

```blade
<x-oc::project-card href="#project" class="oc-accent--green" type="Website" name="Customer 1" meta="Food & retail · Antwerp" image-alt="Customer 1 website, screenshot" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectCard extends Component
{
    public function render()
    {
        return view('livewire.project-card');
    }
}

{{-- resources/views/livewire/project-card.blade.php --}}
<div>
    <x-oc::project-card href="#project" class="oc-accent--green" type="Website" name="Customer 1" meta="Food & retail · Antwerp" image-alt="Customer 1 website, screenshot" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-project-card oc-accent--green" href="#project">
      <span class="oc-project-card__frame">
        <span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="oc-project-card__shot" role="img" aria-label="Customer 1 website, screenshot"></span>
      </span>
      <span class="oc-project-card__body">
        <span class="oc-project-card__type">Website</span>
        <span class="oc-project-card__name">Customer 1</span>
        <span class="oc-project-card__meta">Food &amp; retail · Antwerp</span>
        <span class="oc-project-card__more">View project</span>
      </span>
    </a>
    """
}
```

Two cards in a grid; the second one is `--flat`, with the picture edge to edge and no frame.

#### Grid, with the flat variant

HTML:

```html
<div class="oc-card-grid oc-card-grid--subgrid w-full">
  <a class="oc-project-card oc-accent--violet" href="#p2">
    <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><span class="oc-project-card__shot" role="img" aria-label="Customer 3, screenshot"></span></span>
    <span class="oc-project-card__body"><span class="oc-project-card__type">Web app</span><span class="oc-project-card__name">Customer 3</span><span class="oc-project-card__meta">Interior design · Ghent</span><span class="oc-project-card__more">View project</span></span>
  </a>
  <a class="oc-project-card oc-project-card--flat oc-accent--orange" href="#p3">
    <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><span class="oc-project-card__shot" role="img" aria-label="Customer 2, screenshot"></span></span>
    <span class="oc-project-card__body"><span class="oc-project-card__type">Desktop tool</span><span class="oc-project-card__name">Customer 2</span><span class="oc-project-card__meta">Transport · Rotterdam</span><span class="oc-project-card__more">View project</span></span>
  </a>
</div>
```

React:

```tsx
import { ProjectCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="oc-card-grid oc-card-grid--subgrid w-full">
      <ProjectCard href="#p2" className="oc-accent--violet" type="Web app" name="Customer 3" meta="Interior design · Ghent" imageAlt="Customer 3, screenshot" />
      <ProjectCard href="#p3" className="oc-accent--orange" type="Desktop tool" name="Customer 2" meta="Transport · Rotterdam" imageAlt="Customer 2, screenshot" flat />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProjectCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-card-grid oc-card-grid--subgrid w-full">
    <OcProjectCard href="#p2" class="oc-accent--violet" type="Web app" name="Customer 3" meta="Interior design · Ghent" image-alt="Customer 3, screenshot" />
    <OcProjectCard href="#p3" class="oc-accent--orange" type="Desktop tool" name="Customer 2" meta="Transport · Rotterdam" image-alt="Customer 2, screenshot" flat />
  </div>
</template>
```

Blade:

```blade
<div class="oc-card-grid oc-card-grid--subgrid w-full">
    <x-oc::project-card href="#p2" class="oc-accent--violet" type="Web app" name="Customer 3" meta="Interior design · Ghent" image-alt="Customer 3, screenshot" />
    <x-oc::project-card href="#p3" class="oc-accent--orange" type="Desktop tool" name="Customer 2" meta="Transport · Rotterdam" image-alt="Customer 2, screenshot" flat />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectCardGridWithTheFlatVariant extends Component
{
    public array $projects = [
        ['href' => '#p2', 'accent' => 'violet', 'type' => 'Web app', 'name' => 'Customer 3', 'meta' => 'Interior design · Ghent', 'alt' => 'Customer 3, screenshot', 'flat' => false],
        ['href' => '#p3', 'accent' => 'orange', 'type' => 'Desktop tool', 'name' => 'Customer 2', 'meta' => 'Transport · Rotterdam', 'alt' => 'Customer 2, screenshot', 'flat' => true],
    ];

    public function render()
    {
        return view('livewire.project-card-grid-with-the-flat-variant');
    }
}

{{-- resources/views/livewire/project-card-grid-with-the-flat-variant.blade.php --}}
<div class="oc-card-grid oc-card-grid--subgrid w-full">
    @foreach ($projects as $project)
        <x-oc::project-card :href="$project['href']" :class="'oc-accent--'.$project['accent']" :type="$project['type']" :name="$project['name']"
            :meta="$project['meta']" :image-alt="$project['alt']" :flat="$project['flat']" />
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--subgrid w-full">
      <a class="oc-project-card oc-accent--violet" href="#p2">
        <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><span class="oc-project-card__shot" role="img" aria-label="Customer 3, screenshot"></span></span>
        <span class="oc-project-card__body"><span class="oc-project-card__type">Web app</span><span class="oc-project-card__name">Customer 3</span><span class="oc-project-card__meta">Interior design · Ghent</span><span class="oc-project-card__more">View project</span></span>
      </a>
      <a class="oc-project-card oc-project-card--flat oc-accent--orange" href="#p3">
        <span class="oc-project-card__frame"><span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span><span class="oc-project-card__shot" role="img" aria-label="Customer 2, screenshot"></span></span>
        <span class="oc-project-card__body"><span class="oc-project-card__type">Desktop tool</span><span class="oc-project-card__name">Customer 2</span><span class="oc-project-card__meta">Transport · Rotterdam</span><span class="oc-project-card__more">View project</span></span>
      </a>
    </div>
    """
}
```

### Option: glow

The shadow under the preview is neutral. `.oc-project-card--glow` gives it the accent color.

#### Project card - glow

HTML:

```html
<a class="oc-project-card oc-project-card--glow oc-accent--blue" href="#p4">
  <span class="oc-project-card__frame">
    <span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="oc-project-card__shot" role="img" aria-label="Customer 4 website, screenshot"></span>
  </span>
  <span class="oc-project-card__body">
    <span class="oc-project-card__type">Website</span>
    <span class="oc-project-card__name">Customer 4</span>
    <span class="oc-project-card__meta">Services · Brussels</span>
    <span class="oc-project-card__more">View project</span>
  </span>
</a>
```

React:

```tsx
import { ProjectCard } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <ProjectCard href="#p4" className="oc-accent--blue" type="Website" name="Customer 4" meta="Services · Brussels" imageAlt="Customer 4 website, screenshot" glow />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcProjectCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcProjectCard href="#p4" class="oc-accent--blue" type="Website" name="Customer 4" meta="Services · Brussels" image-alt="Customer 4 website, screenshot" glow />
</template>
```

Blade:

```blade
<x-oc::project-card href="#p4" class="oc-accent--blue" type="Website" name="Customer 4" meta="Services · Brussels" image-alt="Customer 4 website, screenshot" glow />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectCardGlow extends Component
{
    public function render()
    {
        return view('livewire.project-card-glow');
    }
}

{{-- resources/views/livewire/project-card-glow.blade.php --}}
<div>
    <x-oc::project-card href="#p4" class="oc-accent--blue" type="Website" name="Customer 4" meta="Services · Brussels" image-alt="Customer 4 website, screenshot" glow />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <a class="oc-project-card oc-project-card--glow oc-accent--blue" href="#p4">
      <span class="oc-project-card__frame">
        <span class="oc-project-card__bar" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="oc-project-card__shot" role="img" aria-label="Customer 4 website, screenshot"></span>
      </span>
      <span class="oc-project-card__body">
        <span class="oc-project-card__type">Website</span>
        <span class="oc-project-card__name">Customer 4</span>
        <span class="oc-project-card__meta">Services · Brussels</span>
        <span class="oc-project-card__more">View project</span>
      </span>
    </a>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-project-card.css`. The card is self-contained: it needs no other frame component. Use `<img class="oc-project-card__shot" alt="…">` for a real screenshot.

| Class / attribute | Description |
| --- | --- |
| `.oc-project-card` | The card (an `a`). Modifiers: `--flat` (edge-to-edge preview), `--glow` (shadow under the preview in the accent color) |
| `.oc-project-card__frame / __bar` | Preview window and its title bar (three `i` dots) |
| `.oc-project-card__shot` | Screenshot `img`, or an empty element for the tinted placeholder |
| `.oc-project-card__body` | Text column |
| `__type / __name / __meta / __more` | Badge, title, sector line, "View" with arrow |
| `.oc-accent--*` | Accent for badge, dot, hover border and placeholder |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ProjectCard } from "@birdycom/omniaui-react";
<ProjectCard />
<!-- Vue -->
import { OcProjectCard } from "@birdycom/omniaui-vue";
<OcProjectCard />
<!-- Laravel Blade -->
<x-oc::project-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/project-card.json` (also in the npm package).

### React

#### `<ProjectCard>`

`<a class="oc-project-card">`: portfolio card with a browser-like preview.

| Prop | Type | Description |
| --- | --- | --- |
| `name` _required_ | `ReactNode` |  |
| `type` | `ReactNode` | Badge text ("Website"). |
| `meta` | `ReactNode` | Sector / location line. |
| `more` | `ReactNode` | Text of the arrow link (default "View project"). |
| `image` | `string` | Screenshot URL; without it the preview is a soft tint of the accent color. |
| `imageAlt` | `string` | Accessible description of the screenshot. |
| `flat` | `boolean` | Edge-to-edge preview. |
| `glow` | `boolean` | Shadow under the preview in the accent color (default: neutral). |

Also accepts the attributes of `Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "type">`.

### Vue

#### `<OcProjectCard>`

Portfolio card with a browser-like preview. Without `image` the preview is a soft tint of the accent color. Slots: type, name, meta, more. Classes: .oc-project-card (--flat, --glow), __frame, __bar, __shot, __body, __type, __name, __meta, __more

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` _required_ | `string` | — |  |
| `name` | `string` | — |  |
| `type` | `string` | — |  |
| `meta` | `string` | — |  |
| `more` | `string` | `'View project'` |  |
| `image` | `string` | — |  |
| `imageAlt` | `string` | `''` |  |
| `flat` | `boolean` | — |  |
| `glow` | `boolean` | — |  |

| Slot |
| --- |
| `type` |
| `name` |
| `meta` |
| `more` |

### Blade

#### `<x-oc::project-card>`

| Prop | Default |
| --- | --- |
| `href` | `null` |
| `name` | `null` |
| `type` | `null` |
| `meta` | `null` |
| `more` | `'View project'` |
| `image` | `null` |
| `imageAlt` | `''` |
| `flat` | `false` |
| `glow` | `false` |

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
| `packages/ui/src/parts/site-project-card.css` | Styles |
| `packages/ui/snippets/project-card.html` | Copy-paste markup |
| `packages/react/src/components/ProjectCard.tsx` / `packages/vue/src/components/OcProjectCard.vue` | Wrappers |
| `resources/views/components/project-card.blade.php` | Laravel: `<x-oc::project-card>` |
