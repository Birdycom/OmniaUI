# Emoji picker

Source: https://omniaui.eu/ui/components/emoji-picker (version 0.19.10)

A compact grid of emoji buttons in a popover that floats above its trigger. Opening, closing, Esc and click-outside come from the `popover` attribute; anchor positioning keeps it next to the button. A small optional script inserts the emoji into a field. Pairs with the [Chat composer](./chat-composer.md). [All components](../components.md).

## Examples

Click the smiley, pick an emoji: it lands at the cursor in the field.

#### Emoji picker

HTML:

```html
<div class="gap-0.5 flex align-items-center">
  <input class="oc-input oc-input--w-16" id="oc-emoji-field" placeholder="Say something nice">
  <button type="button" class="oc-emoji-picker__trigger" popovertarget="oc-emoji-demo" aria-label="Insert emoji"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 12a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8a8 8 0 0 0 8-8m2 0a10 10 0 0 1-10 10A10 10 0 0 1 2 12A10 10 0 0 1 12 2a10 10 0 0 1 10 10m-12-3.5c0 .8-.7 1.5-1.5 1.5S7 9.3 7 8.5S7.7 7 8.5 7s1.5.7 1.5 1.5m7 0c0 .8-.7 1.5-1.5 1.5S14 9.3 14 8.5S14.7 7 15.5 7s1.5.7 1.5 1.5m-5 9.73c-1.75 0-3.29-.73-4.19-1.81L9.23 14c.45.72 1.52 1.23 2.77 1.23s2.32-.51 2.77-1.23l1.42 1.42c-.9 1.08-2.44 1.81-4.19 1.81" /></svg></button>
</div>
<div class="oc-emoji-picker" id="oc-emoji-demo" popover="" data-oc-emoji-target="#oc-emoji-field" aria-label="Emoji">
  <p class="oc-emoji-picker__label">Smileys</p>
  <div class="oc-emoji-picker__grid">
    <button type="button" class="oc-emoji-picker__item">😀</button><button type="button" class="oc-emoji-picker__item">😃</button>
    <button type="button" class="oc-emoji-picker__item">😄</button><button type="button" class="oc-emoji-picker__item">😁</button>
    <button type="button" class="oc-emoji-picker__item">😂</button><button type="button" class="oc-emoji-picker__item">🙂</button>
    <button type="button" class="oc-emoji-picker__item">😉</button><button type="button" class="oc-emoji-picker__item">😍</button>
    <button type="button" class="oc-emoji-picker__item">🤔</button><button type="button" class="oc-emoji-picker__item">😎</button>
    <button type="button" class="oc-emoji-picker__item">😢</button><button type="button" class="oc-emoji-picker__item">😴</button>
    <button type="button" class="oc-emoji-picker__item">😯</button><button type="button" class="oc-emoji-picker__item">🥳</button>
    <button type="button" class="oc-emoji-picker__item">😤</button><button type="button" class="oc-emoji-picker__item">🤗</button>
  </div>
  <p class="oc-emoji-picker__label">Gestures</p>
  <div class="oc-emoji-picker__grid">
    <button type="button" class="oc-emoji-picker__item">👍</button><button type="button" class="oc-emoji-picker__item">👎</button>
    <button type="button" class="oc-emoji-picker__item">👏</button><button type="button" class="oc-emoji-picker__item">🙌</button>
    <button type="button" class="oc-emoji-picker__item">👋</button><button type="button" class="oc-emoji-picker__item">🙏</button>
    <button type="button" class="oc-emoji-picker__item">✌️</button><button type="button" class="oc-emoji-picker__item">💪</button>
  </div>
</div>
<script>
document.addEventListener("click", (e) => {
  const item = e.target.closest(".oc-emoji-picker__item");
  const picker = item?.closest(".oc-emoji-picker");
  const field = picker?.dataset.ocEmojiTarget && document.querySelector(picker.dataset.ocEmojiTarget);
  if (!field) return;
  field.setRangeText(item.textContent, field.selectionStart ?? field.value.length, field.selectionEnd ?? field.value.length, "end");
  field.dispatchEvent(new Event("input", { bubbles: true }));
  picker.hidePopover?.();
  field.focus();
});
</script>
```

React:

```tsx
import { useState } from "react";
import { EmojiPicker, Input } from "@birdycom/omniaui-react";

const groups = [
  { label: "Smileys", emojis: ["😀", "😃", "😄", "😁", "😂", "🙂", "😉", "😍", "🤔", "😎", "😢", "😴", "😯", "🥳", "😤", "🤗"] },
  { label: "Gestures", emojis: ["👍", "👎", "👏", "🙌", "👋", "🙏", "✌️", "💪"] },
];

export function Example() {
  const [message, setMessage] = useState("");
  return (
    <div className="gap-0.5 flex align-items-center">
      <Input id="oc-emoji-field" placeholder="Say something nice" className="inline-size-16" value={message} onChange={(e) => setMessage(e.target.value)} />
      {/* the panel closes itself after a pick */}
      <EmojiPicker groups={groups} onSelect={(emoji) => setMessage((m) => m + emoji)} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcEmojiPicker, OcInput } from "@birdycom/omniaui-vue";

const groups = [
  { label: "Smileys", emojis: ["😀", "😃", "😄", "😁", "😂", "🙂", "😉", "😍", "🤔", "😎", "😢", "😴", "😯", "🥳", "😤", "🤗"] },
  { label: "Gestures", emojis: ["👍", "👎", "👏", "🙌", "👋", "🙏", "✌️", "💪"] },
];
const message = ref("");
</script>

<template>
  <div class="gap-0.5 flex align-items-center">
    <OcInput id="oc-emoji-field" v-model="message" placeholder="Say something nice" class="oc-input--w-16" />
    <!-- the panel closes itself after a pick -->
    <OcEmojiPicker :groups="groups" @select="message += $event" />
  </div>
</template>
```

Blade:

```blade
{{-- target: the field the insert script from snippets/emoji-picker.html writes the emoji into --}}
<div class="gap-0.5 flex align-items-center">
    <x-oc::input id="oc-emoji-field" name="message" placeholder="Say something nice" class="oc-input--w-16" />
    <x-oc::emoji-picker id="oc-emoji-demo" target="#oc-emoji-field" :groups="[
        'Smileys' => ['😀', '😃', '😄', '😁', '😂', '🙂', '😉', '😍', '🤔', '😎', '😢', '😴', '😯', '🥳', '😤', '🤗'],
        'Gestures' => ['👍', '👎', '👏', '🙌', '👋', '🙏', '✌️', '💪'],
    ]" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MessageField extends Component
{
    public string $message = '';

    public function render()
    {
        return view('livewire.message-field');
    }
}

{{-- resources/views/livewire/message-field.blade.php --}}
<div>
    {{-- the insert script (snippets/emoji-picker.html) fires an input event, so wire:model picks up the emoji --}}
    <div class="gap-0.5 flex align-items-center">
        <x-oc::input id="oc-emoji-field" wire:model="message" placeholder="Say something nice" class="oc-input--w-16" />
        <x-oc::emoji-picker id="oc-emoji-demo" target="#oc-emoji-field" :groups="[
            'Smileys' => ['😀', '😃', '😄', '😁', '😂', '🙂', '😉', '😍', '🤔', '😎', '😢', '😴', '😯', '🥳', '😤', '🤗'],
            'Gestures' => ['👍', '👎', '👏', '🙌', '👋', '🙏', '✌️', '💪'],
        ]" />
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.5 flex align-items-center">
      <input class="oc-input oc-input--w-16" id="oc-emoji-field" placeholder="Say something nice">
      <button type="button" class="oc-emoji-picker__trigger" popovertarget="oc-emoji-demo" aria-label="Insert emoji"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 12a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8a8 8 0 0 0 8-8m2 0a10 10 0 0 1-10 10A10 10 0 0 1 2 12A10 10 0 0 1 12 2a10 10 0 0 1 10 10m-12-3.5c0 .8-.7 1.5-1.5 1.5S7 9.3 7 8.5S7.7 7 8.5 7s1.5.7 1.5 1.5m7 0c0 .8-.7 1.5-1.5 1.5S14 9.3 14 8.5S14.7 7 15.5 7s1.5.7 1.5 1.5m-5 9.73c-1.75 0-3.29-.73-4.19-1.81L9.23 14c.45.72 1.52 1.23 2.77 1.23s2.32-.51 2.77-1.23l1.42 1.42c-.9 1.08-2.44 1.81-4.19 1.81" /></svg></button>
    </div>
    <div class="oc-emoji-picker" id="oc-emoji-demo" popover="" data-oc-emoji-target="#oc-emoji-field" aria-label="Emoji">
      <p class="oc-emoji-picker__label">Smileys</p>
      <div class="oc-emoji-picker__grid">
        <button type="button" class="oc-emoji-picker__item">😀</button><button type="button" class="oc-emoji-picker__item">😃</button>
        <button type="button" class="oc-emoji-picker__item">😄</button><button type="button" class="oc-emoji-picker__item">😁</button>
        <button type="button" class="oc-emoji-picker__item">😂</button><button type="button" class="oc-emoji-picker__item">🙂</button>
        <button type="button" class="oc-emoji-picker__item">😉</button><button type="button" class="oc-emoji-picker__item">😍</button>
        <button type="button" class="oc-emoji-picker__item">🤔</button><button type="button" class="oc-emoji-picker__item">😎</button>
        <button type="button" class="oc-emoji-picker__item">😢</button><button type="button" class="oc-emoji-picker__item">😴</button>
        <button type="button" class="oc-emoji-picker__item">😯</button><button type="button" class="oc-emoji-picker__item">🥳</button>
        <button type="button" class="oc-emoji-picker__item">😤</button><button type="button" class="oc-emoji-picker__item">🤗</button>
      </div>
      <p class="oc-emoji-picker__label">Gestures</p>
      <div class="oc-emoji-picker__grid">
        <button type="button" class="oc-emoji-picker__item">👍</button><button type="button" class="oc-emoji-picker__item">👎</button>
        <button type="button" class="oc-emoji-picker__item">👏</button><button type="button" class="oc-emoji-picker__item">🙌</button>
        <button type="button" class="oc-emoji-picker__item">👋</button><button type="button" class="oc-emoji-picker__item">🙏</button>
        <button type="button" class="oc-emoji-picker__item">✌️</button><button type="button" class="oc-emoji-picker__item">💪</button>
      </div>
    </div>
    <script>
    document.addEventListener("click", (e) => {
      const item = e.target.closest(".oc-emoji-picker__item");
      const picker = item?.closest(".oc-emoji-picker");
      const field = picker?.dataset.ocEmojiTarget && document.querySelector(picker.dataset.ocEmojiTarget);
      if (!field) return;
      field.setRangeText(item.textContent, field.selectionStart ?? field.value.length, field.selectionEnd ?? field.value.length, "end");
      field.dispatchEvent(new Event("input", { bubbles: true }));
      picker.hidePopover?.();
      field.focus();
    });
    </script>
    """
}
```

