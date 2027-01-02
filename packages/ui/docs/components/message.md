# Message

Source: https://omniaui.eu/ui/components/message (version 0.19.10)

One chat bubble: incoming on the left with the avatar, outgoing on the right in the primary tint. It carries the sender name, the time, a "Read" receipt, a reply quote, attachments, and actions that appear on hover or keyboard focus. Consecutive messages of one sender group by themselves with `:has()`, and a date divider or system line separates the days. Install with `npx omniaui add message`. [All components](../components.md).

## Example

Hover or tab to your own message to see the reply and delete actions. The second message of Lisa has no name and passes its avatar on, because it carries `--continued`. Put the list in a [message thread](./message-thread.md) for a scrolling conversation.

### Message

Incoming bubbles on the left, your own on the right, with time, read status and a quoted message. Hover a bubble for its actions. In an app the quote is a link to the original message (`href="#message-id"`); here it has no link, so the docs page does not jump.

#### Message

HTML:

```html
<div class="oc-message-list max-inline-size-xl" role="log" aria-label="Conversation with Customer 1">
  <div class="oc-message-divider"><span>Tuesday 14 October</span></div>

  <article class="oc-message" aria-label="Customer 1, 09:12">
    <span class="oc-avatar oc-message__avatar">C1</span>
    <div class="oc-message__bubble">
      <p class="oc-message__sender">Customer 1</p>
      <div class="oc-message__text"><p>Morning Tom! The worktop supplier sent two samples for Project 1.</p></div>
      <p class="oc-message__meta"><time datetime="2026-10-14T09:12">09:12</time></p>
    </div>
  </article>
  <article class="oc-message oc-message--continued" id="oc-message-demo-question" aria-label="Customer 1, 09:13">
    <span class="oc-avatar oc-message__avatar">C1</span>
    <div class="oc-message__bubble">
      <div class="oc-message__text">
        <p>Which finish should we order?</p>
        <ul><li><strong>Calacatta</strong> matt, 20 mm</li><li><strong>Nero Marquina</strong> polished, 12 mm</li></ul>
        <p>Details are on the <a href="#supplier-sheet">supplier sheet</a>.</p>
      </div>
      <p class="oc-message__meta"><time datetime="2026-10-14T09:13">09:13</time></p>
    </div>
  </article>

  <article class="oc-message oc-message--out" aria-label="You, 09:20">
    <span class="oc-avatar oc-message__avatar">C6</span>
    <div class="oc-message__bubble">
      <a class="oc-message__quote" tabindex="0"><strong>Customer 1</strong><span>Which finish should we order? Calacatta matt, 20 mm or Nero Marquina polished, 12 mm</span></a>
      <div class="oc-message__text"><p>Calacatta matt. The client wants the lighter look next to the oak fronts.</p></div>
      <p class="oc-message__meta"><time datetime="2026-10-14T09:20">09:20</time><span class="oc-message__status oc-message__status--read"><svg data-icon="mdi:check-all" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.41 13.41L6 19l1.41-1.42L1.83 12m20.41-6.42L11.66 16.17L7.5 12l-1.43 1.41L11.66 19l12-12M18 7l-1.41-1.42l-6.35 6.35l1.42 1.41z" /></svg>Read</span></p>
    </div>
    <div class="oc-message__actions">
      <button type="button" class="oc-message__action" aria-label="Reply to this message"><svg data-icon="mdi:reply-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 9.8v.9l1.7.3c2.6.4 4.5 1.4 5.9 2.7c-1.7-.5-3.5-.8-5.6-.8H8v1.3L5.8 12zM10 5l-7 7l7 7v-4.1c5 0 8.5 1.6 11 5.1c-1-5-4-10-11-11" /></svg></button>
      <button type="button" class="oc-message__action oc-message__action--destructive" aria-label="Delete this message"><svg data-icon="mdi:trash-can-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button>
    </div>
  </article>

  <div class="oc-message-divider oc-message-divider--system" role="note"><span>Customer 1 marked this question as answered</span></div>
</div>
```

React:

```tsx
<MessageList aria-label="Conversation with Customer 1" className="max-inline-size-xl">
  <MessageDivider>Tuesday 14 October</MessageDivider>

  <Message sender="Customer 1" avatar="C1" time="09:12" datetime="2026-10-14T09:12" label="Customer 1, 09:12"
    text="Morning Tom! The worktop supplier sent two samples for Project 1." />
  <Message continued id="question" sender="Customer 1" avatar="C1" time="09:13" datetime="2026-10-14T09:13" label="Customer 1, 09:13"
    text={<>
      <p>Which finish should we order?</p>
      <ul><li><strong>Calacatta</strong> matt, 20 mm</li><li><strong>Nero Marquina</strong> polished, 12 mm</li></ul>
      <p>Details are on the <a href="#supplier-sheet">supplier sheet</a>.</p>
    </>} />

  <Message direction="out" avatar="C6" time="09:20" datetime="2026-10-14T09:20" label="You, 09:20" status="read" statusIcon
    quote={{ href: "#question", sender: "Customer 1", text: "Which finish should we order? Calacatta matt, 20 mm or Nero Marquina polished, 12 mm" }}
    text="Calacatta matt. The client wants the lighter look next to the oak fronts."
    actions={[
      { name: "reply", label: "Reply to this message", icon: "reply" },
      { name: "delete", label: "Delete this message", icon: "delete", destructive: true },
    ]}
    onAction={(name) => (name === "reply" ? reply() : remove())} />

  <MessageDivider system>Customer 1 marked this question as answered</MessageDivider>
</MessageList>
```

Vue:

```vue
<script setup lang="ts">
import { OcMessageList } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ reply: []; remove: [] }>()
const items = [
  { divider: 'Tuesday 14 October' },
  { sender: 'Customer 1', avatar: 'C1', time: '09:12', datetime: '2026-10-14T09:12', label: 'Customer 1, 09:12', text: 'Morning Tom! The worktop supplier sent two samples for Project 1.' },
  {
    sender: 'Customer 1', avatar: 'C1', time: '09:13', datetime: '2026-10-14T09:13', label: 'Customer 1, 09:13', continued: true, id: 'question',
    html: '<p>Which finish should we order?</p><ul><li><strong>Calacatta</strong> matt, 20 mm</li><li><strong>Nero Marquina</strong> polished, 12 mm</li></ul><p>Details are on the <a href="#supplier-sheet">supplier sheet</a>.</p>',
  },
  {
    direction: 'out' as const, avatar: 'C6', time: '09:20', datetime: '2026-10-14T09:20', label: 'You, 09:20', status: 'read' as const, statusIcon: true,
    quote: { href: '#question', sender: 'Customer 1', text: 'Which finish should we order? Calacatta matt, 20 mm or Nero Marquina polished, 12 mm' },
    text: 'Calacatta matt. The client wants the lighter look next to the oak fronts.',
    actions: [
      { name: 'reply', label: 'Reply to this message', icon: 'reply' as const },
      { name: 'delete', label: 'Delete this message', icon: 'delete' as const, destructive: true },
    ],
  },
  { divider: 'Customer 1 marked this question as answered', system: true },
]
</script>

<template>
  <OcMessageList label="Conversation with Customer 1" class="max-inline-size-xl" :items="items"
    @action="(name: string) => (name === 'reply' ? emit('reply') : emit('remove'))" />
</template>
```

Blade:

