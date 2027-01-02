# Barcode

Source: https://omniaui.eu/ui/components/barcode (version 0.19.10)

Shows a product or article code as a scannable barcode: EAN-13, EAN-8, UPC-A or Code 128, chosen from the value (or set), or a QR code. `barcode.js` draws it as SVG, with the digits under it and the check digit verified. Black on white in both themes, so scanners and printers read it. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/barcode.html`.

### Formats and sizes

The script draws each `figure.oc-barcode` from its `data-value` and picks the format from the value. Switch to dark mode: the code stays black on white, so it can still be scanned.

#### Barcode

HTML:

```html
<!-- Once per page (after npx omniaui copy-js barcode): draws every figure.oc-barcode -->
<script type="module" src="/js/oc-barcode.js"></script>

<figure class="oc-barcode oc-barcode--hero" data-value="5400000000010"></figure>
<figure class="oc-barcode" data-value="SKU-000105"></figure>
<figure class="oc-barcode" data-value="96385074"></figure>
<figure class="oc-barcode oc-barcode--compact" data-value="012345678905" data-format="UPC" data-digits="false"></figure>
<figure class="oc-barcode" data-value="5400000000018"></figure>
```

React:

```tsx
<Barcode value="5400000000010" size="hero" />
<Barcode value="SKU-000105" />
<Barcode value="96385074" />
<Barcode value="012345678905" format="UPC" digits={false} size="compact" />
<Barcode value="5400000000018" />
```

Vue:

```vue
<OcBarcode value="5400000000010" size="hero" />
<OcBarcode value="SKU-000105" />
<OcBarcode value="96385074" />
<OcBarcode value="012345678905" format="UPC" :digits="false" size="compact" />
<OcBarcode value="5400000000018" />
```

Blade:

```blade
{{-- Once per page (after npx omniaui copy-js barcode): draws every figure.oc-barcode --}}
<script type="module" src="/js/oc-barcode.js"></script>

<x-oc::barcode value="5400000000010" size="hero" />
<x-oc::barcode value="SKU-000105" />
<x-oc::barcode value="96385074" />
<x-oc::barcode value="012345678905" format="UPC" :digits="false" size="compact" />
<x-oc::barcode value="5400000000018" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ArticleBarcodes extends Component
{
    public string $ean = '5400000000010';

    public string $sku = 'SKU-000105';

    public function render()
    {
        return view('livewire.article-barcodes');
    }
}

