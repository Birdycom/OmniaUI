# Paper

Source: https://omniaui.eu/ui/components/paper (version 0.19.11)

An off-white surface with a fine grain, instead of pure white. Use it behind a whole page, behind one section or as a single sheet. There is writing paper with lines, squares, dots or millimeters, and there are paper edges: a tear, the zigzag cut of a receipt, the holes of a ring binder, a folded corner and a stack of sheets. All of it is CSS. Paper keeps its color in dark mode: the sheet stays light, with dark ink. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/paper.html`.

### Off-white tones

`.oc-paper` is off-white with a grain. `--sheet` makes it one sheet with padding and a soft shadow. The tones change the color only.

#### Paper - off-white tones

HTML:

```html
<!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
<div class="oc-paper oc-paper--sheet">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--bright">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--ivory">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--gray">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--kraft">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--papyrus">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--smooth">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</div>
```

React:

```tsx
import { Paper } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      {/* The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem */}
      <Paper sheet>
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
      </Paper>
      <Paper sheet tone="bright">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
      </Paper>
      <Paper sheet tone="ivory">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
      </Paper>
      <Paper sheet tone="gray">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
      </Paper>
      <Paper sheet tone="kraft">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
      </Paper>
      <Paper sheet tone="papyrus">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
      </Paper>
      <Paper sheet smooth>
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
      </Paper>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPaper } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
  <OcPaper sheet>
    <p><strong>Customer 1</strong></p>
    <p>Thank you for your order.</p>
  </OcPaper>
  <OcPaper sheet tone="bright">
    <p><strong>Customer 1</strong></p>
    <p>Thank you for your order.</p>
  </OcPaper>
  <OcPaper sheet tone="ivory">
    <p><strong>Customer 1</strong></p>
    <p>Thank you for your order.</p>
  </OcPaper>
  <OcPaper sheet tone="gray">
    <p><strong>Customer 1</strong></p>
    <p>Thank you for your order.</p>
  </OcPaper>
  <OcPaper sheet tone="kraft">
    <p><strong>Customer 1</strong></p>
    <p>Thank you for your order.</p>
  </OcPaper>
  <OcPaper sheet tone="papyrus">
    <p><strong>Customer 1</strong></p>
    <p>Thank you for your order.</p>
  </OcPaper>
  <OcPaper sheet smooth>
    <p><strong>Customer 1</strong></p>
    <p>Thank you for your order.</p>
  </OcPaper>
</template>
```

Blade:

```blade
{{-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem --}}
<x-oc::paper sheet>
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</x-oc::paper>
<x-oc::paper sheet tone="bright">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</x-oc::paper>
<x-oc::paper sheet tone="ivory">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</x-oc::paper>
<x-oc::paper sheet tone="gray">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</x-oc::paper>
<x-oc::paper sheet tone="kraft">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</x-oc::paper>
<x-oc::paper sheet tone="papyrus">
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</x-oc::paper>
<x-oc::paper sheet smooth>
  <p><strong>Customer 1</strong></p>
  <p>Thank you for your order.</p>
</x-oc::paper>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PaperOffWhiteTones extends Component
{
    public function render()
    {
        return view('livewire.paper-off-white-tones');
    }
}

