# Type picker

Source: https://omniaui.eu/ui/blocks/type-picker (version 0.19.11)

A gallery of the content types a user can add to a page, a step or a lesson. Every card is a label around a radio, so picking works with a click, a tap or the arrow keys without JavaScript, and each card shows a small real example of the block instead of grey bars. Install with `npx omniaui add type-picker`. [All blocks](./blocks.md).

## Examples

Native radios in cards; the search field and the category chips use a few optional lines of script.

### Type picker

Click a card, or press Tab to reach the cards and use the arrow keys: the picked card gets a blue frame and a check mark. Question is greyed out because this step already has one. Type _time_ in the search field or click a category to filter the cards; the 15 lines of script at the end of the code do that, the picking itself needs no script.

#### Type picker

HTML:

```html
<section class="oc-block-type-picker" aria-labelledby="oc-picker-title">
  <div class="oc-block-type-picker-head">
    <h2 class="oc-block-type-picker-title" id="oc-picker-title">Add a block</h2>
    <p class="oc-block-type-picker-text">Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys.</p>
  </div>
  <div class="oc-block-type-picker-tools">
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true"><iconify-icon icon="mdi:magnify"></iconify-icon></span>
      <input class="oc-input oc-block-type-picker-search" type="search" placeholder="Search blocks" aria-label="Search blocks">
    </div>
    <fieldset class="oc-chip-filter oc-chip-filter--sm oc-block-type-picker-cats" aria-label="Category">
      <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat" value="all" checked> All</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat" value="content"> Content</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat" value="question"> Questions</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat" value="media"> Media</label>
    </fieldset>
  </div>
  <fieldset class="oc-block-type-picker-grid">
    <legend class="oc-visually-hidden">Block type</legend>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="text" checked>
      <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
      <span class="oc-block-type-picker-name">Text</span>
      <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="media">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="image">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
      <span class="oc-block-type-picker-name">Image</span>
      <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="question">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="question" disabled>
      <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
      <span class="oc-block-type-picker-name">Question</span>
      <span class="oc-block-type-picker-hint">One per step: this step has one</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="note">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></span>
      <span class="oc-block-type-picker-name">Note</span>
      <span class="oc-block-type-picker-hint">Info, warning or success in a frame</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="link">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><p>More about this place</p><span class="oc-block-type-picker-art-btn">Open page <iconify-icon icon="mdi:open-in-new"></iconify-icon></span></span>
      <span class="oc-block-type-picker-name">Link</span>
      <span class="oc-block-type-picker-hint">A button to another page</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="countdown">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
      <span class="oc-block-type-picker-name">Countdown</span>
      <span class="oc-block-type-picker-hint">A timer that starts when the step opens</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="tip">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-row">Show a tip <iconify-icon icon="mdi:chevron-down"></iconify-icon></span><p>Opens when the reader asks for it.</p></span>
      <span class="oc-block-type-picker-name">Tip</span>
      <span class="oc-block-type-picker-hint">Hidden until the reader opens it</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="media">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="video">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-video"><iconify-icon icon="mdi:play-circle"></iconify-icon></span></span>
      <span class="oc-block-type-picker-name">Video</span>
      <span class="oc-block-type-picker-hint">A clip from a link or an upload</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="question">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="scan">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-code" viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z"/></svg></span>
      <span class="oc-block-type-picker-name">Code to scan</span>
      <span class="oc-block-type-picker-hint">Opens the step after a scan on site</span>
    </label>
    <p class="oc-block-type-picker-empty" hidden>No block matches your search.</p>
  </fieldset>
  <div class="oc-block-type-picker-foot">
    <button class="oc-btn oc-btn--outline" type="button">Cancel</button>
    <button class="oc-btn" type="button">Add block</button>
  </div>
</section>
<script>
  // Optional: filter the cards of every .oc-block-type-picker by search text and category. Without it all cards stay visible.
  document.querySelectorAll(".oc-block-type-picker").forEach((picker) => {
    const filter = () => {
      const q = (picker.querySelector(".oc-block-type-picker-search")?.value || "").trim().toLowerCase();
      const cat = picker.querySelector(".oc-block-type-picker-cats input:checked")?.value || "all";
      let shown = 0;
      picker.querySelectorAll(".oc-block-type-picker-item").forEach((item) => {
        item.hidden = !((cat === "all" || item.dataset.category === cat) && item.textContent.toLowerCase().includes(q));
        if (!item.hidden) shown++;
      });
      const empty = picker.querySelector(".oc-block-type-picker-empty");
      if (empty) empty.hidden = shown > 0;
    };
    picker.addEventListener("input", (e) => { if (e.target.closest(".oc-block-type-picker-tools")) filter(); });
  });
</script>
```

React:

```tsx
import { BlockTypePicker, Button } from "@birdycom/omniaui-react";

<BlockTypePicker
  title="Add a block"
  text="Pick what to add to Step 1 of Route 1."
  categories={[{ value: "content", label: "Content" }, { value: "question", label: "Questions" }, { value: "media", label: "Media" }]}
  options={[
    { value: "text", label: "Text", hint: "Paragraphs with headings and links", category: "content", preview: <><b>Welcome</b><p>Walk to the old gate.</p></> },
    { value: "question", label: "Question", hint: "One per step: this step has one", category: "question", disabled: true },
    { value: "countdown", label: "Countdown", hint: "A timer that starts when the step opens", category: "content",
      preview: <><p>Time left</p><span className="oc-block-type-picker-art-time">1:30</span><span className="oc-block-type-picker-art-bar" /></> },
  ]}
  value={type}
  onValueChange={setType}
  footer={<><Button variant="outline">Cancel</Button><Button onClick={() => add(type)}>Add block</Button></>}
/>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBlockTypePicker } from '@birdycom/omniaui-vue'
const type = ref('text')
const options = [
  { value: 'text', label: 'Text', hint: 'Paragraphs with headings and links', category: 'content' },
  { value: 'question', label: 'Question', hint: 'One per step: this step has one', category: 'question', disabled: true },
  { value: 'countdown', label: 'Countdown', hint: 'A timer that starts when the step opens', category: 'content' },
]
</script>

<template>
  <OcBlockTypePicker v-model="type" title="Add a block" :options="options" :categories="[{ value: 'content', label: 'Content' }, { value: 'question', label: 'Questions' }]">
    <template #preview="{ option }"><b>{{ option.label }}</b></template>
    <template #footer><button class="oc-btn oc-btn--outline" type="button">Cancel</button><button class="oc-btn" type="button">Add block</button></template>
  </OcBlockTypePicker>
</template>
```

