# Tooltip

Source: https://omniaui.eu/ui/components/tooltip (version 0.19.11)

A short hint that appears next to an element (above by default) on hover and on keyboard focus. The text comes from the `data-tooltip` attribute and CSS draws it; no JavaScript. Keep it short and never put essential information only in a tooltip (touch screens have no hover). For richer content, use a [hover card](./hover-card.md) or a [popover](./popover.md). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/tooltip.html`.

#### Tooltip

HTML:

```html
<span class="oc-tooltip" data-tooltip="Saved to your library">
  <button class="oc-btn oc-btn--outline" type="button">Hover or focus me</button>
</span>
```

React:

```tsx
<Tooltip content="Saved to your library">
  <Button variant="outline">Hover or focus me</Button>
</Tooltip>
```

Vue:

```vue
<OcTooltip text="Saved to your library">
  <OcButton variant="outline">Hover or focus me</OcButton>
</OcTooltip>
```

Blade:

```blade
<x-oc::tooltip text="Saved to your library">
    <x-oc::button variant="outline">Hover or focus me</x-oc::button>
</x-oc::tooltip>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SaveToLibrary extends Component
{
    public bool $saved = true;

    public function render()
    {
        return view('livewire.save-to-library');
    }
}

{{-- resources/views/livewire/save-to-library.blade.php --}}
<div>
    <x-oc::tooltip :text="$saved ? 'Saved to your library' : 'Not saved yet'">
        <x-oc::button variant="outline">Hover or focus me</x-oc::button>
    </x-oc::tooltip>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-tooltip" data-tooltip="Saved to your library">
      <button class="oc-btn oc-btn--outline" type="button">Hover or focus me</button>
    </span>
    """
}
```

### Icon buttons

The most common use: explain an icon-only button. The button keeps its own `aria-label` for screen readers.

#### Tooltip - icon buttons

HTML:

```html
<span class="oc-tooltip" data-tooltip="Edit"><button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="Edit"><span class="font-1.2" aria-hidden="true">✎</span></button></span>
<span class="oc-tooltip" data-tooltip="Duplicate"><button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="Duplicate"><span class="font-1.2" aria-hidden="true">⧉</span></button></span>
<span class="oc-tooltip" data-tooltip="Delete"><button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="Delete"><span class="font-1.2" aria-hidden="true">🗑</span></button></span>
```

React:

```tsx
<Tooltip content="Edit"><Button variant="ghost" icon aria-label="Edit"><Webicon name="mdi:pencil-outline" /></Button></Tooltip>
<Tooltip content="Duplicate"><Button variant="ghost" icon aria-label="Duplicate"><Webicon name="mdi:content-copy" /></Button></Tooltip>
<Tooltip content="Delete"><Button variant="ghost" icon aria-label="Delete"><Webicon name="mdi:delete-outline" /></Button></Tooltip>
```

Vue:

```vue
<OcTooltip text="Edit"><OcButton variant="ghost" icon aria-label="Edit"><OcWebicon name="mdi:pencil-outline" /></OcButton></OcTooltip>
<OcTooltip text="Duplicate"><OcButton variant="ghost" icon aria-label="Duplicate"><OcWebicon name="mdi:content-copy" /></OcButton></OcTooltip>
<OcTooltip text="Delete"><OcButton variant="ghost" icon aria-label="Delete"><OcWebicon name="mdi:delete-outline" /></OcButton></OcTooltip>
```

Blade:

```blade
<x-oc::tooltip text="Edit"><x-oc::button variant="ghost" icon aria-label="Edit"><x-oc::webicon name="mdi:pencil-outline" /></x-oc::button></x-oc::tooltip>
<x-oc::tooltip text="Duplicate"><x-oc::button variant="ghost" icon aria-label="Duplicate"><x-oc::webicon name="mdi:content-copy" /></x-oc::button></x-oc::tooltip>
<x-oc::tooltip text="Delete"><x-oc::button variant="ghost" icon aria-label="Delete"><x-oc::webicon name="mdi:delete-outline" /></x-oc::button></x-oc::tooltip>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RowActions extends Component
{
    public int $invoice = 1;

    public function edit(): void
    {
        $this->redirect('/invoices/'.$this->invoice.'/edit', navigate: true);
    }

    public function duplicate(): void
    {
        // copy the invoice
    }

    public function delete(): void
    {
        // delete the invoice
    }

    public function render()
    {
        return view('livewire.row-actions');
    }
}

{{-- resources/views/livewire/row-actions.blade.php --}}
<div>
    <x-oc::tooltip text="Edit"><x-oc::button variant="ghost" icon aria-label="Edit" wire:click="edit"><x-oc::webicon name="mdi:pencil-outline" /></x-oc::button></x-oc::tooltip>
    <x-oc::tooltip text="Duplicate"><x-oc::button variant="ghost" icon aria-label="Duplicate" wire:click="duplicate"><x-oc::webicon name="mdi:content-copy" /></x-oc::button></x-oc::tooltip>
    <x-oc::tooltip text="Delete"><x-oc::button variant="ghost" icon aria-label="Delete" wire:click="delete" wire:confirm="Delete this invoice?"><x-oc::webicon name="mdi:delete-outline" /></x-oc::button></x-oc::tooltip>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-tooltip" data-tooltip="Edit"><button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="Edit"><span class="font-1.2" aria-hidden="true">✎</span></button></span>
    <span class="oc-tooltip" data-tooltip="Duplicate"><button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="Duplicate"><span class="font-1.2" aria-hidden="true">⧉</span></button></span>
    <span class="oc-tooltip" data-tooltip="Delete"><button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="Delete"><span class="font-1.2" aria-hidden="true">🗑</span></button></span>
    """
}
```

### On the element itself

No wrapping `<span>`: the tooltip classes go straight onto the button or link, so it keeps its place in a flex row, a button group or a router link. React `asChild` and Vue `as-child` merge `oc-tooltip`, `data-tooltip` and the hover handlers into the only child (rich content is appended inside it); Blade `as="button"` or `as="a"` renders that element itself. In plain HTML put `class="oc-tooltip"` and `data-tooltip` on the element. The element must be able to hold a `::after` (not an `<input>` or `<img>`). A collapsed sidebar no longer cuts off the side tooltips in browsers without anchor positioning.

#### Tooltip - on the element

HTML:

```html
<div class="oc-btn-group">
  <button class="oc-btn oc-btn--outline oc-btn--icon oc-tooltip oc-tooltip--bottom" type="button" data-tooltip="Previous customer" aria-label="Previous customer"><span aria-hidden="true">←</span></button>
  <button class="oc-btn oc-btn--outline oc-tooltip oc-tooltip--bottom" type="button" data-tooltip="info@company1.example">Customer 1</button>
  <button class="oc-btn oc-btn--outline oc-btn--icon oc-tooltip oc-tooltip--bottom" type="button" data-tooltip="Next customer" aria-label="Next customer"><span aria-hidden="true">→</span></button>
