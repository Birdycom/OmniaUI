# Auth split

Source: https://omniaui.eu/ui/blocks/auth-split (version 0.19.10)

Two-column authentication layout; the brand panel is hidden below 62rem. Reuses the form-field, input, reveal and button components. [All blocks](./blocks.md).

## Example

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/blocks/blocks/auth-split.html`. The demo uses the `--photo` variant; photo: hieroglyphs in the Valley of the Kings by Serge Cools (Birdycom).

### Photo panel and form attributes

The brand panel takes a photo with `photo`, the logo link goes to `logoHref`, and extra attributes for the form (such as `wire:submit` in Livewire) go in `form` (Blade), `formProps` (React) or `formAttrs` (Vue).

#### Auth split

HTML:

```html
<div class="oc-block-authsplit">
  <aside class="oc-block-authsplit-brand oc-block-authsplit-brand--photo" style="--oc-authsplit-photo: url('/img/blocks/auth-split-photo.webp')">
    <a class="oc-block-authsplit-logo" href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg> Company 1</a>
    <blockquote class="oc-block-authsplit-quote">
      <p>“One calm place for contacts, invoices and the day-to-day work.”</p>
      <footer>User 1, founder</footer>
    </blockquote>
  </aside>
  <div class="oc-block-authsplit-form">
    <form class="oc-block-authsplit-card" action="#" method="post">
      <h2 class="oc-block-authsplit-title">Welcome back</h2>
      <p class="oc-block-authsplit-subtitle">Sign in to your workspace</p>
      <div class="oc-block-authsplit-fields">
        <div class="oc-field">
          <label class="oc-field-label" for="oc-authsplit-email">E-mail</label>
          <input class="oc-input" id="oc-authsplit-email" name="email" type="email" autocomplete="username" placeholder="name@company1.example" required>
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="oc-authsplit-password">Password</label>
          <div class="oc-input-reveal">
            <input class="oc-input" id="oc-authsplit-password" name="password" type="password" autocomplete="current-password" required>
            <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
          </div>
        </div>
        <div class="oc-block-authsplit-row">
          <label><input class="oc-checkbox" type="checkbox" name="remember"> Remember me</label>
          <a class="oc-link" href="#">Forgot password?</a>
        </div>
        <button class="oc-btn w-full" type="submit">Sign in</button>
      </div>
    </form>
  </div>
</div>
```

React:

```tsx
import { BlockAuthSplit, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <BlockAuthSplit headingLevel={2}
      photo="/img/blocks/auth-split-photo.webp"
      logo={<><Webicon name="mdi:home-outline" /> Company 1</>}
      logoHref="/"
      quote="“One calm place for contacts, invoices and the day-to-day work.”"
      quoteAuthor="User 1, founder"
      title="Welcome back"
      subtitle="Sign in to your workspace"
      forgotHref="/forgot-password"
      emailPlaceholder="name@company1.example"
      formProps={{ action: "/login", noValidate: true }}
      onSubmit={(values) => fetch("/login", { method: "POST", body: JSON.stringify(values) })}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBlockAuthSplit, OcCheckbox, OcFormField, OcInput, OcPasswordInput, OcWebicon } from '@birdycom/omniaui-vue'

const email = ref('')
const password = ref('')
const remember = ref(false)

function signIn(event: SubmitEvent) {
  event.preventDefault()
  // post email, password and remember to your API
}
</script>

<template>
  <OcBlockAuthSplit :heading-level="2"
    photo="/img/blocks/auth-split-photo.webp"
    logo-href="/"
    title="Welcome back"
    subtitle="Sign in to your workspace"
    quote="“One calm place for contacts, invoices and the day-to-day work.”"
    quote-author="User 1, founder"
    :form-attrs="{ novalidate: true }"
    @submit="signIn"
  >
    <template #logo><OcWebicon name="mdi:home-outline" /> Company 1</template>
    <OcFormField label="E-mail" v-slot="f">
      <OcInput :id="f.id" v-model="email" name="email" type="email" autocomplete="username" placeholder="name@company1.example" required />
    </OcFormField>
    <OcFormField label="Password" v-slot="f">
      <OcPasswordInput :id="f.id" v-model="password" name="password" autocomplete="current-password" required />
    </OcFormField>
    <template #row>
      <OcCheckbox v-model="remember" name="remember" label="Remember me" />
      <a class="oc-link" href="/forgot-password">Forgot password?</a>
    </template>
  </OcBlockAuthSplit>
</template>
```

Blade:

```blade
<x-oc::block.auth-split heading-level="2" action="/login" photo="/img/blocks/auth-split-photo.webp" logo-href="/">
    <x-slot:logo><x-oc::webicon name="mdi:home-outline" /> Company 1</x-slot:logo>
    <x-slot:quote>
        <p>&ldquo;One calm place for contacts, invoices and the day-to-day work.&rdquo;</p>
        <footer>User 1, founder</footer>
    </x-slot:quote>
    <x-slot:title>Welcome back</x-slot:title>
    <x-slot:subtitle>Sign in to your workspace</x-slot:subtitle>
    <x-slot:fields>
        <x-oc::form-field label="E-mail" for="email" name="email">
            <x-oc::input id="email" name="email" type="email" :value="old('email')" autocomplete="username" placeholder="name@company1.example" required />
        </x-oc::form-field>
        <x-oc::password-input label="Password" id="password" name="password" required />
        <div class="oc-block-authsplit-row">
            <x-oc::checkbox name="remember" label="Remember me" />
            <a class="oc-link" href="/forgot-password">Forgot password?</a>
        </div>
        <x-oc::button type="submit" class="w-full">Sign in</x-oc::button>
    </x-slot:fields>
