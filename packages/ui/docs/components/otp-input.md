# OTP input

Source: https://omniaui.eu/ui/components/otp-input (version 0.19.10)

A single `<input>` (paste, autofill and password managers work) drawn as `--oc-otp-length` cells with monospaced font and a repeating gradient. Keep `maxlength` equal to the length. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/otp-input.html`.

One input with six boxes drawn behind the digits. Click it and type: each digit lands in the next box.

#### OTP input

HTML:

```html
<div class="oc-field">
  <label class="oc-field-label" for="oc-otp-demo">Authentication code</label>
  <input class="oc-otp oc-otp--len-6" id="oc-otp-demo" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" value="123">
  <p class="oc-field-description">Enter the 6-digit code from your authenticator app.</p>
</div>
```

React:

```tsx
<FormField label="Authentication code" description="Enter the 6-digit code from your authenticator app.">
  <OtpInput name="code" value={code} onChange={setCode} onComplete={verify} />
</FormField>
```

Vue:

```vue
<OcFormField label="Authentication code" description="Enter the 6-digit code from your authenticator app." v-slot="f">
  <OcOtpInput :id="f.id" v-model="code" name="code" :aria-describedby="f.describedBy" @complete="verify" />
</OcFormField>
```

Blade:

```blade
<x-oc::otp-input label="Authentication code" name="code" description="Enter the 6-digit code from your authenticator app." />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class VerifyCode extends Component
{
    public string $code = '';

    public function verify(): void
    {
        $this->validate(['code' => 'required|digits:6']);
        // check the code, then redirect
    }

    public function render()
    {
        return view('livewire.verify-code');
    }
}

{{-- resources/views/livewire/verify-code.blade.php --}}
<div>
    {{-- complete="verify" calls verify() as soon as six digits are in --}}
    <x-oc::wire.otp model="code" complete="verify" label="Authentication code" description="Enter the 6-digit code from your authenticator app." />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field">
      <label class="oc-field-label" for="oc-otp-demo">Authentication code</label>
      <input class="oc-otp oc-otp--len-6" id="oc-otp-demo" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" value="123">
      <p class="oc-field-description">Enter the 6-digit code from your authenticator app.</p>
    </div>
    """
}
```

### Long codes: fit and group

An 8-character code is wide for a phone. `.oc-otp--fit` lets the cells shrink with the room the parent gives (never larger than the normal size); the parent becomes the size reference. `.oc-otp--group` draws a darker divider after every `--oc-otp-group` cells (default 4), so "K7QM 2XPA" reads in two parts. It is still one input: paste, autofill and the caret work as before. This field is only 20rem wide.

#### OTP input - fit and group

HTML:

```html
<div class="oc-field inline-size-cap-20">
  <label class="oc-field-label" for="oc-otp-join">Join code</label>
  <input class="oc-otp oc-otp--fit oc-otp--group" id="oc-otp-join" name="join" type="text" inputmode="text" autocomplete="one-time-code" maxlength="8" style="--oc-otp-length: 8; --oc-otp-group: 4" value="K7QM">
  <p class="oc-field-description">The 8 characters on the poster, letters and digits.</p>
</div>
```

React:

```tsx
<OtpInput length={8} alphanumeric fit group={4} value={code} onChange={setCode} />
```

Vue:

```vue
<OcOtpInput v-model="code" :length="8" :numeric="false" fit :group="4" />
```

Blade:

```blade
<x-oc::otp-input label="Join code" name="join" :length="8" alphanumeric fit :group="4" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class JoinGame extends Component
{
    public string $join = '';

    public function join(): void
    {
        $this->validate(['join' => 'required|alpha_num|size:8']);
    }

    public function render()
    {
        return view('livewire.join-game');
    }
}

{{-- resources/views/livewire/join-game.blade.php --}}
<div class="inline-size-cap-20">
    <x-oc::wire.otp model="join" :length="8" complete="join" label="Join code" description="The 8 characters on the poster, letters and digits."
        class="oc-otp--fit oc-otp--group" style="--oc-otp-group: 4" inputmode="text" pattern="[A-Za-z0-9]*" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field inline-size-cap-20">
      <label class="oc-field-label" for="oc-otp-join">Join code</label>
      <input class="oc-otp oc-otp--fit oc-otp--group" id="oc-otp-join" name="join" type="text" inputmode="text" autocomplete="one-time-code" maxlength="8" style="--oc-otp-length: 8; --oc-otp-group: 4" value="K7QM">
      <p class="oc-field-description">The 8 characters on the poster, letters and digits.</p>
    </div>
    """
}
```

### Full code, focus and submit

A full code keeps every digit in its own cell, also while the field has focus: the digits are drawn half a cell gap to the right of the real text, so the caret after the last digit never scrolls the field. The field sets its own height and font size, so an app rule such as `input { height: 2rem }` does not squash it; `--oc-otp-size` changes the digit size. `onComplete` (React) and `@complete` (Vue) run after the new value has rendered, so a parent that submits from there already holds the full code. In plain HTML listen to `input` and check the length; the Livewire `complete` method runs on the next tick, after `wire:model` has the code.

#### OTP input - full code and submit

HTML:

```html
<form class="oc-field" id="oc-otp-full-form">
  <label class="oc-field-label" for="oc-otp-full">Authentication code</label>
  <input class="oc-otp oc-otp--size-1.75" id="oc-otp-full" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" style="--oc-otp-length: 6" value="482916">
  <p class="oc-field-description">Click the field: the code stays in place.</p>
