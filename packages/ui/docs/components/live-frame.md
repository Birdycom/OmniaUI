# Live frame

Source: https://omniaui.eu/ui/components/live-frame (version 0.19.11)

Show a real page in a small box: the page is laid out at a virtual size such as 1280x720 and scaled down to the width of the frame, so it looks like a screenshot that is still alive. Pure CSS, no script and no resize listener. On its own or in the [browser frame](./browser-frame.md). [All components](../components.md).

## Examples

A small sample site (Company 1, a page of this docs site) at 1280x720 in a browser frame. Resize the demo (the width buttons): the page keeps its desktop layout and only gets smaller.

#### In a browser frame

HTML:

```html
<div class="oc-browser-frame">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">company1.example</span></div>
  <div class="oc-browser-frame__view oc-live-frame">
    <iframe src="/samples/company-1.html" title="Company 1 home page" loading="lazy" scrolling="no"></iframe>
  </div>
</div>
```

React:

```tsx
<div className="oc-browser-frame">
  <div className="oc-browser-frame__bar"><i /><i /><i /><span className="oc-browser-frame__address">company1.example</span></div>
  <LiveFrame inBrowserFrame src="/samples/company-1.html" title="Company 1 home page" />
</div>
```

Vue:

```vue
<div class="oc-browser-frame">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">company1.example</span></div>
  <OcLiveFrame in-browser-frame src="/samples/company-1.html" title="Company 1 home page" />
</div>
```

Blade:

```blade
<div class="oc-browser-frame">
    <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">company1.example</span></div>
    <x-oc::live-frame in-browser-frame src="/samples/company-1.html" title="Company 1 home page" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SitePreviewFrame extends Component
{
    public string $domain = 'company1.example';

    public string $page = '/samples/company-1.html';

    public function render()
    {
        return view('livewire.site-preview-frame');
    }
}

{{-- resources/views/livewire/site-preview-frame.blade.php --}}
<div class="oc-browser-frame">
    <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">{{ $domain }}</span></div>
    <x-oc::live-frame in-browser-frame :src="$page" title="Company 1 home page" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-browser-frame">
      <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">company1.example</span></div>
      <div class="oc-browser-frame__view oc-live-frame">
        <iframe src="/samples/company-1.html" title="Company 1 home page" loading="lazy" scrolling="no"></iframe>
      </div>
    </div>
    """
}
```

### Another size, as a picture

Set the virtual size with `--oc-live-w` and `--oc-live-h`; the frame takes that ratio. `--static` lets clicks and scrolling pass by, for a preview that is not meant to be used.

#### Live frame - 1680x1050 and a tablet, static

HTML:

```html
<div class="flex flex-wrap gap-1 w-full">
  <div class="oc-live-frame oc-live-frame--static rounded-lg oc-live-frame--grow-1.6 min-inline-size-10" style="--oc-live-w: 1680; --oc-live-h: 1050">
    <iframe src="/samples/company-1.html" title="Company 1, wide screen" loading="lazy" scrolling="no" tabindex="-1"></iframe>
  </div>
  <div class="oc-live-frame oc-live-frame--static rounded-lg oc-live-frame--grow-0.75 min-inline-size-10" style="--oc-live-w: 768; --oc-live-h: 1024">
    <iframe src="/samples/company-1.html" title="Company 1, tablet" loading="lazy" scrolling="no" tabindex="-1"></iframe>
  </div>
</div>
```

React:

```tsx
<div className="flex flex-wrap gap-1 w-full">
  <LiveFrame static width={1680} height={1050} className="rounded-lg flex-1.6 min-inline-size-10" src="/samples/company-1.html" title="Company 1, wide screen" />
  <LiveFrame static width={768} height={1024} className="rounded-lg flex-0.75 min-inline-size-10" src="/samples/company-1.html" title="Company 1, tablet" />
</div>
```

Vue:

```vue
<div class="flex flex-wrap gap-1 w-full">
  <OcLiveFrame static :width="1680" :height="1050" class="rounded-lg flex-1.6 min-inline-size-10" src="/samples/company-1.html" title="Company 1, wide screen" />
  <OcLiveFrame static :width="768" :height="1024" class="rounded-lg flex-0.75 min-inline-size-10" src="/samples/company-1.html" title="Company 1, tablet" />
</div>
```

Blade:

```blade
<div class="flex flex-wrap gap-1 w-full">
    <x-oc::live-frame static :width="1680" :height="1050" class="rounded-lg flex-1.6 min-inline-size-10" src="/samples/company-1.html" title="Company 1, wide screen" />
    <x-oc::live-frame static :width="768" :height="1024" class="rounded-lg flex-0.75 min-inline-size-10" src="/samples/company-1.html" title="Company 1, tablet" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ScreenSizes extends Component
{
    public string $page = '/samples/company-1.html';

    /** flex-grow = width / height (1680 / 1050 = 1.6): every frame in the row gets the same height.
     *  @var list<array{width: int, height: int, grow: string, title: string}> */
    public array $sizes = [
        ['width' => 1680, 'height' => 1050, 'grow' => 'flex-1.6', 'title' => 'Company 1, wide screen'],
        ['width' => 768, 'height' => 1024, 'grow' => 'flex-0.75', 'title' => 'Company 1, tablet'],
    ];

    public function render()
    {
        return view('livewire.screen-sizes');
    }
}

{{-- resources/views/livewire/screen-sizes.blade.php --}}
<div class="flex flex-wrap gap-1 w-full">
    @foreach ($sizes as $size)
        <x-oc::live-frame static :width="$size['width']" :height="$size['height']" :class="'rounded-lg min-inline-size-10 '.$size['grow']" :src="$page" :title="$size['title']" />
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-1 w-full">
      <div class="oc-live-frame oc-live-frame--static rounded-lg oc-live-frame--grow-1.6 min-inline-size-10" style="--oc-live-w: 1680; --oc-live-h: 1050">
        <iframe src="/samples/company-1.html" title="Company 1, wide screen" loading="lazy" scrolling="no" tabindex="-1"></iframe>
      </div>
      <div class="oc-live-frame oc-live-frame--static rounded-lg oc-live-frame--grow-0.75 min-inline-size-10" style="--oc-live-w: 768; --oc-live-h: 1024">
        <iframe src="/samples/company-1.html" title="Company 1, tablet" loading="lazy" scrolling="no" tabindex="-1"></iframe>
      </div>
    </div>
    """
}
```

### On a phone and a television, only to look at

`--phone` and `--tv` put a dark bezel with round corners around the page; the phone is 390 x 844 and at most 17rem wide (`--oc-live-phone-max`). The `inert` attribute on the iframe makes it a preview only: no clicks, no keyboard focus, and screen readers skip it, so the figure caption names it. Try it: press Tab through this demo, the focus never enters the two pages.

#### Live frame - phone and tv, inert

HTML:

```html
<div class="flex flex-wrap gap-2 w-full align-items-flex-end">
  <figure class="m-0 grid gap-1 nogrow noshrink basis-13">
    <div class="oc-live-frame oc-live-frame--phone" style="--oc-live-w: 390; --oc-live-h: 844">
      <iframe src="/samples/company-1.html" title="Company 1 on a phone" loading="lazy" scrolling="no" tabindex="-1" inert aria-hidden="true"></iframe>
    </div>
    <figcaption>Phone, 390 x 844</figcaption>
  </figure>
  <figure class="m-0 grid gap-1 grow shrink basis-18">
    <div class="oc-live-frame oc-live-frame--tv" style="--oc-live-w: 1280; --oc-live-h: 720">
      <iframe src="/samples/company-1.html" title="Company 1 on a television" loading="lazy" scrolling="no" tabindex="-1" inert aria-hidden="true"></iframe>
    </div>
    <figcaption>Television, 1280 x 720</figcaption>
  </figure>
</div>
```

