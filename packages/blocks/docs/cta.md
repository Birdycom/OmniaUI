# Call to Action Block

Source: https://omniaui.eu/ui/blocks/cta (version 0.19.10)

A closing panel with a headline, one line of text and one or two buttons. [All blocks](./blocks.md).

## Examples

Live block with the HTML that builds it (HTML tab). Colors come from the theme tokens, so it follows light and dark mode.

The standard panel: a flat card with the question on the left and the buttons on the right. Make the window narrow (or use the width buttons of the example) and the buttons move under the text.

#### Call to Action

HTML:

```html
<div class="oc-block-cta">
  <h2>Want to see it with your own data?</h2>
  <p>Send us one of your quotes and we show the whole flow, from quote to invoice, in half an hour.</p>
  <div class="oc-block-hero-actions">
    <button class="oc-btn oc-btn--lg" type="button">Plan a demo</button>
    <button class="oc-btn oc-btn--outline oc-btn--lg" type="button">See the prices</button>
  </div>
</div>
```

React:

```tsx
<BlockCta
  title="Want to see it with your own data?"
  description="Send us one of your quotes and we show the whole flow, from quote to invoice, in half an hour."
  actions={<>
    <ButtonLink size="lg" href="/demo">Plan a demo</ButtonLink>
    <ButtonLink size="lg" variant="outline" href="/pricing">See the prices</ButtonLink>
  </>}
/>
```

Vue:

```vue
<OcBlockCta title="Want to see it with your own data?" text="Send us one of your quotes and we show the whole flow, from quote to invoice, in half an hour.">
  <template #actions>
    <OcButton size="lg" href="/demo">Plan a demo</OcButton>
    <OcButton size="lg" variant="outline" href="/pricing">See the prices</OcButton>
  </template>
</OcBlockCta>
```

Blade:

```blade
<x-oc::block.cta title="Want to see it with your own data?" text="Send us one of your quotes and we show the whole flow, from quote to invoice, in half an hour.">
    <x-slot:actions>
        <x-oc::button size="lg" href="/demo">Plan a demo</x-oc::button>
        <x-oc::button size="lg" variant="outline" href="/pricing">See the prices</x-oc::button>
    </x-slot:actions>
</x-oc::block.cta>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DemoCta extends Component
{
    public string $title = 'Want to see it with your own data?';

    public function start(): void
    {
        $this->redirect('/demo', navigate: true);
    }

    public function render()
    {
        return view('livewire.demo-cta');
    }
}

{{-- resources/views/livewire/demo-cta.blade.php --}}
<div>
    <x-oc::block.cta :title="$title" text="Send us one of your quotes and we show the whole flow, from quote to invoice, in half an hour.">
        <x-slot:actions>
            <x-oc::button size="lg" wire:click="start">Plan a demo</x-oc::button>
            <x-oc::button size="lg" variant="outline" href="/pricing">See the prices</x-oc::button>
        </x-slot:actions>
    </x-oc::block.cta>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-cta">
      <h2>Want to see it with your own data?</h2>
      <p>Send us one of your quotes and we show the whole flow, from quote to invoice, in half an hour.</p>
      <div class="oc-block-hero-actions">
        <button class="oc-btn oc-btn--lg" type="button">Plan a demo</button>
        <button class="oc-btn oc-btn--outline oc-btn--lg" type="button">See the prices</button>
      </div>
    </div>
    """
}
```

`.oc-block-cta--solid` puts the panel in the brand color and turns the buttons around: the main button becomes light with brand-colored text, an outline button gets a light line. Use it once per page, for the step you most want a visitor to take.

#### Call to Action - solid

HTML:

```html
<div class="oc-block-cta oc-block-cta--solid">
  <h2>Have a project in mind?</h2>
  <p>Tell us what you need. We answer within one working day, with a plan and a price.</p>
  <div class="oc-block-hero-actions">
    <button class="oc-btn oc-btn--lg" type="button">Start a project</button>
    <button class="oc-btn oc-btn--outline oc-btn--lg" type="button">Call us</button>
  </div>
</div>
```

React:

```tsx
<BlockCta className="oc-block-cta--solid"
  title="Have a project in mind?"
  description="Tell us what you need. We answer within one working day, with a plan and a price."
  actions={<>
    <ButtonLink size="lg" href="/contact">Start a project</ButtonLink>
    <ButtonLink size="lg" variant="outline" href="tel:+3230000000">Call us</ButtonLink>
  </>}
/>
```

