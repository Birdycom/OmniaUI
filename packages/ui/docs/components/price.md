# Price

Source: https://omniaui.eu/ui/components/price (version 0.19.11)

How shops and quotes show a price: the amount, an optional old price and discount badge, a VAT note and the other amount (incl. or excl. VAT). Tabular digits, so prices line up in lists and tables. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/price.html`.

### Prices

The same parts in three sizes and moods: amount, an optional old price and badge, a note and the other VAT amount. Look at how the digits line up: they are tabular.

#### Price - prices

HTML:

```html
<div class="oc-price oc-price--lg">
  <div class="oc-price__main"><span class="oc-price__amount">€ 149,00</span></div>
  <span class="oc-price__note">excl. VAT</span>
  <span class="oc-price__alt">€ 180,29 incl. VAT</span>
</div>
<div class="oc-price oc-price--lg oc-price--sale">
  <div class="oc-price__main"><span class="oc-price__amount">€ 119,00</span><s class="oc-price__old">€ 149,00</s><span class="oc-badge oc-badge--destructive">-20%</span></div>
  <span class="oc-price__note">incl. VAT · free delivery</span>
</div>
<div class="oc-price oc-price--sm">
  <div class="oc-price__main"><span class="oc-price__amount">€ 6,40</span></div>
  <span class="oc-price__note">per piece · from 10 pieces € 5,90</span>
</div>
```

React:

```tsx
import { Price } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <>
      <Price amount={149} note="excl. VAT" alt="€ 180,29 incl. VAT" size="lg" />
      <Price amount={119} old={149} discount="-20%" note="incl. VAT · free delivery" size="lg" sale />
      <Price amount={6.4} note="per piece · from 10 pieces € 5,90" size="sm" />
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcPrice } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcPrice :amount="149" note="excl. VAT" alt="€ 180,29 incl. VAT" size="lg" />
  <OcPrice :amount="119" :old="149" discount="-20%" note="incl. VAT · free delivery" size="lg" sale />
  <OcPrice :amount="6.4" note="per piece · from 10 pieces € 5,90" size="sm" />
</template>
```

Blade:

```blade
<x-oc::price :amount="149" note="excl. VAT" alt="€ 180,29 incl. VAT" size="lg" />
<x-oc::price :amount="119" :old="149" discount="-20%" note="incl. VAT · free delivery" size="lg" sale />
<x-oc::price :amount="6.40" note="per piece · from 10 pieces € 5,90" size="sm" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PricePrices extends Component
{
    public function render()
    {
        return view('livewire.price-prices');
    }
}

{{-- resources/views/livewire/price-prices.blade.php --}}
<div class="flex flex-wrap align-items-end gap-3">
    <x-oc::price :amount="149" note="excl. VAT" alt="€ 180,29 incl. VAT" size="lg" />
    <x-oc::price :amount="119" :old="149" discount="-20%" note="incl. VAT · free delivery" size="lg" sale />
    <x-oc::price :amount="6.40" note="per piece · from 10 pieces € 5,90" size="sm" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-price oc-price--lg">
      <div class="oc-price__main"><span class="oc-price__amount">€ 149,00</span></div>
      <span class="oc-price__note">excl. VAT</span>
      <span class="oc-price__alt">€ 180,29 incl. VAT</span>
    </div>
    <div class="oc-price oc-price--lg oc-price--sale">
      <div class="oc-price__main"><span class="oc-price__amount">€ 119,00</span><s class="oc-price__old">€ 149,00</s><span class="oc-badge oc-badge--destructive">-20%</span></div>
      <span class="oc-price__note">incl. VAT · free delivery</span>
    </div>
    <div class="oc-price oc-price--sm">
      <div class="oc-price__main"><span class="oc-price__amount">€ 6,40</span></div>
      <span class="oc-price__note">per piece · from 10 pieces € 5,90</span>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-price` | The block: `__main` line, then `__note` and `__alt` below. |
| `.oc-price__amount` | The price (bold, tabular digits, never wraps). |
| `.oc-price__old` | The old price, struck through. Add an `.oc-badge` in `__main` for the discount. |
| `.oc-price__note / __alt` | A quiet note ("excl. VAT") and the other amount ("€ 121,00 incl. VAT"). |
| `.oc-price--sm / --lg / --sale` | Smaller or larger amount; `--sale` colors the amount red. |
| `.oc-price--inline / --end` | Amount and note on one line (lists); right aligned (also automatic in a `td[data-numeric]`). |

Format the numbers in your code (or let the React, Vue and Blade components do it with the locale and currency).

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Price } from "@birdycom/omniaui-react";
<Price />
<!-- Vue -->
import { OcPrice } from "@birdycom/omniaui-vue";
<OcPrice />
<!-- Laravel Blade -->
<x-oc::price />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/price.json` (also in the npm package).

### React

#### `<Price>`

A price with old price, discount, VAT note and the other amount (`.oc-price`).

| Prop | Type | Description |
| --- | --- | --- |
| `amount` _required_ | `number \| string` |  |
| `old` | `number \| string` | Old price (struck through). |
| `discount` | `ReactNode` | Discount badge text ("-20%"). |
| `note` | `ReactNode` | Quiet note: "excl. VAT". |
| `alt` | `ReactNode` | The other amount: "€ 180,29 incl. VAT". |
| `currency` | `string` |  |
| `locale` | `string` |  |
| `size` | `"sm" \| "md" \| "lg"` |  |
| `sale` | `boolean` |  |
| `inline` | `boolean` |  |
| `end` | `boolean` |  |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcPrice>`

A price with old price, discount, VAT note and the other amount (same markup as snippets/price.html). 0.18.1: NaN / Infinity format as 0 (no "€ NaN", like the Blade price), a bad locale or currency falls back to "en" / "EUR" ("nl_BE" works as "nl-BE"), -0,004 shows 0,00 without a minus sign.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `amount` _required_ | `number \| string` | — |  |
| `old` | `number \| string` | — |  |
| `discount` | `string` | — |  |
| `note` | `string` | — |  |
| `alt` | `string` | — |  |
| `currency` | `string` | `'EUR'` |  |
| `locale` | `string` | `'nl-BE'` |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `sale` | `boolean` | — |  |
| `inline` | `boolean` | — |  |
| `end` | `boolean` | — |  |

### Blade

#### `<x-oc::price>`

| Prop | Default |
| --- | --- |
| `amount` | `0` |
| `old` | `null` |
| `discount` | `null` |
| `note` | `null` |
| `alt` | `null` |
| `currency` | `'EUR'` |
| `locale` | `'nl_BE'` |
| `size` | `'md'` |
| `sale` | `false` |
| `inline` | `false` |
| `end` | `false` |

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
| `packages/ui/src/parts/data-price.css` | Styles |
| `packages/ui/snippets/price.html` | Copy-paste markup |
| `packages/react/src/components/Price.tsx` / `packages/vue/src/components/OcPrice.vue` | Wrappers |
| `resources/views/components/price.blade.php` | Laravel: `<x-oc::price>` |
