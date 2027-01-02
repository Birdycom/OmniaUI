# Copy field

Source: https://omniaui.eu/ui/components/copy-field (version 0.19.10)

For secrets, API keys and links. Copying needs one line of script (`navigator.clipboard.writeText`); the CSS provides the `.is-copied` state. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/copy-field.html`.

Press Copy: the key goes to your clipboard and the button turns green and says Copied for a moment. That is the one line of script in the `onclick`; the CSS gives the `.is-copied` state.

#### Copy field

HTML:

```html
<div class="oc-copy-field">
  <input class="oc-copy-field-value" type="text" readonly value="JBSWY3DPEHPK3PXP" aria-label="Setup key">
  <button class="oc-copy-field-button" type="button" onclick="const b = this; navigator.clipboard.writeText(b.previousElementSibling.value); b.classList.add('is-copied'); b.textContent = 'Copied'; setTimeout(function () { b.classList.remove('is-copied'); b.textContent = 'Copy'; }, 1500)">Copy</button>
</div>
```

React:

```tsx
import { CopyField } from "@birdycom/omniaui-react";

export function Example() {
  return <CopyField value="JBSWY3DPEHPK3PXP" label="Setup key" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCopyField } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcCopyField value="JBSWY3DPEHPK3PXP" label="Setup key" />
</template>
```

Blade:

```blade
<x-oc::copy-field value="JBSWY3DPEHPK3PXP" label="Setup key" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TwoFactorSetup extends Component
{
    public string $setupKey = 'JBSWY3DPEHPK3PXP';

    public function render()
    {
        return view('livewire.two-factor-setup');
    }
}

