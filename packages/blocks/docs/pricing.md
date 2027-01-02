# Pricing Block

Source: https://omniaui.eu/ui/blocks/pricing (version 0.19.11)

Pricing card grid with plan name, price, features and CTA. Use `.oc-block-pricing-card--featured` for the recommended plan. [All blocks](./blocks.md).

## Example

Three pricing cards (Free, Pro featured, Enterprise). Live block with the HTML that builds it (HTML tab). Colors come from the theme tokens, so it follows light and dark mode.

#### Pricing

HTML:

```html
<div class="oc-block-pricing">
  <h2>Plans and prices</h2>
  <p>Prices per month, excluding VAT. Change or stop at the end of any month.</p>
  <div class="oc-block-pricing-grid">
    <div class="oc-block-pricing-card">
      <p class="oc-block-pricing-name">Free</p>
      <p class="oc-block-pricing-desc">For one user, to try it out</p>
      <p class="oc-block-pricing-price">€0 <span>/month</span></p>
      <ul class="oc-block-pricing-features">
        <li>Quotes and invoices</li>
        <li>1 user</li>
        <li>Support by e-mail</li>
      </ul>
      <button class="oc-btn oc-btn--outline w-full">Get started</button>
    </div>
    <div class="oc-block-pricing-card oc-block-pricing-card--featured">
      <p class="oc-block-pricing-name">Pro</p>
      <p class="oc-block-pricing-desc">For a team of up to 10 people</p>
      <p class="oc-block-pricing-price">€29 <span>/month</span></p>
      <ul class="oc-block-pricing-features">
        <li>Everything in Free</li>
        <li>10 users</li>
        <li>Stock and purchasing</li>
        <li>Support by phone</li>
      </ul>
      <button class="oc-btn w-full">Subscribe</button>
    </div>
    <div class="oc-block-pricing-card">
      <p class="oc-block-pricing-name">Enterprise</p>
      <p class="oc-block-pricing-desc">For larger companies</p>
      <p class="oc-block-pricing-price">Custom</p>
      <ul class="oc-block-pricing-features">
        <li>Everything in Pro</li>
        <li>Links to your other software</li>
        <li>A fixed contact person</li>
        <li>Agreed response times</li>
      </ul>
      <button class="oc-btn oc-btn--outline w-full">Contact sales</button>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockPricing } from "@birdycom/omniaui-react";
import type { PricingPlan } from "@birdycom/omniaui-react";

const plans: PricingPlan[] = [
  {
    name: "Free",
    description: "For one user, to try it out",
    price: "€0",
    period: "/month",
    features: ["Quotes and invoices", "1 user", "Support by e-mail"],
    action: "Get started",
    href: "/signup?plan=free",
  },
  {
    name: "Pro",
    description: "For a team of up to 10 people",
    price: "€29",
    period: "/month",
    features: ["Everything in Free", "10 users", "Stock and purchasing", "Support by phone"],
    action: "Subscribe",
    featured: true,
    href: "/signup?plan=pro",
  },
  {
    name: "Enterprise",
    description: "For larger companies",
    price: "Custom",
    features: ["Everything in Pro", "Links to your other software", "A fixed contact person", "Agreed response times"],
    action: "Contact sales",
    href: "/signup?plan=enterprise",
  },
];

export function Example() {
  return (
    <BlockPricing
      title="Plans and prices"
      description="Prices per month, excluding VAT. Change or stop at the end of any month."
      plans={plans}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockPricing } from '@birdycom/omniaui-vue'
import type { PricingPlan } from '@birdycom/omniaui-vue'

const plans: PricingPlan[] = [
  {
    name: 'Free',
    description: 'For one user, to try it out',
    price: '€0',
    period: '/month',
    features: ['Quotes and invoices', '1 user', 'Support by e-mail'],
    cta: 'Get started',
  },
  {
    name: 'Pro',
    description: 'For a team of up to 10 people',
    price: '€29',
    period: '/month',
    features: ['Everything in Free', '10 users', 'Stock and purchasing', 'Support by phone'],
    cta: 'Subscribe',
    featured: true,
  },
  {
    name: 'Enterprise',
    description: 'For larger companies',
    price: 'Custom',
    features: ['Everything in Pro', 'Links to your other software', 'A fixed contact person', 'Agreed response times'],
    cta: 'Contact sales',
  },
]

function choose(plan: PricingPlan) {
  window.location.href = `/signup?plan=${plan.name.toLowerCase()}`
}
</script>

<template>
  <OcBlockPricing
    title="Plans and prices"
    description="Prices per month, excluding VAT. Change or stop at the end of any month."
    :plans="plans"
    @select="choose"
  />
</template>
```