</div>
```

React:

```tsx
import { Button, Tooltip, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="oc-btn-group">
      <Tooltip content="Previous customer" side="bottom" asChild>
        <Button variant="outline" icon aria-label="Previous customer"><Webicon name="mdi:arrow-left" /></Button>
      </Tooltip>
      <Tooltip content="info@company1.example" side="bottom" asChild>
        <Button variant="outline">Customer 1</Button>
      </Tooltip>
      <Tooltip content="Next customer" side="bottom" asChild>
        <Button variant="outline" icon aria-label="Next customer"><Webicon name="mdi:arrow-right" /></Button>
      </Tooltip>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcTooltip, OcWebicon } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="oc-btn-group">
    <OcTooltip text="Previous customer" side="bottom" as-child>
      <OcButton variant="outline" icon aria-label="Previous customer"><OcWebicon name="mdi:arrow-left" /></OcButton>
    </OcTooltip>
    <OcTooltip text="info@company1.example" side="bottom" as-child>
      <OcButton variant="outline">Customer 1</OcButton>
    </OcTooltip>
    <OcTooltip text="Next customer" side="bottom" as-child>
      <OcButton variant="outline" icon aria-label="Next customer"><OcWebicon name="mdi:arrow-right" /></OcButton>
    </OcTooltip>
  </div>
</template>
```

Blade:

```blade
<div class="oc-btn-group">
    <x-oc::tooltip as="button" type="button" class="oc-btn oc-btn--outline oc-btn--icon" side="bottom" text="Previous customer" aria-label="Previous customer"><x-oc::webicon name="mdi:arrow-left" /></x-oc::tooltip>
    <x-oc::tooltip as="button" type="button" class="oc-btn oc-btn--outline" side="bottom" text="info@company1.example">Customer 1</x-oc::tooltip>
    <x-oc::tooltip as="button" type="button" class="oc-btn oc-btn--outline oc-btn--icon" side="bottom" text="Next customer" aria-label="Next customer"><x-oc::webicon name="mdi:arrow-right" /></x-oc::tooltip>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomerStepper extends Component
{
    public int $customer = 1;

    public function previous(): void
    {
        $this->customer = max(1, $this->customer - 1);
    }

    public function next(): void
    {
        $this->customer++;
    }

    public function render()
    {
        return view('livewire.customer-stepper');
    }
}