Vue:

```vue
<OcBlockCta class="oc-block-cta--solid" title="Have a project in mind?" text="Tell us what you need. We answer within one working day, with a plan and a price.">
  <template #actions>
    <OcButton size="lg" href="/contact">Start a project</OcButton>
    <OcButton size="lg" variant="outline" href="tel:+3230000000">Call us</OcButton>
  </template>
</OcBlockCta>
```

Blade:

```blade
<x-oc::block.cta class="oc-block-cta--solid" title="Have a project in mind?" text="Tell us what you need. We answer within one working day, with a plan and a price.">
    <x-slot:actions>
        <x-oc::button size="lg" href="/contact">Start a project</x-oc::button>
        <x-oc::button size="lg" variant="outline" href="tel:+3230000000">Call us</x-oc::button>
    </x-slot:actions>
</x-oc::block.cta>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ProjectCta extends Component
{
    public string $title = 'Have a project in mind?';

    public function start(): void
    {
        $this->redirect('/contact', navigate: true);
    }

    public function render()
    {
        return view('livewire.project-cta');
    }
}

{{-- resources/views/livewire/project-cta.blade.php --}}
<div>
    <x-oc::block.cta class="oc-block-cta--solid" :title="$title" text="Tell us what you need. We answer within one working day, with a plan and a price.">
        <x-slot:actions>
            <x-oc::button size="lg" wire:click="start">Start a project</x-oc::button>
            <x-oc::button size="lg" variant="outline" href="tel:+3230000000">Call us</x-oc::button>
        </x-slot:actions>
    </x-oc::block.cta>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-cta oc-block-cta--solid">
      <h2>Have a project in mind?</h2>
      <p>Tell us what you need. We answer within one working day, with a plan and a price.</p>
      <div class="oc-block-hero-actions">
        <button class="oc-btn oc-btn--lg" type="button">Start a project</button>
        <button class="oc-btn oc-btn--outline oc-btn--lg" type="button">Call us</button>
      </div>
    </div>
    """
}
```

`.oc-block-cta--center` centers everything, for a closing band at the end of a page. It combines with `--solid`.

#### Call to Action - center

HTML:

```html
<div class="oc-block-cta oc-block-cta--center">
  <h2>Ready to start?</h2>
  <p>Create an account for Company 1 in two minutes. No card needed.</p>
  <div class="oc-block-hero-actions">
    <button class="oc-btn oc-btn--lg" type="button">Create an account</button>
  </div>
</div>
```

React:

```tsx
<BlockCta className="oc-block-cta--center"
  title="Ready to start?"
  description="Create an account for Company 1 in two minutes. No card needed."
  actions={<ButtonLink size="lg" href="/register">Create an account</ButtonLink>}
/>
```

Vue:

```vue
<OcBlockCta class="oc-block-cta--center" title="Ready to start?" text="Create an account for Company 1 in two minutes. No card needed.">
  <template #actions>
    <OcButton size="lg" href="/register">Create an account</OcButton>
  </template>
</OcBlockCta>
```

Blade:

```blade
<x-oc::block.cta class="oc-block-cta--center" title="Ready to start?" text="Create an account for Company 1 in two minutes. No card needed.">
    <x-slot:actions>
        <x-oc::button size="lg" href="/register">Create an account</x-oc::button>
    </x-slot:actions>
</x-oc::block.cta>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SignupCta extends Component
{
    public string $title = 'Ready to start?';

    public function start(): void
    {
        $this->redirect('/register', navigate: true);
    }

    public function render()
    {
        return view('livewire.signup-cta');
    }
}

{{-- resources/views/livewire/signup-cta.blade.php --}}
<div>
    <x-oc::block.cta class="oc-block-cta--center" :title="$title" text="Create an account for Company 1 in two minutes. No card needed.">
        <x-slot:actions>
            <x-oc::button size="lg" wire:click="start">Create an account</x-oc::button>
        </x-slot:actions>
    </x-oc::block.cta>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-cta oc-block-cta--center">
      <h2>Ready to start?</h2>
      <p>Create an account for Company 1 in two minutes. No card needed.</p>
      <div class="oc-block-hero-actions">
        <button class="oc-btn oc-btn--lg" type="button">Create an account</button>
      </div>
    </div>
    """
}
```

