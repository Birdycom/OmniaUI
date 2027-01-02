# Message thread

Source: https://omniaui.eu/ui/components/message-thread (version 0.19.10)

One conversation in a frame: a header with the subject, the people, a status badge and an actions menu; a scroll area on a subtle wallpaper that opens at the newest message; the [chat composer](./chat-composer.md) pinned at the bottom; and a "Sending" overlay. The scroll position, the menu and the layout need no JavaScript. Install with `npx omniaui add message-thread`. [All components](../components.md).

## Examples

Scroll up to read older messages, open the menu with the three dots, or type a reply and press Send (or Ctrl + Enter). The optional script shows the sending state for a moment and appends your message; the view stays at the bottom by itself.

A whole conversation: header with an actions menu, scrolling messages and a reply box. Type a reply and press Ctrl + Enter or the send button: this demo adds it as a bubble with the few lines of script in the HTML tab.

#### Message thread

HTML:

```html
<section class="oc-message-thread inline-size-full max-inline-size-40" aria-labelledby="oc-thread-demo-title">
  <header class="oc-message-thread__header">
    <div class="oc-message-thread__heading">
      <h3 class="oc-message-thread__title" id="oc-thread-demo-title">Kitchen worktop: which finish?</h3>
      <p class="oc-message-thread__meta"><strong>Project 1</strong> · Customer 1 → Customer 6 · 14 Oct 2026</p>
    </div>
    <div class="oc-avatar-group oc-message-thread__people" aria-label="2 participants"><span class="oc-avatar oc-tooltip" data-tooltip="Customer 1">C1</span><span class="oc-avatar oc-tooltip" data-tooltip="Customer 6">C6</span></div>
    <div class="oc-message-thread__actions">
      <span class="oc-badge oc-badge--destructive">Urgent</span>
      <button type="button" class="oc-message-thread__icon-btn" popovertarget="oc-thread-demo-menu" aria-label="Conversation actions"><svg data-icon="mdi:dots-vertical" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 16a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2m0-6a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2m0-6a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2" /></svg></button>
      <div class="oc-dropdown-menu" id="oc-thread-demo-menu" popover="" role="menu">
        <button type="button" class="oc-dropdown-item" role="menuitem">Mark as unread</button>
        <button type="button" class="oc-dropdown-item" role="menuitem">Move to archive</button>
        <div class="oc-dropdown-separator" role="separator"></div>
        <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive" role="menuitem">Delete conversation</button>
      </div>
    </div>
  </header>

  <div class="oc-message-thread__scroll" tabindex="0" role="log" aria-label="Messages" aria-live="polite">
    <div class="oc-message-list">
      <div class="oc-message-divider"><span>Tuesday 14 October</span></div>
      <article class="oc-message">
        <span class="oc-avatar oc-message__avatar">C1</span>
        <div class="oc-message__bubble">
          <p class="oc-message__sender">Customer 1</p>
          <div class="oc-message__text"><p>The supplier dropped off two worktop samples at the workshop. Photo attached.</p></div>
          <div class="oc-message__attachments"><a class="oc-attachment-image" href="#samples.jpg"><span class="oc-media-art oc-media-art--6" role="img" aria-label="Two worktop samples on the workbench"></span><span class="oc-attachment-image__caption">samples.jpg · 2.1 MB</span></a></div>
          <p class="oc-message__meta"><time datetime="2026-10-14T09:12">09:12</time></p>
        </div>
      </article>
      <article class="oc-message oc-message--continued">
        <span class="oc-avatar oc-message__avatar">C1</span>
        <div class="oc-message__bubble">
          <div class="oc-message__text"><p>Which one should we order: <strong>Calacatta matt</strong> or <strong>Nero Marquina polished</strong>? The cutting slot is Friday.</p></div>
          <p class="oc-message__meta"><time datetime="2026-10-14T09:13">09:13</time></p>
        </div>
      </article>
      <article class="oc-message oc-message--out">
        <span class="oc-avatar oc-message__avatar">C6</span>
        <div class="oc-message__bubble">
          <div class="oc-message__text"><p>Calacatta matt, 20 mm. I'll send the updated quote to the client today.</p></div>
          <div class="oc-message__attachments"><a class="oc-attachment oc-attachment--pdf" href="#quote.pdf"><span class="oc-attachment__icon" aria-hidden="true">PDF</span><span class="oc-attachment__body"><span class="oc-attachment__name">Quote kitchen Project 1 v2.pdf</span><span class="oc-attachment__size">1.2 MB</span></span></a></div>
          <p class="oc-message__meta"><time datetime="2026-10-14T09:20">09:20</time><span class="oc-message__status oc-message__status--read">Read</span></p>
        </div>
        <div class="oc-message__actions"><button type="button" class="oc-message__action oc-message__action--destructive" aria-label="Delete this message"><svg data-icon="mdi:trash-can-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></div>
      </article>
      <div class="oc-message-divider"><span>Today</span></div>
      <article class="oc-message">
        <span class="oc-avatar oc-message__avatar">C1</span>
        <div class="oc-message__bubble">
          <p class="oc-message__sender">Customer 1</p>
          <div class="oc-message__text"><p>Client signed. Can you confirm the edge profile before 16:00?</p></div>
          <p class="oc-message__meta"><time datetime="2026-10-24T10:02">10:02</time></p>
        </div>
      </article>
    </div>
  </div>

  <div class="oc-message-thread__footer">
    <form class="oc-chat-composer" action="#" aria-label="Reply">
      <label class="oc-visually-hidden" for="oc-thread-demo-input">Message</label>
      <textarea class="oc-chat-composer__input" id="oc-thread-demo-input" name="message" rows="1" placeholder="Type your reply…" required></textarea>
      <div class="oc-chat-composer__bar">
        <div class="oc-chat-composer__tools">
          <button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 6v11.5a4 4 0 0 1-4 4a4 4 0 0 1-4-4V5a2.5 2.5 0 0 1 2.5-2.5A2.5 2.5 0 0 1 13.5 5v10.5a1 1 0 0 1-1 1a1 1 0 0 1-1-1V6H10v9.5a2.5 2.5 0 0 0 2.5 2.5a2.5 2.5 0 0 0 2.5-2.5V5a4 4 0 0 0-4-4a4 4 0 0 0-4 4v12.5a5.5 5.5 0 0 0 5.5 5.5a5.5 5.5 0 0 0 5.5-5.5V6z" /></svg></button>
          <button type="button" class="oc-chat-composer__tool" aria-label="Insert emoji"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 12a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8a8 8 0 0 0 8-8m2 0a10 10 0 0 1-10 10A10 10 0 0 1 2 12A10 10 0 0 1 12 2a10 10 0 0 1 10 10m-12-3.5c0 .8-.7 1.5-1.5 1.5S7 9.3 7 8.5S7.7 7 8.5 7s1.5.7 1.5 1.5m7 0c0 .8-.7 1.5-1.5 1.5S14 9.3 14 8.5S14.7 7 15.5 7s1.5.7 1.5 1.5m-5 9.73c-1.75 0-3.29-.73-4.19-1.81L9.23 14c.45.72 1.52 1.23 2.77 1.23s2.32-.51 2.77-1.23l1.42 1.42c-.9 1.08-2.44 1.81-4.19 1.81" /></svg></button>
        </div>
        <span class="oc-chat-composer__hint">Ctrl + Enter to send</span>
        <button type="submit" class="oc-chat-composer__send" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z" /></svg></button>
      </div>
    </form>
  </div>

  <div class="oc-message-thread__busy" role="status">
    <span class="oc-spinner oc-spinner--lg" aria-hidden="true"></span>
    <strong>Sending message…</strong>
    <span>Please wait, do not close this conversation.</span>
  </div>
</section>
<script>
// Optional: append the typed message as an outgoing bubble (demo behaviour; an app posts the form instead).
document.addEventListener("submit", (e) => {
  const form = e.target.closest(".oc-message-thread form.oc-chat-composer");
  if (!form || e.defaultPrevented) return;
  e.preventDefault();
  const thread = form.closest(".oc-message-thread"), field = form.querySelector("textarea"), text = field.value.trim();
  if (!text) return;
  thread.setAttribute("aria-busy", "true");
  setTimeout(() => {
    const list = thread.querySelector(".oc-message-list"), last = list.lastElementChild;
    const msg = document.createElement("article");
    msg.className = "oc-message oc-message--out" + (last?.matches(".oc-message--out") ? " oc-message--continued" : "");
    msg.innerHTML = '<span class="oc-avatar oc-message__avatar"></span><div class="oc-message__bubble"><div class="oc-message__text"><p></p></div><p class="oc-message__meta"><time></time><span class="oc-message__status">Sent</span></p></div>';
    msg.querySelector(".oc-avatar").textContent = list.querySelector(".oc-message--out .oc-avatar")?.textContent || "Me";
    msg.querySelector("p").textContent = text;
    msg.querySelector("time").textContent = new Date().toTimeString().slice(0, 5);
    list.append(msg);
    field.value = "";
    thread.removeAttribute("aria-busy");
    field.focus();
  }, 600);
});
document.addEventListener("keydown", (e) => {
  if (e.defaultPrevented || e.key !== "Enter" || !(e.ctrlKey || e.metaKey) || !e.target.matches(".oc-message-thread .oc-chat-composer__input")) return;
  e.preventDefault();
  e.target.form.requestSubmit();
});
</script>
```

