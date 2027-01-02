# Name card

Source: https://omniaui.eu/ui/components/name-card (version 0.19.10)

A collapsible card for one part of a quote or a plan: the name with a pencil to rename it, an optional amount and a delete button in the header, the content below. Native `<details>`; the small script adds the inline rename. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/name-card.html`.

### Quote with titles and parts

Click a header to open or close a card. Click a pencil to rename: Enter or clicking elsewhere saves, Escape cancels. On a narrow screen the article count moves under the name.

#### Name card

HTML:

```html
<div class="gap-0.5 grid inline-size-cap-40">
<details class="oc-name-card oc-name-card--total" open>
  <summary class="oc-name-card__head">
    <span class="oc-name-card__title">Kitchen – ground floor</span>
    <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Kitchen – ground floor" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>
    
    <span class="oc-name-card__amount">€ 8.480,00</span>
    <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Kitchen – ground floor" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
  </summary>
  <div class="oc-name-card__body">
<details class="oc-name-card">
  <summary class="oc-name-card__head">
    <span class="oc-name-card__title">Base cabinets</span>
    <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Base cabinets" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>
    <span class="oc-name-card__meta">6 articles</span>
    <span class="oc-name-card__amount">€ 4.180,00</span>
    <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Base cabinets" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
  </summary>
  <div class="oc-name-card__body">
    <p class="m-0 oc-text-muted">6 articles · 2 options</p>
  </div>
</details>
<details class="oc-name-card">
  <summary class="oc-name-card__head">
    <span class="oc-name-card__title">Wall cabinets</span>
    <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Wall cabinets" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>
    <span class="oc-name-card__meta">4 articles</span>
    <span class="oc-name-card__amount">€ 2.360,00</span>
    <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Wall cabinets" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
  </summary>
  <div class="oc-name-card__body">
    <p class="m-0 oc-text-muted">4 articles</p>
  </div>
</details>
<details class="oc-name-card">
  <summary class="oc-name-card__head">
    <span class="oc-name-card__title">Worktop</span>
    <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Worktop" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>
    <span class="oc-name-card__meta">1 article</span>
    <span class="oc-name-card__amount">€ 1.940,00</span>
    <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Worktop" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
  </summary>
  <div class="oc-name-card__body">
    <p class="m-0 oc-text-muted">1 article · cut to size</p>
  </div>
</details>
  </div>
</details>
<details class="oc-name-card">
  <summary class="oc-name-card__head">
    <span class="oc-name-card__title">Bathroom – first floor</span>
    <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Bathroom – first floor" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>
    
    <span class="oc-name-card__amount">€ 3.215,50</span>
    <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Bathroom – first floor" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
  </summary>
  <div class="oc-name-card__body">
    <p class="m-0 oc-text-muted">No parts yet.</p>
  </div>
</details>
</div>
```

React:

```tsx
import { useState } from "react";
import { Button, NameCard, Webicon } from "@birdycom/omniaui-react";

const initial = [
  { id: "base-cabinets", name: "Base cabinets", meta: "6 articles", amount: "€ 4.180,00", text: "6 articles · 2 options" },
  { id: "wall-cabinets", name: "Wall cabinets", meta: "4 articles", amount: "€ 2.360,00", text: "4 articles" },
  { id: "worktop", name: "Worktop", meta: "1 article", amount: "€ 1.940,00", text: "1 article · cut to size" },
];

