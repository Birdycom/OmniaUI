# Lazy loading

Source: https://omniaui.eu/ui/components/lazy (version 0.19.10)

Long pages stay fast when the browser only fetches what you will see. `.oc-lazy` keeps the place of an image (no jump in the layout), shows a shimmer or a tiny blurred preview, and fades the photo in once it is loaded (`loading="lazy"` does the waiting, `lazy.js` only marks it loaded). `.oc-lazy-section` lets the browser skip laying out and drawing a section until it comes near the screen. [All components](../components.md).

## Examples

HTML and CSS, with a tiny script for the fade-in. The markup is also available as the snippet `packages/ui/snippets/lazy.html`.

### Lazy images

#### Lazy loading - lazy images

HTML:

```html
<div class="gap-1 grid inline-size-full oc-demo-grid--halves-13">
  <figure class="oc-lazy"><img src="/img/blocks/dashboard-01.jpg" alt="Dashboard" loading="lazy" decoding="async" width="640" height="400"></figure>
  <figure class="oc-lazy"><img src="/img/blocks/shop-catalog.jpg" alt="Shop catalog" loading="lazy" decoding="async" width="640" height="400"></figure>
  <figure class="oc-lazy"><img src="/img/blocks/product-detail.jpg" alt="Product detail" loading="lazy" decoding="async" width="640" height="400"></figure>
  <figure class="oc-lazy row-span-2 contain-size contain-intrinsic-auto-sm oc-lazy--ratio-auto"><img src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy" decoding="async" width="640" height="400"><figcaption>Photo: Serge Cools</figcaption></figure>
  <figure class="oc-lazy"><img src="/img/blocks/chat-inbox.jpg" alt="Chat inbox" loading="lazy" decoding="async" width="640" height="400"></figure>
</div>
```

React:

```tsx
import { LazyImage } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="gap-1 grid inline-size-full oc-demo-grid--halves-13">
      <LazyImage src="/img/blocks/dashboard-01.jpg" alt="Dashboard" width={640} height={400} />
      <LazyImage src="/img/blocks/shop-catalog.jpg" alt="Shop catalog" width={640} height={400} />
      <LazyImage src="/img/blocks/product-detail.jpg" alt="Product detail" width={640} height={400} />
      <LazyImage src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" width={640} height={400} ratio="auto" className="row-span-2 contain-size contain-intrinsic-auto-sm" caption="Photo: Serge Cools" />
      <LazyImage src="/img/blocks/chat-inbox.jpg" alt="Chat inbox" width={640} height={400} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLazyImage } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="gap-1 grid inline-size-full oc-demo-grid--halves-13">
    <OcLazyImage src="/img/blocks/dashboard-01.jpg" alt="Dashboard" :width="640" :height="400" />
    <OcLazyImage src="/img/blocks/shop-catalog.jpg" alt="Shop catalog" :width="640" :height="400" />
    <OcLazyImage src="/img/blocks/product-detail.jpg" alt="Product detail" :width="640" :height="400" />
    <OcLazyImage src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" :width="640" :height="400" ratio="auto" class="row-span-2 contain-size contain-intrinsic-auto-sm" caption="Photo: Serge Cools" />
    <OcLazyImage src="/img/blocks/chat-inbox.jpg" alt="Chat inbox" :width="640" :height="400" />
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid inline-size-full oc-demo-grid--halves-13">
    <x-oc::lazy-image src="/img/blocks/dashboard-01.jpg" alt="Dashboard" :width="640" :height="400" />
    <x-oc::lazy-image src="/img/blocks/shop-catalog.jpg" alt="Shop catalog" :width="640" :height="400" />
    <x-oc::lazy-image src="/img/blocks/product-detail.jpg" alt="Product detail" :width="640" :height="400" />
    <x-oc::lazy-image src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" :width="640" :height="400" ratio="auto" class="row-span-2 contain-size contain-intrinsic-auto-sm" caption="Photo: Serge Cools" />
    <x-oc::lazy-image src="/img/blocks/chat-inbox.jpg" alt="Chat inbox" :width="640" :height="400" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LazyLoadingLazyImages extends Component
{
    public function render()
    {
        return view('livewire.lazy-loading-lazy-images');
    }
}

{{-- resources/views/livewire/lazy-loading-lazy-images.blade.php --}}
<div class="gap-1 grid inline-size-full oc-demo-grid--halves-13">
    <x-oc::lazy-image src="/img/blocks/dashboard-01.jpg" alt="Dashboard" :width="640" :height="400" />
    <x-oc::lazy-image src="/img/blocks/shop-catalog.jpg" alt="Shop catalog" :width="640" :height="400" />
    <x-oc::lazy-image src="/img/blocks/product-detail.jpg" alt="Product detail" :width="640" :height="400" />
    <x-oc::lazy-image src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" :width="640" :height="400" ratio="auto" class="row-span-2 contain-size contain-intrinsic-auto-sm" caption="Photo: Serge Cools" />
    <x-oc::lazy-image src="/img/blocks/chat-inbox.jpg" alt="Chat inbox" :width="640" :height="400" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full oc-demo-grid--halves-13">
      <figure class="oc-lazy"><img src="/img/blocks/dashboard-01.jpg" alt="Dashboard" loading="lazy" decoding="async" width="640" height="400"></figure>
      <figure class="oc-lazy"><img src="/img/blocks/shop-catalog.jpg" alt="Shop catalog" loading="lazy" decoding="async" width="640" height="400"></figure>
      <figure class="oc-lazy"><img src="/img/blocks/product-detail.jpg" alt="Product detail" loading="lazy" decoding="async" width="640" height="400"></figure>
      <figure class="oc-lazy row-span-2 contain-size contain-intrinsic-auto-sm oc-lazy--ratio-auto"><img src="/img/blocks/auth-split-photo.webp" alt="Hieroglyphs in the Valley of the Kings, photo by Serge Cools" loading="lazy" decoding="async" width="640" height="400"><figcaption>Photo: Serge Cools</figcaption></figure>
      <figure class="oc-lazy"><img src="/img/blocks/chat-inbox.jpg" alt="Chat inbox" loading="lazy" decoding="async" width="640" height="400"></figure>
    </div>
    """
}
```