```blade
<x-oc::message.list label="Conversation with Customer 1" class="max-inline-size-xl">
    <x-oc::message.divider>Tuesday 14 October</x-oc::message.divider>

    <x-oc::message sender="Customer 1" avatar="C1" time="09:12" datetime="2026-10-14T09:12" label="Customer 1, 09:12"
        text="Morning Tom! The worktop supplier sent two samples for Project 1." />
    <x-oc::message continued id="question" sender="Customer 1" avatar="C1" time="09:13" datetime="2026-10-14T09:13" label="Customer 1, 09:13">
        <p>Which finish should we order?</p>
        <ul><li><strong>Calacatta</strong> matt, 20 mm</li><li><strong>Nero Marquina</strong> polished, 12 mm</li></ul>
        <p>Details are on the <a href="#supplier-sheet">supplier sheet</a>.</p>
    </x-oc::message>

    <x-oc::message direction="out" avatar="C6" time="09:20" datetime="2026-10-14T09:20" label="You, 09:20" status="read" status-icon
        :quote="['href' => '#question', 'sender' => 'Customer 1', 'text' => 'Which finish should we order? Calacatta matt, 20 mm or Nero Marquina polished, 12 mm']"
        text="Calacatta matt. The client wants the lighter look next to the oak fronts."
        :actions="[
            ['name' => 'reply', 'label' => 'Reply to this message', 'icon' => 'reply'],
            ['name' => 'delete', 'label' => 'Delete this message', 'icon' => 'delete', 'destructive' => true],
        ]" />

    <x-oc::message.divider system>Customer 1 marked this question as answered</x-oc::message.divider>
</x-oc::message.list>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Conversation extends Component
{
    /** @var list<array<string, mixed>> */
    public array $messages = [
        ['sender' => 'Customer 1', 'avatar' => 'C1', 'time' => '09:12', 'datetime' => '2026-10-14T09:12', 'text' => 'Morning Tom! The worktop supplier sent two samples for Project 1.'],
        ['sender' => 'Customer 1', 'avatar' => 'C1', 'time' => '09:13', 'datetime' => '2026-10-14T09:13', 'text' => 'Which finish should we order? Calacatta matt, 20 mm or Nero Marquina polished, 12 mm', 'continued' => true],
        ['direction' => 'out', 'avatar' => 'C6', 'time' => '09:20', 'datetime' => '2026-10-14T09:20', 'status' => 'read', 'statusIcon' => true, 'text' => 'Calacatta matt. The client wants the lighter look next to the oak fronts.'],
    ];

    public string $reply = '';

    /** Index of the message the reply quotes, or null. */
    public ?int $quoting = null;

    public function send(): void
    {
        $this->validate(['reply' => 'required|string|max:2000']);
        $quoted = $this->quoting !== null ? $this->messages[$this->quoting] ?? null : null;
        $this->messages[] = array_filter([
            'direction' => 'out', 'avatar' => 'C6', 'time' => now()->format('H:i'), 'datetime' => now()->toIso8601String(), 'status' => 'sent', 'text' => $this->reply,
            'quote' => $quoted ? ['sender' => $quoted['sender'] ?? 'You', 'text' => $quoted['text']] : null,
        ]);
        $this->reset('reply', 'quoting');
    }

    /** Message action "Reply": the next message quotes this one. */
    public function quote(int $index): void
    {
        $this->quoting = $index;
    }

    /** Message action "Delete". */
    public function remove(int $index): void
    {
        unset($this->messages[$index]);
        $this->messages = array_values($this->messages);
        $this->quoting = null;
    }

    public function render()
    {
        return view('livewire.conversation');
    }
}

{{-- resources/views/livewire/conversation.blade.php --}}
<div class="max-inline-size-xl">
    <x-oc::message.list label="Conversation with Customer 1">
        <x-oc::message.divider>Tuesday 14 October</x-oc::message.divider>
        @foreach ($messages as $i => $message)
            {{-- 'wire' on an action becomes wire:click on its button --}}
            <x-oc::message wire:key="message-{{ $i }}" :label="($message['sender'] ?? 'You').', '.$message['time']"
                :direction="$message['direction'] ?? 'in'" :sender="$message['sender'] ?? null" :avatar="$message['avatar']"
                :time="$message['time']" :datetime="$message['datetime']" :status="$message['status'] ?? null"
                :status-icon="$message['statusIcon'] ?? false" :continued="$message['continued'] ?? false"
                :quote="$message['quote'] ?? null" :text="$message['text']"
                :actions="array_values(array_filter([
                    ['name' => 'reply', 'label' => 'Reply to this message', 'icon' => 'reply', 'wire' => 'quote('.$i.')'],
                    ($message['direction'] ?? 'in') === 'out' ? ['name' => 'delete', 'label' => 'Delete this message', 'icon' => 'delete', 'destructive' => true, 'wire' => 'remove('.$i.')'] : null,
                ]))" />
        @endforeach
    </x-oc::message.list>
    <form wire:submit="send" class="mt-1 gap-0.5 flex">
        <x-oc::wire.input model="reply" aria-label="Reply" :placeholder="$quoting !== null ? 'Write a reply to the quoted message' : 'Write a reply'" />
        <x-oc::button type="submit">Send</x-oc::button>
    </form>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-message-list max-inline-size-xl" role="log" aria-label="Conversation with Customer 1">
      <div class="oc-message-divider"><span>Tuesday 14 October</span></div>

      <article class="oc-message" aria-label="Customer 1, 09:12">
        <span class="oc-avatar oc-message__avatar">C1</span>
        <div class="oc-message__bubble">
          <p class="oc-message__sender">Customer 1</p>
          <div class="oc-message__text"><p>Morning Tom! The worktop supplier sent two samples for Project 1.</p></div>
          <p class="oc-message__meta"><time datetime="2026-10-14T09:12">09:12</time></p>
        </div>
      </article>
      <article class="oc-message oc-message--continued" id="oc-message-demo-question" aria-label="Customer 1, 09:13">
        <span class="oc-avatar oc-message__avatar">C1</span>
        <div class="oc-message__bubble">
          <div class="oc-message__text">
            <p>Which finish should we order?</p>
            <ul><li><strong>Calacatta</strong> matt, 20 mm</li><li><strong>Nero Marquina</strong> polished, 12 mm</li></ul>
            <p>Details are on the <a href="#supplier-sheet">supplier sheet</a>.</p>
          </div>
          <p class="oc-message__meta"><time datetime="2026-10-14T09:13">09:13</time></p>
        </div>
      </article>

      <article class="oc-message oc-message--out" aria-label="You, 09:20">
        <span class="oc-avatar oc-message__avatar">C6</span>
        <div class="oc-message__bubble">
          <a class="oc-message__quote" tabindex="0"><strong>Customer 1</strong><span>Which finish should we order? Calacatta matt, 20 mm or Nero Marquina polished, 12 mm</span></a>
          <div class="oc-message__text"><p>Calacatta matt. The client wants the lighter look next to the oak fronts.</p></div>
          <p class="oc-message__meta"><time datetime="2026-10-14T09:20">09:20</time><span class="oc-message__status oc-message__status--read"><svg data-icon="mdi:check-all" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.41 13.41L6 19l1.41-1.42L1.83 12m20.41-6.42L11.66 16.17L7.5 12l-1.43 1.41L11.66 19l12-12M18 7l-1.41-1.42l-6.35 6.35l1.42 1.41z" /></svg>Read</span></p>
        </div>
        <div class="oc-message__actions">
          <button type="button" class="oc-message__action" aria-label="Reply to this message"><svg data-icon="mdi:reply-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 9.8v.9l1.7.3c2.6.4 4.5 1.4 5.9 2.7c-1.7-.5-3.5-.8-5.6-.8H8v1.3L5.8 12zM10 5l-7 7l7 7v-4.1c5 0 8.5 1.6 11 5.1c-1-5-4-10-11-11" /></svg></button>
          <button type="button" class="oc-message__action oc-message__action--destructive" aria-label="Delete this message"><svg data-icon="mdi:trash-can-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button>
        </div>
      </article>

      <div class="oc-message-divider oc-message-divider--system" role="note"><span>Customer 1 marked this question as answered</span></div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-message.css`. Colors are Omnia theme tokens only.

