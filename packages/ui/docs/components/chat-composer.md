# Chat composer

Source: https://omniaui.eu/ui/components/chat-composer (version 0.19.11)

The message box of a chat: a textarea that grows while you type, a row of tool buttons and a round send button, all in one rounded frame with a focus ring. The send button dims itself while the field is empty, with CSS only. Add an [Emoji picker](./emoji-picker.md) to the tools. [All components](../components.md).

## Examples

Type a few lines: the field grows up to 10rem, then scrolls. The send button wakes up as soon as there is text.

Type a few lines, then press the send button: in this preview sending only empties the field.

#### Chat composer

HTML:

```html
<form class="oc-chat-composer max-inline-size-lg" action="/messages" method="post">
  <label class="oc-visually-hidden" for="oc-chat-input">Message</label>
  <textarea class="oc-chat-composer__input" id="oc-chat-input" name="message" rows="1" placeholder="Write a message…" required></textarea>
  <div class="oc-chat-composer__bar">
    <div class="oc-chat-composer__tools">
      <button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 6v11.5a4 4 0 0 1-4 4a4 4 0 0 1-4-4V5a2.5 2.5 0 0 1 2.5-2.5A2.5 2.5 0 0 1 13.5 5v10.5a1 1 0 0 1-1 1a1 1 0 0 1-1-1V6H10v9.5a2.5 2.5 0 0 0 2.5 2.5a2.5 2.5 0 0 0 2.5-2.5V5a4 4 0 0 0-4-4a4 4 0 0 0-4 4v12.5a5.5 5.5 0 0 0 5.5 5.5a5.5 5.5 0 0 0 5.5-5.5V6z"/></svg></button>
      <button type="button" class="oc-chat-composer__tool" aria-label="Mention someone">@</button>
      <button type="button" class="oc-chat-composer__tool" aria-label="Insert emoji"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 12a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8a8 8 0 0 0 8-8m2 0a10 10 0 0 1-10 10A10 10 0 0 1 2 12A10 10 0 0 1 12 2a10 10 0 0 1 10 10m-12-3.5c0 .8-.7 1.5-1.5 1.5S7 9.3 7 8.5S7.7 7 8.5 7s1.5.7 1.5 1.5m7 0c0 .8-.7 1.5-1.5 1.5S14 9.3 14 8.5S14.7 7 15.5 7s1.5.7 1.5 1.5m-5 9.73c-1.75 0-3.29-.73-4.19-1.81L9.23 14c.45.72 1.52 1.23 2.77 1.23s2.32-.51 2.77-1.23l1.42 1.42c-.9 1.08-2.44 1.81-4.19 1.81"/></svg></button>
    </div>
    <span class="oc-chat-composer__hint">Enter for a new line</span>
    <button type="submit" class="oc-chat-composer__send" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z"/></svg></button>
  </div>
</form>
```

React:

```tsx
<ChatComposer
  label="Message"
  placeholder="Write a message…"
  sendOnEnter={false}
  hint="Enter for a new line"
  onSend={(text) => send(text)}
  tools={<>
    <button type="button" className="oc-chat-composer__tool max-inline-size-lg" aria-label="Attach a file"><Webicon name="mdi:paperclip" bare /></button>
    <button type="button" className="oc-chat-composer__tool" aria-label="Mention someone">@</button>
    <button type="button" className="oc-chat-composer__tool" aria-label="Insert emoji"><Webicon name="mdi:emoticon-outline" bare /></button>
  </>}
/>
```

Vue:

```vue
<OcChatComposer class="max-inline-size-lg" label="Message" placeholder="Write a message…" :send-on-enter="false"
  hint="Enter for a new line" @send="send">
  <template #tools>
    <button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><OcWebicon name="mdi:paperclip" bare /></button>
    <button type="button" class="oc-chat-composer__tool" aria-label="Mention someone">@</button>
    <button type="button" class="oc-chat-composer__tool" aria-label="Insert emoji"><OcWebicon name="mdi:emoticon-outline" bare /></button>
  </template>
</OcChatComposer>
```