export function Example() {
  const [parts, setParts] = useState(initial);
  const rename = (id: string, name: string) => setParts(parts.map((p) => (p.id === id ? { ...p, name } : p)));
  const remove = (id: string) => setParts(parts.filter((p) => p.id !== id));
  return (
    <div className="gap-0.5 grid inline-size-cap-40">
      <NameCard name="Kitchen – ground floor" amount="€ 8.480,00" total open renamable actions={<Button variant="soft-destructive" icon size="sm" aria-label="Delete Kitchen – ground floor" title="Delete"><Webicon name="mdi:trash-can-outline" /></Button>}>
        {parts.map((p) => (
          <NameCard
            key={p.id}
            name={p.name}
            meta={p.meta}
            amount={p.amount}
            onRename={(name) => rename(p.id, name)}
            actions={<Button variant="soft-destructive" icon size="sm" aria-label={`Delete ${p.name}`} title="Delete" onClick={() => remove(p.id)}><Webicon name="mdi:trash-can-outline" /></Button>}
          >
            <p className="m-0 oc-text-muted">{p.text}</p>
          </NameCard>
        ))}
      </NameCard>
      <NameCard name="Bathroom – first floor" amount="€ 3.215,50" renamable actions={<Button variant="soft-destructive" icon size="sm" aria-label="Delete Bathroom – first floor" title="Delete"><Webicon name="mdi:trash-can-outline" /></Button>}>
        <p className="m-0 oc-text-muted">No parts yet.</p>
      </NameCard>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcButton, OcNameCard, OcWebicon } from '@birdycom/omniaui-vue'

const parts = ref([
  { id: 'base-cabinets', name: 'Base cabinets', meta: '6 articles', amount: '€ 4.180,00', text: '6 articles · 2 options' },
  { id: 'wall-cabinets', name: 'Wall cabinets', meta: '4 articles', amount: '€ 2.360,00', text: '4 articles' },
  { id: 'worktop', name: 'Worktop', meta: '1 article', amount: '€ 1.940,00', text: '1 article · cut to size' },
])
const rename = (id: string, name: string) => { const p = parts.value.find((x) => x.id === id); if (p) p.name = name }
const remove = (id: string) => { parts.value = parts.value.filter((p) => p.id !== id) }
</script>

<template>
  <div class="gap-0.5 grid inline-size-cap-40">
    <OcNameCard name="Kitchen – ground floor" amount="€ 8.480,00" renamable total open>
      <template #actions><OcButton variant="soft-destructive" icon size="sm" aria-label="Delete Kitchen – ground floor" title="Delete"><OcWebicon name="mdi:trash-can-outline" /></OcButton></template>
      <OcNameCard v-for="p in parts" :key="p.id" :name="p.name" :meta="p.meta" :amount="p.amount" renamable @rename="rename(p.id, $event)">
        <template #actions><OcButton variant="soft-destructive" icon size="sm" :aria-label="`Delete ${p.name}`" title="Delete" @click="remove(p.id)"><OcWebicon name="mdi:trash-can-outline" /></OcButton></template>
        <p class="m-0 oc-text-muted">{{ p.text }}</p>
      </OcNameCard>
    </OcNameCard>
    <OcNameCard name="Bathroom – first floor" amount="€ 3.215,50" renamable>
      <template #actions><OcButton variant="soft-destructive" icon size="sm" aria-label="Delete Bathroom – first floor" title="Delete"><OcWebicon name="mdi:trash-can-outline" /></OcButton></template>
      <p class="m-0 oc-text-muted">No parts yet.</p>
    </OcNameCard>
  </div>
</template>
```

Blade:

```blade
{{-- The pencil needs form-extras.js (npx omniaui copy-js form-extras) --}}
<div class="gap-0.5 grid inline-size-cap-40">
    <x-oc::name-card name="Kitchen – ground floor" amount="€ 8.480,00" renamable total open>
        <x-slot:actions><x-oc::button variant="soft-destructive" icon size="sm" aria-label="Delete Kitchen – ground floor" title="Delete"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button></x-slot:actions>
        <x-oc::name-card name="Base cabinets" meta="6 articles" amount="€ 4.180,00" renamable>
            <x-slot:actions><x-oc::button variant="soft-destructive" icon size="sm" aria-label="Delete Base cabinets" title="Delete"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button></x-slot:actions>
            <p class="m-0 oc-text-muted">6 articles · 2 options</p>
        </x-oc::name-card>
        <x-oc::name-card name="Wall cabinets" meta="4 articles" amount="€ 2.360,00" renamable>
            <x-slot:actions><x-oc::button variant="soft-destructive" icon size="sm" aria-label="Delete Wall cabinets" title="Delete"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button></x-slot:actions>
            <p class="m-0 oc-text-muted">4 articles</p>
        </x-oc::name-card>
        <x-oc::name-card name="Worktop" meta="1 article" amount="€ 1.940,00" renamable>
            <x-slot:actions><x-oc::button variant="soft-destructive" icon size="sm" aria-label="Delete Worktop" title="Delete"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button></x-slot:actions>
            <p class="m-0 oc-text-muted">1 article · cut to size</p>
        </x-oc::name-card>
    </x-oc::name-card>
    <x-oc::name-card name="Bathroom – first floor" amount="€ 3.215,50" renamable>
        <x-slot:actions><x-oc::button variant="soft-destructive" icon size="sm" aria-label="Delete Bathroom – first floor" title="Delete"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button></x-slot:actions>
        <p class="m-0 oc-text-muted">No parts yet.</p>
    </x-oc::name-card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RoomParts extends Component
{
    public array $parts = [
        'base-cabinets' => ['name' => 'Base cabinets', 'meta' => '6 articles', 'amount' => '€ 4.180,00', 'text' => '6 articles · 2 options'],
        'wall-cabinets' => ['name' => 'Wall cabinets', 'meta' => '4 articles', 'amount' => '€ 2.360,00', 'text' => '4 articles'],
        'worktop' => ['name' => 'Worktop', 'meta' => '1 article', 'amount' => '€ 1.940,00', 'text' => '1 article · cut to size'],
    ];

    public function rename(string $id, string $name): void
    {
        $this->parts[$id]['name'] = $name;
    }

    public function remove(string $id): void
    {
        unset($this->parts[$id]);
    }

    public function render()
    {
        return view('livewire.room-parts');
    }
}

{{-- resources/views/livewire/room-parts.blade.php --}}
<div class="gap-0.5 grid inline-size-cap-40">
    {{-- The pencil (form-extras.js) fires oc-namecard-rename with the new name --}}
    <x-oc::name-card name="Kitchen – ground floor" amount="€ 8.480,00" renamable total open>
        @foreach ($parts as $id => $part)
            <x-oc::name-card wire:key="{{ $id }}" :name="$part['name']" :meta="$part['meta']" :amount="$part['amount']" renamable
                x-on:oc-namecard-rename="$wire.rename('{{ $id }}', $event.detail.name)">
                <x-slot:actions><x-oc::button variant="soft-destructive" icon size="sm" aria-label="Delete {{ $part['name'] }}" title="Delete" wire:click="remove('{{ $id }}')"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button></x-slot:actions>
                <p class="m-0 oc-text-muted">{{ $part['text'] }}</p>
            </x-oc::name-card>
        @endforeach
    </x-oc::name-card>
    <x-oc::name-card name="Bathroom – first floor" amount="€ 3.215,50" renamable>
        <p class="m-0 oc-text-muted">No parts yet.</p>
    </x-oc::name-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.5 grid inline-size-cap-40">
    <details class="oc-name-card oc-name-card--total" open>
      <summary class="oc-name-card__head">
        <span class="oc-name-card__title">Kitchen – ground floor</span>
        <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Kitchen – ground floor" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>

        <span class="oc-name-card__amount">€ 8.480,00</span>
        <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Kitchen – ground floor" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
      </summary>
      <div class="oc-name-card__body">
    <details class="oc-name-card">
      <summary class="oc-name-card__head">
        <span class="oc-name-card__title">Base cabinets</span>
        <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Base cabinets" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>
        <span class="oc-name-card__meta">6 articles</span>
        <span class="oc-name-card__amount">€ 4.180,00</span>
        <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Base cabinets" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
      </summary>
      <div class="oc-name-card__body">
        <p class="m-0 oc-text-muted">6 articles · 2 options</p>
      </div>
    </details>
    <details class="oc-name-card">
      <summary class="oc-name-card__head">
        <span class="oc-name-card__title">Wall cabinets</span>
        <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Wall cabinets" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>
        <span class="oc-name-card__meta">4 articles</span>
        <span class="oc-name-card__amount">€ 2.360,00</span>
        <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Wall cabinets" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
      </summary>
      <div class="oc-name-card__body">
        <p class="m-0 oc-text-muted">4 articles</p>
      </div>
    </details>
    <details class="oc-name-card">
      <summary class="oc-name-card__head">
        <span class="oc-name-card__title">Worktop</span>
        <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Worktop" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>
        <span class="oc-name-card__meta">1 article</span>
        <span class="oc-name-card__amount">€ 1.940,00</span>
        <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Worktop" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
      </summary>
      <div class="oc-name-card__body">
        <p class="m-0 oc-text-muted">1 article · cut to size</p>
      </div>
    </details>
      </div>
    </details>
    <details class="oc-name-card">
      <summary class="oc-name-card__head">
        <span class="oc-name-card__title">Bathroom – first floor</span>
        <button type="button" class="oc-btn oc-btn--plain oc-tooltip" data-oc-rename="" aria-label="Rename Bathroom – first floor" data-tooltip="Rename"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z" /></svg></button>

        <span class="oc-name-card__amount">€ 3.215,50</span>
        <span class="oc-name-card__actions"><button type="button" class="oc-btn oc-btn--soft-destructive oc-btn--icon oc-btn--sm oc-tooltip" aria-label="Delete Bathroom – first floor" data-tooltip="Delete"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></span>
      </summary>
      <div class="oc-name-card__body">
        <p class="m-0 oc-text-muted">No parts yet.</p>
      </div>
    </details>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-name-card` | The card: a `<details>`; `open` shows the content. |
| `.oc-name-card__head` | The `<summary>`: chevron, name, rename, meta, amount and actions on one line. |
| `.oc-name-card__title / __meta / __amount` | Name (cut with an ellipsis), a quiet extra ("6 articles") and the amount (tabular numbers, pushed right). |
| `.oc-name-card__actions` | Buttons on the right, e.g. a soft destructive delete. |
| `[data-oc-rename]` | With `form-extras.js`: the pencil turns the name into an input; Enter or leaving the field saves (`oc-namecard-rename` event with the name), Escape cancels. |
| `.oc-name-card__body` | The content. Name cards inside it are the parts of a title (quieter surface). |
| `.oc-name-card--total` | The amount of this card in the primary color (a total). |

Script: `npx omniaui copy-js form-extras` puts `oc-form-extras.js` in `public/js`; load it with `<script type="module" src="/js/oc-form-extras.js"></script>`. In React or Vue call `initFormExtras(element)` from `@birdycom/omniaui/form-extras.js` after mount.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { NameCard } from "@birdycom/omniaui-react";
<NameCard />
<!-- Vue -->
import { OcNameCard } from "@birdycom/omniaui-vue";
<OcNameCard />
<!-- Laravel Blade -->
<x-oc::name-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/name-card.json` (also in the npm package).

### React

#### `<NameCard>`

`<details class="oc-name-card">`: name, rename pencil, amount and actions in the header; children are the content.

| Prop | Type | Description |
| --- | --- | --- |
| `name` _required_ | `string` |  |
| `amount` | `ReactNode` | Amount on the right (already formatted, e.g. "€ 1.940,00"). |
| `meta` | `ReactNode` | Quiet extra after the name ("6 articles"). |
| `actions` | `ReactNode` | Buttons on the right (e.g. a soft destructive delete). |
| `onRename` | `(name: string) => void` | Show the rename pencil; onRename gets the new name. |
| `renamable` | `boolean` | Show the rename pencil also without `onRename` (listen to the `oc-namecard-rename` event yourself, or for a demo). |
| `total` | `boolean` | Amount in the primary color (a total). |

Also accepts the attributes of `Omit<DetailsHTMLAttributes<HTMLDetailsElement>, "title">`.

### Vue

#### `<OcNameCard>`

Name card: name, rename pencil (when renamable), meta, amount and an actions slot; default slot = content. Emits rename.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` _required_ | `string` | — |  |
| `amount` | `string` | — |  |
| `meta` | `string` | — |  |
| `renamable` | `boolean` | `false` |  |
| `total` | `boolean` | `false` |  |
| `open` | `boolean` | `false` |  |

| Event | Arguments |
| --- | --- |
| `rename` | name: string |

| Slot |
| --- |
| `actions` |
| `default` |

### Blade

#### `<x-oc::name-card>`

| Prop | Default |
| --- | --- |
| `name` | `''` |
| `amount` | `null` |
| `meta` | `null` |
| `renamable` | `false` |
| `total` | `false` |
| `open` | `false` |
| `actions` | `null` |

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
| `packages/ui/src/parts/app-name-card.css` | Styles |
| `packages/ui/snippets/name-card.html` | Copy-paste markup |
| `packages/react/src/components/NameCard.tsx` / `packages/vue/src/components/OcNameCard.vue` | Wrappers |
| `resources/views/components/name-card.blade.php` | Laravel: `<x-oc::name-card>` |
