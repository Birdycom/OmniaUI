# OTP verification [Free + Pro](https://omniaui.eu/ui/pro)

Source: https://omniaui.eu/ui/blocks/otp (version 0.19.11)

Verification screens around the `.oc-otp` component: simple card, split layout and a four-digit PIN with a back link. [All blocks](./blocks.md).

## Examples

Plain HTML and CSS. Each preview shows the markup that builds it, also available as a snippet in `packages/blocks/blocks/` (the variants marked Pro are part of [OmniaUI Pro](https://omniaui.eu/ui/pro)): `otp-01`, `otp-02`, `otp-03`.

### OTP 01 - Simple card

Verification card: six-digit code, verify button and a resend link. Snippet: `otp-01` (`npx omniaui add otp-01`).

#### OTP 01 - Simple card

HTML:

```html
<div class="oc-block-authpage oc-block-authpage--plain">
  <form class="oc-block-authcard" action="#" method="post">
    <span class="oc-block-authcard-logo"><svg data-icon="mdi:shield-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 11c0 5.55-3.84 10.74-9 12c-5.16-1.26-9-6.45-9-12V5l9-4l9 4zm-9 10c3.75-1 7-5.46 7-9.78V6.3l-7-3.12L5 6.3v4.92C5 15.54 8.25 20 12 21" /></svg></span>
    <div class="oc-block-authcard-head">
      <h2 class="oc-block-authcard-title">Enter verification code</h2>
      <p class="oc-block-authcard-text">We sent a 6-digit code to your e-mail</p>
    </div>
    <div class="oc-block-authcard-fields">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-otp01-code">Verification code</label>
        <input class="oc-otp oc-otp--len-6" id="oc-otp01-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*">
        <p class="oc-field-description">Enter the 6-digit code we sent to name@company1.example.</p>
      </div>
      <button class="oc-btn oc-block-authcard-submit" type="submit">Verify</button>
    </div>
    <p class="oc-block-authcard-foot">Didn't receive the code? <a href="#">Resend</a></p>
  </form>
</div>
```

React:

```tsx
import { BlockOtp01 } from "@birdycom/omniaui-react";

// Six code cells, verify button and resend link; onComplete fires when the last cell is filled
<BlockOtp01 headingLevel={2}
  action="/verify"
  description="Enter the 6-digit code we sent to name@company1.example."
  footer={<>Didn&apos;t receive the code? <a href="/verify/resend">Resend</a></>}
  onComplete={(code) => verify(code)}
  onSubmit={({ code }) => verify(code)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockOtp01 } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ verify: [code: string] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  emit('verify', String(new FormData(event.target as HTMLFormElement).get('code')))
}
</script>

<template>
  <OcBlockOtp01 :heading-level="2" action="/verify" description="Enter the 6-digit code we sent to name@company1.example."
    footer="Didn't receive the code?" :footer-link="{ label: 'Resend', href: '/verify/resend' }" @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.otp-01 heading-level="2" :form="['action' => '/verify']">
    <x-slot:fields>
        <x-oc::otp-input id="otp-code" name="code" :length="6" label="Verification code" description="Enter the 6-digit code we sent to name@company1.example." />
        <x-oc::button type="submit" class="oc-block-authcard-submit">Verify</x-oc::button>
    </x-slot:fields>
    <x-slot:footer>Didn't receive the code? <a href="/verify/resend">Resend</a></x-slot:footer>
</x-oc::block.otp-01>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class VerifyCode extends Component
{
    public string $code = '';

    public string $email = 'name@company1.example';

    public function verify(): void
    {
        $this->validate(['code' => 'required|digits:6']);
        // check the code, then redirect to the dashboard
    }

    public function resend(): void
    {
        $this->reset('code');
        // send a new code
    }

    public function render()
    {
        return view('livewire.verify-code');
    }
}

{{-- resources/views/livewire/verify-code.blade.php --}}
<div>
    {{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
    <x-oc::block.otp-01 heading-level="2" :form="['wire:submit' => 'verify']">
        <x-slot:fields>
            <x-oc::wire.otp model="code" :length="6" complete="verify" label="Verification code" description="Enter the 6-digit code we sent to {{ $email }}." />
            <x-oc::button type="submit" class="oc-block-authcard-submit">Verify</x-oc::button>
        </x-slot:fields>
        <x-slot:footer>Didn't receive the code? <button type="button" class="oc-link" wire:click="resend">Resend</button></x-slot:footer>
    </x-oc::block.otp-01>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authpage oc-block-authpage--plain">
      <form class="oc-block-authcard" action="#" method="post">
        <span class="oc-block-authcard-logo"><svg data-icon="mdi:shield-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 11c0 5.55-3.84 10.74-9 12c-5.16-1.26-9-6.45-9-12V5l9-4l9 4zm-9 10c3.75-1 7-5.46 7-9.78V6.3l-7-3.12L5 6.3v4.92C5 15.54 8.25 20 12 21" /></svg></span>
        <div class="oc-block-authcard-head">
          <h2 class="oc-block-authcard-title">Enter verification code</h2>
          <p class="oc-block-authcard-text">We sent a 6-digit code to your e-mail</p>
        </div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-otp01-code">Verification code</label>
            <input class="oc-otp oc-otp--len-6" id="oc-otp01-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*">
            <p class="oc-field-description">Enter the 6-digit code we sent to name@company1.example.</p>
          </div>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Verify</button>
        </div>
        <p class="oc-block-authcard-foot">Didn't receive the code? <a href="#">Resend</a></p>
      </form>
    </div>
    """
}
```

### OTP 02 - Split layout

Verification form beside a brand panel (container-query split). Snippet: `otp-02` (`npx omniaui add otp-02`). The demo uses the `--photo` panel; photo: names carved by 19th-century travellers on the temple of Dendera, by Serge Cools (Birdycom).

#### OTP 02 - Split layout

HTML:

```html
<div class="oc-block-authduo">
  <div class="oc-block-authduo-grid">
    <aside class="oc-block-authduo-panel oc-block-authduo-panel--photo" style="--oc-authduo-photo: url('/img/blocks/otp-split-photo.webp')">
      <a class="oc-block-authduo-logo" href="#"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg> Company 1</a>
      <blockquote class="oc-block-authduo-quote">
        <p>“Two-step verification keeps our client data where it belongs.”</p>
        <footer>Security team</footer>
      </blockquote>
    </aside>
    <div class="oc-block-authduo-form">
      <form class="oc-block-authcard oc-block-authcard--flat" action="#" method="post">
        <div class="oc-block-authcard-head">
          <h2 class="oc-block-authcard-title">Verify your login</h2>
          <p class="oc-block-authcard-text">Enter the code from your authenticator app</p>
        </div>
        <div class="oc-block-authcard-fields">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-otp02-code">Verification code</label>
            <input class="oc-otp oc-otp--len-6" id="oc-otp02-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" value="482">
            <p class="oc-field-description">Enter the 6-digit code we sent to your authenticator app.</p>
          </div>
          <button class="oc-btn oc-block-authcard-submit" type="submit">Verify</button>
        </div>
        <p class="oc-block-authcard-foot">Lost your device? <a href="#">Use a recovery code</a></p>
      </form>
    </div>
  </div>
</div>
```

React:

```tsx
import { BlockOtp02 } from "@birdycom/omniaui-react";

<BlockOtp02 headingLevel={2}
  action="/two-factor-challenge"
  panel={{ tone: "photo", photo: "/img/blocks/otp-split-photo.webp", logo: "Company 1", logoHref: "/", quote: "“Two-step verification keeps our client data where it belongs.”", quoteAuthor: "Security team" }}
  defaultValue="482"
  footer={<>Lost your device? <a href="/two-factor/recovery">Use a recovery code</a></>}
  onComplete={(code) => verify(code)}
  onSubmit={({ code }) => verify(code)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockOtp02 } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ verify: [code: string] }>()

function submit(event: SubmitEvent) {
  event.preventDefault()
  emit('verify', String(new FormData(event.target as HTMLFormElement).get('code')))
}
</script>

<template>
  <OcBlockOtp02 :heading-level="2" action="/two-factor-challenge"
    :panel="{ tone: 'photo', photo: '/img/blocks/otp-split-photo.webp', logo: 'Company 1', logoHref: '/', quote: '“Two-step verification keeps our client data where it belongs.”', quoteAuthor: 'Security team' }"
    footer="Lost your device?" :footer-link="{ label: 'Use a recovery code', href: '/two-factor/recovery' }"
    @submit="submit" />
</template>
```

Blade:

```blade
<x-oc::block.otp-02 heading-level="2" :form="['action' => '/two-factor-challenge']">
    <x-slot:panel>
        <aside class="oc-block-authduo-panel oc-block-authduo-panel--photo" style="--oc-authduo-photo: url('/img/blocks/otp-split-photo.webp')">
            <a class="oc-block-authduo-logo" href="/"><x-oc::webicon name="mdi:layers-outline" /> Company 1</a>
            <blockquote class="oc-block-authduo-quote">
                <p>“Two-step verification keeps our client data where it belongs.”</p>
                <footer>Security team</footer>
            </blockquote>
        </aside>
    </x-slot:panel>
    <x-slot:fields>
        <x-oc::otp-input id="otp-login" name="code" :length="6" value="{{ old('code') }}" label="Verification code" description="Enter the 6-digit code we sent to your authenticator app." />
        <x-oc::button type="submit" class="oc-block-authcard-submit">Verify</x-oc::button>
    </x-slot:fields>
    <x-slot:footer>Lost your device? <a href="/two-factor/recovery">Use a recovery code</a></x-slot:footer>
</x-oc::block.otp-02>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TwoFactorChallenge extends Component
{
    public string $code = '482';

    public function verify(): void
    {
        $this->validate(['code' => 'required|digits:6']);
        // check the code with the authenticator secret, then log in
    }

    public function render()
    {
        return view('livewire.two-factor-challenge');
    }
}

{{-- resources/views/livewire/two-factor-challenge.blade.php --}}
<div>
    {{-- form takes wire:submit; the fields and footer slots replace those regions, the rest comes from the block --}}
    <x-oc::block.otp-02 heading-level="2" :form="['wire:submit' => 'verify']">
        <x-slot:panel>
            <aside class="oc-block-authduo-panel oc-block-authduo-panel--photo" style="--oc-authduo-photo: url('/img/blocks/otp-split-photo.webp')">
                <a class="oc-block-authduo-logo" href="/"><x-oc::webicon name="mdi:layers-outline" /> Company 1</a>
                <blockquote class="oc-block-authduo-quote">
                    <p>“Two-step verification keeps our client data where it belongs.”</p>
                    <footer>Security team</footer>
                </blockquote>
            </aside>
        </x-slot:panel>
        <x-slot:fields>
            <x-oc::wire.otp model="code" :length="6" complete="verify" label="Verification code" description="Enter the 6-digit code we sent to your authenticator app." />
            <x-oc::button type="submit" class="oc-block-authcard-submit">Verify</x-oc::button>
        </x-slot:fields>
        <x-slot:footer>Lost your device? <a href="/two-factor/recovery">Use a recovery code</a></x-slot:footer>
    </x-oc::block.otp-02>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-authduo">
      <div class="oc-block-authduo-grid">
        <aside class="oc-block-authduo-panel oc-block-authduo-panel--photo" style="--oc-authduo-photo: url('/img/blocks/otp-split-photo.webp')">
          <a class="oc-block-authduo-logo" href="#"><svg data-icon="mdi:layers-outline" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 18.54l7.37-5.74L21 14.07l-9 7l-9-7l1.62-1.26zM12 16L3 9l9-7l9 7zm0-11.47L6.26 9L12 13.47L17.74 9z" /></svg> Company 1</a>
          <blockquote class="oc-block-authduo-quote">
            <p>“Two-step verification keeps our client data where it belongs.”</p>
            <footer>Security team</footer>
          </blockquote>
        </aside>
        <div class="oc-block-authduo-form">
          <form class="oc-block-authcard oc-block-authcard--flat" action="#" method="post">
            <div class="oc-block-authcard-head">
              <h2 class="oc-block-authcard-title">Verify your login</h2>
              <p class="oc-block-authcard-text">Enter the code from your authenticator app</p>
            </div>
            <div class="oc-block-authcard-fields">
              <div class="oc-field">
                <label class="oc-field-label" for="oc-otp02-code">Verification code</label>
                <input class="oc-otp oc-otp--len-6" id="oc-otp02-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" value="482">
                <p class="oc-field-description">Enter the 6-digit code we sent to your authenticator app.</p>
              </div>
              <button class="oc-btn oc-block-authcard-submit" type="submit">Verify</button>
            </div>
            <p class="oc-block-authcard-foot">Lost your device? <a href="#">Use a recovery code</a></p>
          </form>
        </div>
      </div>
    </div>
    """
}
```

### OTP 03 - Four digits with back link

Four-digit PIN on a muted page, with a back link and a resend hint. Part of [OmniaUI Pro](https://omniaui.eu/ui/pro).

#### OTP 03 - Four digits with back link Pro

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
| `.oc-otp` | Code input drawn as cells (component); set --oc-otp-length and maxlength |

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
| `packages/blocks/blocks/otp-01.html` | Copy-paste markup |
| `packages/blocks/blocks/otp-02.html` | Copy-paste markup |
