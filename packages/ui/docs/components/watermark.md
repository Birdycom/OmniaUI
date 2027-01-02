# Watermark

Source: https://omniaui.eu/ui/components/watermark (version 0.19.10)

A light layer with large text such as _Concept_, _Draft_ or _Sample_ over an image, a card or a live frame. Clicks go straight through to what is underneath, and the text scales with the box. Plain CSS, no JavaScript. [All components](../components.md).

## Examples

Put `.oc-watermark` as the last child of a positioned box (the utility `relative`), with the text in a `<span>`.

#### Over an image

HTML:

```html
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
  <span class="oc-media-art oc-media-art--3" role="img" aria-label="Kitchen, design"></span>
  <span class="oc-watermark" aria-hidden="true"><span>Concept</span></span>
</figure>
```

React:

```tsx
<figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
  <span className="oc-media-art oc-media-art--3" role="img" aria-label="Kitchen, design" />
  <Watermark text="Concept" />
</figure>
```

Vue:

```vue
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
  <span class="oc-media-art oc-media-art--3" role="img" aria-label="Kitchen, design"></span>
  <OcWatermark text="Concept" />
</figure>
```

Blade:

```blade
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--3" role="img" aria-label="Kitchen, design"></span>
    <x-oc::watermark text="Concept" />
</figure>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DesignPreview extends Component
{
    public string $status = 'concept';

    public function render()
    {
        return view('livewire.design-preview');
    }
}

{{-- resources/views/livewire/design-preview.blade.php --}}
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--3" role="img" aria-label="Kitchen, design"></span>
    @if ($status === 'concept')
        <x-oc::watermark text="Concept" />
    @endif
</figure>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
      <span class="oc-media-art oc-media-art--3" role="img" aria-label="Kitchen, design"></span>
      <span class="oc-watermark" aria-hidden="true"><span>Concept</span></span>
    </figure>
    """
}
```

### Over a card

`--straight` for horizontal text and `--destructive` for "not final". The button stays clickable through the layer.

#### Watermark - card

HTML:

```html
<article class="oc-card relative">
  <div class="oc-card-header"><h3 class="oc-card-title">Quote 2026-014</h3><p class="oc-card-description">Kitchen renovation, Hasselt</p></div>
  <div class="oc-card-content">Valid for 30 days. Prices include VAT.</div>
  <div class="oc-card-footer"><button class="oc-btn" type="button">Accept the quote</button></div>
  <span class="oc-watermark oc-watermark--straight oc-watermark--destructive" aria-hidden="true"><span>Draft</span></span>
</article>
```

React:

```tsx
<Card className="relative">
  <CardHeader><CardTitle>Quote 2026-014</CardTitle><CardDescription>Kitchen renovation, Hasselt</CardDescription></CardHeader>
  <CardContent>Valid for 30 days. Prices include VAT.</CardContent>
  <CardFooter><Button>Accept the quote</Button></CardFooter>
  <Watermark text="Draft" variant="straight" tone="destructive" />
</Card>
```

Vue:

```vue
<OcCard class="relative" title="Quote 2026-014" description="Kitchen renovation, Hasselt">
  Valid for 30 days. Prices include VAT.
  <template #footer>
    <OcButton>Accept the quote</OcButton>
    <OcWatermark text="Draft" variant="straight" tone="destructive" />
  </template>
</OcCard>
```

Blade:

```blade
<x-oc::card class="relative" title="Quote 2026-014" description="Kitchen renovation, Hasselt">
    Valid for 30 days. Prices include VAT.
    <x-slot:footer>
        <x-oc::button>Accept the quote</x-oc::button>
        <x-oc::watermark text="Draft" variant="straight" tone="destructive" />
    </x-slot:footer>
</x-oc::card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class QuoteCard extends Component
{
    public string $number = '2026-014';

    public bool $draft = true;

    public function accept(): void
    {
        $this->draft = false;
    }

    public function render()
    {
        return view('livewire.quote-card');
    }
}

{{-- resources/views/livewire/quote-card.blade.php --}}
<div>
    <x-oc::card class="relative" title="Quote {{ $number }}" description="Kitchen renovation, Hasselt">
        Valid for 30 days. Prices include VAT.
        <x-slot:footer>
            <x-oc::button wire:click="accept">Accept the quote</x-oc::button>
            @if ($draft)
                <x-oc::watermark text="Draft" variant="straight" tone="destructive" />
            @endif
        </x-slot:footer>
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-card relative">
      <div class="oc-card-header"><h3 class="oc-card-title">Quote 2026-014</h3><p class="oc-card-description">Kitchen renovation, Hasselt</p></div>
      <div class="oc-card-content">Valid for 30 days. Prices include VAT.</div>
      <div class="oc-card-footer"><button class="oc-btn" type="button">Accept the quote</button></div>
      <span class="oc-watermark oc-watermark--straight oc-watermark--destructive" aria-hidden="true"><span>Draft</span></span>
    </article>
    """
}
```

### Tones

Four colors for the same stamp: grey, the brand color, red and white. Pick the one that reads on what is under it.

#### Watermark - tones

HTML:

```html
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014
  <br>
  Valid for 30 days.
  <span class="oc-watermark oc-watermark--straight" aria-hidden="true"><span>Draft</span></span>
</div>
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014
  <br>
  Valid for 30 days.
  <span class="oc-watermark oc-watermark--straight oc-watermark--primary" aria-hidden="true">
    <span>Draft</span>
  </span>
</div>
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014
  <br>
  Valid for 30 days.
  <span class="oc-watermark oc-watermark--straight oc-watermark--destructive" aria-hidden="true">
    <span>Draft</span>
  </span>
</div>
<div class="relative p-0.7 round-theme overflow-hidden text-white-50 block-size-6 bg-duskblue-90">
  Quote 2026-014
  <br>
  Valid for 30 days.
  <span class="oc-watermark oc-watermark--straight oc-watermark--light" aria-hidden="true">
    <span>Draft</span>
  </span>
</div>
```

React:

```tsx
<div className="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br />Valid for 30 days.
  <Watermark text="Draft" variant="straight" />
</div>
<div className="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br />Valid for 30 days.
  <Watermark text="Draft" variant="straight" tone="primary" />
</div>
<div className="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br />Valid for 30 days.
  <Watermark text="Draft" variant="straight" tone="destructive" />
</div>
<div className="relative p-0.7 round-theme overflow-hidden text-white-50 block-size-6 bg-duskblue-90">
  Quote 2026-014<br />Valid for 30 days.
  <Watermark text="Draft" variant="straight" tone="light" />
</div>
```

Vue:

```vue
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br />Valid for 30 days.
  <OcWatermark text="Draft" variant="straight" />
</div>
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br />Valid for 30 days.
  <OcWatermark text="Draft" variant="straight" tone="primary" />
</div>
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br />Valid for 30 days.
  <OcWatermark text="Draft" variant="straight" tone="destructive" />
</div>
<div class="relative p-0.7 round-theme overflow-hidden text-white-50 block-size-6 bg-duskblue-90">
  Quote 2026-014<br />Valid for 30 days.
  <OcWatermark text="Draft" variant="straight" tone="light" />
</div>
```

Blade:

```blade
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br>Valid for 30 days.
  <x-oc::watermark text="Draft" variant="straight" />
</div>
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br>Valid for 30 days.
  <x-oc::watermark text="Draft" variant="straight" tone="primary" />
</div>
<div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
  Quote 2026-014<br>Valid for 30 days.
  <x-oc::watermark text="Draft" variant="straight" tone="destructive" />
</div>
<div class="relative p-0.7 round-theme overflow-hidden text-white-50 block-size-6 bg-duskblue-90">
  Quote 2026-014<br>Valid for 30 days.
  <x-oc::watermark text="Draft" variant="straight" tone="light" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DraftStamps extends Component
{
    /** @var list<string> */
    public array $tones = ['default', 'primary', 'destructive', 'light'];

    public function render()
    {
        return view('livewire.draft-stamps');
    }
}

{{-- resources/views/livewire/draft-stamps.blade.php --}}
<div>
    @foreach ($tones as $tone)
        <div @class(['relative p-0.7 round-theme overflow-hidden block-size-6', 'bg-card' => $tone !== 'light', 'text-white-50 bg-duskblue-90' => $tone === 'light'])>
            Quote 2026-014<br>Valid for 30 days.
            <x-oc::watermark text="Draft" variant="straight" :tone="$tone" />
        </div>
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
      Quote 2026-014
      <br>
      Valid for 30 days.
      <span class="oc-watermark oc-watermark--straight" aria-hidden="true"><span>Draft</span></span>
    </div>
    <div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
      Quote 2026-014
      <br>
      Valid for 30 days.
      <span class="oc-watermark oc-watermark--straight oc-watermark--primary" aria-hidden="true">
        <span>Draft</span>
      </span>
    </div>
    <div class="relative p-0.7 round-theme overflow-hidden block-size-6 bg-card">
      Quote 2026-014
      <br>
      Valid for 30 days.
      <span class="oc-watermark oc-watermark--straight oc-watermark--destructive" aria-hidden="true">
        <span>Draft</span>
      </span>
    </div>
    <div class="relative p-0.7 round-theme overflow-hidden text-white-50 block-size-6 bg-duskblue-90">
      Quote 2026-014
      <br>
      Valid for 30 days.
      <span class="oc-watermark oc-watermark--straight oc-watermark--light" aria-hidden="true">
        <span>Draft</span>
      </span>
    </div>
    """
}
```

### Tiled

`--tile` repeats the text over the whole box, for proofs and previews you hand out. Give it one span per repeat; `--light` keeps it readable on a dark image.

#### Watermark - tiled

HTML:

```html
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
  <span class="oc-media-art oc-media-art--5" role="img" aria-label="Passive house, photo"></span>
  <span class="oc-watermark oc-watermark--tile oc-watermark--light" aria-hidden="true"><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span></span>
</figure>
```

React:

```tsx
<figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
  <span className="oc-media-art oc-media-art--5" role="img" aria-label="Passive house, photo" />
  <Watermark text="Sample" variant="tile" tone="light" repeat={12} />
</figure>
```

Vue:

```vue
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
  <span class="oc-media-art oc-media-art--5" role="img" aria-label="Passive house, photo"></span>
  <OcWatermark text="Sample" variant="tile" tone="light" :repeat="12" />
</figure>
```

Blade:

```blade
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--5" role="img" aria-label="Passive house, photo"></span>
    <x-oc::watermark text="Sample" variant="tile" tone="light" :repeat="12" />
</figure>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PhotoSample extends Component
{
    public bool $licensed = false;

    public function render()
    {
        return view('livewire.photo-sample');
    }
}

{{-- resources/views/livewire/photo-sample.blade.php --}}
<figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--5" role="img" aria-label="Passive house, photo"></span>
    @unless ($licensed)
        <x-oc::watermark text="Sample" variant="tile" tone="light" :repeat="12" />
    @endunless
</figure>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
      <span class="oc-media-art oc-media-art--5" role="img" aria-label="Passive house, photo"></span>
      <span class="oc-watermark oc-watermark--tile oc-watermark--light" aria-hidden="true"><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span><span>Sample</span></span>
    </figure>
    """
}
```

### Corner stamp

`--corner` (bottom right) or `--corner-top` (top right): a small label instead of text across the middle.

#### Watermark - corner

HTML:

```html
<div class="grid gap-1 w-full md:grid-cols-2">
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--6" role="img" aria-label="Garden terrace, photo"></span>
    <span class="oc-watermark oc-watermark--corner" aria-hidden="true"><span>Preview</span></span>
  </figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--4" role="img" aria-label="Family house, photo"></span>
    <span class="oc-watermark oc-watermark--corner-top oc-watermark--primary" aria-hidden="true"><span>Concept</span></span>
  </figure>
</div>
```

React:

```tsx
<div className="grid gap-1 w-full md:grid-cols-2">
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span className="oc-media-art oc-media-art--6" role="img" aria-label="Garden terrace, photo" />
    <Watermark text="Preview" variant="corner" />
  </figure>
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span className="oc-media-art oc-media-art--4" role="img" aria-label="Family house, photo" />
    <Watermark text="Concept" variant="corner-top" tone="primary" />
  </figure>
</div>
```

Vue:

```vue
<div class="grid gap-1 w-full md:grid-cols-2">
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--6" role="img" aria-label="Garden terrace, photo"></span>
    <OcWatermark text="Preview" variant="corner" />
  </figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--4" role="img" aria-label="Family house, photo"></span>
    <OcWatermark text="Concept" variant="corner-top" tone="primary" />
  </figure>
</div>
```

Blade:

```blade
<div class="grid gap-1 w-full md:grid-cols-2">
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--6" role="img" aria-label="Garden terrace, photo"></span>
        <x-oc::watermark text="Preview" variant="corner" />
    </figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--4" role="img" aria-label="Family house, photo"></span>
        <x-oc::watermark text="Concept" variant="corner-top" tone="primary" />
    </figure>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PhotoCorners extends Component
{
    public function render()
    {
        return view('livewire.photo-corners');
    }
}

{{-- resources/views/livewire/photo-corners.blade.php --}}
<div class="grid gap-1 w-full md:grid-cols-2">
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--6" role="img" aria-label="Garden terrace, photo"></span>
        <x-oc::watermark text="Preview" variant="corner" />
    </figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--4" role="img" aria-label="Family house, photo"></span>
        <x-oc::watermark text="Concept" variant="corner-top" tone="primary" />
    </figure>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 w-full md:grid-cols-2">
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--6" role="img" aria-label="Garden terrace, photo"></span>
        <span class="oc-watermark oc-watermark--corner" aria-hidden="true"><span>Preview</span></span>
      </figure>
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--4" role="img" aria-label="Family house, photo"></span>
        <span class="oc-watermark oc-watermark--corner-top oc-watermark--primary" aria-hidden="true"><span>Concept</span></span>
      </figure>
    </div>
    """
}
```

### With a logo or an icon

An `<img>` logo keeps its own colors at the watermark opacity (`--mono` makes it gray); an inline `<svg>` icon takes the watermark color. `.oc-watermark__stack` puts a mark above a word; logos and icons also tile.

#### Watermark - logo and icon

HTML:

```html
<div class="grid gap-1 w-full md:grid-cols-2">
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--2" role="img" aria-label="Product photo"></span>
    <span class="oc-watermark" aria-hidden="true"><img src="/favicon.svg" alt=""></span>
  </figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--3" role="img" aria-label="Product photo"></span>
    <span class="oc-watermark oc-watermark--mono oc-watermark--straight" aria-hidden="true"><img src="/favicon.svg" alt=""></span>
  </figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--5" role="img" aria-label="Private photo"></span>
    <span class="oc-watermark oc-watermark--light oc-watermark--straight" aria-hidden="true"><span class="oc-watermark__stack"><svg data-icon="mdi:lock-outline" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17a2 2 0 0 1-2-2c0-1.11.89-2 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2m6 3V10H6v10zm0-12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h1V6a5 5 0 0 1 5-5a5 5 0 0 1 5 5v2zm-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3" /></svg><span>Private</span></span></span>
  </figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--6" role="img" aria-label="Design"></span>
    <span class="oc-watermark oc-watermark--tile" aria-hidden="true"><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""></span>
  </figure>
</div>
```

