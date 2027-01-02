# Code plate

Source: https://omniaui.eu/ui/components/code-plate (version 0.19.10)

A QR code or a barcode on its own white plate, with a caption on the plate. The plate is always light, so the code scans in either theme and prints well, and the caption travels with the code onto a photo, a screenshot or paper. Put any code inside: an `<img>` or `<svg>` from your QR library, or the OmniaUI [barcode](./barcode.md). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/code-plate.html`.

The plate is always white with a dark code (`color-scheme: light`), so phones scan it in the light and the dark theme. The caption sits on the plate itself: on a photo, a screenshot or a print of only the code, the label is still there. Switch the theme of this page: the plates stay the same. The last one is the small size for a list.

#### Code plate - with a caption

HTML:

```html
<div class="flex flex-wrap gap-2 w-full justify-center align-items-flex-start">
<figure class="oc-code-plate inline-size-11" data-mode="test">
  <img src="/img/samples/qr-company-1-test.svg" alt="QR code to join the test round of Company 1" width="176" height="176">
  <figcaption class="oc-code-plate__caption">Test</figcaption>
</figure>
<figure class="oc-code-plate inline-size-11" data-mode="live">
  <img src="/img/samples/qr-company-1-live.svg" alt="QR code to join the live round of Company 1" width="176" height="176">
  <figcaption class="oc-code-plate__caption">Live</figcaption>
</figure>
<figure class="oc-code-plate inline-size-11" data-mode="both">
  <img src="/img/samples/qr-company-1-live.svg" alt="QR code to join Company 1, test and live round" width="176" height="176">
  <figcaption class="oc-code-plate__caption"><span>Test</span><span>Live</span></figcaption>
</figure>
<figure class="oc-code-plate oc-code-plate--sm w-5.5" data-mode="live">
  <img src="/img/samples/qr-company-1-live.svg" alt="Small QR code for the live round" width="88" height="88">
  <figcaption class="oc-code-plate__caption">Live</figcaption>
</figure>
</div>
```

React:

```tsx
<CodePlate mode="test" caption="Test" className="inline-size-11">
  <img src={qrTest} alt="QR code to join the test round of Company 1" />
</CodePlate>
<CodePlate mode="both" labels={{ test: "Test", live: "Live" }} className="inline-size-11">
  <img src={qrShared} alt="QR code to join Company 1, test and live round" />
</CodePlate>
<CodePlate mode="live" caption="Live" size="sm" className="w-5.5">
  <img src={qrLive} alt="Small QR code for the live round" />
</CodePlate>
```

Vue:

```vue
<OcCodePlate mode="test" caption="Test" class="inline-size-11">
  <img :src="qrTest" alt="QR code to join the test round of Company 1" />
</OcCodePlate>
<OcCodePlate mode="both" class="inline-size-11"><img :src="qrShared" alt="QR code to join Company 1" /></OcCodePlate>
```

Blade:

```blade
<x-oc::code-plate mode="test" caption="Test" class="inline-size-11">
    <img src="{{ $qrTest }}" alt="QR code to join the test round of Company 1">
</x-oc::code-plate>
<x-oc::code-plate mode="both" class="inline-size-11"><img src="{{ $qrShared }}" alt="QR code to join Company 1"></x-oc::code-plate>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class JoinCodes extends Component
{
    public string $qrTest = '/img/samples/qr-company-1-test.svg';

    public string $qrLive = '/img/samples/qr-company-1-live.svg';

    public function render()
    {
        return view('livewire.join-codes');
    }
}