Blade:

```blade
<x-oc::chat-composer action="/messages" name="message" hint="Enter for a new line" class="max-inline-size-lg">
    @csrf
    <x-slot:tools>
        <button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><x-oc::webicon name="mdi:paperclip" bare /></button>
        <button type="button" class="oc-chat-composer__tool" aria-label="Mention someone">@</button>
        <button type="button" class="oc-chat-composer__tool" aria-label="Insert emoji"><x-oc::webicon name="mdi:emoticon-outline" bare /></button>
    </x-slot:tools>
</x-oc::chat-composer>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ChatBox extends Component
{
    /** @var list<string> */
    public array $messages = [];

    public function send(string $text): void
    {
        $text = trim($text);
        if ($text !== '') {
            $this->messages[] = $text;
        }
    }

    public function render()
    {
        return view('livewire.chat-box');
    }
}

{{-- resources/views/livewire/chat-box.blade.php --}}
<div>
    @foreach ($messages as $message)
        <p wire:key="message-{{ $loop->index }}">{{ $message }}</p>
    @endforeach
    {{-- the composer is a plain form: hand the text to send() and clear the field --}}
    <x-oc::chat-composer hint="Enter for a new line" class="max-inline-size-lg"
        x-data x-on:submit.prevent="$wire.send($el.elements.message.value); $el.reset()">
        <x-slot:tools>
            <button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><x-oc::webicon name="mdi:paperclip" bare /></button>
            <button type="button" class="oc-chat-composer__tool" aria-label="Mention someone">@</button>
            <button type="button" class="oc-chat-composer__tool" aria-label="Insert emoji"><x-oc::webicon name="mdi:emoticon-outline" bare /></button>
        </x-slot:tools>
    </x-oc::chat-composer>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <form class="oc-chat-composer max-inline-size-lg" action="/messages" method="post">
      <label class="oc-visually-hidden" for="oc-chat-input">Message</label>
      <textarea class="oc-chat-composer__input" id="oc-chat-input" name="message" rows="1" placeholder="Write a message…" required></textarea>
      <div class="oc-chat-composer__bar">
        <div class="oc-chat-composer__tools">
          <button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 6v11.5a4 4 0 0 1-4 4a4 4 0 0 1-4-4V5a2.5 2.5 0 0 1 2.5-2.5A2.5 2.5 0 0 1 13.5 5v10.5a1 1 0 0 1-1 1a1 1 0 0 1-1-1V6H10v9.5a2.5 2.5 0 0 0 2.5 2.5a2.5 2.5 0 0 0 2.5-2.5V5a4 4 0 0 0-4-4a4 4 0 0 0-4 4v12.5a5.5 5.5 0 0 0 5.5 5.5a5.5 5.5 0 0 0 5.5-5.5V6z"/></svg></button>
          <button type="button" class="oc-chat-composer__tool" aria-label="Mention someone">@</button>
          <button type="button" class="oc-chat-composer__tool" aria-label="Insert emoji"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 12a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8a8 8 0 0 0 8-8m2 0a10 10 0 0 1-10 10A10 10 0 0 1 2 12A10 10 0 0 1 12 2a10 10 0 0 1 10 10m-12-3.5c0 .8-.7 1.5-1.5 1.5S7 9.3 7 8.5S7.7 7 8.5 7s1.5.7 1.5 1.5m7 0c0 .8-.7 1.5-1.5 1.5S14 9.3 14 8.5S14.7 7 15.5 7s1.5.7 1.5 1.5m-5 9.73c-1.75 0-3.29-.73-4.19-1.81L9.23 14c.45.72 1.52 1.23 2.77 1.23s2.32-.51 2.77-1.23l1.42 1.42c-.9 1.08-2.44 1.81-4.19 1.81"/></svg></button>
        </div>
        <span class="oc-chat-composer__hint">Enter for a new line</span>
        <button type="submit" class="oc-chat-composer__send" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z"/></svg></button>
      </div>
    </form>
    """
}
```