</form>
<script>
  // submit once the sixth digit is in: the input already has its value here
  document.getElementById('oc-otp-full').addEventListener('input', (e) => {
    if (e.target.value.length === e.target.maxLength) e.target.form.requestSubmit();
  });
</script>
```

React:

```tsx
import { useState } from "react";
import type { CSSProperties } from "react";
import { FormField, OtpInput } from "@birdycom/omniaui-react";

export function TwoFactor({ submit }: { submit: (code: string) => void }) {
  const [code, setCode] = useState("482916");
  // onComplete runs after the render with the full code: the state already holds it
  return (
    <FormField
      label="Authentication code"
      description="Click the field: the code stays in place."
    >
      <OtpInput
        name="code"
        value={code}
        onChange={setCode}
        onComplete={() => submit(code)}
        className="oc-otp--size-1.75"
      />
    </FormField>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFormField, OcOtpInput } from '@birdycom/omniaui-vue'

const emit = defineEmits<{ submit: [code: string] }>()
const code = ref('482916')
// @complete fires after the v-model update: code.value is the full code
</script>

<template>
  <OcFormField label="Authentication code" description="Click the field: the code stays in place." v-slot="f">
    <OcOtpInput :id="f.id" v-model="code" name="code" class="oc-otp--size-1.75" @complete="emit('submit', code)" />
  </OcFormField>
</template>
```

Blade:

```blade
<form method="post" action="{{ route('two-factor.login') }}">
    @csrf
    <x-oc::form-field label="Authentication code" description="Click the field: the code stays in place." for="oc-otp-full">
        <x-oc::otp-input id="oc-otp-full" name="code" class="oc-otp--size-1.75" value="482916" />
    </x-oc::form-field>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class TwoFactor extends Component
{
    public string $code = '482916';

    public function verify(): void
    {
        // $this->code holds all six digits: complete runs after wire:model has updated
        $this->validate(['code' => 'required|digits:6']);
    }

    public function render()
    {
        return view('livewire.two-factor');
    }
}

{{-- resources/views/livewire/two-factor.blade.php --}}
<div>
    <x-oc::wire.otp 
        model="code" 
        complete="verify" 
        label="Authentication code" 
        description="Click the field: the code stays in place." 
        class="oc-otp--size-1.75" 
        style="--oc-otp-length: 6" 
    />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <form class="oc-field" id="oc-otp-full-form">
      <label class="oc-field-label" for="oc-otp-full">Authentication code</label>
      <input class="oc-otp oc-otp--size-1.75" id="oc-otp-full" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" style="--oc-otp-length: 6" value="482916">
      <p class="oc-field-description">Click the field: the code stays in place.</p>
    </form>
    <script>
      // submit once the sixth digit is in: the input already has its value here
      document.getElementById('oc-otp-full').addEventListener('input', (e) => {
        if (e.target.value.length === e.target.maxLength) e.target.form.requestSubmit();
      });
    </script>
    """
}
```

### Active cell and a code from outside

While the field has focus, the cell the next character goes to gets a soft tint and a line in the ring colour, so it is clear where typing continues (click a cell to move it). React and Vue do this themselves; in plain HTML, Blade and Livewire load `oc-form-extras.js`, which sets `data-otp-active` and `--oc-otp-active`. `onComplete` (React), `@complete` (Vue) and the Livewire `complete` method now also run when the value arrives complete from outside (a code from a link or set by the server), and on load when it is already complete; once per code.

#### OTP input - active cell and complete

HTML:

```html
<!-- the active cell: load oc-form-extras.js once (npx omniaui copy-js form-extras) -->
<script type="module" src="/js/oc-form-extras.js"></script>
<div class="gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
  <div class="oc-field">
    <label class="oc-field-label" for="oc-otp-active">Click a cell or type</label>
    <input class="oc-otp oc-otp--len-6" id="oc-otp-active" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" value="48">
    <p class="oc-field-description">The cell the next digit goes to is marked.</p>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="oc-otp-link">Code from a link</label>
    <input class="oc-otp oc-otp--len-6" id="oc-otp-link" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*">
    <div class="gap-0.5 flex flex-wrap align-items-center">
      <button type="button" class="oc-btn oc-btn--outline oc-btn--sm" id="oc-otp-link-fill">Fill from link</button>
      <span class="oc-badge oc-badge--status" data-status="pending" id="oc-otp-link-state">
        <iconify-icon icon="mdi:clock-outline" aria-hidden="true"></iconify-icon>
        Waiting
      </span>
    </div>
  </div>
</div>
<script>
  // a value set from script fires no input event: call your check yourself
  const input = document.getElementById('code');
  const verify = () => { if (input.value.length === input.maxLength) input.form?.requestSubmit(); };
  input.addEventListener('input', verify);
  input.value = new URLSearchParams(location.search).get('code') ?? '';
  verify();
</script>
```

React:

```tsx
import { useEffect, useState } from "react";
import { FormField, OtpInput, Button, Badge } from "@birdycom/omniaui-react";

export function MagicLink({ verify }: { verify: (code: string) => void }) {
  const [code, setCode] = useState("48");
  const [linkCode, setLinkCode] = useState("");
  const [linkStatus, setLinkStatus] = useState<"pending" | "done">("pending");

  // a code from the link: onComplete runs for it too
  useEffect(() => {
    const urlCode = new URLSearchParams(location.search).get("code");
    if (urlCode) {
      setLinkCode(urlCode);
      setLinkStatus("done");
    }
  }, []);

  const handleFillFromLink = () => {
    const urlCode = new URLSearchParams(location.search).get("code");
    if (urlCode) {
      setLinkCode(urlCode);
      setLinkStatus("done");
    }
  };

  return (
    <div className="gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
      <FormField
        label="Click a cell or type"
        description="The cell the next digit goes to is marked."
        htmlFor="oc-otp-active"
      >
        <OtpInput
          id="oc-otp-active"
          value={code}
          onChange={setCode}
          onComplete={verify}
          length={6}
        />
      </FormField>

      <FormField label="Code from a link" htmlFor="oc-otp-link">
        <OtpInput
          id="oc-otp-link"
          value={linkCode}
          onChange={setLinkCode}
          length={6}
        />
        <div className="gap-0.5 flex flex-wrap align-items-center">
          <Button
            variant="outline"
            size="sm"
            id="oc-otp-link-fill"
            onClick={handleFillFromLink}
          >
            Fill from link
          </Button>
          <Badge
            status={linkStatus === "pending" ? "waiting" : "done"}
            id="oc-otp-link-state"
          >
            {linkStatus === "pending" ? "Waiting" : "Done"}
          </Badge>
        </div>
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { OcFormField, OcOtpInput, OcButton, OcBadge } from "@birdycom/omniaui-vue";

const emit = defineEmits<{ verify: [code: string] }>();

// State for the first field (active cell demo)
const code = ref("48");

// State for the second field (link demo)
const linkCode = ref("");
const linkStatus = ref<"pending" | "done">("pending");

// a code from the link: @complete fires for it too
onMounted(() => {
  const urlCode = new URLSearchParams(location.search).get("code");
  if (urlCode) {
    linkCode.value = urlCode;
    linkStatus.value = "done";
  }
});

const handleFillFromLink = () => {
  const urlCode = new URLSearchParams(location.search).get("code");
  if (urlCode) {
    linkCode.value = urlCode;
    linkStatus.value = "done";
  }
};
</script>

<template>
  <div class="gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
    <OcFormField
      label="Click a cell or type"
      description="The cell the next digit goes to is marked."
      for="oc-otp-active"
    >
      <OcOtpInput
        id="oc-otp-active"
        v-model="code"
        :length="6"
        @complete="emit('verify', $event)"
      />
    </OcFormField>

    <OcFormField label="Code from a link" for="oc-otp-link">
      <OcOtpInput id="oc-otp-link" v-model="linkCode" :length="6" />
      <div class="gap-0.5 flex flex-wrap align-items-center">
        <OcButton
          variant="outline"
          size="sm"
          id="oc-otp-link-fill"
          @click="handleFillFromLink"
        >
          Fill from link
        </OcButton>
        <OcBadge
          :status="linkStatus === 'pending' ? 'waiting' : 'done'"
          id="oc-otp-link-state"
        >
          {{ linkStatus === "pending" ? "Waiting" : "Done" }}
        </OcBadge>
      </div>
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
{{-- once in the layout: <script type="module" src="/js/oc-form-extras.js"></script> (the active cell) --}}
<div class="gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
    <x-oc::form-field label="Click a cell or type" for="oc-otp-active" description="The cell the next digit goes to is marked.">
        <x-oc::otp-input id="oc-otp-active" name="code" :value="'48'" />
    </x-oc::form-field>

    <x-oc::form-field label="Code from a link" for="oc-otp-link">
        <x-oc::otp-input id="oc-otp-link" name="link_code" />
        <div class="gap-0.5 flex flex-wrap align-items-center">
            <x-oc::button variant="outline" size="sm" id="oc-otp-link-fill">
                Fill from link
            </x-oc::button>
            <x-oc::badge status="waiting" id="oc-otp-link-state">
                Waiting
            </x-oc::badge>
        </div>
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Url;
use Livewire\Component;

class MagicLink extends Component
{
    public string $code = '48';

    #[Url]
    public string $linkCode = '';

    public bool $filled = false;

    public function fillFromLink(): void
    {
        $this->filled = $this->linkCode !== '';
    }

    public function verify(): void
    {
        $this->validate(['linkCode' => 'required|digits:6']);
    }

    public function render()
    {
        return view('livewire.magic-link');
    }
}

{{-- resources/views/livewire/magic-link.blade.php --}}
<div class="gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
    <x-oc::wire.otp model="code" id="oc-otp-active" label="Click a cell or type" description="The cell the next digit goes to is marked." />

    <div>
        <x-oc::wire.otp model="linkCode" complete="verify" id="oc-otp-link" label="Code from a link" />
        <div class="gap-0.5 flex flex-wrap align-items-center">
            <x-oc::button variant="outline" size="sm" wire:click="fillFromLink">Fill from link</x-oc::button>
            <x-oc::badge :status="$filled ? 'done' : 'waiting'">{{ $filled ? 'Filled' : 'Waiting' }}</x-oc::badge>
        </div>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:clock-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <!-- the active cell: load oc-form-extras.js once (npx omniaui copy-js form-extras) -->
    <script type="module" src="/js/oc-form-extras.js"></script>
    <div class="gap-1.5 grid inline-size-full align-items-start grid-cols-fit-64">
      <div class="oc-field">
        <label class="oc-field-label" for="oc-otp-active">Click a cell or type</label>
        <input class="oc-otp oc-otp--len-6" id="oc-otp-active" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" value="48">
        <p class="oc-field-description">The cell the next digit goes to is marked.</p>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="oc-otp-link">Code from a link</label>
        <input class="oc-otp oc-otp--len-6" id="oc-otp-link" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*">
        <div class="gap-0.5 flex flex-wrap align-items-center">
          <button type="button" class="oc-btn oc-btn--outline oc-btn--sm" id="oc-otp-link-fill">Fill from link</button>
          <span class="oc-badge oc-badge--status" data-status="pending" id="oc-otp-link-state">
            ${my_app.icons.webicon("mdi:clock-outline")}
            Waiting
          </span>
        </div>
      </div>
    </div>
    <script>
      // a value set from script fires no input event: call your check yourself
      const input = document.getElementById('code');
      const verify = () => { if (input.value.length === input.maxLength) input.form?.requestSubmit(); };
      input.addEventListener('input', verify);
      input.value = new URLSearchParams(location.search).get('code') ?? '';
      verify();
    </script>
    """
}
```

### Full width, large and tiles

A team code on a tablet: `block` (`.oc-otp--block`) takes the full width of the parent and the cells share it, the digits scale with them. `size="lg"` (`.oc-otp--lg`) makes the digits larger. `tiles` (`.oc-otp--tiles`) draws a tile per character with a bar under it; the bar of the next cell takes the ring color while you type, and turns red with `aria-invalid`. Still one real input, and the width counts the spacing after the last character, so a full code never scrolls.

#### OTP input - block, lg and tiles

HTML:

```html
<div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-64 align-items-stretch">
  <div class="oc-card oc-card--p-1 block-size-full">
    <div class="oc-field">
      <label class="oc-field-label" for="oc-otp-team">Team code: block, lg</label>
      <input class="oc-otp oc-otp--block oc-otp--lg oc-otp--len-6" id="oc-otp-team" name="team" type="text" inputmode="text" autocomplete="one-time-code" maxlength="6" value="K7Q">
    </div>
  </div>
  <div class="oc-card oc-card--p-1 block-size-full">
    <div class="oc-field">
      <label class="oc-field-label" for="oc-otp-tiles">Team code: tiles, block</label>
      <input class="oc-otp oc-otp--tiles oc-otp--block oc-otp--lg oc-otp--len-6" id="oc-otp-tiles" name="team2" type="text" inputmode="text" autocomplete="one-time-code" maxlength="6" value="M2X">
    </div>
  </div>
  <div class="oc-card oc-card--p-1 block-size-full">
    <div class="oc-field">
      <label class="oc-field-label" for="oc-otp-tiles-sm">Tiles, normal size</label>
      <input class="oc-otp oc-otp--tiles oc-otp--len-4" id="oc-otp-tiles-sm" name="pin" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="4" pattern="[0-9]*" value="12">
    </div>
  </div>