React:

```tsx
<div className="grid gap-1 w-full md:grid-cols-2">
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span className="oc-media-art oc-media-art--2" role="img" aria-label="Product photo" />
    <Watermark text={<img src="/favicon.svg" alt="" />} />
  </figure>
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span className="oc-media-art oc-media-art--3" role="img" aria-label="Product photo" />
    <Watermark text={<img src="/favicon.svg" alt="" />} variant="straight" mono />
  </figure>
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span className="oc-media-art oc-media-art--5" role="img" aria-label="Private photo" />
    <Watermark text={<span className="oc-watermark__stack"><Webicon name="mdi:lock-outline" bare /><span>Private</span></span>} variant="straight" tone="light" />
  </figure>
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span className="oc-media-art oc-media-art--6" role="img" aria-label="Design" />
    <Watermark text={<img src="/favicon.svg" alt="" />} variant="tile" repeat={30} />
  </figure>
</div>
```

Vue:

```vue
<div class="grid gap-1 w-full md:grid-cols-2">
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--2" role="img" aria-label="Product photo"></span>
    <OcWatermark><template #mark><img src="/favicon.svg" alt=""></template></OcWatermark>
  </figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--3" role="img" aria-label="Product photo"></span>
    <OcWatermark variant="straight" mono><template #mark><img src="/favicon.svg" alt=""></template></OcWatermark>
  </figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--5" role="img" aria-label="Private photo"></span>
    <OcWatermark variant="straight" tone="light">
      <template #mark><span class="oc-watermark__stack"><OcWebicon name="mdi:lock-outline" bare /><span>Private</span></span></template>
    </OcWatermark>
  </figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
    <span class="oc-media-art oc-media-art--6" role="img" aria-label="Design"></span>
    <OcWatermark variant="tile" :repeat="30"><template #mark><img src="/favicon.svg" alt=""></template></OcWatermark>
  </figure>
</div>
```

Blade:

```blade
<div class="grid gap-1 w-full md:grid-cols-2">
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--2" role="img" aria-label="Product photo"></span>
        <x-oc::watermark><x-slot:mark><img src="/favicon.svg" alt=""></x-slot:mark></x-oc::watermark>
    </figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--3" role="img" aria-label="Product photo"></span>
        <x-oc::watermark variant="straight" mono><x-slot:mark><img src="/favicon.svg" alt=""></x-slot:mark></x-oc::watermark>
    </figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--5" role="img" aria-label="Private photo"></span>
        <x-oc::watermark variant="straight" tone="light">
            <x-slot:mark><span class="oc-watermark__stack"><x-oc::webicon name="mdi:lock-outline" bare /><span>Private</span></span></x-slot:mark>
        </x-oc::watermark>
    </figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--6" role="img" aria-label="Design"></span>
        <x-oc::watermark variant="tile" :repeat="30"><x-slot:mark><img src="/favicon.svg" alt=""></x-slot:mark></x-oc::watermark>
    </figure>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BrandedPhotos extends Component
{
    public string $logo = '/favicon.svg';

    public bool $private = true;

    public function render()
    {
        return view('livewire.branded-photos');
    }
}

{{-- resources/views/livewire/branded-photos.blade.php --}}
<div class="grid gap-1 w-full md:grid-cols-2">
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--2" role="img" aria-label="Product photo"></span>
        <x-oc::watermark><x-slot:mark><img src="{{ $logo }}" alt=""></x-slot:mark></x-oc::watermark>
    </figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--3" role="img" aria-label="Product photo"></span>
        <x-oc::watermark variant="straight" mono><x-slot:mark><img src="{{ $logo }}" alt=""></x-slot:mark></x-oc::watermark>
    </figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--5" role="img" aria-label="Private photo"></span>
        @if ($private)
            <x-oc::watermark variant="straight" tone="light">
                <x-slot:mark><span class="oc-watermark__stack"><x-oc::webicon name="mdi:lock-outline" bare /><span>Private</span></span></x-slot:mark>
            </x-oc::watermark>
        @endif
    </figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--6" role="img" aria-label="Design"></span>
        <x-oc::watermark variant="tile" :repeat="30"><x-slot:mark><img src="{{ $logo }}" alt=""></x-slot:mark></x-oc::watermark>
    </figure>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 w-full md:grid-cols-2">
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--2" role="img" aria-label="Product photo"></span>
        <span class="oc-watermark" aria-hidden="true"><img src="/favicon.svg" alt=""></span>
      </figure>
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--3" role="img" aria-label="Product photo"></span>
        <span class="oc-watermark oc-watermark--mono oc-watermark--straight" aria-hidden="true"><img src="/favicon.svg" alt=""></span>
      </figure>
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--5" role="img" aria-label="Private photo"></span>
        <span class="oc-watermark oc-watermark--light oc-watermark--straight" aria-hidden="true"><span class="oc-watermark__stack"><svg data-icon="mdi:lock-outline" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17a2 2 0 0 1-2-2c0-1.11.89-2 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2m6 3V10H6v10zm0-12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h1V6a5 5 0 0 1 5-5a5 5 0 0 1 5 5v2zm-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3" /></svg><span>Private</span></span></span>
      </figure>
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg">
        <span class="oc-media-art oc-media-art--6" role="img" aria-label="Design"></span>
        <span class="oc-watermark oc-watermark--tile" aria-hidden="true"><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""><img src="/favicon.svg" alt=""></span>
      </figure>
    </div>
    """
}
```