{{-- resources/views/livewire/customer-stepper.blade.php --}}
<div class="oc-btn-group">
    <x-oc::tooltip as="button" type="button" class="oc-btn oc-btn--outline oc-btn--icon" side="bottom" text="Previous customer" aria-label="Previous customer" wire:click="previous"><x-oc::webicon name="mdi:arrow-left" /></x-oc::tooltip>
    <x-oc::tooltip as="button" type="button" class="oc-btn oc-btn--outline" side="bottom" text="info@company{{ $customer }}.example">Customer {{ $customer }}</x-oc::tooltip>
    <x-oc::tooltip as="button" type="button" class="oc-btn oc-btn--outline oc-btn--icon" side="bottom" text="Next customer" aria-label="Next customer" wire:click="next"><x-oc::webicon name="mdi:arrow-right" /></x-oc::tooltip>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-btn-group">
      <button class="oc-btn oc-btn--outline oc-btn--icon oc-tooltip oc-tooltip--bottom" type="button" data-tooltip="Previous customer" aria-label="Previous customer"><span aria-hidden="true">←</span></button>
      <button class="oc-btn oc-btn--outline oc-tooltip oc-tooltip--bottom" type="button" data-tooltip="info@company1.example">Customer 1</button>
      <button class="oc-btn oc-btn--outline oc-btn--icon oc-tooltip oc-tooltip--bottom" type="button" data-tooltip="Next customer" aria-label="Next customer"><span aria-hidden="true">→</span></button>
    </div>
    """
}
```

### Multiline

Add `.oc-tooltip--multiline` and every line break in `data-tooltip` (`&#10;` in HTML, `\n` in JavaScript) starts a new line.

#### Tooltip - multiline

HTML:

```html
<div class="pt-8">
  <span class="oc-tooltip oc-tooltip--multiline" data-tooltip="Autosave is on
Last saved 2 minutes ago
Ctrl S saves now">
    <button class="oc-btn oc-btn--outline" type="button">Save status</button>
  </span>
</div>
```

React:

```tsx
<div className="pt-8">
  <Tooltip multiline content={"Autosave is on\nLast saved 2 minutes ago\nCtrl S saves now"}>
    <Button variant="outline">Save status</Button>
  </Tooltip>
</div>
```

Vue:

```vue
<div class="pt-8">
  <OcTooltip multiline :text="'Autosave is on\nLast saved 2 minutes ago\nCtrl S saves now'">
    <OcButton variant="outline">Save status</OcButton>
  </OcTooltip>
</div>
```

Blade:

```blade
<div class="pt-8">
    <x-oc::tooltip multiline :text="implode(PHP_EOL, ['Autosave is on', 'Last saved 2 minutes ago', 'Ctrl S saves now'])">
        <x-oc::button variant="outline">Save status</x-oc::button>
    </x-oc::tooltip>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SaveStatus extends Component
{
    public bool $autosave = true;

    public string $lastSaved = '2 minutes ago';

    public function status(): string
    {
        return implode(PHP_EOL, [
            $this->autosave ? 'Autosave is on' : 'Autosave is off',
            'Last saved '.$this->lastSaved,
            'Ctrl S saves now',
        ]);
    }

    public function render()
    {
        return view('livewire.save-status');
    }
}

{{-- resources/views/livewire/save-status.blade.php --}}
<div class="pt-8">
    <x-oc::tooltip multiline :text="$this->status()">
        <x-oc::button variant="outline">Save status</x-oc::button>
    </x-oc::tooltip>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="pt-8">
      <span class="oc-tooltip oc-tooltip--multiline" data-tooltip="Autosave is on
    Last saved 2 minutes ago
    Ctrl S saves now">
        <button class="oc-btn oc-btn--outline" type="button">Save status</button>
      </span>
    </div>
    """
}
```

### With a title

For a title above the lines, put a `.oc-tooltip__content` inside the tooltip instead of `data-tooltip`, with a `.oc-tooltip__title`: a little larger, bold and always starting with a capital (`::first-letter`). A pseudo-element cannot style its own first line, so this needs a real element. The OmniaCSS [color palettes](https://omniacss.eu/docs/colors/palettes) use it for the color models of every swatch.

#### Tooltip - with a title

HTML:

```html
<div class="pt-8">
  <span class="oc-tooltip">
    <button class="oc-btn oc-btn--outline" type="button">Red: color values</button>
    <span class="oc-tooltip__content" role="tooltip"><span class="oc-tooltip__title">red</span>HEX: #FF0000
RGB: 255 0 0
HSL: 0deg 100% 50%
OKLCH: 62.80% 0.2577 29.23deg
OKLAB: 62.80% 0.2249 0.1258</span>
  </span>
</div>
```

React:

```tsx
<div className="pt-8">
  <Tooltip heading="red" content={"HEX: #FF0000\nRGB: 255 0 0\nHSL: 0deg 100% 50%\nOKLCH: 62.80% 0.2577 29.23deg\nOKLAB: 62.80% 0.2249 0.1258"}>
    <Button variant="outline">Red: color values</Button>
  </Tooltip>
</div>
```

Vue:

```vue
<div class="pt-8">
  <OcTooltip heading="red" :text="'HEX: #FF0000\nRGB: 255 0 0\nHSL: 0deg 100% 50%\nOKLCH: 62.80% 0.2577 29.23deg\nOKLAB: 62.80% 0.2249 0.1258'">
    <OcButton variant="outline">Red: color values</OcButton>
  </OcTooltip>
