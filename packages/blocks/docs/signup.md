# Signup [Free + Pro](https://omniaui.eu/ui/pro)

Source: https://omniaui.eu/ui/blocks/signup (version 0.19.11)

Three account-creation layouts: simple card, split with image panel and a muted page with social sign-up. Same parts as the login blocks. [All blocks](./blocks.md).

## Examples

Plain HTML and CSS. Each preview shows the markup that builds it, also available as a snippet in `packages/blocks/blocks/` (the variants marked Pro are part of [OmniaUI Pro](https://omniaui.eu/ui/pro)): `signup-01`, `signup-02`, `signup-03`.

### Signup 01 - Simple card

Create-account card with name, e-mail, password and confirmation. Snippet: `signup-01` (`npx omniaui add signup-01`).

#### Signup 01 - Simple card

HTML:

```html
<div class="oc-block-authpage oc-block-authpage--plain">
  <form class="oc-block-authcard" action="#" method="post">
    <span class="oc-block-authcard-logo"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
    <div class="oc-block-authcard-head">
      <h2 class="oc-block-authcard-title">Create an account</h2>
      <p class="oc-block-authcard-text">Enter your information to get started</p>
    </div>
    <div class="oc-block-authcard-fields">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-signup01-name">Full name</label>
        <input class="oc-input" id="oc-signup01-name" name="text" type="text" autocomplete="name" required placeholder="Contact 1">
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-signup01-email">E-mail</label>
        <input class="oc-input" id="oc-signup01-email" name="email" type="email" autocomplete="email" required placeholder="name@company1.example">
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-signup01-password">Password</label>
        <div class="oc-input-reveal">
          <input class="oc-input" id="oc-signup01-password" name="oc-signup01-password" type="password" autocomplete="new-password" required>
          <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-signup01-confirm">Confirm password</label>
        <div class="oc-input-reveal">
          <input class="oc-input" id="oc-signup01-confirm" name="oc-signup01-confirm" type="password" autocomplete="new-password" required>
          <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
        </div>
      </div>
      <p class="oc-block-authcard-hint">Must be at least 8 characters long.</p>
      <button class="oc-btn oc-block-authcard-submit" type="submit">Create account</button>
    </div>
    <p class="oc-block-authcard-foot">Already have an account? <a href="#">Sign in</a></p>
  </form>
</div>
```

React:

```tsx
import { BlockSignup01 } from "@birdycom/omniaui-react";

// Full name, e-mail, password and confirm field come with the block; onSubmit gets { name, email, password, confirm, terms }
<BlockSignup01 headingLevel={2} emailPlaceholder="name@company1.example" namePlaceholder="Contact 1"
  action="/register"
  footer={<>Already have an account? <a href="/login">Sign in</a></>}
  onSubmit={(values) => register(values)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSignup01 } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ register: [form: FormData] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  emit('register', new FormData(event.target as HTMLFormElement))
}
</script>

<template>
  <OcBlockSignup01 :heading-level="2" email-placeholder="name@company1.example" name-placeholder="Contact 1" action="/register" footer="Already have an account?" :footer-link="{ label: 'Sign in', href: '/login' }" @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.signup-01 heading-level="2" :form="['action' => '/register']">
    <x-slot:fields>
        <x-oc::form-field label="Full name" for="name" name="name"><x-oc::input id="name" name="name" :value="old('name')" autocomplete="name" required placeholder="Contact 1" /></x-oc::form-field>
        <x-oc::form-field label="E-mail" for="email" name="email"><x-oc::input id="email" name="email" type="email" :value="old('email')" autocomplete="email" required placeholder="name@company1.example" /></x-oc::form-field>
        <x-oc::password-input label="Password" id="password" name="password" autocomplete="new-password" required />
        <x-oc::password-input label="Confirm password" id="password_confirmation" name="password_confirmation" autocomplete="new-password" required />
        <p class="oc-block-authcard-hint">Must be at least 8 characters long.</p>
        <x-oc::button type="submit" class="oc-block-authcard-submit">Create account</x-oc::button>
    </x-slot:fields>
    <x-slot:footer>Already have an account? <a href="/login">Sign in</a></x-slot:footer>
</x-oc::block.signup-01>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class Register extends Component
{
    #[Validate('required|string|max:255')]
    public string $name = '';

    #[Validate('required|email|max:255')]
    public string $email = '';

    #[Validate('required|min:8|confirmed')]
    public string $password = '';

    public string $password_confirmation = '';

    public function register(): void
    {
        $this->validate();
        // create the user, log in and redirect
    }

    public function render()
    {
        return view('livewire.register');
    }
}

{{-- resources/views/livewire/register.blade.php --}}
<div>
    {{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
    <x-oc::block.signup-01 heading-level="2" :form="['wire:submit' => 'register']">
        <x-slot:fields>
            <x-oc::form-field label="Full name" for="name" name="name"><x-oc::wire.input id="name" model="name" autocomplete="name" required placeholder="Contact 1" /></x-oc::form-field>
            <x-oc::form-field label="E-mail" for="email" name="email"><x-oc::wire.input id="email" model="email" blur type="email" autocomplete="email" required placeholder="name@company1.example" /></x-oc::form-field>
            <x-oc::password-input label="Password" id="password" wire:model="password" autocomplete="new-password" :error="$errors->has('password')" required />
            @error('password') <p class="oc-field-error">{{ $message }}</p> @enderror
            <x-oc::password-input label="Confirm password" id="password_confirmation" wire:model="password_confirmation" autocomplete="new-password" required />
            <p class="oc-block-authcard-hint">Must be at least 8 characters long.</p>
            <x-oc::button type="submit" class="oc-block-authcard-submit">Create account</x-oc::button>
        </x-slot:fields>
        <x-slot:footer>Already have an account? <a href="/login" wire:navigate>Sign in</a></x-slot:footer>
    </x-oc::block.signup-01>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authpage oc-block-authpage--plain">
      <form class="oc-block-authcard" action="#" method="post">
        <span class="oc-block-authcard-logo"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
        <div class="oc-block-authcard-head">
          <h2 class="oc-block-authcard-title">Create an account</h2>
          <p class="oc-block-authcard-text">Enter your information to get started</p>
        </div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-signup01-name">Full name</label>
            <input class="oc-input" id="oc-signup01-name" name="text" type="text" autocomplete="name" required placeholder="Contact 1">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-signup01-email">E-mail</label>
            <input class="oc-input" id="oc-signup01-email" name="email" type="email" autocomplete="email" required placeholder="name@company1.example">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-signup01-password">Password</label>
            <div class="oc-input-reveal">
              <input class="oc-input" id="oc-signup01-password" name="oc-signup01-password" type="password" autocomplete="new-password" required>
              <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
            </div>
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-signup01-confirm">Confirm password</label>
            <div class="oc-input-reveal">
              <input class="oc-input" id="oc-signup01-confirm" name="oc-signup01-confirm" type="password" autocomplete="new-password" required>
              <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
            </div>
          </div>
          <p class="oc-block-authcard-hint">Must be at least 8 characters long.</p>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Create account</button>
        </div>
        <p class="oc-block-authcard-foot">Already have an account? <a href="#">Sign in</a></p>
      </form>
    </div>
    """
}
```

### Signup 02 - Split with image panel

Registration form next to a brand panel with a quote; the panel hides on narrow containers. Snippet: `signup-02` (`npx omniaui add signup-02`).

#### Signup 02 - Split with image panel

HTML:

```html
<div class="oc-block-authduo oc-block-authduo--reverse">
  <div class="oc-block-authduo-grid">
    <aside class="oc-block-authduo-panel oc-block-authduo-panel--image">
      <a class="oc-block-authduo-logo" href="#"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg> Company 1</a>
      <blockquote class="oc-block-authduo-quote">
        <p>“Setup took ten minutes and the whole team was on board by lunch.”</p>
        <footer>Customer 3, product manager</footer>
      </blockquote>
    </aside>
    <div class="oc-block-authduo-form">
      <form class="oc-block-authcard oc-block-authcard--flat" action="#" method="post">
        <div class="oc-block-authcard-head">
          <h2 class="oc-block-authcard-title">Create your account</h2>
          <p class="oc-block-authcard-text">Free for 14 days, no card needed</p>
        </div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-signup02-name">Full name</label>
            <input class="oc-input" id="oc-signup02-name" name="text" type="text" autocomplete="name" required placeholder="Contact 1">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-signup02-email">E-mail</label>
            <input class="oc-input" id="oc-signup02-email" name="email" type="email" autocomplete="email" required placeholder="name@company1.example">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-signup02-password">Password</label>
            <div class="oc-input-reveal">
              <input class="oc-input" id="oc-signup02-password" name="oc-signup02-password" type="password" autocomplete="new-password" required>
              <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
            </div>
          </div>
          <label><input class="oc-checkbox" type="checkbox" name="terms" required> I agree to the <a class="oc-link" href="#">terms</a></label>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Create account</button>
        </div>
        <p class="oc-block-authcard-foot">Already registered? <a href="#">Sign in</a></p>
      </form>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockSignup02 } from "@birdycom/omniaui-react";

<BlockSignup02 headingLevel={2} emailPlaceholder="name@company1.example" namePlaceholder="Contact 1"
  action="/register"
  panel={{ logo: "Company 1", logoHref: "/", quote: "“Setup took ten minutes and the whole team was on board by lunch.”", quoteAuthor: "Customer 3, product manager" }}
  terms={<>I agree to the <a className="oc-link" href="/terms">terms</a></>}
  footer={<>Already registered? <a href="/login">Sign in</a></>}
  onSubmit={(values) => register(values)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockSignup02 } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ register: [form: FormData] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  emit('register', new FormData(event.target as HTMLFormElement))
}
</script>

<template>
  <OcBlockSignup02 :heading-level="2" email-placeholder="name@company1.example" name-placeholder="Contact 1" action="/register"
    :panel="{ logo: 'Company 1', logoHref: '/', quote: '“Setup took ten minutes and the whole team was on board by lunch.”', quoteAuthor: 'Customer 3, product manager' }"
    terms="I agree to the" :terms-link="{ label: 'terms', href: '/terms' }"
    footer="Already registered?" :footer-link="{ label: 'Sign in', href: '/login' }"
    @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.signup-02 heading-level="2" :form="['action' => '/register']">
    <x-slot:panel>
        <aside class="oc-block-authduo-panel oc-block-authduo-panel--image">
            <a class="oc-block-authduo-logo" href="/"><x-oc::webicon name="mdi:layers-outline" /> Company 1</a>
            <blockquote class="oc-block-authduo-quote">
                <p>“Setup took ten minutes and the whole team was on board by lunch.”</p>
                <footer>Customer 3, product manager</footer>
            </blockquote>
        </aside>
    </x-slot:panel>
    <x-slot:fields>
        <x-oc::form-field label="Full name" for="name" name="name"><x-oc::input id="name" name="name" :value="old('name')" autocomplete="name" required placeholder="Contact 1" /></x-oc::form-field>
        <x-oc::form-field label="E-mail" for="email" name="email"><x-oc::input id="email" name="email" type="email" :value="old('email')" autocomplete="email" required placeholder="name@company1.example" /></x-oc::form-field>
        <x-oc::password-input label="Password" id="password" name="password" autocomplete="new-password" required />
        <x-oc::checkbox name="terms" required>I agree to the <a class="oc-link" href="/terms">terms</a></x-oc::checkbox>
        <x-oc::button type="submit" class="oc-block-authcard-submit">Create account</x-oc::button>
    </x-slot:fields>
    <x-slot:footer>Already registered? <a href="/login">Sign in</a></x-slot:footer>
</x-oc::block.signup-02>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class RegisterSplit extends Component
{
    #[Validate('required|string|max:255')]
    public string $name = '';

    #[Validate('required|email|max:255')]
    public string $email = '';

    #[Validate('required|min:8')]
    public string $password = '';

    #[Validate('accepted')]
    public bool $terms = false;

    public function register(): void
    {
        $this->validate();
        // create the user and the 14-day trial, then redirect
    }

    public function render()
    {
        return view('livewire.register-split');
    }
}

{{-- resources/views/livewire/register-split.blade.php --}}
<div>
    {{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
    <x-oc::block.signup-02 heading-level="2" :form="['wire:submit' => 'register']">
        <x-slot:panel>
            <aside class="oc-block-authduo-panel oc-block-authduo-panel--image">
                <a class="oc-block-authduo-logo" href="/"><x-oc::webicon name="mdi:layers-outline" /> Company 1</a>
                <blockquote class="oc-block-authduo-quote">
                    <p>“Setup took ten minutes and the whole team was on board by lunch.”</p>
                    <footer>Customer 3, product manager</footer>
                </blockquote>
            </aside>
        </x-slot:panel>
        <x-slot:fields>
            <x-oc::form-field label="Full name" for="name" name="name"><x-oc::wire.input id="name" model="name" autocomplete="name" required placeholder="Contact 1" /></x-oc::form-field>
            <x-oc::form-field label="E-mail" for="email" name="email"><x-oc::wire.input id="email" model="email" blur type="email" autocomplete="email" required placeholder="name@company1.example" /></x-oc::form-field>
            <x-oc::password-input label="Password" id="password" wire:model="password" autocomplete="new-password" :error="$errors->has('password')" required />
            <x-oc::wire.checkbox model="terms" required>I agree to the <a class="oc-link" href="/terms">terms</a></x-oc::wire.checkbox>
            @error('terms') <p class="oc-field-error">{{ $message }}</p> @enderror
            <x-oc::button type="submit" class="oc-block-authcard-submit">Create account</x-oc::button>
        </x-slot:fields>
        <x-slot:footer>Already registered? <a href="/login" wire:navigate>Sign in</a></x-slot:footer>
    </x-oc::block.signup-02>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authduo oc-block-authduo--reverse">
      <div class="oc-block-authduo-grid">
        <aside class="oc-block-authduo-panel oc-block-authduo-panel--image">
          <a class="oc-block-authduo-logo" href="#"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg> Company 1</a>
          <blockquote class="oc-block-authduo-quote">
            <p>“Setup took ten minutes and the whole team was on board by lunch.”</p>
            <footer>Customer 3, product manager</footer>
          </blockquote>
        </aside>
        <div class="oc-block-authduo-form">
          <form class="oc-block-authcard oc-block-authcard--flat" action="#" method="post">
            <div class="oc-block-authcard-head">
              <h2 class="oc-block-authcard-title">Create your account</h2>
              <p class="oc-block-authcard-text">Free for 14 days, no card needed</p>
            </div>
            <div class="oc-block-authcard-fields">
              <div class="oc-field">
                <label class="oc-field-label" for="oc-signup02-name">Full name</label>
                <input class="oc-input" id="oc-signup02-name" name="text" type="text" autocomplete="name" required placeholder="Contact 1">
              </div>
              <div class="oc-field">
                <label class="oc-field-label" for="oc-signup02-email">E-mail</label>
                <input class="oc-input" id="oc-signup02-email" name="email" type="email" autocomplete="email" required placeholder="name@company1.example">
              </div>
              <div class="oc-field">
                <label class="oc-field-label" for="oc-signup02-password">Password</label>
                <div class="oc-input-reveal">
                  <input class="oc-input" id="oc-signup02-password" name="oc-signup02-password" type="password" autocomplete="new-password" required>
                  <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
                </div>
              </div>
              <label><input class="oc-checkbox" type="checkbox" name="terms" required> I agree to the <a class="oc-link" href="#">terms</a></label>
              <button class="oc-btn oc-block-authcard-submit" type="submit">Create account</button>
            </div>
            <p class="oc-block-authcard-foot">Already registered? <a href="#">Sign in</a></p>
          </form>
        </div>
      </div>
    </div>
    """
}
```

### Signup 03 - Muted background with social buttons

Sign-up card on a muted page: social buttons, divider, e-mail form and legal line. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Signup 03 - Muted background with social buttons Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Interactions are native HTML and CSS (details, popover, dialog, `:has()`).

| Class / attribute | Description |
| --- | --- |
| `.oc-block-authpage` | Page wrapper that centers one card. Modifier: --plain (page background instead of muted) |
| `.oc-block-authpage--full` | A real sign-in page: the full viewport height (100dvh) without the frame, so the background does not run on under the box. Also `.oc-block-authduo--full` and `.oc-block-authmin--full`. React and Vue: `fullPage`; Blade and Livewire: `:full-page="true"`. |
| `noValidate`, password texts | `noValidate` (Blade `:no-validate="true"`) puts `novalidate` on the form: the browser shows no messages of its own, your validation does. `showPasswordLabel`, `hidePasswordLabel` and `togglePasswordLabel` (Blade `show-label`, `hide-label`, `toggle-label`) set the password button; the field labels are props too. Without props a block shows no footer, legal line, links, quote, logo or placeholder: pass them yourself, as the code tabs above do. |
| `.oc-block-authcard` | Card column. Modifiers: --flat (no card chrome), --wide |
| `.oc-block-authcard-logo` | Icon tile above the title |
| `.oc-block-authcard-head / -title / -text` | Centered heading block, title and description |
| `.oc-block-authcard-fields / -row` | Field stack and a justified row (remember me / forgot password) |
| `.oc-block-authcard-submit` | Full-width submit button |
| `.oc-block-authcard-foot / -legal / -hint` | Switch-form line, legal line, small helper text |
| `.oc-block-authcard-center` | Centered column (OTP input) |
| `.oc-block-authsocial` | Auto-fit grid of social buttons |
| `.oc-block-authduo` | Split layout root (container query: two columns from 42rem of its own width). Modifier: --reverse |
| `.oc-block-authduo-grid / -panel / -form` | Grid, brand panel (modifiers --image, --muted) and form column |
| `.oc-block-authduo-logo / -quote` | Panel logo and quote |
| `.oc-block-authmin` | Minimal centered column without a card |
| `.oc-separator-text` | Divider with centered text (separator component) |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`page`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page) | ✓ 85 | ✓ 85 | ✓ 110 | ✓ 1 | ✓ 71 | ✓ 85 | ✓ 110 | ✓ 1 | ✓ 14.0 | ✓ 60 |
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
| `packages/blocks/blocks/signup-01.html` | Copy-paste markup |
| `packages/blocks/blocks/signup-02.html` | Copy-paste markup |