Blade:

```blade
<x-oc::block.pricing>
    <x-slot:title>Plans and prices</x-slot:title>
    <x-slot:text>Prices per month, excluding VAT. Change or stop at the end of any month.</x-slot:text>
    <div class="oc-block-pricing-card">
        <p class="oc-block-pricing-name">Free</p>
        <p class="oc-block-pricing-desc">For one user, to try it out</p>
        <p class="oc-block-pricing-price">&euro;0 <span>/month</span></p>
        <ul class="oc-block-pricing-features">
            <li>Quotes and invoices</li>
            <li>1 user</li>
            <li>Support by e-mail</li>
        </ul>
        <x-oc::button variant="outline" href="/signup?plan=free" class="w-full">Get started</x-oc::button>
    </div>
    <div class="oc-block-pricing-card oc-block-pricing-card--featured">
        <p class="oc-block-pricing-name">Pro</p>
        <p class="oc-block-pricing-desc">For a team of up to 10 people</p>
        <p class="oc-block-pricing-price">&euro;29 <span>/month</span></p>
        <ul class="oc-block-pricing-features">
            <li>Everything in Free</li>
            <li>10 users</li>
            <li>Stock and purchasing</li>
            <li>Support by phone</li>
        </ul>
        <x-oc::button href="/signup?plan=pro" class="w-full">Subscribe</x-oc::button>
    </div>
    <div class="oc-block-pricing-card">
        <p class="oc-block-pricing-name">Enterprise</p>
        <p class="oc-block-pricing-desc">For larger companies</p>
        <p class="oc-block-pricing-price">Custom</p>
        <ul class="oc-block-pricing-features">
            <li>Everything in Pro</li>
            <li>Links to your other software</li>
            <li>A fixed contact person</li>
            <li>Agreed response times</li>
        </ul>
        <x-oc::button variant="outline" href="/signup?plan=enterprise" class="w-full">Contact sales</x-oc::button>
    </div>
</x-oc::block.pricing>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Pricing extends Component
{
    public array $plans = [
        'free' => [
            'name' => 'Free',
            'description' => 'For one user, to try it out',
            'price' => '€0',
            'period' => '/month',
            'features' => ['Quotes and invoices', '1 user', 'Support by e-mail'],
            'cta' => 'Get started',
        ],
        'pro' => [
            'name' => 'Pro',
            'description' => 'For a team of up to 10 people',
            'price' => '€29',
            'period' => '/month',
            'features' => ['Everything in Free', '10 users', 'Stock and purchasing', 'Support by phone'],
            'cta' => 'Subscribe',
            'featured' => true,
        ],
        'enterprise' => [
            'name' => 'Enterprise',
            'description' => 'For larger companies',
            'price' => 'Custom',
            'features' => ['Everything in Pro', 'Links to your other software', 'A fixed contact person', 'Agreed response times'],
            'cta' => 'Contact sales',
        ],
    ];

    public function choose(string $plan)
    {
        return redirect()->to('/signup?plan='.$plan);
    }

    public function render()
    {
        return view('livewire.pricing');
    }
}

{{-- resources/views/livewire/pricing.blade.php --}}
<div>
    <x-oc::block.pricing>
        <x-slot:title>Plans and prices</x-slot:title>
        <x-slot:text>Prices per month, excluding VAT. Change or stop at the end of any month.</x-slot:text>
        @foreach ($plans as $key => $plan)
            <div @class(['oc-block-pricing-card', 'oc-block-pricing-card--featured' => $plan['featured'] ?? false])>
                <p class="oc-block-pricing-name">{{ $plan['name'] }}</p>
                <p class="oc-block-pricing-desc">{{ $plan['description'] }}</p>
                <p class="oc-block-pricing-price">{{ $plan['price'] }} @if ($plan['period'] ?? null)<span>{{ $plan['period'] }}</span>@endif</p>
                <ul class="oc-block-pricing-features">
                    @foreach ($plan['features'] as $feature)
                        <li>{{ $feature }}</li>
                    @endforeach
                </ul>
                <x-oc::button :variant="($plan['featured'] ?? false) ? 'primary' : 'outline'" wire:click="choose('{{ $key }}')" class="w-full">{{ $plan['cta'] }}</x-oc::button>
            </div>
        @endforeach
    </x-oc::block.pricing>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-pricing">
      <h2>Plans and prices</h2>
      <p>Prices per month, excluding VAT. Change or stop at the end of any month.</p>
      <div class="oc-block-pricing-grid">
        <div class="oc-block-pricing-card">
          <p class="oc-block-pricing-name">Free</p>
          <p class="oc-block-pricing-desc">For one user, to try it out</p>
          <p class="oc-block-pricing-price">€0 <span>/month</span></p>
          <ul class="oc-block-pricing-features">
            <li>Quotes and invoices</li>
            <li>1 user</li>
            <li>Support by e-mail</li>
          </ul>
          <button class="oc-btn oc-btn--outline w-full">Get started</button>
        </div>
        <div class="oc-block-pricing-card oc-block-pricing-card--featured">
          <p class="oc-block-pricing-name">Pro</p>
          <p class="oc-block-pricing-desc">For a team of up to 10 people</p>
          <p class="oc-block-pricing-price">€29 <span>/month</span></p>
          <ul class="oc-block-pricing-features">
            <li>Everything in Free</li>
            <li>10 users</li>
            <li>Stock and purchasing</li>
            <li>Support by phone</li>
          </ul>
          <button class="oc-btn w-full">Subscribe</button>
        </div>
        <div class="oc-block-pricing-card">
          <p class="oc-block-pricing-name">Enterprise</p>
          <p class="oc-block-pricing-desc">For larger companies</p>
          <p class="oc-block-pricing-price">Custom</p>
          <ul class="oc-block-pricing-features">
            <li>Everything in Pro</li>
            <li>Links to your other software</li>
            <li>A fixed contact person</li>
            <li>Agreed response times</li>
          </ul>
          <button class="oc-btn oc-btn--outline w-full">Contact sales</button>
        </div>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add pricing
# React, Vue and Blade
npx omniaui add pricing -f react
npx omniaui add pricing -f vue
npx omniaui add pricing -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-block-pricing` | Section wrapper |
| `.oc-block-pricing-grid` | Auto-fit grid for cards |
| `.oc-block-pricing-card` | Individual pricing card |
| `.oc-block-pricing-card--featured` | Highlighted card variant |
| `.oc-block-pricing-name` | Plan name |
| `.oc-block-pricing-price` | Price display |
| `.oc-block-pricing-features` | Feature checklist |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockPricing } from "@birdycom/omniaui-react";
<BlockPricing />
<!-- Vue -->
import { OcBlockPricing } from "@birdycom/omniaui-vue";
<OcBlockPricing />
<!-- Laravel Blade -->
<x-oc::block.pricing />
```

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
| `packages/blocks/src/blocks.css` | Styles |
| `packages/blocks/blocks/pricing.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockPricing.tsx` / `packages/vue/src/blocks/OcBlockPricing.vue` | Wrappers |
| `resources/views/components/block/pricing.blade.php` | Laravel: `<x-oc::block.pricing>` |