Blade:

```blade
{{-- The whole snippet, with your own cards in the default slot: --}}
<x-oc::block.type-picker :categories="[['value' => 'content', 'label' => 'Content'], ['value' => 'question', 'label' => 'Questions'], ['value' => 'media', 'label' => 'Media']]">
  <x-slot:title>Add a block</x-slot:title>
  <x-slot:text>Pick what to add to {{ $step->name }}.</x-slot:text>
  <legend class="oc-visually-hidden">Block type</legend>
  @foreach ($types as $type)
    <label class="oc-block-type-picker-item" data-category="{{ $type->category }}">
      <input class="oc-block-type-picker-input" type="radio" name="type" value="{{ $type->key }}" @checked($loop->first) @disabled($type->disabled)>
      <span class="oc-block-type-picker-preview" aria-hidden="true">@include('blocks.previews.'.$type->key)</span>
      <span class="oc-block-type-picker-name">{{ $type->label }}</span>
      <span class="oc-block-type-picker-hint">{{ $type->hint }}</span>
    </label>
  @endforeach
  <p class="oc-block-type-picker-empty" hidden>No block matches your search.</p>
  <x-slot:footer>
    <x-oc::button variant="outline">Cancel</x-oc::button>
    <x-oc::button type="submit">Add block</x-oc::button>
  </x-slot:footer>
</x-oc::block.type-picker>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TypePicker extends Component
{
    public string $type = 'text';

    public function add(): void
    {
        $this->dispatch('block-added', type: $this->type);
    }

    public function cancel(): void
    {
        $this->dispatch('picker-closed');
    }

    public function render()
    {
        return view('livewire.type-picker');
    }
}

{{-- resources/views/livewire/type-picker.blade.php --}}
<div>
    <x-oc::block.type-picker :categories="[['value' => 'content', 'label' => 'Content'], ['value' => 'question', 'label' => 'Questions'], ['value' => 'media', 'label' => 'Media']]">
        <x-slot:title>Add a block</x-slot:title>
        <x-slot:text>Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys.</x-slot:text>
        <legend class="oc-visually-hidden">Block type</legend>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="text" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
            <span class="oc-block-type-picker-name">Text</span>
            <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="image" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
            <span class="oc-block-type-picker-name">Image</span>
            <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="question" wire:model="type" disabled>
            <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
            <span class="oc-block-type-picker-name">Question</span>
            <span class="oc-block-type-picker-hint">One per step: this step has one</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="note" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></span>
            <span class="oc-block-type-picker-name">Note</span>
            <span class="oc-block-type-picker-hint">Info, warning or success in a frame</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="link" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><p>More about this place</p><span class="oc-block-type-picker-art-btn">Open page <x-oc::webicon name="mdi:open-in-new" bare /></span></span>
            <span class="oc-block-type-picker-name">Link</span>
            <span class="oc-block-type-picker-hint">A button to another page</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="countdown" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
            <span class="oc-block-type-picker-name">Countdown</span>
            <span class="oc-block-type-picker-hint">A timer that starts when the step opens</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="tip" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-row">Show a tip <x-oc::webicon name="mdi:chevron-down" bare /></span><p>Opens when the reader asks for it.</p></span>
            <span class="oc-block-type-picker-name">Tip</span>
            <span class="oc-block-type-picker-hint">Hidden until the reader opens it</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="video" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-video"><x-oc::webicon name="mdi:play-circle" bare /></span></span>
            <span class="oc-block-type-picker-name">Video</span>
            <span class="oc-block-type-picker-hint">A clip from a link or an upload</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="scan" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-code" viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z"/></svg></span>
            <span class="oc-block-type-picker-name">Code to scan</span>
            <span class="oc-block-type-picker-hint">Opens the step after a scan on site</span>
        </label>
        <p class="oc-block-type-picker-empty" hidden>No block matches your search.</p>
        <x-slot:footer>
            <x-oc::button variant="outline" wire:click="cancel">Cancel</x-oc::button>
            <x-oc::button wire:click="add">Add block</x-oc::button>
        </x-slot:footer>
    </x-oc::block.type-picker>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:chevron-down mdi:magnify mdi:open-in-new mdi:play-circle --out icons.blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-type-picker" aria-labelledby="oc-picker-title">
      <div class="oc-block-type-picker-head">
        <h2 class="oc-block-type-picker-title" id="oc-picker-title">Add a block</h2>
        <p class="oc-block-type-picker-text">Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys.</p>
      </div>
      <div class="oc-block-type-picker-tools">
        <div class="oc-input-group oc-input-group--affix">
          <span class="oc-input-addon" aria-hidden="true">${my_app.icons.webicon("mdi:magnify")}</span>
          <input class="oc-input oc-block-type-picker-search" type="search" placeholder="Search blocks" aria-label="Search blocks">
        </div>
        <fieldset class="oc-chip-filter oc-chip-filter--sm oc-block-type-picker-cats" aria-label="Category">
          <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat" value="all" checked> All</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat" value="content"> Content</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat" value="question"> Questions</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat" value="media"> Media</label>
        </fieldset>
      </div>
      <fieldset class="oc-block-type-picker-grid">
        <legend class="oc-visually-hidden">Block type</legend>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="text" checked>
          <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
          <span class="oc-block-type-picker-name">Text</span>
          <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="image">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
          <span class="oc-block-type-picker-name">Image</span>
          <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="question" disabled>
          <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
          <span class="oc-block-type-picker-name">Question</span>
          <span class="oc-block-type-picker-hint">One per step: this step has one</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="note">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></span>
          <span class="oc-block-type-picker-name">Note</span>
          <span class="oc-block-type-picker-hint">Info, warning or success in a frame</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="link">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><p>More about this place</p><span class="oc-block-type-picker-art-btn">Open page ${my_app.icons.webicon("mdi:open-in-new")}</span></span>
          <span class="oc-block-type-picker-name">Link</span>
          <span class="oc-block-type-picker-hint">A button to another page</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="countdown">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
          <span class="oc-block-type-picker-name">Countdown</span>
          <span class="oc-block-type-picker-hint">A timer that starts when the step opens</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="tip">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-row">Show a tip ${my_app.icons.webicon("mdi:chevron-down")}</span><p>Opens when the reader asks for it.</p></span>
          <span class="oc-block-type-picker-name">Tip</span>
          <span class="oc-block-type-picker-hint">Hidden until the reader opens it</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="video">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-video">${my_app.icons.webicon("mdi:play-circle")}</span></span>
          <span class="oc-block-type-picker-name">Video</span>
          <span class="oc-block-type-picker-hint">A clip from a link or an upload</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type" value="scan">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-code" viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z"/></svg></span>
          <span class="oc-block-type-picker-name">Code to scan</span>
          <span class="oc-block-type-picker-hint">Opens the step after a scan on site</span>
        </label>
        <p class="oc-block-type-picker-empty" hidden>No block matches your search.</p>
      </fieldset>
      <div class="oc-block-type-picker-foot">
        <button class="oc-btn oc-btn--outline" type="button">Cancel</button>
        <button class="oc-btn" type="button">Add block</button>
      </div>
    </section>
    <script>
      // Optional: filter the cards of every .oc-block-type-picker by search text and category. Without it all cards stay visible.
      document.querySelectorAll(".oc-block-type-picker").forEach((picker) => {
        const filter = () => {
          const q = (picker.querySelector(".oc-block-type-picker-search")?.value || "").trim().toLowerCase();
          const cat = picker.querySelector(".oc-block-type-picker-cats input:checked")?.value || "all";
          let shown = 0;
          picker.querySelectorAll(".oc-block-type-picker-item").forEach((item) => {
            item.hidden = !((cat === "all" || item.dataset.category === cat) && item.textContent.toLowerCase().includes(q));
            if (!item.hidden) shown++;
          });
          const empty = picker.querySelector(".oc-block-type-picker-empty");
          if (empty) empty.hidden = shown > 0;
        };
        picker.addEventListener("input", (e) => { if (e.target.closest(".oc-block-type-picker-tools")) filter(); });
      });
    </script>
    """
}
```