### Tones and your own angle

Default, `--primary`, `--destructive` and `--light`; the tokens set color, opacity, angle and size.

#### Watermark - tones

HTML:

```html
<div class="grid gap-1 w-full md:grid-cols-2">
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art" role="img" aria-label="Design"></span><span class="oc-watermark" aria-hidden="true"><span>Concept</span></span></figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--2" role="img" aria-label="Design"></span><span class="oc-watermark oc-watermark--primary" aria-hidden="true"><span>Concept</span></span></figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--3" role="img" aria-label="Design"></span><span class="oc-watermark oc-watermark--destructive" aria-hidden="true"><span>Void</span></span></figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--4" role="img" aria-label="Design"></span><span class="oc-watermark oc-watermark--tilt-12 oc-watermark--opacity-25" aria-hidden="true"><span>Mock-up</span></span></figure>
</div>
```

React:

```tsx
import type { CSSProperties } from "react";

<div className="grid gap-1 w-full md:grid-cols-2">
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span className="oc-media-art" role="img" aria-label="Design" /><Watermark text="Concept" /></figure>
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span className="oc-media-art oc-media-art--2" role="img" aria-label="Design" /><Watermark text="Concept" tone="primary" /></figure>
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span className="oc-media-art oc-media-art--3" role="img" aria-label="Design" /><Watermark text="Void" tone="destructive" /></figure>
  <figure className="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span className="oc-media-art oc-media-art--4" role="img" aria-label="Design" /><Watermark text="Mock-up" className="oc-watermark--tilt-12 oc-watermark--opacity-25" /></figure>
</div>
```

Vue:

```vue
<div class="grid gap-1 w-full md:grid-cols-2">
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art" role="img" aria-label="Design"></span><OcWatermark text="Concept" /></figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--2" role="img" aria-label="Design"></span><OcWatermark text="Concept" tone="primary" /></figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--3" role="img" aria-label="Design"></span><OcWatermark text="Void" tone="destructive" /></figure>
  <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--4" role="img" aria-label="Design"></span><OcWatermark text="Mock-up" class="oc-watermark--tilt-12 oc-watermark--opacity-25" /></figure>
</div>
```

Blade:

```blade
<div class="grid gap-1 w-full md:grid-cols-2">
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art" role="img" aria-label="Design"></span><x-oc::watermark text="Concept" /></figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--2" role="img" aria-label="Design"></span><x-oc::watermark text="Concept" tone="primary" /></figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--3" role="img" aria-label="Design"></span><x-oc::watermark text="Void" tone="destructive" /></figure>
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--4" role="img" aria-label="Design"></span><x-oc::watermark text="Mock-up" class="oc-watermark--tilt-12 oc-watermark--opacity-25" /></figure>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DesignStates extends Component
{
    /** @var list<array{text: string, tone: string}> */
    public array $designs = [
        ['text' => 'Concept', 'tone' => 'default'],
        ['text' => 'Concept', 'tone' => 'primary'],
        ['text' => 'Void', 'tone' => 'destructive'],
    ];

    public function render()
    {
        return view('livewire.design-states');
    }
}

{{-- resources/views/livewire/design-states.blade.php --}}
<div class="grid gap-1 w-full md:grid-cols-2">
    @foreach ($designs as $i => $design)
        <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg" wire:key="design-{{ $i }}">
            <span @class(['oc-media-art', 'oc-media-art--'.($i + 1) => $i > 0]) role="img" aria-label="Design"></span>
            <x-oc::watermark :text="$design['text']" :tone="$design['tone']" />
        </figure>
    @endforeach
    <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--4" role="img" aria-label="Design"></span><x-oc::watermark text="Mock-up" class="oc-watermark--tilt-12 oc-watermark--opacity-25" /></figure>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="grid gap-1 w-full md:grid-cols-2">
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art" role="img" aria-label="Design"></span><span class="oc-watermark" aria-hidden="true"><span>Concept</span></span></figure>
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--2" role="img" aria-label="Design"></span><span class="oc-watermark oc-watermark--primary" aria-hidden="true"><span>Concept</span></span></figure>
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--3" role="img" aria-label="Design"></span><span class="oc-watermark oc-watermark--destructive" aria-hidden="true"><span>Void</span></span></figure>
      <figure class="relative m-0 w-full aspect-16 overflow-hidden rounded-lg"><span class="oc-media-art oc-media-art--4" role="img" aria-label="Design"></span><span class="oc-watermark oc-watermark--tilt-12 oc-watermark--opacity-25" aria-hidden="true"><span>Mock-up</span></span></figure>
    </div>
    """
}
```

### Over a browser frame

For a site that is not live yet: the watermark sits on the frame body, under the bar.

#### Watermark - browser frame

HTML:

```html
<span class="oc-browser-frame w-full">
  <span class="oc-browser-frame__bar"><i></i><i></i><i></i></span>
  <span class="oc-browser-frame__body relative oc-media-art">
    <span class="oc-watermark oc-watermark--light" aria-hidden="true"><span>Concept</span></span>
  </span>
</span>
```

React:

```tsx
<BrowserFrame minimal className="w-full">
  <div className="relative oc-media-art" >
    <Watermark text="Concept" tone="light" />
  </div>
</BrowserFrame>
```

Vue:

```vue
<OcBrowserFrame minimal class="w-full">
  <div class="relative oc-media-art" >
    <OcWatermark text="Concept" tone="light" />
  </div>
</OcBrowserFrame>
```

Blade:

```blade
<x-oc::browser-frame minimal class="w-full">
    <div class="relative oc-media-art" >
        <x-oc::watermark text="Concept" tone="light" />
    </div>
</x-oc::browser-frame>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SitePreview extends Component
{
    public bool $published = false;

    public function render()
    {
        return view('livewire.site-preview');
    }
}

{{-- resources/views/livewire/site-preview.blade.php --}}
<div>
    <x-oc::browser-frame minimal class="w-full">
        <div class="relative oc-media-art" >
            @unless ($published)
                <x-oc::watermark text="Concept" tone="light" />
            @endunless
        </div>
    </x-oc::browser-frame>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-browser-frame w-full">
      <span class="oc-browser-frame__bar"><i></i><i></i><i></i></span>
      <span class="oc-browser-frame__body relative oc-media-art">
        <span class="oc-watermark oc-watermark--light" aria-hidden="true"><span>Concept</span></span>
      </span>
    </span>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-watermark.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-watermark` | The layer: last child of a positioned box, text in a `<span>`; click-through, `aria-hidden` |