</div>
```

Blade:

```blade
<div class="pt-8">
    <x-oc::tooltip heading="red" :text="implode(PHP_EOL, ['HEX: #FF0000', 'RGB: 255 0 0', 'HSL: 0deg 100% 50%', 'OKLCH: 62.80% 0.2577 29.23deg', 'OKLAB: 62.80% 0.2249 0.1258'])">
        <x-oc::button variant="outline">Red: color values</x-oc::button>
    </x-oc::tooltip>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ColorValues extends Component
{
    public string $name = 'red';

    /** @var array<string, string> */
    public array $values = [
        'HEX' => '#FF0000',
        'RGB' => '255 0 0',
        'HSL' => '0deg 100% 50%',
        'OKLCH' => '62.80% 0.2577 29.23deg',
        'OKLAB' => '62.80% 0.2249 0.1258',
    ];

    public function lines(): string
    {
        return collect($this->values)->map(fn ($value, $space) => "{$space}: {$value}")->implode(PHP_EOL);
    }

    public function render()
    {
        return view('livewire.color-values');
    }
}

{{-- resources/views/livewire/color-values.blade.php --}}
<div class="pt-8">
    <x-oc::tooltip :heading="$name" :text="$this->lines()">
        <x-oc::button variant="outline">{{ ucfirst($name) }}: color values</x-oc::button>
    </x-oc::tooltip>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="pt-8">
      <span class="oc-tooltip">
        <button class="oc-btn oc-btn--outline" type="button">Red: color values</button>
        <span class="oc-tooltip__content" role="tooltip"><span class="oc-tooltip__title">red</span>HEX: #FF0000
    RGB: 255 0 0
    HSL: 0deg 100% 50%
    OKLCH: 62.80% 0.2577 29.23deg
    OKLAB: 62.80% 0.2249 0.1258</span>
      </span>
    </div>
    """
}
```

### Rich content, delay and open state

Content can be markup now: pass a node as `content` in React, use the `#content` slot in Vue or `<x-slot:content>` in Blade. It renders a `.oc-tooltip__content` with `role="tooltip"`, linked to the wrapper with `aria-describedby`. `TooltipProvider` (`OcTooltipProvider`) sets a delay for every tooltip inside it through `--oc-tooltip-delay`; `delayDuration` on one tooltip overrides it (Blade `delay`). For a controlled tooltip pass `open` + `onOpenChange` (Vue `v-model:open`): `.is-open` shows it without hover, `.is-closed` keeps it hidden. Hover the button: the tooltip waits 400 ms.

#### Tooltip - rich content

HTML:

```html
<div class="pt-8">
  <span class="oc-tooltip-provider oc-tooltip-provider--delay-400">
    <span class="oc-tooltip" aria-describedby="oc-tooltip-rich">
      <button class="oc-btn oc-btn--outline" type="button">Invoice 2026-014</button>
      <span class="oc-tooltip__content" role="tooltip" id="oc-tooltip-rich"><span class="oc-tooltip__title">Customer 1</span>Due <strong>today</strong>, 1.250,00 EUR</span>
    </span>
  </span>
</div>
```

React:

```tsx
import { Button, Tooltip, TooltipProvider } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="pt-8">
      <TooltipProvider delayDuration={400}>
        <Tooltip heading="Customer 1" content={<>Due <strong>today</strong>, 1.250,00 EUR</>}>
          <Button variant="outline">Invoice 2026-014</Button>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcTooltip, OcTooltipProvider } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="pt-8">
    <OcTooltipProvider :delay-duration="400">
      <OcTooltip heading="Customer 1">
        <OcButton variant="outline">Invoice 2026-014</OcButton>
        <template #content>Due <strong>today</strong>, 1.250,00 EUR</template>
      </OcTooltip>
    </OcTooltipProvider>
  </div>
</template>
```

Blade:

```blade
<div class="pt-8">
    <x-oc::tooltip heading="Customer 1" delay="400">
        <x-oc::button variant="outline">Invoice 2026-014</x-oc::button>
        <x-slot:content>Due <strong>today</strong>, 1.250,00 EUR</x-slot:content>
    </x-oc::tooltip>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceHint extends Component
{
    public string $customer = 'Customer 1';

    public string $amount = '1.250,00 EUR';

    public function render()
    {
        return view('livewire.invoice-hint');
    }
}

{{-- resources/views/livewire/invoice-hint.blade.php --}}
<div class="pt-8">
    <x-oc::tooltip :heading="$customer" delay="400">
        <x-oc::button variant="outline">Invoice 2026-014</x-oc::button>
        <x-slot:content>Due <strong>today</strong>, {{ $amount }}</x-slot:content>
    </x-oc::tooltip>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="pt-8">
      <span class="oc-tooltip-provider oc-tooltip-provider--delay-400">
        <span class="oc-tooltip" aria-describedby="oc-tooltip-rich">
          <button class="oc-btn oc-btn--outline" type="button">Invoice 2026-014</button>
          <span class="oc-tooltip__content" role="tooltip" id="oc-tooltip-rich"><span class="oc-tooltip__title">Customer 1</span>Due <strong>today</strong>, 1.250,00 EUR</span>
        </span>
      </span>
    </div>
    """
}
```

### Placement

The default side is top. `.oc-tooltip--bottom`, `--left` and `--right` pick another preferred side.

#### Tooltip - placement

HTML:

```html
<div class="contain-layout w-full flex flex-wrap gap-1 p-4 place-items-center">
  <span class="oc-tooltip" data-tooltip="Top (default)"><button class="oc-btn oc-btn--outline" type="button">Top</button></span>
  <span class="oc-tooltip oc-tooltip--bottom" data-tooltip="Bottom"><button class="oc-btn oc-btn--outline" type="button">Bottom</button></span>
  <span class="oc-tooltip oc-tooltip--left" data-tooltip="Left"><button class="oc-btn oc-btn--outline" type="button">Left</button></span>
  <span class="oc-tooltip oc-tooltip--right" data-tooltip="Right"><button class="oc-btn oc-btn--outline" type="button">Right</button></span>