</div>
```

React:

```tsx
<OtpInput length={6} alphanumeric block size="lg" value={team} onChange={setTeam} />
<OtpInput length={6} alphanumeric block size="lg" tiles value={team} onChange={setTeam} />
<OtpInput length={4} tiles value={pin} onChange={setPin} />
```

Vue:

```vue
<OcOtpInput v-model="team" :length="6" :numeric="false" block size="lg" />
<OcOtpInput v-model="team" :length="6" :numeric="false" block size="lg" tiles />
<OcOtpInput v-model="pin" :length="4" tiles />
```

Blade:

```blade
<x-oc::otp-input label="Team code" name="team" :length="6" alphanumeric block size="lg" />
<x-oc::otp-input label="Team code" name="team2" :length="6" alphanumeric block size="lg" tiles />
<x-oc::otp-input label="PIN" name="pin" :length="4" tiles />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class JoinTeam extends Component
{
    public string $team = '';

    public function join(): void
    {
        $this->validate(['team' => 'required|alpha_num|size:6']);
    }

    public function render()
    {
        return view('livewire.join-team');
    }
}

{{-- resources/views/livewire/join-team.blade.php --}}
<div>
    <x-oc::wire.otp model="team" :length="6" complete="join" label="Team code" block size="lg" tiles
        inputmode="text" pattern="[A-Za-z0-9]*" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-full grid-rows-1fr grid-cols-fit-64 align-items-stretch">
      <div class="oc-card oc-card--p-1 block-size-full">
        <div class="oc-field">
          <label class="oc-field-label" for="oc-otp-team">Team code: block, lg</label>
          <input class="oc-otp oc-otp--block oc-otp--lg oc-otp--len-6" id="oc-otp-team" name="team" type="text" inputmode="text" autocomplete="one-time-code" maxlength="6" value="K7Q">
        </div>
      </div>
      <div class="oc-card oc-card--p-1 block-size-full">
        <div class="oc-field">
          <label class="oc-field-label" for="oc-otp-tiles">Team code: tiles, block</label>
          <input class="oc-otp oc-otp--tiles oc-otp--block oc-otp--lg oc-otp--len-6" id="oc-otp-tiles" name="team2" type="text" inputmode="text" autocomplete="one-time-code" maxlength="6" value="M2X">
        </div>
      </div>
      <div class="oc-card oc-card--p-1 block-size-full">
        <div class="oc-field">
          <label class="oc-field-label" for="oc-otp-tiles-sm">Tiles, normal size</label>
          <input class="oc-otp oc-otp--tiles oc-otp--len-4" id="oc-otp-tiles-sm" name="pin" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="4" pattern="[0-9]*" value="12">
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
| `.oc-otp` | The input. Set `style="--oc-otp-length: 6"` and `maxlength` to the code length. `aria-invalid="true"` shows the error state. |
| `.oc-otp--fit` | The cells shrink with the parent (container query units); at most the normal size. Prop `fit`. |
| `.oc-otp--group` + `--oc-otp-group` | A darker divider after every n cells (default 4). Prop `group`. |
| `.oc-otp--block` | 0.18.0: full width of the parent, the cells share it and the digits scale with them (the parent becomes the size reference). Prop `block`. |
| `.oc-otp--lg` | 0.18.0: larger digits (2.25rem). Prop `size="lg"`. |
| `.oc-otp--tiles` | 0.18.0: a tile per character with a bar under it. Tokens `--oc-otp-tile`, `--oc-otp-bar`, `--oc-otp-bar-size` (3px), `--oc-otp-gap` (0.4rem). The bar of the active cell takes the ring color; red with `aria-invalid`. Prop `tiles`. |
| `--oc-otp-size` | Digit size (default `1.5rem`); the cells and the height follow. The field sets its own `block-size` and `font-size`, so a global `input` height rule does not squash it (0.17.0). |
| Complete | React `onComplete` and Vue `@complete` run after the value update has rendered; Livewire `complete` runs on the next tick, after `wire:model` (0.17.0). Plain HTML: listen to `input` and compare the length with `maxlength`. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { OtpInput } from "@birdycom/omniaui-react";
<OtpInput />
<!-- Vue -->
import { OcOtpInput } from "@birdycom/omniaui-vue";
<OcOtpInput />
<!-- Laravel Blade -->
<x-oc::otp-input />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/otp-input.json` (also in the npm package).

### React

#### `<OtpInput>`

`<input class="oc-otp">`: separate cells drawn on a single real input.

| Prop | Type | Description |
| --- | --- | --- |
| `length` | `number` | Code length (default 6). |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `onComplete` | `(value: string) => void` | Called once when `length` characters have been entered. Runs AFTER the value update has rendered (an effect), so a controlled parent (`form.setData`) already holds the full code when it submits from here. 0.17.1: also when a controlled `value` arrives complete from outside (a code from a link or the server), on mount too; once per distinct code. |
| `invalid` | `boolean` | Error state (`aria-invalid`). |
| `alphanumeric` | `boolean` | Allow letters as well as digits. |
| `fit` | `boolean` | The cells shrink with the room the parent gives (an 8-character code on a phone). |
| `group` | `number` | A divider after every n cells (4: "ABCD EFGH"). |
| `block` | `boolean` | 0.18.0: full width of the parent, the cells share it (`oc-otp--block`). |
| `size` | `"md" \| "lg"` | 0.18.0: `lg` = larger digits (`oc-otp--lg`). |
| `tiles` | `boolean` | 0.18.0: a tile per character with a bar under it (`oc-otp--tiles`). |

Also accepts the attributes of `Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type" | "maxLength" | "size">`.