{{-- resources/views/livewire/paper-off-white-tones.blade.php --}}
<div>
    {{-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem --}}
    <x-oc::paper sheet>
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
    </x-oc::paper>
    <x-oc::paper sheet tone="bright">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
    </x-oc::paper>
    <x-oc::paper sheet tone="ivory">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
    </x-oc::paper>
    <x-oc::paper sheet tone="gray">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
    </x-oc::paper>
    <x-oc::paper sheet tone="kraft">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
    </x-oc::paper>
    <x-oc::paper sheet tone="papyrus">
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
    </x-oc::paper>
    <x-oc::paper sheet smooth>
        <p><strong>Customer 1</strong></p>
        <p>Thank you for your order.</p>
    </x-oc::paper>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
    <div class="oc-paper oc-paper--sheet">
      <p><strong>Customer 1</strong></p>
      <p>Thank you for your order.</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--bright">
      <p><strong>Customer 1</strong></p>
      <p>Thank you for your order.</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--ivory">
      <p><strong>Customer 1</strong></p>
      <p>Thank you for your order.</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--gray">
      <p><strong>Customer 1</strong></p>
      <p>Thank you for your order.</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--kraft">
      <p><strong>Customer 1</strong></p>
      <p>Thank you for your order.</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--papyrus">
      <p><strong>Customer 1</strong></p>
      <p>Thank you for your order.</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--smooth">
      <p><strong>Customer 1</strong></p>
      <p>Thank you for your order.</p>
    </div>
    """
}
```

### Writing paper

`--lined` draws a rule under every line of text; the text takes the line height `--oc-paper-line` (1.75rem), so it sits on the rules. `--margin` adds the margin line of a notebook. `--grid` and `--dots` give squared paper and a dot grid. `--mm` is millimeter paper: a fine line every millimeter, a stronger one every 5 mm and a thick one every centimeter.

#### Paper - writing paper

HTML:

```html
<!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
<div class="oc-paper oc-paper--sheet oc-paper--lined oc-paper--margin">
  <h4>Meeting notes</h4>
  <p>Customer 1 wants the quote before Friday. Ask Company 1 for the delivery time of the screens.</p>
  <p>Next meeting: Tuesday at 10:00.</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--grid oc-paper--min-12">
  <p><strong>Floor plan</strong></p>
  <p>Kitchen, 4.12 × 2.98 m</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--dots oc-paper--bright oc-paper--min-12">
  <p><strong>Ideas</strong></p>
  <p>Product 1, new colors</p>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--mm oc-paper--bright oc-paper--min-12">
  <p><strong>Scale 1:50</strong></p>
  <p>One square is one millimeter.</p>
</div>
```

React:

```tsx
import { Paper } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      {/* The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem */}
      <Paper sheet lined margin>
        <h4>Meeting notes</h4>
        <p>Customer 1 wants the quote before Friday. Ask Company 1 for the delivery time of the screens.</p>
        <p>Next meeting: Tuesday at 10:00.</p>
      </Paper>
      <Paper sheet squares className="oc-paper--min-12">
        <p><strong>Floor plan</strong></p>
        <p>Kitchen, 4.12 × 2.98 m</p>
      </Paper>
      <Paper sheet dots tone="bright" className="oc-paper--min-12">
        <p><strong>Ideas</strong></p>
        <p>Product 1, new colors</p>
      </Paper>
      <Paper sheet mm tone="bright" className="oc-paper--min-12">
        <p><strong>Scale 1:50</strong></p>
        <p>One square is one millimeter.</p>
      </Paper>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPaper } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
  <OcPaper sheet lined margin>
    <h4>Meeting notes</h4>
    <p>Customer 1 wants the quote before Friday. Ask Company 1 for the delivery time of the screens.</p>
    <p>Next meeting: Tuesday at 10:00.</p>
  </OcPaper>
  <OcPaper sheet squares class="oc-paper--min-12">
    <p><strong>Floor plan</strong></p>
    <p>Kitchen, 4.12 × 2.98 m</p>
  </OcPaper>
  <OcPaper sheet dots tone="bright" class="oc-paper--min-12">
    <p><strong>Ideas</strong></p>
    <p>Product 1, new colors</p>
  </OcPaper>
  <OcPaper sheet mm tone="bright" class="oc-paper--min-12">
    <p><strong>Scale 1:50</strong></p>
    <p>One square is one millimeter.</p>
  </OcPaper>
</template>
```

Blade:

```blade
{{-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem --}}
<x-oc::paper sheet lined margin>
  <h4>Meeting notes</h4>
  <p>Customer 1 wants the quote before Friday. Ask Company 1 for the delivery time of the screens.</p>
  <p>Next meeting: Tuesday at 10:00.</p>
</x-oc::paper>
<x-oc::paper sheet squares class="oc-paper--min-12">
  <p><strong>Floor plan</strong></p>
  <p>Kitchen, 4.12 × 2.98 m</p>
</x-oc::paper>
<x-oc::paper sheet dots tone="bright" class="oc-paper--min-12">
  <p><strong>Ideas</strong></p>
  <p>Product 1, new colors</p>
</x-oc::paper>
<x-oc::paper sheet mm tone="bright" class="oc-paper--min-12">
  <p><strong>Scale 1:50</strong></p>
  <p>One square is one millimeter.</p>
</x-oc::paper>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PaperWritingPaper extends Component
{
    public function render()
    {
        return view('livewire.paper-writing-paper');
    }
}

{{-- resources/views/livewire/paper-writing-paper.blade.php --}}
<div>
    {{-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem --}}
    <x-oc::paper sheet lined margin>
        <h4>Meeting notes</h4>
        <p>Customer 1 wants the quote before Friday. Ask Company 1 for the delivery time of the screens.</p>
        <p>Next meeting: Tuesday at 10:00.</p>
    </x-oc::paper>
    <x-oc::paper sheet squares class="oc-paper--min-12">
        <p><strong>Floor plan</strong></p>
        <p>Kitchen, 4.12 × 2.98 m</p>
    </x-oc::paper>
    <x-oc::paper sheet dots tone="bright" class="oc-paper--min-12">
        <p><strong>Ideas</strong></p>
        <p>Product 1, new colors</p>
    </x-oc::paper>
    <x-oc::paper sheet mm tone="bright" class="oc-paper--min-12">
        <p><strong>Scale 1:50</strong></p>
        <p>One square is one millimeter.</p>
    </x-oc::paper>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
    <div class="oc-paper oc-paper--sheet oc-paper--lined oc-paper--margin">
      <h4>Meeting notes</h4>
      <p>Customer 1 wants the quote before Friday. Ask Company 1 for the delivery time of the screens.</p>
      <p>Next meeting: Tuesday at 10:00.</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--grid oc-paper--min-12">
      <p><strong>Floor plan</strong></p>
      <p>Kitchen, 4.12 × 2.98 m</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--dots oc-paper--bright oc-paper--min-12">
      <p><strong>Ideas</strong></p>
      <p>Product 1, new colors</p>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--mm oc-paper--bright oc-paper--min-12">
      <p><strong>Scale 1:50</strong></p>
      <p>One square is one millimeter.</p>
    </div>
    """
}
```

### Paper edges

An edge that is cut out also cuts the shadow of the sheet. Put `.oc-paper-lift` around the sheet for a shadow that follows the edge. Use one cut edge at a time (torn, zigzag or holes).

#### Paper - edges

HTML:

```html
<!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
<div class="oc-paper-lift">
  <div class="oc-paper oc-paper--sheet oc-paper--torn">
    <p><strong>Torn</strong></p>
      <p>A note torn from a pad.</p>
  </div>
