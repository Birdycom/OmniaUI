# Contact form

Source: https://omniaui.eu/ui/blocks/contact-form (version 0.19.10)

A contact form in a [panel](https://omniaui.eu/ui/components/panel), next to a list of contact details (mail, phone, visit, helpdesk). The fields are a [filled form](https://omniaui.eu/ui/components/forms#filled-form) with a hint in a label, a honeypot against bots and a note next to the button. It works without JavaScript (POST + redirect); `contact-form.js` sends it without a reload and shows the field errors or the [result](https://omniaui.eu/ui/components/result) in place. Install with `npx omniaui add contact-form`. [All blocks](./blocks.md).

## Examples

Try it: send it empty to see the field errors, fill it in to see the result. On this page a small stand-in answers for the server.

### Form and contact cards

#### Contact form

HTML:

```html
<section class="oc-block-contact-form" aria-label="Contact">
  <div class="oc-block-contact-form-layout" data-contact-root="">
    <div class="oc-panel" id="contact-form">
      <div class="oc-result" role="status" tabindex="-1" data-contact-success="" hidden>
        <span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true"><iconify-icon icon="mdi:check"></iconify-icon></span>
        <h2 class="oc-result__title">Thank you, your message was sent</h2>
        <p class="oc-result__text">You will get a confirmation by e-mail. We usually answer within one working day.<br>Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.</p>
        <div class="oc-result__actions">
          <a class="oc-btn oc-btn--outline" href="#contact-form" data-contact-again="">Send another message</a>
        </div>
      </div>

      <div data-contact-body="">
        <h2 class="oc-block-contact-form-title">Send us a message</h2>
        <p class="oc-block-contact-form-intro">We usually answer within one working day.</p>
        <p class="oc-alert oc-alert--danger" role="alert" data-contact-alert="" hidden></p>

        <form class="oc-form oc-form--filled" method="post" action="/contact" novalidate data-contact-form="">
          <div class="oc-honeypot" aria-hidden="true">
            <label for="contact-website">Leave this field empty</label>
            <input type="text" id="contact-website" name="website" tabindex="-1" autocomplete="off">
          </div>

          <div class="oc-field-group oc-field-group--row">
            <div class="oc-field">
              <label class="oc-field-label" for="contact-name">Name</label>
              <input class="oc-input" type="text" id="contact-name" name="name" required maxlength="100" autocomplete="name">
            </div>
            <div class="oc-field">
              <label class="oc-field-label" for="contact-email">E-mail</label>
              <input class="oc-input" type="email" id="contact-email" name="email" required maxlength="254" autocomplete="email">
            </div>
          </div>

          <div class="oc-field-group oc-field-group--row">
            <div class="oc-field">
              <label class="oc-field-label" for="contact-phone">Phone <span class="oc-field-label__hint">(optional)</span></label>
              <input class="oc-input" type="tel" id="contact-phone" name="phone" maxlength="40" autocomplete="tel" inputmode="tel">
            </div>
            <div class="oc-field">
              <label class="oc-field-label" for="contact-subject">What is it about?</label>
              <select class="oc-select" id="contact-subject" name="subject" required>
                <option value="">Choose a subject</option>
                <option value="project">A new project</option>
                <option value="support">Support</option>
                <option value="other">Something else</option>
              </select>
            </div>
          </div>

          <div class="oc-field">
            <label class="oc-field-label" for="contact-message">Your message</label>
            <textarea class="oc-input oc-textarea" id="contact-message" name="message" rows="6" required maxlength="5000"></textarea>
          </div>

          <div class="oc-form-actions">
            <button class="oc-btn oc-btn--lg" type="submit" data-contact-submit=""><span data-contact-label="">Send message</span></button>
            <p class="oc-form-note">We only use your details to answer you. See the <a href="#privacy">privacy statement</a>.</p>
          </div>
        </form>
      </div>
    </div>

    <div class="oc-block-contact-form-cards">
      <article class="oc-block-contact-card">
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><iconify-icon icon="mdi:email-outline"></iconify-icon></span>
        <h3 class="oc-block-contact-title">Mail us</h3>
        <a class="oc-block-contact-line" href="mailto:info@company1.example">info@company1.example</a>
      </article>
      <article class="oc-block-contact-card">
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><iconify-icon icon="mdi:phone-outline"></iconify-icon></span>
        <h3 class="oc-block-contact-title">Call us</h3>
        <a class="oc-block-contact-line" href="tel:+3230000000">+32 3 000 00 00</a>
      </article>
      <article class="oc-block-contact-card">
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><iconify-icon icon="mdi:map-marker-outline"></iconify-icon></span>
        <h3 class="oc-block-contact-title">We come to you</h3>
        <p class="oc-block-contact-line">We work on location.</p>
        <p class="oc-block-contact-line">Make an appointment by mail or phone.</p>
      </article>
      <article class="oc-block-contact-card">
        <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true"><iconify-icon icon="mdi:headset"></iconify-icon></span>
        <h3 class="oc-block-contact-title">Helpdesk</h3>
        <a class="oc-block-contact-line" href="mailto:support@company1.example">support@company1.example</a>
      </article>
    </div>
  </div>
</section>
```

React:

```tsx
const [sent, setSent] = useState(false);
const [busy, setBusy] = useState(false);
const [errors, setErrors] = useState<Record<string, string>>({});

<BlockContactForm
  action="/contact"
  intro="We usually answer within one working day."
  subjects={[
    { value: "project", label: "A new project" },
    { value: "support", label: "Support" },
    { value: "other", label: "Something else" },
  ]}
  errors={errors}
  sent={sent}
  busy={busy}
  note={<>We only use your details to answer you. See the <a href="/privacy">privacy statement</a>.</>}
  successText={<>You will get a confirmation by e-mail. We usually answer within one working day.<br />Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.</>}
  onAgain={() => setSent(false)}
  onSubmit={async (e) => {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/contact", { method: "POST", headers: { Accept: "application/json" }, body: new FormData(e.currentTarget) });
    const data = await res.json();
    setBusy(false);
    data.sent ? setSent(true) : setErrors(data.errors ?? {});
  }}
  cards={[
    { title: "Mail us", icon: "mdi:email-outline", lines: [{ text: "info@company1.example", href: "mailto:info@company1.example" }] },
    { title: "Call us", icon: "mdi:phone-outline", lines: [{ text: "+32 3 000 00 00", href: "tel:+3230000000" }] },
    { title: "We come to you", icon: "mdi:map-marker-outline", lines: [{ text: "We work on location." }, { text: "Make an appointment by mail or phone." }] },
    { title: "Helpdesk", icon: "mdi:headset", lines: [{ text: "support@company1.example", href: "mailto:support@company1.example" }] },
  ]}
/>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBlockContactForm } from '@birdycom/omniaui-vue'

const sent = ref(false)
const busy = ref(false)
const errors = ref<Record<string, string>>({})

async function submit(event: Event) {
  event.preventDefault()
  busy.value = true
  const res = await fetch('/contact', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(event.target as HTMLFormElement) })
  const data = await res.json()
  busy.value = false
  if (data.sent) sent.value = true
  else errors.value = data.errors ?? {}
}
</script>

<template>
  <OcBlockContactForm
    action="/contact"
    intro="We usually answer within one working day."
    :subjects="[
      { value: 'project', label: 'A new project' },
      { value: 'support', label: 'Support' },
      { value: 'other', label: 'Something else' },
    ]"
    :errors="errors"
    :sent="sent"
    :busy="busy"
    success-text="You will get a confirmation by e-mail. We usually answer within one working day."
    :cards="[
      { title: 'Mail us', icon: 'mdi:email-outline', lines: [{ text: 'info@company1.example', href: 'mailto:info@company1.example' }] },
      { title: 'Call us', icon: 'mdi:phone-outline', lines: [{ text: '+32 3 000 00 00', href: 'tel:+3230000000' }] },
      { title: 'We come to you', icon: 'mdi:map-marker-outline', lines: [{ text: 'We work on location.' }, { text: 'Make an appointment by mail or phone.' }] },
      { title: 'Helpdesk', icon: 'mdi:headset', lines: [{ text: 'support@company1.example', href: 'mailto:support@company1.example' }] },
    ]"
    @submit="submit"
    @again="sent = false"
  >
    <template #note>We only use your details to answer you. See the <a href="/privacy">privacy statement</a>.</template>
  </OcBlockContactForm>
</template>
```

Blade:

```blade
{{-- errors and old values come from Laravel; the controller redirects back with session('sent') --}}
<x-oc::block.contact-form
    :action="route('contact.send')"
    intro="We usually answer within one working day."
    :subjects="['project' => 'A new project', 'support' => 'Support', 'other' => 'Something else']"
    :sent="session('sent', false)"
    :cards="[
        ['title' => 'Mail us', 'icon' => 'mdi:email-outline', 'lines' => [['info@company1.example', 'mailto:info@company1.example']]],
        ['title' => 'Call us', 'icon' => 'mdi:phone-outline', 'lines' => [['+32 3 000 00 00', 'tel:+3230000000']]],
        ['title' => 'We come to you', 'icon' => 'mdi:map-marker-outline', 'lines' => [['We work on location.', null], ['Make an appointment by mail or phone.', null]]],
        ['title' => 'Helpdesk', 'icon' => 'mdi:headset', 'lines' => [['support@company1.example', 'mailto:support@company1.example']]],
    ]">
    <x-slot:note>We only use your details to answer you. See the <a href="/privacy">privacy statement</a>.</x-slot:note>
</x-oc::block.contact-form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactPage extends Component
{
    public string $name = '';

    public string $email = '';

    public string $phone = '';

    public string $subject = '';

    public string $message = '';

    public bool $sent = false;

    protected function rules(): array
    {
        return [
            'name' => 'required|max:100',
            'email' => 'required|email|max:254',
            'phone' => 'nullable|max:40',
            'subject' => 'required|in:project,support,other',
            'message' => 'required|max:5000',
        ];
    }

    public function send(): void
    {
        $this->validate();
        // mail the message, then show the result
        $this->reset('name', 'email', 'phone', 'subject', 'message');
        $this->sent = true;
    }

    public function again(): void
    {
        $this->sent = false;
    }

    public function render()
    {
        return view('livewire.contact-page');
    }
}

{{-- resources/views/livewire/contact-page.blade.php --}}
{{-- the block's form submits; Alpine hands the submit to send(), the fields are bound with wire:model --}}
<div>
    <x-oc::block.contact-form intro="We usually answer within one working day." :sent="$sent" again-href="#contact-form"
        x-data x-on:submit.prevent="$wire.send()" x-on:click="$event.target.closest('[data-contact-again]') && ($event.preventDefault(), $wire.again())"
        :cards="[
            ['title' => 'Mail us', 'icon' => 'mdi:email-outline', 'lines' => [['info@company1.example', 'mailto:info@company1.example']]],
            ['title' => 'Call us', 'icon' => 'mdi:phone-outline', 'lines' => [['+32 3 000 00 00', 'tel:+3230000000']]],
            ['title' => 'We come to you', 'icon' => 'mdi:map-marker-outline', 'lines' => [['We work on location.', null], ['Make an appointment by mail or phone.', null]]],
            ['title' => 'Helpdesk', 'icon' => 'mdi:headset', 'lines' => [['support@company1.example', 'mailto:support@company1.example']]],
        ]">
        <x-slot:fields>
            <div class="oc-field-group oc-field-group--row">
                <x-oc::form-field label="Name" for="contact-name" name="name"><x-oc::wire.input id="contact-name" model="name" autocomplete="name" maxlength="100" /></x-oc::form-field>
                <x-oc::form-field label="E-mail" for="contact-email" name="email"><x-oc::wire.input id="contact-email" model="email" blur type="email" autocomplete="email" maxlength="254" /></x-oc::form-field>
            </div>
            <div class="oc-field-group oc-field-group--row">
                <x-oc::form-field for="contact-phone" name="phone">
                    <x-slot:label>Phone <span class="oc-field-label__hint">(optional)</span></x-slot:label>
                    <x-oc::wire.input id="contact-phone" model="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="40" />
                </x-oc::form-field>
                <x-oc::form-field label="What is it about?" for="contact-subject" name="subject">
                    <x-oc::wire.select id="contact-subject" model="subject" placeholder="Choose a subject" :options="['project' => 'A new project', 'support' => 'Support', 'other' => 'Something else']" />
                </x-oc::form-field>
            </div>
            <x-oc::form-field label="Your message" for="contact-message" name="message"><x-oc::wire.textarea id="contact-message" model="message" rows="6" maxlength="5000" /></x-oc::form-field>
        </x-slot:fields>
        <x-slot:note>We only use your details to answer you. See the <a href="/privacy">privacy statement</a>.</x-slot:note>
    </x-oc::block.contact-form>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:check mdi:email-outline mdi:headset mdi:map-marker-outline mdi:phone-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-contact-form" aria-label="Contact">
      <div class="oc-block-contact-form-layout" data-contact-root="">
        <div class="oc-panel" id="contact-form">
          <div class="oc-result" role="status" tabindex="-1" data-contact-success="" hidden>
            <span class="oc-icon-tile oc-icon-tile--sm oc-accent--green" aria-hidden="true">${my_app.icons.webicon("mdi:check")}</span>
            <h2 class="oc-result__title">Thank you, your message was sent</h2>
            <p class="oc-result__text">You will get a confirmation by e-mail. We usually answer within one working day.<br>Urgent? Call us on <a href="tel:+3230000000">+32 3 000 00 00</a>.</p>
            <div class="oc-result__actions">
              <a class="oc-btn oc-btn--outline" href="#contact-form" data-contact-again="">Send another message</a>
            </div>
          </div>

          <div data-contact-body="">
            <h2 class="oc-block-contact-form-title">Send us a message</h2>
            <p class="oc-block-contact-form-intro">We usually answer within one working day.</p>
            <p class="oc-alert oc-alert--danger" role="alert" data-contact-alert="" hidden></p>

            <form class="oc-form oc-form--filled" method="post" action="/contact" novalidate data-contact-form="">
              <div class="oc-honeypot" aria-hidden="true">
                <label for="contact-website">Leave this field empty</label>
                <input type="text" id="contact-website" name="website" tabindex="-1" autocomplete="off">
              </div>

              <div class="oc-field-group oc-field-group--row">
                <div class="oc-field">
                  <label class="oc-field-label" for="contact-name">Name</label>
                  <input class="oc-input" type="text" id="contact-name" name="name" required maxlength="100" autocomplete="name">
                </div>
                <div class="oc-field">
                  <label class="oc-field-label" for="contact-email">E-mail</label>
                  <input class="oc-input" type="email" id="contact-email" name="email" required maxlength="254" autocomplete="email">
                </div>
              </div>

              <div class="oc-field-group oc-field-group--row">
                <div class="oc-field">
                  <label class="oc-field-label" for="contact-phone">Phone <span class="oc-field-label__hint">(optional)</span></label>
                  <input class="oc-input" type="tel" id="contact-phone" name="phone" maxlength="40" autocomplete="tel" inputmode="tel">
                </div>
                <div class="oc-field">
                  <label class="oc-field-label" for="contact-subject">What is it about?</label>
                  <select class="oc-select" id="contact-subject" name="subject" required>
                    <option value="">Choose a subject</option>
                    <option value="project">A new project</option>
                    <option value="support">Support</option>
                    <option value="other">Something else</option>
                  </select>
                </div>
              </div>

              <div class="oc-field">
                <label class="oc-field-label" for="contact-message">Your message</label>
                <textarea class="oc-input oc-textarea" id="contact-message" name="message" rows="6" required maxlength="5000"></textarea>
              </div>

              <div class="oc-form-actions">
                <button class="oc-btn oc-btn--lg" type="submit" data-contact-submit=""><span data-contact-label="">Send message</span></button>
                <p class="oc-form-note">We only use your details to answer you. See the <a href="#privacy">privacy statement</a>.</p>
              </div>
            </form>
          </div>
        </div>

        <div class="oc-block-contact-form-cards">
          <article class="oc-block-contact-card">
            <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">${my_app.icons.webicon("mdi:email-outline")}</span>
            <h3 class="oc-block-contact-title">Mail us</h3>
            <a class="oc-block-contact-line" href="mailto:info@company1.example">info@company1.example</a>
          </article>
          <article class="oc-block-contact-card">
            <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">${my_app.icons.webicon("mdi:phone-outline")}</span>
            <h3 class="oc-block-contact-title">Call us</h3>
            <a class="oc-block-contact-line" href="tel:+3230000000">+32 3 000 00 00</a>
          </article>
          <article class="oc-block-contact-card">
            <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">${my_app.icons.webicon("mdi:map-marker-outline")}</span>
            <h3 class="oc-block-contact-title">We come to you</h3>
            <p class="oc-block-contact-line">We work on location.</p>
            <p class="oc-block-contact-line">Make an appointment by mail or phone.</p>
          </article>
          <article class="oc-block-contact-card">
            <span class="oc-icon-tile oc-icon-tile--sm" aria-hidden="true">${my_app.icons.webicon("mdi:headset")}</span>
            <h3 class="oc-block-contact-title">Helpdesk</h3>
            <a class="oc-block-contact-line" href="mailto:support@company1.example">support@company1.example</a>
          </article>
        </div>
      </div>
    </section>
    """
}
```

### After a failed post

The server renders the errors without JavaScript the same way: `aria-invalid="true"` and `aria-describedby` on the field, `<p class="oc-field-error" id="err-<name>">` under it and the alert above the form.

#### Contact form - errors

HTML:

```html
<section class="oc-block-contact-form" aria-label="Contact">
  <div class="oc-block-contact-form-layout oc-block-contact-form-layout--stack">
    <div class="oc-panel">
      <h2 class="oc-block-contact-form-title">Send us a message</h2>
      <p class="oc-alert oc-alert--danger" role="alert">Please check the fields in red.</p>
      <form class="oc-form oc-form--filled" method="post" action="/contact" novalidate>
        <div class="oc-field-group oc-field-group--row">
          <div class="oc-field">
            <label class="oc-field-label" for="contact-err-name">Name</label>
            <input class="oc-input" type="text" id="contact-err-name" name="name" value="Customer 1">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="contact-err-email">E-mail</label>
            <input class="oc-input" type="email" id="contact-err-email" name="email" value="customer1@" aria-invalid="true" aria-describedby="err-email">
            <p class="oc-field-error" id="err-email">Fill in a valid e-mail address.</p>
          </div>
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="contact-err-message">Your message</label>
          <textarea class="oc-input oc-textarea" id="contact-err-message" name="message" rows="4" aria-invalid="true" aria-describedby="err-message"></textarea>
          <p class="oc-field-error" id="err-message">Write a short message.</p>
        </div>
        <div class="oc-form-actions">
          <button class="oc-btn oc-btn--lg" type="submit">Send message</button>
        </div>
      </form>
    </div>
  </div>
</section>
```

React:

```tsx
import type { CSSProperties } from "react";

// After a failed post: the server's field errors (and the values that were sent) go back into the block
<BlockContactForm
  action="/contact"
  className="oc-block-contact-form--stack"
  values={{ name: "Customer 1", email: "customer1@" }}
  errors={{ email: "Fill in a valid e-mail address.", message: "Write a short message." }}
  errorText="Please check the fields in red."
/>
```

Vue:

```vue
<!-- After a failed post: the server's field errors (and the values that were sent) go back into the block -->
<OcBlockContactForm
  action="/contact"
  class="oc-block-contact-form--stack"
  :values="{ name: 'Customer 1', email: 'customer1@' }"
  :errors="{ email: 'Fill in a valid e-mail address.', message: 'Write a short message.' }"
  error-text="Please check the fields in red."
/>
```

Blade:

```blade
{{-- After a failed post Laravel fills $errors and old(): the block shows the alert, the red fields and the values --}}
{{-- $request->validate(['email' => 'required|email', 'message' => 'required'], ['email.email' => 'Fill in a valid e-mail address.', 'message.required' => 'Write a short message.']) --}}
<x-oc::block.contact-form :action="route('contact.send')" class="oc-block-contact-form--stack" error-text="Please check the fields in red." />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactShort extends Component
{
    public string $name = 'Customer 1';

    public string $email = 'customer1@';

    public string $message = '';

    public bool $sent = false;

    public function send(): void
    {
        $this->validate(
            ['name' => 'required', 'email' => 'required|email', 'message' => 'required'],
            ['email.email' => 'Fill in a valid e-mail address.', 'message.required' => 'Write a short message.'],
        );
        $this->sent = true;
    }

    public function render()
    {
        return view('livewire.contact-short');
    }
}

{{-- resources/views/livewire/contact-short.blade.php --}}
<div>
    <x-oc::block.contact-form class="oc-block-contact-form--stack" :sent="$sent" error-text="Please check the fields in red."
        x-data x-on:submit.prevent="$wire.send()">
        <x-slot:fields>
            <div class="oc-field-group oc-field-group--row">
                <x-oc::form-field label="Name" for="contact-name" name="name"><x-oc::wire.input id="contact-name" model="name" autocomplete="name" maxlength="100" /></x-oc::form-field>
                <x-oc::form-field label="E-mail" for="contact-email" name="email"><x-oc::wire.input id="contact-email" model="email" blur type="email" autocomplete="email" maxlength="254" /></x-oc::form-field>
            </div>
            <x-oc::form-field label="Your message" for="contact-message" name="message"><x-oc::wire.textarea id="contact-message" model="message" rows="4" maxlength="5000" /></x-oc::form-field>
        </x-slot:fields>
    </x-oc::block.contact-form>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-contact-form" aria-label="Contact">
      <div class="oc-block-contact-form-layout oc-block-contact-form-layout--stack">
        <div class="oc-panel">
          <h2 class="oc-block-contact-form-title">Send us a message</h2>
          <p class="oc-alert oc-alert--danger" role="alert">Please check the fields in red.</p>
          <form class="oc-form oc-form--filled" method="post" action="/contact" novalidate>
            <div class="oc-field-group oc-field-group--row">
              <div class="oc-field">
                <label class="oc-field-label" for="contact-err-name">Name</label>
                <input class="oc-input" type="text" id="contact-err-name" name="name" value="Customer 1">
              </div>
              <div class="oc-field">
                <label class="oc-field-label" for="contact-err-email">E-mail</label>
                <input class="oc-input" type="email" id="contact-err-email" name="email" value="customer1@" aria-invalid="true" aria-describedby="err-email">
                <p class="oc-field-error" id="err-email">Fill in a valid e-mail address.</p>
              </div>
            </div>
            <div class="oc-field">
              <label class="oc-field-label" for="contact-err-message">Your message</label>
              <textarea class="oc-input oc-textarea" id="contact-err-message" name="message" rows="4" aria-invalid="true" aria-describedby="err-message"></textarea>
              <p class="oc-field-error" id="err-message">Write a short message.</p>
            </div>
            <div class="oc-form-actions">
              <button class="oc-btn oc-btn--lg" type="submit">Send message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
    """
}
```

## Sending without a reload

`npx omniaui copy-js contact-form` puts `oc-contact-form.js` in `public/js`; load it with `<script type="module" src="/js/oc-contact-form.js"></script>` and it binds every `form[data-contact-form]`.

- **Request**:`POST`of the form data to`form.action`with`Accept: application/json`.
- **Answer**:`{ "sent": true }`(200), or`{ "sent": false, "errors": { "email": "…", "form": "…" } }`(422).`errors.form`is the message above the form; without it the alert says_Please check the fields in red._
- **While it sends**:`aria-busy="true"`on the form, the button disabled and its label (`[data-contact-label]`) set to_Sending…_.
- **Texts**:`data-busy-label`,`data-error-fields`and`data-error-network`on the form, for your language.
- **Done**: the form resets,`[data-contact-body]`hides,`[data-contact-success]`shows and gets the focus; the form fires`oc-contact-sent`.`[data-contact-again]`brings the form back.

```php
// Laravel: one route for both (JSON for the script, a redirect without it)
public function send(Request $request)
{
    $data = $request->validate(['name' => 'required', 'email' => 'required|email', 'message' => 'required']);
    if ($request->filled('website')) { return $request->wantsJson() ? ['sent' => true] : back(); } // honeypot
    Mail::to('info@company1.example')->send(new ContactMessage($data));

    return $request->wantsJson() ? ['sent' => true] : back()->with('sent', true);
}
```

Laravel answers a failed `validate()` on a JSON request with 422 and `{ errors: { field: ["…"] } }`; the script takes the first message of a list.

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add contact-form
# React, Vue and Blade
npx omniaui add contact-form -f react
npx omniaui add contact-form -f vue
npx omniaui add contact-form -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/site-contact-form.css`; the form, panel and result classes are OmniaUI components.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-contact-form` | Section; `--oc-contact-form-cols` sets the split (1.6fr 1fr) |
| `.oc-block-contact-form-layout` | Form panel next to the cards; one column up to 960px, the cards then side by side |
| `.oc-block-contact-form-title / -intro` | Title and intro in the panel |
| `.oc-block-contact-form-cards` | Column of `.oc-block-contact-card` (contact grid block); links muted, foreground on hover |
| `.oc-panel` | The frame with the light ([Panel](https://omniaui.eu/ui/components/panel)) |
| `.oc-form.oc-form--filled` | The fields ([Forms](https://omniaui.eu/ui/components/forms#filled-form)) |
| `.oc-result` | Thank-you block ([Result](https://omniaui.eu/ui/components/result)) |
| `[data-contact-*]` | Hooks for `contact-form.js`: root, form, body, success, alert, submit, label, again |

## Laravel, React and Vue

```html
<!-- Blade: errors and old values come from Laravel, @csrf is in it -->
<x-oc::block.contact-form :action="route('contact.send')" :sent="session('sent')"
    :subjects="['project' => 'A new project', 'support' => 'Support']"
    :cards="[['title' => 'Mail us', 'icon' => 'mdi:email-outline', 'lines' => [['info@company1.example', 'mailto:info@company1.example']]]]" />

<!-- React (Inertia): -->
<BlockContactForm errors={errors} busy={processing} sent={wasSuccessful} onSubmit={submit} onAgain={reset} cards={cards} />

<!-- Vue (Inertia): -->
<OcBlockContactForm :errors="form.errors" :busy="form.processing" :sent="form.wasSuccessful" :cards="cards" @submit.prevent="send" @again="form.reset()" />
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
| `packages/blocks/src/parts/site-contact-form.css` | Styles |
| `packages/blocks/blocks/contact-form.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockContactForm.tsx` / `packages/vue/src/blocks/OcBlockContactForm.vue` | Wrappers |
| `resources/views/components/block/contact-form.blade.php` | Laravel: `<x-oc::block.contact-form>` |

// Stand-in for the server on this page only: answers POST /contact like the protocol above. (() => { const real = window.fetch.bind(window); window.fetch = async (url, init) => { if (new URL(String(url), location.href).pathname !== "/contact") return real(url, init); const data = init.body; const errors = {}; if (!String(data.get("name") || "").trim()) errors.name = "Fill in your name."; if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(data.get("email") || ""))) errors.email = "Fill in a valid e-mail address."; if (!data.get("subject")) errors.subject = "Choose a subject."; if (!String(data.get("message") || "").trim()) errors.message = "Write a short message."; await new Promise((done) => setTimeout(done, 700)); const sent = Object.keys(errors).length === 0; return new Response(JSON.stringify(sent ? { sent } : { sent, errors }), { status: sent ? 200 : 422, headers: { "Content-Type": "application/json" } }); }; })();