### In a narrow side panel

The same picker in a 22rem panel, as in the side panel of an editor. The container query puts the search above the chips and the cards in two columns; the cards stay the same height in every row. Make the window narrow or use the phone width button: nothing scrolls sideways.

#### In a narrow side panel

HTML:

```html
<section class="oc-block-type-picker max-inline-size-22" aria-labelledby="oc-picker-title-panel">
  <div class="oc-block-type-picker-head">
    <h2 class="oc-block-type-picker-title" id="oc-picker-title-panel">Add a block</h2>
    <p class="oc-block-type-picker-text">Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys.</p>
  </div>
  <div class="oc-block-type-picker-tools">
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true"><iconify-icon icon="mdi:magnify"></iconify-icon></span>
      <input class="oc-input oc-block-type-picker-search" type="search" placeholder="Search blocks" aria-label="Search blocks">
    </div>
    <fieldset class="oc-chip-filter oc-chip-filter--sm oc-block-type-picker-cats" aria-label="Category">
      <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat-panel" value="all" checked> All</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat-panel" value="content"> Content</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat-panel" value="question"> Questions</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat-panel" value="media"> Media</label>
    </fieldset>
  </div>
  <fieldset class="oc-block-type-picker-grid">
    <legend class="oc-visually-hidden">Block type</legend>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="text" checked>
      <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
      <span class="oc-block-type-picker-name">Text</span>
      <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="media">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="image">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
      <span class="oc-block-type-picker-name">Image</span>
      <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="question">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="question" disabled>
      <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
      <span class="oc-block-type-picker-name">Question</span>
      <span class="oc-block-type-picker-hint">One per step: this step has one</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="note">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></span>
      <span class="oc-block-type-picker-name">Note</span>
      <span class="oc-block-type-picker-hint">Info, warning or success in a frame</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="link">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><p>More about this place</p><span class="oc-block-type-picker-art-btn">Open page <iconify-icon icon="mdi:open-in-new"></iconify-icon></span></span>
      <span class="oc-block-type-picker-name">Link</span>
      <span class="oc-block-type-picker-hint">A button to another page</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="countdown">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
      <span class="oc-block-type-picker-name">Countdown</span>
      <span class="oc-block-type-picker-hint">A timer that starts when the step opens</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="content">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="tip">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-row">Show a tip <iconify-icon icon="mdi:chevron-down"></iconify-icon></span><p>Opens when the reader asks for it.</p></span>
      <span class="oc-block-type-picker-name">Tip</span>
      <span class="oc-block-type-picker-hint">Hidden until the reader opens it</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="media">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="video">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-video"><iconify-icon icon="mdi:play-circle"></iconify-icon></span></span>
      <span class="oc-block-type-picker-name">Video</span>
      <span class="oc-block-type-picker-hint">A clip from a link or an upload</span>
    </label>
    <label class="oc-block-type-picker-item" data-category="question">
      <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="scan">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-code" viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z"/></svg></span>
      <span class="oc-block-type-picker-name">Code to scan</span>
      <span class="oc-block-type-picker-hint">Opens the step after a scan on site</span>
    </label>
    <p class="oc-block-type-picker-empty" hidden>No block matches your search.</p>
  </fieldset>
  <div class="oc-block-type-picker-foot">
    <button class="oc-btn oc-btn--outline" type="button">Cancel</button>
    <button class="oc-btn" type="button">Add block</button>
  </div>
</section>
<!-- + the same optional script as above -->
```