React:

```tsx
// frameRef + onFrameLoad: send the page in the frame a message once it has loaded.
const phone = useRef<HTMLIFrameElement>(null);
const send = () => phone.current?.contentWindow?.postMessage({ type: "preview", theme: "dark" }, location.origin);

<LiveFrame device="phone" inert src="/samples/company-1.html" title="Company 1 on a phone" frameRef={phone} onFrameLoad={send} />
<LiveFrame device="tv" inert src="/samples/company-1.html" title="Company 1 on a television" />
```

Vue:

```vue
<!-- @frame-load: the iframe has loaded; the component exposes the iframe as `frame` (ref="phone" -> phone.value.frame) -->
<OcLiveFrame ref="phone" device="phone" inert src="/samples/company-1.html" title="Company 1 on a phone" @frame-load="send" />
<OcLiveFrame device="tv" inert src="/samples/company-1.html" title="Company 1 on a television" />
```

Blade:

```blade
<x-oc::live-frame device="phone" inert src="/samples/company-1.html" title="Company 1 on a phone" />
<x-oc::live-frame device="tv" inert src="/samples/company-1.html" title="Company 1 on a television" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DevicePreview extends Component
{
    public string $page = '/samples/company-1.html';

    public function render()
    {
        return view('livewire.device-preview');
    }
}

{{-- resources/views/livewire/device-preview.blade.php --}}
<div class="flex flex-wrap gap-2 w-full align-items-flex-end">
    <figure class="m-0 grid gap-1 nogrow noshrink basis-13">
        <x-oc::live-frame device="phone" inert :src="$page" title="Company 1 on a phone" />
        <figcaption>Phone, 390 x 844</figcaption>
    </figure>
    <figure class="m-0 grid gap-1 grow shrink basis-18">
        <x-oc::live-frame device="tv" inert :src="$page" title="Company 1 on a television" />
        <figcaption>Television, 1280 x 720</figcaption>
    </figure>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-2 w-full align-items-flex-end">
      <figure class="m-0 grid gap-1 nogrow noshrink basis-13">
        <div class="oc-live-frame oc-live-frame--phone" style="--oc-live-w: 390; --oc-live-h: 844">
          <iframe src="/samples/company-1.html" title="Company 1 on a phone" loading="lazy" scrolling="no" tabindex="-1" inert aria-hidden="true"></iframe>
        </div>
        <figcaption>Phone, 390 x 844</figcaption>
      </figure>
      <figure class="m-0 grid gap-1 grow shrink basis-18">
        <div class="oc-live-frame oc-live-frame--tv" style="--oc-live-w: 1280; --oc-live-h: 720">
          <iframe src="/samples/company-1.html" title="Company 1 on a television" loading="lazy" scrolling="no" tabindex="-1" inert aria-hidden="true"></iframe>
        </div>
        <figcaption>Television, 1280 x 720</figcaption>
      </figure>
    </div>
    """
}
```

### On a laptop

`--laptop` puts a thin bezel around the page and a base under it, a little wider than the screen, with the notch to open the lid. The page is 1440 x 900 by default in the wrappers. The frame leaves room for the base on both sides and below, so it never sticks out of its column; drag the preview to phone width to check. Colors: `--oc-live-bezel` and `--oc-live-base`.

#### Live frame - laptop

HTML:

```html
<figure class="m-0 grid gap-1 w-full m-inline-auto max-inline-size-40">
  <div class="oc-live-frame oc-live-frame--laptop" style="--oc-live-w: 1440; --oc-live-h: 900">
    <iframe src="/samples/company-1.html" title="Company 1 on a laptop" loading="lazy" scrolling="no" tabindex="-1" inert aria-hidden="true"></iframe>
  </div>
  <figcaption class="text-center">Laptop, 1440 x 900</figcaption>
</figure>
```