| Class / attribute | Description |
| --- | --- |
| `.oc-message-list` | Column of messages; `--oc-message-in` / `--oc-message-out` set the bubble colors |
| `article.oc-message` | One row: avatar, bubble, actions; `--out` mirrors it and tints the bubble |
| `.oc-message--continued` | Follows a message of the same sender: no name, avatar moves to the last message |
| `.oc-avatar.oc-message__avatar` | Avatar from the avatar component (initials or `img`) |
| `.oc-message__bubble / __sender / __text` | Bubble, sender name and the text (paragraphs, lists, links, inline code) |
| `a.oc-message__quote` | Reply quote: `strong` name + `span` text (two lines), links back to the quoted message |
| `.oc-message__attachments` | Holds [attachment](./attachment.md) chips or image previews |
| `.oc-message__meta / __status (--read, --failed)` | Time and read receipt |
| `.oc-message__actions / __action (--destructive)` | Icon buttons shown on hover and focus |
| `.oc-message-divider (--system)` | Date divider with lines, or a centred system notice |

### Platform features used

| Feature | Role |
| --- | --- |
| `:has(+ …)` | Hide the avatar and round the corner of a message that is followed by one of the same sender |
| `:focus-within` + `@media (hover: none)` | Actions for keyboard and touch users |
| `color-mix()` | Outgoing bubble tint from the primary token |

### Grouping without JavaScript

- **Mark follow-ups**: when a message has the same sender as the one before it (and is sent within a few minutes), render it with`oc-message--continued`. That is one comparison in your template loop.
- **Name once**:`--continued`hides`.oc-message__sender`, so the name only shows on the first bubble of a group.
- **Avatar once**:`.oc-message:has(+ .oc-message--continued)`hides the avatar of every message that is followed by one of the same sender, so it ends up next to the last bubble. The space stays reserved, so the bubbles line up.
- **Corners**: the small "tail" corner moves along the group in the same way.
- **Read receipt**: show`.oc-message__status--read`on your last message once the other person opened the conversation, and a plain status ("Sent") before that.

### Accessibility and keyboard

