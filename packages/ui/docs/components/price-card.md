# Price card

Source: https://omniaui.eu/ui/components/price-card (version 0.19.11)

One plan with a monthly / yearly switch, a discount badge and a list of included and excluded features. The switch is a radio group; `:has()` shows the matching price. No JavaScript. [All components](../components.md).

## Examples

Click "Yearly". Every card needs its own radio `name`. Snippet: `packages/ui/snippets/price-card.html`.

### Price card with period switch

Click Yearly: the price, the period and the old price change, without JavaScript.

#### Price card with period switch

HTML:

```html
<article class="oc-price-card">
  <div class="oc-price-card__head">
    <h3 class="oc-price-card__name">Pro</h3>
    <span class="oc-price-card__discount">Save 20%</span>
  </div>
  <p class="oc-price-card__desc">For small teams that send invoices every week.</p>
  <div class="oc-segmented oc-price-card__toggle" role="radiogroup" aria-label="Billing period">
    <label class="oc-segmented-item"><input type="radio" name="oc-price-pro" value="monthly" checked> Monthly</label>
    <label class="oc-segmented-item"><input type="radio" name="oc-price-pro" value="yearly"> Yearly</label>
  </div>
  <p class="oc-price-card__price oc-price-card__price--monthly"><span class="oc-price-card__amount">€12</span><span class="oc-price-card__period">/month</span></p>
  <p class="oc-price-card__price oc-price-card__price--yearly"><span class="oc-price-card__amount">€115</span><span class="oc-price-card__period">/year</span><s class="oc-price-card__was">€144</s><span class="oc-price-card__note">Billed once a year</span></p>
  <ul class="oc-price-card__features">
    <li class="oc-price-card__feature">Unlimited invoices</li>
    <li class="oc-price-card__feature">5 team members</li>
    <li class="oc-price-card__feature">Bank import</li>
    <li class="oc-price-card__feature oc-price-card__feature--excluded">Custom domain</li>
    <li class="oc-price-card__feature oc-price-card__feature--excluded">Priority support</li>
  </ul>
  <a class="oc-btn oc-price-card__cta" href="#signup">Choose Pro</a>
</article>
```

React:

```tsx
import { ButtonLink, PriceCard } from "@birdycom/omniaui-react";

export function Example() {
  // the period switch is a radio group + :has(): no state, no JavaScript
  return (
    <PriceCard
      name="Pro"
      group="oc-price-pro"
      discount="Save 20%"
      description="For small teams that send invoices every week."
      monthly={{ amount: "€12", period: "/month" }}
      yearly={{ amount: "€115", period: "/year", was: "€144", note: "Billed once a year" }}
      features={[
        { label: "Unlimited invoices" },
        { label: "5 team members" },
        { label: "Bank import" },
        { label: "Custom domain", excluded: true },
        { label: "Priority support", excluded: true },
      ]}
      cta={<ButtonLink className="oc-price-card__cta" href="#signup">Choose Pro</ButtonLink>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcPriceCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- the period switch is a radio group + :has(): no state, no JavaScript -->
  <OcPriceCard
    name="Pro"
    group="oc-price-pro"
    discount="Save 20%"
    description="For small teams that send invoices every week."
    :monthly="{ amount: '€12', period: '/month' }"
    :yearly="{ amount: '€115', period: '/year', was: '€144', note: 'Billed once a year' }"
    :features="[
      { label: 'Unlimited invoices' },
      { label: '5 team members' },
      { label: 'Bank import' },
      { label: 'Custom domain', excluded: true },
      { label: 'Priority support', excluded: true },
    ]"
  >
    <template #cta>
      <OcButton class="oc-price-card__cta" href="#signup">Choose Pro</OcButton>
    </template>
  </OcPriceCard>
</template>
```

Blade:

```blade
{{-- the period switch is a radio group + :has(): no JavaScript --}}
<x-oc::price-card
    name="Pro" group="oc-price-pro"
    discount="Save 20%"
    description="For small teams that send invoices every week."
    :monthly="['amount' => '€12', 'period' => '/month']"
    :yearly="['amount' => '€115', 'period' => '/year', 'was' => '€144', 'note' => 'Billed once a year']"
    :features="[
        'Unlimited invoices',
        '5 team members',
        'Bank import',
        ['label' => 'Custom domain', 'excluded' => true],
        ['label' => 'Priority support', 'excluded' => true],
    ]"
>
    <x-oc::button class="oc-price-card__cta" href="#signup">Choose Pro</x-oc::button>
</x-oc::price-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PriceCardWithPeriodSwitch extends Component
{
    public function render()
    {
        return view('livewire.price-card-with-period-switch');
    }
}

{{-- resources/views/livewire/price-card-with-period-switch.blade.php --}}
<div>
    {{-- the period switch is a radio group + :has(): no JavaScript --}}
    <x-oc::price-card
        name="Pro" group="oc-price-pro"
        discount="Save 20%"
        description="For small teams that send invoices every week."
        :monthly="['amount' => '€12', 'period' => '/month']"
        :yearly="['amount' => '€115', 'period' => '/year', 'was' => '€144', 'note' => 'Billed once a year']"
        :features="[
            'Unlimited invoices',
            '5 team members',
            'Bank import',
            ['label' => 'Custom domain', 'excluded' => true],
            ['label' => 'Priority support', 'excluded' => true],
        ]"
    >
        <x-oc::button class="oc-price-card__cta" href="#signup">Choose Pro</x-oc::button>
    </x-oc::price-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-price-card">
      <div class="oc-price-card__head">
        <h3 class="oc-price-card__name">Pro</h3>
        <span class="oc-price-card__discount">Save 20%</span>
      </div>
      <p class="oc-price-card__desc">For small teams that send invoices every week.</p>
      <div class="oc-segmented oc-price-card__toggle" role="radiogroup" aria-label="Billing period">
        <label class="oc-segmented-item"><input type="radio" name="oc-price-pro" value="monthly" checked> Monthly</label>
        <label class="oc-segmented-item"><input type="radio" name="oc-price-pro" value="yearly"> Yearly</label>
      </div>
      <p class="oc-price-card__price oc-price-card__price--monthly"><span class="oc-price-card__amount">€12</span><span class="oc-price-card__period">/month</span></p>
      <p class="oc-price-card__price oc-price-card__price--yearly"><span class="oc-price-card__amount">€115</span><span class="oc-price-card__period">/year</span><s class="oc-price-card__was">€144</s><span class="oc-price-card__note">Billed once a year</span></p>
      <ul class="oc-price-card__features">
        <li class="oc-price-card__feature">Unlimited invoices</li>
        <li class="oc-price-card__feature">5 team members</li>
        <li class="oc-price-card__feature">Bank import</li>
        <li class="oc-price-card__feature oc-price-card__feature--excluded">Custom domain</li>
        <li class="oc-price-card__feature oc-price-card__feature--excluded">Priority support</li>
      </ul>
      <a class="oc-btn oc-price-card__cta" href="#signup">Choose Pro</a>
    </article>
    """
}
```

Two plans in a row, the second one featured with an accent border and a badge. Both cards are equally high.

#### Basic and featured side by side

HTML:

```html
<div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-15">
  <article class="oc-price-card">
    <div class="oc-price-card__head"><h3 class="oc-price-card__name">Starter</h3></div>
    <p class="oc-price-card__desc">For freelancers.</p>
    <div class="oc-segmented oc-price-card__toggle" role="radiogroup" aria-label="Billing period, Starter">
      <label class="oc-segmented-item"><input type="radio" name="oc-price-starter" value="monthly" checked> Monthly</label>
      <label class="oc-segmented-item"><input type="radio" name="oc-price-starter" value="yearly"> Yearly</label>
    </div>
    <p class="oc-price-card__price oc-price-card__price--monthly"><span class="oc-price-card__amount">€5</span><span class="oc-price-card__period">/month</span></p>
    <p class="oc-price-card__price oc-price-card__price--yearly"><span class="oc-price-card__amount">€50</span><span class="oc-price-card__period">/year</span></p>
    <ul class="oc-price-card__features">
      <li class="oc-price-card__feature">50 invoices a month</li>
      <li class="oc-price-card__feature oc-price-card__feature--excluded">Team members</li>
    </ul>
    <a class="oc-btn oc-btn--outline oc-price-card__cta" href="#starter">Choose Starter</a>
  </article>
  <article class="oc-price-card oc-price-card--featured oc-accent--violet">
    <div class="oc-price-card__head"><h3 class="oc-price-card__name">Business</h3><span class="oc-price-card__discount">2 months free</span></div>
    <p class="oc-price-card__desc">For growing companies.</p>
    <div class="oc-segmented oc-price-card__toggle" role="radiogroup" aria-label="Billing period, Business">
      <label class="oc-segmented-item"><input type="radio" name="oc-price-business" value="monthly"> Monthly</label>
      <label class="oc-segmented-item"><input type="radio" name="oc-price-business" value="yearly" checked> Yearly</label>
    </div>
    <p class="oc-price-card__price oc-price-card__price--monthly"><span class="oc-price-card__amount">€29</span><span class="oc-price-card__period">/month</span></p>
    <p class="oc-price-card__price oc-price-card__price--yearly"><span class="oc-price-card__amount">€290</span><span class="oc-price-card__period">/year</span><s class="oc-price-card__was">€348</s></p>
    <ul class="oc-price-card__features">
      <li class="oc-price-card__feature">Unlimited invoices</li>
      <li class="oc-price-card__feature">Unlimited team members</li>
      <li class="oc-price-card__feature">Priority support</li>
    </ul>
    <a class="oc-btn oc-price-card__cta" href="#business">Choose Business</a>
  </article>
</div>
```

React:

```tsx
import { ButtonLink, PriceCard } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <div className="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-15">
      <PriceCard
        name="Starter"
        group="oc-price-starter"
        groupLabel="Billing period, Starter"
        description="For freelancers."
        monthly={{ amount: "€5", period: "/month" }}
        yearly={{ amount: "€50", period: "/year" }}
        features={[{ label: "50 invoices a month" }, { label: "Team members", excluded: true }]}
        cta={<ButtonLink variant="outline" className="oc-price-card__cta" href="#starter">Choose Starter</ButtonLink>}
      />
      <PriceCard
        featured
        className="oc-accent--violet"
        name="Business"
        group="oc-price-business"
        groupLabel="Billing period, Business"
        discount="2 months free"
        description="For growing companies."
        defaultPeriod="yearly"
        monthly={{ amount: "€29", period: "/month" }}
        yearly={{ amount: "€290", period: "/year", was: "€348" }}
        features={[{ label: "Unlimited invoices" }, { label: "Unlimited team members" }, { label: "Priority support" }]}
        cta={<ButtonLink className="oc-price-card__cta" href="#business">Choose Business</ButtonLink>}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcPriceCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-15">
    <OcPriceCard
      name="Starter"
      group="oc-price-starter"
      group-label="Billing period, Starter"
      description="For freelancers."
      :monthly="{ amount: '€5', period: '/month' }"
      :yearly="{ amount: '€50', period: '/year' }"
      :features="[{ label: '50 invoices a month' }, { label: 'Team members', excluded: true }]"
    >
      <template #cta><OcButton variant="outline" class="oc-price-card__cta" href="#starter">Choose Starter</OcButton></template>
    </OcPriceCard>
    <OcPriceCard
      featured
      class="oc-accent--violet"
      name="Business"
      group="oc-price-business"
      group-label="Billing period, Business"
      discount="2 months free"
      description="For growing companies."
      default-period="yearly"
      :monthly="{ amount: '€29', period: '/month' }"
      :yearly="{ amount: '€290', period: '/year', was: '€348' }"
      :features="[{ label: 'Unlimited invoices' }, { label: 'Unlimited team members' }, { label: 'Priority support' }]"
    >
      <template #cta><OcButton class="oc-price-card__cta" href="#business">Choose Business</OcButton></template>
    </OcPriceCard>
  </div>
</template>
```