{{-- resources/views/livewire/article-barcodes.blade.php --}}
{{-- once in the layout: <script type="module" src="/js/oc-barcode.js"></script> --}}
<div>
    <x-oc::barcode :value="$ean" size="hero" />
    <x-oc::barcode :value="$sku" />
    <x-oc::barcode value="96385074" />
    <x-oc::barcode value="012345678905" format="UPC" :digits="false" size="compact" />
    <x-oc::barcode value="5400000000018" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Once per page (after npx omniaui copy-js barcode): draws every figure.oc-barcode -->
    <script type="module" src="/js/oc-barcode.js"></script>

    <figure class="oc-barcode oc-barcode--hero" data-value="5400000000010"></figure>
    <figure class="oc-barcode" data-value="SKU-000105"></figure>
    <figure class="oc-barcode" data-value="96385074"></figure>
    <figure class="oc-barcode oc-barcode--compact" data-value="012345678905" data-format="UPC" data-digits="false"></figure>
    <figure class="oc-barcode" data-value="5400000000018"></figure>
    """
}
```

### In a card: bare, grouped digits, narrow

`.oc-barcode--bare` drops the white plate and the border, so a barcode inside a card has no double frame; the bars take the text color (light on dark in dark mode, which phone scanners read; keep the default plate for print and labels). The digits are grouped like on a product: EAN-13 1 · 6 · 6, EAN-8 4 · 4, UPC-A 1 · 5 · 5 · 1 (`data-group="false"` keeps one run). A barcode never gets wider than its container: the SVG scales down.

#### Barcode - bare, groups and narrow

HTML:

```html
<!-- Once per page (after npx omniaui copy-js barcode): draws every figure.oc-barcode -->
<script type="module" src="/js/oc-barcode.js"></script>

<div class="oc-card oc-card--p-1 gap-0.5 grid justify-items-center">
  <strong class="font-0.8">Article 1</strong>
  <figure class="oc-barcode oc-barcode--bare" data-value="5400000000010"></figure>
</div>

<div class="inline-size-8">
  <figure class="oc-barcode" data-value="5400000000010"></figure>
</div>

<figure class="oc-barcode" data-value="96385074" data-group="false"></figure>
```

React:

```tsx
<div className="oc-card">
  <strong>Article 1</strong>
  <Barcode value="5400000000010" variant="bare" />
</div>

<div className="inline-size-8">
  <Barcode value="5400000000010" />
</div>

<Barcode value="96385074" groupDigits={false} />
```

Vue:

```vue
<div class="oc-card">
  <strong>Article 1</strong>
  <OcBarcode value="5400000000010" variant="bare" />
</div>

<div class="inline-size-8">
  <OcBarcode value="5400000000010" />
</div>

<OcBarcode value="96385074" :group-digits="false" />
```

Blade:

```blade
{{-- Once per page (after npx omniaui copy-js barcode): draws every figure.oc-barcode --}}
<script type="module" src="/js/oc-barcode.js"></script>

<div class="oc-card">
    <strong>Article 1</strong>
    <x-oc::barcode value="5400000000010" variant="bare" />
</div>

<div class="inline-size-8">
    <x-oc::barcode value="5400000000010" />
</div>

<x-oc::barcode value="96385074" :group-digits="false" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ArticleCard extends Component
{
    public string $name = 'Article 1';

    public string $ean = '5400000000010';

    public function render()
    {
        return view('livewire.article-card');
    }
}

{{-- resources/views/livewire/article-card.blade.php --}}
{{-- once in the layout: <script type="module" src="/js/oc-barcode.js"></script> --}}
<div class="oc-card">
    <strong>{{ $name }}</strong>
    <x-oc::barcode :value="$ean" variant="bare" wire:key="ean-{{ $ean }}" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- Once per page (after npx omniaui copy-js barcode): draws every figure.oc-barcode -->
    <script type="module" src="/js/oc-barcode.js"></script>

    <div class="oc-card oc-card--p-1 gap-0.5 grid justify-items-center">
      <strong class="font-0.8">Article 1</strong>
      <figure class="oc-barcode oc-barcode--bare" data-value="5400000000010"></figure>
    </div>

    <div class="inline-size-8">
      <figure class="oc-barcode" data-value="5400000000010"></figure>
    </div>

    <figure class="oc-barcode" data-value="96385074" data-group="false"></figure>
    """
}
```

### Wrong check digit: Code 128 fallback

An article number that looks like an EAN but has a wrong check digit (an internal code, a typo in old data) normally shows the reason instead of bars. With `fallback="code128"` (`data-fallback="code128"`) it is drawn as Code 128, which takes any text, and the figure gets `data-fallback-used`. `auto` also tells 12 digits apart: with a valid UPC check digit it is a UPC-A, else the body of an EAN-13. `guessFormat` and `encodeBarcode` are exported from the React and Vue packages for your own checks.

#### Barcode - Code 128 fallback

HTML:

```html
<!-- once: <script type="module" src="/js/oc-barcode.js"></script> -->
<div class="gap-1 grid inline-size-full grid-cols-fit-56 grid-rows-1fr align-items-stretch">
  <div class="oc-field oc-field--stretch">
    <span class="oc-field-label">fallback="code128"</span>
    <figure class="oc-barcode oc-barcode--compact" data-value="4006381333932" data-fallback="code128"></figure>
  </div>
  <div class="oc-field oc-field--stretch">
    <span class="oc-field-label">Without fallback</span>
    <figure class="oc-barcode oc-barcode--compact" data-value="4006381333932"></figure>
  </div>
  <div class="oc-field oc-field--stretch">
    <span class="oc-field-label">12 digits: UPC-A</span>
    <figure class="oc-barcode oc-barcode--compact" data-value="036000291452"></figure>
  </div>
