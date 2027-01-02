# Accordion

Source: https://omniaui.eu/ui/components/accordion (version 0.19.10)

A vertically stacked set of headings that each reveal a section of content. Every item is a native `<details>` with a `<summary>` trigger: keyboard and screen reader support come from the browser, items with the same `name` open one at a time and the height animates in CSS. No JavaScript needed.

## Examples

CSS-first: plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/accordion.html`.

#### Accordion

HTML:

```html
<div class="oc-accordion">
  <details class="oc-accordion-item" name="faq" open>
    <summary class="oc-accordion-trigger">Is it accessible?</summary>
    <div class="oc-accordion-content"><p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p></div>
  </details>
  <details class="oc-accordion-item" name="faq">
    <summary class="oc-accordion-trigger">Does it need JavaScript?</summary>
    <div class="oc-accordion-content"><p>No. Items with the same <code>name</code> open one at a time.</p></div>
  </details>
  <details class="oc-accordion-item" name="faq">
    <summary class="oc-accordion-trigger">Is it animated?</summary>
    <div class="oc-accordion-content"><p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p></div>
  </details>
</div>
```

React:

```tsx
import { Accordion, AccordionItem } from "@birdycom/omniaui-react";

export function Example() {
  // items with the same name open one at a time (native exclusive <details>)
  return (
    <Accordion>
      <AccordionItem name="faq" title="Is it accessible?" open>
        <p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p>
      </AccordionItem>
      <AccordionItem name="faq" title="Does it need JavaScript?">
        <p>No. Items with the same <code>name</code> open one at a time.</p>
      </AccordionItem>
      <AccordionItem name="faq" title="Is it animated?">
        <p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p>
      </AccordionItem>
    </Accordion>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAccordion, OcAccordionItem } from "@birdycom/omniaui-vue";

const first = ref(true);
</script>

<template>
  <!-- OcAccordion gives its items one group name: one open at a time -->
  <OcAccordion name="faq">
    <OcAccordionItem v-model:open="first" title="Is it accessible?">
      <p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p>
    </OcAccordionItem>
    <OcAccordionItem title="Does it need JavaScript?">
      <p>No. Items with the same <code>name</code> open one at a time.</p>
    </OcAccordionItem>
    <OcAccordionItem title="Is it animated?">
      <p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p>
    </OcAccordionItem>
  </OcAccordion>
</template>
```

Blade:

```blade
{{-- items with the same name open one at a time (native exclusive <details>) --}}
<x-oc::accordion>
    <x-oc::accordion.item name="faq" title="Is it accessible?" open>
        <p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item name="faq" title="Does it need JavaScript?">
        <p>No. Items with the same <code>name</code> open one at a time.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item name="faq" title="Is it animated?">
        <p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p>
    </x-oc::accordion.item>
</x-oc::accordion>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Accordion extends Component
{
    public function render()
    {
        return view('livewire.accordion');
    }
}

{{-- resources/views/livewire/accordion.blade.php --}}
<div>
    {{-- items with the same name open one at a time (native exclusive <details>) --}}
    <x-oc::accordion>
        <x-oc::accordion.item name="faq" title="Is it accessible?" open>
            <p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item name="faq" title="Does it need JavaScript?">
            <p>No. Items with the same <code>name</code> open one at a time.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item name="faq" title="Is it animated?">
            <p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p>
        </x-oc::accordion.item>
    </x-oc::accordion>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accordion">
      <details class="oc-accordion-item" name="faq" open>
        <summary class="oc-accordion-trigger">Is it accessible?</summary>
        <div class="oc-accordion-content"><p>Yes. It uses the native details and summary elements, so focus, Enter and Space work out of the box.</p></div>
      </details>
      <details class="oc-accordion-item" name="faq">
        <summary class="oc-accordion-trigger">Does it need JavaScript?</summary>
        <div class="oc-accordion-content"><p>No. Items with the same <code>name</code> open one at a time.</p></div>
      </details>
      <details class="oc-accordion-item" name="faq">
        <summary class="oc-accordion-trigger">Is it animated?</summary>
        <div class="oc-accordion-content"><p>Yes. <code>::details-content</code> with <code>interpolate-size</code> animates the height; older browsers open without animation.</p></div>
      </details>
    </div>
    """
}
```

### Multiple open

Leave out `name` and every item opens and closes on its own: no `name` on the React `Accordion`, `multiple` on the Vue `OcAccordion`, `:name="null"` on the Blade items.

#### Accordion - multiple open

HTML:

```html
<div class="oc-accordion">
  <details class="oc-accordion-item" open>
    <summary class="oc-accordion-trigger">What are your shipping options?</summary>
    <div class="oc-accordion-content"><p>Standard (5–7 days), express (2–3 days) and overnight shipping.</p></div>
  </details>
  <details class="oc-accordion-item" open>
    <summary class="oc-accordion-trigger">How do I track my order?</summary>
    <div class="oc-accordion-content"><p>You receive a tracking link by e-mail as soon as the parcel leaves the warehouse.</p></div>
  </details>
  <details class="oc-accordion-item">
    <summary class="oc-accordion-trigger">Can I return an item?</summary>
    <div class="oc-accordion-content"><p>Yes, within 30 days in its original packaging.</p></div>
  </details>
</div>
```

React:

```tsx
import { Accordion, AccordionItem } from "@birdycom/omniaui-react";

export function Example() {
  // no name: every item opens and closes on its own
  return (
    <Accordion>
      <AccordionItem title="What are your shipping options?" open>
        <p>Standard (5–7 days), express (2–3 days) and overnight shipping.</p>
      </AccordionItem>
      <AccordionItem title="How do I track my order?" open>
        <p>You receive a tracking link by e-mail as soon as the parcel leaves the warehouse.</p>
      </AccordionItem>
      <AccordionItem title="Can I return an item?">
        <p>Yes, within 30 days in its original packaging.</p>
      </AccordionItem>
    </Accordion>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAccordion, OcAccordionItem } from "@birdycom/omniaui-vue";

const shipping = ref(true);
const tracking = ref(true);
</script>

<template>
  <!-- multiple: no group name, so every item opens and closes on its own -->
  <OcAccordion multiple>
    <OcAccordionItem v-model:open="shipping" title="What are your shipping options?">
      <p>Standard (5–7 days), express (2–3 days) and overnight shipping.</p>
    </OcAccordionItem>
    <OcAccordionItem v-model:open="tracking" title="How do I track my order?">
      <p>You receive a tracking link by e-mail as soon as the parcel leaves the warehouse.</p>
    </OcAccordionItem>
    <OcAccordionItem title="Can I return an item?">
      <p>Yes, within 30 days in its original packaging.</p>
    </OcAccordionItem>
  </OcAccordion>
</template>
```

Blade:

```blade
{{-- :name="null": no group, every item opens and closes on its own --}}
<x-oc::accordion>
    <x-oc::accordion.item :name="null" title="What are your shipping options?" open>
        <p>Standard (5–7 days), express (2–3 days) and overnight shipping.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item :name="null" title="How do I track my order?" open>
        <p>You receive a tracking link by e-mail as soon as the parcel leaves the warehouse.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item :name="null" title="Can I return an item?">
        <p>Yes, within 30 days in its original packaging.</p>
    </x-oc::accordion.item>
</x-oc::accordion>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AccordionMultipleOpen extends Component
{
    public function render()
    {
        return view('livewire.accordion-multiple-open');
    }
}

{{-- resources/views/livewire/accordion-multiple-open.blade.php --}}
<div>
    {{-- :name="null": no group, every item opens and closes on its own --}}
    <x-oc::accordion>
        <x-oc::accordion.item :name="null" title="What are your shipping options?" open>
            <p>Standard (5–7 days), express (2–3 days) and overnight shipping.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item :name="null" title="How do I track my order?" open>
            <p>You receive a tracking link by e-mail as soon as the parcel leaves the warehouse.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item :name="null" title="Can I return an item?">
            <p>Yes, within 30 days in its original packaging.</p>
        </x-oc::accordion.item>
    </x-oc::accordion>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accordion">
      <details class="oc-accordion-item" open>
        <summary class="oc-accordion-trigger">What are your shipping options?</summary>
        <div class="oc-accordion-content"><p>Standard (5–7 days), express (2–3 days) and overnight shipping.</p></div>
      </details>
      <details class="oc-accordion-item" open>
        <summary class="oc-accordion-trigger">How do I track my order?</summary>
        <div class="oc-accordion-content"><p>You receive a tracking link by e-mail as soon as the parcel leaves the warehouse.</p></div>
      </details>
      <details class="oc-accordion-item">
        <summary class="oc-accordion-trigger">Can I return an item?</summary>
        <div class="oc-accordion-content"><p>Yes, within 30 days in its original packaging.</p></div>
      </details>
    </div>
    """
}
```

### Icon chevron

By default the chevron is a CSS `::after`. Put an icon with `.oc-accordion-chevron` in the summary to use your own; it rotates the same way.

#### Accordion - icon chevron

HTML:

```html
<div class="oc-accordion">
  <details class="oc-accordion-item" name="icons" open>
    <summary class="oc-accordion-trigger">Account<svg class="oc-accordion-chevron size-1.2" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:chevron-down" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6l-6-6z" /></svg></summary>
    <div class="oc-accordion-content"><p>Name, e-mail address and password.</p></div>
  </details>
  <details class="oc-accordion-item" name="icons">
    <summary class="oc-accordion-trigger">Notifications<svg class="oc-accordion-chevron size-1.2" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:chevron-down" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6l-6-6z" /></svg></summary>
    <div class="oc-accordion-content"><p>Choose which e-mails you receive.</p></div>
  </details>