{{-- resources/views/livewire/join-codes.blade.php --}}
<div class="flex flex-wrap gap-2 w-full justify-center align-items-flex-start">
    <x-oc::code-plate mode="test" caption="Test" class="inline-size-11">
        <img src="{{ $qrTest }}" alt="QR code to join the test round of Company 1" width="176" height="176">
    </x-oc::code-plate>
    <x-oc::code-plate mode="live" caption="Live" class="inline-size-11">
        <img src="{{ $qrLive }}" alt="QR code to join the live round of Company 1" width="176" height="176">
    </x-oc::code-plate>
    {{-- mode both without a caption shows the two words --}}
    <x-oc::code-plate mode="both" class="inline-size-11">
        <img src="{{ $qrLive }}" alt="QR code to join Company 1, test and live round" width="176" height="176">
    </x-oc::code-plate>
    <x-oc::code-plate mode="live" caption="Live" size="sm" class="w-5.5">
        <img src="{{ $qrLive }}" alt="Small QR code for the live round" width="88" height="88">
    </x-oc::code-plate>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-2 w-full justify-center align-items-flex-start">
    <figure class="oc-code-plate inline-size-11" data-mode="test">
      <img src="/img/samples/qr-company-1-test.svg" alt="QR code to join the test round of Company 1" width="176" height="176">
      <figcaption class="oc-code-plate__caption">Test</figcaption>
    </figure>
    <figure class="oc-code-plate inline-size-11" data-mode="live">
      <img src="/img/samples/qr-company-1-live.svg" alt="QR code to join the live round of Company 1" width="176" height="176">
      <figcaption class="oc-code-plate__caption">Live</figcaption>
    </figure>
    <figure class="oc-code-plate inline-size-11" data-mode="both">
      <img src="/img/samples/qr-company-1-live.svg" alt="QR code to join Company 1, test and live round" width="176" height="176">
      <figcaption class="oc-code-plate__caption"><span>Test</span><span>Live</span></figcaption>
    </figure>
    <figure class="oc-code-plate oc-code-plate--sm w-5.5" data-mode="live">
      <img src="/img/samples/qr-company-1-live.svg" alt="Small QR code for the live round" width="88" height="88">
      <figcaption class="oc-code-plate__caption">Live</figcaption>
    </figure>
    </div>
    """
}
```

### In an accent card

The codes of one round together in an [accent card](./card.md#accent): the band names the round, the plate repeats it on the code. The live set is not in use yet (dashed). Both cards are equally high.

#### Code plate - in an accent card

HTML:

```html
<div class="oc-card-grid oc-card-grid--bands w-full oc-card-grid--min-16 oc-card-grid--gap-0.5">
  <article class="oc-card oc-card--accent oc-card--fill" data-tone="test">
    <div class="oc-card-band">
      <span class="oc-mode-badge oc-mode-badge--lg" data-mode="test">Test</span>
      <p class="oc-card-band__title">Test round<small>Scan to try the route.</small></p>
      <span class="oc-badge oc-badge--outline">Now active</span>
    </div>
    <div class="oc-card-content grid justify-items-center">
      <figure class="oc-code-plate inline-size-11" data-mode="test">
        <img src="/img/samples/qr-company-1-test.svg" alt="QR code to join the test round of Company 1" width="176" height="176">
        <figcaption class="oc-code-plate__caption">Test</figcaption>
      </figure>
    </div>
  </article>
  <article class="oc-card oc-card--accent oc-card--fill" data-tone="live" data-active="false">
    <div class="oc-card-band">
      <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
      <p class="oc-card-band__title">Live round<small>For the players on the day.</small></p>
    </div>
    <div class="oc-card-content grid justify-items-center">
      <figure class="oc-code-plate inline-size-11" data-mode="live">
        <img src="/img/samples/qr-company-1-live.svg" alt="QR code to join the live round of Company 1" width="176" height="176">
        <figcaption class="oc-code-plate__caption">Live</figcaption>
      </figure>
    </div>
  </article>
</div>
```

React:

```tsx
<Card accent="test" className="oc-card--fill">
  <CardBand start={<ModeBadge mode="test" size="lg" />} title="Test round" description="Scan to try the route."><Badge variant="outline">Now active</Badge></CardBand>
  <CardContent className="grid justify-items-center" >
    <CodePlate mode="test" caption="Test" className="inline-size-11"><img src={qrTest} alt="QR code to join the test round of Company 1" /></CodePlate>
  </CardContent>
</Card>
```

Vue:

```vue
<OcCard accent="test" class="oc-card--fill">
  <template #band><OcCardBand title="Test round" description="Scan to try the route."><template #start><OcModeBadge mode="test" size="lg" /></template></OcCardBand></template>
  <OcCodePlate mode="test" caption="Test" class="inline-size-11"><img :src="qrTest" alt="QR code to join the test round of Company 1" /></OcCodePlate>
</OcCard>
```

Blade:

```blade
<x-oc::card accent="test" class="oc-card--fill">
    <x-slot:band><x-oc::card-band title="Test round" description="Scan to try the route."><x-slot:start><x-oc::mode-badge mode="test" size="lg" /></x-slot:start></x-oc::card-band></x-slot:band>
    <x-oc::code-plate mode="test" caption="Test" class="inline-size-11"><img src="{{ $qrTest }}" alt="QR code to join the test round of Company 1"></x-oc::code-plate>
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RoundCodes extends Component
{
    public string $qrTest = '/img/samples/qr-company-1-test.svg';

    public string $qrLive = '/img/samples/qr-company-1-live.svg';

    public string $active = 'test';

    public function render()
    {
        return view('livewire.round-codes');
    }
}

{{-- resources/views/livewire/round-codes.blade.php --}}
<x-oc::card.grid bands min="16rem" gap="0.5rem">
    <x-oc::card accent="test" :inactive="$active !== 'test'" fill>
        <x-slot:band>
            <x-oc::card-band title="Test round" description="Scan to try the route.">
                <x-slot:start><x-oc::mode-badge mode="test" size="lg" /></x-slot:start>
                @if ($active === 'test')<x-oc::badge variant="outline">Now active</x-oc::badge>@endif
            </x-oc::card-band>
        </x-slot:band>
        <div class="grid justify-items-center">
            <x-oc::code-plate mode="test" caption="Test" class="inline-size-11"><img src="{{ $qrTest }}" alt="QR code to join the test round of Company 1" width="176" height="176"></x-oc::code-plate>
        </div>
    </x-oc::card>
    <x-oc::card accent="live" :inactive="$active !== 'live'" fill>
        <x-slot:band>
            <x-oc::card-band title="Live round" description="For the players on the day.">
                <x-slot:start><x-oc::mode-badge mode="live" size="lg" /></x-slot:start>
                @if ($active === 'live')<x-oc::badge variant="outline">Now active</x-oc::badge>@endif
            </x-oc::card-band>
        </x-slot:band>
        <div class="grid justify-items-center">
            <x-oc::code-plate mode="live" caption="Live" class="inline-size-11"><img src="{{ $qrLive }}" alt="QR code to join the live round of Company 1" width="176" height="176"></x-oc::code-plate>
        </div>
    </x-oc::card>
</x-oc::card.grid>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--bands w-full oc-card-grid--min-16 oc-card-grid--gap-0.5">
      <article class="oc-card oc-card--accent oc-card--fill" data-tone="test">
        <div class="oc-card-band">
          <span class="oc-mode-badge oc-mode-badge--lg" data-mode="test">Test</span>
          <p class="oc-card-band__title">Test round<small>Scan to try the route.</small></p>
          <span class="oc-badge oc-badge--outline">Now active</span>
        </div>
        <div class="oc-card-content grid justify-items-center">
          <figure class="oc-code-plate inline-size-11" data-mode="test">
            <img src="/img/samples/qr-company-1-test.svg" alt="QR code to join the test round of Company 1" width="176" height="176">
            <figcaption class="oc-code-plate__caption">Test</figcaption>
          </figure>
        </div>
      </article>
      <article class="oc-card oc-card--accent oc-card--fill" data-tone="live" data-active="false">
        <div class="oc-card-band">
          <span class="oc-mode-badge oc-mode-badge--lg" data-mode="live">Live</span>
          <p class="oc-card-band__title">Live round<small>For the players on the day.</small></p>
        </div>
        <div class="oc-card-content grid justify-items-center">
          <figure class="oc-code-plate inline-size-11" data-mode="live">
            <img src="/img/samples/qr-company-1-live.svg" alt="QR code to join the live round of Company 1" width="176" height="176">
            <figcaption class="oc-code-plate__caption">Live</figcaption>
          </figure>
        </div>
      </article>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/app-mode-badge.css`. The plate uses fixed palette colors (white plate, dark text); the caption takes the mode colors `--oc-mode-test` / `--oc-mode-live`.

| Class / attribute | Description |
| --- | --- |
| `figure.oc-code-plate` | The white plate, always light (`color-scheme: light`). Set its width; the code inside fills it. |
| `.oc-code-plate__caption` | The caption under the code, on the plate: uppercase, bold, centred |
| `data-mode="test \| live \| both"` | The caption in the mode colors; `both` takes two spans in the caption |
| `--sm` | Small plate for a code of about 72 to 96px (a list of codes) |
| `@media print` | The caption colors are printed (`print-color-adjust: exact`) |

### Accessibility

- Give the code image an`alt`that says what it opens, including the mode ("QR code to join the test round").
- The caption is real text; keep it short (one or two words), it does not wrap.

## Framework wrappers

The code goes in as children (a slot in Vue and Blade). `caption`, `mode` (`test`, `live`, `both`: without a caption, `both` shows the two words), `size="sm"`.

```html
<!-- React -->
<CodePlate mode="live" caption="Live"><img src={qr} alt="QR code to join the live round" /></CodePlate>
<!-- Vue -->
<OcCodePlate mode="both"><img :src="qr" alt="QR code to join Company 1" /></OcCodePlate>
<!-- Laravel Blade -->
<x-oc::code-plate mode="test" caption="Test"><img src="{{ $qr }}" alt="QR code to join the test round"></x-oc::code-plate>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/code-plate.json` (also in the npm package).

### React

#### `<CodePlate>`

`figure.oc-code-plate`: the code (children) and its caption on one white plate.

| Prop | Type | Description |
| --- | --- | --- |
| `caption` | `ReactNode` | Caption on the plate under the code. With mode="both" and no caption: the two words side by side. |
| `mode` | `Mode` | Colors the caption in the mode colors. |
| `labels` | `{ test?: ReactNode; live?: ReactNode }` | Words for mode="both" (default { test: "Test", live: "Live" }). |
| `size` | `"sm" \| "md"` | Small plate (for a code of about 72px). |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcCodePlate>`

A QR code or barcode (default slot) on its own white plate with a caption on the plate (also on a photo or print). Props: caption, mode (test | live | both: caption colors; "both" without caption shows the two words), size (sm | md). Slot `caption` replaces the caption text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `caption` | `string` | — |  |
| `mode` | `'test' \| 'live' \| 'both'` | — |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |
| `labels` | `{ test?: string; live?: string }` | — |  |

| Slot |
| --- |
| `default` |
| `caption` |

### Blade

#### `<x-oc::code-plate>`

| Prop | Default |
| --- | --- |
| `caption` | `null` |
| `mode` | `null` |
| `size` | `'md'` |
| `test` | `'Test'` |
| `live` | `'Live'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`figure`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/figure) | ✓ 8 | ✓ 12 | ✓ 4 | ✓ 5.1 | ✓ 11 | ✓ 18 | ✓ 4 | ✓ 5 | ✓ 1.0 | ✓ 11 |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`print-color-adjust`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust) | ✓ 136 (earlier ◐ -webkit- 17) | ✓ 136 (earlier ◐ -webkit- 79) | ✓ 97 (earlier ◐ 48) | ✓ 15.4 (earlier ◐ -webkit- 6) | ✓ 121 (earlier ◐ -webkit- 15) | ✓ 136 (earlier ◐ -webkit- 18) | ✓ 97 (earlier ◐ 48) | ✓ 15.4 (earlier ◐ -webkit- 6) | ✓ 29.0 (earlier ◐ -webkit- 1.0) | ✓ 90 (earlier ◐ -webkit- 14) |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-mode-badge.css` | Styles (mode badge, accent card, code plate) |
| `packages/ui/snippets/code-plate.html` | Copy-paste markup |
| `packages/react/src/components/CodePlate.tsx / packages/vue/src/components/OcCodePlate.vue` | Wrappers |
| `resources/views/components/code-plate.blade.php` | Laravel: `<x-oc::code-plate>` |

### Related pages

[Mode badge](./mode-badge.md) · [Card: accent band](./card.md#accent) · [Barcode](./barcode.md)
