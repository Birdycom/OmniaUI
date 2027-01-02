# Button

Source: https://omniaui.eu/ui/components/button (version 0.19.11)

The base class `.oc-btn` with a variant and an optional size. Works on `<button>`, `<a>` and `<label>`, with a webicon before the label, as a square icon button, as a soft row action or busy with a spinner.

## All variants, side by side

| Class | Use it for |
| --- | --- |
| `.oc-btn` | Main action, one per view |
| `.oc-btn--secondary` | Second action next to it |
| `.oc-btn--outline` | Quiet: Cancel, Export |
| `.oc-btn--soft` | Calm surface in lists |
| `.oc-btn--ghost` | No frame until hovered |
| `.oc-btn--link` | Looks like a link |
| `.oc-btn--success` | Confirms: Save, Approve |
| `.oc-btn--destructive` | Deletes for good |

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/button.html`.

Eight variants of `.oc-btn`. Hover each one to see its hover state, and Tab through them to see the focus ring.

#### Button - variants

HTML:

```html
<button type="button" class="oc-btn">Default</button>
<button type="button" class="oc-btn oc-btn--secondary">Secondary</button>
<button type="button" class="oc-btn oc-btn--outline">Outline</button>
<button type="button" class="oc-btn oc-btn--outline-destructive">Delete</button>
<button type="button" class="oc-btn oc-btn--ghost">Ghost</button>
<button type="button" class="oc-btn oc-btn--link">Link</button>
<button type="button" class="oc-btn oc-btn--destructive">Destructive</button>
<button type="button" class="oc-btn oc-btn--success">Success</button>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="outline-destructive">Delete</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="success">Success</Button>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from '@birdycom/omniaui-vue';
</script>

<template>
  <OcButton>Default</OcButton>
  <OcButton variant="secondary">Secondary</OcButton>
  <OcButton variant="outline">Outline</OcButton>
  <OcButton variant="outline-destructive">Delete</OcButton>
  <OcButton variant="ghost">Ghost</OcButton>
  <OcButton variant="link">Link</OcButton>
  <OcButton variant="destructive">Destructive</OcButton>
  <OcButton variant="success">Success</OcButton>
</template>
```

Blade:

```blade
<x-oc::button>Default</x-oc::button>
<x-oc::button variant="secondary">Secondary</x-oc::button>
<x-oc::button variant="outline">Outline</x-oc::button>
<x-oc::button variant="outline-destructive">Delete</x-oc::button>
<x-oc::button variant="ghost">Ghost</x-oc::button>
<x-oc::button variant="link">Link</x-oc::button>
<x-oc::button variant="destructive">Destructive</x-oc::button>
<x-oc::button variant="success">Success</x-oc::button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonVariants extends Component
{
    public function render()
    {
        return view('livewire.button-variants');
    }
}

{{-- resources/views/livewire/button-variants.blade.php --}}
<div>
    <x-oc::button>Default</x-oc::button>
    <x-oc::button variant="secondary">Secondary</x-oc::button>
    <x-oc::button variant="outline">Outline</x-oc::button>
    <x-oc::button variant="outline-destructive">Delete</x-oc::button>
    <x-oc::button variant="ghost">Ghost</x-oc::button>
    <x-oc::button variant="link">Link</x-oc::button>
    <x-oc::button variant="destructive">Destructive</x-oc::button>
    <x-oc::button variant="success">Success</x-oc::button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button type="button" class="oc-btn">Default</button>
    <button type="button" class="oc-btn oc-btn--secondary">Secondary</button>
    <button type="button" class="oc-btn oc-btn--outline">Outline</button>
    <button type="button" class="oc-btn oc-btn--outline-destructive">Delete</button>
    <button type="button" class="oc-btn oc-btn--ghost">Ghost</button>
    <button type="button" class="oc-btn oc-btn--link">Link</button>
    <button type="button" class="oc-btn oc-btn--destructive">Destructive</button>
    <button type="button" class="oc-btn oc-btn--success">Success</button>
    """
}
```

### Sizes

`--xs`, `--sm` and `--lg` around the default; `--icon` makes a square button for a single icon.

#### Button - sizes

HTML:

```html
<button type="button" class="oc-btn oc-btn--xs">Extra small</button>
<button type="button" class="oc-btn oc-btn--sm">Small</button>
<button type="button" class="oc-btn">Medium (default)</button>
<button type="button" class="oc-btn oc-btn--lg">Large</button>
<button type="button" class="oc-btn oc-btn--icon" aria-label="Add to favorites"><iconify-icon icon="mdi:star-outline" aria-hidden="true"></iconify-icon></button>
```

React:

```tsx
import { Button, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Medium (default)</Button>
      <Button size="lg">Large</Button>
      <Button icon aria-label="Add to favorites"><Webicon name="mdi:star-outline" /></Button>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcWebicon } from '@birdycom/omniaui-vue';
</script>

<template>
  <OcButton size="xs">Extra small</OcButton>
  <OcButton size="sm">Small</OcButton>
  <OcButton>Medium (default)</OcButton>
  <OcButton size="lg">Large</OcButton>
  <OcButton icon aria-label="Add to favorites"><OcWebicon name="mdi:star-outline" /></OcButton>
</template>
```

Blade:

```blade
<x-oc::button size="xs">Extra small</x-oc::button>
<x-oc::button size="sm">Small</x-oc::button>
<x-oc::button>Medium (default)</x-oc::button>
<x-oc::button size="lg">Large</x-oc::button>
<x-oc::button icon aria-label="Add to favorites"><x-oc::webicon name="mdi:star-outline" /></x-oc::button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonSizes extends Component
{
    public function render()
    {
        return view('livewire.button-sizes');
    }
}

{{-- resources/views/livewire/button-sizes.blade.php --}}
<div>
    <x-oc::button size="xs">Extra small</x-oc::button>
    <x-oc::button size="sm">Small</x-oc::button>
    <x-oc::button>Medium (default)</x-oc::button>
    <x-oc::button size="lg">Large</x-oc::button>
    <x-oc::button icon aria-label="Add to favorites"><x-oc::webicon name="mdi:star-outline" /></x-oc::button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:star-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <button type="button" class="oc-btn oc-btn--xs">Extra small</button>
    <button type="button" class="oc-btn oc-btn--sm">Small</button>
    <button type="button" class="oc-btn">Medium (default)</button>
    <button type="button" class="oc-btn oc-btn--lg">Large</button>
    <button type="button" class="oc-btn oc-btn--icon" aria-label="Add to favorites">${my_app.icons.webicon("mdi:star-outline")}</button>
    """
}
```

### With webicons

Put an `<iconify-icon>` (any of the [webicon sets](../webicons.md): MDI, MDI Light, Material Symbols, SVG Spinners, Flags, VSCode Icons) or an inline SVG before the label; the gap and size follow the button. Icon only: add `--icon` and an `aria-label`.

#### Button - icons

HTML:

```html
<div class="d-grid grid-cols-max-1fr gap-row-0.7 gap-col-1 align-items-center">
  <span class="oc-text-muted font-0.81">Icon first</span>
  <div class="d-flex flex-wrap gap-0.5 align-items-center">
    <button type="button" class="oc-btn"><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon>New customer</button>
    <button type="button" class="oc-btn oc-btn--outline"><iconify-icon icon="mdi:tray-arrow-down" aria-hidden="true"></iconify-icon>Export</button>
    <button type="button" class="oc-btn oc-btn--secondary"><iconify-icon icon="mdi:filter-variant" aria-hidden="true"></iconify-icon>Filters</button>
    <button type="button" class="oc-btn oc-btn--destructive"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon>Delete</button>
  </div>
  <span class="oc-text-muted font-0.81">Icon last</span>
  <div class="d-flex flex-wrap gap-0.5 align-items-center">
    <a class="oc-btn oc-btn--outline" href="/onboarding/step-2">Next step<iconify-icon icon="mdi:arrow-right" aria-hidden="true"></iconify-icon></a>
    <button type="button" class="oc-btn oc-btn--ghost">Print<iconify-icon icon="mdi:printer-outline" aria-hidden="true"></iconify-icon></button>
  </div>
  <span class="oc-text-muted font-0.81">Icon only</span>
  <div class="d-flex flex-wrap gap-0.5 align-items-center">
    <button type="button" class="oc-btn oc-btn--icon" aria-label="Add"><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="Filters"><iconify-icon icon="mdi:tune-variant" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="List view"><iconify-icon icon="mdi:format-list-bulleted" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="Grid view"><iconify-icon icon="mdi:view-grid-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--icon oc-btn--secondary" aria-label="Menu"><iconify-icon icon="mdi:menu" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--icon oc-btn--ghost" aria-label="More actions"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
  </div>
  <span class="oc-text-muted font-0.81">Sizes</span>
  <div class="d-flex flex-wrap gap-0.5 align-items-center">
    <button type="button" class="oc-btn oc-btn--icon oc-btn--outline oc-btn--xs" aria-label="Upload (extra small)"><iconify-icon icon="material-symbols:upload" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--icon oc-btn--outline oc-btn--sm" aria-label="Upload (small)"><iconify-icon icon="material-symbols:upload" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="Upload"><iconify-icon icon="material-symbols:upload" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--icon oc-btn--outline oc-btn--lg" aria-label="Upload (large)"><iconify-icon icon="material-symbols:upload" aria-hidden="true"></iconify-icon></button>
  </div>
</div>
```

React:

```tsx
import { Button, ButtonLink, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="d-grid grid-cols-max-1fr gap-row-0.7 gap-col-1 align-items-center">
      <span className="oc-text-muted font-0.81">Icon first</span>
      <div className="d-flex flex-wrap gap-0.5 align-items-center">
        <Button><Webicon name="mdi:plus" />New customer</Button>
        <Button variant="outline"><Webicon name="mdi:tray-arrow-down" />Export</Button>
        <Button variant="secondary"><Webicon name="mdi:filter-variant" />Filters</Button>
        <Button variant="destructive"><Webicon name="mdi:trash-can-outline" />Delete</Button>
      </div>
      <span className="oc-text-muted font-0.81">Icon last</span>
      <div className="d-flex flex-wrap gap-0.5 align-items-center">
        <ButtonLink variant="outline" href="/onboarding/step-2">Next step<Webicon name="mdi:arrow-right" /></ButtonLink>
        <Button variant="ghost">Print<Webicon name="mdi:printer-outline" /></Button>
      </div>
      <span className="oc-text-muted font-0.81">Icon only</span>
      <div className="d-flex flex-wrap gap-0.5 align-items-center">
        <Button icon aria-label="Add"><Webicon name="mdi:plus" /></Button>
        <Button variant="outline" icon aria-label="Filters"><Webicon name="mdi:tune-variant" /></Button>
        <Button variant="outline" icon aria-label="List view"><Webicon name="mdi:format-list-bulleted" /></Button>
        <Button variant="outline" icon aria-label="Grid view"><Webicon name="mdi:view-grid-outline" /></Button>
        <Button variant="secondary" icon aria-label="Menu"><Webicon name="mdi:menu" /></Button>
        <Button variant="ghost" icon aria-label="More actions"><Webicon name="mdi:dots-vertical" /></Button>
      </div>
      <span className="oc-text-muted font-0.81">Sizes</span>
      <div className="d-flex flex-wrap gap-0.5 align-items-center">
        <Button variant="outline" size="xs" icon aria-label="Upload (extra small)"><Webicon name="material-symbols:upload" /></Button>
        <Button variant="outline" size="sm" icon aria-label="Upload (small)"><Webicon name="material-symbols:upload" /></Button>
        <Button variant="outline" icon aria-label="Upload"><Webicon name="material-symbols:upload" /></Button>
        <Button variant="outline" size="lg" icon aria-label="Upload (large)"><Webicon name="material-symbols:upload" /></Button>
      </div>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcWebicon } from '@birdycom/omniaui-vue';
</script>

<template>
  <div class="d-grid grid-cols-max-1fr gap-row-0.7 gap-col-1 align-items-center">
    <span class="oc-text-muted font-0.81">Icon first</span>
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
      <OcButton><OcWebicon name="mdi:plus" />New customer</OcButton>
      <OcButton variant="outline"><OcWebicon name="mdi:tray-arrow-down" />Export</OcButton>
      <OcButton variant="secondary"><OcWebicon name="mdi:filter-variant" />Filters</OcButton>
      <OcButton variant="destructive"><OcWebicon name="mdi:trash-can-outline" />Delete</OcButton>
    </div>
    <span class="oc-text-muted font-0.81">Icon last</span>
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
      <OcButton variant="outline" href="/onboarding/step-2">Next step<OcWebicon name="mdi:arrow-right" /></OcButton>
      <OcButton variant="ghost">Print<OcWebicon name="mdi:printer-outline" /></OcButton>
    </div>
    <span class="oc-text-muted font-0.81">Icon only</span>
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
      <OcButton icon aria-label="Add"><OcWebicon name="mdi:plus" /></OcButton>
      <OcButton variant="outline" icon aria-label="Filters"><OcWebicon name="mdi:tune-variant" /></OcButton>
      <OcButton variant="outline" icon aria-label="List view"><OcWebicon name="mdi:format-list-bulleted" /></OcButton>
      <OcButton variant="outline" icon aria-label="Grid view"><OcWebicon name="mdi:view-grid-outline" /></OcButton>
      <OcButton variant="secondary" icon aria-label="Menu"><OcWebicon name="mdi:menu" /></OcButton>
      <OcButton variant="ghost" icon aria-label="More actions"><OcWebicon name="mdi:dots-vertical" /></OcButton>
    </div>
    <span class="oc-text-muted font-0.81">Sizes</span>
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
      <OcButton variant="outline" size="xs" icon aria-label="Upload (extra small)"><OcWebicon name="material-symbols:upload" /></OcButton>
      <OcButton variant="outline" size="sm" icon aria-label="Upload (small)"><OcWebicon name="material-symbols:upload" /></OcButton>
      <OcButton variant="outline" icon aria-label="Upload"><OcWebicon name="material-symbols:upload" /></OcButton>
      <OcButton variant="outline" size="lg" icon aria-label="Upload (large)"><OcWebicon name="material-symbols:upload" /></OcButton>
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="d-grid grid-cols-max-1fr gap-row-0.7 gap-col-1 align-items-center">
    <span class="oc-text-muted font-0.81">Icon first</span>
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
        <x-oc::button><x-oc::webicon name="mdi:plus" />New customer</x-oc::button>
        <x-oc::button variant="outline"><x-oc::webicon name="mdi:tray-arrow-down" />Export</x-oc::button>
        <x-oc::button variant="secondary"><x-oc::webicon name="mdi:filter-variant" />Filters</x-oc::button>
        <x-oc::button variant="destructive"><x-oc::webicon name="mdi:trash-can-outline" />Delete</x-oc::button>
    </div>
    <span class="oc-text-muted font-0.81">Icon last</span>
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
        <x-oc::button variant="outline" href="/onboarding/step-2">Next step<x-oc::webicon name="mdi:arrow-right" /></x-oc::button>
        <x-oc::button variant="ghost">Print<x-oc::webicon name="mdi:printer-outline" /></x-oc::button>
    </div>
    <span class="oc-text-muted font-0.81">Icon only</span>
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
        <x-oc::button icon aria-label="Add"><x-oc::webicon name="mdi:plus" /></x-oc::button>
        <x-oc::button variant="outline" icon aria-label="Filters"><x-oc::webicon name="mdi:tune-variant" /></x-oc::button>
        <x-oc::button variant="outline" icon aria-label="List view"><x-oc::webicon name="mdi:format-list-bulleted" /></x-oc::button>
        <x-oc::button variant="outline" icon aria-label="Grid view"><x-oc::webicon name="mdi:view-grid-outline" /></x-oc::button>
        <x-oc::button variant="secondary" icon aria-label="Menu"><x-oc::webicon name="mdi:menu" /></x-oc::button>
        <x-oc::button variant="ghost" icon aria-label="More actions"><x-oc::webicon name="mdi:dots-vertical" /></x-oc::button>
    </div>
    <span class="oc-text-muted font-0.81">Sizes</span>
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
        <x-oc::button variant="outline" size="xs" icon aria-label="Upload (extra small)"><x-oc::webicon name="material-symbols:upload" /></x-oc::button>
        <x-oc::button variant="outline" size="sm" icon aria-label="Upload (small)"><x-oc::webicon name="material-symbols:upload" /></x-oc::button>
        <x-oc::button variant="outline" icon aria-label="Upload"><x-oc::webicon name="material-symbols:upload" /></x-oc::button>
        <x-oc::button variant="outline" size="lg" icon aria-label="Upload (large)"><x-oc::webicon name="material-symbols:upload" /></x-oc::button>
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonIcons extends Component
{
    public function render()
    {
        return view('livewire.button-icons');
    }
}