</div>
```

React:

```tsx
<div className="contain-layout w-full flex flex-wrap gap-1 p-4 place-items-center">
  <Tooltip content="Top (default)"><Button variant="outline">Top</Button></Tooltip>
  <Tooltip side="bottom" content="Bottom"><Button variant="outline">Bottom</Button></Tooltip>
  <Tooltip side="left" content="Left"><Button variant="outline">Left</Button></Tooltip>
  <Tooltip side="right" content="Right"><Button variant="outline">Right</Button></Tooltip>
</div>
```

Vue:

```vue
<div class="contain-layout w-full flex flex-wrap gap-1 p-4 place-items-center">
  <OcTooltip text="Top (default)"><OcButton variant="outline">Top</OcButton></OcTooltip>
  <OcTooltip side="bottom" text="Bottom"><OcButton variant="outline">Bottom</OcButton></OcTooltip>
  <OcTooltip side="left" text="Left"><OcButton variant="outline">Left</OcButton></OcTooltip>
  <OcTooltip side="right" text="Right"><OcButton variant="outline">Right</OcButton></OcTooltip>
</div>
```

Blade:

```blade
<div class="contain-layout w-full flex flex-wrap gap-1 p-4 place-items-center">
    <x-oc::tooltip text="Top (default)"><x-oc::button variant="outline">Top</x-oc::button></x-oc::tooltip>
    <x-oc::tooltip side="bottom" text="Bottom"><x-oc::button variant="outline">Bottom</x-oc::button></x-oc::tooltip>
    <x-oc::tooltip side="left" text="Left"><x-oc::button variant="outline">Left</x-oc::button></x-oc::tooltip>
    <x-oc::tooltip side="right" text="Right"><x-oc::button variant="outline">Right</x-oc::button></x-oc::tooltip>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TooltipSides extends Component
{
    /** @var array<string, string> side => text */
    public array $sides = ['top' => 'Top (default)', 'bottom' => 'Bottom', 'left' => 'Left', 'right' => 'Right'];

    public function render()
    {
        return view('livewire.tooltip-sides');
    }
}

