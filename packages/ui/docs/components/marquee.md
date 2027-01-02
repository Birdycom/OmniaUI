# Marquee

Source: https://omniaui.eu/ui/components/marquee (version 0.19.10)

An endless strip of chips for technologies, clients or features. A CSS animation moves the track; it pauses on hover and keyboard focus. With `prefers-reduced-motion` the strip stands still and simply wraps, so every item stays readable. [All components](../components.md).

## Examples

Render the items twice: the copy keeps the loop seamless and has `aria-hidden="true"`, so screen readers read the list once. Snippet: `packages/ui/snippets/marquee.html`.

The tags scroll on their own and fade out at both edges. Hover the strip to pause it; with reduced motion it stands still.

#### Marquee (hover to pause)

HTML:

```html
<div class="oc-marquee" aria-label="Technologies">
  <div class="oc-marquee__track">
    <span class="oc-marquee__item">HTML</span><span class="oc-marquee__item">CSS</span><span class="oc-marquee__item">PHP</span><span class="oc-marquee__item">MySQL</span><span class="oc-marquee__item">TypeScript</span><span class="oc-marquee__item">Node.js</span>
    <span class="oc-marquee__item" aria-hidden="true">HTML</span><span class="oc-marquee__item" aria-hidden="true">CSS</span><span class="oc-marquee__item" aria-hidden="true">PHP</span><span class="oc-marquee__item" aria-hidden="true">MySQL</span><span class="oc-marquee__item" aria-hidden="true">TypeScript</span><span class="oc-marquee__item" aria-hidden="true">Node.js</span>
  </div>
</div>
```

React:

```tsx
<Marquee aria-label="Technologies" items={["HTML", "CSS", "PHP", "MySQL", "TypeScript", "Node.js"]} />
```

Vue:

```vue
<OcMarquee label="Technologies" :items="['HTML', 'CSS', 'PHP', 'MySQL', 'TypeScript', 'Node.js']" />
```

Blade:

```blade
<x-oc::marquee label="Technologies" :items="['HTML', 'CSS', 'PHP', 'MySQL', 'TypeScript', 'Node.js']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TechStrip extends Component
{
    /** @var list<string> */
    public array $technologies = ['HTML', 'CSS', 'PHP', 'MySQL', 'TypeScript', 'Node.js'];

    public function render()
    {
        return view('livewire.tech-strip');
    }
}

{{-- resources/views/livewire/tech-strip.blade.php --}}
<div>
    <x-oc::marquee label="Technologies" :items="$technologies" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-marquee" aria-label="Technologies">
      <div class="oc-marquee__track">
        <span class="oc-marquee__item">HTML</span><span class="oc-marquee__item">CSS</span><span class="oc-marquee__item">PHP</span><span class="oc-marquee__item">MySQL</span><span class="oc-marquee__item">TypeScript</span><span class="oc-marquee__item">Node.js</span>
        <span class="oc-marquee__item" aria-hidden="true">HTML</span><span class="oc-marquee__item" aria-hidden="true">CSS</span><span class="oc-marquee__item" aria-hidden="true">PHP</span><span class="oc-marquee__item" aria-hidden="true">MySQL</span><span class="oc-marquee__item" aria-hidden="true">TypeScript</span><span class="oc-marquee__item" aria-hidden="true">Node.js</span>
      </div>
    </div>
    """
}
```

Two strips at different speeds and in opposite directions, for a row of customer names above a row of topics.

#### Two rows: plain names (slow) and reverse (fast)

HTML:

```html
<div class="oc-marquee oc-marquee--plain oc-marquee--slow" aria-label="Clients">
  <div class="oc-marquee__track">
    <span class="oc-marquee__item">Customer 6</span><span class="oc-marquee__item">Customer 1</span><span class="oc-marquee__item">Customer 2</span><span class="oc-marquee__item">Customer 3</span><span class="oc-marquee__item">Customer 4</span><span class="oc-marquee__item">Customer 5</span>
    <span class="oc-marquee__item" aria-hidden="true">Customer 6</span><span class="oc-marquee__item" aria-hidden="true">Customer 1</span><span class="oc-marquee__item" aria-hidden="true">Customer 2</span><span class="oc-marquee__item" aria-hidden="true">Customer 3</span><span class="oc-marquee__item" aria-hidden="true">Customer 4</span><span class="oc-marquee__item" aria-hidden="true">Customer 5</span>
  </div>
</div>
<div class="oc-marquee oc-marquee--reverse oc-marquee--fast mt-1" aria-label="Features">
  <div class="oc-marquee__track">
    <span class="oc-marquee__item">light-dark()</span><span class="oc-marquee__item">popover</span><span class="oc-marquee__item">:has()</span><span class="oc-marquee__item">details name</span><span class="oc-marquee__item">container queries</span>
    <span class="oc-marquee__item" aria-hidden="true">light-dark()</span><span class="oc-marquee__item" aria-hidden="true">popover</span><span class="oc-marquee__item" aria-hidden="true">:has()</span><span class="oc-marquee__item" aria-hidden="true">details name</span><span class="oc-marquee__item" aria-hidden="true">container queries</span>
  </div>
</div>
```

React:

```tsx
<Marquee aria-label="Clients" plain speed="slow" items={["Customer 6", "Customer 1", "Customer 2", "Customer 3", "Customer 4", "Customer 5"]} />
<Marquee aria-label="Features" reverse speed="fast" className="mt-1" items={["light-dark()", "popover", ":has()", "details name", "container queries"]} />
```

Vue:

```vue
<OcMarquee label="Clients" plain speed="slow" :items="['Customer 6', 'Customer 1', 'Customer 2', 'Customer 3', 'Customer 4', 'Customer 5']" />
<OcMarquee label="Features" reverse speed="fast" class="mt-1" :items="['light-dark()', 'popover', ':has()', 'details name', 'container queries']" />
```