</x-oc::block.auth-split>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\Facades\Auth;
use Livewire\Attributes\Validate;
use Livewire\Component;

class AuthSplit extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    #[Validate('required')]
    public string $password = '';

    public bool $remember = false;

    public function login()
    {
        $this->validate();

        if (! Auth::attempt(['email' => $this->email, 'password' => $this->password], $this->remember)) {
            $this->addError('email', 'These credentials do not match our records.');

            return;
        }

        return redirect()->intended('/dashboard');
    }

    public function render()
    {
        return view('livewire.auth-split');
    }
}

{{-- resources/views/livewire/auth-split.blade.php --}}
<div>
    {{-- form: extra attributes on the <form>; wire:submit sends it to login() --}}
    <x-oc::block.auth-split heading-level="2" photo="/img/blocks/auth-split-photo.webp" logo-href="/" :form="['wire:submit' => 'login']">
        <x-slot:logo><x-oc::webicon name="mdi:home-outline" /> Company 1</x-slot:logo>
        <x-slot:quote>
            <p>&ldquo;One calm place for contacts, invoices and the day-to-day work.&rdquo;</p>
            <footer>User 1, founder</footer>
        </x-slot:quote>
        <x-slot:title>Welcome back</x-slot:title>
        <x-slot:subtitle>Sign in to your workspace</x-slot:subtitle>
        <x-slot:fields>
            <x-oc::form-field label="E-mail" for="email">
                <x-oc::wire.input model="email" id="email" name="email" type="email" autocomplete="username" placeholder="name@company1.example" required />
            </x-oc::form-field>
            <x-oc::password-input label="Password" id="password" name="password" wire:model="password" required />
            <div class="oc-block-authsplit-row">
                <x-oc::wire.checkbox model="remember" label="Remember me" />
                <a class="oc-link" href="/forgot-password" wire:navigate>Forgot password?</a>
            </div>
            <x-oc::button type="submit" class="w-full">Sign in</x-oc::button>
        </x-slot:fields>
    </x-oc::block.auth-split>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authsplit">
      <aside class="oc-block-authsplit-brand oc-block-authsplit-brand--photo" style="--oc-authsplit-photo: url('/img/blocks/auth-split-photo.webp')">
        <a class="oc-block-authsplit-logo" href="#"><svg data-icon="mdi:home-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3" /></svg> Company 1</a>
        <blockquote class="oc-block-authsplit-quote">
          <p>“One calm place for contacts, invoices and the day-to-day work.”</p>
          <footer>User 1, founder</footer>
        </blockquote>
      </aside>
      <div class="oc-block-authsplit-form">
        <form class="oc-block-authsplit-card" action="#" method="post">
          <h2 class="oc-block-authsplit-title">Welcome back</h2>
          <p class="oc-block-authsplit-subtitle">Sign in to your workspace</p>
          <div class="oc-block-authsplit-fields">
            <div class="oc-field">
              <label class="oc-field-label" for="oc-authsplit-email">E-mail</label>
              <input class="oc-input" id="oc-authsplit-email" name="email" type="email" autocomplete="username" placeholder="name@company1.example" required>
            </div>
            <div class="oc-field">
              <label class="oc-field-label" for="oc-authsplit-password">Password</label>
              <div class="oc-input-reveal">
                <input class="oc-input" id="oc-authsplit-password" name="password" type="password" autocomplete="current-password" required>
                <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
              </div>
            </div>
            <div class="oc-block-authsplit-row">
              <label><input class="oc-checkbox" type="checkbox" name="remember"> Remember me</label>
              <a class="oc-link" href="#">Forgot password?</a>
            </div>
            <button class="oc-btn w-full" type="submit">Sign in</button>
          </div>
        </form>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add auth-split
# React, Vue and Blade
npx omniaui add auth-split -f react
npx omniaui add auth-split -f vue
npx omniaui add auth-split -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: logo, quote, title, subtitle, fields, submit, footer link.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-authsplit` | Grid root (two columns from 62rem) |
| `.oc-block-authsplit-brand` | Left brand panel (primary gradient) |
| `.oc-block-authsplit-logo` | Logo link |
| `.oc-block-authsplit-quote` | Quote (`blockquote` with `p` + `footer`) |
| `.oc-block-authsplit-form` | Right column that centers the card |
| `.oc-block-authsplit-card` | Form width limiter |
| `.oc-block-authsplit-title / -subtitle` | Heading and sub line |
| `.oc-block-authsplit-fields / -row` | Field stack and a justified row (remember me / forgot password) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockAuthSplit } from "@birdycom/omniaui-react";
<BlockAuthSplit />
<!-- Vue -->
import { OcBlockAuthSplit } from "@birdycom/omniaui-vue";
<OcBlockAuthSplit />
<!-- Laravel Blade -->
<x-oc::block.auth-split />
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
| `packages/blocks/blocks/auth-split.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockAuthSplit.tsx` / `packages/vue/src/blocks/OcBlockAuthSplit.vue` | Wrappers |
| `resources/views/components/block/auth-split.blade.php` | Laravel: `<x-oc::block.auth-split>` |
