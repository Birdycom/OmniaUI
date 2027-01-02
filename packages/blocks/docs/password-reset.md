# Forgot and reset password

Source: https://omniaui.eu/ui/blocks/password-reset (version 0.19.11)

The two screens of a password recovery flow: request a reset link, then choose a new password. [All blocks](./blocks.md).

## Examples

Plain HTML and CSS. Each preview shows the markup that builds it, also available as a snippet in `packages/blocks/blocks/`: `forgot-password`, `reset-password`.

### Forgot password

Request a reset link: e-mail field, submit and a back link. Snippet: `forgot-password` (`npx omniaui add forgot-password`).

#### Forgot password

HTML:

```html
<div class="oc-block-authpage oc-block-authpage--plain">
  <form class="oc-block-authcard" action="#" method="post">
    <span class="oc-block-authcard-logo"><svg data-icon="mdi:email-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zm-2 0l-8 5l-8-5zm0 12H4V8l8 5l8-5z" /></svg></span>
    <div class="oc-block-authcard-head">
      <h2 class="oc-block-authcard-title">Forgot your password?</h2>
      <p class="oc-block-authcard-text">Enter your e-mail and we will send you a reset link</p>
    </div>
    <div class="oc-block-authcard-fields">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-forgot-email">E-mail</label>
        <input class="oc-input" id="oc-forgot-email" name="email" type="email" autocomplete="username" required placeholder="name@company1.example">
      </div>
      <button class="oc-btn oc-block-authcard-submit" type="submit">Send reset link</button>
    </div>
    <p class="oc-block-authcard-foot"><a href="#">Back to sign in</a></p>
  </form>
</div>
```

React:

```tsx
import { BlockForgotPassword } from "@birdycom/omniaui-react";

<BlockForgotPassword headingLevel={2} emailPlaceholder="name@company1.example"
  action="/forgot-password"
  footer={<a href="/login">Back to sign in</a>}
  onSubmit={({ email }) => sendResetLink(email)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockForgotPassword } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ send: [email: string] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  emit('send', String(new FormData(event.target as HTMLFormElement).get('email')))
}
</script>

<template>
  <OcBlockForgotPassword :heading-level="2" email-placeholder="name@company1.example" action="/forgot-password" :footer-link="{ label: 'Back to sign in', href: '/login' }" @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.forgot-password heading-level="2" :form="['action' => '/forgot-password']">
    <x-slot:fields>
        <x-oc::form-field label="E-mail" for="oc-forgot-email" name="email">
            <x-oc::input name="email" id="oc-forgot-email" type="email" autocomplete="username" required placeholder="name@company1.example" />
        </x-oc::form-field>
        <x-oc::button type="submit" class="oc-block-authcard-submit">Send reset link</x-oc::button>
    </x-slot:fields>
    <x-slot:footer><a href="/login">Back to sign in</a></x-slot:footer>
</x-oc::block.forgot-password>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\Facades\Password;
use Livewire\Attributes\Validate;
use Livewire\Component;

class PasswordResetForgotPassword extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    public function send(): void
    {
        $this->validate();
        $status = Password::sendResetLink(['email' => $this->email]);
        session()->flash('status', __($status));
    }

    public function render()
    {
        return view('livewire.password-reset-forgot-password');
    }
}

{{-- resources/views/livewire/password-reset-forgot-password.blade.php --}}
{{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
<x-oc::block.forgot-password heading-level="2" :form="['wire:submit' => 'send']">
    <x-slot:fields>
        <x-oc::form-field label="E-mail" for="oc-forgot-email" name="email">
            <x-oc::wire.input model="email" id="oc-forgot-email" type="email" autocomplete="username" required placeholder="name@company1.example" />
        </x-oc::form-field>
        <x-oc::button type="submit" class="oc-block-authcard-submit">Send reset link</x-oc::button>
    </x-slot:fields>
    <x-slot:footer><a href="/login">Back to sign in</a></x-slot:footer>
</x-oc::block.forgot-password>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authpage oc-block-authpage--plain">
      <form class="oc-block-authcard" action="#" method="post">
        <span class="oc-block-authcard-logo"><svg data-icon="mdi:email-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zm-2 0l-8 5l-8-5zm0 12H4V8l8 5l8-5z" /></svg></span>
        <div class="oc-block-authcard-head">
          <h2 class="oc-block-authcard-title">Forgot your password?</h2>
          <p class="oc-block-authcard-text">Enter your e-mail and we will send you a reset link</p>
        </div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-forgot-email">E-mail</label>
            <input class="oc-input" id="oc-forgot-email" name="email" type="email" autocomplete="username" required placeholder="name@company1.example">
          </div>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Send reset link</button>
        </div>
        <p class="oc-block-authcard-foot"><a href="#">Back to sign in</a></p>
      </form>
    </div>
    """
}
```

### Reset password

Choose a new password: password with reveal, confirmation, a rules hint and submit. Snippet: `reset-password` (`npx omniaui add reset-password`).

#### Reset password

HTML:

```html
<div class="oc-block-authpage oc-block-authpage--plain">
  <form class="oc-block-authcard" action="#" method="post">
    <span class="oc-block-authcard-logo"><svg data-icon="mdi:lock-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 17a2 2 0 0 1-2-2c0-1.11.89-2 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2m6 3V10H6v10zm0-12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h1V6a5 5 0 0 1 5-5a5 5 0 0 1 5 5v2zm-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3" /></svg></span>
    <div class="oc-block-authcard-head">
      <h2 class="oc-block-authcard-title">Set a new password</h2>
      <p class="oc-block-authcard-text">Your new password must differ from earlier ones</p>
    </div>
    <div class="oc-block-authcard-fields">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-reset-password">New password</label>
        <div class="oc-input-reveal">
          <input class="oc-input" id="oc-reset-password" name="oc-reset-password" type="password" autocomplete="new-password" required>
          <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-reset-confirm">Confirm password</label>
        <div class="oc-input-reveal">
          <input class="oc-input" id="oc-reset-confirm" name="oc-reset-confirm" type="password" autocomplete="new-password" required>
          <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
        </div>
      </div>
      <p class="oc-block-authcard-hint">At least 8 characters, with a number and a symbol.</p>
      <button class="oc-btn oc-block-authcard-submit" type="submit">Reset password</button>
    </div>
    <p class="oc-block-authcard-foot"><a href="#">Back to sign in</a></p>
  </form>
</div>
```

React:

```tsx
import { BlockResetPassword } from "@birdycom/omniaui-react";

<BlockResetPassword headingLevel={2}
  action="/reset-password"
  footer={<a href="/login">Back to sign in</a>}
  onSubmit={({ password, confirm }) => resetPassword(token, password, confirm)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockResetPassword } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ reset: [password: string, confirm: string] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  const data = new FormData(event.target as HTMLFormElement)
  emit('reset', String(data.get('password')), String(data.get('password_confirmation')))
}
</script>

<template>
  <OcBlockResetPassword :heading-level="2" action="/reset-password" :footer-link="{ label: 'Back to sign in', href: '/login' }" @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.reset-password heading-level="2" :form="['action' => '/reset-password']">
    <x-slot:fields>
        <x-oc::password-input label="New password" id="oc-reset-password" name="password" autocomplete="new-password" required />
        <x-oc::password-input label="Confirm password" id="oc-reset-confirm" name="password_confirmation" autocomplete="new-password" required />
        <p class="oc-block-authcard-hint">At least 8 characters, with a number and a symbol.</p>
        <x-oc::button type="submit" class="oc-block-authcard-submit">Reset password</x-oc::button>
    </x-slot:fields>
    <x-slot:footer><a href="/login">Back to sign in</a></x-slot:footer>
</x-oc::block.reset-password>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class PasswordResetResetPassword extends Component
{
    public string $token = '';

    public string $email = '';

    #[Validate('required|min:8|confirmed')]
    public string $password = '';

    public string $password_confirmation = '';

    public function resetPassword(): void
    {
        $this->validate();
        // Password::reset([...], fn ($user, $password) => $user->forceFill(['password' => Hash::make($password)])->save());
    }

    public function render()
    {
        return view('livewire.password-reset-reset-password');
    }
}

{{-- resources/views/livewire/password-reset-reset-password.blade.php --}}
{{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
<x-oc::block.reset-password heading-level="2" :form="['wire:submit' => 'resetPassword']">
    <x-slot:fields>
        <x-oc::password-input label="New password" id="oc-reset-password" name="password" wire:model="password" autocomplete="new-password" required />
        <x-oc::password-input label="Confirm password" id="oc-reset-confirm" name="password_confirmation" wire:model="password_confirmation" autocomplete="new-password" required />
        <p class="oc-block-authcard-hint">At least 8 characters, with a number and a symbol.</p>
        <x-oc::button type="submit" class="oc-block-authcard-submit">Reset password</x-oc::button>
    </x-slot:fields>
    <x-slot:footer><a href="/login">Back to sign in</a></x-slot:footer>
</x-oc::block.reset-password>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authpage oc-block-authpage--plain">
      <form class="oc-block-authcard" action="#" method="post">
        <span class="oc-block-authcard-logo"><svg data-icon="mdi:lock-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 17a2 2 0 0 1-2-2c0-1.11.89-2 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2m6 3V10H6v10zm0-12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10c0-1.11.89-2 2-2h1V6a5 5 0 0 1 5-5a5 5 0 0 1 5 5v2zm-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3" /></svg></span>
        <div class="oc-block-authcard-head">
          <h2 class="oc-block-authcard-title">Set a new password</h2>
          <p class="oc-block-authcard-text">Your new password must differ from earlier ones</p>
        </div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-reset-password">New password</label>
            <div class="oc-input-reveal">
              <input class="oc-input" id="oc-reset-password" name="oc-reset-password" type="password" autocomplete="new-password" required>
              <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
            </div>
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-reset-confirm">Confirm password</label>
            <div class="oc-input-reveal">
              <input class="oc-input" id="oc-reset-confirm" name="oc-reset-confirm" type="password" autocomplete="new-password" required>
              <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
            </div>
          </div>
          <p class="oc-block-authcard-hint">At least 8 characters, with a number and a symbol.</p>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Reset password</button>
        </div>
        <p class="oc-block-authcard-foot"><a href="#">Back to sign in</a></p>
      </form>
    </div>
    """
}
```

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