React:

```tsx
<LiveFrame device="laptop" inert src="/samples/company-1.html" title="Company 1 on a laptop" />
```

Vue:

```vue
<OcLiveFrame device="laptop" inert src="/samples/company-1.html" title="Company 1 on a laptop" />
```

Blade:

```blade
<x-oc::live-frame device="laptop" inert src="/samples/company-1.html" title="Company 1 on a laptop" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LaptopPreview extends Component
{
    public string $page = '/samples/company-1.html';

    public function render()
    {
        return view('livewire.laptop-preview');
    }
}

{{-- resources/views/livewire/laptop-preview.blade.php --}}
<figure class="m-0 grid gap-1 w-full m-inline-auto max-inline-size-40">
    <x-oc::live-frame device="laptop" inert :src="$page" title="Company 1 on a laptop" />
    <figcaption class="text-center">Laptop, 1440 x 900</figcaption>
</figure>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <figure class="m-0 grid gap-1 w-full m-inline-auto max-inline-size-40">
      <div class="oc-live-frame oc-live-frame--laptop" style="--oc-live-w: 1440; --oc-live-h: 900">
        <iframe src="/samples/company-1.html" title="Company 1 on a laptop" loading="lazy" scrolling="no" tabindex="-1" inert aria-hidden="true"></iframe>
      </div>
      <figcaption class="text-center">Laptop, 1440 x 900</figcaption>
    </figure>
    """
}
```

### With a watermark

A site that is not live yet: the [watermark](./watermark.md) goes on the frame, over the page.

#### Live frame - with a watermark

HTML:

```html
<div class="oc-browser-frame">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">new.example.com</span></div>
  <div class="oc-browser-frame__view oc-live-frame oc-live-frame--static">
    <iframe src="/samples/company-1.html" title="New site, preview" loading="lazy" scrolling="no" tabindex="-1"></iframe>
    <span class="oc-watermark" aria-hidden="true"><span>Concept</span></span>
  </div>
</div>
```

React:

```tsx
<div className="oc-browser-frame">
  <div className="oc-browser-frame__bar"><i /><i /><i /><span className="oc-browser-frame__address">new.example.com</span></div>
  {/* With src and children: the children come after the iframe, here a watermark on top of the page */}
  <LiveFrame inBrowserFrame static src="/samples/company-1.html" title="New site, preview">
    <Watermark text="Concept" />
  </LiveFrame>
</div>
```

Vue:

```vue
<div class="oc-browser-frame">
  <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">new.example.com</span></div>
  <!-- With src and a slot: the slot comes after the iframe, here a watermark on top of the page -->
  <OcLiveFrame in-browser-frame static src="/samples/company-1.html" title="New site, preview">
    <OcWatermark text="Concept" />
  </OcLiveFrame>
</div>
```

Blade:

```blade
<div class="oc-browser-frame">
    <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">new.example.com</span></div>
    {{-- With src and a slot: the slot comes after the iframe, here a watermark on top of the page --}}
    <x-oc::live-frame in-browser-frame static src="/samples/company-1.html" title="New site, preview">
        <x-oc::watermark text="Concept" />
    </x-oc::live-frame>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ConceptPreview extends Component
{
    public string $domain = 'new.example.com';

    public bool $approved = false;

    public function approve(): void
    {
        $this->approved = true;
    }

    public function render()
    {
        return view('livewire.concept-preview');
    }
}

{{-- resources/views/livewire/concept-preview.blade.php --}}
<div>
    <div class="oc-browser-frame">
        <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">{{ $domain }}</span></div>
        {{-- With src and a slot: the slot comes after the iframe; the watermark goes once the concept is approved --}}
        <x-oc::live-frame in-browser-frame static src="/samples/company-1.html" title="New site, preview">
            @unless ($approved)
                <x-oc::watermark text="Concept" />
            @endunless
        </x-oc::live-frame>
    </div>
    @unless ($approved)
        <x-oc::button wire:click="approve">Approve the concept</x-oc::button>
    @endunless
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-browser-frame">
      <div class="oc-browser-frame__bar"><i></i><i></i><i></i><span class="oc-browser-frame__address">new.example.com</span></div>
      <div class="oc-browser-frame__view oc-live-frame oc-live-frame--static">
        <iframe src="/samples/company-1.html" title="New site, preview" loading="lazy" scrolling="no" tabindex="-1"></iframe>
        <span class="oc-watermark" aria-hidden="true"><span>Concept</span></span>
      </div>
    </div>
    """
}
```