</div>
<div class="oc-paper-lift">
  <div class="oc-paper oc-paper--sheet oc-paper--bright oc-paper--zigzag">
    <p><strong>Company 1</strong></p>
      <p>Product 1 &middot; 2 &times; € 12.00</p>
      <p>Product 2 &middot; 1 &times; € 8.50</p>
      <p><strong>Total € 32.50</strong></p>
  </div>
</div>
<div class="oc-paper-lift">
  <div class="oc-paper oc-paper--sheet oc-paper--lined oc-paper--holes">
    <p><strong>Ring binder</strong></p>
      <p>Page 3 of the project file.</p>
  </div>
</div>
<div class="oc-paper-lift">
  <div class="oc-paper oc-paper--sheet oc-paper--ivory oc-paper--fold">
    <p><strong>Folded corner</strong></p>
      <p>A note that was read.</p>
  </div>
</div>
<div class="oc-paper oc-paper--sheet oc-paper--stack">
  <p><strong>Stack</strong></p>
  <p>Three pages of a quote.</p>
</div>
<div class="oc-paper-lift">
  <div class="oc-paper oc-paper--sheet oc-paper--kraft oc-paper--torn-both">
    <p><strong>Strip</strong></p>
      <p>A strip of kraft paper.</p>
  </div>
</div>
```

React:

```tsx
import { Paper, PaperLift } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      {/* The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem */}
      <PaperLift>
        <Paper sheet edge="torn">
          <p><strong>Torn</strong></p>
          <p>A note torn from a pad.</p>
        </Paper>
      </PaperLift>
      <PaperLift>
        <Paper sheet tone="bright" edge="zigzag">
          <p><strong>Company 1</strong></p>
          <p>Product 1 · 2 × € 12.00</p>
          <p>Product 2 · 1 × € 8.50</p>
          <p><strong>Total € 32.50</strong></p>
        </Paper>
      </PaperLift>
      <PaperLift>
        <Paper sheet lined holes>
          <p><strong>Ring binder</strong></p>
          <p>Page 3 of the project file.</p>
        </Paper>
      </PaperLift>
      <PaperLift>
        <Paper sheet tone="ivory" fold>
          <p><strong>Folded corner</strong></p>
          <p>A note that was read.</p>
        </Paper>
      </PaperLift>
      <Paper sheet stack>
        <p><strong>Stack</strong></p>
        <p>Three pages of a quote.</p>
      </Paper>
      <PaperLift>
        <Paper sheet tone="kraft" edge="torn-both">
          <p><strong>Strip</strong></p>
          <p>A strip of kraft paper.</p>
        </Paper>
      </PaperLift>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPaper, OcPaperLift } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
  <OcPaperLift>
    <OcPaper sheet edge="torn">
      <p><strong>Torn</strong></p>
      <p>A note torn from a pad.</p>
    </OcPaper>
  </OcPaperLift>
  <OcPaperLift>
    <OcPaper sheet tone="bright" edge="zigzag">
      <p><strong>Company 1</strong></p>
      <p>Product 1 · 2 × € 12.00</p>
      <p>Product 2 · 1 × € 8.50</p>
      <p><strong>Total € 32.50</strong></p>
    </OcPaper>
  </OcPaperLift>
  <OcPaperLift>
    <OcPaper sheet lined holes>
      <p><strong>Ring binder</strong></p>
      <p>Page 3 of the project file.</p>
    </OcPaper>
  </OcPaperLift>
  <OcPaperLift>
    <OcPaper sheet tone="ivory" fold>
      <p><strong>Folded corner</strong></p>
      <p>A note that was read.</p>
    </OcPaper>
  </OcPaperLift>
  <OcPaper sheet stack>
    <p><strong>Stack</strong></p>
    <p>Three pages of a quote.</p>
  </OcPaper>
  <OcPaperLift>
    <OcPaper sheet tone="kraft" edge="torn-both">
      <p><strong>Strip</strong></p>
      <p>A strip of kraft paper.</p>
    </OcPaper>
  </OcPaperLift>
</template>
```

Blade:

```blade
{{-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem --}}
<x-oc::paper.lift>
  <x-oc::paper sheet edge="torn">
    <p><strong>Torn</strong></p>
    <p>A note torn from a pad.</p>
  </x-oc::paper>
</x-oc::paper.lift>
<x-oc::paper.lift>
  <x-oc::paper sheet tone="bright" edge="zigzag">
    <p><strong>Company 1</strong></p>
    <p>Product 1 · 2 × € 12.00</p>
    <p>Product 2 · 1 × € 8.50</p>
    <p><strong>Total € 32.50</strong></p>
  </x-oc::paper>