`.oc-block-cta--glow` is the quiet festive one: a single soft light in the brand color behind a larger, centered title. The surface stays the card color, so the text keeps its full contrast.

#### Call to Action - glow

HTML:

```html
<div class="oc-block-cta oc-block-cta--glow">
  <h2>Have a project in mind?</h2>
  <p>Tell us what you need. We answer within one working day, with a plan and a price.</p>
  <div class="oc-block-hero-actions">
    <button class="oc-btn oc-btn--gradient oc-btn--lg" type="button">Start a project</button>
    <button class="oc-btn oc-btn--glass oc-btn--lg" type="button">Call us</button>
  </div>
</div>
```

React:

```tsx
<BlockCta className="oc-block-cta--glow"
  title="Have a project in mind?"
  description="Tell us what you need. We answer within one working day, with a plan and a price."
  actions={<>
    <ButtonLink size="lg" variant="gradient" href="/contact">Start a project</ButtonLink>
    <ButtonLink size="lg" variant="glass" href="tel:+3230000000">Call us</ButtonLink>
  </>}
/>
```

Vue:

```vue
<OcBlockCta class="oc-block-cta--glow" title="Have a project in mind?" text="Tell us what you need. We answer within one working day, with a plan and a price.">
  <template #actions>
    <OcButton size="lg" variant="gradient" href="/contact">Start a project</OcButton>
    <OcButton size="lg" variant="glass" href="tel:+3230000000">Call us</OcButton>
  </template>
</OcBlockCta>
```

Blade:

```blade
<x-oc::block.cta class="oc-block-cta--glow" title="Have a project in mind?" text="Tell us what you need. We answer within one working day, with a plan and a price.">
    <x-slot:actions>
        <x-oc::button size="lg" variant="gradient" href="/contact">Start a project</x-oc::button>
        <x-oc::button size="lg" variant="glass" href="tel:+3230000000">Call us</x-oc::button>
    </x-slot:actions>
</x-oc::block.cta>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class GlowCta extends Component
{
    public string $title = 'Have a project in mind?';

    public function start(): void
    {
        $this->redirect('/contact', navigate: true);
    }

    public function render()
    {
        return view('livewire.glow-cta');
    }
}

{{-- resources/views/livewire/glow-cta.blade.php --}}
<div>
    <x-oc::block.cta class="oc-block-cta--glow" :title="$title" text="Tell us what you need. We answer within one working day, with a plan and a price.">
        <x-slot:actions>
            <x-oc::button size="lg" variant="gradient" wire:click="start">Start a project</x-oc::button>
            <x-oc::button size="lg" variant="glass" href="tel:+3230000000">Call us</x-oc::button>
        </x-slot:actions>
    </x-oc::block.cta>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-cta oc-block-cta--glow">
      <h2>Have a project in mind?</h2>
      <p>Tell us what you need. We answer within one working day, with a plan and a price.</p>
      <div class="oc-block-hero-actions">
        <button class="oc-btn oc-btn--gradient oc-btn--lg" type="button">Start a project</button>
        <button class="oc-btn oc-btn--glass oc-btn--lg" type="button">Call us</button>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add cta
# React, Vue and Blade
npx omniaui add cta -f react
npx omniaui add cta -f vue
npx omniaui add cta -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-block-cta` | The panel: a flat card, text on the left and buttons on the right from 44rem, stacked below that |
| `.oc-block-cta--solid` | Brand-colored panel with turned-around buttons |
| `.oc-block-cta--center` | Everything centered |
| `.oc-block-hero-actions` | The buttons: a column next to the text, a row under it on a narrow screen |
| `.oc-block-cta--glow` | One soft light in the brand color behind a large centered title; `--oc-cta-glow` sets its color |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockCta } from "@birdycom/omniaui-react";
<BlockCta />
<!-- Vue -->
import { OcBlockCta } from "@birdycom/omniaui-vue";
<OcBlockCta />
<!-- Laravel Blade -->
<x-oc::block.cta />
```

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
| `packages/blocks/src/blocks.css` | Styles |
| `packages/blocks/blocks/cta.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockCta.tsx` / `packages/vue/src/blocks/OcBlockCta.vue` | Wrappers |
| `resources/views/components/block/cta.blade.php` | Laravel: `<x-oc::block.cta>` |