{{-- resources/views/livewire/tooltip-sides.blade.php --}}
<div class="contain-layout w-full flex flex-wrap gap-1 p-4 place-items-center">
    @foreach ($sides as $side => $text)
        <x-oc::tooltip :side="$side" :text="$text"><x-oc::button variant="outline">{{ ucfirst($side) }}</x-oc::button></x-oc::tooltip>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="contain-layout w-full flex flex-wrap gap-1 p-4 place-items-center">
      <span class="oc-tooltip" data-tooltip="Top (default)"><button class="oc-btn oc-btn--outline" type="button">Top</button></span>
      <span class="oc-tooltip oc-tooltip--bottom" data-tooltip="Bottom"><button class="oc-btn oc-btn--outline" type="button">Bottom</button></span>
      <span class="oc-tooltip oc-tooltip--left" data-tooltip="Left"><button class="oc-btn oc-btn--outline" type="button">Left</button></span>
      <span class="oc-tooltip oc-tooltip--right" data-tooltip="Right"><button class="oc-btn oc-btn--outline" type="button">Right</button></span>
    </div>
    """
}
```

### Automatic placement

With CSS anchor positioning the tooltip is anchored to its element (`position-area`) and moves to the side that has room (`position-try-fallbacks: flip-block, flip-inline`): at the top of the window it shows below, at the right edge on the left. It is `position: fixed`, so a scrolling table or sidebar does not cut it off. The frame below has `.contain-layout`, which makes it the area the tooltip has to fit in: hover the buttons in its corners. Browsers without anchor positioning show it on the preferred side.

Inside a scroll container other than the page itself (an app shell whose main area scrolls, like these docs), Chrome 156 picks the side as if that area were not scrolled. Put `.contain-layout` on the area that scrolls (or on a frame inside it): the tooltip then keeps its preferred side there and flips at that frame's edges.

#### Tooltip - automatic placement

HTML:

```html
<div class="contain-layout w-full h-12 flex flex-col justify-between p-2 border border-solid border-gray-50 rounded-lg">
  <div class="flex justify-between">
    <span class="oc-tooltip" data-tooltip="No room above: shown below"><button class="oc-btn oc-btn--outline" type="button">Top left</button></span>
    <span class="oc-tooltip oc-tooltip--right" data-tooltip="No room on the right: shown on the left"><button class="oc-btn oc-btn--outline" type="button">Top right</button></span>
  </div>
  <div class="flex justify-between">
    <span class="oc-tooltip oc-tooltip--bottom" data-tooltip="No room below: shown above"><button class="oc-btn oc-btn--outline" type="button">Bottom left</button></span>
    <span class="oc-tooltip oc-tooltip--left oc-tooltip--multiline" data-tooltip="Left is preferred
and there is room"><button class="oc-btn oc-btn--outline" type="button">Bottom right</button></span>
  </div>
</div>
```

React:

```tsx
<div className="contain-layout w-full h-12 flex flex-col justify-between p-2 border border-solid border-gray-50 rounded-lg">
  <div className="flex justify-between">
    <Tooltip content="No room above: shown below"><Button variant="outline">Top left</Button></Tooltip>
    <Tooltip side="right" content="No room on the right: shown on the left"><Button variant="outline">Top right</Button></Tooltip>
  </div>
  <div className="flex justify-between">
    <Tooltip side="bottom" content="No room below: shown above"><Button variant="outline">Bottom left</Button></Tooltip>
    <Tooltip side="left" multiline content={"Left is preferred\nand there is room"}><Button variant="outline">Bottom right</Button></Tooltip>
  </div>
</div>
```

Vue:

```vue
<div class="contain-layout w-full h-12 flex flex-col justify-between p-2 border border-solid border-gray-50 rounded-lg">
  <div class="flex justify-between">
    <OcTooltip text="No room above: shown below"><OcButton variant="outline">Top left</OcButton></OcTooltip>
    <OcTooltip side="right" text="No room on the right: shown on the left"><OcButton variant="outline">Top right</OcButton></OcTooltip>
  </div>
  <div class="flex justify-between">
    <OcTooltip side="bottom" text="No room below: shown above"><OcButton variant="outline">Bottom left</OcButton></OcTooltip>
    <OcTooltip side="left" multiline :text="'Left is preferred\nand there is room'"><OcButton variant="outline">Bottom right</OcButton></OcTooltip>
  </div>
</div>
```

Blade:

```blade
<div class="contain-layout w-full h-12 flex flex-col justify-between p-2 border border-solid border-gray-50 rounded-lg">
    <div class="flex justify-between">
        <x-oc::tooltip text="No room above: shown below"><x-oc::button variant="outline">Top left</x-oc::button></x-oc::tooltip>
        <x-oc::tooltip side="right" text="No room on the right: shown on the left"><x-oc::button variant="outline">Top right</x-oc::button></x-oc::tooltip>
    </div>
    <div class="flex justify-between">
        <x-oc::tooltip side="bottom" text="No room below: shown above"><x-oc::button variant="outline">Bottom left</x-oc::button></x-oc::tooltip>
        <x-oc::tooltip side="left" multiline :text="implode(PHP_EOL, ['Left is preferred', 'and there is room'])"><x-oc::button variant="outline">Bottom right</x-oc::button></x-oc::tooltip>
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TooltipCorners extends Component
{
    public function render()
    {
        return view('livewire.tooltip-corners');
    }
}

{{-- resources/views/livewire/tooltip-corners.blade.php --}}
<div class="contain-layout w-full h-12 flex flex-col justify-between p-2 border border-solid border-gray-50 rounded-lg">
    <div class="flex justify-between">
        <x-oc::tooltip text="No room above: shown below"><x-oc::button variant="outline">Top left</x-oc::button></x-oc::tooltip>
        <x-oc::tooltip side="right" text="No room on the right: shown on the left"><x-oc::button variant="outline">Top right</x-oc::button></x-oc::tooltip>
    </div>
    <div class="flex justify-between">
        <x-oc::tooltip side="bottom" text="No room below: shown above"><x-oc::button variant="outline">Bottom left</x-oc::button></x-oc::tooltip>
        <x-oc::tooltip side="left" multiline :text="implode(PHP_EOL, ['Left is preferred', 'and there is room'])"><x-oc::button variant="outline">Bottom right</x-oc::button></x-oc::tooltip>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="contain-layout w-full h-12 flex flex-col justify-between p-2 border border-solid border-gray-50 rounded-lg">
      <div class="flex justify-between">
        <span class="oc-tooltip" data-tooltip="No room above: shown below"><button class="oc-btn oc-btn--outline" type="button">Top left</button></span>
        <span class="oc-tooltip oc-tooltip--right" data-tooltip="No room on the right: shown on the left"><button class="oc-btn oc-btn--outline" type="button">Top right</button></span>
      </div>
      <div class="flex justify-between">
        <span class="oc-tooltip oc-tooltip--bottom" data-tooltip="No room below: shown above"><button class="oc-btn oc-btn--outline" type="button">Bottom left</button></span>
        <span class="oc-tooltip oc-tooltip--left oc-tooltip--multiline" data-tooltip="Left is preferred
    and there is room"><button class="oc-btn oc-btn--outline" type="button">Bottom right</button></span>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-tooltip` | Wrapper around the element that gets the hint. |
| `data-tooltip="…"` | The hint text, drawn next to the element on `:hover` and keyboard focus. A short text stays on one line; a long one wraps at 20rem, or at the width of a smaller screen. |
| `.oc-tooltip--bottom` / `--left` / `--right` | Preferred side instead of top. With anchor positioning the tooltip flips to the opposite side (then the other axis) when there is no room. |
| `.oc-tooltip--multiline` | Keeps the line breaks of `data-tooltip`: one line each, up to 20rem wide, left-aligned. |
| `.oc-tooltip__content` | Child element instead of `data-tooltip` (give it `role="tooltip"`): same bubble and placement, line breaks kept. |
| `.oc-tooltip__title` | Title line inside `.oc-tooltip__content`: 0.875rem, bold, first letter always a capital. |
| `--oc-tooltip-gap` | Space between the element and the tooltip (default `8px`). |
| `--oc-tooltip-delay` / `.oc-tooltip-provider` | Delay before the tooltip shows (0.17.0, default `0ms`); the provider is a `display: contents` wrapper that sets it for every tooltip inside. Styles in `parts/app-compound-overlays.css`. |
| `.is-open` / `.is-closed` | Controlled tooltip (0.17.0): shown without hover, or hidden also on hover. React `open` / `onOpenChange`, Vue `v-model:open`, Blade `:open="true\|false"`. |
| React `asChild` / Vue `as-child` / Blade `as` | 0.18.0: the tooltip on the element itself instead of a wrapping `<span>`. React and Vue merge the classes, `data-tooltip` and handlers into the only child and append rich content inside it; Blade `as` (`span`, `button`, `a`, `div`, `li`, `label`) renders that element, with your other attributes on it. |
| `aria-describedby` | Rich content (React node, Vue `#content`, Blade `<x-slot:content>`) gets an id; the wrapper points to it. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<Tooltip content="Saved to your library"><Button variant="outline">Hover me</Button></Tooltip>
<!-- Vue -->
<OcTooltip text="Saved to your library"><OcButton variant="outline">Hover me</OcButton></OcTooltip>
<!-- Laravel Blade -->
<x-oc::tooltip text="Saved to your library"><x-oc::button variant="outline">Hover me</x-oc::button></x-oc::tooltip>
<!-- Multiline: the multiline prop (React, Vue) or :multiline="true" (Blade) -->
<Tooltip content={"Autosave is on\nCtrl S saves now"} multiline><Button variant="outline">Save status</Button></Tooltip>
<!-- With a title: heading (React, Vue, Blade) renders .oc-tooltip__content and .oc-tooltip__title -->
<Tooltip heading="red" content={"HEX: #FF0000\nRGB: 255 0 0"}><Button variant="outline">Red</Button></Tooltip>
<!-- Preferred side: side="bottom" | "left" | "right" (React, Vue, Blade) -->
<OcTooltip text="Settings" side="right"><OcButton variant="ghost">⚙</OcButton></OcTooltip>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/tooltip.json` (also in the npm package).

### React

#### `<Tooltip>`

`<span class="oc-tooltip" data-tooltip>`: CSS-only tooltip around its children.

| Prop | Type | Description |
| --- | --- | --- |
| `content` _required_ | `ReactNode` | Tooltip text (`data-tooltip`); with `heading`, the lines under the title. A node (0.17.0) renders rich content: `.oc-tooltip__content[role=tooltip]`, linked with `aria-describedby`. |
| `multiline` | `boolean` | Keep the line breaks of `content` (`oc-tooltip--multiline`). |
| `heading` | `string` | Title above `content` (`.oc-tooltip__title`: larger, capital first letter); renders `.oc-tooltip__content`. |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | Preferred side (default top); with anchor positioning it moves to the other side when there is no room. |
| `open` | `boolean` | Controlled visibility (0.17.0): `true` shows it (`.is-open`), `false` keeps it hidden, also on hover (`.is-closed`). |
| `defaultOpen` | `boolean` | Visible on the first render (uncontrolled). |
| `onOpenChange` | `(open: boolean) => void` | Called when hover or keyboard focus shows or hides the tooltip. |
| `delayDuration` | `number` | Delay before showing, in ms (`--oc-tooltip-delay`; overrides the TooltipProvider). |
| `asChild` | `boolean` | 0.18.0: put the tooltip on the only child itself (a button, a link) instead of a wrapping `<span>`: it gets `oc-tooltip` and `data-tooltip` (rich content is appended inside it). The child must be able to hold a `::after` (not an `<input>` or `<img>`). |
| `children` _required_ | `ReactNode` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLSpanElement>, "content">`.

### Vue

#### `<OcTooltip>`

CSS-only tooltip: wraps the default slot and shows `text` via data-tooltip. `multiline` keeps its line breaks; `heading` puts a title above `text` (.oc-tooltip__content); `side` is the preferred side (default top), with anchor positioning it flips when there is no room. 0.17.0: a `content` slot renders rich content (.oc-tooltip__content[role=tooltip] + aria-describedby); v-model:open controls it (true = .is-open, false = .is-closed: hidden also on hover); delay-duration (ms) sets --oc-tooltip-delay. 0.18.0: as-child puts the tooltip on the only slot element itself (a button, a link, a RouterLink) instead of a wrapping <span>; rich content is appended inside it. The element must be able to hold a ::after (not <input>/<img>).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — |  |
| `multiline` | `boolean` | — |  |
| `heading` | `string` | — |  |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | — |  |
| `delayDuration` | `number` | — |  |
| `asChild` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean \| undefined` | `undefined` |

| Slot |
| --- |
| `default` |
| `content` |

#### `<OcTooltipProvider>`

Shared settings for the tooltips inside it (0.17.0): a display: contents wrapper (.oc-tooltip-provider) that sets --oc-tooltip-delay from delay-duration (ms). skip-delay-duration is accepted for API compatibility (CSS tooltips have no shared skip timer). Classes: .oc-tooltip-provider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `delayDuration` | `number` | — |  |
| `skipDelayDuration` | `number` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::tooltip>`

| Prop | Default |
| --- | --- |
| `text` | `null` |
| `multiline` | `false` |
| `heading` | `null` |
| `side` | `'top'` |
| `open` | `null` |
| `delay` | `null` |
| `contentId` | `null` |
| `as` | `'span'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`attr()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr) | ✓ 2 | ✓ 12 | ✓ 1 | ✓ 3.1 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`::after`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::after) | ✓ 1 (earlier ◐ 1) | ✓ 12 (earlier ◐ 12) | ✓ 1.5 (earlier ◐ 1) | ✓ 4 (earlier ◐ 4) | ✓ 7 (earlier ◐ 4) | ✓ 18 (earlier ◐ 18) | ✓ 4 (earlier ◐ 4) | ✓ 3.2 (earlier ◐ 3.2) | ✓ 1.0 (earlier ◐ 1.0) | ✓ 10.1 (earlier ◐ 10.1) |
| [`::focus-within`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-within) | ✓ 60 | ✓ 79 | ✓ 52 | ✓ 10.1 | ✓ 47 | ✓ 60 | ✓ 52 | ✓ 10.3 | ✓ 8.0 | ✓ 44 |
| [`:hover`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 2 | ✓ 4 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`position-try-fallbacks`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-fallbacks) | ✓ 128 | ✓ 128 | ✓ 147 | ✓ 26 | ✓ 114 | ✓ 128 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 85 |

Notes:

- ::after, Firefox: Before Firefox 57, Firefox had a bug where ::after pseudo-elements were still generated, even if the content property value were set to normal or none.; Before Firefox 3.5, only the CSS level 2 behavior of :after was supported, which disallowed position, float, list-style-* and some display properties.
- ::after, Firefox Android: Before Firefox for Android 57, Firefox for Android had a bug where ::after pseudo-elements were still generated, even if the content property value were set to normal or none.; Before Firefox for Android 4.5, only the CSS level 2 behavior of :after was supported, which disallowed position, float, list-style-* and some display properties.
- :hover, Safari iOS: As of Safari for iOS 7.1.2, tapping a clickable element causes the element to enter the :hover state. The element will remain in the :hover state until a different element has entered the :hover state.
- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: attr()](https://developer.mozilla.org/en-US/docs/Web/CSS/attr) and [MDN: ARIA tooltip role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tooltip_role).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/tooltip.html` | Copy-paste markup |
| `packages/react/src/components/Tooltip.tsx` / `packages/vue/src/components/OcTooltip.vue` | Wrappers |
| `resources/views/components/tooltip.blade.php` | Laravel: `<x-oc::tooltip>` |

### Related pages

[Hover card](./hover-card.md) · [Popover](./popover.md) · [Kbd](./kbd.md)