</x-oc::paper.lift>
<x-oc::paper.lift>
  <x-oc::paper sheet lined holes>
    <p><strong>Ring binder</strong></p>
    <p>Page 3 of the project file.</p>
  </x-oc::paper>
</x-oc::paper.lift>
<x-oc::paper.lift>
  <x-oc::paper sheet tone="ivory" fold>
    <p><strong>Folded corner</strong></p>
    <p>A note that was read.</p>
  </x-oc::paper>
</x-oc::paper.lift>
<x-oc::paper sheet stack>
  <p><strong>Stack</strong></p>
  <p>Three pages of a quote.</p>
</x-oc::paper>
<x-oc::paper.lift>
  <x-oc::paper sheet tone="kraft" edge="torn-both">
    <p><strong>Strip</strong></p>
    <p>A strip of kraft paper.</p>
  </x-oc::paper>
</x-oc::paper.lift>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PaperEdges extends Component
{
    public function render()
    {
        return view('livewire.paper-edges');
    }
}

{{-- resources/views/livewire/paper-edges.blade.php --}}
<div>
    {{-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem --}}
    <x-oc::paper.lift>
        <x-oc::paper sheet edge="torn">
            <p><strong>Torn</strong></p>
            <p>A note torn from a pad.</p>
        </x-oc::paper>
    </x-oc::paper.lift>
    <x-oc::paper.lift>
        <x-oc::paper sheet tone="bright" edge="zigzag">
            <p><strong>Company 1</strong></p>
            <p>Product 1 · 2 × € 12.00</p>
            <p>Product 2 · 1 × € 8.50</p>
            <p><strong>Total € 32.50</strong></p>
        </x-oc::paper>
    </x-oc::paper.lift>
    <x-oc::paper.lift>
        <x-oc::paper sheet lined holes>
            <p><strong>Ring binder</strong></p>
            <p>Page 3 of the project file.</p>
        </x-oc::paper>
    </x-oc::paper.lift>
    <x-oc::paper.lift>
        <x-oc::paper sheet tone="ivory" fold>
            <p><strong>Folded corner</strong></p>
            <p>A note that was read.</p>
        </x-oc::paper>
    </x-oc::paper.lift>
    <x-oc::paper sheet stack>
        <p><strong>Stack</strong></p>
        <p>Three pages of a quote.</p>
    </x-oc::paper>
    <x-oc::paper.lift>
        <x-oc::paper sheet tone="kraft" edge="torn-both">
            <p><strong>Strip</strong></p>
            <p>A strip of kraft paper.</p>
        </x-oc::paper>
    </x-oc::paper.lift>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- The sheets in the preview use --oc-paper-pad: 1.25rem and min-block-size: 9.5rem -->
    <div class="oc-paper-lift">
      <div class="oc-paper oc-paper--sheet oc-paper--torn">
        <p><strong>Torn</strong></p>
          <p>A note torn from a pad.</p>
      </div>
    </div>
    <div class="oc-paper-lift">
      <div class="oc-paper oc-paper--sheet oc-paper--bright oc-paper--zigzag">
        <p><strong>Company 1</strong></p>
          <p>Product 1 &middot; 2 &times; € 12.00</p>
          <p>Product 2 &middot; 1 &times; € 8.50</p>
          <p><strong>Total € 32.50</strong></p>
      </div>
    </div>
    <div class="oc-paper-lift">
      <div class="oc-paper oc-paper--sheet oc-paper--lined oc-paper--holes">
        <p><strong>Ring binder</strong></p>
          <p>Page 3 of the project file.</p>
      </div>
    </div>
    <div class="oc-paper-lift">
      <div class="oc-paper oc-paper--sheet oc-paper--ivory oc-paper--fold">
        <p><strong>Folded corner</strong></p>
          <p>A note that was read.</p>
      </div>
    </div>
    <div class="oc-paper oc-paper--sheet oc-paper--stack">
      <p><strong>Stack</strong></p>
      <p>Three pages of a quote.</p>
    </div>
    <div class="oc-paper-lift">
      <div class="oc-paper oc-paper--sheet oc-paper--kraft oc-paper--torn-both">
        <p><strong>Strip</strong></p>
          <p>A strip of kraft paper.</p>
      </div>
    </div>
    """
}
```

### Paper as the page background

`.oc-paper-theme` sets the page color and the card color to off-white, so cards, dialogs and menus inside follow. Put it on `<body>` for the whole site. With `.oc-paper` it gets the grain and stays off-white in dark mode; without it the page follows dark mode.

#### Paper - page background

HTML:

```html
<section class="oc-paper-theme oc-paper p-2 round-theme inline-size-full">
  <h3 class="mh-0 font-1.5 mb-0.5 mt-0">Software that keeps working</h3>
  <p class="mh-0 max-inline-size-xl text-muted-foreground mt-0 mb-1.5">The page is off-white, the cards are a shade lighter. Borders and text stay the theme colors.</p>
  <div class="oc-card-grid oc-card-grid--fit">
    <article class="oc-card"><div class="oc-card-header"><h4 class="oc-card-title">Business apps</h4></div><div class="oc-card-content"><p>Quotes, orders and invoices in one application.</p></div></article>
    <article class="oc-card"><div class="oc-card-header"><h4 class="oc-card-title">Websites</h4></div><div class="oc-card-content"><p>Fast pages that you can edit yourself.</p></div></article>
    <article class="oc-card"><div class="oc-card-header"><h4 class="oc-card-title">Support</h4></div><div class="oc-card-content"><p>One contact person, an answer within four hours.</p></div></article>
  </div>
</section>
```

React:

```tsx
import { Card, CardContent, CardHeader, Paper } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Paper as="section" theme className="p-2 round-theme inline-size-full" >
      <h3 className="mh-0 font-1.5 mb-0.5 mt-0">Software that keeps working</h3>
      <p className="mh-0 max-inline-size-xl text-muted-foreground mt-0 mb-1.5">The page is off-white, the cards are a shade lighter. Borders and text stay the theme colors.</p>
      <div className="oc-card-grid oc-card-grid--fit">
        <Card>
          <CardHeader><h4 className="oc-card-title">Business apps</h4></CardHeader>
          <CardContent><p>Quotes, orders and invoices in one application.</p></CardContent>
        </Card>
        <Card>
          <CardHeader><h4 className="oc-card-title">Websites</h4></CardHeader>
          <CardContent><p>Fast pages that you can edit yourself.</p></CardContent>
        </Card>
        <Card>
          <CardHeader><h4 className="oc-card-title">Support</h4></CardHeader>
          <CardContent><p>One contact person, an answer within four hours.</p></CardContent>
        </Card>
      </div>
    </Paper>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCard, OcPaper } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcPaper as="section" theme class="p-2 round-theme inline-size-full">
    <h3 class="mh-0 font-1.5 mb-0.5 mt-0">Software that keeps working</h3>
    <p class="mh-0 max-inline-size-xl text-muted-foreground mt-0 mb-1.5">The page is off-white, the cards are a shade lighter. Borders and text stay the theme colors.</p>
    <div class="oc-card-grid oc-card-grid--fit">
      <OcCard>
        <template #header><h4 class="oc-card-title">Business apps</h4></template>
        <p>Quotes, orders and invoices in one application.</p>
      </OcCard>
      <OcCard>
        <template #header><h4 class="oc-card-title">Websites</h4></template>
        <p>Fast pages that you can edit yourself.</p>
      </OcCard>
      <OcCard>
        <template #header><h4 class="oc-card-title">Support</h4></template>
        <p>One contact person, an answer within four hours.</p>
      </OcCard>
    </div>
  </OcPaper>
</template>
```

Blade:

```blade
<x-oc::paper as="section" theme class="p-2 round-theme inline-size-full">
  <h3 class="mh-0 font-1.5 mb-0.5 mt-0">Software that keeps working</h3>
  <p class="mh-0 max-inline-size-xl text-muted-foreground mt-0 mb-1.5">The page is off-white, the cards are a shade lighter. Borders and text stay the theme colors.</p>
  <div class="oc-card-grid oc-card-grid--fit">
    <x-oc::card>
      <x-slot:header><h4 class="oc-card-title">Business apps</h4></x-slot:header>
      <p>Quotes, orders and invoices in one application.</p>
    </x-oc::card>
    <x-oc::card>
      <x-slot:header><h4 class="oc-card-title">Websites</h4></x-slot:header>
      <p>Fast pages that you can edit yourself.</p>
    </x-oc::card>
    <x-oc::card>
      <x-slot:header><h4 class="oc-card-title">Support</h4></x-slot:header>
      <p>One contact person, an answer within four hours.</p>
    </x-oc::card>
  </div>
</x-oc::paper>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PaperPageBackground extends Component
{
    public function render()
    {
        return view('livewire.paper-page-background');
    }
}

{{-- resources/views/livewire/paper-page-background.blade.php --}}
<x-oc::paper as="section" theme class="p-2 round-theme inline-size-full">
    <h3 class="mh-0 font-1.5 mb-0.5 mt-0">Software that keeps working</h3>
    <p class="mh-0 max-inline-size-xl text-muted-foreground mt-0 mb-1.5">The page is off-white, the cards are a shade lighter. Borders and text stay the theme colors.</p>
    <div class="oc-card-grid oc-card-grid--fit">
        <x-oc::card>
            <x-slot:header><h4 class="oc-card-title">Business apps</h4></x-slot:header>
            <p>Quotes, orders and invoices in one application.</p>
        </x-oc::card>
        <x-oc::card>
            <x-slot:header><h4 class="oc-card-title">Websites</h4></x-slot:header>
            <p>Fast pages that you can edit yourself.</p>
        </x-oc::card>
        <x-oc::card>
            <x-slot:header><h4 class="oc-card-title">Support</h4></x-slot:header>
            <p>One contact person, an answer within four hours.</p>
        </x-oc::card>
    </div>
</x-oc::paper>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-paper-theme oc-paper p-2 round-theme inline-size-full">
      <h3 class="mh-0 font-1.5 mb-0.5 mt-0">Software that keeps working</h3>
      <p class="mh-0 max-inline-size-xl text-muted-foreground mt-0 mb-1.5">The page is off-white, the cards are a shade lighter. Borders and text stay the theme colors.</p>
      <div class="oc-card-grid oc-card-grid--fit">
        <article class="oc-card"><div class="oc-card-header"><h4 class="oc-card-title">Business apps</h4></div><div class="oc-card-content"><p>Quotes, orders and invoices in one application.</p></div></article>
        <article class="oc-card"><div class="oc-card-header"><h4 class="oc-card-title">Websites</h4></div><div class="oc-card-content"><p>Fast pages that you can edit yourself.</p></div></article>
        <article class="oc-card"><div class="oc-card-header"><h4 class="oc-card-title">Support</h4></div><div class="oc-card-content"><p>One contact person, an answer within four hours.</p></div></article>
      </div>
    </section>
    """
}
```

### A table on paper

An invoice preview on a sheet. The paper is a light color scope: on a dark page it sets the light theme tokens for everything on it, so a table, a link, a badge or an input stays readable, also in an app that switches its tokens with `.dark`. `--oc-paper-primary` sets the accent on the sheet. On a narrow sheet the quantity column is hidden (`data-hide-below="sm"`). An app that switches its tokens only in `@media (prefers-color-scheme: dark)` on `:root` (no `.dark` class or `data-theme`) is not seen by the paper: put `class="dark"` on `<html>` in that case. On paper (print) the sheet is white, without grain or shadow.

#### Paper - table

HTML:

```html
<div class="oc-paper oc-paper--sheet oc-paper--bright oc-paper--smooth inline-size-full">
  <div class="gap-1 flex flex-wrap justify-between m-block-end-1.5">
    <div><strong>Company 1</strong><br><span class="oc-text-muted">info@company1.example</span></div>
    <div class="text-end"><strong>Invoice <a class="oc-link" href="#">INV-0001</a></strong><br><span class="oc-badge oc-badge--success">Paid</span></div>
  </div>
  <div class="m-block-end-1">Customer 1</div>
  <div class="oc-table-wrap">
    <table class="oc-table oc-table--auto">
      <thead><tr><th>Description</th><th data-hide-below="sm" data-numeric>Quantity</th><th data-numeric>Price</th><th data-numeric>Total</th></tr></thead>
      <tbody>
        <tr><td>Product 1</td><td data-hide-below="sm" data-numeric>2</td><td data-numeric>EUR 40.00</td><td data-numeric>EUR 80.00</td></tr>
        <tr><td>Service 1</td><td data-hide-below="sm" data-numeric>1</td><td data-numeric>EUR 120.00</td><td data-numeric>EUR 120.00</td></tr>
      </tbody>
    </table>
  </div>