</div>
<!-- 12 digits with a valid UPC check digit: UPC-A -->
<figure class="oc-barcode" data-value="036000291452"></figure>
```

React:

```tsx
import { Barcode, FormField, guessFormat } from "@birdycom/omniaui-react";

export function ArticleCode({ code }: { code: string }) {
  // guessFormat("036000291452") === "UPC"
  return (
    <>
      <Barcode value={code} fallback="code128" />
      <small>{guessFormat(code)}</small>
    </>
  );
}

export function BarcodeCode128Fallback() {
  return (
    <div className="gap-1 grid inline-size-full grid-cols-fit-56 grid-rows-1fr align-items-stretch">
      <FormField label={'fallback="code128"'}>
        <Barcode value="4006381333932" fallback="code128" size="compact" />
      </FormField>
      <FormField label="Without fallback">
        <Barcode value="4006381333932" size="compact" />
      </FormField>
      <FormField label="12 digits: UPC-A">
        <Barcode value="036000291452" size="compact" />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBarcode, OcFormField, guessFormat } from "@birdycom/omniaui-vue";

defineProps<{ code: string }>();
</script>

<template>
  <div class="gap-1 grid inline-size-full grid-cols-fit-56 grid-rows-1fr align-items-stretch">
    <OcFormField label='fallback="code128"'>
      <OcBarcode value="4006381333932" fallback="code128" size="compact" />
    </OcFormField>
    <OcFormField label="Without fallback">
      <OcBarcode value="4006381333932" size="compact" />
    </OcFormField>
    <OcFormField label="12 digits: UPC-A">
      <OcBarcode value="036000291452" size="compact" />
    </OcFormField>
  </div>
  <OcBarcode :value="code" fallback="code128" />
  <small>{{ guessFormat(code) }}</small>
</template>
```

Blade:

```blade
{{-- once in the layout: <script type="module" src="/js/oc-barcode.js"></script> --}}
<div class="gap-1 grid inline-size-full grid-cols-fit-56 grid-rows-1fr align-items-stretch">
    <x-oc::form-field label='fallback="code128"'>
        <x-oc::barcode value="4006381333932" fallback="code128" size="compact" />
    </x-oc::form-field>
    <x-oc::form-field label="Without fallback">
        <x-oc::barcode value="4006381333932" size="compact" />
    </x-oc::form-field>
    <x-oc::form-field label="12 digits: UPC-A">
        <x-oc::barcode value="036000291452" size="compact" />
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ArticleLabel extends Component
{
    /** An old internal number with a wrong EAN check digit */
    public string $code = '4006381333932';
    
    /** A valid 12-digit UPC-A code */
    public string $upcCode = '036000291452';

    public function render()
    {
        return view('livewire.article-label');
    }
}

{{-- resources/views/livewire/article-label.blade.php --}}
<div class="gap-1 grid inline-size-full grid-cols-fit-56 grid-rows-1fr align-items-stretch">
    <x-oc::form-field label='fallback="code128"'>
        <x-oc::barcode :value="$code" fallback="code128" size="compact" wire:key="code-{{ $code }}" />
    </x-oc::form-field>
    <x-oc::form-field label="Without fallback">
        <x-oc::barcode :value="$code" size="compact" wire:key="code-nofb-{{ $code }}" />
    </x-oc::form-field>
    <x-oc::form-field label="12 digits: UPC-A">
        <x-oc::barcode :value="$upcCode" size="compact" wire:key="upc-{{ $upcCode }}" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- once: <script type="module" src="/js/oc-barcode.js"></script> -->
    <div class="gap-1 grid inline-size-full grid-cols-fit-56 grid-rows-1fr align-items-stretch">
      <div class="oc-field oc-field--stretch">
        <span class="oc-field-label">fallback="code128"</span>
        <figure class="oc-barcode oc-barcode--compact" data-value="4006381333932" data-fallback="code128"></figure>
      </div>
      <div class="oc-field oc-field--stretch">
        <span class="oc-field-label">Without fallback</span>
        <figure class="oc-barcode oc-barcode--compact" data-value="4006381333932"></figure>
      </div>
      <div class="oc-field oc-field--stretch">
        <span class="oc-field-label">12 digits: UPC-A</span>
        <figure class="oc-barcode oc-barcode--compact" data-value="036000291452"></figure>
      </div>
    </div>
    <!-- 12 digits with a valid UPC check digit: UPC-A -->
    <figure class="oc-barcode" data-value="036000291452"></figure>
    """
}
```

### QR code

`format="QR"` (`data-format="QR"`) draws a QR code with the own encoder of `barcode.js`: no extra library. The figure gets `.oc-barcode--qr`; the modules stay black on white with a quiet zone of four modules, also with `variant="bare"` and in dark mode, so phones and printers read it. `level` sets the error correction (`L`, `M` default, `Q`, `H`). Put it in a [Code plate](./code-plate.md) for a caption on the plate. A QR is centred by default (in a card, a grid cell, a code plate or a button); in a button it stands above the label and the button grows around it.

#### Barcode - QR code

HTML:

```html
<!-- once: <script type="module" src="/js/oc-barcode.js"></script> -->
<div class="gap-1 grid inline-size-full grid-rows-1fr align-items-stretch grid-cols-fit-44">
  <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
    <strong>With its text</strong>
    <div class="place-items-center grid min-inline-0">
      <figure class="oc-barcode" data-format="QR" data-value="https://company1.example/order/1001"></figure>
    </div>
  </div>
  <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
    <strong>Bare, level H</strong>
    <div class="place-items-center grid min-inline-0">
      <figure class="oc-barcode oc-barcode--bare" data-format="QR" data-level="H" data-value="CUSTOMER-1" data-digits="false"></figure>
    </div>
  </div>
  <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
    <strong>In a code plate</strong>
    <div class="place-items-center grid min-inline-0">
      <figure class="oc-code-plate" data-mode="test">
        <figure class="oc-barcode" data-format="QR" data-value="https://company1.example/test" data-digits="false"></figure>
        <figcaption class="oc-code-plate__caption">Test</figcaption>
      </figure>
    </div>
  </div>
  <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
    <strong>In a button</strong>
    <div class="place-items-center grid min-inline-0">
      <button class="oc-btn oc-btn--outline" type="button">
        <figure class="oc-barcode" data-format="QR" data-value="https://company1.example/checkin/1" data-digits="false"></figure>
        <span>Check in</span>
      </button>
    </div>
  </div>
</div>
```

React:

```tsx
import { Barcode, Button, CodePlate } from "@birdycom/omniaui-react";
import type { ReactNode } from "react";

function QrCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
      <strong>{title}</strong>
      <div className="place-items-center grid min-inline-0">{children}</div>
    </div>
  );
}

export function OrderCodes() {
  return (
    <div className="gap-1 grid inline-size-full grid-rows-1fr align-items-stretch grid-cols-fit-44">
      <QrCard title="With its text"><Barcode format="QR" value="https://company1.example/order/1001" /></QrCard>
      <QrCard title="Bare, level H"><Barcode format="QR" level="H" variant="bare" digits={false} value="CUSTOMER-1" /></QrCard>
      <QrCard title="In a code plate">
        <CodePlate mode="test" caption="Test">
          <Barcode format="QR" digits={false} value="https://company1.example/test" />
        </CodePlate>
      </QrCard>
      <QrCard title="In a button">
        <Button variant="outline">
          <Barcode format="QR" digits={false} value="https://company1.example/checkin/1" />
          <span>Check in</span>
        </Button>
      </QrCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBarcode, OcButton, OcCodePlate } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-1 grid inline-size-full grid-rows-1fr align-items-stretch grid-cols-fit-44">
    <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
      <strong>With its text</strong>
      <div class="place-items-center grid min-inline-0"><OcBarcode format="QR" value="https://company1.example/order/1001" /></div>
    </div>
    <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
      <strong>Bare, level H</strong>
      <div class="place-items-center grid min-inline-0"><OcBarcode format="QR" level="H" variant="bare" :digits="false" value="CUSTOMER-1" /></div>
    </div>
    <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
      <strong>In a code plate</strong>
      <div class="place-items-center grid min-inline-0">
        <OcCodePlate mode="test" caption="Test">
          <OcBarcode format="QR" :digits="false" value="https://company1.example/test" />
        </OcCodePlate>
      </div>
    </div>
    <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
      <strong>In a button</strong>
      <div class="place-items-center grid min-inline-0">
        <OcButton variant="outline">
          <OcBarcode format="QR" :digits="false" value="https://company1.example/checkin/1" />
          <span>Check in</span>
        </OcButton>
      </div>
    </div>
  </div>
</template>
```

Blade:

```blade
{{-- once in the layout: <script type="module" src="/js/oc-barcode.js"></script> --}}
<div class="gap-1 grid inline-size-full grid-rows-1fr align-items-stretch grid-cols-fit-44">
    <div class="oc-card oc-card--p-1 gap-0.7 grid text-center min-inline-0 block-size-full grid-rows-auto-1fr">
        <strong>With its text</strong>
        <div class="place-items-center grid min-inline-0"><x-oc::barcode format="QR" value="https://company1.example/order/1001" /></div>
    </div>
    <div class="oc-card oc-card--p-1 gap-0.7 grid text-center min-inline-0 block-size-full grid-rows-auto-1fr">
        <strong>Bare, level H</strong>
        <div class="place-items-center grid min-inline-0"><x-oc::barcode format="QR" level="H" variant="bare" :digits="false" value="CUSTOMER-1" /></div>
    </div>
    <div class="oc-card oc-card--p-1 gap-0.7 grid text-center min-inline-0 block-size-full grid-rows-auto-1fr">
        <strong>In a code plate</strong>
        <div class="place-items-center grid min-inline-0">
            <x-oc::code-plate mode="test" caption="Test">
                <x-oc::barcode format="QR" :digits="false" value="https://company1.example/test" />
            </x-oc::code-plate>
        </div>
    </div>
    <div class="oc-card oc-card--p-1 gap-0.7 grid text-center min-inline-0 block-size-full grid-rows-auto-1fr">
        <strong>In a button</strong>
        <div class="place-items-center grid min-inline-0">
            <x-oc::button variant="outline">
                <x-oc::barcode format="QR" :digits="false" value="https://company1.example/checkin/1" />
                <span>Check in</span>
            </x-oc::button>
        </div>
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class OrderQr extends Component
{
    public int $order = 1001;

    public function next(): void
    {
        $this->order++;
    }

    public function render()
    {
        return view('livewire.order-qr');
    }
}

{{-- resources/views/livewire/order-qr.blade.php --}}
<div>
    <x-oc::barcode format="QR" :value="'https://company1.example/order/'.$order" wire:key="qr-{{ $order }}" />
    <button type="button" class="oc-btn oc-btn--outline" wire:click="next">Next order</button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- once: <script type="module" src="/js/oc-barcode.js"></script> -->
    <div class="gap-1 grid inline-size-full grid-rows-1fr align-items-stretch grid-cols-fit-44">
      <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
        <strong>With its text</strong>
        <div class="place-items-center grid min-inline-0">
          <figure class="oc-barcode" data-format="QR" data-value="https://company1.example/order/1001"></figure>
        </div>
      </div>
      <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
        <strong>Bare, level H</strong>
        <div class="place-items-center grid min-inline-0">
          <figure class="oc-barcode oc-barcode--bare" data-format="QR" data-level="H" data-value="CUSTOMER-1" data-digits="false"></figure>
        </div>
      </div>
      <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
        <strong>In a code plate</strong>
        <div class="place-items-center grid min-inline-0">
          <figure class="oc-code-plate" data-mode="test">
            <figure class="oc-barcode" data-format="QR" data-value="https://company1.example/test" data-digits="false"></figure>
            <figcaption class="oc-code-plate__caption">Test</figcaption>
          </figure>
        </div>
      </div>
      <div class="oc-card oc-card--p-1 gap-0.7 grid block-size-full min-inline-0 text-center grid-rows-auto-1fr">
        <strong>In a button</strong>
        <div class="place-items-center grid min-inline-0">
          <button class="oc-btn oc-btn--outline" type="button">
            <figure class="oc-barcode" data-format="QR" data-value="https://company1.example/checkin/1" data-digits="false"></figure>
            <span>Check in</span>
          </button>
        </div>
      </div>
    </div>
    """
}
```

To make barcodes (type a value, see it live, download a print-ready SVG) use the [Barcode maker block](https://omniaui.eu/ui/blocks/barcode-maker) of OmniaUI Pro. In your own code the free `barcodeFile(value, options)` gives the SVG text, for a label or a PDF.

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `figure.oc-barcode[data-value]` | The barcode. The script replaces its content with the SVG and the digits. |
| `data-format` | `auto` (default: 12–13 digits EAN-13, 7–8 EAN-8, 11 UPC-A, else Code 128), `EAN13`, `EAN8`, `UPC` or `CODE128`. |
| `data-format="QR"` + `data-level` | A QR code from the own encoder (0.18.0): numeric, alphanumeric or UTF-8 text, versions 1-40, error correction `L`, `M` (default), `Q` or `H`. Adds `.oc-barcode--qr`. Props `format="QR"` and `level`. |
| `.oc-barcode--qr` | Square SVG with a white quiet zone of 4 modules, black modules in every theme (also bare), print colors kept; the caption is the plain text and wraps. `--oc-barcode-qr-size` (8rem; hero 12rem, compact 4.5rem). Centred by default (`margin-inline: auto`); inside `.oc-btn` it stands above the label at 5rem (compact 3.5rem). Next to text in a flex row, set `margin-inline: 0`. |
| `encodeQr(text, { level, mask })` / `qrToSvg(matrix)` | Exported (0.18.0): the module matrix, version and mask, and its SVG; `barcodeFile(value, { format: "QR" })` gives a print-ready file. |
| `data-digits="false"` | Bars only, no digits. |
| `.oc-barcode--bare` | No white plate and no border (inside a card); bars and digits in the text color (0.17.0). Prop `variant="bare"`. |
| `.oc-barcode__group` + `data-group="false"` | The digits in groups: EAN-13 1 · 6 · 6, EAN-8 4 · 4, UPC-A 1 · 5 · 5 · 1; `data-group="false"` keeps one run (0.17.0). Prop `groupDigits`. `digitGroups(text, format)` is exported. |
| `.oc-barcode--hero / --compact` | Large (product page, label) or small (table cell). |
| `--oc-barcode-height` | Height of the bars (4rem). |
| `[data-error]` | Set when the value cannot be encoded (wrong check digit, non-ASCII in Code 128); the reason shows instead of bars. |
| `encodeBarcode(value, format)` | Exported: the module string and the text, for your own canvas or PDF. |
| `barcodeFile(value, { format, digits, moduleWidth, height })` | Exported: a standalone SVG file (white background, black bars, digits) as text, to download or print. |

The last example has a wrong check digit on purpose: EAN-13 checks it and shows the right one. Script: `npx omniaui copy-js barcode`, or `import { initBarcodes } from "@birdycom/omniaui/barcode.js"`. To read barcodes with a scanner see [Barcode input](./barcode-input.md).

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Barcode } from "@birdycom/omniaui-react";
<Barcode />
<!-- Vue -->
import { OcBarcode } from "@birdycom/omniaui-vue";
<OcBarcode />
<!-- Laravel Blade -->
<x-oc::barcode />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/barcode.json` (also in the npm package).

