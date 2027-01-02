# Authentication Block

Source: https://omniaui.eu/ui/blocks/auth (version 0.19.10)

Login/registration form block: centered card with fields and optional social login. [All blocks](./blocks.md).

## Example

Centered auth card with email, password, primary action and social login. Live block with the HTML that builds it (HTML tab). Colors come from the theme tokens, so it follows light and dark mode.

#### Authentication

HTML:

```html
<div class="oc-block-auth">
  <div class="oc-block-auth-card">
    <h2>Sign in</h2>
    <p class="oc-block-subtitle">Enter your credentials to continue</p>
    <div class="oc-form-group">
      <label class="oc-label">Email</label>
      <input class="oc-input" type="email" autocomplete="email" placeholder="name@company1.example">
    </div>
    <div class="oc-form-group">
      <label class="oc-label">Password</label>
      <input class="oc-input" type="password" autocomplete="current-password">
    </div>
    <button class="oc-btn w-full">Sign in</button>
    <div class="oc-block-auth-divider">or continue with</div>
    <button class="oc-btn oc-btn--outline w-full">Sign in with Google</button>
  </div>
  <div class="oc-block-auth-footer">
    Don't have an account? <a href="#">Sign up</a>
  </div>
</div>
```

React:

```tsx
import { BlockAuth } from "@birdycom/omniaui-react";

async function signIn(email: string, password: string) {
  // POST to your auth endpoint
}

export function Example() {
  return (
    <BlockAuth
      title="Sign in"
      subtitle="Enter your credentials to continue"
      submitLabel="Sign in"
      socialLabel="Sign in with Google"
      dividerLabel="or continue with"
      emailPlaceholder="name@company1.example"
      footer={<>Don't have an account? <a href="/register">Sign up</a></>}
      onSubmit={({ email, password }) => signIn(email, password)}
      onSocial={() => (window.location.href = "/auth/google/redirect")}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockAuth, OcButton, OcFormField, OcInput } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const email = ref("");
const password = ref("");

async function signIn() {
  // POST email.value and password.value to your auth endpoint
}
</script>

<template>
  <OcBlockAuth title="Sign in" subtitle="Enter your credentials to continue" divider="or continue with">
    <form id="oc-auth-form" @submit.prevent="signIn">
      <OcFormField label="Email" for="auth-email" class="oc-form-group">
        <OcInput id="auth-email" v-model="email" type="email" placeholder="name@company1.example" autocomplete="email" />
      </OcFormField>
      <OcFormField label="Password" for="auth-password" class="oc-form-group">
        <OcInput id="auth-password" v-model="password" type="password" autocomplete="current-password" />
      </OcFormField>
    </form>
    <template #actions>
      <OcButton type="submit" form="oc-auth-form" class="w-full">Sign in</OcButton>
    </template>
    <template #social>
      <OcButton variant="outline" href="/auth/google/redirect" class="w-full">Sign in with Google</OcButton>
    </template>
    <template #footer>Don't have an account? <a href="/register">Sign up</a></template>
  </OcBlockAuth>
</template>
```

Blade:

```blade
<x-oc::block.auth>
    <form method="post" action="/login">
        @csrf
        <h2>Sign in</h2>
        <p class="oc-block-subtitle">Enter your credentials to continue</p>
        <x-oc::form-field label="Email" for="auth-email" name="email" class="oc-form-group">
            <x-oc::input name="email" id="auth-email" type="email" placeholder="name@company1.example" autocomplete="email" />
        </x-oc::form-field>
        <x-oc::form-field label="Password" for="auth-password" name="password" class="oc-form-group">
            <x-oc::input name="password" id="auth-password" type="password" autocomplete="current-password" />
        </x-oc::form-field>
        <x-oc::button type="submit" class="w-full">Sign in</x-oc::button>
    </form>
    <div class="oc-block-auth-divider">or continue with</div>
    <x-oc::button variant="outline" href="/auth/google/redirect" class="w-full">Sign in with Google</x-oc::button>
    <x-slot:footer>
        Don't have an account? <a href="/register">Sign up</a>
    </x-slot:footer>
</x-oc::block.auth>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\Facades\Auth;
use Livewire\Attributes\Validate;
use Livewire\Component;

class AuthAuthentication extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    #[Validate('required')]
    public string $password = '';

    public function login()
    {
        $this->validate();

        if (! Auth::attempt(['email' => $this->email, 'password' => $this->password])) {
            $this->addError('email', 'These credentials do not match our records.');

            return;
        }

        return redirect()->intended('/');
    }

    public function render()
    {
        return view('livewire.auth-authentication');
    }
}

{{-- resources/views/livewire/auth-authentication.blade.php --}}
<x-oc::block.auth>
    <form wire:submit="login">
        <h2>Sign in</h2>
        <p class="oc-block-subtitle">Enter your credentials to continue</p>
        <x-oc::form-field label="Email" for="auth-email" name="email" class="oc-form-group">
            <x-oc::wire.input model="email" id="auth-email" type="email" placeholder="name@company1.example" autocomplete="email" />
        </x-oc::form-field>
        <x-oc::form-field label="Password" for="auth-password" name="password" class="oc-form-group">
            <x-oc::wire.input model="password" id="auth-password" type="password" autocomplete="current-password" />
        </x-oc::form-field>
        <x-oc::button type="submit" class="w-full">Sign in</x-oc::button>
    </form>
    <div class="oc-block-auth-divider">or continue with</div>
    <x-oc::button variant="outline" href="/auth/google/redirect" class="w-full">Sign in with Google</x-oc::button>
    <x-slot:footer>
        Don't have an account? <a href="/register">Sign up</a>
    </x-slot:footer>
</x-oc::block.auth>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-auth">
      <div class="oc-block-auth-card">
        <h2>Sign in</h2>
        <p class="oc-block-subtitle">Enter your credentials to continue</p>
        <div class="oc-form-group">
          <label class="oc-label">Email</label>
          <input class="oc-input" type="email" autocomplete="email" placeholder="name@company1.example">
        </div>
        <div class="oc-form-group">
          <label class="oc-label">Password</label>
          <input class="oc-input" type="password" autocomplete="current-password">
        </div>
        <button class="oc-btn w-full">Sign in</button>
        <div class="oc-block-auth-divider">or continue with</div>
        <button class="oc-btn oc-btn--outline w-full">Sign in with Google</button>
      </div>
      <div class="oc-block-auth-footer">
        Don't have an account? <a href="#">Sign up</a>
      </div>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add auth
# React, Vue and Blade
npx omniaui add auth -f react
npx omniaui add auth -f vue
npx omniaui add auth -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class | Description |
| --- | --- |
| `.oc-block-auth` | Auth wrapper — centered, max-width 400px |
| `.oc-block-auth-card` | Card surface with padding and border |
| `.oc-block-subtitle` | Muted subtitle below heading |
| `.oc-block-auth-divider` | Divider with centered text |
| `.oc-block-auth-footer` | Footer text with link |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockAuth } from "@birdycom/omniaui-react";
<BlockAuth />
<!-- Vue -->
import { OcBlockAuth } from "@birdycom/omniaui-vue";
<OcBlockAuth />
<!-- Laravel Blade -->
<x-oc::block.auth />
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
| `packages/blocks/blocks/auth.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockAuth.tsx` / `packages/vue/src/blocks/OcBlockAuth.vue` | Wrappers |
| `resources/views/components/block/auth.blade.php` | Laravel: `<x-oc::block.auth>` |