Blade:

```blade
<div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-15">
    <x-oc::price-card name="Starter" group="oc-price-starter" group-label="Billing period, Starter" description="For freelancers."
        :monthly="['amount' => '€5', 'period' => '/month']"
        :yearly="['amount' => '€50', 'period' => '/year']"
        :features="['50 invoices a month', ['label' => 'Team members', 'excluded' => true]]">
        <x-oc::button variant="outline" class="oc-price-card__cta" href="#starter">Choose Starter</x-oc::button>
    </x-oc::price-card>
    <x-oc::price-card featured class="oc-accent--violet" name="Business" group="oc-price-business" group-label="Billing period, Business" discount="2 months free" description="For growing companies." default-period="yearly"
        :monthly="['amount' => '€29', 'period' => '/month']"
        :yearly="['amount' => '€290', 'period' => '/year', 'was' => '€348']"
        :features="['Unlimited invoices', 'Unlimited team members', 'Priority support']">
        <x-oc::button class="oc-price-card__cta" href="#business">Choose Business</x-oc::button>
    </x-oc::price-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PriceCardBasicAndFeaturedSideBySide extends Component
{
    public function render()
    {
        return view('livewire.price-card-basic-and-featured-side-by-side');
    }
}

{{-- resources/views/livewire/price-card-basic-and-featured-side-by-side.blade.php --}}
<div>
    <div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-15">
        <x-oc::price-card name="Starter" group="oc-price-starter" group-label="Billing period, Starter" description="For freelancers."
            :monthly="['amount' => '€5', 'period' => '/month']"
            :yearly="['amount' => '€50', 'period' => '/year']"
            :features="['50 invoices a month', ['label' => 'Team members', 'excluded' => true]]">
            <x-oc::button variant="outline" class="oc-price-card__cta" href="#starter">Choose Starter</x-oc::button>
        </x-oc::price-card>
        <x-oc::price-card featured class="oc-accent--violet" name="Business" group="oc-price-business" group-label="Billing period, Business" discount="2 months free" description="For growing companies." default-period="yearly"
            :monthly="['amount' => '€29', 'period' => '/month']"
            :yearly="['amount' => '€290', 'period' => '/year', 'was' => '€348']"
            :features="['Unlimited invoices', 'Unlimited team members', 'Priority support']">
            <x-oc::button class="oc-price-card__cta" href="#business">Choose Business</x-oc::button>
        </x-oc::price-card>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card-grid oc-card-grid--subgrid w-full oc-card-grid--min-15">
      <article class="oc-price-card">
        <div class="oc-price-card__head"><h3 class="oc-price-card__name">Starter</h3></div>
        <p class="oc-price-card__desc">For freelancers.</p>
        <div class="oc-segmented oc-price-card__toggle" role="radiogroup" aria-label="Billing period, Starter">
          <label class="oc-segmented-item"><input type="radio" name="oc-price-starter" value="monthly" checked> Monthly</label>
          <label class="oc-segmented-item"><input type="radio" name="oc-price-starter" value="yearly"> Yearly</label>
        </div>
        <p class="oc-price-card__price oc-price-card__price--monthly"><span class="oc-price-card__amount">€5</span><span class="oc-price-card__period">/month</span></p>
        <p class="oc-price-card__price oc-price-card__price--yearly"><span class="oc-price-card__amount">€50</span><span class="oc-price-card__period">/year</span></p>
        <ul class="oc-price-card__features">
          <li class="oc-price-card__feature">50 invoices a month</li>
          <li class="oc-price-card__feature oc-price-card__feature--excluded">Team members</li>
        </ul>
        <a class="oc-btn oc-btn--outline oc-price-card__cta" href="#starter">Choose Starter</a>
      </article>
      <article class="oc-price-card oc-price-card--featured oc-accent--violet">
        <div class="oc-price-card__head"><h3 class="oc-price-card__name">Business</h3><span class="oc-price-card__discount">2 months free</span></div>
        <p class="oc-price-card__desc">For growing companies.</p>
        <div class="oc-segmented oc-price-card__toggle" role="radiogroup" aria-label="Billing period, Business">
          <label class="oc-segmented-item"><input type="radio" name="oc-price-business" value="monthly"> Monthly</label>
          <label class="oc-segmented-item"><input type="radio" name="oc-price-business" value="yearly" checked> Yearly</label>
        </div>
        <p class="oc-price-card__price oc-price-card__price--monthly"><span class="oc-price-card__amount">€29</span><span class="oc-price-card__period">/month</span></p>
        <p class="oc-price-card__price oc-price-card__price--yearly"><span class="oc-price-card__amount">€290</span><span class="oc-price-card__period">/year</span><s class="oc-price-card__was">€348</s></p>
        <ul class="oc-price-card__features">
          <li class="oc-price-card__feature">Unlimited invoices</li>
          <li class="oc-price-card__feature">Unlimited team members</li>
          <li class="oc-price-card__feature">Priority support</li>
        </ul>
        <a class="oc-btn oc-price-card__cta" href="#business">Choose Business</a>
      </article>
    </div>
    """
}
```