{{-- resources/views/livewire/two-factor-setup.blade.php --}}
<div>
    <x-oc::copy-field :value="$setupKey" label="Setup key" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-copy-field">
      <input class="oc-copy-field-value" type="text" readonly value="JBSWY3DPEHPK3PXP" aria-label="Setup key">
      <button class="oc-copy-field-button" type="button" onclick="const b = this; navigator.clipboard.writeText(b.previousElementSibling.value); b.classList.add('is-copied'); b.textContent = 'Copied'; setTimeout(function () { b.classList.remove('is-copied'); b.textContent = 'Copy'; }, 1500)">Copy</button>
    </div>
    """
}
```

### Large code to read and type over

`.oc-copy-field--display` shows a code people read from a screen or a printout and type in elsewhere (a join code under a QR, a voucher): large, centred, spaced monospace, with an optional caption under it. Show the code in groups for reading and put the raw code in `data-copy` on the button: that is what gets copied. `--oc-copy-chars` (the number of characters shown) lets the code shrink to fit a narrow field; the components set it. `--lg` for a code read from a distance. On paper the button is left out.

#### Copy field - display

HTML:

```html
<div class="gap-1 grid inline-size-full grid-cols-fit-64">
  <div class="oc-copy-field oc-copy-field--display" style="--oc-copy-chars: 9">
    <input class="oc-copy-field-value" type="text" readonly value="K7QM 2XPA" aria-label="Join code">
    <button class="oc-copy-field-button" type="button" data-copy="K7QM2XPA" onclick="const b = this; navigator.clipboard.writeText(b.dataset.copy); b.classList.add('is-copied'); b.textContent = 'Copied'; setTimeout(function () { b.classList.remove('is-copied'); b.textContent = 'Copy'; }, 1500)">Copy</button>
    <p class="oc-copy-field-caption">Type this code in the app to join.</p>
  </div>
  <div class="oc-copy-field oc-copy-field--display oc-copy-field--lg" style="--oc-copy-chars: 9">
    <input class="oc-copy-field-value" type="text" readonly value="4821 0937" aria-label="Voucher">
    <button class="oc-copy-field-button" type="button" data-copy="48210937" onclick="const b = this; navigator.clipboard.writeText(b.dataset.copy); b.classList.add('is-copied'); b.textContent = 'Copied'; setTimeout(function () { b.classList.remove('is-copied'); b.textContent = 'Copy'; }, 1500)">Copy</button>
    <p class="oc-copy-field-caption">Valid until 31 December.</p>
  </div>
</div>
```

React:

```tsx
<CopyField display group={4} value="K7QM2XPA" label="Join code" caption="Type this code in the app to join." />
<CopyField display="lg" group={4} value="48210937" label="Voucher" caption="Valid until 31 December." />
```

Vue:

```vue
<script setup lang="ts">
import { OcCopyField } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="gap-1 grid inline-size-full grid-cols-fit-64">
    <OcCopyField
      display
      :group="4"
      value="K7QM2XPA"
      label="Join code"
      caption="Type this code in the app to join."
    />
    <OcCopyField
      display="lg"
      :group="4"
      value="48210937"
      label="Voucher"
      caption="Valid until 31 December."
    />
  </div>
</template>
```

Blade:

```blade
<x-oc::copy-field display :group="4" value="K7QM2XPA" label="Join code" caption="Type this code in the app to join." />
<x-oc::copy-field display="lg" :group="4" value="48210937" label="Voucher" caption="Valid until 31 December." />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class JoinCodes extends Component
{
    public string $joinCode = 'K7QM2XPA';

    public string $voucher = '48210937';

    public function render()
    {
        return view('livewire.join-codes');
    }
}

{{-- resources/views/livewire/join-codes.blade.php --}}
<div>
    <x-oc::copy-field display :group="4" :value="$joinCode" label="Join code" caption="Type this code in the app to join." />
    <x-oc::copy-field display="lg" :group="4" :value="$voucher" label="Voucher" caption="Valid until 31 December." />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-cols-fit-64">
      <div class="oc-copy-field oc-copy-field--display" style="--oc-copy-chars: 9">
        <input class="oc-copy-field-value" type="text" readonly value="K7QM 2XPA" aria-label="Join code">
        <button class="oc-copy-field-button" type="button" data-copy="K7QM2XPA" onclick="const b = this; navigator.clipboard.writeText(b.dataset.copy); b.classList.add('is-copied'); b.textContent = 'Copied'; setTimeout(function () { b.classList.remove('is-copied'); b.textContent = 'Copy'; }, 1500)">Copy</button>
        <p class="oc-copy-field-caption">Type this code in the app to join.</p>
      </div>
      <div class="oc-copy-field oc-copy-field--display oc-copy-field--lg" style="--oc-copy-chars: 9">
        <input class="oc-copy-field-value" type="text" readonly value="4821 0937" aria-label="Voucher">
        <button class="oc-copy-field-button" type="button" data-copy="48210937" onclick="const b = this; navigator.clipboard.writeText(b.dataset.copy); b.classList.add('is-copied'); b.textContent = 'Copied'; setTimeout(function () { b.classList.remove('is-copied'); b.textContent = 'Copy'; }, 1500)">Copy</button>
        <p class="oc-copy-field-caption">Valid until 31 December.</p>
      </div>
    </div>
    """
}
```

### Secrets, long values and feedback

`masked` shows a secret as dots with a show/hide toggle (`aria-pressed`, the eye icons swap); Copy still copies the real value. The copy button carries an icon and, after copying, says `copiedLabel` ("Copied"), which a hidden live region also announces. `wrap` lets a long token or link break over lines instead of ending in an ellipsis. Without a visible label, give the value a name with `ariaLabel` (default "Value", so translate it).

#### Copy field - masked, wrap and feedback

HTML:

```html
<!-- the icons are Omnia webicons (mdi:eye, mdi:eye-off, mdi:content-copy, mdi:check) as inline SVG -->
<div id="oc-copy-secrets" class="gap-1 grid inline-size-cap-28">
  <div class="oc-copy-field">
    <input class="oc-copy-field-value" id="oc-copy-api-key" type="password" readonly value="demo_key_company1_example_9f3a" aria-label="API key" autocomplete="off">
    <button class="oc-copy-field-toggle" type="button" aria-pressed="false" aria-controls="oc-copy-api-key" aria-label="Show value">
      <svg class="oc-copy-field-icon-show" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 9a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3m0 8a5 5 0 0 1-5-5a5 5 0 0 1 5-5a5 5 0 0 1 5 5a5 5 0 0 1-5 5m0-12.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5"/></svg>
      <svg class="oc-copy-field-icon-hide" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M11.83 9L15 12.16V12a3 3 0 0 0-3-3zm-4.3.8l1.55 1.55c-.05.21-.08.42-.08.65a3 3 0 0 0 3 3c.22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53a5 5 0 0 1-5-5c0-.79.2-1.53.53-2.2M2 4.27l2.28 2.28l.45.45C3.08 8.3 1.78 10 1 12c1.73 4.39 6 7.5 11 7.5c1.55 0 3.03-.3 4.38-.84l.43.42L19.73 22L21 20.73L3.27 3M12 7a5 5 0 0 1 5 5c0 .64-.13 1.26-.36 1.82l2.93 2.93c1.5-1.25 2.7-2.89 3.43-4.75c-1.73-4.39-6-7.5-11-7.5c-1.4 0-2.74.25-4 .7l2.17 2.15C10.74 7.13 11.35 7 12 7"/></svg>
    </button>
    <button class="oc-copy-field-button" type="button" data-copied-label="Copied">
      <svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg>
      <svg class="oc-copy-field-icon-copied" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z"/></svg>
      <span class="oc-copy-field-button-label">Copy</span>
    </button>
    <span class="oc-copy-field-status oc-visually-hidden" role="status" aria-live="polite"></span>
  </div>
  <div class="oc-copy-field oc-copy-field--wrap">
    <output class="oc-copy-field-value" aria-label="Invite link">https://company1.example/invite/team/7f3c2a9e-41d8-4b6a-9c1e-2d5f8a0b6e47?ref=customer-1</output>
    <button class="oc-copy-field-button" type="button" data-copied-label="Copied">
      <svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg>
      <svg class="oc-copy-field-icon-copied" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z"/></svg>
      <span class="oc-copy-field-button-label">Copy</span>
    </button>
    <span class="oc-copy-field-status oc-visually-hidden" role="status" aria-live="polite"></span>
  </div>