React:

```tsx
import { useState } from "react";
import { BlockTypePicker, Button, Webicon } from "@birdycom/omniaui-react";
import type { TypePickerOption } from "@birdycom/omniaui-react";

const categories = [{ value: "content", label: "Content" }, { value: "question", label: "Questions" }, { value: "media", label: "Media" }];

const options: TypePickerOption[] = [
  {
    value: "text",
    label: "Text",
    hint: "Paragraphs with headings and links",
    category: "content",
    preview: <><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></>,
  },
  {
    value: "image",
    label: "Image",
    hint: "A photo with an optional caption",
    category: "media",
    preview: <><svg className="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" className="oc-block-art-sky" /><circle cx="122" cy="28" r="12" className="oc-block-art-sun" /><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" className="oc-block-art-land" /></svg></>,
  },
  {
    value: "question",
    label: "Question",
    hint: "One per step: this step has one",
    category: "question",
    disabled: true,
    preview: <><b>Which year?</b><span className="oc-block-type-picker-art-option">1890</span><span className="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></>,
  },
  {
    value: "note",
    label: "Note",
    hint: "Info, warning or success in a frame",
    category: "content",
    preview: <><span className="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></>,
  },
  {
    value: "link",
    label: "Link",
    hint: "A button to another page",
    category: "content",
    preview: <><p>More about this place</p><span className="oc-block-type-picker-art-btn">Open page <Webicon name="mdi:open-in-new" bare /></span></>,
  },
  {
    value: "countdown",
    label: "Countdown",
    hint: "A timer that starts when the step opens",
    category: "content",
    preview: <><p>Time left</p><span className="oc-block-type-picker-art-time">1:30</span><span className="oc-block-type-picker-art-bar" /></>,
  },
  {
    value: "tip",
    label: "Tip",
    hint: "Hidden until the reader opens it",
    category: "content",
    preview: <><span className="oc-block-type-picker-art-row">Show a tip <Webicon name="mdi:chevron-down" bare /></span><p>Opens when the reader asks for it.</p></>,
  },
  {
    value: "video",
    label: "Video",
    hint: "A clip from a link or an upload",
    category: "media",
    preview: <><span className="oc-block-type-picker-art-video"><Webicon name="mdi:play-circle" bare /></span></>,
  },
  {
    value: "scan",
    label: "Code to scan",
    hint: "Opens the step after a scan on site",
    category: "question",
    preview: <><svg className="oc-block-type-picker-art-code" viewBox="0 0 21 21" shapeRendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z" /></svg></>,
  },
];

export function Example({ onAdd, onCancel }: { onAdd: (type: string) => void; onCancel: () => void }) {
  const [type, setType] = useState("text");
  return (
    <BlockTypePicker
      className="max-inline-size-22"
      title="Add a block"
      text="Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys."
      categories={categories}
      options={options}
      value={type}
      onValueChange={setType}
      footer={
        <>
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={() => onAdd(type)}>Add block</Button>
        </>
      }
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBlockTypePicker, OcButton, OcWebicon } from '@birdycom/omniaui-vue'

const type = ref('text')
const categories = [{ value: 'content', label: 'Content' }, { value: 'question', label: 'Questions' }, { value: 'media', label: 'Media' }]
const options = [
  { value: 'text', label: 'Text', hint: 'Paragraphs with headings and links', category: 'content' },
  { value: 'image', label: 'Image', hint: 'A photo with an optional caption', category: 'media' },
  { value: 'question', label: 'Question', hint: 'One per step: this step has one', category: 'question', disabled: true },
  { value: 'note', label: 'Note', hint: 'Info, warning or success in a frame', category: 'content' },
  { value: 'link', label: 'Link', hint: 'A button to another page', category: 'content' },
  { value: 'countdown', label: 'Countdown', hint: 'A timer that starts when the step opens', category: 'content' },
  { value: 'tip', label: 'Tip', hint: 'Hidden until the reader opens it', category: 'content' },
  { value: 'video', label: 'Video', hint: 'A clip from a link or an upload', category: 'media' },
  { value: 'scan', label: 'Code to scan', hint: 'Opens the step after a scan on site', category: 'question' },
]
const emit = defineEmits<{ add: [type: string]; cancel: [] }>()
</script>

<template>
  <OcBlockTypePicker
    v-model="type"
    class="max-inline-size-22"
    title="Add a block"
    text="Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys."
    :categories="categories"
    :options="options"
  >
    <template #preview="{ option }">
      <template v-if="option.value === 'text'"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></template>
      <template v-else-if="option.value === 'image'"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></template>
      <template v-else-if="option.value === 'question'"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></template>
      <template v-else-if="option.value === 'note'"><span class="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></template>
      <template v-else-if="option.value === 'link'"><p>More about this place</p><span class="oc-block-type-picker-art-btn">Open page <OcWebicon name="mdi:open-in-new" bare /></span></template>
      <template v-else-if="option.value === 'countdown'"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></template>
      <template v-else-if="option.value === 'tip'"><span class="oc-block-type-picker-art-row">Show a tip <OcWebicon name="mdi:chevron-down" bare /></span><p>Opens when the reader asks for it.</p></template>
      <template v-else-if="option.value === 'video'"><span class="oc-block-type-picker-art-video"><OcWebicon name="mdi:play-circle" bare /></span></template>
      <template v-else-if="option.value === 'scan'"><svg class="oc-block-type-picker-art-code" viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z"/></svg></template>
    </template>
    <template #footer>
      <OcButton variant="outline" @click="emit('cancel')">Cancel</OcButton>
      <OcButton @click="emit('add', type)">Add block</OcButton>
    </template>
  </OcBlockTypePicker>
</template>
```

Blade:

```blade
<form method="post" action="/steps/1/blocks">
    @csrf
    <x-oc::block.type-picker class="max-inline-size-22" :categories="[['value' => 'content', 'label' => 'Content'], ['value' => 'question', 'label' => 'Questions'], ['value' => 'media', 'label' => 'Media']]">
        <x-slot:title>Add a block</x-slot:title>
        <x-slot:text>Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys.</x-slot:text>
        <legend class="oc-visually-hidden">Block type</legend>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="text" checked>
            <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
            <span class="oc-block-type-picker-name">Text</span>
            <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="image">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
            <span class="oc-block-type-picker-name">Image</span>
            <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="question" disabled>
            <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
            <span class="oc-block-type-picker-name">Question</span>
            <span class="oc-block-type-picker-hint">One per step: this step has one</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="note">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></span>
            <span class="oc-block-type-picker-name">Note</span>
            <span class="oc-block-type-picker-hint">Info, warning or success in a frame</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="link">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><p>More about this place</p><span class="oc-block-type-picker-art-btn">Open page <x-oc::webicon name="mdi:open-in-new" bare /></span></span>
            <span class="oc-block-type-picker-name">Link</span>
            <span class="oc-block-type-picker-hint">A button to another page</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="countdown">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
            <span class="oc-block-type-picker-name">Countdown</span>
            <span class="oc-block-type-picker-hint">A timer that starts when the step opens</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="tip">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-row">Show a tip <x-oc::webicon name="mdi:chevron-down" bare /></span><p>Opens when the reader asks for it.</p></span>
            <span class="oc-block-type-picker-name">Tip</span>
            <span class="oc-block-type-picker-hint">Hidden until the reader opens it</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="video">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-video"><x-oc::webicon name="mdi:play-circle" bare /></span></span>
            <span class="oc-block-type-picker-name">Video</span>
            <span class="oc-block-type-picker-hint">A clip from a link or an upload</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="scan">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-code" viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z"/></svg></span>
            <span class="oc-block-type-picker-name">Code to scan</span>
            <span class="oc-block-type-picker-hint">Opens the step after a scan on site</span>
        </label>
        <p class="oc-block-type-picker-empty" hidden>No block matches your search.</p>
        <x-slot:footer>
            <x-oc::button variant="outline">Cancel</x-oc::button>
            <x-oc::button type="submit">Add block</x-oc::button>
        </x-slot:footer>
    </x-oc::block.type-picker>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TypePickerPanel extends Component
{
    public string $type = 'text';

    public function add(): void
    {
        $this->dispatch('block-added', type: $this->type);
    }

    public function cancel(): void
    {
        $this->dispatch('picker-closed');
    }

    public function render()
    {
        return view('livewire.type-picker-panel');
    }
}

{{-- resources/views/livewire/type-picker-panel.blade.php --}}
<div>
    <x-oc::block.type-picker class="max-inline-size-22" :categories="[['value' => 'content', 'label' => 'Content'], ['value' => 'question', 'label' => 'Questions'], ['value' => 'media', 'label' => 'Media']]">
        <x-slot:title>Add a block</x-slot:title>
        <x-slot:text>Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys.</x-slot:text>
        <legend class="oc-visually-hidden">Block type</legend>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="text" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
            <span class="oc-block-type-picker-name">Text</span>
            <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="image" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
            <span class="oc-block-type-picker-name">Image</span>
            <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="question" wire:model="type" disabled>
            <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
            <span class="oc-block-type-picker-name">Question</span>
            <span class="oc-block-type-picker-hint">One per step: this step has one</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="note" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></span>
            <span class="oc-block-type-picker-name">Note</span>
            <span class="oc-block-type-picker-hint">Info, warning or success in a frame</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="link" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><p>More about this place</p><span class="oc-block-type-picker-art-btn">Open page <x-oc::webicon name="mdi:open-in-new" bare /></span></span>
            <span class="oc-block-type-picker-name">Link</span>
            <span class="oc-block-type-picker-hint">A button to another page</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="countdown" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
            <span class="oc-block-type-picker-name">Countdown</span>
            <span class="oc-block-type-picker-hint">A timer that starts when the step opens</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="tip" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-row">Show a tip <x-oc::webicon name="mdi:chevron-down" bare /></span><p>Opens when the reader asks for it.</p></span>
            <span class="oc-block-type-picker-name">Tip</span>
            <span class="oc-block-type-picker-hint">Hidden until the reader opens it</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="video" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-video"><x-oc::webicon name="mdi:play-circle" bare /></span></span>
            <span class="oc-block-type-picker-name">Video</span>
            <span class="oc-block-type-picker-hint">A clip from a link or an upload</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
            <input class="oc-block-type-picker-input" type="radio" name="type" value="scan" wire:model="type">
            <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-code" viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z"/></svg></span>
            <span class="oc-block-type-picker-name">Code to scan</span>
            <span class="oc-block-type-picker-hint">Opens the step after a scan on site</span>
        </label>
        <p class="oc-block-type-picker-empty" hidden>No block matches your search.</p>
        <x-slot:footer>
            <x-oc::button variant="outline" wire:click="cancel">Cancel</x-oc::button>
            <x-oc::button wire:click="add">Add block</x-oc::button>
        </x-slot:footer>
    </x-oc::block.type-picker>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:chevron-down mdi:magnify mdi:open-in-new mdi:play-circle --out icons.blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-type-picker max-inline-size-22" aria-labelledby="oc-picker-title-panel">
      <div class="oc-block-type-picker-head">
        <h2 class="oc-block-type-picker-title" id="oc-picker-title-panel">Add a block</h2>
        <p class="oc-block-type-picker-text">Pick what to add to Step 1 of Route 1. Click a card or use the arrow keys.</p>
      </div>
      <div class="oc-block-type-picker-tools">
        <div class="oc-input-group oc-input-group--affix">
          <span class="oc-input-addon" aria-hidden="true">${my_app.icons.webicon("mdi:magnify")}</span>
          <input class="oc-input oc-block-type-picker-search" type="search" placeholder="Search blocks" aria-label="Search blocks">
        </div>
        <fieldset class="oc-chip-filter oc-chip-filter--sm oc-block-type-picker-cats" aria-label="Category">
          <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat-panel" value="all" checked> All</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat-panel" value="content"> Content</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat-panel" value="question"> Questions</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-picker-cat-panel" value="media"> Media</label>
        </fieldset>
      </div>
      <fieldset class="oc-block-type-picker-grid">
        <legend class="oc-visually-hidden">Block type</legend>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="text" checked>
          <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
          <span class="oc-block-type-picker-name">Text</span>
          <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="image">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
          <span class="oc-block-type-picker-name">Image</span>
          <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="question" disabled>
          <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
          <span class="oc-block-type-picker-name">Question</span>
          <span class="oc-block-type-picker-hint">One per step: this step has one</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="note">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-note"><b>Mind the traffic</b><p>Cross at the lights.</p></span></span>
          <span class="oc-block-type-picker-name">Note</span>
          <span class="oc-block-type-picker-hint">Info, warning or success in a frame</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="link">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><p>More about this place</p><span class="oc-block-type-picker-art-btn">Open page ${my_app.icons.webicon("mdi:open-in-new")}</span></span>
          <span class="oc-block-type-picker-name">Link</span>
          <span class="oc-block-type-picker-hint">A button to another page</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="countdown">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
          <span class="oc-block-type-picker-name">Countdown</span>
          <span class="oc-block-type-picker-hint">A timer that starts when the step opens</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="content">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="tip">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-row">Show a tip ${my_app.icons.webicon("mdi:chevron-down")}</span><p>Opens when the reader asks for it.</p></span>
          <span class="oc-block-type-picker-name">Tip</span>
          <span class="oc-block-type-picker-hint">Hidden until the reader opens it</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="media">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="video">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><span class="oc-block-type-picker-art-video">${my_app.icons.webicon("mdi:play-circle")}</span></span>
          <span class="oc-block-type-picker-name">Video</span>
          <span class="oc-block-type-picker-hint">A clip from a link or an upload</span>
        </label>
        <label class="oc-block-type-picker-item" data-category="question">
          <input class="oc-block-type-picker-input" type="radio" name="oc-picker-type-panel" value="scan">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-code" viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h7v1h-7zM9 0h1v1h-1zM14 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h2v1h-2zM14 2h1v1h-1zM16 2h3v1h-3zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM14 3h1v1h-1zM16 3h3v1h-3zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h3v1h-3zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h2v1h-2zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h7v1h-7zM14 6h7v1h-7zM9 7h3v1h-3zM0 8h2v1h-2zM3 8h1v1h-1zM6 8h2v1h-2zM9 8h2v1h-2zM13 8h1v1h-1zM16 8h1v1h-1zM18 8h2v1h-2zM1 9h4v1h-4zM6 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM9 10h1v1h-1zM11 10h1v1h-1zM14 10h2v1h-2zM17 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM8 12h5v1h-5zM15 12h1v1h-1zM17 12h2v1h-2zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h2v1h-2zM17 13h1v1h-1zM19 13h2v1h-2zM0 14h7v1h-7zM9 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h2v1h-2zM14 15h1v1h-1zM16 15h4v1h-4zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM10 16h2v1h-2zM13 16h4v1h-4zM19 16h1v1h-1zM0 17h1v1h-1zM2 17h3v1h-3zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM12 17h3v1h-3zM16 17h1v1h-1zM18 17h3v1h-3zM0 18h1v1h-1zM2 18h3v1h-3zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h5v1h-5zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h2v1h-2zM13 19h1v1h-1zM16 19h5v1h-5zM0 20h7v1h-7zM14 20h1v1h-1z"/></svg></span>
          <span class="oc-block-type-picker-name">Code to scan</span>
          <span class="oc-block-type-picker-hint">Opens the step after a scan on site</span>
        </label>
        <p class="oc-block-type-picker-empty" hidden>No block matches your search.</p>
      </fieldset>
      <div class="oc-block-type-picker-foot">
        <button class="oc-btn oc-btn--outline" type="button">Cancel</button>
        <button class="oc-btn" type="button">Add block</button>
      </div>
    </section>
    <!-- + the same optional script as above -->
    """
}
```