### React

#### `<Barcode>`

EAN-13, EAN-8, UPC-A, Code 128 or (0.18.0) a QR code as SVG (`figure.oc-barcode`); shows the reason when the value cannot be encoded.

| Prop | Type | Description |
| --- | --- | --- |
| `value` _required_ | `string` |  |
| `format` | `"auto" \| "EAN13" \| "EAN8" \| "UPC" \| "CODE128" \| "QR"` | 0.18.0: `"QR"` draws a QR code (own encoder, white quiet zone in every theme; `.oc-barcode--qr`). |
| `level` | `"L" \| "M" \| "Q" \| "H"` | 0.18.0: error correction of a QR code: L, M (default), Q or H. |
| `digits` | `boolean` | Digits under the bars. Default true. |
| `size` | `"md" \| "hero" \| "compact"` |  |
| `variant` | `"plate" \| "bare"` | `bare`: no white plate and border (inside a card); bars in currentColor. Default `plate`. |
| `groupDigits` | `boolean` | Group the digits like on a product (EAN-13 1 6 6, EAN-8 4 4, UPC-A 1 5 5 1). Default true. |
| `fallback` | `"code128"` | 0.17.1: `"code128"`: an EAN/UPC value that cannot be encoded (a wrong check digit) is drawn as Code 128 instead of an error; the figure then gets `data-fallback-used`. |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcBarcode>`

EAN-13, EAN-8, UPC-A or Code 128 as SVG; shows the reason when the value cannot be encoded. variant="bare": no white plate and border (inside a card). groupDigits (default true): EAN-13 1 6 6, EAN-8 4 4, UPC-A 1 5 5 1. format="QR" (0.18.0): a QR code from the own encoder (level L|M|Q|H, default M), white quiet zone in every theme. fallback="code128" (0.17.1): an EAN/UPC value that cannot be encoded (wrong check digit) is drawn as Code 128 (data-fallback-used).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` _required_ | `string` | — |  |
| `format` | `'auto' \| 'EAN13' \| 'EAN8' \| 'UPC' \| 'CODE128' \| 'QR'` | `'auto'` |  |
| `level` | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |  |
| `digits` | `boolean` | `true` |  |
| `size` | `'md' \| 'hero' \| 'compact'` | `'md'` |  |
| `variant` | `'plate' \| 'bare'` | `'plate'` |  |
| `groupDigits` | `boolean` | `true` |  |
| `fallback` | `'code128'` | — |  |

### Blade

#### `<x-oc::barcode>`

| Prop | Default |
| --- | --- |
| `value` | `''` |
| `format` | `'auto'` |
| `level` | `'M'` |
| `digits` | `true` |
| `size` | `'md'` |
| `variant` | `'plate'` |
| `groupDigits` | `true` |
| `fallback` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`margin-inline`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline) | ✓ 87 | ✓ 87 | ✓ 66 | ✓ 14.1 | ✓ 73 | ✓ 87 | ✓ 66 | ✓ 14.5 | ✓ 14.0 | ✓ 62 |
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
| `packages/ui/src/parts/media-barcode.css` | Styles |
| `packages/ui/snippets/barcode.html` | Copy-paste markup |
| `packages/react/src/components/Barcode.tsx` / `packages/vue/src/components/OcBarcode.vue` | Wrappers |
| `resources/views/components/barcode.blade.php` | Laravel: `<x-oc::barcode>` |