</div>
```

React:

```tsx
import { Accordion, AccordionItem, Webicon } from "@birdycom/omniaui-react";

const chevron = <Webicon name="mdi:chevron-down" bare className="oc-accordion-chevron size-1.2" />;

export function Example() {
  // name on the Accordion: all items share the group, one open at a time
  return (
    <Accordion name="icons">
      <AccordionItem title={<>Account{chevron}</>} open>
        <p>Name, e-mail address and password.</p>
      </AccordionItem>
      <AccordionItem title={<>Notifications{chevron}</>}>
        <p>Choose which e-mails you receive.</p>
      </AccordionItem>
    </Accordion>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAccordion, OcAccordionItem, OcWebicon } from "@birdycom/omniaui-vue";

const account = ref(true);
</script>

<template>
  <OcAccordion name="icons">
    <OcAccordionItem v-model:open="account">
      <template #title>Account<OcWebicon name="mdi:chevron-down" bare class="oc-accordion-chevron size-1.2" /></template>
      <p>Name, e-mail address and password.</p>
    </OcAccordionItem>
    <OcAccordionItem>
      <template #title>Notifications<OcWebicon name="mdi:chevron-down" bare class="oc-accordion-chevron size-1.2" /></template>
      <p>Choose which e-mails you receive.</p>
    </OcAccordionItem>
  </OcAccordion>
</template>
```

Blade:

```blade
<x-oc::accordion>
    <x-oc::accordion.item name="icons" open>
        <x-slot:title>Account<x-oc::webicon name="mdi:chevron-down" bare class="oc-accordion-chevron size-1.2" /></x-slot:title>
        <p>Name, e-mail address and password.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item name="icons">
        <x-slot:title>Notifications<x-oc::webicon name="mdi:chevron-down" bare class="oc-accordion-chevron size-1.2" /></x-slot:title>
        <p>Choose which e-mails you receive.</p>
    </x-oc::accordion.item>
</x-oc::accordion>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AccordionIconChevron extends Component
{
    public function render()
    {
        return view('livewire.accordion-icon-chevron');
    }
}

{{-- resources/views/livewire/accordion-icon-chevron.blade.php --}}
<div>
    <x-oc::accordion>
        <x-oc::accordion.item name="icons" open>
            <x-slot:title>Account<x-oc::webicon name="mdi:chevron-down" bare class="oc-accordion-chevron size-1.2" /></x-slot:title>
            <p>Name, e-mail address and password.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item name="icons">
            <x-slot:title>Notifications<x-oc::webicon name="mdi:chevron-down" bare class="oc-accordion-chevron size-1.2" /></x-slot:title>
            <p>Choose which e-mails you receive.</p>
        </x-oc::accordion.item>
    </x-oc::accordion>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accordion">
      <details class="oc-accordion-item" name="icons" open>
        <summary class="oc-accordion-trigger">Account<svg class="oc-accordion-chevron size-1.2" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:chevron-down" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6l-6-6z" /></svg></summary>
        <div class="oc-accordion-content"><p>Name, e-mail address and password.</p></div>
      </details>
      <details class="oc-accordion-item" name="icons">
        <summary class="oc-accordion-trigger">Notifications<svg class="oc-accordion-chevron size-1.2" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:chevron-down" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6l-6-6z" /></svg></summary>
        <div class="oc-accordion-content"><p>Choose which e-mails you receive.</p></div>
      </details>
    </div>
    """
}
```

### Flush

`.oc-accordion--flush` drops the outer border and radius, for use inside a card or a sidebar. In React, Vue and Blade it is the `flush` prop on the accordion.

#### Accordion - flush

HTML:

```html
<div class="oc-accordion oc-accordion--flush">
  <details class="oc-accordion-item" name="flush" open>
    <summary class="oc-accordion-trigger">General</summary>
    <div class="oc-accordion-content"><p>Language, time zone and date format.</p></div>
  </details>
  <details class="oc-accordion-item" name="flush">
    <summary class="oc-accordion-trigger">Privacy</summary>
    <div class="oc-accordion-content"><p>Who can see your profile and activity.</p></div>
  </details>
  <details class="oc-accordion-item" name="flush">
    <summary class="oc-accordion-trigger">Billing</summary>
    <div class="oc-accordion-content"><p>Invoices, payment method and VAT number.</p></div>
  </details>
</div>
```

React:

```tsx
import { Accordion, AccordionItem } from "@birdycom/omniaui-react";

export function Example() {
  // flush: no outer border or radius; name: one item open at a time
  return (
    <Accordion flush name="flush">
      <AccordionItem title="General" open>
        <p>Language, time zone and date format.</p>
      </AccordionItem>
      <AccordionItem title="Privacy">
        <p>Who can see your profile and activity.</p>
      </AccordionItem>
      <AccordionItem title="Billing">
        <p>Invoices, payment method and VAT number.</p>
      </AccordionItem>
    </Accordion>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAccordion, OcAccordionItem } from "@birdycom/omniaui-vue";

const general = ref(true);
</script>

<template>
  <!-- flush: no outer border or radius -->
  <OcAccordion name="flush" flush>
    <OcAccordionItem v-model:open="general" title="General">
      <p>Language, time zone and date format.</p>
    </OcAccordionItem>
    <OcAccordionItem title="Privacy">
      <p>Who can see your profile and activity.</p>
    </OcAccordionItem>
    <OcAccordionItem title="Billing">
      <p>Invoices, payment method and VAT number.</p>
    </OcAccordionItem>
  </OcAccordion>
</template>
```

Blade:

```blade
<x-oc::accordion flush>
    <x-oc::accordion.item name="flush" title="General" open>
        <p>Language, time zone and date format.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item name="flush" title="Privacy">
        <p>Who can see your profile and activity.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item name="flush" title="Billing">
        <p>Invoices, payment method and VAT number.</p>
    </x-oc::accordion.item>
</x-oc::accordion>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AccordionFlush extends Component
{
    public function render()
    {
        return view('livewire.accordion-flush');
    }
}

{{-- resources/views/livewire/accordion-flush.blade.php --}}
<div>
    <x-oc::accordion flush>
        <x-oc::accordion.item name="flush" title="General" open>
            <p>Language, time zone and date format.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item name="flush" title="Privacy">
            <p>Who can see your profile and activity.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item name="flush" title="Billing">
            <p>Invoices, payment method and VAT number.</p>
        </x-oc::accordion.item>
    </x-oc::accordion>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accordion oc-accordion--flush">
      <details class="oc-accordion-item" name="flush" open>
        <summary class="oc-accordion-trigger">General</summary>
        <div class="oc-accordion-content"><p>Language, time zone and date format.</p></div>
      </details>
      <details class="oc-accordion-item" name="flush">
        <summary class="oc-accordion-trigger">Privacy</summary>
        <div class="oc-accordion-content"><p>Who can see your profile and activity.</p></div>
      </details>
      <details class="oc-accordion-item" name="flush">
        <summary class="oc-accordion-trigger">Billing</summary>
        <div class="oc-accordion-content"><p>Invoices, payment method and VAT number.</p></div>
      </details>
    </div>
    """
}
```

### Script-controlled

When your own code decides which item is open, use a `<button>` trigger and toggle `.is-open` on the item (or `aria-expanded="true"`). A native `disabled` trigger dims the item. The item components do this when you give them `expanded`: React `expanded` + `onExpandedChange`, Vue `v-model:expanded`, Blade `:expanded` + `trigger-attributes` (for `wire:click`).

#### Accordion - script-controlled

HTML:

```html
<div class="oc-accordion">
  <div class="oc-accordion-item is-open">
    <button type="button" class="oc-accordion-trigger" aria-expanded="true" onclick="accordionSingle(this)">Can I access my account history?</button>
    <div class="oc-accordion-content"><p>Yes. Go to Settings → Account → History.</p></div>
  </div>
  <div class="oc-accordion-item">
    <button type="button" class="oc-accordion-trigger" disabled>Premium feature (disabled)</button>
    <div class="oc-accordion-content"><p>Only available on the Pro plan.</p></div>
  </div>
  <div class="oc-accordion-item">
    <button type="button" class="oc-accordion-trigger" aria-expanded="false" onclick="accordionSingle(this)">How do I update my e-mail address?</button>
    <div class="oc-accordion-content"><p>Settings → Profile → E-mail. You receive a verification link.</p></div>
  </div>