A third option in the switch for a one-time price. Click the three periods.

#### Monthly, yearly or lifetime

HTML:

```html
<article class="oc-price-card">
  <div class="oc-price-card__head"><h3 class="oc-price-card__name">Studio</h3></div>
  <p class="oc-price-card__desc">A third radio with <code>value="lifetime"</code> shows a one-time price.</p>
  <div class="oc-segmented oc-price-card__toggle" role="radiogroup" aria-label="Billing period, Studio">
    <label class="oc-segmented-item"><input type="radio" name="oc-price-studio" value="monthly" checked> Monthly</label>
    <label class="oc-segmented-item"><input type="radio" name="oc-price-studio" value="yearly"> Yearly</label>
    <label class="oc-segmented-item"><input type="radio" name="oc-price-studio" value="lifetime"> Lifetime</label>
  </div>
  <p class="oc-price-card__price oc-price-card__price--monthly"><span class="oc-price-card__amount">€9</span><span class="oc-price-card__period">/month</span></p>
  <p class="oc-price-card__price oc-price-card__price--yearly"><span class="oc-price-card__amount">€90</span><span class="oc-price-card__period">/year</span></p>
  <p class="oc-price-card__price oc-price-card__price--lifetime"><span class="oc-price-card__amount">€249</span><span class="oc-price-card__period">once</span><span class="oc-price-card__note">All future updates</span></p>
  <a class="oc-btn oc-price-card__cta" href="#studio">Choose Studio</a>
</article>
```

React:

```tsx
import { ButtonLink, PriceCard } from "@birdycom/omniaui-react";

export function Example() {
  // lifetime adds a third option to the switch (it needs a yearly price)
  return (
    <PriceCard
      name="Studio"
      group="oc-price-studio"
      groupLabel="Billing period, Studio"
      description={<>A third radio with <code>value="lifetime"</code> shows a one-time price.</>}
      monthly={{ amount: "€9", period: "/month" }}
      yearly={{ amount: "€90", period: "/year" }}
      lifetime={{ amount: "€249", period: "once", note: "All future updates" }}
      cta={<ButtonLink className="oc-price-card__cta" href="#studio">Choose Studio</ButtonLink>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcButton, OcPriceCard } from "@birdycom/omniaui-vue";
</script>

<template>
  <!-- lifetime adds a third option to the switch (it needs a yearly price) -->
  <OcPriceCard
    name="Studio"
    group="oc-price-studio"
    group-label="Billing period, Studio"
    description='A third radio with value="lifetime" shows a one-time price.'
    :monthly="{ amount: '€9', period: '/month' }"
    :yearly="{ amount: '€90', period: '/year' }"
    :lifetime="{ amount: '€249', period: 'once', note: 'All future updates' }"
  >
    <template #cta><OcButton class="oc-price-card__cta" href="#studio">Choose Studio</OcButton></template>
  </OcPriceCard>
</template>
```

Blade:

```blade
{{-- lifetime adds a third option to the switch (it needs a yearly price) --}}
<x-oc::price-card name="Studio" group="oc-price-studio" group-label="Billing period, Studio" description='A third radio with value="lifetime" shows a one-time price.'
    :monthly="['amount' => '€9', 'period' => '/month']"
    :yearly="['amount' => '€90', 'period' => '/year']"
    :lifetime="['amount' => '€249', 'period' => 'once', 'note' => 'All future updates']">
    <x-oc::button class="oc-price-card__cta" href="#studio">Choose Studio</x-oc::button>
</x-oc::price-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class PriceCardMonthlyYearlyOrLifetime extends Component
{
    public function render()
    {
        return view('livewire.price-card-monthly-yearly-or-lifetime');
    }
}

{{-- resources/views/livewire/price-card-monthly-yearly-or-lifetime.blade.php --}}
<div>
    {{-- lifetime adds a third option to the switch (it needs a yearly price) --}}
    <x-oc::price-card name="Studio" group="oc-price-studio" group-label="Billing period, Studio" description='A third radio with value="lifetime" shows a one-time price.'
        :monthly="['amount' => '€9', 'period' => '/month']"
        :yearly="['amount' => '€90', 'period' => '/year']"
        :lifetime="['amount' => '€249', 'period' => 'once', 'note' => 'All future updates']">
        <x-oc::button class="oc-price-card__cta" href="#studio">Choose Studio</x-oc::button>
    </x-oc::price-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-price-card">
      <div class="oc-price-card__head"><h3 class="oc-price-card__name">Studio</h3></div>
      <p class="oc-price-card__desc">A third radio with <code>value="lifetime"</code> shows a one-time price.</p>
      <div class="oc-segmented oc-price-card__toggle" role="radiogroup" aria-label="Billing period, Studio">
        <label class="oc-segmented-item"><input type="radio" name="oc-price-studio" value="monthly" checked> Monthly</label>
        <label class="oc-segmented-item"><input type="radio" name="oc-price-studio" value="yearly"> Yearly</label>
        <label class="oc-segmented-item"><input type="radio" name="oc-price-studio" value="lifetime"> Lifetime</label>
      </div>
      <p class="oc-price-card__price oc-price-card__price--monthly"><span class="oc-price-card__amount">€9</span><span class="oc-price-card__period">/month</span></p>
      <p class="oc-price-card__price oc-price-card__price--yearly"><span class="oc-price-card__amount">€90</span><span class="oc-price-card__period">/year</span></p>
      <p class="oc-price-card__price oc-price-card__price--lifetime"><span class="oc-price-card__amount">€249</span><span class="oc-price-card__period">once</span><span class="oc-price-card__note">All future updates</span></p>
      <a class="oc-btn oc-price-card__cta" href="#studio">Choose Studio</a>
    </article>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/site-price-card.css`; the switch is the [segmented](./segmented.md) component. Without `:has()` the monthly price stays visible. For a full pricing section see the pricing block.