| `--straight` | Horizontal text instead of slanted |
| `--tile` | Repeat the text over the whole box (one span per repeat) |
| `--corner / --corner-top` | A small stamp bottom right / top right |
| `--light / --primary / --destructive` | White (dark images), brand color, red |
| `> img` / `> svg` | A logo (own colors at the watermark opacity) or an icon (takes the watermark color) instead of text |
| `--mono` | Makes an `<img>` logo a flat gray stamp |
| `.oc-watermark__stack` | A logo or icon above a word, in one span |
| `--oc-watermark-color / -opacity / -angle / -size` | Tokens for your own look (default: foreground at 12%, -18deg, scales with the box) |
| `--oc-watermark-mark` | Width of a logo or icon (default 40% of the box) |

The text is decorative (`aria-hidden`). When "draft" matters, say it in the content as well, for example in the title.

## Framework wrappers

The same markup and classes as React, Vue and Blade components.

```html
<!-- React -->
<figure className="relative"><img src="…" alt="…" /><Watermark text="Draft" variant="straight" tone="destructive" /></figure>
<!-- Vue -->
<figure class="relative"><img src="…" alt="…" /><OcWatermark variant="tile" :repeat="12">Sample</OcWatermark></figure>
<!-- Blade -->
<figure class="relative"><img src="…" alt="…"><x-oc::watermark text="Concept" variant="corner" /></figure>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/watermark.json` (also in the npm package).

### React

#### `<Watermark>`

`<span class="oc-watermark">`: light text over its positioned parent (put it last inside an element with `className="relative"`). Click-through and aria-hidden: say "draft" in the content itself when it matters.

| Prop | Type | Description |
| --- | --- | --- |
| `text` | `ReactNode` | The text ("Concept", "Draft"), or a logo (<img>) or icon (<svg>). |
| `variant` | `WatermarkVariant` |  |
| `tone` | `WatermarkTone` |  |
| `repeat` | `number` | How often the text repeats with variant="tile". |
| `mono` | `boolean` | Turn an <img> logo into a flat gray stamp. |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcWatermark>`

Light text over its positioned parent (put it last inside an element with class="relative"). Click-through and aria-hidden. A logo or icon goes in the "mark" slot (<img> or <svg>) instead of text. Classes: .oc-watermark + --straight/--tile/--corner/--corner-top, --light/--primary/--destructive

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `'Concept'` |  |
| `variant` | `'diagonal' \| 'straight' \| 'tile' \| 'corner' \| 'corner-top'` | `'diagonal'` |  |
| `tone` | `'default' \| 'light' \| 'primary' \| 'destructive'` | `'default'` |  |
| `repeat` | `number` | `12` |  |
| `mono` | `boolean` | `false` |  |

| Slot |
| --- |
| `mark` |
| `default` |

### Blade

#### `<x-oc::watermark>`

| Prop | Default |
| --- | --- |
| `text` | `'Concept'` |
| `variant` | `'diagonal'` |
| `tone` | `'default'` |
| `repeat` | `12` |
| `mono` | `false` |
| `mark` | `null` |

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
| `packages/ui/src/parts/media-watermark.css` | Styles |
| `packages/ui/snippets/watermark.html` | Copy-paste markup |
| `packages/react/src/components/Watermark.tsx` / `packages/vue/src/components/OcWatermark.vue` | Wrappers |
| `resources/views/components/watermark.blade.php` | Laravel: `<x-oc::watermark>` |