### Lazy table

#### Lazy loading - lazy table

HTML:

```html
<div class="inline-size-full overflow-x-auto">
<table class="oc-table oc-table--auto inline-size-full">
  <thead><tr><th>Product</th><th>Category</th><th data-numeric="">Price</th></tr></thead>
  <tbody>
      <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-1-front.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 1</strong><br><small class="oc-text-muted">PRD-0001</small></span></div></td><td>Lighting</td><td data-numeric="">€ 179,00</td></tr>
      <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-2.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 2</strong><br><small class="oc-text-muted">PRD-0002</small></span></div></td><td>Furniture</td><td data-numeric="">€ 265,00</td></tr>
      <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-3.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 3</strong><br><small class="oc-text-muted">PRD-0003</small></span></div></td><td>Furniture</td><td data-numeric="">€ 589,00</td></tr>
      <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-4.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 4</strong><br><small class="oc-text-muted">PRD-0004</small></span></div></td><td>Garden</td><td data-numeric="">€ 22,40</td></tr>
      <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-5.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 5</strong><br><small class="oc-text-muted">PRD-0005</small></span></div></td><td>Electronics</td><td data-numeric="">€ 129,00</td></tr>
      <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-6.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 6</strong><br><small class="oc-text-muted">PRD-0006</small></span></div></td><td>Kitchen</td><td data-numeric="">€ 11,95</td></tr>
      <tr class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
      <tr class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
      <tr class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
  </tbody>
  <caption class="oc-text-muted font-0.81 p-block-start-0.5 oc-caption--bottom" role="status">Loading 20 more products…</caption>
</table>
</div>
```

React:

```tsx
import { LazyImage } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

const products = [
  { img: "/img/shop/product-1-front.svg", name: "Product 1", sku: "PRD-0001", category: "Lighting", price: "€ 179,00" },
  { img: "/img/shop/product-2.svg", name: "Product 2", sku: "PRD-0002", category: "Furniture", price: "€ 265,00" },
  { img: "/img/shop/product-3.svg", name: "Product 3", sku: "PRD-0003", category: "Furniture", price: "€ 589,00" },
  { img: "/img/shop/product-4.svg", name: "Product 4", sku: "PRD-0004", category: "Garden", price: "€ 22,40" },
  { img: "/img/shop/product-5.svg", name: "Product 5", sku: "PRD-0005", category: "Electronics", price: "€ 129,00" },
  { img: "/img/shop/product-6.svg", name: "Product 6", sku: "PRD-0006", category: "Kitchen", price: "€ 11,95" },
];

export function Example() {
  const loading = true; // while the next page is on its way

  return (
    <div className="inline-size-full overflow-x-auto">
      <table className="oc-table oc-table--auto inline-size-full">
        <thead><tr><th>Product</th><th>Category</th><th data-numeric="">Price</th></tr></thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.sku}>
              <td>
                <div className="gap-0.7 flex align-items-center">
                  <LazyImage thumb src={p.img} alt="" width={40} height={40} />
                  <span className="whitespace-nowrap"><strong>{p.name}</strong><br /><small className="oc-text-muted">{p.sku}</small></span>
                </div>
              </td>
              <td>{p.category}</td>
              <td data-numeric="">{p.price}</td>
            </tr>
          ))}
          {loading && [1, 2, 3].map((i) => (
            <tr key={i} className="oc-lazy-row" aria-hidden="true">
              <td><div className="gap-0.7 flex align-items-center"><span className="oc-lazy oc-lazy--thumb" /><span className="oc-lazy-bar oc-lazy-bar--8" /></div></td>
              <td><span className="oc-lazy-bar oc-lazy-bar--5" /></td>
              <td><span className="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4" /></td>
            </tr>
          ))}
        </tbody>
        {loading && <caption className="oc-text-muted font-0.81 p-block-start-0.5 oc-caption--bottom" role="status">Loading 20 more products…</caption>}
      </table>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLazyImage } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const products = [
  { img: "/img/shop/product-1-front.svg", name: "Product 1", sku: "PRD-0001", category: "Lighting", price: "€ 179,00" },
  { img: "/img/shop/product-2.svg", name: "Product 2", sku: "PRD-0002", category: "Furniture", price: "€ 265,00" },
  { img: "/img/shop/product-3.svg", name: "Product 3", sku: "PRD-0003", category: "Furniture", price: "€ 589,00" },
  { img: "/img/shop/product-4.svg", name: "Product 4", sku: "PRD-0004", category: "Garden", price: "€ 22,40" },
  { img: "/img/shop/product-5.svg", name: "Product 5", sku: "PRD-0005", category: "Electronics", price: "€ 129,00" },
  { img: "/img/shop/product-6.svg", name: "Product 6", sku: "PRD-0006", category: "Kitchen", price: "€ 11,95" },
];
const loading = ref(true); // while the next page is on its way
</script>

<template>
  <div class="inline-size-full overflow-x-auto">
    <table class="oc-table oc-table--auto inline-size-full">
      <thead><tr><th>Product</th><th>Category</th><th data-numeric>Price</th></tr></thead>
      <tbody>
        <tr v-for="p in products" :key="p.sku">
          <td>
            <div class="gap-0.7 flex align-items-center">
              <OcLazyImage thumb :src="p.img" alt="" :width="40" :height="40" />
              <span class="whitespace-nowrap"><strong>{{ p.name }}</strong><br><small class="oc-text-muted">{{ p.sku }}</small></span>
            </div>
          </td>
          <td>{{ p.category }}</td>
          <td data-numeric>{{ p.price }}</td>
        </tr>
        <template v-if="loading">
          <tr v-for="i in 3" :key="i" class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
        </template>
      </tbody>
      <caption v-if="loading" class="oc-text-muted font-0.81 p-block-start-0.5 oc-caption--bottom" role="status">Loading 20 more products…</caption>
    </table>
  </div>
</template>
```

Blade:

```blade
@php
    $products = [
        ['img' => '/img/shop/product-1-front.svg', 'name' => 'Product 1', 'sku' => 'PRD-0001', 'category' => 'Lighting', 'price' => '€ 179,00'],
        ['img' => '/img/shop/product-2.svg', 'name' => 'Product 2', 'sku' => 'PRD-0002', 'category' => 'Furniture', 'price' => '€ 265,00'],
        ['img' => '/img/shop/product-3.svg', 'name' => 'Product 3', 'sku' => 'PRD-0003', 'category' => 'Furniture', 'price' => '€ 589,00'],
        ['img' => '/img/shop/product-4.svg', 'name' => 'Product 4', 'sku' => 'PRD-0004', 'category' => 'Garden', 'price' => '€ 22,40'],
        ['img' => '/img/shop/product-5.svg', 'name' => 'Product 5', 'sku' => 'PRD-0005', 'category' => 'Electronics', 'price' => '€ 129,00'],
        ['img' => '/img/shop/product-6.svg', 'name' => 'Product 6', 'sku' => 'PRD-0006', 'category' => 'Kitchen', 'price' => '€ 11,95'],
    ];
@endphp
<div class="inline-size-full overflow-x-auto">
<table class="oc-table oc-table--auto inline-size-full">
    <thead><tr><th>Product</th><th>Category</th><th data-numeric>Price</th></tr></thead>
    <tbody>
        @foreach ($products as $product)
            <tr>
                <td>
                    <div class="gap-0.7 flex align-items-center">
                        <x-oc::lazy-image thumb :src="$product['img']" alt="" :width="40" :height="40" />
                        <span class="whitespace-nowrap"><strong>{{ $product['name'] }}</strong><br><small class="oc-text-muted">{{ $product['sku'] }}</small></span>
                    </div>
                </td>
                <td>{{ $product['category'] }}</td>
                <td data-numeric>{{ $product['price'] }}</td>
            </tr>
        @endforeach
        {{-- Skeleton rows while the next page loads --}}
        @for ($i = 0; $i < 3; $i++)
            <tr class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
        @endfor
    </tbody>
    <caption class="oc-text-muted font-0.81 p-block-start-0.5 oc-caption--bottom" role="status">Loading 20 more products…</caption>
</table>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Computed;
use Livewire\Component;

class LazyLoadingLazyTable extends Component
{
    public int $perPage = 20;

    public int $page = 1;

    /** Replace with your query, e.g. Product::query()->orderBy('name')->take($this->page * $this->perPage)->get(). */
    #[Computed]
    public function products(): array
    {
        return array_slice([
            ['img' => '/img/shop/product-1-front.svg', 'name' => 'Product 1', 'sku' => 'PRD-0001', 'category' => 'Lighting', 'price' => '€ 179,00'],
            ['img' => '/img/shop/product-2.svg', 'name' => 'Product 2', 'sku' => 'PRD-0002', 'category' => 'Furniture', 'price' => '€ 265,00'],
            ['img' => '/img/shop/product-3.svg', 'name' => 'Product 3', 'sku' => 'PRD-0003', 'category' => 'Furniture', 'price' => '€ 589,00'],
            ['img' => '/img/shop/product-4.svg', 'name' => 'Product 4', 'sku' => 'PRD-0004', 'category' => 'Garden', 'price' => '€ 22,40'],
            ['img' => '/img/shop/product-5.svg', 'name' => 'Product 5', 'sku' => 'PRD-0005', 'category' => 'Electronics', 'price' => '€ 129,00'],
            ['img' => '/img/shop/product-6.svg', 'name' => 'Product 6', 'sku' => 'PRD-0006', 'category' => 'Kitchen', 'price' => '€ 11,95'],
        ], 0, $this->page * $this->perPage);
    }

    public function loadMore(): void
    {
        $this->page++;
    }

    public function render()
    {
        return view('livewire.lazy-loading-lazy-table');
    }
}

{{-- resources/views/livewire/lazy-loading-lazy-table.blade.php --}}
<div class="inline-size-full overflow-x-auto">
<table class="oc-table oc-table--auto inline-size-full">
    <thead><tr><th>Product</th><th>Category</th><th data-numeric>Price</th></tr></thead>
    <tbody>
        @foreach ($this->products as $product)
            <tr>
                <td>
                    <div class="gap-0.7 flex align-items-center">
                        <x-oc::lazy-image thumb :src="$product['img']" alt="" :width="40" :height="40" />
                        <span class="whitespace-nowrap"><strong>{{ $product['name'] }}</strong><br><small class="oc-text-muted">{{ $product['sku'] }}</small></span>
                    </div>
                </td>
                <td>{{ $product['category'] }}</td>
                <td data-numeric>{{ $product['price'] }}</td>
            </tr>
        @endforeach
        {{-- Skeleton rows while the next page loads; the caption scrolling into view asks for more (x-intersect ships with Livewire) --}}
        @for ($i = 0; $i < 3; $i++)
            <tr class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
        @endfor
    </tbody>
    <caption x-intersect="$wire.loadMore()" class="oc-text-muted font-0.81 p-block-start-0.5 oc-caption--bottom" role="status">Loading 20 more products…</caption>
</table>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="inline-size-full overflow-x-auto">
    <table class="oc-table oc-table--auto inline-size-full">
      <thead><tr><th>Product</th><th>Category</th><th data-numeric="">Price</th></tr></thead>
      <tbody>
          <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-1-front.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 1</strong><br><small class="oc-text-muted">PRD-0001</small></span></div></td><td>Lighting</td><td data-numeric="">€ 179,00</td></tr>
          <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-2.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 2</strong><br><small class="oc-text-muted">PRD-0002</small></span></div></td><td>Furniture</td><td data-numeric="">€ 265,00</td></tr>
          <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-3.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 3</strong><br><small class="oc-text-muted">PRD-0003</small></span></div></td><td>Furniture</td><td data-numeric="">€ 589,00</td></tr>
          <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-4.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 4</strong><br><small class="oc-text-muted">PRD-0004</small></span></div></td><td>Garden</td><td data-numeric="">€ 22,40</td></tr>
          <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-5.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 5</strong><br><small class="oc-text-muted">PRD-0005</small></span></div></td><td>Electronics</td><td data-numeric="">€ 129,00</td></tr>
          <tr><td><div class="gap-0.7 flex align-items-center"><figure class="oc-lazy oc-lazy--thumb"><img src="/img/shop/product-6.svg" alt="" loading="lazy" decoding="async" width="40" height="40"></figure><span class="whitespace-nowrap"><strong>Product 6</strong><br><small class="oc-text-muted">PRD-0006</small></span></div></td><td>Kitchen</td><td data-numeric="">€ 11,95</td></tr>
          <tr class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
          <tr class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
          <tr class="oc-lazy-row" aria-hidden="true"><td><div class="gap-0.7 flex align-items-center"><span class="oc-lazy oc-lazy--thumb"></span><span class="oc-lazy-bar oc-lazy-bar--8"></span></div></td><td><span class="oc-lazy-bar oc-lazy-bar--5"></span></td><td><span class="oc-lazy-bar m-inline-start-auto oc-lazy-bar--4"></span></td></tr>
      </tbody>
      <caption class="oc-text-muted font-0.81 p-block-start-0.5 oc-caption--bottom" role="status">Loading 20 more products…</caption>
    </table>
    </div>
    """
}
```