Blade:

```blade
<x-oc::marquee label="Clients" plain speed="slow" :items="['Customer 6', 'Customer 1', 'Customer 2', 'Customer 3', 'Customer 4', 'Customer 5']" />
<x-oc::marquee label="Features" reverse speed="fast" class="mt-1" :items="['light-dark()', 'popover', ':has()', 'details name', 'container queries']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ClientStrips extends Component
{
    /** @var list<string> */
    public array $clients = ['Customer 6', 'Customer 1', 'Customer 2', 'Customer 3', 'Customer 4', 'Customer 5'];

    /** @var list<string> */
    public array $features = ['light-dark()', 'popover', ':has()', 'details name', 'container queries'];

    public function render()
    {
        return view('livewire.client-strips');
    }
}

{{-- resources/views/livewire/client-strips.blade.php --}}
<div>
    <x-oc::marquee label="Clients" plain speed="slow" :items="$clients" />
    <x-oc::marquee label="Features" reverse speed="fast" class="mt-1" :items="$features" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-marquee oc-marquee--plain oc-marquee--slow" aria-label="Clients">
      <div class="oc-marquee__track">
        <span class="oc-marquee__item">Customer 6</span><span class="oc-marquee__item">Customer 1</span><span class="oc-marquee__item">Customer 2</span><span class="oc-marquee__item">Customer 3</span><span class="oc-marquee__item">Customer 4</span><span class="oc-marquee__item">Customer 5</span>
        <span class="oc-marquee__item" aria-hidden="true">Customer 6</span><span class="oc-marquee__item" aria-hidden="true">Customer 1</span><span class="oc-marquee__item" aria-hidden="true">Customer 2</span><span class="oc-marquee__item" aria-hidden="true">Customer 3</span><span class="oc-marquee__item" aria-hidden="true">Customer 4</span><span class="oc-marquee__item" aria-hidden="true">Customer 5</span>
      </div>
    </div>
    <div class="oc-marquee oc-marquee--reverse oc-marquee--fast mt-1" aria-label="Features">
      <div class="oc-marquee__track">
        <span class="oc-marquee__item">light-dark()</span><span class="oc-marquee__item">popover</span><span class="oc-marquee__item">:has()</span><span class="oc-marquee__item">details name</span><span class="oc-marquee__item">container queries</span>
        <span class="oc-marquee__item" aria-hidden="true">light-dark()</span><span class="oc-marquee__item" aria-hidden="true">popover</span><span class="oc-marquee__item" aria-hidden="true">:has()</span><span class="oc-marquee__item" aria-hidden="true">details name</span><span class="oc-marquee__item" aria-hidden="true">container queries</span>
      </div>
    </div>
    """
}
```

## Reference

Base styles in `showcase.css`, modifiers and the reduced-motion fallback in `packages/ui/src/parts/site-marquee.css`. Slots: items (twice).

| Class / attribute | Description |
| --- | --- |
| `.oc-marquee` | Clipping wrapper with soft edges; give it an `aria-label` |
| `.oc-marquee__track` | The moving row (items + an `aria-hidden` copy) |
| `.oc-marquee__item` | One chip |
| `--reverse / --slow / --fast` | Direction and speed presets |
| `--plain / --no-fade` | Text without pills / no fade at the edges |
| `--oc-marquee-duration` | Custom loop time (default `40s`) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Marquee } from "@birdycom/omniaui-react";
<Marquee />
<!-- Vue -->
import { OcMarquee } from "@birdycom/omniaui-vue";
<OcMarquee />
<!-- Laravel Blade -->
<x-oc::marquee />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/marquee.json` (also in the npm package).

### React

#### `<Marquee>`

`.oc-marquee`: endless strip that pauses on hover / focus and stands still with reduced motion.

| Prop | Type | Description |
| --- | --- | --- |
| `items` _required_ | `ReactNode[]` | Items of the strip. They are rendered twice; the copy is aria-hidden. |
| `reverse` | `boolean` |  |
| `speed` | `"default" \| "slow" \| "fast"` |  |
| `plain` | `boolean` | Text only, no pills. |
| `noFade` | `boolean` | No soft fade at the edges. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcMarquee>`

Endless strip; pauses on hover / focus, stands still with reduced motion. The items are rendered twice (the copy is aria-hidden). Classes: .oc-marquee (--reverse, --slow, --fast, --plain, --no-fade), __track, __item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` _required_ | `string[]` | — |  |
| `label` | `string` | — |  |
| `reverse` | `boolean` | — |  |
| `speed` | `'default' \| 'slow' \| 'fast'` | `'default'` |  |
| `plain` | `boolean` | — |  |
| `noFade` | `boolean` | — |  |

### Blade

#### `<x-oc::marquee>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `label` | `null` |
| `reverse` | `false` |
| `speed` | `'default'` |
| `plain` | `false` |
| `noFade` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`mask-image`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-image) | ✓ 120 (earlier ◐ -webkit- 1) | ✓ 120 (earlier ◐ -webkit- 79) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 4) | ◐ 15 | ✓ 120 (earlier ◐ -webkit- 18) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 3.2) | ✓ 25.0 (earlier ◐ -webkit- 1.0) | ✓ 80 (earlier ◐ -webkit- 14) |

Notes:

- mask-image, Opera: with -webkit- prefix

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
| `packages/ui/src/parts/site-marquee.css` | Styles |
| `packages/ui/snippets/marquee.html` | Copy-paste markup |
| `packages/react/src/components/Marquee.tsx` / `packages/vue/src/components/OcMarquee.vue` | Wrappers |
| `resources/views/components/marquee.blade.php` | Laravel: `<x-oc::marquee>` |