</div>
```

React:

```tsx
import { Badge, Paper, Table } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <Paper sheet tone="bright" smooth className="inline-size-full">
      <div className="gap-1 flex flex-wrap justify-between m-block-end-1.5">
        <div><strong>Company 1</strong><br /><span className="oc-text-muted">info@company1.example</span></div>
        <div className="text-end"><strong>Invoice <a className="oc-link" href="#">INV-0001</a></strong><br /><Badge variant="success">Paid</Badge></div>
      </div>
      <div className="m-block-end-1">Customer 1</div>
      <Table layout="auto">
        <thead><tr><th>Description</th><th data-hide-below="sm" data-numeric>Quantity</th><th data-numeric>Price</th><th data-numeric>Total</th></tr></thead>
        <tbody>
          <tr><td>Product 1</td><td data-hide-below="sm" data-numeric>2</td><td data-numeric>EUR 40.00</td><td data-numeric>EUR 80.00</td></tr>
          <tr><td>Service 1</td><td data-hide-below="sm" data-numeric>1</td><td data-numeric>EUR 120.00</td><td data-numeric>EUR 120.00</td></tr>
        </tbody>
      </Table>
    </Paper>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcPaper, OcTable } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcPaper sheet tone="bright" smooth class="inline-size-full">
    <div class="gap-1 flex flex-wrap justify-between m-block-end-1.5">
      <div><strong>Company 1</strong><br><span class="oc-text-muted">info@company1.example</span></div>
      <div class="text-end"><strong>Invoice <a class="oc-link" href="#">INV-0001</a></strong><br><OcBadge variant="success">Paid</OcBadge></div>
    </div>
    <div class="m-block-end-1">Customer 1</div>
    <OcTable layout="auto">
      <thead><tr><th>Description</th><th data-hide-below="sm" data-numeric>Quantity</th><th data-numeric>Price</th><th data-numeric>Total</th></tr></thead>
      <tbody>
        <tr><td>Product 1</td><td data-hide-below="sm" data-numeric>2</td><td data-numeric>EUR 40.00</td><td data-numeric>EUR 80.00</td></tr>
        <tr><td>Service 1</td><td data-hide-below="sm" data-numeric>1</td><td data-numeric>EUR 120.00</td><td data-numeric>EUR 120.00</td></tr>
      </tbody>
    </OcTable>
  </OcPaper>