### Vue

#### `<OcOtpInput>`

One-time code field drawn as separate cells on a single real input. v-model: the code string. `length` sets maxlength and --oc-otp-length. `invalid` sets aria-invalid. Emits `complete` with the code when it reaches `length`, after the v-model update has rendered (flush: 'post'), so a parent that submits from @complete already holds the full code. `fit`: cells shrink with the parent; `group`: a divider after every n cells (4: "ABCD EFGH"). 0.17.1: `complete` also fires when the v-model arrives complete from outside (also on mount), once per distinct code; the cell the caret is in is marked while the field has focus (bindOtp of form-extras.js). 0.18.0: `block` (full width, the cells share it), `size="lg"` (larger digits), `tiles` (a tile per character with a bar under it).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` |  |
| `invalid` | `boolean` | — |  |
| `numeric` | `boolean` | `true` |  |
| `fit` | `boolean` | — |  |
| `group` | `number` | — |  |
| `block` | `boolean` | — |  |
| `size` | `'md' \| 'lg'` | `'md'` |  |
| `tiles` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | `''` |

| Event | Arguments |
| --- | --- |
| `complete` | code: string |

### Blade

#### `<x-oc::otp-input>`

| Prop | Default |
| --- | --- |
| `length` | `6` |
| `label` | `null` |
| `description` | `null` |
| `id` | `null` |
| `name` | `'code'` |
| `error` | `false` |
| `fit` | `false` |
| `group` | `null` |
| `alphanumeric` | `false` |
| `block` | `false` |
| `size` | `'md'` |
| `tiles` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`block-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size) | ✓ 57 (earlier ◐ 8) | ✓ 79 (earlier ◐ 79) | ✓ 41 | ✓ 12.1 (earlier ◐ 5.1) | ✓ 44 (earlier ◐ 15) | ✓ 57 (earlier ◐ 18) | ✓ 41 | ✓ 12.2 (earlier ◐ 5) | ✓ 7.0 (earlier ◐ 1.0) | ✓ 43 (earlier ◐ 14) |
| [`font-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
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
| `packages/ui/snippets/otp-input.html` | Copy-paste markup |
| `packages/react/src/components/OtpInput.tsx` / `packages/vue/src/components/OcOtpInput.vue` | Wrappers |
| `resources/views/components/otp-input.blade.php` | Laravel: `<x-oc::otp-input>` |