| Class / attribute | Description |
| --- | --- |
| `.oc-price-card` | The card. Modifier `--featured`: accent border + glow |
| `__head / __name / __desc` | Title row, plan name, description |
| `.oc-price-card__discount` | Badge, dimmed while monthly is selected |
| `.oc-price-card__toggle` | On an `.oc-segmented` with radios `value="monthly"` / `value="yearly"`, optionally a third `value="lifetime"` |
| `__price--monthly / --yearly / --lifetime` | Price rows; the checked radio picks one |
| `__amount / __period / __was / __note` | Number, "/month", old price (`s`), small note |
| `__features / __feature(--excluded)` | Feature list with ✓, or ✕ and muted text |
| `.oc-price-card__cta` | Full-width button |
| `group` / `groupLabel` (Vue, Blade: `group-label`) | Radio name and `aria-label` of the switch: give every card on a page its own name and a label with the plan ("Billing period, Starter") |
| `monthlyLabel` / `yearlyLabel` / `lifetimeLabel` (Blade: `monthly-label` …) | Texts of the switch, for another language (default Monthly, Yearly, Lifetime) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { PriceCard } from "@birdycom/omniaui-react";
<PriceCard />
<!-- Vue -->
import { OcPriceCard } from "@birdycom/omniaui-vue";
<OcPriceCard />
<!-- Laravel Blade -->
<x-oc::price-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/price-card.json` (also in the npm package).

### React

#### `<PriceCard>`

`<article class="oc-price-card">`: plan card with a CSS-only monthly / yearly (/ lifetime) switch.

| Prop | Type | Description |
| --- | --- | --- |
| `name` _required_ | `ReactNode` |  |
| `description` | `ReactNode` |  |
| `discount` | `ReactNode` | Badge such as "Save 20%". |
| `monthly` _required_ | `PriceCardPrice` |  |
| `yearly` | `PriceCardPrice` | Without a yearly price the toggle is not rendered. |
| `lifetime` | `PriceCardPrice` | Optional third option, e.g. a one-time price. Needs `yearly`. |
| `defaultPeriod` | `"monthly" \| "yearly" \| "lifetime"` | Period that is selected first (uncontrolled radio). |
| `features` | `PriceCardFeature[]` |  |
| `cta` | `ReactNode` | Call to action, e.g. <a className="oc-btn oc-price-card__cta">. |
| `featured` | `boolean` |  |
| `monthlyLabel` | `ReactNode` | Labels of the toggle. |
| `yearlyLabel` | `ReactNode` |  |
| `lifetimeLabel` | `ReactNode` |  |
| `group` | `string` | Radio group name of the switch (generated when omitted). |
| `groupLabel` | `string` | `aria-label` of the switch (default "Billing period"), e.g. "Billing period, Starter" when there are several cards. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcPriceCard>`

Plan card with a CSS-only monthly / yearly switch (radio + :has). Slots: cta, features (replaces the list items). Classes: .oc-price-card (--featured), __head, __name, __discount, __desc, __toggle, __price(--monthly/--yearly), __amount, __period, __was, __note, __features, __feature(--excluded), __cta

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` _required_ | `string` | — |  |
| `description` | `string` | — |  |
| `discount` | `string` | — |  |
| `monthly` _required_ | `PriceCardPrice` | — |  |
| `yearly` | `PriceCardPrice` | — |  |
| `lifetime` | `PriceCardPrice` | — | Optional third option, e.g. a one-time price. Needs `yearly`. |
| `defaultPeriod` | `'monthly' \| 'yearly' \| 'lifetime'` | `'monthly'` |  |
| `features` | `PriceCardFeature[]` | `() => []` |  |
| `featured` | `boolean` | — |  |
| `monthlyLabel` | `string` | `'Monthly'` |  |
| `yearlyLabel` | `string` | `'Yearly'` |  |
| `lifetimeLabel` | `string` | `'Lifetime'` |  |
| `group` | `string` | — | Radio group name of the switch (generated when omitted). |
| `groupLabel` | `string` | `'Billing period'` | aria-label of the switch (default "Billing period"). |

| Slot |
| --- |
| `features` |
| `cta` |

### Blade

#### `<x-oc::price-card>`

| Prop | Default |
| --- | --- |
| `name` | `''` |
| `description` | `null` |
| `discount` | `null` |
| `monthly` | `[]` |
| `yearly` | `null` |
| `lifetime` | `null` |
| `defaultPeriod` | `'monthly'` |
| `features` | `[]` |
| `featured` | `false` |
| `group` | `null` |
| `groupLabel` | `'Billing period'` |
| `monthlyLabel` | `'Monthly'` |
| `yearlyLabel` | `'Yearly'` |
| `lifetimeLabel` | `'Lifetime'` |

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
| `packages/ui/src/parts/site-price-card.css` | Styles |
| `packages/ui/snippets/price-card.html` | Copy-paste markup |
| `packages/react/src/components/PriceCard.tsx` / `packages/vue/src/components/OcPriceCard.vue` | Wrappers |
| `resources/views/components/price-card.blade.php` | Laravel: `<x-oc::price-card>` |