{{-- resources/views/livewire/button-icons.blade.php --}}
<div>
    <div class="d-grid grid-cols-max-1fr gap-row-0.7 gap-col-1 align-items-center">
        <span class="oc-text-muted font-0.81">Icon first</span>
        <div class="d-flex flex-wrap gap-0.5 align-items-center">
            <x-oc::button><x-oc::webicon name="mdi:plus" />New customer</x-oc::button>
            <x-oc::button variant="outline"><x-oc::webicon name="mdi:tray-arrow-down" />Export</x-oc::button>
            <x-oc::button variant="secondary"><x-oc::webicon name="mdi:filter-variant" />Filters</x-oc::button>
            <x-oc::button variant="destructive"><x-oc::webicon name="mdi:trash-can-outline" />Delete</x-oc::button>
        </div>
        <span class="oc-text-muted font-0.81">Icon last</span>
        <div class="d-flex flex-wrap gap-0.5 align-items-center">
            <x-oc::button variant="outline" href="/onboarding/step-2">Next step<x-oc::webicon name="mdi:arrow-right" /></x-oc::button>
            <x-oc::button variant="ghost">Print<x-oc::webicon name="mdi:printer-outline" /></x-oc::button>
        </div>
        <span class="oc-text-muted font-0.81">Icon only</span>
        <div class="d-flex flex-wrap gap-0.5 align-items-center">
            <x-oc::button icon aria-label="Add"><x-oc::webicon name="mdi:plus" /></x-oc::button>
            <x-oc::button variant="outline" icon aria-label="Filters"><x-oc::webicon name="mdi:tune-variant" /></x-oc::button>
            <x-oc::button variant="outline" icon aria-label="List view"><x-oc::webicon name="mdi:format-list-bulleted" /></x-oc::button>
            <x-oc::button variant="outline" icon aria-label="Grid view"><x-oc::webicon name="mdi:view-grid-outline" /></x-oc::button>
            <x-oc::button variant="secondary" icon aria-label="Menu"><x-oc::webicon name="mdi:menu" /></x-oc::button>
            <x-oc::button variant="ghost" icon aria-label="More actions"><x-oc::webicon name="mdi:dots-vertical" /></x-oc::button>
        </div>
        <span class="oc-text-muted font-0.81">Sizes</span>
        <div class="d-flex flex-wrap gap-0.5 align-items-center">
            <x-oc::button variant="outline" size="xs" icon aria-label="Upload (extra small)"><x-oc::webicon name="material-symbols:upload" /></x-oc::button>
            <x-oc::button variant="outline" size="sm" icon aria-label="Upload (small)"><x-oc::webicon name="material-symbols:upload" /></x-oc::button>
            <x-oc::button variant="outline" icon aria-label="Upload"><x-oc::webicon name="material-symbols:upload" /></x-oc::button>
            <x-oc::button variant="outline" size="lg" icon aria-label="Upload (large)"><x-oc::webicon name="material-symbols:upload" /></x-oc::button>
        </div>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/material-symbols -p @iconify-json/mdi omniaui webicons material-symbols:upload mdi:arrow-right mdi:dots-vertical mdi:filter-variant mdi:format-list-bulleted mdi:menu mdi:plus mdi:printer-outline mdi:trash-can-outline mdi:tray-arrow-down mdi:tune-variant mdi:view-grid-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="d-grid grid-cols-max-1fr gap-row-0.7 gap-col-1 align-items-center">
      <span class="oc-text-muted font-0.81">Icon first</span>
      <div class="d-flex flex-wrap gap-0.5 align-items-center">
        <button type="button" class="oc-btn">${my_app.icons.webicon("mdi:plus")}New customer</button>
        <button type="button" class="oc-btn oc-btn--outline">${my_app.icons.webicon("mdi:tray-arrow-down")}Export</button>
        <button type="button" class="oc-btn oc-btn--secondary">${my_app.icons.webicon("mdi:filter-variant")}Filters</button>
        <button type="button" class="oc-btn oc-btn--destructive">${my_app.icons.webicon("mdi:trash-can-outline")}Delete</button>
      </div>
      <span class="oc-text-muted font-0.81">Icon last</span>
      <div class="d-flex flex-wrap gap-0.5 align-items-center">
        <a class="oc-btn oc-btn--outline" href="/onboarding/step-2">Next step${my_app.icons.webicon("mdi:arrow-right")}</a>
        <button type="button" class="oc-btn oc-btn--ghost">Print${my_app.icons.webicon("mdi:printer-outline")}</button>
      </div>
      <span class="oc-text-muted font-0.81">Icon only</span>
      <div class="d-flex flex-wrap gap-0.5 align-items-center">
        <button type="button" class="oc-btn oc-btn--icon" aria-label="Add">${my_app.icons.webicon("mdi:plus")}</button>
        <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="Filters">${my_app.icons.webicon("mdi:tune-variant")}</button>
        <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="List view">${my_app.icons.webicon("mdi:format-list-bulleted")}</button>
        <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="Grid view">${my_app.icons.webicon("mdi:view-grid-outline")}</button>
        <button type="button" class="oc-btn oc-btn--icon oc-btn--secondary" aria-label="Menu">${my_app.icons.webicon("mdi:menu")}</button>
        <button type="button" class="oc-btn oc-btn--icon oc-btn--ghost" aria-label="More actions">${my_app.icons.webicon("mdi:dots-vertical")}</button>
      </div>
      <span class="oc-text-muted font-0.81">Sizes</span>
      <div class="d-flex flex-wrap gap-0.5 align-items-center">
        <button type="button" class="oc-btn oc-btn--icon oc-btn--outline oc-btn--xs" aria-label="Upload (extra small)">${my_app.icons.webicon("material-symbols:upload")}</button>
        <button type="button" class="oc-btn oc-btn--icon oc-btn--outline oc-btn--sm" aria-label="Upload (small)">${my_app.icons.webicon("material-symbols:upload")}</button>
        <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="Upload">${my_app.icons.webicon("material-symbols:upload")}</button>
        <button type="button" class="oc-btn oc-btn--icon oc-btn--outline oc-btn--lg" aria-label="Upload (large)">${my_app.icons.webicon("material-symbols:upload")}</button>
      </div>
    </div>
    """
}
```

### Loading

`aria-busy="true"` shows a spinner in front of the label (it takes the place of a leading icon) and blocks clicks; add `disabled` on a `<button>` so a form is not sent twice. React, Vue and Blade: the `loading` prop does both.

#### Button - loading

HTML:

```html
<div class="d-flex flex-wrap gap-0.5 align-items-center">
  <button type="button" class="oc-btn" aria-busy="true" disabled><iconify-icon icon="mdi:content-save-outline" aria-hidden="true"></iconify-icon>Saving…</button>
  <button type="button" class="oc-btn oc-btn--outline" aria-busy="true" disabled>Sending invoice</button>
  <button type="button" class="oc-btn oc-btn--soft-primary oc-btn--sm" aria-busy="true" disabled>Syncing</button>
  <button type="button" class="oc-btn oc-btn--icon oc-btn--outline oc-btn--sm" aria-busy="true" disabled aria-label="Refreshing"><iconify-icon icon="mdi:refresh" aria-hidden="true"></iconify-icon></button>
</div>
```

React:

```tsx
import { Button, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="d-flex flex-wrap gap-0.5 align-items-center">
      <Button loading><Webicon name="mdi:content-save-outline" />Saving…</Button>
      <Button variant="outline" loading>Sending invoice</Button>
      <Button variant="soft-primary" size="sm" loading>Syncing</Button>
      <Button variant="outline" size="sm" icon loading aria-label="Refreshing"><Webicon name="mdi:refresh" /></Button>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcWebicon } from '@birdycom/omniaui-vue';
</script>

<template>
  <div class="d-flex flex-wrap gap-0.5 align-items-center">
    <OcButton loading><OcWebicon name="mdi:content-save-outline" />Saving…</OcButton>
    <OcButton variant="outline" loading>Sending invoice</OcButton>
    <OcButton variant="soft-primary" size="sm" loading>Syncing</OcButton>
    <OcButton variant="outline" size="sm" icon loading aria-label="Refreshing"><OcWebicon name="mdi:refresh" /></OcButton>
  </div>
</template>
```

Blade:

```blade
<div class="d-flex flex-wrap gap-0.5 align-items-center">
    <x-oc::button loading><x-oc::webicon name="mdi:content-save-outline" />Saving…</x-oc::button>
    <x-oc::button variant="outline" loading>Sending invoice</x-oc::button>
    <x-oc::button variant="soft-primary" size="sm" loading>Syncing</x-oc::button>
    <x-oc::button variant="outline" size="sm" icon loading aria-label="Refreshing"><x-oc::webicon name="mdi:refresh" /></x-oc::button>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonLoading extends Component
{
    public function save(): void {}

    public function sendInvoice(): void {}

    public function sync(): void {}

    public function refresh(): void {}

    public function render()
    {
        return view('livewire.button-loading');
    }
}

{{-- resources/views/livewire/button-loading.blade.php --}}
{{-- wire:loading.attr sets aria-busy while the action runs: the button shows its spinner and ignores clicks --}}
<div class="d-flex flex-wrap gap-0.5 align-items-center">
    <x-oc::button wire:click="save" wire:loading.attr="aria-busy" wire:target="save"><x-oc::webicon name="mdi:content-save-outline" />Save</x-oc::button>
    <x-oc::button variant="outline" wire:click="sendInvoice" wire:loading.attr="aria-busy" wire:target="sendInvoice">Send invoice</x-oc::button>
    <x-oc::button variant="soft-primary" size="sm" wire:click="sync" wire:loading.attr="aria-busy" wire:target="sync">Sync</x-oc::button>
    <x-oc::button variant="outline" size="sm" icon aria-label="Refresh" wire:click="refresh" wire:loading.attr="aria-busy" wire:target="refresh"><x-oc::webicon name="mdi:refresh" /></x-oc::button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:content-save-outline mdi:refresh --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
      <button type="button" class="oc-btn" aria-busy="true" disabled>${my_app.icons.webicon("mdi:content-save-outline")}Saving…</button>
      <button type="button" class="oc-btn oc-btn--outline" aria-busy="true" disabled>Sending invoice</button>
      <button type="button" class="oc-btn oc-btn--soft-primary oc-btn--sm" aria-busy="true" disabled>Syncing</button>
      <button type="button" class="oc-btn oc-btn--icon oc-btn--outline oc-btn--sm" aria-busy="true" disabled aria-label="Refreshing">${my_app.icons.webicon("mdi:refresh")}</button>
    </div>
    """
}
```

### Row actions (soft)

A tinted surface in a tone: `--soft-primary` (edit), `--soft-success` (view), `--soft-info` (load, sync), `--soft-warning` (archive) and `--soft-destructive` (delete). Square with `--icon --sm` in the action column of a table, or with a label for quiet secondary actions.

#### Button - row actions

HTML:

```html
<div class="oc-table-wrap">
<table class="oc-table oc-table--auto whitespace-nowrap">
  <thead><tr><th>Quote</th><th>Customer</th><th data-numeric="">Total</th><th class="oc-table-actions w-14">Actions</th></tr></thead>
  <tbody>
    <tr>
      <td>OF-2026-0142</td><td>Company 1</td><td data-numeric="">€ 12.480,00</td>
      <td><div class="d-flex gap-0.3 justify-flex-end">
        <button type="button" class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Edit OF-2026-0142" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button>
        <button type="button" class="oc-btn oc-btn--soft-success oc-btn--icon oc-btn--sm oc-tooltip" aria-label="View OF-2026-0142" data-tooltip="View"><iconify-icon icon="mdi:eye-outline" aria-hidden="true"></iconify-icon></button>
        <button type="button" class="oc-btn oc-btn--soft-info oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Load OF-2026-0142 into a project" data-tooltip="Load into project"><iconify-icon icon="mdi:folder-download-outline" aria-hidden="true"></iconify-icon></button>
        <button type="button" class="oc-btn oc-btn--soft-warning oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Archive OF-2026-0142" data-tooltip="Archive"><iconify-icon icon="mdi:archive-arrow-down-outline" aria-hidden="true"></iconify-icon></button>
        <button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete OF-2026-0142" data-tooltip="Delete"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div></td>
    </tr>
    <tr>
      <td>OF-2026-0141</td><td>Company 2</td><td data-numeric="">€ 3.215,50</td>
      <td><div class="d-flex gap-0.3 justify-flex-end">
        <button type="button" class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Edit OF-2026-0141" data-tooltip="Edit"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button>
        <button type="button" class="oc-btn oc-btn--soft-success oc-btn--icon oc-btn--sm oc-tooltip" aria-label="View OF-2026-0141" data-tooltip="View"><iconify-icon icon="mdi:eye-outline" aria-hidden="true"></iconify-icon></button>
        <button type="button" class="oc-btn oc-btn--soft-info oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Load OF-2026-0141 into a project" data-tooltip="Load into project"><iconify-icon icon="mdi:folder-download-outline" aria-hidden="true"></iconify-icon></button>
        <button type="button" class="oc-btn oc-btn--soft-warning oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Archive OF-2026-0141" data-tooltip="Archive"><iconify-icon icon="mdi:archive-arrow-down-outline" aria-hidden="true"></iconify-icon></button>
        <button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete OF-2026-0141" data-tooltip="Delete"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div></td>
    </tr>
  </tbody>
</table>
</div>
<div class="d-flex flex-wrap gap-0.5 align-items-center m-block-start-1">
  <button type="button" class="oc-btn oc-btn--soft-primary oc-btn--sm"><iconify-icon icon="mdi:email-fast-outline" aria-hidden="true"></iconify-icon>Send reminder</button>
  <button type="button" class="oc-btn oc-btn--soft-success oc-btn--sm"><iconify-icon icon="mdi:check-circle-outline" aria-hidden="true"></iconify-icon>Mark as paid</button>
  <button type="button" class="oc-btn oc-btn--soft-warning oc-btn--sm"><iconify-icon icon="mdi:pause-circle-outline" aria-hidden="true"></iconify-icon>Put on hold</button>
</div>
```

React:

```tsx
import { Button, Table, Webicon } from "@birdycom/omniaui-react";

const quotes = [
  { id: "OF-2026-0142", customer: "Company 1", total: "€ 12.480,00" },
  { id: "OF-2026-0141", customer: "Company 2", total: "€ 3.215,50" },
];
const actions = [
  { key: "edit", variant: "soft-primary", title: "Edit", icon: "mdi:pencil-outline" },
  { key: "view", variant: "soft-success", title: "View", icon: "mdi:eye-outline" },
  { key: "loadIntoProject", variant: "soft-info", title: "Load into project", icon: "mdi:folder-download-outline" },
  { key: "archive", variant: "soft-warning", title: "Archive", icon: "mdi:archive-arrow-down-outline" },
  { key: "delete", variant: "soft-destructive", title: "Delete", icon: "mdi:trash-can-outline" },
] as const;