### Inline row

`.oc-chat-composer--inline` puts tools, field and send on one line, for a narrow chat panel. Same markup, the bar becomes `display: contents`.

#### Inline row

HTML:

```html
<form class="oc-chat-composer oc-chat-composer--inline max-inline-size-sm" action="/messages" method="post">
  <label class="oc-visually-hidden" for="oc-chat-inline">Reply</label>
  <textarea class="oc-chat-composer__input" id="oc-chat-inline" rows="1" placeholder="Reply…" required></textarea>
  <div class="oc-chat-composer__bar">
    <div class="oc-chat-composer__tools"><button type="button" class="oc-chat-composer__tool" aria-label="Add">+</button></div>
    <button type="submit" class="oc-chat-composer__send" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z"/></svg></button>
  </div>
</form>
```

React:

```tsx
<ChatComposer inline label="Reply" placeholder="Reply…" onSend={(text) => reply(text)}
  tools={<button type="button" className="oc-chat-composer__tool max-inline-size-sm" aria-label="Add">+</button>} />
```

Vue:

```vue
<OcChatComposer inline class="max-inline-size-sm" label="Reply" placeholder="Reply…" @send="reply">
  <template #tools><button type="button" class="oc-chat-composer__tool" aria-label="Add">+</button></template>
</OcChatComposer>
```

Blade:

```blade
<x-oc::chat-composer inline action="/messages" name="reply" label="Reply" placeholder="Reply…" class="max-inline-size-sm">
    @csrf
    <x-slot:tools><button type="button" class="oc-chat-composer__tool" aria-label="Add">+</button></x-slot:tools>
</x-oc::chat-composer>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class QuickReply extends Component
{
    public ?string $lastReply = null;

    public function reply(string $text): void
    {
        $this->lastReply = trim($text) ?: null;
    }

    public function render()
    {
        return view('livewire.quick-reply');
    }
}

{{-- resources/views/livewire/quick-reply.blade.php --}}
<div>
    <x-oc::chat-composer inline name="reply" label="Reply" placeholder="Reply…" class="max-inline-size-sm"
        x-data x-on:submit.prevent="$wire.reply($el.elements.reply.value); $el.reset()">
        <x-slot:tools><button type="button" class="oc-chat-composer__tool" aria-label="Add">+</button></x-slot:tools>
    </x-oc::chat-composer>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <form class="oc-chat-composer oc-chat-composer--inline max-inline-size-sm" action="/messages" method="post">
      <label class="oc-visually-hidden" for="oc-chat-inline">Reply</label>
      <textarea class="oc-chat-composer__input" id="oc-chat-inline" rows="1" placeholder="Reply…" required></textarea>
      <div class="oc-chat-composer__bar">
        <div class="oc-chat-composer__tools"><button type="button" class="oc-chat-composer__tool" aria-label="Add">+</button></div>
        <button type="submit" class="oc-chat-composer__send" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z"/></svg></button>
      </div>
    </form>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-chat-composer.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class | Description |
| --- | --- |
| `.oc-chat-composer` | Frame (usually a `<form>`); `--inline` |
| `.oc-chat-composer__input` | Frameless growing textarea |
| `.oc-chat-composer__bar` | Toolbar row |
| `.oc-chat-composer__tools / __tool` | Round icon buttons |
| `.oc-chat-composer__hint` | Small hint or counter |
| `.oc-chat-composer__send` | Round primary send button; dimmed while empty |

### How it works

- **Growing field**:`field-sizing: content`with a`max-block-size`. Browsers without it keep the`rows`height and scroll.
- **Empty state**:`.oc-chat-composer:has(.oc-chat-composer__input:placeholder-shown)`dims the send button. This needs a`placeholder`.`required`on the textarea stops an empty submit by keyboard.
- **Focus**:`:focus-within`draws the ring on the whole frame, not on the bare textarea.
- **Enter to send**is app logic: listen forEnterwithoutShiftand call`form.requestSubmit()`.

### Accessibility and keyboard

- Give the textarea a label;`.oc-visually-hidden`keeps it for screen readers only.
- Icon buttons need an`aria-label`("Attach a file", "Send").
- The send button is a real`type="submit"`button, so the form also works without script.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ChatComposer } from "@birdycom/omniaui-react";
<ChatComposer />
<!-- Vue -->
import { OcChatComposer } from "@birdycom/omniaui-vue";
<OcChatComposer />
<!-- Laravel Blade -->
<x-oc::chat-composer />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/chat-composer.json` (also in the npm package).