### Inline panel

`.oc-emoji-picker--inline` without the `popover` attribute: the same grid, always visible (a reaction bar, a settings field).

#### Inline panel

HTML:

```html
<div class="oc-emoji-picker oc-emoji-picker--inline" role="group" aria-label="React with an emoji">
  <div class="oc-emoji-picker__grid">
    <button type="button" class="oc-emoji-picker__item">👍</button><button type="button" class="oc-emoji-picker__item">❤️</button>
    <button type="button" class="oc-emoji-picker__item">😂</button><button type="button" class="oc-emoji-picker__item">😯</button>
    <button type="button" class="oc-emoji-picker__item">😢</button><button type="button" class="oc-emoji-picker__item">🎉</button>
    <button type="button" class="oc-emoji-picker__item">🔥</button><button type="button" class="oc-emoji-picker__item">👀</button>
  </div>
</div>
```

React:

```tsx
import { EmojiPicker } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <EmojiPicker
      inline
      aria-label="React with an emoji"
      groups={[{ emojis: ["👍", "❤️", "😂", "😯", "😢", "🎉", "🔥", "👀"] }]}
      onSelect={(emoji) => console.log("reaction", emoji)}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcEmojiPicker } from "@birdycom/omniaui-vue";

const react = (emoji: string) => console.log("reaction", emoji);
</script>

<template>
  <OcEmojiPicker inline label="React with an emoji" :groups="[{ emojis: ['👍', '❤️', '😂', '😯', '😢', '🎉', '🔥', '👀'] }]" @select="react" />
</template>
```

Blade:

```blade
{{-- a list without a string key: one grid without a group label --}}
<x-oc::emoji-picker inline label="React with an emoji" :groups="[['👍', '❤️', '😂', '😯', '😢', '🎉', '🔥', '👀']]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class EmojiPickerInlinePanel extends Component
{
    public function render()
    {
        return view('livewire.emoji-picker-inline-panel');
    }
}

{{-- resources/views/livewire/emoji-picker-inline-panel.blade.php --}}
<div>
    {{-- a list without a string key: one grid without a group label --}}
    <x-oc::emoji-picker inline label="React with an emoji" :groups="[['👍', '❤️', '😂', '😯', '😢', '🎉', '🔥', '👀']]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-emoji-picker oc-emoji-picker--inline" role="group" aria-label="React with an emoji">
      <div class="oc-emoji-picker__grid">
        <button type="button" class="oc-emoji-picker__item">👍</button><button type="button" class="oc-emoji-picker__item">❤️</button>
        <button type="button" class="oc-emoji-picker__item">😂</button><button type="button" class="oc-emoji-picker__item">😯</button>
        <button type="button" class="oc-emoji-picker__item">😢</button><button type="button" class="oc-emoji-picker__item">🎉</button>
        <button type="button" class="oc-emoji-picker__item">🔥</button><button type="button" class="oc-emoji-picker__item">👀</button>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-emoji-picker.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-emoji-picker__trigger` | Round smiley button with `popovertarget` |