React:

```tsx
import { MessageThread } from "@birdycom/omniaui-react";

import type { MessageListItem } from "@birdycom/omniaui-react";

const messages: MessageListItem[] = [
  { divider: "Tuesday 14 October" },
  {
    sender: "Customer 1", avatar: "C1", time: "09:12", datetime: "2026-10-14T09:12",
    text: "The supplier dropped off two worktop samples at the workshop. Photo attached.",
    attachments: [{ kind: "image", href: "#samples.jpg", alt: "Two worktop samples on the workbench", art: 6, caption: "samples.jpg · 2.1 MB" }],
  },
  {
    sender: "Customer 1", avatar: "C1", time: "09:13", datetime: "2026-10-14T09:13", continued: true,
    text: <p>Which one should we order: <strong>Calacatta matt</strong> or <strong>Nero Marquina polished</strong>? The cutting slot is Friday.</p>,
  },
  {
    direction: "out", avatar: "C6", time: "09:20", datetime: "2026-10-14T09:20", status: "read",
    text: "Calacatta matt, 20 mm. I'll send the updated quote to the client today.",
    attachments: [{ name: "Quote kitchen Project 1 v2.pdf", size: "1.2 MB", href: "#quote.pdf" }],
    actions: [{ name: "delete", label: "Delete this message", destructive: true }],
  },
  { divider: "Today" },
  { sender: "Customer 1", avatar: "C1", time: "10:02", datetime: "2026-10-24T10:02", text: "Client signed. Can you confirm the edge profile before 16:00?" },
];

async function sendMessage(text: string) {
  // POST the reply to your API; the thread shows "Sending message…" until this resolves.
}

export function Example() {
  return (
    <MessageThread
      id="oc-thread-demo"
      className="inline-size-full max-inline-size-40"
      title="Kitchen worktop: which finish?"
      project="Project 1"
      meta="Customer 1 → Customer 6 · 14 Oct 2026"
      participants={[{ initials: "C1", name: "Customer 1" }, { initials: "C6", name: "Customer 6" }]}
      status={{ label: "Urgent", variant: "destructive" }}
      menu={[
        { name: "unread", label: "Mark as unread" },
        { name: "archive", label: "Move to archive" },
        { separator: true },
        { name: "delete", label: "Delete conversation", destructive: true },
      ]}
      onMenu={(name) => console.log(name)}
      messages={messages}
      onSend={async (text) => { await sendMessage(text); }}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMessageThread } from "@birdycom/omniaui-vue";

import type { MessageListItem } from "@birdycom/omniaui-vue";

const messages: MessageListItem[] = [
  { divider: "Tuesday 14 October" },
  {
    sender: "Customer 1", avatar: "C1", time: "09:12", datetime: "2026-10-14T09:12",
    text: "The supplier dropped off two worktop samples at the workshop. Photo attached.",
    attachments: [{ kind: "image", href: "#samples.jpg", alt: "Two worktop samples on the workbench", art: 6, caption: "samples.jpg · 2.1 MB" }],
  },
  {
    sender: "Customer 1", avatar: "C1", time: "09:13", datetime: "2026-10-14T09:13", continued: true,
    html: "<p>Which one should we order: <strong>Calacatta matt</strong> or <strong>Nero Marquina polished</strong>? The cutting slot is Friday.</p>",
  },
  {
    direction: "out", avatar: "C6", time: "09:20", datetime: "2026-10-14T09:20", status: "read",
    text: "Calacatta matt, 20 mm. I'll send the updated quote to the client today.",
    attachments: [{ name: "Quote kitchen Project 1 v2.pdf", size: "1.2 MB", href: "#quote.pdf" }],
    actions: [{ name: "delete", label: "Delete this message", destructive: true }],
  },
  { divider: "Today" },
  { sender: "Customer 1", avatar: "C1", time: "10:02", datetime: "2026-10-24T10:02", text: "Client signed. Can you confirm the edge profile before 16:00?" },
];

async function sendMessage(text: string) {
  // POST the reply to your API; the thread shows "Sending message…" until this resolves.
}
</script>

<template>
  <OcMessageThread
    id="oc-thread-demo"
    class="inline-size-full max-inline-size-40"
    title="Kitchen worktop: which finish?"
    project="Project 1"
    meta="Customer 1 → Customer 6 · 14 Oct 2026"
    :participants="[{ initials: 'C1', name: 'Customer 1' }, { initials: 'C6', name: 'Customer 6' }]"
    :status="{ label: 'Urgent', variant: 'destructive' }"
    :menu="[{ name: 'unread', label: 'Mark as unread' }, { name: 'archive', label: 'Move to archive' }, { separator: true }, { name: 'delete', label: 'Delete conversation', destructive: true }]"
    :messages="messages"
    :on-send="sendMessage"
  />
</template>
```