</template>
```

Blade:

```blade
<x-oc::paper sheet tone="bright" smooth class="inline-size-full">
  <div class="gap-1 flex flex-wrap justify-between m-block-end-1.5">
    <div><strong>Company 1</strong><br><span class="oc-text-muted">info@company1.example</span></div>
    <div class="text-end"><strong>Invoice <a class="oc-link" href="#">INV-0001</a></strong><br><x-oc::badge variant="success">Paid</x-oc::badge></div>
  </div>
  <div class="m-block-end-1">Customer 1</div>
  <x-oc::table layout="auto">
    <thead><tr><th>Description</th><th data-hide-below="sm" data-numeric>Quantity</th><th data-numeric>Price</th><th data-numeric>Total</th></tr></thead>
    <tbody>
      <tr><td>Product 1</td><td data-hide-below="sm" data-numeric>2</td><td data-numeric>EUR 40.00</td><td data-numeric>EUR 80.00</td></tr>
      <tr><td>Service 1</td><td data-hide-below="sm" data-numeric>1</td><td data-numeric>EUR 120.00</td><td data-numeric>EUR 120.00</td></tr>
    </tbody>
  </x-oc::table>
</x-oc::paper>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PaperTable extends Component
{
    public function render()
    {
        return view('livewire.paper-table');
    }
}