### Any content

No iframe needed: `.oc-live-frame__content` lays out your own markup at the virtual size, for a dashboard preview that keeps its desktop layout in a small card.

#### Live frame - own content

HTML:

```html
<div class="oc-live-frame rounded-lg" style="--oc-live-w: 800; --oc-live-h: 250">
  <div class="oc-live-frame__content p-2 grid gap-1">
    <h3 class="m-0">Revenue this month</h3>
    <div class="grid grid-cols-3 gap-1">
      <article class="oc-card"><div class="oc-card-header"><p class="oc-card-description">Invoices</p><h3 class="oc-card-title">€ 48,250</h3></div></article>
      <article class="oc-card"><div class="oc-card-header"><p class="oc-card-description">Open</p><h3 class="oc-card-title">€ 6,120</h3></div></article>
      <article class="oc-card"><div class="oc-card-header"><p class="oc-card-description">Customers</p><h3 class="oc-card-title">312</h3></div></article>
    </div>
  </div>
</div>
```

React:

```tsx
<LiveFrame width={800} height={250} className="rounded-lg">
  <div className="oc-live-frame__content p-2 grid gap-1">
    <h3 className="m-0">Revenue this month</h3>
    <div className="grid grid-cols-3 gap-1">
      <Card><CardHeader><CardDescription>Invoices</CardDescription><CardTitle>€ 48,250</CardTitle></CardHeader></Card>
      <Card><CardHeader><CardDescription>Open</CardDescription><CardTitle>€ 6,120</CardTitle></CardHeader></Card>
      <Card><CardHeader><CardDescription>Customers</CardDescription><CardTitle>312</CardTitle></CardHeader></Card>
    </div>
  </div>
</LiveFrame>
```

Vue:

```vue
<OcLiveFrame :width="800" :height="250" class="rounded-lg">
  <div class="oc-live-frame__content p-2 grid gap-1">
    <h3 class="m-0">Revenue this month</h3>
    <div class="grid grid-cols-3 gap-1">
      <OcCard>
        <template #header><p class="oc-card-description">Invoices</p><h3 class="oc-card-title">€ 48,250</h3></template>
      </OcCard>
      <OcCard>
        <template #header><p class="oc-card-description">Open</p><h3 class="oc-card-title">€ 6,120</h3></template>
      </OcCard>
      <OcCard>
        <template #header><p class="oc-card-description">Customers</p><h3 class="oc-card-title">312</h3></template>
      </OcCard>
    </div>
  </div>
</OcLiveFrame>
```

Blade:

```blade
<x-oc::live-frame :width="800" :height="250" class="rounded-lg">
    <div class="oc-live-frame__content p-2 grid gap-1">
        <h3 class="m-0">Revenue this month</h3>
        <div class="grid grid-cols-3 gap-1">
            <x-oc::card><x-slot:header><p class="oc-card-description">Invoices</p><h3 class="oc-card-title">€ 48,250</h3></x-slot:header></x-oc::card>
            <x-oc::card><x-slot:header><p class="oc-card-description">Open</p><h3 class="oc-card-title">€ 6,120</h3></x-slot:header></x-oc::card>
            <x-oc::card><x-slot:header><p class="oc-card-description">Customers</p><h3 class="oc-card-title">312</h3></x-slot:header></x-oc::card>
        </div>
    </div>
</x-oc::live-frame>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RevenuePreview extends Component
{
    /** @var array<string, string> label => value */
    public array $figures = ['Invoices' => '€ 48,250', 'Open' => '€ 6,120', 'Customers' => '312'];

    public function render()
    {
        return view('livewire.revenue-preview');
    }
}

{{-- resources/views/livewire/revenue-preview.blade.php --}}
<div>
    <x-oc::live-frame :width="800" :height="250" class="rounded-lg">
        <div class="oc-live-frame__content p-2 grid gap-1">
            <h3 class="m-0">Revenue this month</h3>
            <div class="grid grid-cols-3 gap-1">
                @foreach ($figures as $label => $value)
                    <x-oc::card><x-slot:header><p class="oc-card-description">{{ $label }}</p><h3 class="oc-card-title">{{ $value }}</h3></x-slot:header></x-oc::card>
                @endforeach
            </div>
        </div>
    </x-oc::live-frame>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-live-frame rounded-lg" style="--oc-live-w: 800; --oc-live-h: 250">
      <div class="oc-live-frame__content p-2 grid gap-1">
        <h3 class="m-0">Revenue this month</h3>
        <div class="grid grid-cols-3 gap-1">
          <article class="oc-card"><div class="oc-card-header"><p class="oc-card-description">Invoices</p><h3 class="oc-card-title">€ 48,250</h3></div></article>
          <article class="oc-card"><div class="oc-card-header"><p class="oc-card-description">Open</p><h3 class="oc-card-title">€ 6,120</h3></div></article>
          <article class="oc-card"><div class="oc-card-header"><p class="oc-card-description">Customers</p><h3 class="oc-card-title">312</h3></div></article>
        </div>
      </div>
    </div>
    """
}
```

### How it scales

- The frame is a size container (`container-type: inline-size`) with the ratio of the virtual size (`aspect-ratio: var(--oc-live-w) / var(--oc-live-h)`).
- The iframe is exactly the virtual size and is scaled with`scale: tan(atan2(100cqi, 1280px))`:`atan2`of two lengths and then`tan`gives their ratio, so frame width / virtual width, without a script.
- The page inside lays out at 1280px wide, so it shows its desktop layout, not its phone layout.
- `scrolling="no"`on the iframe hides its scrollbar; make the virtual height the height you want to show.

## Reference

Styles live in `packages/ui/src/parts/media-live-frame.css`. Colors are theme tokens.

| Class / attribute | Description |
| --- | --- |
| `.oc-live-frame` | The box: ratio of the virtual size; its `iframe`, `video`, `img` or `.oc-live-frame__content` is scaled to its width |
| `--oc-live-w / --oc-live-h` | Virtual size in px, without unit (default 1280 x 720) |
| `--static` | Clicks and scrolling pass through: a picture of a page |
| `--phone / --tv` | A dark bezel with round corners; the phone is at most `--oc-live-phone-max` (17rem) wide. Bezel color: `--oc-live-bezel` |
| `--laptop` | A thin bezel and a base under the screen (`--oc-live-base` color, `--oc-live-base-h` height, `--oc-live-base-over` how far it sticks out). React / Vue / Blade: `device="laptop"`, 1440 x 900 by default |
| `iframe[inert]` | Only to look at: no clicks, no keyboard focus, hidden from screen readers (keep `tabindex="-1"` and `aria-hidden="true"` for older browsers) |
| `.oc-live-frame__content` | Any markup laid out at the virtual size |
| `.oc-browser-frame__view.oc-live-frame` | In the view slot of the browser frame |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. `inert` and `device` on all three; React has `frameRef` and `onFrameLoad`, Vue the `frame-load` event and the exposed `frame` ref.