</div>

<!-- once per page: the script under "Optional script" (toggle, copy, feedback) -->
```

React:

```tsx
import { CopyField } from "@birdycom/omniaui-react";

const maskedValue = "demo_key_company1_example_9f3a";

export function CopyFieldDemo() {
  return (
    <div className="gap-1 grid inline-size-cap-28">
      <CopyField
        value={maskedValue}
        masked
        ariaLabel="API key"
        revealLabel="Show value"
        copiedLabel="Copied"
      />
      <CopyField
        value="https://company1.example/invite/team/7f3c2a9e-41d8-4b6a-9c1e-2d5f8a0b6e47?ref=customer-1"
        wrap
        ariaLabel="Invite link"
        copiedLabel="Copied"
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcCopyField } from "@birdycom/omniaui-vue";

const maskedValue = "demo_key_company1_example_9f3a";
</script>

<template>
  <div class="gap-1 grid inline-size-cap-28">
    <OcCopyField
      :value="maskedValue"
      masked
      aria-label="API key"
      reveal-label="Show value"
      copied-label="Copied"
    />
    <OcCopyField
      value="https://company1.example/invite/team/7f3c2a9e-41d8-4b6a-9c1e-2d5f8a0b6e47?ref=customer-1"
      wrap
      aria-label="Invite link"
      copied-label="Copied"
    />
  </div>
</template>
```

Blade:

```blade
@php
    $maskedValue = 'demo_key_company1_example_9f3a';
@endphp

<div class="gap-1 grid inline-size-cap-28">
    <x-oc::copy-field :value="$maskedValue" masked aria-label="API key" reveal-label="Show value" copied-label="Copied" />
    <x-oc::copy-field value="https://company1.example/invite/team/7f3c2a9e-41d8-4b6a-9c1e-2d5f8a0b6e47?ref=customer-1" wrap aria-label="Invite link" copied-label="Copied" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ApiAccess extends Component
{
    public string $maskedValue = 'demo_key_company1_example_9f3a';

    public string $inviteLink = 'https://company1.example/invite/team/7f3c2a9e-41d8-4b6a-9c1e-2d5f8a0b6e47?ref=customer-1';

    public function render()
    {
        return view('livewire.api-access');
    }
}

{{-- resources/views/livewire/api-access.blade.php --}}
<div>
    <x-oc::copy-field :value="$maskedValue" masked aria-label="API key" copied-label="Copied" />
    <x-oc::copy-field :value="$inviteLink" wrap aria-label="Invite link" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <!-- the icons are Omnia webicons (mdi:eye, mdi:eye-off, mdi:content-copy, mdi:check) as inline SVG -->
    <div id="oc-copy-secrets" class="gap-1 grid inline-size-cap-28">
      <div class="oc-copy-field">
        <input class="oc-copy-field-value" id="oc-copy-api-key" type="password" readonly value="demo_key_company1_example_9f3a" aria-label="API key" autocomplete="off">
        <button class="oc-copy-field-toggle" type="button" aria-pressed="false" aria-controls="oc-copy-api-key" aria-label="Show value">
          <svg class="oc-copy-field-icon-show" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 9a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3m0 8a5 5 0 0 1-5-5a5 5 0 0 1 5-5a5 5 0 0 1 5 5a5 5 0 0 1-5 5m0-12.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5"/></svg>
          <svg class="oc-copy-field-icon-hide" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M11.83 9L15 12.16V12a3 3 0 0 0-3-3zm-4.3.8l1.55 1.55c-.05.21-.08.42-.08.65a3 3 0 0 0 3 3c.22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53a5 5 0 0 1-5-5c0-.79.2-1.53.53-2.2M2 4.27l2.28 2.28l.45.45C3.08 8.3 1.78 10 1 12c1.73 4.39 6 7.5 11 7.5c1.55 0 3.03-.3 4.38-.84l.43.42L19.73 22L21 20.73L3.27 3M12 7a5 5 0 0 1 5 5c0 .64-.13 1.26-.36 1.82l2.93 2.93c1.5-1.25 2.7-2.89 3.43-4.75c-1.73-4.39-6-7.5-11-7.5c-1.4 0-2.74.25-4 .7l2.17 2.15C10.74 7.13 11.35 7 12 7"/></svg>
        </button>
        <button class="oc-copy-field-button" type="button" data-copied-label="Copied">
          <svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg>
          <svg class="oc-copy-field-icon-copied" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z"/></svg>
          <span class="oc-copy-field-button-label">Copy</span>
        </button>
        <span class="oc-copy-field-status oc-visually-hidden" role="status" aria-live="polite"></span>
      </div>
      <div class="oc-copy-field oc-copy-field--wrap">
        <output class="oc-copy-field-value" aria-label="Invite link">https://company1.example/invite/team/7f3c2a9e-41d8-4b6a-9c1e-2d5f8a0b6e47?ref=customer-1</output>
        <button class="oc-copy-field-button" type="button" data-copied-label="Copied">
          <svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg>
          <svg class="oc-copy-field-icon-copied" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z"/></svg>
          <span class="oc-copy-field-button-label">Copy</span>
        </button>
        <span class="oc-copy-field-status oc-visually-hidden" role="status" aria-live="polite"></span>
      </div>
    </div>

    <!-- once per page: the script under "Optional script" (toggle, copy, feedback) -->
    """
}
```

### Stretch with a narrow column

`block` (`.oc-copy-field--block`): the field stretches with its column, in a grid cell or a flex row, and may shrink below the width of its input; the value ends in an ellipsis. Below 14rem the button keeps only its icon (the label stays for screen readers). `copiedLabel` translates the feedback.

#### Copy field - block

HTML:

```html
<div class="gap-1 grid inline-size-full grid-rows-1fr align-items-stretch grid-cols-fit-44">
  <div class="oc-card oc-card--p-1 gap-0.5 grid align-start min-inline-0 block-size-full">
    <strong>Screen link</strong>
    <div class="oc-copy-field oc-copy-field--block">
      <input class="oc-copy-field-value" type="text" readonly value="https://company1.example/screen/7f3c2a9e" aria-label="Screen link" autocomplete="off">
      <button class="oc-copy-field-button" type="button" onclick="navigator.clipboard?.writeText(this.previousElementSibling.value)"><svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg><span class="oc-copy-field-button-label">Copy</span></button>
    </div>
  </div>
  <div class="oc-card oc-card--p-1 gap-0.5 grid align-start min-inline-0 block-size-full">
    <strong>Join code</strong>
    <div class="oc-copy-field oc-copy-field--block">
      <input class="oc-copy-field-value" type="text" readonly value="K7QM2XPA" aria-label="Join code" autocomplete="off">
      <button class="oc-copy-field-button" type="button" onclick="navigator.clipboard?.writeText(this.previousElementSibling.value)"><svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg><span class="oc-copy-field-button-label">Copy</span></button>
    </div>
  </div>
  <div class="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start min-inline-0 oc-card--cols-11">
    <strong>Narrow: icon only</strong>
    <div class="oc-copy-field oc-copy-field--block">
      <input class="oc-copy-field-value" type="text" readonly value="demo_key_company1" aria-label="API key" autocomplete="off">
      <button class="oc-copy-field-button" type="button" onclick="navigator.clipboard?.writeText(this.previousElementSibling.value)"><svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg><span class="oc-copy-field-button-label">Copy</span></button>
    </div>
  </div>
</div>
```

React:

```tsx
<CopyField block value="https://company1.example/screen/7f3c2a9e" ariaLabel="Screen link" copiedLabel="Copied" />
<div className="gap-0.5 grid">
  <strong>Join code</strong>
  <CopyField block value="K7QM2XPA" ariaLabel="Join code" />
</div>
```

Vue:

```vue
<OcCopyField block value="https://company1.example/screen/7f3c2a9e" aria-label="Screen link" copied-label="Copied" />
<div class="gap-0.5 grid">
  <strong>Join code</strong>
  <OcCopyField block value="K7QM2XPA" aria-label="Join code" />
</div>
```

Blade:

```blade
<x-oc::copy-field block value="https://company1.example/screen/7f3c2a9e" aria-label="Screen link" copied-label="Copied" />
<div class="gap-0.5 grid">
    <strong>Join code</strong>
    <x-oc::copy-field block value="K7QM2XPA" aria-label="Join code" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ScreenLink extends Component
{
    public string $token = '7f3c2a9e';

    public function render()
    {
        return view('livewire.screen-link');
    }
}

{{-- resources/views/livewire/screen-link.blade.php --}}
<div class="oc-card oc-card--p-1 gap-0.5 grid">
    <strong>Screen link</strong>
    <x-oc::copy-field block :value="'https://company1.example/screen/'.$token" aria-label="Screen link" wire:key="link-{{ $token }}" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-rows-1fr align-items-stretch grid-cols-fit-44">
      <div class="oc-card oc-card--p-1 gap-0.5 grid align-start min-inline-0 block-size-full">
        <strong>Screen link</strong>
        <div class="oc-copy-field oc-copy-field--block">
          <input class="oc-copy-field-value" type="text" readonly value="https://company1.example/screen/7f3c2a9e" aria-label="Screen link" autocomplete="off">
          <button class="oc-copy-field-button" type="button" onclick="navigator.clipboard?.writeText(this.previousElementSibling.value)"><svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg><span class="oc-copy-field-button-label">Copy</span></button>
        </div>
      </div>
      <div class="oc-card oc-card--p-1 gap-0.5 grid align-start min-inline-0 block-size-full">
        <strong>Join code</strong>
        <div class="oc-copy-field oc-copy-field--block">
          <input class="oc-copy-field-value" type="text" readonly value="K7QM2XPA" aria-label="Join code" autocomplete="off">
          <button class="oc-copy-field-button" type="button" onclick="navigator.clipboard?.writeText(this.previousElementSibling.value)"><svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg><span class="oc-copy-field-button-label">Copy</span></button>
        </div>
      </div>
      <div class="oc-card oc-card--p-1 gap-0.5 grid block-size-full align-start min-inline-0 oc-card--cols-11">
        <strong>Narrow: icon only</strong>
        <div class="oc-copy-field oc-copy-field--block">
          <input class="oc-copy-field-value" type="text" readonly value="demo_key_company1" aria-label="API key" autocomplete="off">
          <button class="oc-copy-field-button" type="button" onclick="navigator.clipboard?.writeText(this.previousElementSibling.value)"><svg class="oc-copy-field-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg><span class="oc-copy-field-button-label">Copy</span></button>
        </div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-copy-field` | Wrapper |
| `.oc-copy-field-value` | Read-only `<input readonly>` (or `<output>`) |
| `.oc-copy-field-button` | Copy button; add `.is-copied` for 2s feedback. `data-copy="…"` is copied instead of the value. |
| `.oc-copy-field--display` (+ `--lg`) | Large centred code to read and type over. Prop `display` (`true` or `"lg"`), `group` (groups of n; the raw value is copied). |
| `.oc-copy-field-caption` | A short line under the code, inside the frame. Prop `caption`. |
| `.oc-copy-field-toggle` | Show/hide for a secret in `input[type=password]`: `aria-pressed`, `aria-controls`, `aria-label`; `.oc-copy-field-icon-show` / `-hide` (mdi:eye / mdi:eye-off) swap on `aria-pressed` (0.17.0). Props `masked`, `revealLabel`. |
| `.oc-copy-field-button-label` + `data-copied-label` | The button text; after copying it shows the copied label (default "Copied"). `.oc-copy-field-icon-copy` / `-copied` (mdi:content-copy / mdi:check) swap on `.is-copied` (0.17.0). Props `copiedLabel`, `icon`. |
| `.oc-copy-field-status` | Visually hidden `role="status"` live region that announces the copied label (0.17.0). |
| `.oc-copy-field--block` | 0.18.0: the field stretches with a narrow column (grid cell, flex row) and may shrink below its input; under 14rem the button keeps only its icon. Prop `block`. |
| `.oc-copy-field--wrap` | Long values break over lines; the value is an `<output>` (0.17.0). Prop `wrap` (not with `masked`). |
| `ariaLabel` (prop) | Name of the value when there is no visible label; default "Value". Same as `label`, and wins over it (0.17.0). |

### Optional script

The only behaviour that needs JavaScript. Drop it in once per page, or implement the same in your framework wrapper.

```html
<script>
  document.addEventListener('click', async (e) => {
    const toggle = e.target.closest('.oc-copy-field-toggle');
    if (toggle) {
      const show = toggle.getAttribute('aria-pressed') !== 'true';
      toggle.setAttribute('aria-pressed', String(show));
      const input = toggle.parentElement.querySelector('input.oc-copy-field-value');
      if (input) input.type = show ? 'text' : 'password';
      return;
    }
    const btn = e.target.closest('.oc-copy-field-button');
    if (!btn) return;
    const field = btn.parentElement;
    const value = field.querySelector('.oc-copy-field-value');
    // data-copy: the raw code when the field shows it in groups ("K7QM 2XPA" -> "K7QM2XPA")
    try { await navigator.clipboard.writeText(btn.dataset.copy ?? value.value); } catch { return; }
    // data-copied-label: the feedback on the button and in the live region (.oc-copy-field-status)
    const label = btn.querySelector('.oc-copy-field-button-label');
    const status = field.querySelector('.oc-copy-field-status');
    const done = btn.dataset.copiedLabel || 'Copied';
    if (label) { label.dataset.label ??= label.textContent; label.textContent = done; }
    if (status) status.textContent = done;
    btn.classList.add('is-copied');
    clearTimeout(btn.ocCopyTimer);
    btn.ocCopyTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      if (label) label.textContent = label.dataset.label;
      if (status) status.textContent = '';
    }, 2000);
  });
</script>
```

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { CopyField } from "@birdycom/omniaui-react";
<CopyField />
<!-- Vue -->
import { OcCopyField } from "@birdycom/omniaui-vue";
<OcCopyField />
<!-- Laravel Blade -->
<x-oc::copy-field />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/copy-field.json` (also in the npm package).

### React

#### `<CopyField>`

Read-only monospace value with a copy button (`is-copied` feedback for 2s).

| Prop | Type | Description |
| --- | --- | --- |
| `value` _required_ | `string` |  |
| `label` | `string` | Accessible name of the read-only value (default "Value"). Same as `ariaLabel`. |
| `ariaLabel` | `string` | Accessible name of the value when there is no visible label; wins over `label`. Translate it ("Waarde"). |
| `buttonLabel` | `string` |  |
| `copiedLabel` | `string` | Feedback on the button and in a live region after copying (default "Copied"). |
| `feedbackMs` | `number` | How long the `is-copied` feedback stays (ms). |
| `onCopy` | `(value: string) => void` |  |
| `display` | `boolean \| "lg"` | Large centred code to read and type over (a join code, a voucher); "lg" for reading from a distance. |
| `group` | `number` | Show the value in groups of n characters ("K7QM 2XPA"); the copy button still copies the raw value. |
| `caption` | `ReactNode` | A short line under the code, inside the frame (with `display`). |
| `masked` | `boolean` | A secret (API key, setup key): shown as dots with a show/hide toggle (aria-pressed); copy still copies the value. |
| `revealLabel` | `string` | Accessible name of the show/hide toggle (default "Show value"). |
| `wrap` | `boolean` | Long values (a token, a URL) break over lines instead of ending in an ellipsis. Not with `masked`. |
| `icon` | `boolean` | The copy icon (mdi:content-copy) on the button. Default true. |
| `block` | `boolean` | 0.18.0: the field stretches with a narrow column and may shrink below its content (`oc-copy-field--block`). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onCopy">`.

### Vue

#### `<OcCopyField>`

Read-only monospace value with a copy button. Copies via navigator.clipboard and adds .is-copied for 2 seconds. Emits `copy` with the value. display (true | 'lg'): large centred code; group: show it in groups of n (the raw value is copied); caption (or slot `caption`): a line under the code. 0.17.0: masked (a secret as dots with a show/hide toggle, aria-pressed), wrap (long values break over lines), copiedLabel (feedback on the button and in a live region), ariaLabel (accessible name without a visible label, default "Value"), revealLabel (name of the toggle), icon (mdi:content-copy on the button, default true).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` _required_ | `string` | — |  |
| `label` | `string` | — |  |
| `ariaLabel` | `string` | — |  |
| `buttonLabel` | `string` | `'Copy'` |  |
| `copiedLabel` | `string` | `'Copied'` |  |
| `display` | `boolean \| 'lg'` | — |  |
| `group` | `number` | — |  |
| `caption` | `string` | — |  |
| `masked` | `boolean` | — |  |
| `revealLabel` | `string` | `'Show value'` |  |
| `wrap` | `boolean` | — |  |
| `block` | `boolean` | — | 0.18.0: the field stretches with a narrow column (.oc-copy-field--block). |
| `icon` | `boolean` | `true` |  |

| Event | Arguments |
| --- | --- |
| `copy` | value: string |

| Slot |
| --- |
| `caption` |

### Blade

#### `<x-oc::copy-field>`

| Prop | Default |
| --- | --- |
| `value` | `''` |
| `label` | `null` |
| `ariaLabel` | `null` |
| `button` | `'Copy'` |
| `copiedLabel` | `'Copied'` |
| `display` | `false` |
| `group` | `null` |
| `caption` | `null` |
| `masked` | `false` |
| `revealLabel` | `'Show value'` |
| `wrap` | `false` |
| `icon` | `true` |
| `block` | `false` |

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
| `packages/ui/src/components.css` | Styles |
| `packages/ui/snippets/copy-field.html` | Copy-paste markup |
| `packages/react/src/components/CopyField.tsx` / `packages/vue/src/components/OcCopyField.vue` | Wrappers |
| `resources/views/components/copy-field.blade.php` | Laravel: `<x-oc::copy-field>` |