- Give the list`role="log"`and an`aria-label`when new messages arrive while the page is open; screen readers then announce them politely.
- Each message is an`<article>`; an`aria-label`with the sender and time helps when the visible name is hidden by the grouping.
- The actions fade in on`:hover`and`:focus-within`, soTabreveals them. Every icon button has an`aria-label`. On touch screens (`hover: none`) they are always visible.
- Times use`<time datetime>`. Colors meet contrast in light and dark mode, and the "Read" receipt is a word, not only a color.
- The fade is switched off under`prefers-reduced-motion: reduce`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Message } from "@birdycom/omniaui-react";
<Message />
<!-- Vue -->
import { OcMessage } from "@birdycom/omniaui-vue";
<OcMessage />
<!-- Laravel Blade -->
<x-oc::message />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/message.json` (also in the npm package).

### React

#### `<Message>`

`article.oc-message`: one chat bubble with avatar, meta and hover actions.

| Prop | Type | Description |
| --- | --- | --- |
| `onAction` | `(name: string) => void` |  |
| `direction` | `"in" \| "out"` |  |
| `sender` | `ReactNode` |  |
| `avatar` | `ReactNode` | Initials in the avatar. |
| `time` | `ReactNode` |  |
| `datetime` | `string` |  |
| `status` | `"sent" \| "read" \| "failed"` |  |
| `statusLabel` | `ReactNode` | Default "Sent" / "Read" / "Failed". |
| `statusIcon` | `boolean` | Double check icon before the status. |
| `continued` | `boolean` | Follows a message of the same sender (no name; avatar on the last one). |
| `quote` | `{ href?: string; sender: ReactNode; text: ReactNode }` |  |
| `text` | `ReactNode` | A string becomes one paragraph; pass elements for lists, links and more paragraphs. |
| `attachments` | `MessageAttachment[]` |  |
| `actions` | `MessageAction[]` |  |
| `label` | `string` | aria-label of the row, e.g. "Customer 1, 09:12". |
| `id` | `string` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "id">`.

### Vue

#### `<OcMessage>`

Chat bubble (same markup as snippets/message.html): incoming / outgoing, sender, avatar, time, read receipt, reply quote, attachments and hover actions. Slot default = extra text content. Emits: action(name). Classes: .oc-message(--out/--continued) __avatar __bubble __sender __quote __text __attachments __meta __status(--read/--failed) __actions __action

| Event | Arguments |
| --- | --- |
| `action` | name: string |

| Slot |
| --- |
| `default` |

#### `<OcMessageList>`

Column of messages and dividers (snippets/message.html). items: (MessageData | { divider, system? })[] (0.18.0: empty by default, no demo conversation); slot default replaces them. log = role="log" (default true). Emits: action(name, message, index). Classes: .oc-message-list, .oc-message-divider(--system)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MessageListItem[]` | `() => []` |  |
| `log` | `boolean` | `true` |  |
| `label` | `string` | `'Conversation'` |  |

| Event | Arguments |
| --- | --- |
| `action` | name: string, message: MessageData, index: number |

| Slot |
| --- |
| `default` |

### Blade

#### `<x-oc::message>`

| Prop | Default |
| --- | --- |
| `direction` | `'in'` |
| `sender` | `null` |
| `avatar` | `null` |
| `time` | `null` |
| `datetime` | `null` |
| `status` | `null` |
| `statusLabel` | `null` |
| `statusIcon` | `false` |
| `continued` | `false` |
| `quote` | `null` |
| `text` | `null` |
| `html` | `null` |
| `attachments` | `[]` |
| `actions` | `[]` |
| `label` | `null` |
| `id` | `null` |

#### `<x-oc::message.divider>`

| Prop | Default |
| --- | --- |
| `system` | `false` |

#### `<x-oc::message.list>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `log` | `true` |
| `label` | `'Conversation'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`::focus-within`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-within) | ✓ 60 | ✓ 79 | ✓ 52 | ✓ 10.1 | ✓ 47 | ✓ 60 | ✓ 52 | ✓ 10.3 | ✓ 8.0 | ✓ 44 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`@media hover`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/hover) | ✓ 38 | ✓ 12 | ✓ 64 | ✓ 9 | ✓ 25 | ✓ 50 | ✓ 64 | ✓ 9 | ✓ 5.0 | ✓ 37 |

Notes:

- @media hover, Chrome: Before Chrome 41, the implementation was buggy and reported (hover: none) on non-touch-based computers with a mouse/trackpad. See bug 40397980.
- @media hover, Opera: Before Opera 28, the implementation was buggy and reported (hover: none) on non-touch-based computers with a mouse/trackpad. See bug 40397980.
- @media hover, Chrome Android: On some Android devices, such as certain Samsung models, the (hover: hover) media query may incorrectly match. See bug 41445959.
- @media hover, Samsung Internet: On some Android devices, such as certain Samsung models, the (hover: hover) media query may incorrectly match. See bug 41445959.
- @media hover, Opera Android: On some Android devices, such as certain Samsung models, the (hover: hover) media query may incorrectly match. See bug 41445959.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/:has) and [MDN: ARIA log role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/log_role).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-message.css` | Styles |
| `packages/ui/snippets/message.html` | Markup |