</div>
<script>
  // Single open: close the other items, toggle this one and keep aria-expanded in sync.
  function accordionSingle(trigger) {
    const item = trigger.closest(".oc-accordion-item");
    for (const other of trigger.closest(".oc-accordion").querySelectorAll(".oc-accordion-item")) {
      if (other === item) continue;
      other.classList.remove("is-open");
      other.querySelector(".oc-accordion-trigger")?.setAttribute("aria-expanded", "false");
    }
    trigger.setAttribute("aria-expanded", String(item.classList.toggle("is-open")));
  }
</script>
```

React:

```tsx
import { useState } from "react";
import { Accordion, AccordionItem } from "@birdycom/omniaui-react";

const items = [
  { title: "Can I access my account history?", body: "Yes. Go to Settings → Account → History." },
  { title: "Premium feature (disabled)", body: "Only available on the Pro plan.", disabled: true },
  { title: "How do I update my e-mail address?", body: "Settings → Profile → E-mail. You receive a verification link." },
];

export function Example() {
  // expanded: a button trigger and .is-open instead of the native <details>, so your state decides (one open at a time)
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Accordion>
      {items.map((item, i) => (
        <AccordionItem
          key={item.title}
          title={item.title}
          expanded={open === i}
          disabled={item.disabled}
          onExpandedChange={(next) => setOpen(next ? i : null)}
        >
          <p>{item.body}</p>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAccordion, OcAccordionItem } from "@birdycom/omniaui-vue";

const items = [
  { title: "Can I access my account history?", body: "Yes. Go to Settings → Account → History." },
  { title: "Premium feature (disabled)", body: "Only available on the Pro plan.", disabled: true },
  { title: "How do I update my e-mail address?", body: "Settings → Profile → E-mail. You receive a verification link." },
];
// expanded: a button trigger and .is-open instead of the native <details>, so your state decides (one open at a time)
const open = ref<number | null>(0);
</script>

<template>
  <OcAccordion>
    <OcAccordionItem
      v-for="(item, i) in items"
      :key="item.title"
      :title="item.title"
      :expanded="open === i"
      :disabled="item.disabled"
      @update:expanded="(next) => (open = next ? i : null)"
    >
      <p>{{ item.body }}</p>
    </OcAccordionItem>
  </OcAccordion>
</template>
```

Blade:

```blade
{{-- :expanded: a button trigger and .is-open instead of the native <details>; your script or Livewire keeps the state --}}
<x-oc::accordion>
    <x-oc::accordion.item title="Can I access my account history?" :expanded="true" :trigger-attributes="['onclick' => 'accordionSingle(this)']">
        <p>Yes. Go to Settings → Account → History.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item title="Premium feature (disabled)" :expanded="false" disabled>
        <p>Only available on the Pro plan.</p>
    </x-oc::accordion.item>
    <x-oc::accordion.item title="How do I update my e-mail address?" :expanded="false" :trigger-attributes="['onclick' => 'accordionSingle(this)']">
        <p>Settings → Profile → E-mail. You receive a verification link.</p>
    </x-oc::accordion.item>
</x-oc::accordion>
<script>
  // Single open: close the other items, toggle this one and keep aria-expanded in sync.
  function accordionSingle(trigger) {
    const item = trigger.closest(".oc-accordion-item");
    for (const other of trigger.closest(".oc-accordion").querySelectorAll(".oc-accordion-item")) {
      if (other === item) continue;
      other.classList.remove("is-open");
      other.querySelector(".oc-accordion-trigger")?.setAttribute("aria-expanded", "false");
    }
    trigger.setAttribute("aria-expanded", String(item.classList.toggle("is-open")));
  }
</script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AccountHelp extends Component
{
    public ?int $open = 0;

    public function toggle(int $index): void
    {
        $this->open = $this->open === $index ? null : $index;
    }

    public function render()
    {
        return view('livewire.account-help');
    }
}

{{-- resources/views/livewire/account-help.blade.php --}}
{{-- :expanded makes the item a button + .is-open; trigger-attributes puts wire:click on that button --}}
<div>
    <x-oc::accordion>
        <x-oc::accordion.item title="Can I access my account history?" :expanded="$open === 0" :trigger-attributes="['wire:click' => 'toggle(0)']">
            <p>Yes. Go to Settings → Account → History.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item title="Premium feature (disabled)" :expanded="false" disabled>
            <p>Only available on the Pro plan.</p>
        </x-oc::accordion.item>
        <x-oc::accordion.item title="How do I update my e-mail address?" :expanded="$open === 2" :trigger-attributes="['wire:click' => 'toggle(2)']">
            <p>Settings → Profile → E-mail. You receive a verification link.</p>
        </x-oc::accordion.item>
    </x-oc::accordion>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-accordion">
      <div class="oc-accordion-item is-open">
        <button type="button" class="oc-accordion-trigger" aria-expanded="true" onclick="accordionSingle(this)">Can I access my account history?</button>
        <div class="oc-accordion-content"><p>Yes. Go to Settings → Account → History.</p></div>
      </div>
      <div class="oc-accordion-item">
        <button type="button" class="oc-accordion-trigger" disabled>Premium feature (disabled)</button>
        <div class="oc-accordion-content"><p>Only available on the Pro plan.</p></div>
      </div>
      <div class="oc-accordion-item">
        <button type="button" class="oc-accordion-trigger" aria-expanded="false" onclick="accordionSingle(this)">How do I update my e-mail address?</button>
        <div class="oc-accordion-content"><p>Settings → Profile → E-mail. You receive a verification link.</p></div>
      </div>
    </div>
    <script>
      // Single open: close the other items, toggle this one and keep aria-expanded in sync.
      function accordionSingle(trigger) {
        const item = trigger.closest(".oc-accordion-item");
        for (const other of trigger.closest(".oc-accordion").querySelectorAll(".oc-accordion-item")) {
          if (other === item) continue;
          other.classList.remove("is-open");
          other.querySelector(".oc-accordion-trigger")?.setAttribute("aria-expanded", "false");
        }
        trigger.setAttribute("aria-expanded", String(item.classList.toggle("is-open")));
      }
    </script>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-accordion` | The wrapper: border, radius and a divider between items. |
| `.oc-accordion--flush` | No outer border or radius, edge to edge. |
| `details.oc-accordion-item` | One item. `open` shows it on load; the same `name` on several items makes them exclusive. |
| `summary.oc-accordion-trigger` | The heading that toggles the item; full width, chevron on the right. |
| `.oc-accordion-content` | The panel; its height animates via `::details-content`. |
| `.oc-accordion-chevron` | Optional icon in the trigger that replaces the CSS chevron and rotates when open. |
| `div.oc-accordion-item.is-open` | Script-controlled item with a `<button class="oc-accordion-trigger">`; `.is-open` or `aria-expanded="true"` shows the panel. |
| `.oc-accordion-trigger:disabled` | Muted text, dimmed chevron, no hover (native `disabled` on a button trigger). |
| Item prop `expanded` | React, Vue and Blade: renders the script-controlled item (button + `.is-open`). React `onExpandedChange`, Vue `v-model:expanded`, Blade `trigger-attributes`; `disabled` on all three. |

## Framework wrappers

The same `<details>` markup as React, Vue and Blade components. Items in one accordion share a group name, so one opens at a time.

```html
<!-- React -->
<Accordion>
  <AccordionItem title="Is it accessible?" name="faq" open>Yes.</AccordionItem>
  <AccordionItem title="Does it need JavaScript?" name="faq">No.</AccordionItem>
</Accordion>
<!-- Vue -->
<OcAccordion name="faq">
  <OcAccordionItem title="Is it accessible?" open>Yes.</OcAccordionItem>
  <OcAccordionItem title="Does it need JavaScript?">No.</OcAccordionItem>
</OcAccordion>
<!-- Laravel Blade -->
<x-oc::accordion flush>
  <x-oc::accordion.item title="Is it accessible?" name="faq" open>Yes.</x-oc::accordion.item>
  <x-oc::accordion.item title="Does it need JavaScript?" name="faq">No.</x-oc::accordion.item>
</x-oc::accordion>
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/accordion.json` (also in the npm package).

### React

#### `<Accordion>`

`<div class="oc-accordion">`

| Prop | Type | Description |
| --- | --- | --- |
| `flush` | `boolean` | No outer border or radius (`oc-accordion--flush`): edge to edge with the parent, for inside a card or a panel. |
| `name` | `string` | Group name for all items: one open at a time (native exclusive details). Without it (and without a `name` on the items) several items can be open together. |

Also accepts the attributes of `HTMLAttributes<HTMLDivElement>`.

### Vue

#### `<OcAccordion>`

Exclusive accordion on <details name>. Put OcAccordionItem children inside; they share one group name. multiple: no group name, so several items can be open together. flush: no outer border or radius (.oc-accordion--flush).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — |  |
| `multiple` | `boolean` | — |  |
| `flush` | `boolean` | — |  |

| Slot |
| --- |
| `default` |

#### `<OcAccordionItem>`

One accordion section (details/summary). v-model:open; default slot = content, `title` prop or slot = trigger. Script-controlled (0.17.0): bind `expanded` (v-model:expanded, or :expanded + @update:expanded) and the item becomes div.oc-accordion-item (.is-open) with a <button> trigger, for state in your own code; `disabled` dims that trigger.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `disabled` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |
| `v-model:expanded` | `boolean \| undefined` | `undefined` |

| Slot |
| --- |
| `title` |
| `default` |

### Blade

#### `<x-oc::accordion>`

| Prop | Default |
| --- | --- |
| `flush` | `false` |

#### `<x-oc::accordion.item>`

| Prop | Default |
| --- | --- |
| `title` | — |
| `name` | `'oc-accordion'` |
| `open` | `false` |
| `expanded` | `null` |
| `disabled` | `false` |
| `triggerAttributes` | `[]` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`details`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/details) | ✓ 12 | ✓ 79 | ✓ 49 | ✓ 6 | ✓ 15 | ✓ 18 | ✓ 49 | ✓ 6 | ✓ 1.0 | ✓ 14 |
| `details name` | ✓ 120 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 106 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 25.0 | ✓ 80 |
| [`::details-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::details-content) | ✓ 131 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 116 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 29.0 | ✓ 87 |
| [`interpolate-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size) | ✓ 129 | ✓ 129 | ✕ | ✕ | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |

Notes:

- details, Firefox: Before Firefox 57, there was a bug meaning that <details> elements can't be made open by default using the open attribute if they have a CSS animation active on them.
- details, Firefox Android: There is a bug meaning that <details> elements can't be made open by default using the open attribute if they have a CSS animation active on them.
- ::details-content, Safari: Does not support chaining pseudo-elements after ::details-content. See bug 283446.
- ::details-content, Safari iOS: Does not support chaining pseudo-elements after ::details-content. See bug 283446.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: <details>](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details) and [MDN: ::details-content](https://developer.mozilla.org/en-US/docs/Web/CSS/::details-content).