### Placeholder while loading

#### Lazy loading - placeholder while loading

HTML:

```html
<div class="gap-1 grid inline-size-full grid-cols-fill-52">
  <figure class="oc-lazy" role="img" aria-label="Loading"></figure>
  <figure class="oc-lazy" style="--oc-lazy-preview: url(/img/blocks/auth-split-photo.webp)" role="img" aria-label="Loading"></figure>
</div>
```

React:

```tsx
import { LazyImage } from "@birdycom/omniaui-react";

// Without src only the placeholder shows (role="img", alt as its name): the shimmer, or the blurred preview
export function Example() {
  return (
    <div className="gap-1 grid inline-size-full grid-cols-fill-52">
      <LazyImage alt="Loading" />
      <LazyImage alt="Loading" preview="/img/blocks/auth-split-photo.webp" />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLazyImage } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- Without src only the placeholder shows (role="img", alt as its name): the shimmer, or the blurred preview -->
  <div class="gap-1 grid inline-size-full grid-cols-fill-52">
    <OcLazyImage alt="Loading" />
    <OcLazyImage alt="Loading" preview="/img/blocks/auth-split-photo.webp" />
  </div>
</template>
```

Blade:

```blade
{{-- Without src only the placeholder shows (role="img", alt as its name): the shimmer, or the blurred preview --}}
<div class="gap-1 grid inline-size-full grid-cols-fill-52">
    <x-oc::lazy-image alt="Loading" />
    <x-oc::lazy-image alt="Loading" preview="/img/blocks/auth-split-photo.webp" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LazyLoadingPlaceholderWhileLoading extends Component
{
    /** Empty until the photo is known; the placeholder keeps its place meanwhile. */
    public string $photo = '';

    public function render()
    {
        return view('livewire.lazy-loading-placeholder-while-loading');
    }
}

{{-- resources/views/livewire/lazy-loading-placeholder-while-loading.blade.php --}}
<div class="gap-1 grid inline-size-full grid-cols-fill-52">
    {{-- Without src only the placeholder shows (role="img", alt as its name): the shimmer, or the blurred preview --}}
    <x-oc::lazy-image :src="$photo" alt="Loading" />
    <x-oc::lazy-image :src="$photo" alt="Loading" preview="/img/blocks/auth-split-photo.webp" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-cols-fill-52">
      <figure class="oc-lazy" role="img" aria-label="Loading"></figure>
      <figure class="oc-lazy" style="--oc-lazy-preview: url(/img/blocks/auth-split-photo.webp)" role="img" aria-label="Loading"></figure>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `figure.oc-lazy > img[loading=lazy]` | The image box: keeps its aspect ratio (`--oc-lazy-ratio`, 16 / 10), a shimmer until the photo is there. Give the image `width` and `height`. |
| `--oc-lazy-preview` | A tiny copy of the photo (a few hundred bytes) shown blurred instead of the shimmer: `style="--oc-lazy-preview: url(photo-24px.webp)"`. |
| `.is-loaded / .is-error` | Added by `lazy.js`: the photo fades in / the placeholder stays. Without the script the photo shows when it is there. |
| `figcaption` | Optional caption over the bottom of the image. |
| `.oc-lazy--thumb` | A small square thumbnail (2.5rem) for a table row or a list item. |
| `tr.oc-lazy-row / .oc-lazy-bar` | Placeholder rows while the next page of a table loads: bars that pulse, `--oc-lazy-bar` sets their width. Give the rows `aria-hidden="true"` and say what is loading in a `role="status"`. |
| `.oc-lazy-section` | A section the browser lays out and draws only when it comes near the screen (`content-visibility: auto`); `--oc-lazy-size` is its estimated height (600px). |
| `watchLazy(img) / initLazy(scope)` | Exported from `@birdycom/omniaui/lazy.js`; `npx omniaui copy-js lazy` gives `/js/oc-lazy.js` that starts on its own. |

The first demo loads photos as you scroll, the table loads its thumbnails the same way and shows placeholder rows for the next page; the last demo never gets a photo, so you see the shimmer and the blurred preview. Images in the first screen should not be lazy: give those `loading="eager"` (or leave it out) so they show at once.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/lazy.json` (also in the npm package).