{{-- resources/views/livewire/paper-table.blade.php --}}
<x-oc::paper sheet tone="bright" smooth class="inline-size-full">
    <div class="gap-1 flex flex-wrap justify-between m-block-end-1.5">
        <div><strong>Company 1</strong><br><span class="oc-text-muted">info@company1.example</span></div>
        <div class="text-end"><strong>Invoice <a class="oc-link" href="#">INV-0001</a></strong><br><x-oc::badge variant="success">Paid</x-oc::badge></div>
    </div>
    <div class="m-block-end-1">Customer 1</div>
    <x-oc::table layout="auto">
        <thead><tr><th>Description</th><th data-hide-below="sm" data-numeric>Quantity</th><th data-numeric>Price</th><th data-numeric>Total</th></tr></thead>
        <tbody>
            <tr><td>Product 1</td><td data-hide-below="sm" data-numeric>2</td><td data-numeric>EUR 40.00</td><td data-numeric>EUR 80.00</td></tr>
            <tr><td>Service 1</td><td data-hide-below="sm" data-numeric>1</td><td data-numeric>EUR 120.00</td><td data-numeric>EUR 120.00</td></tr>
        </tbody>
    </x-oc::table>
</x-oc::paper>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-paper oc-paper--sheet oc-paper--bright oc-paper--smooth inline-size-full">
      <div class="gap-1 flex flex-wrap justify-between m-block-end-1.5">
        <div><strong>Company 1</strong><br><span class="oc-text-muted">info@company1.example</span></div>
        <div class="text-end"><strong>Invoice <a class="oc-link" href="#">INV-0001</a></strong><br><span class="oc-badge oc-badge--success">Paid</span></div>
      </div>
      <div class="m-block-end-1">Customer 1</div>
      <div class="oc-table-wrap">
        <table class="oc-table oc-table--auto">
          <thead><tr><th>Description</th><th data-hide-below="sm" data-numeric>Quantity</th><th data-numeric>Price</th><th data-numeric>Total</th></tr></thead>
          <tbody>
            <tr><td>Product 1</td><td data-hide-below="sm" data-numeric>2</td><td data-numeric>EUR 40.00</td><td data-numeric>EUR 80.00</td></tr>
            <tr><td>Service 1</td><td data-hide-below="sm" data-numeric>1</td><td data-numeric>EUR 120.00</td><td data-numeric>EUR 120.00</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-paper.css`. The colors come from the Omnia palette. Paper sets `color-scheme: light`, so it looks the same in light and dark mode and theme colors used on it take their light value. On a dark page (`.dark`, `data-theme="dark"` or a dark theme switch) it also sets the light theme tokens itself, for apps that switch their tokens with fixed values.

| Class / attribute | Description |
| --- | --- |
| `.oc-paper` | Off-white background with a fine grain and a matching ink color. On a page, a section or any box. |
| `.oc-paper--smooth` | The same color without the grain. |
| `.oc-paper--bright / --ivory / --gray / --kraft / --papyrus` | Tones: almost white, yellowish, cool gray, brown wrapping paper, papyrus with visible fibers. |
| `--oc-paper-tint / --oc-paper-l / --oc-paper-c` | Your own tone: a palette color for the hue, the lightness (0 to 1) and the amount of color. |
| `.oc-paper--sheet` | A single sheet: padding (`--oc-paper-pad`, 1.75rem), a 2px corner and a soft shadow. |
| `.oc-paper-lift` | Wrapper that gives a sheet with a cut edge a shadow that follows the edge. |
| `.oc-paper--lined` | Ruled writing paper. `--oc-paper-line` (1.75rem) is the distance between the rules and the line height of the text; `--oc-paper-shift` moves the rules up or down. |
| `.oc-paper--margin` | A red margin line on the start side, at `--oc-paper-margin-at` (3.25rem); the text starts after it. |
| `.oc-paper--grid / --dots` | Squared paper and a dot grid; `--oc-paper-grid` (1.25rem) is the size of a square. |
| `.oc-paper--mm` | Millimeter paper in real millimeters: lines every 1, 5 and 10 mm. `--oc-paper-mm` (1mm) is the size of one square (for example `4px` for sharp lines on a screen), `--oc-paper-mm-color` the color (orange). |
| `--oc-paper-primary / --oc-paper-primary-foreground` | Accent and text on the accent on a sheet on a dark page (links, buttons, the focus ring). Default: the light OmniaCSS primary. |
| `--oc-paper-rule / --oc-paper-margin-color` | Color of the rules and of the margin line. |
| `.oc-paper--torn / --torn-top / --torn-both` | A torn edge at the bottom, the top or both. `--oc-paper-tear` (0.7rem) is the depth, `--oc-paper-tear-width` (15rem) the length before the shape repeats. |
| `.oc-paper--zigzag` | The zigzag cut of a receipt at the bottom; `--oc-paper-tooth` (0.75rem) is the width of a tooth. |
| `.oc-paper--holes` | Punched holes on the start side; `--oc-paper-hole` (0.36rem) and `--oc-paper-hole-gap` (3.5rem). |
| `.oc-paper--fold` | A folded corner at the top end; `--oc-paper-fold` (1.75rem). |
| `.oc-paper--stack` | Two more sheets under this one. |
| `.oc-paper-theme` | Sets `--oc-background`, `--oc-card` and `--oc-popover` to off-white for everything inside. Without `.oc-paper` it follows dark mode (a warm dark); with `.oc-paper` it stays off-white. |

Torn, zigzag and holes each use the CSS mask, so combine them with tones and lines but not with each other. A folded corner uses `clip-path` and `::after`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Paper } from "@birdycom/omniaui-react";
<Paper />
<!-- Vue -->
import { OcPaper } from "@birdycom/omniaui-vue";
<OcPaper />
<!-- Laravel Blade -->
<x-oc::paper />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/paper.json` (also in the npm package).