Blade:

```blade
{{-- $messages usually comes from the controller; written out here --}}
@php
    $messages = [
        ['divider' => 'Tuesday 14 October'],
        ['sender' => 'Customer 1', 'avatar' => 'C1', 'time' => '09:12', 'datetime' => '2026-10-14T09:12',
            'text' => 'The supplier dropped off two worktop samples at the workshop. Photo attached.',
            'attachments' => [['kind' => 'image', 'href' => '#samples.jpg', 'alt' => 'Two worktop samples on the workbench', 'art' => 6, 'caption' => 'samples.jpg · 2.1 MB']]],
        ['sender' => 'Customer 1', 'avatar' => 'C1', 'time' => '09:13', 'datetime' => '2026-10-14T09:13', 'continued' => true,
            'html' => '<p>Which one should we order: <strong>Calacatta matt</strong> or <strong>Nero Marquina polished</strong>? The cutting slot is Friday.</p>'],
        ['direction' => 'out', 'avatar' => 'C6', 'time' => '09:20', 'datetime' => '2026-10-14T09:20', 'status' => 'read',
            'text' => "Calacatta matt, 20 mm. I'll send the updated quote to the client today.",
            'attachments' => [['name' => 'Quote kitchen Project 1 v2.pdf', 'size' => '1.2 MB', 'href' => '#quote.pdf']],
            'actions' => [['name' => 'delete', 'label' => 'Delete this message', 'destructive' => true]]],
        ['divider' => 'Today'],
        ['sender' => 'Customer 1', 'avatar' => 'C1', 'time' => '10:02', 'datetime' => '2026-10-24T10:02', 'text' => 'Client signed. Can you confirm the edge profile before 16:00?'],
    ];
@endphp
<x-oc::message-thread id="oc-thread-demo" class="inline-size-full max-inline-size-40"
    title="Kitchen worktop: which finish?"
    project="Project 1"
    meta="Customer 1 → Customer 6 · 14 Oct 2026"
    :participants="[['initials' => 'C1', 'name' => 'Customer 1'], ['initials' => 'C6', 'name' => 'Customer 6']]"
    :status="['label' => 'Urgent', 'variant' => 'destructive']"
    :menu="[['label' => 'Mark as unread'], ['label' => 'Move to archive'], ['separator' => true], ['label' => 'Delete conversation', 'destructive' => true]]"
    :messages="$messages"
    action="/projects/1/messages" method="post"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class MessageThread extends Component
{
    public array $messages = [
        ['divider' => 'Tuesday 14 October'],
        ['sender' => 'Customer 1', 'avatar' => 'C1', 'time' => '09:12', 'datetime' => '2026-10-14T09:12',
            'text' => 'The supplier dropped off two worktop samples at the workshop. Photo attached.',
            'attachments' => [['kind' => 'image', 'href' => '#samples.jpg', 'alt' => 'Two worktop samples on the workbench', 'art' => 6, 'caption' => 'samples.jpg · 2.1 MB']]],
        ['sender' => 'Customer 1', 'avatar' => 'C1', 'time' => '09:13', 'datetime' => '2026-10-14T09:13', 'continued' => true,
            'html' => '<p>Which one should we order: <strong>Calacatta matt</strong> or <strong>Nero Marquina polished</strong>? The cutting slot is Friday.</p>'],
        ['direction' => 'out', 'avatar' => 'C6', 'time' => '09:20', 'datetime' => '2026-10-14T09:20', 'status' => 'read',
            'text' => "Calacatta matt, 20 mm. I'll send the updated quote to the client today.",
            'attachments' => [['name' => 'Quote kitchen Project 1 v2.pdf', 'size' => '1.2 MB', 'href' => '#quote.pdf']],
            'actions' => [['name' => 'delete', 'label' => 'Delete this message', 'destructive' => true]]],
        ['divider' => 'Today'],
        ['sender' => 'Customer 1', 'avatar' => 'C1', 'time' => '10:02', 'datetime' => '2026-10-24T10:02', 'text' => 'Client signed. Can you confirm the edge profile before 16:00?'],
    ];

    #[Validate('required|string|max:2000')]
    public string $reply = '';

    public function send(): void
    {
        $this->validate();
        // Store the message (Message::create(...)), then show it as an outgoing bubble.
        $this->messages[] = ['direction' => 'out', 'avatar' => 'C6', 'time' => now()->format('H:i'), 'status' => 'sent', 'text' => $this->reply];
        $this->reset('reply');
    }

    public function render()
    {
        return view('livewire.message-thread');
    }
}

{{-- resources/views/livewire/message-thread.blade.php --}}
<div>
    <x-oc::message-thread id="oc-thread-demo" class="inline-size-full max-inline-size-40"
        title="Kitchen worktop: which finish?"
        project="Project 1"
        meta="Customer 1 → Customer 6 · 14 Oct 2026"
        :participants="[['initials' => 'C1', 'name' => 'Customer 1'], ['initials' => 'C6', 'name' => 'Customer 6']]"
        :status="['label' => 'Urgent', 'variant' => 'destructive']"
        :menu="[]"
        :messages="$messages"
        :busy="false">
        <x-slot:composer>
            <form class="oc-chat-composer" wire:submit="send" aria-label="Reply">
                <label class="oc-visually-hidden" for="oc-thread-demo-input">Message</label>
                <textarea class="oc-chat-composer__input" id="oc-thread-demo-input" wire:model="reply" rows="1" placeholder="Type your reply…" required></textarea>
                <div class="oc-chat-composer__bar">
                    <span class="oc-chat-composer__hint" wire:loading.remove wire:target="send">Ctrl + Enter to send</span>
                    <span class="oc-chat-composer__hint" wire:loading wire:target="send">Sending…</span>
                    <button type="submit" class="oc-chat-composer__send" aria-label="Send"><x-oc::webicon name="mdi:send" /></button>
                </div>
            </form>
        </x-slot:composer>
    </x-oc::message-thread>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-message-thread inline-size-full max-inline-size-40" aria-labelledby="oc-thread-demo-title">
      <header class="oc-message-thread__header">
        <div class="oc-message-thread__heading">
          <h3 class="oc-message-thread__title" id="oc-thread-demo-title">Kitchen worktop: which finish?</h3>
          <p class="oc-message-thread__meta"><strong>Project 1</strong> · Customer 1 → Customer 6 · 14 Oct 2026</p>
        </div>
        <div class="oc-avatar-group oc-message-thread__people" aria-label="2 participants"><span class="oc-avatar oc-tooltip" data-tooltip="Customer 1">C1</span><span class="oc-avatar oc-tooltip" data-tooltip="Customer 6">C6</span></div>
        <div class="oc-message-thread__actions">
          <span class="oc-badge oc-badge--destructive">Urgent</span>
          <button type="button" class="oc-message-thread__icon-btn" popovertarget="oc-thread-demo-menu" aria-label="Conversation actions"><svg data-icon="mdi:dots-vertical" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 16a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2m0-6a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2m0-6a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2" /></svg></button>
          <div class="oc-dropdown-menu" id="oc-thread-demo-menu" popover="" role="menu">
            <button type="button" class="oc-dropdown-item" role="menuitem">Mark as unread</button>
            <button type="button" class="oc-dropdown-item" role="menuitem">Move to archive</button>
            <div class="oc-dropdown-separator" role="separator"></div>
            <button type="button" class="oc-dropdown-item oc-dropdown-item--destructive" role="menuitem">Delete conversation</button>
          </div>
        </div>
      </header>

      <div class="oc-message-thread__scroll" tabindex="0" role="log" aria-label="Messages" aria-live="polite">
        <div class="oc-message-list">
          <div class="oc-message-divider"><span>Tuesday 14 October</span></div>
          <article class="oc-message">
            <span class="oc-avatar oc-message__avatar">C1</span>
            <div class="oc-message__bubble">
              <p class="oc-message__sender">Customer 1</p>
              <div class="oc-message__text"><p>The supplier dropped off two worktop samples at the workshop. Photo attached.</p></div>
              <div class="oc-message__attachments"><a class="oc-attachment-image" href="#samples.jpg"><span class="oc-media-art oc-media-art--6" role="img" aria-label="Two worktop samples on the workbench"></span><span class="oc-attachment-image__caption">samples.jpg · 2.1 MB</span></a></div>
              <p class="oc-message__meta"><time datetime="2026-10-14T09:12">09:12</time></p>
            </div>
          </article>
          <article class="oc-message oc-message--continued">
            <span class="oc-avatar oc-message__avatar">C1</span>
            <div class="oc-message__bubble">
              <div class="oc-message__text"><p>Which one should we order: <strong>Calacatta matt</strong> or <strong>Nero Marquina polished</strong>? The cutting slot is Friday.</p></div>
              <p class="oc-message__meta"><time datetime="2026-10-14T09:13">09:13</time></p>
            </div>
          </article>
          <article class="oc-message oc-message--out">
            <span class="oc-avatar oc-message__avatar">C6</span>
            <div class="oc-message__bubble">
              <div class="oc-message__text"><p>Calacatta matt, 20 mm. I'll send the updated quote to the client today.</p></div>
              <div class="oc-message__attachments"><a class="oc-attachment oc-attachment--pdf" href="#quote.pdf"><span class="oc-attachment__icon" aria-hidden="true">PDF</span><span class="oc-attachment__body"><span class="oc-attachment__name">Quote kitchen Project 1 v2.pdf</span><span class="oc-attachment__size">1.2 MB</span></span></a></div>
              <p class="oc-message__meta"><time datetime="2026-10-14T09:20">09:20</time><span class="oc-message__status oc-message__status--read">Read</span></p>
            </div>
            <div class="oc-message__actions"><button type="button" class="oc-message__action oc-message__action--destructive" aria-label="Delete this message"><svg data-icon="mdi:trash-can-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg></button></div>
          </article>
          <div class="oc-message-divider"><span>Today</span></div>
          <article class="oc-message">
            <span class="oc-avatar oc-message__avatar">C1</span>
            <div class="oc-message__bubble">
              <p class="oc-message__sender">Customer 1</p>
              <div class="oc-message__text"><p>Client signed. Can you confirm the edge profile before 16:00?</p></div>
              <p class="oc-message__meta"><time datetime="2026-10-24T10:02">10:02</time></p>
            </div>
          </article>
        </div>
      </div>

      <div class="oc-message-thread__footer">
        <form class="oc-chat-composer" action="#" aria-label="Reply">
          <label class="oc-visually-hidden" for="oc-thread-demo-input">Message</label>
          <textarea class="oc-chat-composer__input" id="oc-thread-demo-input" name="message" rows="1" placeholder="Type your reply…" required></textarea>
          <div class="oc-chat-composer__bar">
            <div class="oc-chat-composer__tools">
              <button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 6v11.5a4 4 0 0 1-4 4a4 4 0 0 1-4-4V5a2.5 2.5 0 0 1 2.5-2.5A2.5 2.5 0 0 1 13.5 5v10.5a1 1 0 0 1-1 1a1 1 0 0 1-1-1V6H10v9.5a2.5 2.5 0 0 0 2.5 2.5a2.5 2.5 0 0 0 2.5-2.5V5a4 4 0 0 0-4-4a4 4 0 0 0-4 4v12.5a5.5 5.5 0 0 0 5.5 5.5a5.5 5.5 0 0 0 5.5-5.5V6z" /></svg></button>
              <button type="button" class="oc-chat-composer__tool" aria-label="Insert emoji"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 12a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8a8 8 0 0 0 8-8m2 0a10 10 0 0 1-10 10A10 10 0 0 1 2 12A10 10 0 0 1 12 2a10 10 0 0 1 10 10m-12-3.5c0 .8-.7 1.5-1.5 1.5S7 9.3 7 8.5S7.7 7 8.5 7s1.5.7 1.5 1.5m7 0c0 .8-.7 1.5-1.5 1.5S14 9.3 14 8.5S14.7 7 15.5 7s1.5.7 1.5 1.5m-5 9.73c-1.75 0-3.29-.73-4.19-1.81L9.23 14c.45.72 1.52 1.23 2.77 1.23s2.32-.51 2.77-1.23l1.42 1.42c-.9 1.08-2.44 1.81-4.19 1.81" /></svg></button>
            </div>
            <span class="oc-chat-composer__hint">Ctrl + Enter to send</span>
            <button type="submit" class="oc-chat-composer__send" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z" /></svg></button>
          </div>
        </form>
      </div>

      <div class="oc-message-thread__busy" role="status">
        <span class="oc-spinner oc-spinner--lg" aria-hidden="true"></span>
        <strong>Sending message…</strong>
        <span>Please wait, do not close this conversation.</span>
      </div>
    </section>
    <script>
    // Optional: append the typed message as an outgoing bubble (demo behaviour; an app posts the form instead).
    document.addEventListener("submit", (e) => {
      const form = e.target.closest(".oc-message-thread form.oc-chat-composer");
      if (!form || e.defaultPrevented) return;
      e.preventDefault();
      const thread = form.closest(".oc-message-thread"), field = form.querySelector("textarea"), text = field.value.trim();
      if (!text) return;
      thread.setAttribute("aria-busy", "true");
      setTimeout(() => {
        const list = thread.querySelector(".oc-message-list"), last = list.lastElementChild;
        const msg = document.createElement("article");
        msg.className = "oc-message oc-message--out" + (last?.matches(".oc-message--out") ? " oc-message--continued" : "");
        msg.innerHTML = '<span class="oc-avatar oc-message__avatar"></span><div class="oc-message__bubble"><div class="oc-message__text"><p></p></div><p class="oc-message__meta"><time></time><span class="oc-message__status">Sent</span></p></div>';
        msg.querySelector(".oc-avatar").textContent = list.querySelector(".oc-message--out .oc-avatar")?.textContent || "Me";
        msg.querySelector("p").textContent = text;
        msg.querySelector("time").textContent = new Date().toTimeString().slice(0, 5);
        list.append(msg);
        field.value = "";
        thread.removeAttribute("aria-busy");
        field.focus();
      }, 600);
    });
    document.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.key !== "Enter" || !(e.ctrlKey || e.metaKey) || !e.target.matches(".oc-message-thread .oc-chat-composer__input")) return;
      e.preventDefault();
      e.target.form.requestSubmit();
    });
    </script>
    """
}
```