| `.oc-emoji-picker[popover]` | Floating panel; `--inline` for an always-visible panel |
| `.oc-emoji-picker__label` | Sticky group label |
| `.oc-emoji-picker__grid` | 8-column grid |
| `.oc-emoji-picker__item` | One emoji button |
| `data-oc-emoji-target` | Optional: selector of the field the script writes to |

### How it works

- **Popover**: the trigger has`popovertarget`; the panel has`popover`. That gives open / close,Escand light dismiss without a script.
- **Position**: the trigger is the implicit anchor,`position-area: block-start span-inline-end`puts the panel above it and`position-try-fallbacks`flips it when there is no room. Browsers without anchor positioning center the popover.
- **Inserting**text is script work: the optional handler uses`setRangeText()`at the cursor and fires an`input`event, so framework bindings see the change.
- The groups have sticky labels while the panel scrolls.

### Accessibility and keyboard

- Every emoji is a real`<button>`:Tabwalks the grid,Enter/Spacepicks. Screen readers announce the emoji name ("thumbs up").
- The trigger needs an`aria-label`("Insert emoji"); the panel an`aria-label`too.
- The open animation and hover scale only run under`prefers-reduced-motion: no-preference`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { EmojiPicker } from "@birdycom/omniaui-react";
<EmojiPicker />
<!-- Vue -->
import { OcEmojiPicker } from "@birdycom/omniaui-vue";
<OcEmojiPicker />
<!-- Laravel Blade -->
<x-oc::emoji-picker />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/emoji-picker.json` (also in the npm package).

### React

#### `<EmojiPicker>`

`.oc-emoji-picker`: popover grid of emoji buttons, anchored to its trigger.

| Prop | Type | Description |
| --- | --- | --- |
| `groups` | `EmojiGroup[]` |  |
| `onSelect` | `(emoji: string) => void` | Called with the picked emoji. |
| `inline` | `boolean` | Always-visible panel without trigger / popover. |
| `trigger` | `ReactNode` | Trigger content (default: a smiley webicon) and its accessible name. |
| `triggerLabel` | `string` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onSelect">`.

### Vue

#### `<OcEmojiPicker>`

Emoji picker on the popover attribute (same markup as snippets/emoji-picker.html). Props: groups ({ label?, emojis[] }[]), inline (always visible, no popover), triggerLabel, label. Emits: select(emoji) and then closes the popover. Slot: trigger (button content, default a smiley webicon). Classes: .oc-emoji-picker(--inline), __trigger, __label, __grid, __item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `groups` | `{ label?: string; emojis: string[] }[]` | `() => [ { label: 'Smileys', emojis: ['😀', '😃', '😄', '😁', '😂', '🙂', '😉', '😍', '🤔', '😎', '😢', '😴', '😯', '🥳', '😤', '🤗'] }, { label: 'Gestures', emojis: ['👍', '👎', '👏', '🙌', '👋', '🙏', '✌️', '💪'] }, { label: 'Objects', emojis: ['❤️', '⭐', '🔥', '🎉', '✅', '🚀', '💡', '☕'] }, ]` |  |
| `inline` | `boolean` | — |  |
| `triggerLabel` | `string` | `'Insert emoji'` |  |
| `label` | `string` | `'Emoji'` |  |

| Event | Arguments |
| --- | --- |
| `select` | emoji: string |

| Slot |
| --- |
| `trigger` |

### Blade

#### `<x-oc::emoji-picker>`

| Prop | Default |
| --- | --- |
| `id` | `null` |
| `target` | `null` |
| `groups` | `null` |
| `inline` | `false` |
| `triggerLabel` | `'Insert emoji'` |
| `label` | `'Emoji'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`position-try-fallbacks`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-fallbacks) | ✓ 128 | ✓ 128 | ✓ 147 | ✓ 26 | ✓ 114 | ✓ 128 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 85 |
| [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 24.0 | ✓ 78 |

Notes:

- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API), [MDN: setRangeText()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/setRangeText).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-emoji-picker.css` | Styles |
| `packages/ui/snippets/emoji-picker.html` | Markup + optional script |
| `packages/react/src/components/EmojiPicker.tsx` · `packages/vue/src/components/OcEmojiPicker.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/emoji-picker.blade.php` | `<x-oc::emoji-picker>` |