### React

#### `<Paper>`

`.oc-paper`: an off-white surface with a fine grain, tones, writing patterns and paper edges.

| Prop | Type | Description |
| --- | --- | --- |
| `as` | `"div" \| "section" \| "article" \| "aside" \| "main"` | Element of the surface (default div; section or body-like wrappers for `theme`). |
| `tone` | `PaperTone` | Paper tone; default the off-white base. |
| `sheet` | `boolean` | A single sheet with padding and a soft shadow (`--sheet`). |
| `smooth` | `boolean` | No grain (`--smooth`). |
| `lined` | `boolean` | Ruled writing paper (`--lined`). |
| `margin` | `boolean` | Red margin line on the start side (`--margin`). |
| `squares` | `boolean` | Squared paper (`--grid`). |
| `dots` | `boolean` | Dot grid (`--dots`). |
| `mm` | `boolean` | Millimeter paper (`--mm`). |
| `edge` | `PaperEdge` | One cut edge: torn (bottom), torn-top, torn-both or a receipt zigzag. Wrap it in a PaperLift for a shadow that follows it. |
| `holes` | `boolean` | Punched holes on the start side (`--holes`). |
| `fold` | `boolean` | Folded corner (`--fold`). |
| `stack` | `boolean` | Two more sheets under it (`--stack`). |
| `theme` | `boolean` | Off-white page tokens for everything inside (`.oc-paper-theme`). |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcPaper>`

Off-white paper surface (snippets/paper.html). Props: as, tone (bright|ivory|gray|kraft|papyrus), sheet, smooth, lined, margin, squares (--grid), dots, mm, edge (torn|torn-top|torn-both|zigzag), holes, fold, stack, theme (.oc-paper-theme). Wrap a sheet with a cut edge in OcPaperLift for a shadow that follows the edge.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `'div' \| 'section' \| 'article' \| 'aside' \| 'main'` | `'div'` |  |
| `tone` | `'bright' \| 'ivory' \| 'gray' \| 'kraft' \| 'papyrus'` | — |  |
| `sheet` | `boolean` | — |  |
| `smooth` | `boolean` | — |  |
| `lined` | `boolean` | — |  |
| `margin` | `boolean` | — |  |
| `squares` | `boolean` | — |  |
| `dots` | `boolean` | — |  |
| `mm` | `boolean` | — |  |
| `edge` | `'torn' \| 'torn-top' \| 'torn-both' \| 'zigzag'` | — |  |
| `holes` | `boolean` | — |  |
| `fold` | `boolean` | — |  |
| `stack` | `boolean` | — |  |
| `theme` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcPaperLift>`

Wrapper that gives a sheet with a cut edge (torn, zigzag, holes) a shadow that follows the edge (snippets/paper.html).

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::paper>`

| Prop | Default |
| --- | --- |
| `as` | `'div'` |
| `tone` | `null` |
| `sheet` | `false` |
| `smooth` | `false` |
| `lined` | `false` |
| `margin` | `false` |
| `squares` | `false` |
| `dots` | `false` |
| `mm` | `false` |
| `edge` | `null` |
| `holes` | `false` |
| `fold` | `false` |
| `stack` | `false` |
| `theme` | `false` |

#### `<x-oc::paper.lift>`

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
| `packages/ui/src/parts/site-paper.css` | Styles |
| `packages/ui/snippets/paper.html` | Copy-paste markup |
| `packages/react/src/components/Paper.tsx` / `packages/vue/src/components/OcPaper.vue` | Wrappers |
| `resources/views/components/paper.blade.php` | Laravel: `<x-oc::paper>` |