### Sending state

Set `aria-busy="true"` on the thread while a message or a large upload is on its way. The overlay blocks double sends and tells the user to wait. Remove the attribute when the server answers.

#### Sending state

HTML:

```html
<section class="oc-message-thread oc-message-thread--plain inline-size-full max-inline-size-md oc-message-thread--h-16" aria-busy="true" aria-labelledby="oc-thread-busy-title">
  <header class="oc-message-thread__header">
    <div class="oc-message-thread__heading"><h3 class="oc-message-thread__title" id="oc-thread-busy-title">Delivery note 4471</h3><p class="oc-message-thread__meta">Workshop · Customer 2</p></div>
  </header>
  <div class="oc-message-thread__scroll" tabindex="0" role="log" aria-label="Messages">
    <div class="oc-message-list">
      <article class="oc-message"><span class="oc-avatar oc-message__avatar">C2</span><div class="oc-message__bubble"><div class="oc-message__text"><p>Can you send me the signed delivery note?</p></div><p class="oc-message__meta"><time datetime="2026-10-24T11:05">11:05</time></p></div></article>
    </div>
  </div>
  <div class="oc-message-thread__footer"><p class="oc-message-thread__note">Uploading 1 file…</p></div>
  <div class="oc-message-thread__busy" role="status"><span class="oc-spinner oc-spinner--lg" aria-hidden="true"></span><strong>Uploading attachment and sending…</strong><span>Please wait, do not close this conversation.</span></div>
</section>
```