export function Example({ onAction }: { onAction: (action: string, id?: string) => void }) {
  return (
    <>
      <Table layout="auto" className="whitespace-nowrap">
        <thead><tr><th>Quote</th><th>Customer</th><th data-numeric>Total</th><th className="oc-table-actions w-14">Actions</th></tr></thead>
        <tbody>
          {quotes.map((q) => (
            <tr key={q.id}>
              <td>{q.id}</td><td>{q.customer}</td><td data-numeric>{q.total}</td>
              <td>
                <div className="d-flex gap-0.3 justify-flex-end">
                  {actions.map((a) => (
                    <Button key={a.key} variant={a.variant} icon size="sm" aria-label={`${a.title} ${q.id}`} title={a.title} onClick={() => onAction(a.key, q.id)}>
                      <Webicon name={a.icon} />
                    </Button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="d-flex flex-wrap gap-0.5 align-items-center m-block-start-1">
        <Button variant="soft-primary" size="sm" onClick={() => onAction("sendReminder")}><Webicon name="mdi:email-fast-outline" />Send reminder</Button>
        <Button variant="soft-success" size="sm" onClick={() => onAction("markPaid")}><Webicon name="mdi:check-circle-outline" />Mark as paid</Button>
        <Button variant="soft-warning" size="sm" onClick={() => onAction("putOnHold")}><Webicon name="mdi:pause-circle-outline" />Put on hold</Button>
      </div>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcTable, OcWebicon } from '@birdycom/omniaui-vue'

const quotes = [
  { id: 'OF-2026-0142', customer: 'Company 1', total: '€ 12.480,00' },
  { id: 'OF-2026-0141', customer: 'Company 2', total: '€ 3.215,50' },
]
const actions = [
  { key: 'edit', variant: 'soft-primary', title: 'Edit', icon: 'mdi:pencil-outline' },
  { key: 'view', variant: 'soft-success', title: 'View', icon: 'mdi:eye-outline' },
  { key: 'loadIntoProject', variant: 'soft-info', title: 'Load into project', icon: 'mdi:folder-download-outline' },
  { key: 'archive', variant: 'soft-warning', title: 'Archive', icon: 'mdi:archive-arrow-down-outline' },
  { key: 'delete', variant: 'soft-destructive', title: 'Delete', icon: 'mdi:trash-can-outline' },
] as const
const columns = [{ key: 'id', label: 'Quote' }, { key: 'customer', label: 'Customer' }, { key: 'total', label: 'Total', numeric: true }]
const emit = defineEmits<{ action: [action: string, id?: string] }>()
</script>

<template>
  <OcTable :columns="columns" :rows="quotes" row-key="id" layout="auto" class="whitespace-nowrap">
    <template #actions="{ row }">
      <div class="d-flex gap-0.3 justify-flex-end">
        <OcButton v-for="a in actions" :key="a.key" :variant="a.variant" icon size="sm" :aria-label="a.title + ' ' + row.id" :title="a.title" @click="emit('action', a.key, row.id)">
          <OcWebicon :name="a.icon" />
        </OcButton>
      </div>
    </template>
  </OcTable>
  <div class="d-flex flex-wrap gap-0.5 align-items-center m-block-start-1">
    <OcButton variant="soft-primary" size="sm" @click="emit('action', 'sendReminder')"><OcWebicon name="mdi:email-fast-outline" />Send reminder</OcButton>
    <OcButton variant="soft-success" size="sm" @click="emit('action', 'markPaid')"><OcWebicon name="mdi:check-circle-outline" />Mark as paid</OcButton>
    <OcButton variant="soft-warning" size="sm" @click="emit('action', 'putOnHold')"><OcWebicon name="mdi:pause-circle-outline" />Put on hold</OcButton>
  </div>
</template>
```

Blade:

```blade
@php
    $quotes = [
        ['id' => 'OF-2026-0142', 'customer' => 'Company 1', 'total' => '€ 12.480,00'],
        ['id' => 'OF-2026-0141', 'customer' => 'Company 2', 'total' => '€ 3.215,50'],
    ];
@endphp

<x-oc::table layout="auto" class="whitespace-nowrap">
    <thead><tr><th>Quote</th><th>Customer</th><th data-numeric>Total</th><th class="oc-table-actions w-14">Actions</th></tr></thead>
    <tbody>
        @foreach ($quotes as $quote)
            <tr>
                <td>{{ $quote['id'] }}</td><td>{{ $quote['customer'] }}</td><td data-numeric>{{ $quote['total'] }}</td>
                <td>
                    <div class="d-flex gap-0.3 justify-flex-end">
                        <x-oc::button variant="soft-primary" icon size="sm" aria-label="Edit {{ $quote['id'] }}" title="Edit"><x-oc::webicon name="mdi:pencil-outline" /></x-oc::button>
                        <x-oc::button variant="soft-success" icon size="sm" aria-label="View {{ $quote['id'] }}" title="View"><x-oc::webicon name="mdi:eye-outline" /></x-oc::button>
                        <x-oc::button variant="soft-info" icon size="sm" aria-label="Load {{ $quote['id'] }} into a project" title="Load into project"><x-oc::webicon name="mdi:folder-download-outline" /></x-oc::button>
                        <x-oc::button variant="soft-warning" icon size="sm" aria-label="Archive {{ $quote['id'] }}" title="Archive"><x-oc::webicon name="mdi:archive-arrow-down-outline" /></x-oc::button>
                        <x-oc::button variant="soft-destructive" icon size="sm" aria-label="Delete {{ $quote['id'] }}" title="Delete"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
                    </div>
                </td>
            </tr>
        @endforeach
    </tbody>
</x-oc::table>
<div class="d-flex flex-wrap gap-0.5 align-items-center m-block-start-1">
    <x-oc::button variant="soft-primary" size="sm"><x-oc::webicon name="mdi:email-fast-outline" />Send reminder</x-oc::button>
    <x-oc::button variant="soft-success" size="sm"><x-oc::webicon name="mdi:check-circle-outline" />Mark as paid</x-oc::button>
    <x-oc::button variant="soft-warning" size="sm"><x-oc::webicon name="mdi:pause-circle-outline" />Put on hold</x-oc::button>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class QuoteActions extends Component
{
    public array $quotes = [
        ['id' => 'OF-2026-0142', 'customer' => 'Company 1', 'total' => '€ 12.480,00'],
        ['id' => 'OF-2026-0141', 'customer' => 'Company 2', 'total' => '€ 3.215,50'],
    ];

    public function edit(string $id): void
    {
        // …
    }

    public function view(string $id): void
    {
        // …
    }

    public function loadIntoProject(string $id): void
    {
        // …
    }

    public function archive(string $id): void
    {
        // …
    }

    public function delete(string $id): void
    {
        // …
    }

    public function sendReminder(): void
    {
        // …
    }

    public function markPaid(): void
    {
        // …
    }

    public function putOnHold(): void
    {
        // …
    }

    public function render()
    {
        return view('livewire.quote-actions');
    }
}

{{-- resources/views/livewire/quote-actions.blade.php --}}
<div>
    <x-oc::table layout="auto" class="whitespace-nowrap">
        <thead><tr><th>Quote</th><th>Customer</th><th data-numeric>Total</th><th class="oc-table-actions w-14">Actions</th></tr></thead>
        <tbody>
            @foreach ($quotes as $quote)
                <tr>
                    <td>{{ $quote['id'] }}</td><td>{{ $quote['customer'] }}</td><td data-numeric>{{ $quote['total'] }}</td>
                    <td>
                        <div class="d-flex gap-0.3 justify-flex-end">
                            <x-oc::button variant="soft-primary" icon size="sm" aria-label="Edit {{ $quote['id'] }}" title="Edit" wire:click="edit('{{ $quote['id'] }}')"><x-oc::webicon name="mdi:pencil-outline" /></x-oc::button>
                            <x-oc::button variant="soft-success" icon size="sm" aria-label="View {{ $quote['id'] }}" title="View" wire:click="view('{{ $quote['id'] }}')"><x-oc::webicon name="mdi:eye-outline" /></x-oc::button>
                            <x-oc::button variant="soft-info" icon size="sm" aria-label="Load {{ $quote['id'] }} into a project" title="Load into project" wire:click="loadIntoProject('{{ $quote['id'] }}')"><x-oc::webicon name="mdi:folder-download-outline" /></x-oc::button>
                            <x-oc::button variant="soft-warning" icon size="sm" aria-label="Archive {{ $quote['id'] }}" title="Archive" wire:click="archive('{{ $quote['id'] }}')"><x-oc::webicon name="mdi:archive-arrow-down-outline" /></x-oc::button>
                            <x-oc::button variant="soft-destructive" icon size="sm" aria-label="Delete {{ $quote['id'] }}" title="Delete" wire:click="delete('{{ $quote['id'] }}')"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
                        </div>
                    </td>
                </tr>
            @endforeach
        </tbody>
    </x-oc::table>
    <div class="d-flex flex-wrap gap-0.5 align-items-center m-block-start-1">
        <x-oc::button variant="soft-primary" size="sm" wire:click="sendReminder"><x-oc::webicon name="mdi:email-fast-outline" />Send reminder</x-oc::button>
        <x-oc::button variant="soft-success" size="sm" wire:click="markPaid"><x-oc::webicon name="mdi:check-circle-outline" />Mark as paid</x-oc::button>
        <x-oc::button variant="soft-warning" size="sm" wire:click="putOnHold"><x-oc::webicon name="mdi:pause-circle-outline" />Put on hold</x-oc::button>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:archive-arrow-down-outline mdi:check-circle-outline mdi:email-fast-outline mdi:eye-outline mdi:folder-download-outline mdi:pause-circle-outline mdi:pencil-outline mdi:trash-can-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-table-wrap">
    <table class="oc-table oc-table--auto whitespace-nowrap">
      <thead><tr><th>Quote</th><th>Customer</th><th data-numeric="">Total</th><th class="oc-table-actions w-14">Actions</th></tr></thead>
      <tbody>
        <tr>
          <td>OF-2026-0142</td><td>Company 1</td><td data-numeric="">€ 12.480,00</td>
          <td><div class="d-flex gap-0.3 justify-flex-end">
            <button type="button" class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Edit OF-2026-0142" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}</button>
            <button type="button" class="oc-btn oc-btn--soft-success oc-btn--icon oc-btn--sm oc-tooltip" aria-label="View OF-2026-0142" data-tooltip="View">${my_app.icons.webicon("mdi:eye-outline")}</button>
            <button type="button" class="oc-btn oc-btn--soft-info oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Load OF-2026-0142 into a project" data-tooltip="Load into project">${my_app.icons.webicon("mdi:folder-download-outline")}</button>
            <button type="button" class="oc-btn oc-btn--soft-warning oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Archive OF-2026-0142" data-tooltip="Archive">${my_app.icons.webicon("mdi:archive-arrow-down-outline")}</button>
            <button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete OF-2026-0142" data-tooltip="Delete">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div></td>
        </tr>
        <tr>
          <td>OF-2026-0141</td><td>Company 2</td><td data-numeric="">€ 3.215,50</td>
          <td><div class="d-flex gap-0.3 justify-flex-end">
            <button type="button" class="oc-btn oc-btn--soft-primary oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Edit OF-2026-0141" data-tooltip="Edit">${my_app.icons.webicon("mdi:pencil-outline")}</button>
            <button type="button" class="oc-btn oc-btn--soft-success oc-btn--icon oc-btn--sm oc-tooltip" aria-label="View OF-2026-0141" data-tooltip="View">${my_app.icons.webicon("mdi:eye-outline")}</button>
            <button type="button" class="oc-btn oc-btn--soft-info oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Load OF-2026-0141 into a project" data-tooltip="Load into project">${my_app.icons.webicon("mdi:folder-download-outline")}</button>
            <button type="button" class="oc-btn oc-btn--soft-warning oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Archive OF-2026-0141" data-tooltip="Archive">${my_app.icons.webicon("mdi:archive-arrow-down-outline")}</button>
            <button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete OF-2026-0141" data-tooltip="Delete">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div></td>
        </tr>
      </tbody>
    </table>
    </div>
    <div class="d-flex flex-wrap gap-0.5 align-items-center m-block-start-1">
      <button type="button" class="oc-btn oc-btn--soft-primary oc-btn--sm">${my_app.icons.webicon("mdi:email-fast-outline")}Send reminder</button>
      <button type="button" class="oc-btn oc-btn--soft-success oc-btn--sm">${my_app.icons.webicon("mdi:check-circle-outline")}Mark as paid</button>
      <button type="button" class="oc-btn oc-btn--soft-warning oc-btn--sm">${my_app.icons.webicon("mdi:pause-circle-outline")}Put on hold</button>
    </div>
    """
}
```

### Soft gradient

`--soft` is the neutral member of the soft family: a calm vertical gradient from the OmniaCSS colour tokens, white-2 to mistblue-20 in light mode and black-40 to black-20 in dark mode, picked with [`light-dark()` with images](https://omniacss.eu/docs/colors/functions#light-dark-images). Browsers that do not take images in `light-dark()` yet get the same gradient from `light-dark()` colour stops. Hover, pressed, focus, disabled and loading work as on every button, in every size and as an icon button. Below the same buttons in a `.scheme-light` and a `.scheme-dark` area.

#### Button - soft gradient

HTML:

```html
<div class="scheme-light d-grid gap-0.7">
  <!-- sizes -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--xs">Extra small</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--sm">Small</button>
    <button type="button" class="oc-btn oc-btn--soft">Medium</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--lg">Large</button>
  </div>
  <!-- icon, icon only, loading and disabled -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft"><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon>New customer</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" aria-label="Add to favorites"><iconify-icon icon="mdi:star-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft" aria-busy="true" disabled>Saving</button>
    <button type="button" class="oc-btn oc-btn--soft" disabled>Archived</button>
  </div>
</div>

<!-- the same buttons; light-dark() picks the dark gradient here -->
<div class="scheme-dark d-grid gap-0.7">
  <!-- sizes -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--xs">Extra small</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--sm">Small</button>
    <button type="button" class="oc-btn oc-btn--soft">Medium</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--lg">Large</button>
  </div>
  <!-- icon, icon only, loading and disabled -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft"><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon>New customer</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" aria-label="Add to favorites"><iconify-icon icon="mdi:star-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft" aria-busy="true" disabled>Saving</button>
    <button type="button" class="oc-btn oc-btn--soft" disabled>Archived</button>
  </div>
</div>
```

React:

```tsx
import { Button, Webicon } from "@birdycom/omniaui-react";

function SoftButtons() {
  return (
    <>
      <Button variant="soft" size="xs">Extra small</Button>
      <Button variant="soft" size="sm">Small</Button>
      <Button variant="soft">Medium</Button>
      <Button variant="soft" size="lg">Large</Button>
      <Button variant="soft" iconStart="mdi:plus">New customer</Button>
      <Button variant="soft" icon aria-label="Add to favorites"><Webicon name="mdi:star-outline" /></Button>
      <Button variant="soft" loading>Saving</Button>
      <Button variant="soft" disabled>Archived</Button>
    </>
  );
}

export function Example() {
  return (
    <>
      <div className="scheme-light"><SoftButtons /></div>
      <div className="scheme-dark"><SoftButtons /></div>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcWebicon } from '@birdycom/omniaui-vue'

const schemes = ['scheme-light', 'scheme-dark']
</script>

<template>
  <div v-for="scheme in schemes" :key="scheme" :class="scheme">
    <OcButton variant="soft" size="xs">Extra small</OcButton>
    <OcButton variant="soft" size="sm">Small</OcButton>
    <OcButton variant="soft">Medium</OcButton>
    <OcButton variant="soft" size="lg">Large</OcButton>
    <OcButton variant="soft" icon-start="mdi:plus">New customer</OcButton>
    <OcButton variant="soft" icon aria-label="Add to favorites"><OcWebicon name="mdi:star-outline" /></OcButton>
    <OcButton variant="soft" loading>Saving</OcButton>
    <OcButton variant="soft" disabled>Archived</OcButton>
  </div>
</template>
```

Blade:

```blade
@foreach (['scheme-light', 'scheme-dark'] as $scheme)
    <div class="{{ $scheme }}">
        <x-oc::button variant="soft" size="xs">Extra small</x-oc::button>
        <x-oc::button variant="soft" size="sm">Small</x-oc::button>
        <x-oc::button variant="soft">Medium</x-oc::button>
        <x-oc::button variant="soft" size="lg">Large</x-oc::button>
        <x-oc::button variant="soft" icon-start="mdi:plus">New customer</x-oc::button>
        <x-oc::button variant="soft" icon aria-label="Add to favorites"><x-oc::webicon name="mdi:star-outline" /></x-oc::button>
        <x-oc::button variant="soft" loading>Saving</x-oc::button>
        <x-oc::button variant="soft" disabled>Archived</x-oc::button>
    </div>
@endforeach
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SoftButtons extends Component
{
    public bool $saving = true;

    public bool $archived = true;

    public function addCustomer(): void
    {
        // …
    }

    public function render()
    {
        return view('livewire.soft-buttons');
    }
}

{{-- resources/views/livewire/soft-buttons.blade.php --}}
<div>
    @foreach (['scheme-light', 'scheme-dark'] as $scheme)
        <div class="{{ $scheme }}">
            <x-oc::button variant="soft" size="xs">Extra small</x-oc::button>
            <x-oc::button variant="soft" size="sm">Small</x-oc::button>
            <x-oc::button variant="soft">Medium</x-oc::button>
            <x-oc::button variant="soft" size="lg">Large</x-oc::button>
            <x-oc::button variant="soft" icon-start="mdi:plus" wire:click="addCustomer">New customer</x-oc::button>
            <x-oc::button variant="soft" icon aria-label="Add to favorites"><x-oc::webicon name="mdi:star-outline" /></x-oc::button>
            <x-oc::button variant="soft" :loading="$saving">Saving</x-oc::button>
            <x-oc::button variant="soft" :disabled="$archived">Archived</x-oc::button>
        </div>
    @endforeach
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:plus mdi:star-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="scheme-light d-grid gap-0.7">
      <!-- sizes -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--xs">Extra small</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--sm">Small</button>
        <button type="button" class="oc-btn oc-btn--soft">Medium</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--lg">Large</button>
      </div>
      <!-- icon, icon only, loading and disabled -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft">${my_app.icons.webicon("mdi:plus")}New customer</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" aria-label="Add to favorites">${my_app.icons.webicon("mdi:star-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft" aria-busy="true" disabled>Saving</button>
        <button type="button" class="oc-btn oc-btn--soft" disabled>Archived</button>
      </div>
    </div>

    <!-- the same buttons; light-dark() picks the dark gradient here -->
    <div class="scheme-dark d-grid gap-0.7">
      <!-- sizes -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--xs">Extra small</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--sm">Small</button>
        <button type="button" class="oc-btn oc-btn--soft">Medium</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--lg">Large</button>
      </div>
      <!-- icon, icon only, loading and disabled -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft">${my_app.icons.webicon("mdi:plus")}New customer</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" aria-label="Add to favorites">${my_app.icons.webicon("mdi:star-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft" aria-busy="true" disabled>Saving</button>
        <button type="button" class="oc-btn oc-btn--soft" disabled>Archived</button>
      </div>
    </div>
    """
}
```

In colour: a `tone` (`.oc-btn--soft-primary`, `-success`, `-warning`, `-destructive`, `-info` next to `.oc-btn--soft`), a [module colour](./module-color.md) on the button (`data-module`, any Omnia colour family) or your own colour in one variable, `--oc-btn-tone`, set on one class of your own (below: `.brand-soft`). Both ends of the gradient, the edge and the label are mixed from it per theme; the label keeps at least 4.5:1. For both ends by hand: `--oc-btn-soft-from` and `--oc-btn-soft-to`, each a `light-dark()` pair.

#### Button - soft gradient colours

HTML:

```html
<div class="scheme-light d-grid gap-0.7">
  <!-- text -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary">Primary</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success">Success</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning">Warning</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive">Destructive</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info">Info</button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="teal">Module teal</button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="purple">Module purple</button>
    <!-- your own colour: one class that sets one variable (see the style below) -->
    <button type="button" class="oc-btn oc-btn--soft brand-soft">Own colour</button>
  </div>
  <!-- icon before or after the label -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary"><iconify-icon icon="mdi:content-save-outline" aria-hidden="true"></iconify-icon>Save</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success"><iconify-icon icon="mdi:check" aria-hidden="true"></iconify-icon>Approve</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning"><iconify-icon icon="mdi:alert-outline" aria-hidden="true"></iconify-icon>Review</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive"><iconify-icon icon="mdi:delete-outline" aria-hidden="true"></iconify-icon>Delete</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info">Details<iconify-icon icon="mdi:chevron-right" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="teal">Open team<iconify-icon icon="mdi:open-in-new" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="purple">Share<iconify-icon icon="mdi:share-variant-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft brand-soft">Continue<iconify-icon icon="mdi:arrow-right" aria-hidden="true"></iconify-icon></button>
  </div>
  <!-- icon only: always an aria-label -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary oc-btn--icon" aria-label="Save"><iconify-icon icon="mdi:content-save-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success oc-btn--icon" aria-label="Approve"><iconify-icon icon="mdi:check" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning oc-btn--icon" aria-label="Review"><iconify-icon icon="mdi:alert-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive oc-btn--icon" aria-label="Delete"><iconify-icon icon="mdi:delete-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info oc-btn--icon" aria-label="Details"><iconify-icon icon="mdi:information-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" data-module="teal" aria-label="Open team"><iconify-icon icon="mdi:account-group-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" data-module="purple" aria-label="Share"><iconify-icon icon="mdi:share-variant-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft brand-soft oc-btn--icon" aria-label="Add to favourites"><iconify-icon icon="mdi:heart-outline" aria-hidden="true"></iconify-icon></button>
  </div>
  <!-- loading (the first icon makes way for the spinner) and disabled -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive" aria-busy="true" disabled><iconify-icon icon="mdi:delete-outline" aria-hidden="true"></iconify-icon>Deleting</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success" disabled><iconify-icon icon="mdi:check" aria-hidden="true"></iconify-icon>Approved</button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="teal" disabled>Open team<iconify-icon icon="mdi:open-in-new" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft brand-soft oc-btn--icon" aria-label="Add to favourites" disabled><iconify-icon icon="mdi:heart-outline" aria-hidden="true"></iconify-icon></button>
  </div>
</div>

<!-- the same buttons; light-dark() picks the dark ends here -->
<div class="scheme-dark d-grid gap-0.7">
  <!-- text -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary">Primary</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success">Success</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning">Warning</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive">Destructive</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info">Info</button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="teal">Module teal</button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="purple">Module purple</button>
    <button type="button" class="oc-btn oc-btn--soft brand-soft">Own colour</button>
  </div>
  <!-- icon before or after the label -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary"><iconify-icon icon="mdi:content-save-outline" aria-hidden="true"></iconify-icon>Save</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success"><iconify-icon icon="mdi:check" aria-hidden="true"></iconify-icon>Approve</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning"><iconify-icon icon="mdi:alert-outline" aria-hidden="true"></iconify-icon>Review</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive"><iconify-icon icon="mdi:delete-outline" aria-hidden="true"></iconify-icon>Delete</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info">Details<iconify-icon icon="mdi:chevron-right" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="teal">Open team<iconify-icon icon="mdi:open-in-new" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="purple">Share<iconify-icon icon="mdi:share-variant-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft brand-soft">Continue<iconify-icon icon="mdi:arrow-right" aria-hidden="true"></iconify-icon></button>
  </div>
  <!-- icon only: always an aria-label -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary oc-btn--icon" aria-label="Save"><iconify-icon icon="mdi:content-save-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success oc-btn--icon" aria-label="Approve"><iconify-icon icon="mdi:check" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning oc-btn--icon" aria-label="Review"><iconify-icon icon="mdi:alert-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive oc-btn--icon" aria-label="Delete"><iconify-icon icon="mdi:delete-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info oc-btn--icon" aria-label="Details"><iconify-icon icon="mdi:information-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" data-module="teal" aria-label="Open team"><iconify-icon icon="mdi:account-group-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" data-module="purple" aria-label="Share"><iconify-icon icon="mdi:share-variant-outline" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft brand-soft oc-btn--icon" aria-label="Add to favourites"><iconify-icon icon="mdi:heart-outline" aria-hidden="true"></iconify-icon></button>
  </div>
  <!-- loading (the first icon makes way for the spinner) and disabled -->
  <div class="d-flex flex-wrap align-items-center gap-0.5">
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive" aria-busy="true" disabled><iconify-icon icon="mdi:delete-outline" aria-hidden="true"></iconify-icon>Deleting</button>
    <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success" disabled><iconify-icon icon="mdi:check" aria-hidden="true"></iconify-icon>Approved</button>
    <button type="button" class="oc-btn oc-btn--soft" data-module="teal" disabled>Open team<iconify-icon icon="mdi:open-in-new" aria-hidden="true"></iconify-icon></button>
    <button type="button" class="oc-btn oc-btn--soft brand-soft oc-btn--icon" aria-label="Add to favourites" disabled><iconify-icon icon="mdi:heart-outline" aria-hidden="true"></iconify-icon></button>
  </div>
</div>

<style>
  /* your own colour: one variable on one class */
  .brand-soft { --oc-btn-tone: var(--color-coral-60); }
</style>
```

React:

```tsx
import { Button, Webicon } from "@birdycom/omniaui-react";

// your own colour, in your CSS: .brand-soft { --oc-btn-tone: var(--color-coral-60); }

function SoftColours() {
  return (
    <>
      {/* text */}
      <Button variant="soft" tone="primary">Primary</Button>
      <Button variant="soft" tone="success">Success</Button>
      <Button variant="soft" tone="warning">Warning</Button>
      <Button variant="soft" tone="destructive">Destructive</Button>
      <Button variant="soft" tone="info">Info</Button>
      <Button variant="soft" module="teal">Module teal</Button>
      <Button variant="soft" module="purple">Module purple</Button>
      <Button variant="soft" className="brand-soft">Own colour</Button>
      {/* icon before or after the label */}
      <Button variant="soft" tone="primary" iconStart="mdi:content-save-outline">Save</Button>
      <Button variant="soft" tone="success" iconStart="mdi:check">Approve</Button>
      <Button variant="soft" tone="warning" iconStart="mdi:alert-outline">Review</Button>
      <Button variant="soft" tone="destructive" iconStart="mdi:delete-outline">Delete</Button>
      <Button variant="soft" tone="info" iconEnd="mdi:chevron-right">Details</Button>
      <Button variant="soft" module="teal" iconEnd="mdi:open-in-new">Open team</Button>
      <Button variant="soft" module="purple" iconEnd="mdi:share-variant-outline">Share</Button>
      <Button variant="soft" className="brand-soft" iconEnd="mdi:arrow-right">Continue</Button>
      {/* icon only: always an aria-label */}
      <Button variant="soft" tone="primary" icon aria-label="Save"><Webicon name="mdi:content-save-outline" /></Button>
      <Button variant="soft" tone="success" icon aria-label="Approve"><Webicon name="mdi:check" /></Button>
      <Button variant="soft" tone="warning" icon aria-label="Review"><Webicon name="mdi:alert-outline" /></Button>
      <Button variant="soft" tone="destructive" icon aria-label="Delete"><Webicon name="mdi:delete-outline" /></Button>
      <Button variant="soft" tone="info" icon aria-label="Details"><Webicon name="mdi:information-outline" /></Button>
      <Button variant="soft" module="teal" icon aria-label="Open team"><Webicon name="mdi:account-group-outline" /></Button>
      <Button variant="soft" module="purple" icon aria-label="Share"><Webicon name="mdi:share-variant-outline" /></Button>
      <Button variant="soft" className="brand-soft" icon aria-label="Add to favourites"><Webicon name="mdi:heart-outline" /></Button>
      {/* loading (the first icon makes way for the spinner) and disabled */}
      <Button variant="soft" tone="destructive" iconStart="mdi:delete-outline" loading>Deleting</Button>
      <Button variant="soft" tone="success" iconStart="mdi:check" disabled>Approved</Button>
      <Button variant="soft" module="teal" iconEnd="mdi:open-in-new" disabled>Open team</Button>
      <Button variant="soft" className="brand-soft" icon aria-label="Add to favourites" disabled><Webicon name="mdi:heart-outline" /></Button>
    </>
  );
}

export function Example() {
  return (
    <>
      <div className="scheme-light"><SoftColours /></div>
      <div className="scheme-dark"><SoftColours /></div>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcWebicon } from '@birdycom/omniaui-vue'

const schemes = ['scheme-light', 'scheme-dark']
</script>

<template>
  <div v-for="scheme in schemes" :key="scheme" :class="scheme">
    <!-- text -->
    <OcButton variant="soft" tone="primary">Primary</OcButton>
    <OcButton variant="soft" tone="success">Success</OcButton>
    <OcButton variant="soft" tone="warning">Warning</OcButton>
    <OcButton variant="soft" tone="destructive">Destructive</OcButton>
    <OcButton variant="soft" tone="info">Info</OcButton>
    <OcButton variant="soft" module="teal">Module teal</OcButton>
    <OcButton variant="soft" module="purple">Module purple</OcButton>
    <OcButton variant="soft" class="brand-soft">Own colour</OcButton>
    <!-- icon before or after the label -->
    <OcButton variant="soft" tone="primary" icon-start="mdi:content-save-outline">Save</OcButton>
    <OcButton variant="soft" tone="success" icon-start="mdi:check">Approve</OcButton>
    <OcButton variant="soft" tone="warning" icon-start="mdi:alert-outline">Review</OcButton>
    <OcButton variant="soft" tone="destructive" icon-start="mdi:delete-outline">Delete</OcButton>
    <OcButton variant="soft" tone="info" icon-end="mdi:chevron-right">Details</OcButton>
    <OcButton variant="soft" module="teal" icon-end="mdi:open-in-new">Open team</OcButton>
    <OcButton variant="soft" module="purple" icon-end="mdi:share-variant-outline">Share</OcButton>
    <OcButton variant="soft" class="brand-soft" icon-end="mdi:arrow-right">Continue</OcButton>
    <!-- icon only: always an aria-label -->
    <OcButton variant="soft" tone="primary" icon aria-label="Save"><OcWebicon name="mdi:content-save-outline" /></OcButton>
    <OcButton variant="soft" tone="success" icon aria-label="Approve"><OcWebicon name="mdi:check" /></OcButton>
    <OcButton variant="soft" tone="warning" icon aria-label="Review"><OcWebicon name="mdi:alert-outline" /></OcButton>
    <OcButton variant="soft" tone="destructive" icon aria-label="Delete"><OcWebicon name="mdi:delete-outline" /></OcButton>
    <OcButton variant="soft" tone="info" icon aria-label="Details"><OcWebicon name="mdi:information-outline" /></OcButton>
    <OcButton variant="soft" module="teal" icon aria-label="Open team"><OcWebicon name="mdi:account-group-outline" /></OcButton>
    <OcButton variant="soft" module="purple" icon aria-label="Share"><OcWebicon name="mdi:share-variant-outline" /></OcButton>
    <OcButton variant="soft" class="brand-soft" icon aria-label="Add to favourites"><OcWebicon name="mdi:heart-outline" /></OcButton>
    <!-- loading (the first icon makes way for the spinner) and disabled -->
    <OcButton variant="soft" tone="destructive" icon-start="mdi:delete-outline" loading>Deleting</OcButton>
    <OcButton variant="soft" tone="success" icon-start="mdi:check" disabled>Approved</OcButton>
    <OcButton variant="soft" module="teal" icon-end="mdi:open-in-new" disabled>Open team</OcButton>
    <OcButton variant="soft" class="brand-soft" icon aria-label="Add to favourites" disabled><OcWebicon name="mdi:heart-outline" /></OcButton>
  </div>
</template>

<style>
/* your own colour: one variable on one class */
.brand-soft { --oc-btn-tone: var(--color-coral-60); }
</style>
```

Blade:

```blade
@foreach (['scheme-light', 'scheme-dark'] as $scheme)
    <div class="{{ $scheme }}">
        {{-- text --}}
        <x-oc::button variant="soft" tone="primary">Primary</x-oc::button>
        <x-oc::button variant="soft" tone="success">Success</x-oc::button>
        <x-oc::button variant="soft" tone="warning">Warning</x-oc::button>
        <x-oc::button variant="soft" tone="destructive">Destructive</x-oc::button>
        <x-oc::button variant="soft" tone="info">Info</x-oc::button>
        <x-oc::button variant="soft" module="teal">Module teal</x-oc::button>
        <x-oc::button variant="soft" module="purple">Module purple</x-oc::button>
        <x-oc::button variant="soft" class="brand-soft">Own colour</x-oc::button>
        {{-- icon before or after the label --}}
        <x-oc::button variant="soft" tone="primary" icon-start="mdi:content-save-outline">Save</x-oc::button>
        <x-oc::button variant="soft" tone="success" icon-start="mdi:check">Approve</x-oc::button>
        <x-oc::button variant="soft" tone="warning" icon-start="mdi:alert-outline">Review</x-oc::button>
        <x-oc::button variant="soft" tone="destructive" icon-start="mdi:delete-outline">Delete</x-oc::button>
        <x-oc::button variant="soft" tone="info" icon-end="mdi:chevron-right">Details</x-oc::button>
        <x-oc::button variant="soft" module="teal" icon-end="mdi:open-in-new">Open team</x-oc::button>
        <x-oc::button variant="soft" module="purple" icon-end="mdi:share-variant-outline">Share</x-oc::button>
        <x-oc::button variant="soft" class="brand-soft" icon-end="mdi:arrow-right">Continue</x-oc::button>
        {{-- icon only: always an aria-label --}}
        <x-oc::button variant="soft" tone="primary" icon aria-label="Save"><x-oc::webicon name="mdi:content-save-outline" /></x-oc::button>
        <x-oc::button variant="soft" tone="success" icon aria-label="Approve"><x-oc::webicon name="mdi:check" /></x-oc::button>
        <x-oc::button variant="soft" tone="warning" icon aria-label="Review"><x-oc::webicon name="mdi:alert-outline" /></x-oc::button>
        <x-oc::button variant="soft" tone="destructive" icon aria-label="Delete"><x-oc::webicon name="mdi:delete-outline" /></x-oc::button>
        <x-oc::button variant="soft" tone="info" icon aria-label="Details"><x-oc::webicon name="mdi:information-outline" /></x-oc::button>
        <x-oc::button variant="soft" module="teal" icon aria-label="Open team"><x-oc::webicon name="mdi:account-group-outline" /></x-oc::button>
        <x-oc::button variant="soft" module="purple" icon aria-label="Share"><x-oc::webicon name="mdi:share-variant-outline" /></x-oc::button>
        <x-oc::button variant="soft" class="brand-soft" icon aria-label="Add to favourites"><x-oc::webicon name="mdi:heart-outline" /></x-oc::button>
        {{-- loading (the first icon makes way for the spinner) and disabled --}}
        <x-oc::button variant="soft" tone="destructive" icon-start="mdi:delete-outline" loading>Deleting</x-oc::button>
        <x-oc::button variant="soft" tone="success" icon-start="mdi:check" disabled>Approved</x-oc::button>
        <x-oc::button variant="soft" module="teal" icon-end="mdi:open-in-new" disabled>Open team</x-oc::button>
        <x-oc::button variant="soft" class="brand-soft" icon aria-label="Add to favourites" disabled><x-oc::webicon name="mdi:heart-outline" /></x-oc::button>
    </div>
@endforeach

<style>
    /* your own colour: one variable on one class */
    .brand-soft { --oc-btn-tone: var(--color-coral-60); }
</style>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SoftColours extends Component
{
    public bool $deleting = true;

    public bool $approved = true;

    public function render()
    {
        return view('livewire.soft-colours');
    }
}

{{-- resources/views/livewire/soft-colours.blade.php --}}
<div>
    @foreach (['scheme-light', 'scheme-dark'] as $scheme)
        <div class="{{ $scheme }}">
            {{-- text --}}
            <x-oc::button variant="soft" tone="primary">Primary</x-oc::button>
            <x-oc::button variant="soft" tone="success">Success</x-oc::button>
            <x-oc::button variant="soft" tone="warning">Warning</x-oc::button>
            <x-oc::button variant="soft" tone="destructive">Destructive</x-oc::button>
            <x-oc::button variant="soft" tone="info">Info</x-oc::button>
            <x-oc::button variant="soft" module="teal">Module teal</x-oc::button>
            <x-oc::button variant="soft" module="purple">Module purple</x-oc::button>
            <x-oc::button variant="soft" class="brand-soft">Own colour</x-oc::button>
            {{-- icon before or after the label --}}
            <x-oc::button variant="soft" tone="primary" icon-start="mdi:content-save-outline">Save</x-oc::button>
            <x-oc::button variant="soft" tone="success" icon-start="mdi:check">Approve</x-oc::button>
            <x-oc::button variant="soft" tone="warning" icon-start="mdi:alert-outline">Review</x-oc::button>
            <x-oc::button variant="soft" tone="destructive" icon-start="mdi:delete-outline">Delete</x-oc::button>
            <x-oc::button variant="soft" tone="info" icon-end="mdi:chevron-right">Details</x-oc::button>
            <x-oc::button variant="soft" module="teal" icon-end="mdi:open-in-new">Open team</x-oc::button>
            <x-oc::button variant="soft" module="purple" icon-end="mdi:share-variant-outline">Share</x-oc::button>
            <x-oc::button variant="soft" class="brand-soft" icon-end="mdi:arrow-right">Continue</x-oc::button>
            {{-- icon only: always an aria-label --}}
            <x-oc::button variant="soft" tone="primary" icon aria-label="Save"><x-oc::webicon name="mdi:content-save-outline" /></x-oc::button>
            <x-oc::button variant="soft" tone="success" icon aria-label="Approve"><x-oc::webicon name="mdi:check" /></x-oc::button>
            <x-oc::button variant="soft" tone="warning" icon aria-label="Review"><x-oc::webicon name="mdi:alert-outline" /></x-oc::button>
            <x-oc::button variant="soft" tone="destructive" icon aria-label="Delete"><x-oc::webicon name="mdi:delete-outline" /></x-oc::button>
            <x-oc::button variant="soft" tone="info" icon aria-label="Details"><x-oc::webicon name="mdi:information-outline" /></x-oc::button>
            <x-oc::button variant="soft" module="teal" icon aria-label="Open team"><x-oc::webicon name="mdi:account-group-outline" /></x-oc::button>
            <x-oc::button variant="soft" module="purple" icon aria-label="Share"><x-oc::webicon name="mdi:share-variant-outline" /></x-oc::button>
            <x-oc::button variant="soft" class="brand-soft" icon aria-label="Add to favourites"><x-oc::webicon name="mdi:heart-outline" /></x-oc::button>
            {{-- loading (the first icon makes way for the spinner) and disabled --}}
            <x-oc::button variant="soft" tone="destructive" icon-start="mdi:delete-outline" :loading="$deleting">Deleting</x-oc::button>
            <x-oc::button variant="soft" tone="success" icon-start="mdi:check" :disabled="$approved">Approved</x-oc::button>
            <x-oc::button variant="soft" module="teal" icon-end="mdi:open-in-new" :disabled="$approved">Open team</x-oc::button>
            <x-oc::button variant="soft" class="brand-soft" icon aria-label="Add to favourites" :disabled="$approved"><x-oc::webicon name="mdi:heart-outline" /></x-oc::button>
        </div>
    @endforeach

    <style>
        /* your own colour: one variable on one class */
        .brand-soft { --oc-btn-tone: var(--color-coral-60); }
    </style>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:account-group-outline mdi:alert-outline mdi:arrow-right mdi:check mdi:chevron-right mdi:content-save-outline mdi:delete-outline mdi:heart-outline mdi:information-outline mdi:open-in-new mdi:share-variant-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="scheme-light d-grid gap-0.7">
      <!-- text -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary">Primary</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success">Success</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning">Warning</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive">Destructive</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info">Info</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="teal">Module teal</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="purple">Module purple</button>
        <!-- your own colour: one class that sets one variable (see the style below) -->
        <button type="button" class="oc-btn oc-btn--soft brand-soft">Own colour</button>
      </div>
      <!-- icon before or after the label -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary">${my_app.icons.webicon("mdi:content-save-outline")}Save</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success">${my_app.icons.webicon("mdi:check")}Approve</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning">${my_app.icons.webicon("mdi:alert-outline")}Review</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive">${my_app.icons.webicon("mdi:delete-outline")}Delete</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info">Details${my_app.icons.webicon("mdi:chevron-right")}</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="teal">Open team${my_app.icons.webicon("mdi:open-in-new")}</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="purple">Share${my_app.icons.webicon("mdi:share-variant-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft brand-soft">Continue${my_app.icons.webicon("mdi:arrow-right")}</button>
      </div>
      <!-- icon only: always an aria-label -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary oc-btn--icon" aria-label="Save">${my_app.icons.webicon("mdi:content-save-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success oc-btn--icon" aria-label="Approve">${my_app.icons.webicon("mdi:check")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning oc-btn--icon" aria-label="Review">${my_app.icons.webicon("mdi:alert-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive oc-btn--icon" aria-label="Delete">${my_app.icons.webicon("mdi:delete-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info oc-btn--icon" aria-label="Details">${my_app.icons.webicon("mdi:information-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" data-module="teal" aria-label="Open team">${my_app.icons.webicon("mdi:account-group-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" data-module="purple" aria-label="Share">${my_app.icons.webicon("mdi:share-variant-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft brand-soft oc-btn--icon" aria-label="Add to favourites">${my_app.icons.webicon("mdi:heart-outline")}</button>
      </div>
      <!-- loading (the first icon makes way for the spinner) and disabled -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive" aria-busy="true" disabled>${my_app.icons.webicon("mdi:delete-outline")}Deleting</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success" disabled>${my_app.icons.webicon("mdi:check")}Approved</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="teal" disabled>Open team${my_app.icons.webicon("mdi:open-in-new")}</button>
        <button type="button" class="oc-btn oc-btn--soft brand-soft oc-btn--icon" aria-label="Add to favourites" disabled>${my_app.icons.webicon("mdi:heart-outline")}</button>
      </div>
    </div>

    <!-- the same buttons; light-dark() picks the dark ends here -->
    <div class="scheme-dark d-grid gap-0.7">
      <!-- text -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary">Primary</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success">Success</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning">Warning</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive">Destructive</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info">Info</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="teal">Module teal</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="purple">Module purple</button>
        <button type="button" class="oc-btn oc-btn--soft brand-soft">Own colour</button>
      </div>
      <!-- icon before or after the label -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary">${my_app.icons.webicon("mdi:content-save-outline")}Save</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success">${my_app.icons.webicon("mdi:check")}Approve</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning">${my_app.icons.webicon("mdi:alert-outline")}Review</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive">${my_app.icons.webicon("mdi:delete-outline")}Delete</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info">Details${my_app.icons.webicon("mdi:chevron-right")}</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="teal">Open team${my_app.icons.webicon("mdi:open-in-new")}</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="purple">Share${my_app.icons.webicon("mdi:share-variant-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft brand-soft">Continue${my_app.icons.webicon("mdi:arrow-right")}</button>
      </div>
      <!-- icon only: always an aria-label -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-primary oc-btn--icon" aria-label="Save">${my_app.icons.webicon("mdi:content-save-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success oc-btn--icon" aria-label="Approve">${my_app.icons.webicon("mdi:check")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-warning oc-btn--icon" aria-label="Review">${my_app.icons.webicon("mdi:alert-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive oc-btn--icon" aria-label="Delete">${my_app.icons.webicon("mdi:delete-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-info oc-btn--icon" aria-label="Details">${my_app.icons.webicon("mdi:information-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" data-module="teal" aria-label="Open team">${my_app.icons.webicon("mdi:account-group-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--icon" data-module="purple" aria-label="Share">${my_app.icons.webicon("mdi:share-variant-outline")}</button>
        <button type="button" class="oc-btn oc-btn--soft brand-soft oc-btn--icon" aria-label="Add to favourites">${my_app.icons.webicon("mdi:heart-outline")}</button>
      </div>
      <!-- loading (the first icon makes way for the spinner) and disabled -->
      <div class="d-flex flex-wrap align-items-center gap-0.5">
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-destructive" aria-busy="true" disabled>${my_app.icons.webicon("mdi:delete-outline")}Deleting</button>
        <button type="button" class="oc-btn oc-btn--soft oc-btn--soft-success" disabled>${my_app.icons.webicon("mdi:check")}Approved</button>
        <button type="button" class="oc-btn oc-btn--soft" data-module="teal" disabled>Open team${my_app.icons.webicon("mdi:open-in-new")}</button>
        <button type="button" class="oc-btn oc-btn--soft brand-soft oc-btn--icon" aria-label="Add to favourites" disabled>${my_app.icons.webicon("mdi:heart-outline")}</button>
      </div>
    </div>

    <style>
      /* your own colour: one variable on one class */
      .brand-soft { --oc-btn-tone: var(--color-coral-60); }
    </style>
    """
}
```

### Plain icon

`--plain`: only the icon, no surface and no padding, muted until hovered (or while its menu is open, `aria-expanded="true"`). For icons in a card header, a tree row or next to a field.

#### Button - plain

HTML:

```html
<div class="d-flex flex-wrap gap-1 align-items-center">
  <span class="d-inline-flex gap-0.5 align-items-center">Kitchen – ground floor <button type="button" class="oc-btn oc-btn--plain" aria-label="Rename"><iconify-icon icon="mdi:pencil-outline" aria-hidden="true"></iconify-icon></button></span>
  <button type="button" class="oc-btn oc-btn--plain" aria-label="Copy"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></button>
  <button type="button" class="oc-btn oc-btn--plain" aria-label="Settings" aria-expanded="true"><iconify-icon icon="mdi:cog-outline" aria-hidden="true"></iconify-icon></button>
  <button type="button" class="oc-btn oc-btn--plain" aria-label="Remove"><iconify-icon icon="mdi:close" aria-hidden="true"></iconify-icon></button>
</div>
```

React:

```tsx
import { Button, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="d-flex flex-wrap gap-1 align-items-center">
      <span className="d-inline-flex gap-0.5 align-items-center">Kitchen – ground floor <Button variant="plain" aria-label="Rename"><Webicon name="mdi:pencil-outline" /></Button></span>
      <Button variant="plain" aria-label="Copy"><Webicon name="mdi:content-copy" /></Button>
      <Button variant="plain" aria-label="Settings" aria-expanded="true"><Webicon name="mdi:cog-outline" /></Button>
      <Button variant="plain" aria-label="Remove"><Webicon name="mdi:close" /></Button>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcWebicon } from '@birdycom/omniaui-vue';
</script>

<template>
  <div class="d-flex flex-wrap gap-1 align-items-center">
    <span class="d-inline-flex gap-0.5 align-items-center">Kitchen – ground floor <OcButton variant="plain" aria-label="Rename"><OcWebicon name="mdi:pencil-outline" /></OcButton></span>
    <OcButton variant="plain" aria-label="Copy"><OcWebicon name="mdi:content-copy" /></OcButton>
    <OcButton variant="plain" aria-label="Settings" aria-expanded="true"><OcWebicon name="mdi:cog-outline" /></OcButton>
    <OcButton variant="plain" aria-label="Remove"><OcWebicon name="mdi:close" /></OcButton>
  </div>
</template>
```

Blade:

```blade
<div class="d-flex flex-wrap gap-1 align-items-center">
    <span class="d-inline-flex gap-0.5 align-items-center">Kitchen – ground floor <x-oc::button variant="plain" aria-label="Rename"><x-oc::webicon name="mdi:pencil-outline" /></x-oc::button></span>
    <x-oc::button variant="plain" aria-label="Copy"><x-oc::webicon name="mdi:content-copy" /></x-oc::button>
    <x-oc::button variant="plain" aria-label="Settings" aria-expanded="true"><x-oc::webicon name="mdi:cog-outline" /></x-oc::button>
    <x-oc::button variant="plain" aria-label="Remove"><x-oc::webicon name="mdi:close" /></x-oc::button>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonPlain extends Component
{
    public function render()
    {
        return view('livewire.button-plain');
    }
}

{{-- resources/views/livewire/button-plain.blade.php --}}
<div class="d-flex flex-wrap gap-1 align-items-center">
    <span class="d-inline-flex gap-0.5 align-items-center">Kitchen – ground floor <x-oc::button variant="plain" aria-label="Rename"><x-oc::webicon name="mdi:pencil-outline" /></x-oc::button></span>
    <x-oc::button variant="plain" aria-label="Copy"><x-oc::webicon name="mdi:content-copy" /></x-oc::button>
    <x-oc::button variant="plain" aria-label="Settings" aria-expanded="true"><x-oc::webicon name="mdi:cog-outline" /></x-oc::button>
    <x-oc::button variant="plain" aria-label="Remove"><x-oc::webicon name="mdi:close" /></x-oc::button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:close mdi:cog-outline mdi:content-copy mdi:pencil-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="d-flex flex-wrap gap-1 align-items-center">
      <span class="d-inline-flex gap-0.5 align-items-center">Kitchen – ground floor <button type="button" class="oc-btn oc-btn--plain" aria-label="Rename">${my_app.icons.webicon("mdi:pencil-outline")}</button></span>
      <button type="button" class="oc-btn oc-btn--plain" aria-label="Copy">${my_app.icons.webicon("mdi:content-copy")}</button>
      <button type="button" class="oc-btn oc-btn--plain" aria-label="Settings" aria-expanded="true">${my_app.icons.webicon("mdi:cog-outline")}</button>
      <button type="button" class="oc-btn oc-btn--plain" aria-label="Remove">${my_app.icons.webicon("mdi:close")}</button>
    </div>
    """
}
```

### Disabled

The native `disabled` attribute, or `aria-disabled="true"` when the button must stay focusable (for a tooltip that explains why).

#### Button - disabled

HTML:

```html
<button type="button" class="oc-btn" disabled>Disabled</button>
<button type="button" class="oc-btn oc-btn--outline" aria-disabled="true">Aria disabled</button>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Button disabled>Disabled</Button>
      <Button variant="outline" aria-disabled="true">Aria disabled</Button>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from '@birdycom/omniaui-vue';
</script>

<template>
  <OcButton disabled>Disabled</OcButton>
  <OcButton variant="outline" aria-disabled="true">Aria disabled</OcButton>
</template>
```

Blade:

```blade
<x-oc::button disabled>Disabled</x-oc::button>
<x-oc::button variant="outline" aria-disabled="true">Aria disabled</x-oc::button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonDisabled extends Component
{
    public function render()
    {
        return view('livewire.button-disabled');
    }
}

{{-- resources/views/livewire/button-disabled.blade.php --}}
<div>
    <x-oc::button disabled>Disabled</x-oc::button>
    <x-oc::button variant="outline" aria-disabled="true">Aria disabled</x-oc::button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button type="button" class="oc-btn" disabled>Disabled</button>
    <button type="button" class="oc-btn oc-btn--outline" aria-disabled="true">Aria disabled</button>
    """
}
```

### Gradient, glass and pill

For landing pages. `--gradient` fills the button with a calm shift inside one accent colour, from the accent to a deeper tone of it (compare it with the flat default); put `.oc-accent--green`, `--orange`, `--violet` … on the button or on a parent to change that colour, and the text turns dark or light by itself. `--glass` is the same liquid glass as the [glass menu bar](./glass.md#liquid) (one set of `--oc-liquid-*` tokens: tint, blur and saturation, edge, light inside the edge, a contrast line and shadow; the line keeps its edge visible on a plain page too): put it on a photo or a coloured band, it blurs what lies behind it. `--pill` rounds the ends of any button, also these two. All buttons in a row have the same height, so they line up.

#### Button - showcase

HTML:

```html
<!-- gradient next to the flat default -->
<button type="button" class="oc-btn">Default</button>
<a class="oc-btn oc-btn--gradient" href="/signup">Get started</a>

<!-- another accent on the button (or on a parent) -->
<button type="button" class="oc-btn oc-btn--gradient oc-accent--green">Green</button>
<button type="button" class="oc-btn oc-btn--gradient oc-accent--orange">Orange</button>
<button type="button" class="oc-btn oc-btn--gradient oc-accent--violet">Violet</button>

<!-- glass on a photo: it blurs what lies behind it -->
<div class="relative overflow-hidden d-flex align-items-start justify-center p-1">
  <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="" aria-hidden="true">
  <div class="relative d-flex flex-wrap align-items-center justify-center gap-0.5">
    <a class="oc-btn oc-btn--glass" href="/docs">Read the docs</a>
    <a class="oc-btn oc-btn--glass oc-btn--pill" href="/video">
      <iconify-icon icon="mdi:play-circle-outline" aria-hidden="true"></iconify-icon>
      Watch the video
    </a>
  </div>
</div>

<!-- pill: round ends on any variant -->
<button type="button" class="oc-btn oc-btn--pill">
  <iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon>
  New project
</button>
<button type="button" class="oc-btn oc-btn--pill oc-btn--outline">Book a demo</button>
<a class="oc-btn oc-btn--pill oc-btn--gradient" href="/launch">
  <iconify-icon icon="mdi:rocket-launch-outline" aria-hidden="true"></iconify-icon>
  Launch
</a>
<button type="button" class="oc-btn oc-btn--pill oc-btn--icon oc-btn--outline" aria-label="Share">
  <iconify-icon icon="mdi:share-variant-outline" aria-hidden="true"></iconify-icon>
</button>
```

React:

```tsx
import { Button, ButtonLink, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Button>Default</Button>
      <ButtonLink variant="gradient" href="/signup">Get started</ButtonLink>

      <Button variant="gradient" className="oc-accent--green">Green</Button>
      <Button variant="gradient" className="oc-accent--orange">Orange</Button>
      <Button variant="gradient" className="oc-accent--violet">Violet</Button>

      <div className="relative overflow-hidden d-flex align-items-start justify-center p-1">
        <img className="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="" aria-hidden="true" />
        <div className="relative d-flex flex-wrap align-items-center justify-center gap-0.5">
          <ButtonLink variant="glass" href="/docs">Read the docs</ButtonLink>
          <ButtonLink variant="glass" pill href="/video"><Webicon name="mdi:play-circle-outline" />Watch the video</ButtonLink>
        </div>
      </div>

      <Button pill><Webicon name="mdi:plus" />New project</Button>
      <Button variant="outline" pill>Book a demo</Button>
      <ButtonLink variant="gradient" pill href="/launch"><Webicon name="mdi:rocket-launch-outline" />Launch</ButtonLink>
      <Button variant="outline" icon pill aria-label="Share"><Webicon name="mdi:share-variant-outline" /></Button>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcWebicon } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcButton>Default</OcButton>
  <OcButton variant="gradient" href="/signup">Get started</OcButton>

  <OcButton variant="gradient" class="oc-accent--green">Green</OcButton>
  <OcButton variant="gradient" class="oc-accent--orange">Orange</OcButton>
  <OcButton variant="gradient" class="oc-accent--violet">Violet</OcButton>

  <div class="relative overflow-hidden d-flex align-items-start justify-center p-1">
    <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="" aria-hidden="true">
    <div class="relative d-flex flex-wrap align-items-center justify-center gap-0.5">
      <OcButton variant="glass" href="/docs">Read the docs</OcButton>
      <OcButton variant="glass" pill href="/video"><OcWebicon name="mdi:play-circle-outline" />Watch the video</OcButton>
    </div>
  </div>

  <OcButton pill><OcWebicon name="mdi:plus" />New project</OcButton>
  <OcButton variant="outline" pill>Book a demo</OcButton>
  <OcButton variant="gradient" pill href="/launch"><OcWebicon name="mdi:rocket-launch-outline" />Launch</OcButton>
  <OcButton variant="outline" icon pill aria-label="Share"><OcWebicon name="mdi:share-variant-outline" /></OcButton>
</template>
```

Blade:

```blade
<x-oc::button>Default</x-oc::button>
<x-oc::button variant="gradient" href="/signup">Get started</x-oc::button>

<x-oc::button variant="gradient" class="oc-accent--green">Green</x-oc::button>
<x-oc::button variant="gradient" class="oc-accent--orange">Orange</x-oc::button>
<x-oc::button variant="gradient" class="oc-accent--violet">Violet</x-oc::button>

<div class="relative overflow-hidden d-flex align-items-start justify-center p-1">
    <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="" aria-hidden="true">
    <div class="relative d-flex flex-wrap align-items-center justify-center gap-0.5">
        <x-oc::button variant="glass" href="/docs">Read the docs</x-oc::button>
        <x-oc::button variant="glass" href="/video" class="oc-btn--pill"><x-oc::webicon name="mdi:play-circle-outline" />Watch the video</x-oc::button>
    </div>
</div>

<x-oc::button class="oc-btn--pill"><x-oc::webicon name="mdi:plus" />New project</x-oc::button>
<x-oc::button variant="outline" class="oc-btn--pill">Book a demo</x-oc::button>
<x-oc::button variant="gradient" href="/launch" class="oc-btn--pill"><x-oc::webicon name="mdi:rocket-launch-outline" />Launch</x-oc::button>
<x-oc::button variant="outline" icon class="oc-btn--pill" aria-label="Share"><x-oc::webicon name="mdi:share-variant-outline" /></x-oc::button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ButtonShowcase extends Component
{
    public function newProject(): void
    {
        // …
    }

    public function render()
    {
        return view('livewire.button-showcase');
    }
}

{{-- resources/views/livewire/button-showcase.blade.php --}}
<div>
    <x-oc::button>Default</x-oc::button>
    <x-oc::button variant="gradient" href="/signup">Get started</x-oc::button>

    <x-oc::button variant="gradient" class="oc-accent--green">Green</x-oc::button>
    <x-oc::button variant="gradient" class="oc-accent--orange">Orange</x-oc::button>
    <x-oc::button variant="gradient" class="oc-accent--violet">Violet</x-oc::button>

    <div class="relative overflow-hidden d-flex align-items-start justify-center p-1">
        <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="" aria-hidden="true">
        <div class="relative d-flex flex-wrap align-items-center justify-center gap-0.5">
            <x-oc::button variant="glass" href="/docs">Read the docs</x-oc::button>
            <x-oc::button variant="glass" href="/video" class="oc-btn--pill"><x-oc::webicon name="mdi:play-circle-outline" />Watch the video</x-oc::button>
        </div>
    </div>

    <x-oc::button class="oc-btn--pill" wire:click="newProject"><x-oc::webicon name="mdi:plus" />New project</x-oc::button>
    <x-oc::button variant="outline" class="oc-btn--pill">Book a demo</x-oc::button>
    <x-oc::button variant="gradient" href="/launch" class="oc-btn--pill"><x-oc::webicon name="mdi:rocket-launch-outline" />Launch</x-oc::button>
    <x-oc::button variant="outline" icon class="oc-btn--pill" aria-label="Share"><x-oc::webicon name="mdi:share-variant-outline" /></x-oc::button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:play-circle-outline mdi:plus mdi:rocket-launch-outline mdi:share-variant-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <!-- gradient next to the flat default -->
    <button type="button" class="oc-btn">Default</button>
    <a class="oc-btn oc-btn--gradient" href="/signup">Get started</a>

    <!-- another accent on the button (or on a parent) -->
    <button type="button" class="oc-btn oc-btn--gradient oc-accent--green">Green</button>
    <button type="button" class="oc-btn oc-btn--gradient oc-accent--orange">Orange</button>
    <button type="button" class="oc-btn oc-btn--gradient oc-accent--violet">Violet</button>

    <!-- glass on a photo: it blurs what lies behind it -->
    <div class="relative overflow-hidden d-flex align-items-start justify-center p-1">
      <img class="absolute inset-0 w-full h-full object-cover" src="/img/blocks/auth-split-photo.webp" alt="" aria-hidden="true">
      <div class="relative d-flex flex-wrap align-items-center justify-center gap-0.5">
        <a class="oc-btn oc-btn--glass" href="/docs">Read the docs</a>
        <a class="oc-btn oc-btn--glass oc-btn--pill" href="/video">
          ${my_app.icons.webicon("mdi:play-circle-outline")}
          Watch the video
        </a>
      </div>
    </div>

    <!-- pill: round ends on any variant -->
    <button type="button" class="oc-btn oc-btn--pill">
      ${my_app.icons.webicon("mdi:plus")}
      New project
    </button>
    <button type="button" class="oc-btn oc-btn--pill oc-btn--outline">Book a demo</button>
    <a class="oc-btn oc-btn--pill oc-btn--gradient" href="/launch">
      ${my_app.icons.webicon("mdi:rocket-launch-outline")}
      Launch
    </a>
    <button type="button" class="oc-btn oc-btn--pill oc-btn--icon oc-btn--outline" aria-label="Share">
      ${my_app.icons.webicon("mdi:share-variant-outline")}
    </button>
    """
}
```

### Inline link button

`--inline` with `--link`: a button inside running text, with no button padding or height, in the size of the text around it. For an action ("reset", "sign in again") inside a sentence; a real link stays an `<a>`.

#### Button - inline

HTML:

```html
<p class="m-0 max-inline-size-lg">Your session expired. <button type="button" class="oc-btn oc-btn--link oc-btn--inline">Sign in again</button> to see the latest numbers, or <button type="button" class="oc-btn oc-btn--link oc-btn--inline">reset the counters</button>.</p>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

export function Example({ onSignIn, onReset }: { onSignIn: () => void; onReset: () => void }) {
  return (
    <p className="m-0 max-inline-size-lg">
      Your session expired. <Button variant="link" inline onClick={onSignIn}>Sign in again</Button> to see the latest numbers, or{" "}
      <Button variant="link" inline onClick={onReset}>reset the counters</Button>.
    </p>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ signIn: []; reset: [] }>()
</script>

<template>
  <p class="m-0 max-inline-size-lg">Your session expired. <OcButton variant="link" inline @click="emit('signIn')">Sign in again</OcButton> to see the latest numbers, or <OcButton variant="link" inline @click="emit('reset')">reset the counters</OcButton>.</p>
</template>
```

Blade:

```blade
<p class="m-0 max-inline-size-lg">Your session expired. <x-oc::button variant="link" inline href="/login">Sign in again</x-oc::button> to see the latest numbers, or <x-oc::button variant="link" inline>reset the counters</x-oc::button>.</p>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SessionExpired extends Component
{
    public function signIn()
    {
        return redirect()->route('login');
    }

    public function resetCounters(): void
    {
        // …
    }

    public function render()
    {
        return view('livewire.session-expired');
    }
}

{{-- resources/views/livewire/session-expired.blade.php --}}
<p class="m-0 max-inline-size-lg">Your session expired. <x-oc::button variant="link" inline href="/login">Sign in again</x-oc::button> to see the latest numbers, or <x-oc::button variant="link" inline wire:click="resetCounters">reset the counters</x-oc::button>.</p>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <p class="m-0 max-inline-size-lg">Your session expired. <button type="button" class="oc-btn oc-btn--link oc-btn--inline">Sign in again</button> to see the latest numbers, or <button type="button" class="oc-btn oc-btn--link oc-btn--inline">reset the counters</button>.</p>
    """
}
```

### Toggle button ("Show more")

`.oc-btn--toggle` turns a `<label>` with a checkbox into a button that swaps its text and reveals extra content, with CSS only. The same mechanism powers the "Show more" under long tables. Press the button: the second sentence appears and the label changes to Show less.

#### Button - toggle

HTML:

```html
<div class="oc-showmore">
  <p>This sentence is always visible.</p>
  <p class="oc-showmore__extra">This one appears after pressing the button.</p>
  <label class="oc-btn oc-btn--secondary oc-btn--toggle"><input type="checkbox"><span class="oc-btn-toggle__off">Show more</span><span class="oc-btn-toggle__on">Show less</span></label>
</div>
```

React:

```tsx
import { ShowMore } from "@birdycom/omniaui-react";

// CSS only: the checkbox in the toggle button shows the extra text
export function Example() {
  return (
    <ShowMore buttonVariant="secondary" extra={<p>This one appears after pressing the button.</p>}>
      <p>This sentence is always visible.</p>
    </ShowMore>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcShowMore } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- CSS only: the checkbox in the toggle button shows the extra text -->
  <OcShowMore button-variant="secondary">
    <p>This sentence is always visible.</p>
    <template #extra>
      <p>This one appears after pressing the button.</p>
    </template>
  </OcShowMore>
</template>
```

Blade:

```blade
{{-- CSS only: the checkbox in the toggle button shows the extra text --}}
<x-oc::show-more button-variant="secondary">
    <p>This sentence is always visible.</p>
    <x-slot:extra>
        <p>This one appears after pressing the button.</p>
    </x-slot:extra>
</x-oc::show-more>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShowMore extends Component
{
    public function render()
    {
        return view('livewire.show-more');
    }
}

{{-- resources/views/livewire/show-more.blade.php --}}
{{-- CSS only: the checkbox in the toggle button shows the extra text, no round trip to the server --}}
<div>
    <x-oc::show-more button-variant="secondary">
        <p>This sentence is always visible.</p>
        <x-slot:extra>
            <p>This one appears after pressing the button.</p>
        </x-slot:extra>
    </x-oc::show-more>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-showmore">
      <p>This sentence is always visible.</p>
      <p class="oc-showmore__extra">This one appears after pressing the button.</p>
      <label class="oc-btn oc-btn--secondary oc-btn--toggle"><input type="checkbox"><span class="oc-btn-toggle__off">Show more</span><span class="oc-btn-toggle__on">Show less</span></label>
    </div>
    """
}
```

### Button group

`.oc-btn-group` joins buttons into one control; see [Button group](./button-group.md) for more.

#### Button - group

HTML:

```html
<div class="oc-btn-group">
  <button type="button" class="oc-btn oc-btn--outline">Left</button>
  <button type="button" class="oc-btn oc-btn--outline">Center</button>
  <button type="button" class="oc-btn oc-btn--outline">Right</button>
</div>
```

React:

```tsx
import { Button, ButtonGroup } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <ButtonGroup label="Alignment">
      <Button variant="outline">Left</Button>
      <Button variant="outline">Center</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcButtonGroup } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcButtonGroup label="Alignment">
    <OcButton variant="outline">Left</OcButton>
    <OcButton variant="outline">Center</OcButton>
    <OcButton variant="outline">Right</OcButton>
  </OcButtonGroup>
</template>
```

Blade:

```blade
<x-oc::button-group label="Alignment">
    <x-oc::button variant="outline">Left</x-oc::button>
    <x-oc::button variant="outline">Center</x-oc::button>
    <x-oc::button variant="outline">Right</x-oc::button>
</x-oc::button-group>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AlignButtons extends Component
{
    public string $align = 'left';

    public function render()
    {
        return view('livewire.align-buttons');
    }
}

{{-- resources/views/livewire/align-buttons.blade.php --}}
<div>
    <x-oc::button-group label="Alignment">
        @foreach (['left' => 'Left', 'center' => 'Center', 'right' => 'Right'] as $value => $label)
            <x-oc::button :variant="$align === $value ? 'secondary' : 'outline'" wire:click="$set('align', '{{ $value }}')" :aria-pressed="$align === $value ? 'true' : 'false'">{{ $label }}</x-oc::button>
        @endforeach
    </x-oc::button-group>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-btn-group">
      <button type="button" class="oc-btn oc-btn--outline">Left</button>
      <button type="button" class="oc-btn oc-btn--outline">Center</button>
      <button type="button" class="oc-btn oc-btn--outline">Right</button>
    </div>
    """
}
```

### Icon props and `as`

Instead of putting a webicon in the label yourself, pass its name: `iconStart` before the label, `iconEnd` after it (a loading spinner takes the place of the start icon). `as` renders the button classes on another element or component: `as="a"` with an `href`, or your router link (React `as={Link}`, Vue `as` or `is`). The boolean `icon` still makes the square icon-only button. Blade: `icon-start`, `icon-end`, `as="a"`.

#### Button - icon props

HTML:

```html
<div class="d-flex flex-wrap gap-0.5 align-items-center">
  <button type="button" class="oc-btn">
    <iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon>
    New customer
  </button>
  <a class="oc-btn oc-btn--outline" tabindex="0">
    Next step
    <iconify-icon icon="mdi:arrow-right" aria-hidden="true"></iconify-icon>
  </a>
  <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="Print">
    <iconify-icon icon="mdi:printer-outline" aria-hidden="true"></iconify-icon>
  </button>
</div>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Button iconStart="mdi:plus">New customer</Button>
      <Button as="a" href="/onboarding/step-2" variant="outline" iconEnd="mdi:arrow-right">Next step</Button>
      <Button icon variant="outline" iconStart="mdi:printer-outline" aria-label="Print" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcButton icon-start="mdi:plus">New customer</OcButton>
  <OcButton as="a" href="/onboarding/step-2" variant="outline" icon-end="mdi:arrow-right">Next step</OcButton>
  <OcButton icon variant="outline" icon-start="mdi:printer-outline" aria-label="Print" />
</template>
```

Blade:

```blade
<x-oc::button icon-start="mdi:plus">New customer</x-oc::button>
<x-oc::button as="a" href="/onboarding/step-2" variant="outline" icon-end="mdi:arrow-right">Next step</x-oc::button>
<x-oc::button icon variant="outline" icon-start="mdi:printer-outline" aria-label="Print" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomerActions extends Component
{
    public function render()
    {
        return view('livewire.customer-actions');
    }
}

{{-- resources/views/livewire/customer-actions.blade.php --}}
<div>
    <x-oc::button icon-start="mdi:plus">New customer</x-oc::button>
    <x-oc::button as="a" href="/onboarding/step-2" variant="outline" icon-end="mdi:arrow-right">Next step</x-oc::button>
    <x-oc::button icon variant="outline" icon-start="mdi:printer-outline" aria-label="Print" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:arrow-right mdi:plus mdi:printer-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
      <button type="button" class="oc-btn">
        ${my_app.icons.webicon("mdi:plus")}
        New customer
      </button>
      <a class="oc-btn oc-btn--outline" tabindex="0">
        Next step
        ${my_app.icons.webicon("mdi:arrow-right")}
      </a>
      <button type="button" class="oc-btn oc-btn--icon oc-btn--outline" aria-label="Print">
        ${my_app.icons.webicon("mdi:printer-outline")}
      </button>
    </div>
    """
}
```

### Your own element: `asChild`

React `asChild` puts the button classes and props on your only child instead of rendering a `<button>`, the way shadcn/ui and Radix do: a router link, a `<label>` for a file input, a `<summary>`. Click handlers of both run (the child's first), classes are joined, the ref goes to the child; `disabled` and `loading` become `aria-disabled`, and `iconStart` / `iconEnd` are placed around the child's label. `as` keeps working and does the same with a tag or component name. Vue has no `asChild`: use `as` (or `is`) with a tag or a component such as `RouterLink`; other attributes such as `to` fall through. Blade: `as="a"`, `as="label"`, `as="summary"`.

#### Button - asChild

HTML:

```html
<div class="d-flex flex-wrap gap-0.5 align-items-center">
  <a class="oc-btn oc-btn--outline" tabindex="0">
    <iconify-icon icon="mdi:file-document-outline" aria-hidden="true"></iconify-icon>
    Invoices
  </a>
  <label class="oc-btn oc-btn--secondary">
    <iconify-icon icon="mdi:upload" aria-hidden="true"></iconify-icon>
    Upload file
    <input type="file" hidden>
  </label>
</div>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      {/* any element or router link: <Button asChild><Link to="/invoices">Invoices</Link></Button> */}
      <Button asChild variant="outline" iconStart="mdi:file-document-outline">
        <a href="/invoices">Invoices</a>
      </Button>
      <Button asChild variant="secondary" iconStart="mdi:upload">
        <label>Upload file<input type="file" hidden /></label>
      </Button>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- Vue: as (or is) with a tag or a component, e.g. :as="RouterLink" to="/invoices" -->
  <OcButton as="a" href="/invoices" variant="outline" icon-start="mdi:file-document-outline">Invoices</OcButton>
  <OcButton as="label" variant="secondary" icon-start="mdi:upload">Upload file<input type="file" hidden></OcButton>
</template>
```

Blade:

```blade
<x-oc::button as="a" href="/invoices" variant="outline" icon-start="mdi:file-document-outline">Invoices</x-oc::button>
<x-oc::button as="label" variant="secondary" icon-start="mdi:upload">Upload file<input type="file" hidden></x-oc::button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Livewire\WithFileUploads;

class InvoiceUpload extends Component
{
    use WithFileUploads;

    public $file;

    public function render()
    {
        return view('livewire.invoice-upload');
    }
}

{{-- resources/views/livewire/invoice-upload.blade.php --}}
<div>
    <x-oc::button as="a" href="/invoices" wire:navigate variant="outline" icon-start="mdi:file-document-outline">Invoices</x-oc::button>
    <x-oc::button as="label" variant="secondary" icon-start="mdi:upload">Upload file<input type="file" wire:model="file" hidden></x-oc::button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:file-document-outline mdi:upload --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
      <a class="oc-btn oc-btn--outline" tabindex="0">
        ${my_app.icons.webicon("mdi:file-document-outline")}
        Invoices
      </a>
      <label class="oc-btn oc-btn--secondary">
        ${my_app.icons.webicon("mdi:upload")}
        Upload file
        <input type="file" hidden>
      </label>
    </div>
    """
}
```

### Module colour

`module` sets `data-module` on the button, so the primary button takes a [module colour](./module-color.md) (flat, white text in light mode, dark text in dark mode). Inside a `data-module` wrapper every primary button follows without the prop; `soft-primary` and `link` follow too, the other variants keep their own look.

#### Button - module colour

HTML:

```html
<div class="d-flex flex-wrap gap-0.5 align-items-center">
  <button class="oc-btn" type="button" data-module="blue">Sales</button>
  <button class="oc-btn" type="button" data-module="green">Stock</button>
  <button class="oc-btn" type="button" data-module="orange">Planning</button>

  <!-- inside a module: soft-primary and link follow too, outline keeps its look -->
  <span data-module="teal" class="d-inline-flex gap-0.5">
    <button class="oc-btn oc-btn--soft-primary" type="button">Soft</button>
    <button class="oc-btn oc-btn--link" type="button">Link</button>
    <button class="oc-btn oc-btn--outline" type="button">Outline</button>
  </span>
</div>
```

React:

```tsx
import { Button, ButtonLink } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Button module="blue">Sales</Button>
      <Button module="green">Stock</Button>
      <ButtonLink module="orange" href="/planning">Planning</ButtonLink>
      <span data-module="teal">
        <Button variant="soft-primary">Soft</Button>
        <Button variant="link">Link</Button>
        <Button variant="outline">Outline</Button>
      </span>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcButton module="blue">Sales</OcButton>
  <OcButton module="green">Stock</OcButton>
  <OcButton module="orange" href="/planning">Planning</OcButton>
  <span data-module="teal">
    <OcButton variant="soft-primary">Soft</OcButton>
    <OcButton variant="link">Link</OcButton>
    <OcButton variant="outline">Outline</OcButton>
  </span>
</template>
```

Blade:

```blade
<x-oc::button module="blue">Sales</x-oc::button>
<x-oc::button module="green">Stock</x-oc::button>
<x-oc::button module="orange" href="/planning">Planning</x-oc::button>
<span data-module="teal">
    <x-oc::button variant="soft-primary">Soft</x-oc::button>
    <x-oc::button variant="link" href="/help">Link</x-oc::button>
    <x-oc::button variant="outline">Outline</x-oc::button>
</span>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StockActions extends Component
{
    public function save(): void
    {
        $this->dispatch('stock-saved');
    }

    public function render()
    {
        return view('livewire.stock-actions');
    }
}

{{-- resources/views/livewire/stock-actions.blade.php --}}
<div>
    <x-oc::button module="blue">Sales</x-oc::button>
    <x-oc::button module="green" wire:click="save" wire:loading.attr="aria-busy">Stock</x-oc::button>
    <x-oc::button module="orange" href="/planning">Planning</x-oc::button>
    <span data-module="teal">
        <x-oc::button variant="soft-primary">Soft</x-oc::button>
        <x-oc::button variant="link" href="/help">Link</x-oc::button>
        <x-oc::button variant="outline">Outline</x-oc::button>
    </span>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="d-flex flex-wrap gap-0.5 align-items-center">
      <button class="oc-btn" type="button" data-module="blue">Sales</button>
      <button class="oc-btn" type="button" data-module="green">Stock</button>
      <button class="oc-btn" type="button" data-module="orange">Planning</button>

      <!-- inside a module: soft-primary and link follow too, outline keeps its look -->
      <span data-module="teal" class="d-inline-flex gap-0.5">
        <button class="oc-btn oc-btn--soft-primary" type="button">Soft</button>
        <button class="oc-btn oc-btn--link" type="button">Link</button>
        <button class="oc-btn oc-btn--outline" type="button">Outline</button>
      </span>
    </div>
    """
}
```

### Floating icons

`float` (`.oc-btn--float`) lets small icons rise behind the label, fade out and drift a little: a quiet invitation on a Donate or Support button. `"hearts"` is the default; give a webicon name for another icon (`mdi:star` is built into the CSS; React, Vue and Blade turn any other registered webicon into the mask). The icons are a light tint of the label colour, behind the text, and only `transform` and `opacity` animate. With reduced motion they do not show.

#### Button - floating icons

HTML:

```html
<div class="d-flex flex-wrap gap-0.7 align-items-center">
  <button class="oc-btn oc-btn--float oc-btn--lg" type="button" data-module="pink" data-float-icon="mdi:heart">
    <span class="oc-btn-float" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    Donate
  </button>
  <button class="oc-btn oc-btn--float" type="button" data-float-icon="mdi:heart">
    <span class="oc-btn-float" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    Support us
  </button>
  <button class="oc-btn oc-btn--float" type="button" data-module="gold" data-float-icon="mdi:star">
    <span class="oc-btn-float" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    Add to favourites
  </button>
</div>

<!-- another icon: data-float-icon="mdi:star" is built in; for any other webicon set the mask yourself in your CSS -->
<style>
  .float-gift { --oc-btn-float-icon: url("data:image/svg+xml,..."); }
</style>
<button class="oc-btn oc-btn--float float-gift" type="button">...</button>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Button float="hearts" module="pink" size="lg">Donate</Button>
      <Button float="hearts">Support us</Button>
      <Button float="mdi:star" module="gold">Add to favourites</Button>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcButton float="hearts" module="pink" size="lg">Donate</OcButton>
  <OcButton float="hearts">Support us</OcButton>
  <OcButton float="mdi:star" module="gold">Add to favourites</OcButton>
</template>
```

Blade:

```blade
<x-oc::button float="hearts" module="pink" size="lg" href="/donate">Donate</x-oc::button>
<x-oc::button float="hearts">Support us</x-oc::button>
<x-oc::button float="mdi:star" module="gold">Add to favourites</x-oc::button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DonateButton extends Component
{
    public function donate(): void
    {
        $this->redirect('/donate');
    }

    public function render()
    {
        return view('livewire.donate-button');
    }
}

{{-- resources/views/livewire/donate-button.blade.php --}}
<div class="d-flex flex-wrap gap-0.7 align-items-center">
    <x-oc::button float="hearts" module="pink" size="lg" wire:click="donate">Donate</x-oc::button>
    <x-oc::button float="hearts">Support us</x-oc::button>
    <x-oc::button float="mdi:star" module="gold">Add to favourites</x-oc::button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="d-flex flex-wrap gap-0.7 align-items-center">
      <button class="oc-btn oc-btn--float oc-btn--lg" type="button" data-module="pink" data-float-icon="mdi:heart">
        <span class="oc-btn-float" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        Donate
      </button>
      <button class="oc-btn oc-btn--float" type="button" data-float-icon="mdi:heart">
        <span class="oc-btn-float" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        Support us
      </button>
      <button class="oc-btn oc-btn--float" type="button" data-module="gold" data-float-icon="mdi:star">
        <span class="oc-btn-float" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        Add to favourites
      </button>
    </div>

    <!-- another icon: data-float-icon="mdi:star" is built in; for any other webicon set the mask yourself in your CSS -->
    <style>
      .float-gift { --oc-btn-float-icon: url("data:image/svg+xml,..."); }
    </style>
    <button class="oc-btn oc-btn--float float-gift" type="button">...</button>
    """
}
```

### Theming tokens

Give every button of a site its own character without overriding classes. Set the tokens on `:root` or on a wrapper; unset, the buttons look exactly as above. `--oc-btn-radius` sets the corner (the sizes stay 2px smaller or larger), `--oc-btn-hover-mix` keeps that much of the primary on hover and mixes in `--oc-btn-hover-tint` (set `--oc-btn-hover-opacity: 1` with it), `--oc-btn-outline-mix` puts the label colour in the outline border and `--oc-btn-disabled-opacity` dims a disabled button. On a dark or coloured band, `inherit` (`.oc-btn--inherit`, with outline or ghost) makes the label, border and hover follow the text colour around it. Hover the buttons to compare.

#### Button - theming tokens

HTML:

```html
<style>
  :root {
    --oc-btn-radius: 2px;
    --oc-btn-hover-mix: 82%;              /* 82% primary, 18% tint on hover */
    --oc-btn-hover-tint: var(--oc-info);
    --oc-btn-hover-opacity: 1;
    --oc-btn-outline-mix: 55%;            /* outline border: 55% of the label colour */
    --oc-btn-disabled-opacity: 0.45;
  }
</style>

<button type="button" class="oc-btn">Save</button>
<button type="button" class="oc-btn oc-btn--outline">Cancel</button>
<button type="button" class="oc-btn" disabled="">Send</button>
<button type="button" class="oc-btn">Save</button>
<button type="button" class="oc-btn oc-btn--outline">Cancel</button>
<button type="button" class="oc-btn" disabled="">Send</button>

<!-- on a dark band: the button follows the text colour of the band -->
<div class="bg-foreground text-background">
  <button type="button" class="oc-btn oc-btn--outline oc-btn--inherit">Contact</button>
  <button type="button" class="oc-btn oc-btn--ghost oc-btn--inherit">Read more</button>
</div>
```

React:

```tsx
import { Button } from "@birdycom/omniaui-react";

// The tokens live in your CSS (or on :root), e.g. src/index.css:
// .brand-buttons {
//   --oc-btn-radius: 2px;
//   --oc-btn-hover-mix: 82%;
//   --oc-btn-hover-tint: var(--oc-info);
//   --oc-btn-hover-opacity: 1;
//   --oc-btn-outline-mix: 55%;
//   --oc-btn-disabled-opacity: 0.45;
// }

export function Example() {
  return (
    <>
      <div className="brand-buttons">
        <Button>Save</Button>
        <Button variant="outline">Cancel</Button>
        <Button disabled>Send</Button>
      </div>
      <div className="bg-foreground text-background">
        <Button variant="outline" inherit>Contact</Button>
        <Button variant="ghost" inherit>Read more</Button>
      </div>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="brand-buttons">
    <OcButton>Save</OcButton>
    <OcButton variant="outline">Cancel</OcButton>
    <OcButton disabled>Send</OcButton>
  </div>
  <div class="bg-foreground text-background">
    <OcButton variant="outline" inherit>Contact</OcButton>
    <OcButton variant="ghost" inherit>Read more</OcButton>
  </div>
</template>

<style>
/* or on :root for every button of the site */
.brand-buttons {
  --oc-btn-radius: 2px;
  --oc-btn-hover-mix: 82%;
  --oc-btn-hover-tint: var(--oc-info);
  --oc-btn-hover-opacity: 1;
  --oc-btn-outline-mix: 55%;
  --oc-btn-disabled-opacity: 0.45;
}
</style>
```

Blade:

```blade
{{-- the tokens live in your CSS, e.g. resources/css/app.css: :root { --oc-btn-radius: 2px; --oc-btn-hover-mix: 82%; ... } --}}
<x-oc::button>Save</x-oc::button>
<x-oc::button variant="outline">Cancel</x-oc::button>
<x-oc::button disabled>Send</x-oc::button>

<div class="bg-foreground text-background">
    <x-oc::button variant="outline" inherit>Contact</x-oc::button>
    <x-oc::button variant="ghost" inherit href="/about">Read more</x-oc::button>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactBand extends Component
{
    public function contact(): void
    {
        $this->redirect('/contact');
    }

    public function render()
    {
        return view('livewire.contact-band');
    }
}

{{-- resources/views/livewire/contact-band.blade.php --}}
<div>
    <x-oc::button>Save</x-oc::button>
    <x-oc::button variant="outline">Cancel</x-oc::button>
    <x-oc::button disabled>Send</x-oc::button>

    <x-oc::button>Save</x-oc::button>
    <x-oc::button variant="outline">Cancel</x-oc::button>
    <x-oc::button disabled>Send</x-oc::button>

    <div class="bg-foreground text-background">
        <x-oc::button variant="outline" inherit wire:click="contact">Contact</x-oc::button>
        <x-oc::button variant="ghost" inherit href="/about">Read more</x-oc::button>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <style>
      :root {
        --oc-btn-radius: 2px;
        --oc-btn-hover-mix: 82%;              /* 82% primary, 18% tint on hover */
        --oc-btn-hover-tint: var(--oc-info);
        --oc-btn-hover-opacity: 1;
        --oc-btn-outline-mix: 55%;            /* outline border: 55% of the label colour */
        --oc-btn-disabled-opacity: 0.45;
      }
    </style>

    <button type="button" class="oc-btn">Save</button>
    <button type="button" class="oc-btn oc-btn--outline">Cancel</button>
    <button type="button" class="oc-btn" disabled="">Send</button>
    <button type="button" class="oc-btn">Save</button>
    <button type="button" class="oc-btn oc-btn--outline">Cancel</button>
    <button type="button" class="oc-btn" disabled="">Send</button>

    <!-- on a dark band: the button follows the text colour of the band -->
    <div class="bg-foreground text-background">
      <button type="button" class="oc-btn oc-btn--outline oc-btn--inherit">Contact</button>
      <button type="button" class="oc-btn oc-btn--ghost oc-btn--inherit">Read more</button>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-btn` | Base button in the primary color. |
| `.oc-btn--secondary` / `--outline` / `--ghost` / `--link` | Muted fill / border only / no frame / looks like a text link. |
| `.oc-btn--outline-destructive` | Red border and label: a delete button next to a primary one. At least 4.5:1 contrast in light and dark mode. |
| `.oc-btn--destructive` / `--success` | Danger and confirm actions. |
| `.oc-btn--gradient` | A calm shift inside one accent color (`--oc-accent-from`, a little of `--oc-accent-to`), in the normal button shape. The text color follows the fill, or set `--oc-btn-gradient-ink`. |
| `.oc-btn--glass` | The liquid glass of `.oc-glass-bar` (same `--oc-liquid-*` tokens) on a button: the secondary button next to a gradient button, on a photo or a coloured band. A thin contrast line (`--oc-liquid-line-strength`) keeps the edge visible on a plain or light background. |
| `.oc-btn--pill` | Round ends, on any button. |
| `.oc-btn--xs` / `--sm` / `--lg` | Sizes around the default. |
| `.oc-btn--inline` | With `--link`: a button inside running text, no padding or height, the size of the text. |
| `.oc-btn--icon` | Square button for one icon; give it an `aria-label`. |
| `<iconify-icon>` / `<svg>` inside | A webicon before or after the label, sized to the text (1.15em). |
| `iconStart` / `iconEnd` (Blade `icon-start` / `icon-end`) | A webicon name before or after the label (React also takes a node; Vue also the slots `icon-start` / `icon-end`). On `Button` and `ButtonLink`. |
| `as` (Vue also `is`) | Render the button classes on another element or component: `as="a"` with `href`, a router link. `disabled` and `loading` then set `aria-disabled`. |
| `.oc-btn--soft` | 0.19.0: neutral soft surface, a calm vertical gradient (white-2 to mistblue-20, dark: black-40 to black-20) through `light-dark()`. In colour with a tone class next to it (`.oc-btn--soft-success` …, prop `tone`), `data-module` or the variable `--oc-btn-tone`; own ends: `--oc-btn-soft-from` / `--oc-btn-soft-to`. |
| `.oc-btn--soft-primary` / `-success` / `-warning` / `-destructive` / `-info` | Tinted surface in a tone: row actions (edit, view, archive, delete, load) and quiet actions. |
| `.oc-btn--plain` | Only the icon: no surface or padding, muted, the primary color on hover and with `aria-expanded="true"`. |
| `aria-busy="true"` | Loading: a spinner before the label (replaces a leading icon), not clickable. React, Vue and Blade: `loading`. |
| `.oc-btn--toggle` | On a `<label>` with a checkbox: `.oc-btn-toggle__off` / `__on` swap the text. |
| `.oc-btn-group` | Joins buttons side by side. |
| `disabled` / `aria-disabled="true"` | Dimmed (`--oc-btn-disabled-opacity`, default 0.5) and not clickable. |
| `.oc-btn--inherit` (prop `inherit`) | With `--outline` or `--ghost` on a dark or coloured band: label, border and hover follow the text colour around it. |
| `--oc-btn-radius` | Corner of every button; default `var(--oc-radius)`. `--xs` / `--sm` are 2px smaller, `--lg` 2px larger. |
| `--oc-btn-hover-mix` / `--oc-btn-hover-tint` / `--oc-btn-hover-opacity` | Hover of the filled button: how much of the primary (or module colour) stays (default 100%), the colour mixed in (default `var(--oc-foreground)`) and the hover opacity (default 0.9; set 1 with a mix). |
| `--oc-btn-outline-mix` | Share of the label colour in the outline border (default 0%, the plain `--oc-border`; 55% with `--inherit`). |

### Which buttons OmniaUI itself uses

These docs, the blocks and the components use the same classes; pick the same variant for the same job.

| Class | Description |
| --- | --- |
| `.oc-btn` | Primary action: block call-to-actions (hero, pricing, sign in), modal confirm. |
| `.oc-btn--secondary` | Quiet action: "Show more / Show less" toggles. |
| `.oc-btn--outline` | Triggers that open something: dropdown and popover buttons, "Open modal". |
| `.oc-btn--gradient` + `.oc-btn--glass` | Landing pages: hero primary and secondary. |
| `.oc-btn--ghost` | Toolbar and icon actions without a frame (close buttons, pagination arrows). |
| `.oc-btn--destructive` / `--success` | Confirm dialogs (delete / save). |
| `.oc-btn--soft-*` + `--icon --sm` | Action column of data tables (edit, view, delete). |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Button } from "@birdycom/omniaui-react";
<Button />
<!-- Vue -->
import { OcButton } from "@birdycom/omniaui-vue";
<OcButton />
<!-- Laravel Blade -->
<x-oc::button />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/button.json` (also in the npm package).

### React

#### `<Button>`

`<button class="oc-btn oc-btn--{variant} oc-btn--{size}">`. With `as` it renders that element or component instead (`as="a" href=…`, `as={Link} to=…`); disabled/loading then become `aria-disabled`. `asChild` (0.17.2) merges the button classes and props into your only child instead (Radix-style).

| Prop | Type | Description |
| --- | --- | --- |
| `asChild` | `boolean` | 0.17.2: put the button classes and props on your only child instead of a `<button>` (`<Button asChild><Link to="/x">Open</Link></Button>`). Handlers are chained, classes joined; disabled/loading become `aria-disabled` on a non-button child. `as` keeps working. |
| `variant` | `ButtonVariant` | Visual variant (`default` = primary). 0.19.0: `soft`, a calm vertical gradient for light and dark mode. 0.19.7: `outline-destructive`, an outlined red button. |
| `size` | `ButtonSize` | `md` is the default size and adds no class. |
| `tone` | `ButtonTone` | 0.19.0: with variant="soft": the colour of the gradient (`.oc-btn--soft-{tone}`). Omnia colour families: `module`; your own colour: the variable `--oc-btn-tone`. |
| `icon` | `boolean` | Square icon-only button. |
| `pill` | `boolean` | Fully rounded pill shape. |
| `inline` | `boolean` | Inside running text (with variant="link"): no padding or height, the size of the text around it. |
| `inherit` | `boolean` | 0.17.1: with variant="outline" or "ghost" on a dark or coloured band: the label, border and hover follow the text colour around it. |
| `module` | `string` | 0.17.0: module colour (`data-module`): blue, green, purple, gold, cyan, pink, red, orange, teal, slate, or your own name. |
| `float` | `"hearts" \| (string & {})` | 0.17.0: small icons rise behind the label (`.oc-btn--float`), e.g. on a Donate button. `"hearts"` (default heart) or a webicon name (`"mdi:star"`; any other registered webicon works too). No animation with prefers-reduced-motion. |
| `loading` | `boolean` | Busy: a spinner replaces the leading icon and the button cannot be clicked (`aria-busy`). |
| `iconStart` | `ReactNode` | Icon before the label: a webicon name (`"mdi:plus"`) or any node. A `loading` spinner takes its place. |
| `iconEnd` | `ReactNode` | Icon after the label: a webicon name (`"mdi:arrow-right"`) or any node. |

Also accepts the attributes of `ButtonHTMLAttributes<HTMLButtonElement>`.

### Vue

#### `<OcButton>`

Button. Renders <a> when `href` is set, otherwise <button>; `as` (or `is`) renders another tag or component with the button classes ('a', 'span', RouterLink …; disabled/loading then become aria-disabled, other attributes such as `to` fall through). iconStart / iconEnd: webicon names before / after the label (or slots `icon-start` / `icon-end`). Classes: .oc-btn + --secondary/--outline/--ghost/--link/--destructive/--success/--gradient/--glass/--neon, --soft (0.19.0: calm vertical gradient, light and dark; tone = its colour, or module / --oc-btn-tone), --soft-primary/-success/-warning/-destructive/-info (row actions), --plain (icon only, no surface), --xs/--sm/--lg, --icon, --pill, --inline (link button inside running text). `loading` sets aria-busy (spinner). inherit (0.17.1): with outline/ghost on a dark or coloured band, label, border and hover follow the text colour around it. module (0.17.0): data-module (blue, green, purple, gold, cyan, pink, red, orange, teal, slate, or your own name). float (0.17.0): small icons rise behind the label (.oc-btn--float): 'hearts' or a webicon name ('mdi:star', any registered one).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `\| 'default' \| 'secondary' \| 'outline' \| 'outline-destructive' \| 'ghost' \| 'link' \| 'destructive' \| 'success' \| 'gradient' \| 'glass' \| 'neon' \| 'soft' \| 'soft-primary' \| 'soft-success' \| 'soft-warning' \| 'soft-destructive' \| 'soft-info' \| 'plain'` | `'default'` |  |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `tone` | `'primary' \| 'success' \| 'warning' \| 'destructive' \| 'info'` | — | 0.19.0: with variant 'soft': colour of the gradient (.oc-btn--soft-{tone}). Own colour: the variable --oc-btn-tone. |
| `icon` | `boolean` | — |  |
| `pill` | `boolean` | — |  |
| `inline` | `boolean` | — |  |
| `inherit` | `boolean` | — | 0.17.1: outline/ghost on a dark or coloured band follows the text colour around it (.oc-btn--inherit). |
| `loading` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `href` | `string` | — |  |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` |  |
| `as` | `string \| Component` | — | Tag or component to render instead of <a>/<button>. |
| `is` | `string \| Component` | — | Same as `as`. |
| `iconStart` | `string` | — |  |
| `iconEnd` | `string` | — |  |
| `module` | `string` | — | Module colour: data-module on the button. |
| `float` | `string` | — | Rising icons behind the label: 'hearts' or a webicon name. |

| Slot |
| --- |
| `icon-start` |
| `default` |
| `icon-end` |

### Blade

#### `<x-oc::button>`

| Prop | Default |
| --- | --- |
| `variant` | `'primary'` |
| `size` | `null` |
| `tone` | `null` |
| `icon` | `false` |
| `href` | `null` |
| `type` | `'button'` |
| `inline` | `false` |
| `inherit` | `false` |
| `loading` | `false` |
| `iconStart` | `null` |
| `iconEnd` | `null` |
| `as` | `null` |
| `module` | `null` |
| `float` | `null` |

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
| `packages/ui/snippets/button.html` | Copy-paste markup |
| `packages/react/src/components/Button.tsx` / `packages/vue/src/components/OcButton.vue` | Wrappers |
| `resources/views/components/button.blade.php` | Laravel: `<x-oc::button>` |
