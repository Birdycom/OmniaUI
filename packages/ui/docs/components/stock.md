# Stock

Source: https://omniaui.eu/ui/components/stock (version 0.19.10)

How much is left, in a word and a color: in stock, only a few left, out of stock or on order. The text always says it too, so color is never the only signal. As a line or as a small badge. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/stock.html`.

### Stock

One panel per stock level: the line for a product page and, under it, the same level as a short badge (`.oc-stock--badge`) for a table.

#### Stock - stock

HTML:

```html
<span class="oc-stock"><span><span class="oc-stock__count">24</span> in stock</span> <span class="oc-stock__note">· delivered in 1–2 days</span></span>
<span class="oc-stock oc-stock--badge">In stock</span>

<span class="oc-stock" data-level="low">Only <span class="oc-stock__count">3</span> left</span>
<span class="oc-stock oc-stock--badge" data-level="low">Low</span>

<span class="oc-stock" data-level="out">Out of stock</span>
<span class="oc-stock oc-stock--badge" data-level="out">Out</span>

<span class="oc-stock" data-level="order">On order <span class="oc-stock__note">· expected 14 November</span></span>
<span class="oc-stock oc-stock--badge" data-level="order">On order</span>
```

React:

```tsx
<Stock note="delivered in 1–2 days"><span><span className="oc-stock__count">24</span> in stock</span></Stock>
<Stock badge>In stock</Stock>

<Stock level="low">Only <span className="oc-stock__count">3</span> left</Stock>
<Stock level="low" badge>Low</Stock>

<Stock level="out" />
<Stock level="out" badge>Out</Stock>

<Stock level="order" note="expected 14 November" />
<Stock level="order" badge />
```

Vue:

```vue
<OcStock note="delivered in 1–2 days"><span><span class="oc-stock__count">24</span> in stock</span></OcStock>
<OcStock badge>In stock</OcStock>

<OcStock level="low">Only <span class="oc-stock__count">3</span> left</OcStock>
<OcStock level="low" badge>Low</OcStock>

<OcStock level="out" />
<OcStock level="out" badge>Out</OcStock>

<OcStock level="order" note="expected 14 November" />
<OcStock level="order" badge />
```

Blade:

```blade
<x-oc::stock note="delivered in 1–2 days"><span><span class="oc-stock__count">24</span> in stock</span></x-oc::stock>
<x-oc::stock badge>In stock</x-oc::stock>

<x-oc::stock level="low">Only <span class="oc-stock__count">3</span> left</x-oc::stock>
<x-oc::stock level="low" badge>Low</x-oc::stock>

<x-oc::stock level="out" />
<x-oc::stock level="out" badge>Out</x-oc::stock>

<x-oc::stock level="order" note="expected 14 November" />
<x-oc::stock level="order" badge />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ArticleStock extends Component
{
    public int $quantity = 24;

    public int $lowFrom = 5;

    public function level(): string
    {
        return match (true) {
            $this->quantity === 0 => 'out',
            $this->quantity <= $this->lowFrom => 'low',
            default => 'ok',
        };
    }

    public function render()
    {
        return view('livewire.article-stock');
    }
}

{{-- resources/views/livewire/article-stock.blade.php --}}
<div>
    @if ($this->level() === 'ok')
        <x-oc::stock note="delivered in 1–2 days"><span><span class="oc-stock__count">{{ $quantity }}</span> in stock</span></x-oc::stock>
    @elseif ($this->level() === 'low')
        <x-oc::stock level="low">Only <span class="oc-stock__count">{{ $quantity }}</span> left</x-oc::stock>
    @else
        <x-oc::stock level="out" />
    @endif
    <x-oc::stock :level="$this->level()" badge />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <span class="oc-stock"><span><span class="oc-stock__count">24</span> in stock</span> <span class="oc-stock__note">· delivered in 1–2 days</span></span>
    <span class="oc-stock oc-stock--badge">In stock</span>

    <span class="oc-stock" data-level="low">Only <span class="oc-stock__count">3</span> left</span>
    <span class="oc-stock oc-stock--badge" data-level="low">Low</span>

    <span class="oc-stock" data-level="out">Out of stock</span>
    <span class="oc-stock oc-stock--badge" data-level="out">Out</span>

    <span class="oc-stock" data-level="order">On order <span class="oc-stock__note">· expected 14 November</span></span>
    <span class="oc-stock oc-stock--badge" data-level="order">On order</span>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-stock` | A dot and the text. Without `data-level` the dot is green (in stock). |
| `data-level="low" / "out" / "order"` | Orange (only a few left), red (out of stock), blue (on order). |
| `.oc-stock__count / __note` | A bold number ("12") and a quiet extra ("delivered in 2–3 days"). |
| `.oc-stock--badge` | A tinted pill for tables and product cards. |

Pick the level in your code, e.g. low at or under the minimum stock.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Stock } from "@birdycom/omniaui-react";
<Stock />
<!-- Vue -->
import { OcStock } from "@birdycom/omniaui-vue";
<OcStock />
<!-- Laravel Blade -->
<x-oc::stock />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/stock.json` (also in the npm package).

### React

#### `<Stock>`

Stock status with a colored dot (`.oc-stock`).

| Prop | Type | Description |
| --- | --- | --- |
| `level` | `"ok" \| "low" \| "out" \| "order"` |  |
| `badge` | `boolean` |  |
| `children` | `ReactNode` | The text; default per level ("In stock", "Low stock", "Out of stock", "On order"). |
| `note` | `ReactNode` | A quiet extra after the text. |

Also accepts the attributes of `HTMLAttributes<HTMLSpanElement>`.

### Vue

#### `<OcStock>`

Stock status with a colored dot (same markup as snippets/stock.html). Default slot = the text. 0.18.1: a NaN / Infinity / array note shows nothing, 1e20 is capped (plainText, like Money::plain in Blade).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `'ok' \| 'low' \| 'out' \| 'order'` | `'ok'` |  |
| `badge` | `boolean` | — |  |
| `note` | `string` | — |  |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::stock>`

| Prop | Default |
| --- | --- |
| `level` | `'ok'` |
| `badge` | `false` |
| `note` | `null` |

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
| `packages/ui/src/parts/data-stock.css` | Styles |
| `packages/ui/snippets/stock.html` | Copy-paste markup |
| `packages/react/src/components/Stock.tsx` / `packages/vue/src/components/OcStock.vue` | Wrappers |
| `resources/views/components/stock.blade.php` | Laravel: `<x-oc::stock>` |