React:

```tsx
import { MessageThread } from "@birdycom/omniaui-react";
import type { CSSProperties } from "react";

export function Example() {
  return (
    <MessageThread
      id="oc-thread-busy"
      plain
      busy
      className="inline-size-full max-inline-size-md oc-message-thread--h-16"
      title="Delivery note 4471"
      meta="Workshop · Customer 2"
      participants={[]}
      status={null}
      menu={null}
      live={false}
      messages={[{ avatar: "C2", time: "11:05", datetime: "2026-10-24T11:05", text: "Can you send me the signed delivery note?" }]}
      note="Uploading 1 file…"
      busyTitle="Uploading attachment and sending…"
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcMessageThread } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcMessageThread
    id="oc-thread-busy"
    plain
    busy
    class="inline-size-full max-inline-size-md oc-message-thread--h-16"
    title="Delivery note 4471"
    project=""
    meta="Workshop · Customer 2"
    :participants="[]"
    :status="null"
    :menu="null"
    :live="false"
    :messages="[{ avatar: 'C2', time: '11:05', datetime: '2026-10-24T11:05', text: 'Can you send me the signed delivery note?' }]"
    note="Uploading 1 file…"
    busy-title="Uploading attachment and sending…"
  />
</template>
```

Blade:

```blade
<x-oc::message-thread id="oc-thread-busy" plain busy class="inline-size-full max-inline-size-md oc-message-thread--h-16"
    title="Delivery note 4471" project="" meta="Workshop · Customer 2"
    :participants="[]" :status="[]" :menu="[]" :live="false"
    :messages="[['avatar' => 'C2', 'time' => '11:05', 'datetime' => '2026-10-24T11:05', 'text' => 'Can you send me the signed delivery note?']]"
    note="Uploading 1 file…"
    busy-title="Uploading attachment and sending…"
/>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MessageThreadSendingState extends Component
{
    /** True while the attachment uploads (set it from your upload handler). */
    public bool $uploading = true;

    public array $messages = [
        ['avatar' => 'C2', 'time' => '11:05', 'datetime' => '2026-10-24T11:05', 'text' => 'Can you send me the signed delivery note?'],
    ];

    public function render()
    {
        return view('livewire.message-thread-sending-state');
    }
}

{{-- resources/views/livewire/message-thread-sending-state.blade.php --}}
<div>
    <x-oc::message-thread id="oc-thread-busy" plain :busy="$uploading" class="inline-size-full max-inline-size-md oc-message-thread--h-16"
        title="Delivery note 4471" project="" meta="Workshop · Customer 2"
        :participants="[]" :status="[]" :menu="[]" :live="false"
        :messages="$messages"
        :note="$uploading ? 'Uploading 1 file…' : null"
        busy-title="Uploading attachment and sending…"
    />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-message-thread oc-message-thread--plain inline-size-full max-inline-size-md oc-message-thread--h-16" aria-busy="true" aria-labelledby="oc-thread-busy-title">
      <header class="oc-message-thread__header">
        <div class="oc-message-thread__heading"><h3 class="oc-message-thread__title" id="oc-thread-busy-title">Delivery note 4471</h3><p class="oc-message-thread__meta">Workshop · Customer 2</p></div>
      </header>
      <div class="oc-message-thread__scroll" tabindex="0" role="log" aria-label="Messages">
        <div class="oc-message-list">
          <article class="oc-message"><span class="oc-avatar oc-message__avatar">C2</span><div class="oc-message__bubble"><div class="oc-message__text"><p>Can you send me the signed delivery note?</p></div><p class="oc-message__meta"><time datetime="2026-10-24T11:05">11:05</time></p></div></article>
        </div>
      </div>
      <div class="oc-message-thread__footer"><p class="oc-message-thread__note">Uploading 1 file…</p></div>
      <div class="oc-message-thread__busy" role="status"><span class="oc-spinner oc-spinner--lg" aria-hidden="true"></span><strong>Uploading attachment and sending…</strong><span>Please wait, do not close this conversation.</span></div>
    </section>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-message-thread.css`. Colors are Omnia theme tokens only.