### Action mode: click to add, drag, say why not

In an editor drawer you do not pick and confirm: a click adds the block at once. `.oc-block-type-picker--action` makes every card a `<button>`, so Enter adds it too and the arrow keys only move the focus (nothing is added by moving). Cards with `draggable="true"` can be dragged into your editor. A card that cannot be used now keeps the focus (`aria-disabled="true"`, not `disabled`) and says why in `.oc-block-type-picker-reason`, linked with `aria-describedby`. Since v0.17.0 the picker CSS is in the components CSS too, so an editor that does not load the blocks CSS can use it.

#### Type picker - action mode

HTML:

```html
<section class="oc-block-type-picker oc-block-type-picker--action max-inline-size-26" aria-labelledby="oc-pick-title">
  <div class="oc-block-type-picker-head">
    <h2 class="oc-block-type-picker-title" id="oc-pick-title">Add to Step 1</h2>
    <p class="oc-block-type-picker-text">Click a card to add it, or drag it into the step.</p>
  </div>
  <div class="oc-block-type-picker-grid" role="group" aria-label="Block type">
    <button type="button" class="oc-block-type-picker-item" data-category="content" data-value="text" draggable="true">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
      <span class="oc-block-type-picker-name">Text</span>
      <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
    </button>
    <button type="button" class="oc-block-type-picker-item" data-category="media" data-value="image" draggable="true">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
      <span class="oc-block-type-picker-name">Image</span>
      <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
    </button>
    <button type="button" class="oc-block-type-picker-item" data-category="question" data-value="question" aria-disabled="true" aria-describedby="oc-pick-question-reason">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
      <span class="oc-block-type-picker-name">Question</span>
      <span class="oc-block-type-picker-hint">Multiple choice or open</span>
      <span class="oc-block-type-picker-reason" id="oc-pick-question-reason">This step already has a question</span>
    </button>
    <button type="button" class="oc-block-type-picker-item" data-category="content" data-value="countdown" draggable="true">
      <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
      <span class="oc-block-type-picker-name">Countdown</span>
      <span class="oc-block-type-picker-hint">A timer for the step</span>
    </button>
  </div>
</section>
```

