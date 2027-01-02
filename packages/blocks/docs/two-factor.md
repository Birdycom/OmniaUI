# Two-factor setup

Source: https://omniaui.eu/ui/blocks/two-factor (version 0.19.10)

Steps for enabling two-factor authentication. Uses the OTP input, copy field and recovery codes components. [All blocks](./blocks.md).

## Example

Turning on two-factor sign-in in three steps: scan the code, type the six digits, keep the recovery codes. Snippet: `packages/blocks/blocks/two-factor.html`.

#### Two-factor setup

HTML:

```html
<div class="oc-block-twofactor">
  <section class="oc-block-twofactor-step">
    <div class="oc-heading oc-heading--sm"><h2 class="oc-heading-title">1. Scan the QR code</h2><p class="oc-heading-description">Use an authenticator app, or enter the key manually.</p></div>
    <div class="oc-block-twofactor-center">
      <div class="oc-block-twofactor-qr" role="img" aria-label="QR code">QR code</div>
      <div class="oc-copy-field"><input class="oc-copy-field-value" type="text" readonly value="JBSWY3DPEHPK3PXP" aria-label="Setup key"><button class="oc-copy-field-button" type="button">Copy</button></div>
    </div>
  </section>
  <section class="oc-block-twofactor-step">
    <div class="oc-heading oc-heading--sm"><h2 class="oc-heading-title">2. Confirm with a code</h2></div>
    <div class="oc-field">
      <label class="oc-field-label" for="oc-twofactor-code">Authentication code</label>
      <input class="oc-otp oc-otp--len-6" id="oc-twofactor-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6">
    </div>
    <button class="oc-btn" type="submit">Enable two-factor</button>
  </section>
  <section class="oc-block-twofactor-step">
    <div class="oc-recovery-codes">
      <h3 class="oc-recovery-codes-title">Recovery codes</h3>
      <p class="oc-recovery-codes-warning">Store these codes somewhere safe. Each code works once.</p>
      <ul class="oc-recovery-codes-list"><li>4F8K-92QA</li><li>M3ZP-71LD</li><li>7TQX-0BNE</li><li>C8WV-5YHR</li></ul>
      <div class="oc-recovery-codes-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Copy all</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Download .txt</button></div>
    </div>
  </section>
</div>
```

React:

```tsx
<BlockTwoFactor
  qr={<img src="/user/two-factor-qr.svg" alt="QR code" />}
  setupKey="JBSWY3DPEHPK3PXP"
  codeLength={6}
  recoveryCodes={["4F8K-92QA", "M3ZP-71LD", "7TQX-0BNE", "C8WV-5YHR"]}
  submitLabel="Enable two-factor"
  onSubmit={(code) => enableTwoFactor(code)}
/>
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcBlockTwoFactor } from '@birdycom/omniaui-vue'

const code = ref('')
const emit = defineEmits<{ enable: [code: string] }>()
</script>

<template>
  <OcBlockTwoFactor v-model="code" setup-key="JBSWY3DPEHPK3PXP" :length="6"
    :recovery-codes="['4F8K-92QA', 'M3ZP-71LD', '7TQX-0BNE', 'C8WV-5YHR']" @submit="(c: string) => emit('enable', c)">
    <template #qr><img src="/user/two-factor-qr.svg" alt="QR code"></template>
  </OcBlockTwoFactor>
</template>
```

Blade:

```blade
{{-- the block's confirm button submits: put the block in your form --}}
<form method="POST" action="/user/confirmed-two-factor-authentication">
    @csrf
    <x-oc::block.two-factor>
        <x-slot:qr><img src="/user/two-factor-qr.svg" alt="QR code"></x-slot:qr>
        <x-slot:key><x-oc::copy-field value="JBSWY3DPEHPK3PXP" label="Setup key" /></x-slot:key>
        <x-slot:code><x-oc::otp-input id="twofactor-code" name="code" :length="6" label="Authentication code" /></x-slot:code>
        <x-slot:recovery><x-oc::recovery-codes :codes="['4F8K-92QA', 'M3ZP-71LD', '7TQX-0BNE', 'C8WV-5YHR']" /></x-slot:recovery>
    </x-oc::block.two-factor>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TwoFactorSetup extends Component
{
    public string $setupKey = 'JBSWY3DPEHPK3PXP';

    public string $code = '';

    public bool $enabled = false;

    /** @var list<string> */
    public array $recoveryCodes = ['4F8K-92QA', 'M3ZP-71LD', '7TQX-0BNE', 'C8WV-5YHR'];

    public function enable(): void
    {
        $this->validate(['code' => 'required|digits:6']);
        // verify the code against $setupKey, then store the secret
        $this->enabled = true;
    }

    public function render()
    {
        return view('livewire.two-factor-setup');
    }
}

{{-- resources/views/livewire/two-factor-setup.blade.php --}}
<form wire:submit="enable">
    <x-oc::block.two-factor>
        <x-slot:qr><img src="/user/two-factor-qr.svg" alt="QR code"></x-slot:qr>
        <x-slot:key><x-oc::copy-field :value="$setupKey" label="Setup key" /></x-slot:key>
        <x-slot:code><x-oc::wire.otp model="code" :length="6" complete="enable" label="Authentication code" /></x-slot:code>
        <x-slot:recovery><x-oc::recovery-codes :codes="$recoveryCodes" /></x-slot:recovery>
    </x-oc::block.two-factor>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-block-twofactor">
      <section class="oc-block-twofactor-step">
        <div class="oc-heading oc-heading--sm"><h2 class="oc-heading-title">1. Scan the QR code</h2><p class="oc-heading-description">Use an authenticator app, or enter the key manually.</p></div>
        <div class="oc-block-twofactor-center">
          <div class="oc-block-twofactor-qr" role="img" aria-label="QR code">QR code</div>
          <div class="oc-copy-field"><input class="oc-copy-field-value" type="text" readonly value="JBSWY3DPEHPK3PXP" aria-label="Setup key"><button class="oc-copy-field-button" type="button">Copy</button></div>
        </div>
      </section>
      <section class="oc-block-twofactor-step">
        <div class="oc-heading oc-heading--sm"><h2 class="oc-heading-title">2. Confirm with a code</h2></div>
        <div class="oc-field">
          <label class="oc-field-label" for="oc-twofactor-code">Authentication code</label>
          <input class="oc-otp oc-otp--len-6" id="oc-twofactor-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6">
        </div>
        <button class="oc-btn" type="submit">Enable two-factor</button>
      </section>
      <section class="oc-block-twofactor-step">
        <div class="oc-recovery-codes">
          <h3 class="oc-recovery-codes-title">Recovery codes</h3>
          <p class="oc-recovery-codes-warning">Store these codes somewhere safe. Each code works once.</p>
          <ul class="oc-recovery-codes-list"><li>4F8K-92QA</li><li>M3ZP-71LD</li><li>7TQX-0BNE</li><li>C8WV-5YHR</li></ul>
          <div class="oc-recovery-codes-actions"><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Copy all</button><button class="oc-btn oc-btn--outline oc-btn--sm" type="button">Download .txt</button></div>
        </div>
      </section>
    </div>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add two-factor
# React, Vue and Blade
npx omniaui add two-factor -f react
npx omniaui add two-factor -f vue
npx omniaui add two-factor -f blade
```

## Reference

Styles live in `packages/blocks/src/blocks.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: QR code, setup key, code input, recovery codes.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-twofactor` | Single-column wrapper |
| `.oc-block-twofactor-step` | One step (heading + content) |
| `.oc-block-twofactor-center` | Centered column for the QR code |
| `.oc-block-twofactor-qr` | QR placeholder box (replace with your `img`/`svg`) |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockTwoFactor } from "@birdycom/omniaui-react";
<BlockTwoFactor />
<!-- Vue -->
import { OcBlockTwoFactor } from "@birdycom/omniaui-vue";
<OcBlockTwoFactor />
<!-- Laravel Blade -->
<x-oc::block.two-factor />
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
| `packages/blocks/blocks/two-factor.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockTwoFactor.tsx` / `packages/vue/src/blocks/OcBlockTwoFactor.vue` | Wrappers |
| `resources/views/components/block/two-factor.blade.php` | Laravel: `<x-oc::block.two-factor>` |