| Class / attribute | Description |
| --- | --- |
| `section.oc-message-thread` | Frame; height from `--oc-message-thread-height` (32rem); `--plain` without wallpaper |
| `.oc-message-thread__header` | Top bar: heading, people, actions |
| `.oc-message-thread__heading / __title / __meta` | Subject and a meta line (a `strong` is shown in the primary color) |
| `.oc-avatar-group.oc-message-thread__people` | Small avatars of the participants |
| `.oc-message-thread__actions / __icon-btn` | Status badge and round icon buttons (menu trigger) |
| `.oc-message-thread__scroll` | Scroll area that opens at the bottom; holds one [.oc-message-list](./message.md) |
| `.oc-message-thread__footer / __note` | Bottom bar with attachments and the composer, or a note for read-only threads |
| `.oc-message-thread__busy` + `aria-busy="true"` | Sending overlay with spinner and text |

### Platform features used

| Feature | Role |
| --- | --- |
| `flex-direction: column-reverse` | Scroll area anchored at the newest message |
| `mask` with an SVG image | Wallpaper in a theme color |
| `popover` + anchor positioning | Actions menu without a script |
| `field-sizing: content` | Composer grows with the text |
| `backdrop-filter` | Soft blur behind the sending overlay |

### How it works

- **Starts at the bottom**:`.oc-message-thread__scroll`is a flex container with`flex-direction: column-reverse`and one child, the message list. The browser then anchors the scroll position at the end, so the newest message is in view on load and stays in view when one is added. No`scrollTop = scrollHeight`needed.
- **Layout**: the thread is a three-row grid (header, messages, footer) with a fixed height from`--oc-message-thread-height`; only the middle row scrolls.
- **Wallpaper**: a small line drawing (chat bubble, note, sun, house, lamp) used as a CSS`mask`on a pseudo-element, painted in a token color. It follows light and dark mode;`--plain`turns it off.
- **Actions menu**: the[dropdown menu](./dropdown-menu.md)on`popover`, anchored to its button.
- **Optional script**(about 20 lines): appends the typed text as an outgoing bubble with`textContent`(never`innerHTML`for user text), and sends withCtrl+Enter.