React:

```tsx
import { BlockTypePicker } from "@birdycom/omniaui-react";
import type { TypePickerOption } from "@birdycom/omniaui-react";

const options: TypePickerOption[] = [
  {
    value: "text",
    label: "Text",
    hint: "Paragraphs with headings and links",
    category: "content",
    preview: <><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></>,
  },
  {
    value: "image",
    label: "Image",
    hint: "A photo with an optional caption",
    category: "media",
    preview: <><svg className="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" className="oc-block-art-sky" /><circle cx="122" cy="28" r="12" className="oc-block-art-sun" /><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" className="oc-block-art-land" /></svg></>,
  },
  {
    value: "question",
    label: "Question",
    hint: "Multiple choice or open",
    category: "question",
    disabledReason: "This step already has a question",
    preview: <><b>Which year?</b><span className="oc-block-type-picker-art-option">1890</span><span className="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></>,
  },
  {
    value: "countdown",
    label: "Countdown",
    hint: "A timer for the step",
    category: "content",
    preview: <><p>Time left</p><span className="oc-block-type-picker-art-time">1:30</span><span className="oc-block-type-picker-art-bar" /></>,
  },
];

export function Example({ onAdd }: { onAdd: (type: string) => void }) {
  return (
    <BlockTypePicker
      mode="action"
      className="max-inline-size-26"
      title="Add to Step 1"
      text="Click a card to add it, or drag it into the step."
      search={false}
      draggable
      options={options}
      onPick={(type) => onAdd(type)}
      onItemDragStart={(option, e) => e.dataTransfer.setData("application/x-block", option.value)}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockTypePicker } from '@birdycom/omniaui-vue'
import type { TypePickerOption } from '@birdycom/omniaui-vue'

const options: TypePickerOption[] = [
  { value: 'text', label: 'Text', hint: 'Paragraphs with headings and links', category: 'content' },
  { value: 'image', label: 'Image', hint: 'A photo with an optional caption', category: 'media' },
  { value: 'question', label: 'Question', hint: 'Multiple choice or open', category: 'question', disabledReason: 'This step already has a question' },
  { value: 'countdown', label: 'Countdown', hint: 'A timer for the step', category: 'content' },
]
const emit = defineEmits<{ add: [type: string] }>()

function dragStart(option: TypePickerOption, e: DragEvent) {
  e.dataTransfer?.setData('application/x-block', option.value)
}
</script>

<template>
  <OcBlockTypePicker
    mode="action"
    class="max-inline-size-26"
    title="Add to Step 1"
    text="Click a card to add it, or drag it into the step."
    :search="false"
    draggable
    :options="options"
    @pick="(type) => emit('add', type)"
    @item-dragstart="dragStart"
  >
    <template #preview="{ option }">
      <template v-if="option.value === 'text'"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></template>
      <template v-else-if="option.value === 'image'"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></template>
      <template v-else-if="option.value === 'question'"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></template>
      <template v-else-if="option.value === 'countdown'"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></template>
    </template>
  </OcBlockTypePicker>
</template>
```

Blade:

```blade
{{-- mode="action": every card is a button (a click adds that type); a disabled card says why with disabledReason --}}
@php
    $options = [
        ['value' => 'text', 'label' => 'Text', 'hint' => 'Paragraphs with headings and links', 'category' => 'content',
            'preview' => new \Illuminate\Support\HtmlString('<b>Welcome</b><p>Walk to the old gate and look up at the clock.</p>')],
        ['value' => 'image', 'label' => 'Image', 'hint' => 'A photo with an optional caption', 'category' => 'media',
            'preview' => new \Illuminate\Support\HtmlString('<svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg>')],
        ['value' => 'question', 'label' => 'Question', 'hint' => 'Multiple choice or open', 'category' => 'question', 'disabled' => true, 'disabledReason' => 'This step already has a question',
            'preview' => new \Illuminate\Support\HtmlString('<b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span>')],
        ['value' => 'countdown', 'label' => 'Countdown', 'hint' => 'A timer for the step', 'category' => 'content',
            'preview' => new \Illuminate\Support\HtmlString('<p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span>')],
    ];
@endphp
<x-oc::block.type-picker mode="action" draggable title="Add to Step 1" text="Click a card to add it, or drag it into the step."
    :search="false" :options="$options" title-id="oc-pick-title" class="max-inline-size-26" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\HtmlString;
use Livewire\Component;

class TypePickerAction extends Component
{
    public bool $hasQuestion = true;

    public function add(string $type): void
    {
        $this->dispatch('block-added', type: $type);
    }

    /** The cards: a wire:click on every available card, the question card disabled with its reason. */
    public function options(): array
    {
        $cards = [
            ['value' => 'text', 'label' => 'Text', 'hint' => 'Paragraphs with headings and links', 'category' => 'content',
                'preview' => '<b>Welcome</b><p>Walk to the old gate and look up at the clock.</p>'],
            ['value' => 'image', 'label' => 'Image', 'hint' => 'A photo with an optional caption', 'category' => 'media',
                'preview' => '<svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg>'],
            ['value' => 'question', 'label' => 'Question', 'hint' => 'Multiple choice or open', 'category' => 'question',
                'preview' => '<b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span>'],
            ['value' => 'countdown', 'label' => 'Countdown', 'hint' => 'A timer for the step', 'category' => 'content',
                'preview' => '<p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span>'],
        ];

        return array_map(function (array $card) {
            $off = $card['value'] === 'question' && $this->hasQuestion;

            return ['preview' => new HtmlString($card['preview']), 'disabled' => $off, 'disabledReason' => $off ? 'This step already has a question' : null,
                'attributes' => $off ? [] : ['wire:click' => "add('{$card['value']}')"]] + $card;
        }, $cards);
    }

    public function render()
    {
        return view('livewire.type-picker-action');
    }
}

{{-- resources/views/livewire/type-picker-action.blade.php --}}
<div>
    <x-oc::block.type-picker mode="action" draggable title="Add to Step 1" text="Click a card to add it, or drag it into the step."
        :search="false" :options="$this->options()" title-id="oc-pick-title" class="max-inline-size-26" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-type-picker oc-block-type-picker--action max-inline-size-26" aria-labelledby="oc-pick-title">
      <div class="oc-block-type-picker-head">
        <h2 class="oc-block-type-picker-title" id="oc-pick-title">Add to Step 1</h2>
        <p class="oc-block-type-picker-text">Click a card to add it, or drag it into the step.</p>
      </div>
      <div class="oc-block-type-picker-grid" role="group" aria-label="Block type">
        <button type="button" class="oc-block-type-picker-item" data-category="content" data-value="text" draggable="true">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Welcome</b><p>Walk to the old gate and look up at the clock.</p></span>
          <span class="oc-block-type-picker-name">Text</span>
          <span class="oc-block-type-picker-hint">Paragraphs with headings and links</span>
        </button>
        <button type="button" class="oc-block-type-picker-item" data-category="media" data-value="image" draggable="true">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><svg class="oc-block-type-picker-art-img" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" class="oc-block-art-sky"/><circle cx="122" cy="28" r="12" class="oc-block-art-sun"/><path d="M0 100 L0 70 L40 42 L78 72 L104 54 L160 86 L160 100Z" class="oc-block-art-land"/></svg></span>
          <span class="oc-block-type-picker-name">Image</span>
          <span class="oc-block-type-picker-hint">A photo with an optional caption</span>
        </button>
        <button type="button" class="oc-block-type-picker-item" data-category="question" data-value="question" aria-disabled="true" aria-describedby="oc-pick-question-reason">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><b>Which year?</b><span class="oc-block-type-picker-art-option">1890</span><span class="oc-block-type-picker-art-option oc-block-type-picker-art-option--on">1910</span></span>
          <span class="oc-block-type-picker-name">Question</span>
          <span class="oc-block-type-picker-hint">Multiple choice or open</span>
          <span class="oc-block-type-picker-reason" id="oc-pick-question-reason">This step already has a question</span>
        </button>
        <button type="button" class="oc-block-type-picker-item" data-category="content" data-value="countdown" draggable="true">
          <span class="oc-block-type-picker-preview" aria-hidden="true"><p>Time left</p><span class="oc-block-type-picker-art-time">1:30</span><span class="oc-block-type-picker-art-bar"></span></span>
          <span class="oc-block-type-picker-name">Countdown</span>
          <span class="oc-block-type-picker-hint">A timer for the step</span>
        </button>
      </div>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add type-picker
# React, Vue and Blade
npx omniaui add type-picker -f react
npx omniaui add type-picker -f vue
npx omniaui add type-picker -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/app-type-picker.css`. Colors are theme tokens, so light and dark mode work without extra classes. The card grid uses `grid-auto-rows: 1fr`: every card in the picker is as high as the highest.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-type-picker` | Frame. Container query: search and chips side by side from 40rem |
| `.oc-block-type-picker-head / -title / -text` | Heading and one line of help |
| `.oc-block-type-picker-tools` | Search (`.oc-block-type-picker-search` in an `.oc-input-group--affix`) and the category chips (`.oc-chip-filter.oc-block-type-picker-cats`, radios) |
| `fieldset.oc-block-type-picker-grid` | The cards (a radio group with a hidden legend); equal heights in every row |
| `label.oc-block-type-picker-item[data-category]` | One card. States: picked (frame + check mark), keyboard focus (ring), disabled (faded), `[hidden]` (filtered out) |
| `input.oc-block-type-picker-input` | The radio over the whole card; it takes the focus and the arrow keys |
| `.oc-block-type-picker-preview` | The small real preview (`aria-hidden`). Parts: `-art-img`, `-art-option` (`--on`), `-art-note`, `-art-btn`, `-art-time`, `-art-bar`, `-art-row`, `-art-video`, `-art-code` |
| `.oc-block-art-sky / -sun / -land / -wall / -roof` | Theme colors for the shapes of a sample picture in an inline SVG (shared with the route blocks) |
| `.oc-block-type-picker-name / -hint` | Name and one short line |
| `.oc-block-type-picker--action` | Action mode: `button.oc-block-type-picker-item` cards in a `div.oc-block-type-picker-grid[role=group]`; a click adds, the arrow keys move the focus. React `mode="action" onPick`, Vue `mode="action" @pick` |
| `.oc-block-type-picker-item[aria-disabled=true]` + `.oc-block-type-picker-reason` | A card that cannot be used now: focusable, faded, with the reason (`aria-describedby`). Option `disabledReason` |
| `.oc-block-type-picker-item[draggable=true]` | A grab cursor; React `draggable onItemDragStart`, Vue `draggable @item-dragstart` |
| `.oc-block-type-picker-empty` | Shown by the script when no card matches |
| `.oc-block-type-picker-foot` | Cancel and Add buttons |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockTypePicker } from "@birdycom/omniaui-react";
<BlockTypePicker />
<!-- Vue -->
import { OcBlockTypePicker } from "@birdycom/omniaui-vue";
<OcBlockTypePicker />
<!-- Laravel Blade -->
<x-oc::block.type-picker />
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
| `packages/blocks/blocks/type-picker.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockTypePicker.tsx` / `packages/vue/src/blocks/OcBlockTypePicker.vue` | Wrappers |
| `resources/views/components/block/type-picker.blade.php` | Laravel: `<x-oc::block.type-picker>` |
