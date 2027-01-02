# Login [Free + Pro](https://omniaui.eu/ui/pro)

Source: https://omniaui.eu/ui/blocks/login (version 0.19.11)

Five sign-in layouts built from the card, field, input, reveal and button components: simple card, split with image, muted page with social buttons, reversed split and a minimal magic-link form. [All blocks](./blocks.md).

## Examples

Plain HTML and CSS. Each preview shows the markup that builds it, also available as a snippet in `packages/blocks/blocks/` (the variants marked Pro are part of [OmniaUI Pro](https://omniaui.eu/ui/pro)): `login-01`, `login-02`, `login-03`, `login-04`, `login-05`.

### Login 01 - Simple card

Centered sign-in card with e-mail, password and a link to sign up. Snippet: `login-01` (`npx omniaui add login-01`).

#### Login 01 - Simple card

HTML:

```html
<div class="oc-block-authpage oc-block-authpage--plain">
  <form class="oc-block-authcard" action="#" method="post">
    <span class="oc-block-authcard-logo"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
    <div class="oc-block-authcard-head">
      <h2 class="oc-block-authcard-title">Login to your account</h2>
      <p class="oc-block-authcard-text">Enter your e-mail below to login</p>
    </div>
    <div class="oc-block-authcard-fields">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-login01-email">E-mail</label>
        <input class="oc-input" id="oc-login01-email" name="email" type="email" autocomplete="username" required placeholder="name@company1.example">
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-login01-password">Password</label>
        <div class="oc-input-reveal">
          <input class="oc-input" id="oc-login01-password" name="oc-login01-password" type="password" autocomplete="current-password" required>
          <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
        </div>
      </div>
      <button class="oc-btn oc-block-authcard-submit" type="submit">Login</button>
    </div>
    <p class="oc-block-authcard-foot">Don't have an account? <a href="#">Sign up</a></p>
  </form>
</div>
```

React:

```tsx
import { BlockLogin01 } from "@birdycom/omniaui-react";

// The block draws the card, the fields and the submit button; onSubmit gets { email, password, remember }
<BlockLogin01 headingLevel={2} emailPlaceholder="name@company1.example"
  action="/login"
  footer={<>Don&apos;t have an account? <a href="/register">Sign up</a></>}
  onSubmit={({ email, password }) => login(email, password)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockLogin01 } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ login: [email: string, password: string] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  const data = new FormData(event.target as HTMLFormElement)
  emit('login', String(data.get('email')), String(data.get('password')))
}
</script>

<template>
  <OcBlockLogin01 :heading-level="2" email-placeholder="name@company1.example" action="/login" footer="Don't have an account?" :footer-link="{ label: 'Sign up', href: '/register' }" @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.login-01 heading-level="2" :form="['action' => '/login']">
    <x-slot:fields>
        <x-oc::form-field label="E-mail" for="oc-login01-email" name="email">
            <x-oc::input id="oc-login01-email" name="email" type="email" :value="old('email')" autocomplete="username" required placeholder="name@company1.example" />
        </x-oc::form-field>
        <x-oc::password-input label="Password" id="oc-login01-password" name="password" autocomplete="current-password" required />
        <x-oc::button type="submit" class="oc-block-authcard-submit">Login</x-oc::button>
    </x-slot:fields>
    <x-slot:footer>Don't have an account? <a href="/register">Sign up</a></x-slot:footer>
</x-oc::block.login-01>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\Facades\Auth;
use Livewire\Attributes\Validate;
use Livewire\Component;

class Login extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    #[Validate('required')]
    public string $password = '';

    public function login(): void
    {
        $this->validate();
        if (! Auth::attempt($this->only('email', 'password'))) {
            $this->addError('email', 'These credentials do not match our records.');

            return;
        }
        $this->redirect('/dashboard', navigate: true);
    }

    public function render()
    {
        return view('livewire.login');
    }
}

{{-- resources/views/livewire/login.blade.php --}}
<div>
    {{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
    <x-oc::block.login-01 heading-level="2" :form="['wire:submit' => 'login']">
        <x-slot:fields>
            <x-oc::form-field label="E-mail" for="oc-login01-email" name="email">
                <x-oc::wire.input id="oc-login01-email" model="email" type="email" autocomplete="username" required placeholder="name@company1.example" />
            </x-oc::form-field>
            {{-- attributes such as wire:model go to the input --}}
            <x-oc::password-input label="Password" id="oc-login01-password" wire:model="password" autocomplete="current-password" required />
            <x-oc::button type="submit" class="oc-block-authcard-submit">Login</x-oc::button>
        </x-slot:fields>
        <x-slot:footer>Don't have an account? <a href="/register" wire:navigate>Sign up</a></x-slot:footer>
    </x-oc::block.login-01>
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
          <h2 class="oc-block-authcard-title">Login to your account</h2>
          <p class="oc-block-authcard-text">Enter your e-mail below to login</p>
        </div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-login01-email">E-mail</label>
            <input class="oc-input" id="oc-login01-email" name="email" type="email" autocomplete="username" required placeholder="name@company1.example">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-login01-password">Password</label>
            <div class="oc-input-reveal">
              <input class="oc-input" id="oc-login01-password" name="oc-login01-password" type="password" autocomplete="current-password" required>
              <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
            </div>
          </div>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Login</button>
        </div>
        <p class="oc-block-authcard-foot">Don't have an account? <a href="#">Sign up</a></p>
      </form>
    </div>
    """
}
```

### Login 02 - Split with image panel

Two columns: image/brand panel with a quote and the form on the other side; the panel hides when the block is narrow. Snippet: `login-02` (`npx omniaui add login-02`).

#### Login 02 - Split with image panel

HTML:

```html
<div class="oc-block-authduo">
  <div class="oc-block-authduo-grid">
    <aside class="oc-block-authduo-panel oc-block-authduo-panel--image">
      <a class="oc-block-authduo-logo" href="#"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg> Company 1</a>
      <blockquote class="oc-block-authduo-quote">
        <p>“This workspace saved me hours of admin every week.”</p>
        <footer>Customer 1, operations lead</footer>
      </blockquote>
    </aside>
    <div class="oc-block-authduo-form">
      <form class="oc-block-authcard oc-block-authcard--flat" action="#" method="post">
        <div class="oc-block-authcard-head">
          <h2 class="oc-block-authcard-title">Welcome back</h2>
          <p class="oc-block-authcard-text">Sign in to your workspace</p>
        </div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-login02-email">E-mail</label>
            <input class="oc-input" id="oc-login02-email" name="email" type="email" autocomplete="username" required placeholder="name@company1.example">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-login02-password">Password</label>
            <div class="oc-input-reveal">
              <input class="oc-input" id="oc-login02-password" name="oc-login02-password" type="password" autocomplete="current-password" required>
              <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
            </div>
          </div>
          <div class="oc-block-authcard-row">
            <label><input class="oc-checkbox" type="checkbox" name="remember"> Remember me</label>
            <a class="oc-link" href="#">Forgot password?</a>
          </div>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Sign in</button>
        </div>
        <p class="oc-block-authcard-foot">No account yet? <a href="#">Create one</a></p>
      </form>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockLogin02 } from "@birdycom/omniaui-react";

<BlockLogin02 headingLevel={2} emailPlaceholder="name@company1.example"
  action="/login"
  panel={{ logo: "Company 1", logoHref: "/", quote: "“This workspace saved me hours of admin every week.”", quoteAuthor: "Customer 1, operations lead" }}
  forgot={{ label: "Forgot password?", href: "/forgot-password" }}
  footer={<>No account yet? <a href="/register">Create one</a></>}
  onSubmit={({ email, password, remember }) => login(email, password, remember)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockLogin02 } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ login: [email: string, password: string, remember: boolean] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  const data = new FormData(event.target as HTMLFormElement)
  emit('login', String(data.get('email')), String(data.get('password')), data.get('remember') != null)
}
</script>

<template>
  <OcBlockLogin02 :heading-level="2" email-placeholder="name@company1.example" action="/login"
    :panel="{ logo: 'Company 1', logoHref: '/', quote: '“This workspace saved me hours of admin every week.”', quoteAuthor: 'Customer 1, operations lead' }"
    :forgot="{ label: 'Forgot password?', href: '/forgot-password' }"
    footer="No account yet?" :footer-link="{ label: 'Create one', href: '/register' }"
    @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.login-02 heading-level="2" :form="['action' => '/login']"
    logo="Company 1" logo-href="/" quote="“This workspace saved me hours of admin every week.”" quote-author="Customer 1, operations lead">
    <x-slot:fields>
        <x-oc::form-field label="E-mail" for="oc-login02-email" name="email">
            <x-oc::input id="oc-login02-email" name="email" type="email" :value="old('email')" autocomplete="username" required placeholder="name@company1.example" />
        </x-oc::form-field>
        <x-oc::password-input label="Password" id="oc-login02-password" name="password" autocomplete="current-password" required />
        <div class="oc-block-authcard-row">
            <x-oc::checkbox name="remember" label="Remember me" />
            <a class="oc-link" href="#">Forgot password?</a>
        </div>
        <x-oc::button type="submit" class="oc-block-authcard-submit">Sign in</x-oc::button>
    </x-slot:fields>
    <x-slot:footer>No account yet? <a href="/register">Create one</a></x-slot:footer>
</x-oc::block.login-02>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\Facades\Auth;
use Livewire\Attributes\Validate;
use Livewire\Component;

class Login02SplitWithImagePanel extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    #[Validate('required')]
    public string $password = '';

    public bool $remember = false;

    public function login(): void
    {
        $this->validate();
        if (! Auth::attempt($this->only('email', 'password'), $this->remember)) {
            $this->addError('email', 'These credentials do not match our records.');

            return;
        }
        $this->redirect('/dashboard', navigate: true);
    }

    public function render()
    {
        return view('livewire.login02-split-with-image-panel');
    }
}

{{-- resources/views/livewire/login02-split-with-image-panel.blade.php --}}
<div>
    {{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
    <x-oc::block.login-02 heading-level="2" :form="['wire:submit' => 'login']">
        <x-slot:panel>
            <aside class="oc-block-authduo-panel oc-block-authduo-panel--image">
                <a class="oc-block-authduo-logo" href="/"><x-oc::webicon name="mdi:layers-outline" /> Company 1</a>
                <blockquote class="oc-block-authduo-quote">
                    <p>“This workspace saved me hours of admin every week.”</p>
                    <footer>Customer 1, operations lead</footer>
                </blockquote>
            </aside>
        </x-slot:panel>
        <x-slot:fields>
            <x-oc::form-field label="E-mail" for="oc-login02-email" name="email">
                <x-oc::wire.input id="oc-login02-email" model="email" type="email" autocomplete="username" required placeholder="name@company1.example" />
            </x-oc::form-field>
            <x-oc::password-input label="Password" id="oc-login02-password" wire:model="password" autocomplete="current-password" required />
            <div class="oc-block-authcard-row">
                <x-oc::checkbox wire:model="remember" label="Remember me" />
                <a class="oc-link" href="/forgot-password" wire:navigate>Forgot password?</a>
            </div>
            <x-oc::button type="submit" class="oc-block-authcard-submit">Sign in</x-oc::button>
        </x-slot:fields>
        <x-slot:footer>No account yet? <a href="/register" wire:navigate>Create one</a></x-slot:footer>
    </x-oc::block.login-02>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authduo">
      <div class="oc-block-authduo-grid">
        <aside class="oc-block-authduo-panel oc-block-authduo-panel--image">
          <a class="oc-block-authduo-logo" href="#"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg> Company 1</a>
          <blockquote class="oc-block-authduo-quote">
            <p>“This workspace saved me hours of admin every week.”</p>
            <footer>Customer 1, operations lead</footer>
          </blockquote>
        </aside>
        <div class="oc-block-authduo-form">
          <form class="oc-block-authcard oc-block-authcard--flat" action="#" method="post">
            <div class="oc-block-authcard-head">
              <h2 class="oc-block-authcard-title">Welcome back</h2>
              <p class="oc-block-authcard-text">Sign in to your workspace</p>
            </div>
            <div class="oc-block-authcard-fields">
              <div class="oc-field">
                <label class="oc-field-label" for="oc-login02-email">E-mail</label>
                <input class="oc-input" id="oc-login02-email" name="email" type="email" autocomplete="username" required placeholder="name@company1.example">
              </div>
              <div class="oc-field">
                <label class="oc-field-label" for="oc-login02-password">Password</label>
                <div class="oc-input-reveal">
                  <input class="oc-input" id="oc-login02-password" name="oc-login02-password" type="password" autocomplete="current-password" required>
                  <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
                </div>
              </div>
              <div class="oc-block-authcard-row">
                <label><input class="oc-checkbox" type="checkbox" name="remember"> Remember me</label>
                <a class="oc-link" href="#">Forgot password?</a>
              </div>
              <button class="oc-btn oc-block-authcard-submit" type="submit">Sign in</button>
            </div>
            <p class="oc-block-authcard-foot">No account yet? <a href="#">Create one</a></p>
          </form>
        </div>
      </div>
    </div>
    """
}
```

### Login 03 - Muted background with social buttons

Card on a muted page with social sign-in buttons above the e-mail form. Snippet: `login-03` (`npx omniaui add login-03`).

#### Login 03 - Muted background with social buttons

HTML:

```html
<div class="oc-block-authpage">
  <form class="oc-block-authcard" action="#" method="post">
    <span class="oc-block-authcard-logo"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
    <div class="oc-block-authcard-head">
      <h2 class="oc-block-authcard-title">Welcome back</h2>
      <p class="oc-block-authcard-text">Login with your Apple or Google account</p>
    </div>
    <div class="oc-block-authsocial">
      <button class="oc-btn oc-btn--outline" type="button">Apple</button>
      <button class="oc-btn oc-btn--outline" type="button">Google</button>
    </div>
    <div class="oc-separator-text">Or continue with</div>
    <div class="oc-block-authcard-fields">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-login03-email">E-mail</label>
        <input class="oc-input" id="oc-login03-email" name="email" type="email" autocomplete="username" required placeholder="name@company1.example">
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-login03-password">Password</label>
        <div class="oc-input-reveal">
          <input class="oc-input" id="oc-login03-password" name="oc-login03-password" type="password" autocomplete="current-password" required>
          <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
        </div>
      </div>
      <button class="oc-btn oc-block-authcard-submit" type="submit">Login</button>
    </div>
    <p class="oc-block-authcard-foot">Don't have an account? <a href="#">Sign up</a></p>
    <p class="oc-block-authcard-legal">By clicking continue, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.</p>
  </form>
</div>
```

React:

```tsx
import { BlockLogin03 } from "@birdycom/omniaui-react";

<BlockLogin03 headingLevel={2} emailPlaceholder="name@company1.example"
  action="/login"
  social={["Apple", "Google"]}
  onSocial={(index) => (window.location.href = ["/auth/apple", "/auth/google"][index])}
  footer={<>Don&apos;t have an account? <a href="/register">Sign up</a></>}
  legal={<>By clicking continue, you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.</>}
  onSubmit={({ email, password }) => login(email, password)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockLogin03 } from '@birdycom/omniaui-vue'

const providers = ['/auth/apple', '/auth/google']
const social = (index: number) => { window.location.href = providers[index] }
const emit = defineEmits<{ login: [email: string, password: string] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  const data = new FormData(event.target as HTMLFormElement)
  emit('login', String(data.get('email')), String(data.get('password')))
}
</script>

<template>
  <OcBlockLogin03 :heading-level="2" email-placeholder="name@company1.example" action="/login" :social="['Apple', 'Google']" footer="Don't have an account?" :footer-link="{ label: 'Sign up', href: '/register' }"
    legal="By clicking continue, you agree to our" :legal-links="[{ label: 'Terms of Service', href: '/terms' }, { label: 'Privacy Policy', href: '/privacy' }]"
    @social="social" @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.login-03 heading-level="2" :form="['action' => '/login']">
    <x-slot:social>
        <x-oc::button variant="outline" href="/auth/apple">Apple</x-oc::button>
        <x-oc::button variant="outline" href="/auth/google">Google</x-oc::button>
    </x-slot:social>
    <x-slot:fields>
        <x-oc::form-field label="E-mail" for="oc-login03-email" name="email">
            <x-oc::input id="oc-login03-email" name="email" type="email" :value="old('email')" autocomplete="username" required placeholder="name@company1.example" />
        </x-oc::form-field>
        <x-oc::password-input label="Password" id="oc-login03-password" name="password" autocomplete="current-password" required />
        <x-oc::button type="submit" class="oc-block-authcard-submit">Login</x-oc::button>
    </x-slot:fields>
    <x-slot:footer>Don't have an account? <a href="/register">Sign up</a></x-slot:footer>
    <x-slot:legal>By clicking continue, you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.</x-slot:legal>
</x-oc::block.login-03>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\Facades\Auth;
use Livewire\Attributes\Validate;
use Livewire\Component;

class Login03MutedBackgroundWithSocialButtons extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    #[Validate('required')]
    public string $password = '';

    public function login(): void
    {
        $this->validate();
        if (! Auth::attempt($this->only('email', 'password'))) {
            $this->addError('email', 'These credentials do not match our records.');

            return;
        }
        $this->redirect('/dashboard', navigate: true);
    }

    public function render()
    {
        return view('livewire.login03-muted-background-with-social-buttons');
    }
}

{{-- resources/views/livewire/login03-muted-background-with-social-buttons.blade.php --}}
<div>
    {{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
    <x-oc::block.login-03 heading-level="2" :form="['wire:submit' => 'login']">
        <x-slot:social>
            <x-oc::button variant="outline" href="/auth/apple">Apple</x-oc::button>
            <x-oc::button variant="outline" href="/auth/google">Google</x-oc::button>
        </x-slot:social>
        <x-slot:fields>
            <x-oc::form-field label="E-mail" for="oc-login03-email" name="email">
                <x-oc::wire.input id="oc-login03-email" model="email" type="email" autocomplete="username" required placeholder="name@company1.example" />
            </x-oc::form-field>
            <x-oc::password-input label="Password" id="oc-login03-password" wire:model="password" autocomplete="current-password" required />
            <x-oc::button type="submit" class="oc-block-authcard-submit">Login</x-oc::button>
        </x-slot:fields>
        <x-slot:footer>Don't have an account? <a href="/register" wire:navigate>Sign up</a></x-slot:footer>
        <x-slot:legal>By clicking continue, you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.</x-slot:legal>
    </x-oc::block.login-03>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authpage">
      <form class="oc-block-authcard" action="#" method="post">
        <span class="oc-block-authcard-logo"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg></span>
        <div class="oc-block-authcard-head">
          <h2 class="oc-block-authcard-title">Welcome back</h2>
          <p class="oc-block-authcard-text">Login with your Apple or Google account</p>
        </div>
        <div class="oc-block-authsocial">
          <button class="oc-btn oc-btn--outline" type="button">Apple</button>
          <button class="oc-btn oc-btn--outline" type="button">Google</button>
        </div>
        <div class="oc-separator-text">Or continue with</div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-login03-email">E-mail</label>
            <input class="oc-input" id="oc-login03-email" name="email" type="email" autocomplete="username" required placeholder="name@company1.example">
          </div>
          <div class="oc-field">
            <label class="oc-field-label" for="oc-login03-password">Password</label>
            <div class="oc-input-reveal">
              <input class="oc-input" id="oc-login03-password" name="oc-login03-password" type="password" autocomplete="current-password" required>
              <button class="oc-input-reveal-button" type="button" aria-pressed="false" aria-label="Toggle password visibility">Show</button>
            </div>
          </div>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Login</button>
        </div>
        <p class="oc-block-authcard-foot">Don't have an account? <a href="#">Sign up</a></p>
        <p class="oc-block-authcard-legal">By clicking continue, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.</p>
      </form>
    </div>
    """
}
```

### Login 04 - Form with image on the right

Reversed split layout: form on the left, image panel on the right, three social buttons. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Login 04 - Form with image on the right Pro

_Part of OmniaUI Pro (license required): the code is not shown here._

### Login 05 - Magic link, minimal

No card and no password: one e-mail field that sends a sign-in link, with a social fallback. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### Login 05 - Magic link, minimal Pro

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
| `packages/blocks/blocks/login-01.html` | Copy-paste markup |
| `packages/blocks/blocks/login-02.html` | Copy-paste markup |
| `packages/blocks/blocks/login-03.html` | Copy-paste markup |