### Accessibility and keyboard

- The scroll area has`role="log"`,`aria-live="polite"`and an`aria-label`, so new messages are announced. With`tabindex="0"`it can be scrolled with the arrow keys.
- The thread is a`<section>`labelled by its title. The menu button has an`aria-label`; the menu closes withEscor a click outside.
- The overlay has`role="status"`, so "Sending message…" is read out. The blur behind it is removed under`prefers-reduced-motion: reduce`.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { MessageThread } from "@birdycom/omniaui-react";
<MessageThread />
<!-- Vue -->
import { OcMessageThread } from "@birdycom/omniaui-vue";
<OcMessageThread />
<!-- Laravel Blade -->
<x-oc::message-thread />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/message-thread.json` (also in the npm package).

### React

#### `<MessageThread>`

`section.oc-message-thread`: header, scrolling messages (newest at the bottom), composer and sending overlay.

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` |  |
| `project` | `ReactNode` | Bold first part of the meta line, e.g. the project. |
| `meta` | `ReactNode` |  |
| `participants` | `ThreadParticipant[]` |  |
| `status` | `{ label: ReactNode; variant?: string } \| null` | Badge in the header, e.g. { label: "Urgent", variant: "destructive" }. |
| `menu` | `ThreadMenuItem[] \| null` | Actions menu; null hides the button. |
| `onMenu` | `(name: string) => void` |  |
| `messages` | `MessageListItem[]` |  |
| `scrollLabel` | `string` | aria-label of the scroll area (default "Messages"). |
| `live` | `boolean` | aria-live="polite" on the scroll area (default true). |
| `busy` | `boolean` | Show the sending overlay (aria-busy). |
| `busyTitle` | `ReactNode` | Overlay title; null leaves the overlay out. |
| `busyText` | `ReactNode` |  |
| `composer` | `ReactNode` | Replaces the default composer form. |
| `note` | `ReactNode` | Text instead of a composer, e.g. for a closed conversation. |
| `placeholder` | `string` |  |
| `composerLabel` | `string` |  |
| `inline` | `boolean` |  |
| `tools` | `Array<"attach" \| "emoji">` |  |
| `onTool` | `(tool: "attach" \| "emoji") => void` |  |
| `hint` | `ReactNode` |  |
| `onSend` | `(text: string) => void \| Promise<void>` | Called with the text; the bubble is appended when it resolves (not when it throws). |
| `manual` | `boolean` | Append sent messages yourself through `messages` (default false = append here). |
| `me` | `ReactNode` | Avatar of new outgoing messages (default: the last outgoing avatar, else "Me"). |
| `back` | `ReactNode` | Element at the start of the header, e.g. a back link. |
| `plain` | `boolean` | No wallpaper (`--plain`). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcMessageThread>`

Scrolling conversation (same markup as snippets/message-thread.html). Like the snippet script, a sent text is appended as an outgoing bubble after the @send handler (prop onSend, may return a Promise) resolves; aria-busy shows the overlay meanwhile. Ctrl/Cmd + Enter sends. `manual` = you append messages yourself. Emits: menu(name), tool(name). 0.18.0: no demo content without props (no messages, title, meta, participants, status or menu; the section is then labelled "Conversation"); the composer, busy and hint texts stay. Slots: back (start of the header), composer (replaces the form). Classes: .oc-message-thread(--plain) __header __heading __title __meta __people __actions __icon-btn __scroll __footer __note __busy

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `project` | `string` | — |  |
| `meta` | `string` | — |  |
| `participants` | `ThreadParticipant[]` | `() => []` |  |
| `status` | `{ label: string; variant?: string } \| null` | `null` |  |
| `menu` | `ThreadMenuItem[] \| null` | `null` |  |
| `messages` | `MessageListItem[]` | `() => []` |  |
| `scrollLabel` | `string` | `'Messages'` |  |
| `live` | `boolean` | `true` |  |
| `busy` | `boolean` | — |  |
| `busyTitle` | `string` | `'Sending message…'` | Overlay title; empty string leaves the overlay out. |
| `busyText` | `string` | `'Please wait, do not close this conversation.'` |  |
| `note` | `string` | — |  |
| `placeholder` | `string` | `'Type your reply…'` |  |
| `composerLabel` | `string` | `'Reply'` |  |
| `inline` | `boolean` | — |  |
| `tools` | `Array<'attach' \| 'emoji'>` | `() => ['attach', 'emoji']` |  |
| `hint` | `string` | `'Ctrl + Enter to send'` |  |
| `manual` | `boolean` | — |  |
| `me` | `string` | — |  |
| `plain` | `boolean` | — |  |
| `id` | `string` | — |  |
| `onSend` | `(text: string) => void \| Promise<void>` | — |  |

| Event | Arguments |
| --- | --- |
| `menu` | name: string |
| `tool` | name: 'attach' \| 'emoji' |

| Slot |
| --- |
| `back` |
| `composer` |

### Blade

#### `<x-oc::message-thread>`

| Prop | Default |
| --- | --- |
| `id` | — |
| `title` | `null` |
| `project` | `null` |
| `meta` | `null` |
| `participants` | `[]` |
| `status` | `[]` |
| `menu` | `[]` |
| `messages` | `[]` |
| `scrollLabel` | `'Messages'` |
| `live` | `true` |
| `busy` | `false` |
| `busyTitle` | `'Sending message…'` |
| `busyText` | `'Please wait, do not close this conversation.'` |
| `note` | `null` |
| `action` | `'#'` |
| `method` | `null` |
| `placeholder` | `'Type your reply…'` |
| `composerLabel` | `'Reply'` |
| `inline` | `false` |
| `tools` | `['attach', 'emoji']` |
| `hint` | `'Ctrl + Enter to send'` |
| `plain` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`flex-direction`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction) | ✓ 29 (earlier ◐ -webkit- 21) | ✓ 12 (earlier ◐ -webkit- 12) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 12.1 (earlier ◐ -webkit- 15) | ✓ 29 (earlier ◐ -webkit- 25) | ✓ 22 (earlier ◐ -webkit- 49) | ✓ 9 (earlier ◐ -webkit- 7) | ✓ 2.0 (earlier ◐ -webkit- 1.5) | ✓ 12.1 (earlier ◐ -webkit- 14) |
| [`mask`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask) | ✓ 120 (earlier ◐ -webkit- 1) | ✓ 120 (earlier ◐ -webkit- 79) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 3.1) | ✓ 106 (earlier ◐ -webkit- 15) | ✓ 120 (earlier ◐ -webkit- 18) | ✓ 53 | ✓ 15.4 (earlier ◐ -webkit- 2) | ✓ 25.0 (earlier ◐ -webkit- 1.0) | ✓ 80 (earlier ◐ -webkit- 14) |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`field-sizing`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/field-sizing) | ✓ 123 | ✓ 123 | ✓ 152 | ✓ 26.2 | ✓ 109 | ✓ 123 | ✓ 152 | ✓ 26.2 | ✓ 27.0 | ✓ 82 |
| [`backdrop-filter`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter) | ✓ 76 | ✓ 79 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 63 | ✓ 76 | ✓ 103 | ✓ 18 (earlier ◐ -webkit- 9) | ✓ 12.0 | ✓ 54 |

Notes:

- flex-direction, Firefox: Since Firefox 28, multi-line flexbox is supported.
- flex-direction, Firefox Android: Since Firefox for Android 28, multi-line flexbox is supported.
- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- backdrop-filter, Firefox: Before Firefox 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).
- backdrop-filter, Firefox Android: Before Firefox for Android 123, the property was not supported on systems with unknown GPU vendor (see bug 1868737).

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: flex-direction](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction) and [MDN: mask](https://developer.mozilla.org/en-US/docs/Web/CSS/mask).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-message-thread.css` | Styles |
| `packages/ui/snippets/message-thread.html` | Markup + optional script |