```html
<!-- React -->
<LiveFrame src="https://example.com" title="Example" width={1680} height={1400} static />
<LiveFrame device="phone" inert src="/preview" title="Preview" frameRef={ref} onFrameLoad={onLoad} />
<!-- Vue -->
<OcLiveFrame src="https://example.com" title="Example" in-browser-frame />
<OcLiveFrame device="tv" inert src="/preview" title="Preview" @frame-load="onLoad" />
<!-- Blade -->
<x-oc::live-frame src="https://example.com" title="Example" :width="1680" :height="1400" static />
<x-oc::live-frame device="phone" inert src="/preview" title="Preview" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/live-frame.json` (also in the npm package).

### React

#### `<LiveFrame>`

`.oc-live-frame`: a live page at a virtual size, scaled down to the frame width in pure CSS.

| Prop | Type | Description |
| --- | --- | --- |
| `src` | `string` | Page to show in an iframe. Leave empty and pass children (an <img>, <video>, or .oc-live-frame__content). With both, the children come after the iframe (a watermark or a badge on top of the page). |
| `title` | `string` | Accessible name of the iframe. |
| `width` | `number` | Virtual size in px: the page is laid out at this size and scaled to the frame width. |
| `height` | `number` |  |
| `static` | `boolean` | A picture of a page: clicks and scrolling pass through. |
| `inBrowserFrame` | `boolean` | Put the frame in the view slot of an OmniaUI browser frame (adds .oc-browser-frame__view). |
| `inert` | `boolean` | Only to look at: the iframe gets `inert` (no focus, no clicks, hidden from screen readers). |
| `device` | `"phone" \| "tv" \| "laptop"` | A phone, television or laptop bezel around the page (the laptop with a base). Phone defaults to 390 x 844, tv to 1280 x 720, laptop to 1440 x 900. |
| `frameRef` | `Ref<HTMLIFrameElement>` | Ref to the iframe (for postMessage). |
| `onFrameLoad` | `(event: SyntheticEvent<HTMLIFrameElement>) => void` | The iframe has loaded. |
| `children` | `ReactNode` |  |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcLiveFrame>`

A live page at a virtual size (default 1280x720), scaled down to the frame width in pure CSS. Without src the slot goes in (an <img>, <video> or .oc-live-frame__content); with src the slot comes after the iframe (a watermark on top). Classes: .oc-live-frame, --static, --phone, --tv, --laptop, .oc-browser-frame__view. inert: only to look at (no focus, no clicks, hidden from screen readers). device: "phone" (390 x 844 unless width/height are set), "tv" or "laptop" (1440 x 900, with a base). Event frame-load; exposed ref `frame` (postMessage).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — |  |
| `title` | `string` | `''` |  |
| `width` | `number` | — |  |
| `height` | `number` | — |  |
| `static` | `boolean` | `false` |  |
| `inert` | `boolean` | `false` |  |
| `device` | `'phone' \| 'tv' \| 'laptop'` | — |  |
| `inBrowserFrame` | `boolean` | `false` |  |

| Event | Arguments |
| --- | --- |
| `frame-load` | event: Event |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::live-frame>`

| Prop | Default |
| --- | --- |
| `src` | `null` |
| `title` | `''` |
| `width` | `null` |
| `height` | `null` |
| `static` | `false` |
| `inBrowserFrame` | `false` |
| `inert` | `false` |
| `device` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 3.5 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`page`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page) | ✓ 85 | ✓ 85 | ✓ 110 | ✓ 1 | ✓ 71 | ✓ 85 | ✓ 110 | ✓ 1 | ✓ 14.0 | ✓ 60 |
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
| `packages/ui/src/parts/media-live-frame.css` | Styles |
| `packages/ui/snippets/live-frame.html` | Copy-paste markup |
| `packages/react/src/components/LiveFrame.tsx` / `packages/vue/src/components/OcLiveFrame.vue` | Wrappers |
| `resources/views/components/live-frame.blade.php` | Laravel: `<x-oc::live-frame>` |