### React

#### `<ChatComposer>`

`form.oc-chat-composer`: growing textarea + toolbar + send button.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onValueChange` | `(value: string) => void` |  |
| `onSend` | `(text: string) => void` | Called with the trimmed text on submit; the field is cleared afterwards. |
| `placeholder` | `string` |  |
| `label` | `string` | Accessible label of the field (visually hidden). |
| `tools` | `ReactNode` | Tool buttons (`.oc-chat-composer__tool`), e.g. attach or an EmojiPicker. |
| `hint` | `ReactNode` |  |
| `inline` | `boolean` |  |
| `sendOnEnter` | `boolean` | Enter sends, Shift+Enter adds a new line. Default true. |
| `disabled` | `boolean` |  |

Also accepts the attributes of `Omit<FormHTMLAttributes<HTMLFormElement>, "onChange">`.

### Vue

#### `<OcChatComposer>`

Chat composer (same markup as snippets/chat-composer.html). v-model = text. Emits send(text) on submit (then clears the field). Enter sends, Shift+Enter adds a line (sendOnEnter, default true). Props: placeholder, label, hint, inline, disabled. Slot: tools (.oc-chat-composer__tool buttons). Classes: .oc-chat-composer(--inline), __input, __bar, __tools, __tool, __hint, __send

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `'Write a message…'` |  |
| `label` | `string` | `'Message'` |  |
| `hint` | `string` | — |  |
| `inline` | `boolean` | — |  |
| `sendOnEnter` | `boolean` | `true` |  |
| `disabled` | `boolean` | — |  |
| `action` | `string` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `''` |

| Event | Arguments |
| --- | --- |
| `send` | text: string |

| Slot |
| --- |
| `tools` |

### Blade

#### `<x-oc::chat-composer>`

| Prop | Default |
| --- | --- |
| `action` | `'#'` |
| `method` | `'post'` |
| `name` | `'message'` |
| `id` | `null` |
| `placeholder` | `'Write a message…'` |
| `label` | `'Message'` |
| `hint` | `null` |
| `inline` | `false` |
| `disabled` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`field-sizing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/field-sizing) | ✓ 123 | ✓ 123 | ✓ 152 | ✓ 26.2 | ✓ 109 | ✓ 123 | ✓ 152 | ✓ 26.2 | ✓ 27.0 | ✓ 82 |
| [`::placeholder-shown`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:placeholder-shown) | ✓ 47 | ✓ 79 | ✓ 51 | ✓ 9 | ✓ 34 | ✓ 47 | ✓ 51 | ✓ 9 | ✓ 5.0 | ✓ 34 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::focus-within`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-within) | ✓ 60 | ✓ 79 | ✓ 52 | ✓ 10.1 | ✓ 47 | ✓ 60 | ✓ 52 | ✓ 10.3 | ✓ 8.0 | ✓ 44 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: field-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing), [MDN: :placeholder-shown](https://developer.mozilla.org/en-US/docs/Web/CSS/:placeholder-shown).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-chat-composer.css` | Styles |
| `packages/ui/snippets/chat-composer.html` | Markup |
| `packages/react/src/components/ChatComposer.tsx` · `packages/vue/src/components/OcChatComposer.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/chat-composer.blade.php` | `<x-oc::chat-composer>` |