### React

#### `<LazyImage>`

`.oc-lazy`: an image that keeps its place, shows a placeholder and fades in once loaded.

| Prop | Type | Description |
| --- | --- | --- |
| `src` | `string` | Without a src only the placeholder (shimmer or `preview`) is shown, with `role="img"` and `alt` as its name. |
| `alt` _required_ | `string` |  |
| `width` | `number` |  |
| `height` | `number` |  |
| `ratio` | `string` | Aspect ratio of the box, e.g. "16 / 10" (default) or "1". |
| `preview` | `string` | URL of a tiny copy, shown blurred until the photo is there (instead of the shimmer). |
| `caption` | `ReactNode` |  |
| `loading` | `"lazy" \| "eager"` | "lazy" (default) or "eager" for images in the first screen. |
| `imgProps` | `ImgHTMLAttributes<HTMLImageElement>` |  |
| `thumb` | `boolean` | A small square for a table row or a list (`oc-lazy--thumb`, 2.5rem). |

Also accepts the attributes of `HTMLAttributes<HTMLElement>`.

### Vue

#### `<OcLazyImage>`

An image that keeps its place, shows a shimmer (or a blurred preview) and fades in once loaded (same markup as snippets/lazy.html). Props: src, alt, width, height, ratio, preview, caption, loading, thumb (.oc-lazy--thumb, a small square for a table row). Without src only the placeholder is shown (role="img", alt as its name). Slot: caption.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — |  |
| `alt` _required_ | `string` | — |  |
| `width` | `number` | — |  |
| `height` | `number` | — |  |
| `ratio` | `string` | — |  |
| `preview` | `string` | — |  |
| `caption` | `string` | — |  |
| `loading` | `'lazy' \| 'eager'` | `'lazy'` |  |
| `thumb` | `boolean` | `false` |  |

| Slot |
| --- |
| `caption` |

### Blade

#### `<x-oc::lazy-image>`

| Prop | Default |
| --- | --- |
| `src` | `''` |
| `alt` | `''` |
| `width` | `null` |
| `height` | `null` |
| `ratio` | `null` |
| `preview` | `null` |
| `caption` | `null` |
| `loading` | `'lazy'` |
| `thumb` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`content-visibility`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content-visibility) | ✓ 85 | ✓ 85 | ✓ 125 | ✓ 18 | ✓ 71 | ✓ 85 | ✓ 125 | ✓ 18 | ✓ 14.0 | ✓ 60 |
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
| `packages/ui/src/parts/media-lazy.css` | Styles |
| `packages/ui/snippets/lazy.html` | Copy-paste markup |
