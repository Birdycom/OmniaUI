# Forms & Inputs

Source: https://omniaui.eu/ui/components/forms (version 0.19.10)

Compose forms with the `.oc-field` wrapper: a label, the control and an optional description or error. `.oc-input-group` adds a prefix or suffix. For the separate controls see [Native select](./native-select.md), [Radio](./radio.md) and [Toggle field](./toggle-field.md). This page is a guide; add the controls it uses with `npx omniaui add form-field input input-group select textarea checkbox switch` (HTML, or with `-f react`, `-f vue` or `-f blade`).

## Examples

Plain HTML and CSS. Connect every label to its control with `for` and `id`.

#### Forms - field

HTML:

```html
<div class="gap-1 grid inline-size-cap-24">
  <div class="oc-field">
    <label class="oc-field-label" for="form-email">Email</label>
    <input class="oc-input" id="form-email" type="email" placeholder="name@example.com">
    <span class="oc-field-description">We'll never share your email.</span>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="form-password">Password</label>
    <input class="oc-input" id="form-password" type="password" placeholder="••••••••">
  </div>
</div>
```

React:

```tsx
<FormField label="Email" description="We'll never share your email.">
  <Input type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
</FormField>
<FormField label="Password">
  <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
</FormField>
```

Vue:

```vue
<OcFormField label="Email" description="We'll never share your email." v-slot="f">
  <OcInput :id="f.id" v-model="email" type="email" placeholder="name@example.com" :aria-describedby="f.describedBy" />
</OcFormField>
<OcFormField label="Password" v-slot="f">
  <OcInput :id="f.id" v-model="password" type="password" />
</OcFormField>
```

Blade:

```blade
<x-oc::form-field label="Email" for="email" name="email" description="We'll never share your email.">
    <x-oc::input id="email" name="email" type="email" placeholder="name@example.com" aria-describedby="email-help" />
</x-oc::form-field>
<x-oc::form-field label="Password" for="password" name="password">
    <x-oc::input id="password" name="password" type="password" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class SignIn extends Component
{
    #[Validate('required|email')]
    public string $email = '';

    #[Validate('required|min:8')]
    public string $password = '';

    public function signIn(): void
    {
        $this->validate();
        // Auth::attempt(...) and redirect
    }

    public function render()
    {
        return view('livewire.sign-in');
    }
}

{{-- resources/views/livewire/sign-in.blade.php --}}
<form wire:submit="signIn">
    <x-oc::form-field label="Email" for="email" name="email" description="We'll never share your email.">
        <x-oc::wire.input id="email" model="email" blur type="email" placeholder="name@example.com" aria-describedby="email-help" />
    </x-oc::form-field>
    <x-oc::form-field label="Password" for="password" name="password">
        <x-oc::wire.input id="password" model="password" type="password" />
    </x-oc::form-field>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-cap-24">
      <div class="oc-field">
        <label class="oc-field-label" for="form-email">Email</label>
        <input class="oc-input" id="form-email" type="email" placeholder="name@example.com">
        <span class="oc-field-description">We'll never share your email.</span>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="form-password">Password</label>
        <input class="oc-input" id="form-password" type="password" placeholder="••••••••">
      </div>
    </div>
    """
}
```

### Error state

`aria-invalid="true"` colors the control; `.oc-field-error` holds the message (link it with `aria-describedby`).

#### Forms - error state

HTML:

```html
<div class="oc-field inline-size-cap-24">
  <label class="oc-field-label" for="form-username">Username</label>
  <input class="oc-input" id="form-username" aria-invalid="true" aria-describedby="form-username-error" value="anna">
  <span class="oc-field-error" id="form-username-error">This username is already taken.</span>
</div>
```

React:

```tsx
<FormField label="Username" error={taken ? "This username is already taken." : undefined}>
  <Input value={username} onChange={(e) => setUsername(e.target.value)} />
</FormField>
```

Vue:

```vue
<OcFormField label="Username" :error="taken ? 'This username is already taken.' : undefined" v-slot="f">
  <OcInput :id="f.id" v-model="username" :error="f.invalid" :aria-describedby="f.describedBy" />
</OcFormField>
```

Blade:

```blade
{{-- The error comes from the validator: $errors->first('username') --}}
<x-oc::form-field label="Username" for="username" name="username">
    <x-oc::input id="username" name="username" value="anna" aria-describedby="username-error" />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Account extends Component
{
    public string $username = 'anna';

    public function updatedUsername(): void
    {
        $this->validate(
            ['username' => 'required|unique:users,username'],
            ['username.unique' => 'This username is already taken.'],
        );
    }

    public function render()
    {
        return view('livewire.account');
    }
}

{{-- resources/views/livewire/account.blade.php --}}
<div>
    {{-- wire.input sets aria-invalid, form-field shows the message --}}
    <x-oc::form-field label="Username" for="username" name="username">
        <x-oc::wire.input id="username" model="username" blur aria-describedby="username-error" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field inline-size-cap-24">
      <label class="oc-field-label" for="form-username">Username</label>
      <input class="oc-input" id="form-username" aria-invalid="true" aria-describedby="form-username-error" value="anna">
      <span class="oc-field-error" id="form-username-error">This username is already taken.</span>
    </div>
    """
}
```

### Input group

`.oc-input-addon` before or after the input, inside `.oc-input-group`.

#### Forms - input group

HTML:

```html
<div class="oc-input-group inline-size-cap-24">
  <span class="oc-input-addon">https://</span>
  <input class="oc-input" placeholder="example.com" aria-label="Website">
</div>
```

React:

```tsx
<InputGroup prefix="https://">
  <Input placeholder="example.com" aria-label="Website" value={website} onChange={(e) => setWebsite(e.target.value)} />
</InputGroup>
```

Vue:

```vue
<OcInputGroup prefix="https://">
  <OcInput v-model="website" placeholder="example.com" aria-label="Website" />
</OcInputGroup>
```

Blade:

```blade
<x-oc::input-group prefix="https://" name="website" placeholder="example.com" aria-label="Website" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Website extends Component
{
    public string $website = '';

    public function render()
    {
        return view('livewire.website');
    }
}

{{-- resources/views/livewire/website.blade.php --}}
<div>
    {{-- input-group passes its attributes, wire:model too, to the input --}}
    <x-oc::input-group prefix="https://" wire:model.blur="website" placeholder="example.com" aria-label="Website" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-input-group inline-size-cap-24">
      <span class="oc-input-addon">https://</span>
      <input class="oc-input" placeholder="example.com" aria-label="Website">
    </div>
    """
}
```

### Select, textarea, checkbox, radio and switch

The other controls share the same field wrapper and tokens.

#### Forms - other controls

HTML:

```html
<div class="gap-1 grid inline-size-cap-24">
  <div class="oc-field">
    <label class="oc-field-label" for="form-country">Country</label>
    <select class="oc-select" id="form-country"><option>Belgium</option><option>Netherlands</option><option>Germany</option></select>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="form-message">Message</label>
    <textarea class="oc-input" id="form-message" placeholder="Type here…" rows="3"></textarea>
  </div>
  <div class="gap-1 flex flex-wrap align-items-center">
    <label class="gap-0.4 flex align-items-center"><input type="checkbox" class="oc-checkbox"> Remember me</label>
    <label class="gap-0.4 flex align-items-center"><input type="radio" name="form-plan" class="oc-radio" checked> Free</label>
    <label class="gap-0.4 flex align-items-center"><input type="radio" name="form-plan" class="oc-radio"> Pro</label>
    <label class="oc-switch"><input type="checkbox" checked aria-label="Notifications"><span class="oc-switch-track"></span></label>
  </div>
</div>
```

React:

```tsx
<FormField label="Country">
  <Select options={["Belgium", "Netherlands", "Germany"]} value={country} onChange={(e) => setCountry(e.target.value)} />
</FormField>
<FormField label="Message">
  <Textarea rows={3} placeholder="Type here…" value={message} onChange={(e) => setMessage(e.target.value)} />
</FormField>
<Checkbox label="Remember me" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
<Radio name="plan" value="free" checked={plan === "free"} onChange={() => setPlan("free")}>Free</Radio>
<Radio name="plan" value="pro" checked={plan === "pro"} onChange={() => setPlan("pro")}>Pro</Radio>
<Switch aria-label="Notifications" checked={notify} onChange={(e) => setNotify(e.target.checked)} />
```

Vue:

```vue
<OcFormField label="Country" v-slot="f">
  <OcSelect :id="f.id" v-model="country" :options="['Belgium', 'Netherlands', 'Germany']" />
</OcFormField>
<OcFormField label="Message" v-slot="f">
  <OcTextarea :id="f.id" v-model="message" rows="3" placeholder="Type here…" />
</OcFormField>
<OcCheckbox v-model="remember" label="Remember me" />
<OcRadio v-model="plan" name="plan" value="free">Free</OcRadio>
<OcRadio v-model="plan" name="plan" value="pro">Pro</OcRadio>
<OcSwitch v-model="notify" aria-label="Notifications" />
```

Blade:

```blade
<x-oc::form-field label="Country" for="country" name="country">
    <x-oc::select id="country" name="country" value="be" :options="['be' => 'Belgium', 'nl' => 'Netherlands', 'de' => 'Germany']" />
</x-oc::form-field>
<x-oc::form-field label="Message" for="message" name="message">
    <x-oc::textarea id="message" name="message" rows="3" placeholder="Type here…" />
</x-oc::form-field>
<x-oc::checkbox name="remember" value="1" label="Remember me" />
<x-oc::checkbox radio name="plan" value="free" label="Free" checked />
<x-oc::checkbox radio name="plan" value="pro" label="Pro" />
<x-oc::switch name="notifications" value="1" checked aria-label="Notifications" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Preferences extends Component
{
    public string $country = 'be';

    public string $message = '';

    public bool $remember = false;

    public string $plan = 'free';

    public bool $notifications = true;

    public function render()
    {
        return view('livewire.preferences');
    }
}

{{-- resources/views/livewire/preferences.blade.php --}}
<div>
    <x-oc::form-field label="Country" for="country" name="country">
        <x-oc::wire.select id="country" model="country" :options="['be' => 'Belgium', 'nl' => 'Netherlands', 'de' => 'Germany']" />
    </x-oc::form-field>
    <x-oc::form-field label="Message" for="message" name="message">
        <x-oc::wire.textarea id="message" model="message" rows="3" placeholder="Type here…" />
    </x-oc::form-field>
    <x-oc::wire.checkbox model="remember" label="Remember me" />
    <x-oc::wire.checkbox radio model="plan" value="free" label="Free" />
    <x-oc::wire.checkbox radio model="plan" value="pro" label="Pro" />
    <x-oc::wire.switch model="notifications" live aria-label="Notifications" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-cap-24">
      <div class="oc-field">
        <label class="oc-field-label" for="form-country">Country</label>
        <select class="oc-select" id="form-country"><option>Belgium</option><option>Netherlands</option><option>Germany</option></select>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="form-message">Message</label>
        <textarea class="oc-input" id="form-message" placeholder="Type here…" rows="3"></textarea>
      </div>
      <div class="gap-1 flex flex-wrap align-items-center">
        <label class="gap-0.4 flex align-items-center"><input type="checkbox" class="oc-checkbox"> Remember me</label>
        <label class="gap-0.4 flex align-items-center"><input type="radio" name="form-plan" class="oc-radio" checked> Free</label>
        <label class="gap-0.4 flex align-items-center"><input type="radio" name="form-plan" class="oc-radio"> Pro</label>
        <label class="oc-switch"><input type="checkbox" checked aria-label="Notifications"><span class="oc-switch-track"></span></label>
      </div>
    </div>
    """
}
```

### Horizontal field

`.oc-field--horizontal` puts the label next to the control.

#### Forms - horizontal field

HTML:

```html
<div class="oc-field oc-field--horizontal inline-size-cap-28">
  <label class="oc-field-label" for="form-key">API key</label>
  <input class="oc-input" id="form-key" value="sk-abc123…" readonly>
</div>
```

React:

```tsx
<FormField label="API key" horizontal>
  <Input value={apiKey} readOnly />
</FormField>
```

Vue:

```vue
<OcFormField label="API key" horizontal v-slot="f">
  <OcInput :id="f.id" :model-value="apiKey" readonly />
</OcFormField>
```

Blade:

```blade
<x-oc::form-field class="oc-field--horizontal" label="API key" for="api-key">
    <x-oc::input id="api-key" value="sk-abc123…" readonly />
</x-oc::form-field>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ApiKey extends Component
{
    public string $apiKey = 'sk-abc123…';

    public function render()
    {
        return view('livewire.api-key');
    }
}

{{-- resources/views/livewire/api-key.blade.php --}}
<div>
    <x-oc::form-field class="oc-field--horizontal" label="API key" for="api-key">
        <x-oc::wire.input id="api-key" model="apiKey" readonly />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field oc-field--horizontal inline-size-cap-28">
      <label class="oc-field-label" for="form-key">API key</label>
      <input class="oc-input" id="form-key" value="sk-abc123…" readonly>
    </div>
    """
}
```

### Filled form

`.oc-form` lays out the fields with one gap; `.oc-form--filled` gives the fields a fill (dark in dark mode), the strong border, more room and a wider focus ring, for a form on a card, a photo or a dark band. A hint in a label, a textarea that grows downwards, the submit row with a note, and a honeypot against bots.

#### Forms - filled form

HTML:

```html
<form class="oc-form oc-form--filled inline-size-cap-34" action="#" onsubmit="return false" novalidate>
  <div class="oc-honeypot" aria-hidden="true">
    <label for="filled-website">Leave this field empty</label>
    <input type="text" id="filled-website" name="website" tabindex="-1" autocomplete="off">
  </div>
  <div class="oc-field-group oc-field-group--row">
    <div class="oc-field">
      <label class="oc-field-label" for="filled-name">Name</label>
      <input class="oc-input" id="filled-name" name="name" autocomplete="name" value="Customer 1">
    </div>
    <div class="oc-field">
      <label class="oc-field-label" for="filled-email">E-mail</label>
      <input class="oc-input" type="email" id="filled-email" name="email" value="customer1@" aria-invalid="true" aria-describedby="filled-email-error">
      <p class="oc-field-error" id="filled-email-error">Fill in a valid e-mail address.</p>
    </div>
  </div>
  <div class="oc-field-group oc-field-group--row">
    <div class="oc-field">
      <label class="oc-field-label" for="filled-phone">Phone <span class="oc-field-label__hint">(optional)</span></label>
      <input class="oc-input" type="tel" id="filled-phone" name="phone" autocomplete="tel">
    </div>
    <div class="oc-field">
      <label class="oc-field-label" for="filled-subject">What is it about?</label>
      <select class="oc-select" id="filled-subject" name="subject">
        <option value="">Choose a subject</option>
        <option>A new project</option>
        <option>Support</option>
      </select>
    </div>
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="filled-message">Your message</label>
    <textarea class="oc-input oc-textarea" id="filled-message" name="message" rows="5"></textarea>
  </div>
  <div class="oc-form-actions">
    <button class="oc-btn oc-btn--lg" type="submit">Send message</button>
    <p class="oc-form-note">We only use your details to answer you. See the <a href="#privacy">privacy statement</a>.</p>
  </div>
</form>
```

React:

```tsx
<form className="oc-form oc-form--filled" onSubmit={send} noValidate>
  <FieldGroup row>
    <FormField label="Name"><Input name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></FormField>
    <FormField label="E-mail" error={errors.email}><Input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} /></FormField>
  </FieldGroup>
  <FieldGroup row>
    <FormField label={<>Phone <span className="oc-field-label__hint">(optional)</span></>}><Input type="tel" name="phone" autoComplete="tel" /></FormField>
    <FormField label="What is it about?">
      <Select name="subject" options={[{ value: "", label: "Choose a subject" }, "A new project", "Support"]} />
    </FormField>
  </FieldGroup>
  <FormField label="Your message"><Textarea className="oc-textarea" name="message" rows={5} /></FormField>
  <div className="oc-form-actions">
    <Button size="lg" type="submit">Send message</Button>
    <p className="oc-form-note">We only use your details to answer you. See the <a href="/privacy">privacy statement</a>.</p>
  </div>
</form>
```

Vue:

```vue
<form class="oc-form oc-form--filled" novalidate @submit.prevent="send">
  <div class="oc-field-group oc-field-group--row">
    <OcFormField label="Name" v-slot="f"><OcInput :id="f.id" v-model="form.name" autocomplete="name" /></OcFormField>
    <OcFormField label="E-mail" :error="errors.email" v-slot="f">
      <OcInput :id="f.id" v-model="form.email" type="email" :error="f.invalid" :aria-describedby="f.describedBy" />
    </OcFormField>
  </div>
  <div class="oc-field-group oc-field-group--row">
    <OcFormField>
      <template #label>Phone <span class="oc-field-label__hint">(optional)</span></template>
      <template #default="f"><OcInput :id="f.id" v-model="form.phone" type="tel" autocomplete="tel" /></template>
    </OcFormField>
    <OcFormField label="What is it about?" v-slot="f">
      <OcSelect :id="f.id" v-model="form.subject" :options="[{ value: '', label: 'Choose a subject' }, 'A new project', 'Support']" />
    </OcFormField>
  </div>
  <OcFormField label="Your message" v-slot="f"><OcTextarea :id="f.id" v-model="form.message" class="oc-textarea" rows="5" /></OcFormField>
  <div class="oc-form-actions">
    <OcButton size="lg" type="submit">Send message</OcButton>
    <p class="oc-form-note">We only use your details to answer you. See the <a href="/privacy">privacy statement</a>.</p>
  </div>
</form>
```

Blade:

```blade
<form class="oc-form oc-form--filled" method="post" action="{{ route('contact.send') }}" novalidate>
    @csrf
    <div class="oc-honeypot" aria-hidden="true">
        <label for="website">Leave this field empty</label>
        <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
    </div>
    <div class="oc-field-group oc-field-group--row">
        <x-oc::form-field label="Name" for="name" name="name">
            <x-oc::input id="name" name="name" autocomplete="name" :value="old('name')" />
        </x-oc::form-field>
        <x-oc::form-field label="E-mail" for="email" name="email">
            <x-oc::input id="email" name="email" type="email" :value="old('email')" aria-describedby="email-error" />
        </x-oc::form-field>
    </div>
    <div class="oc-field-group oc-field-group--row">
        <x-oc::form-field label="Phone (optional)" for="phone" name="phone">
            <x-oc::input id="phone" name="phone" type="tel" autocomplete="tel" :value="old('phone')" />
        </x-oc::form-field>
        <x-oc::form-field label="What is it about?" for="subject" name="subject">
            <x-oc::select id="subject" name="subject" placeholder="Choose a subject" :value="old('subject')" :options="['project' => 'A new project', 'support' => 'Support']" />
        </x-oc::form-field>
    </div>
    <x-oc::form-field label="Your message" for="message" name="message">
        <x-oc::textarea id="message" name="message" class="oc-textarea" rows="5">{{ old('message') }}</x-oc::textarea>
    </x-oc::form-field>
    <div class="oc-form-actions">
        <x-oc::button size="lg" type="submit">Send message</x-oc::button>
        <p class="oc-form-note">We only use your details to answer you. See the <a href="/privacy">privacy statement</a>.</p>
    </div>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;
use Omniacss\Livewire\WithOcToast;

class ContactForm extends Component
{
    use WithOcToast;

    #[Validate('required')]
    public string $name = '';

    #[Validate('required|email')]
    public string $email = '';

    public string $phone = '';

    #[Validate('required')]
    public string $subject = '';

    #[Validate('required|min:10')]
    public string $message = '';

    public function send(): void
    {
        $this->validate();
        // Mail::to('info@company1.example')->send(new ContactMessage(...));
        $this->reset();
        $this->ocToast('success', 'Message sent', 'We will answer you soon.');
    }

    public function render()
    {
        return view('livewire.contact-form');
    }
}

{{-- resources/views/livewire/contact-form.blade.php --}}
{{-- <x-oc::toast-stack /> sits once in the layout --}}
<form class="oc-form oc-form--filled" wire:submit="send" novalidate>
    <div class="oc-field-group oc-field-group--row">
        <x-oc::form-field label="Name" for="name" name="name">
            <x-oc::wire.input id="name" model="name" autocomplete="name" />
        </x-oc::form-field>
        <x-oc::form-field label="E-mail" for="email" name="email">
            <x-oc::wire.input id="email" model="email" blur type="email" aria-describedby="email-error" />
        </x-oc::form-field>
    </div>
    <div class="oc-field-group oc-field-group--row">
        <x-oc::form-field label="Phone (optional)" for="phone">
            <x-oc::wire.input id="phone" model="phone" type="tel" autocomplete="tel" />
        </x-oc::form-field>
        <x-oc::form-field label="What is it about?" for="subject" name="subject">
            <x-oc::wire.select id="subject" model="subject" placeholder="Choose a subject" :options="['project' => 'A new project', 'support' => 'Support']" />
        </x-oc::form-field>
    </div>
    <x-oc::form-field label="Your message" for="message" name="message">
        <x-oc::wire.textarea id="message" model="message" class="oc-textarea" rows="5" />
    </x-oc::form-field>
    <div class="oc-form-actions">
        <x-oc::button size="lg" type="submit">Send message</x-oc::button>
        <p class="oc-form-note">We only use your details to answer you. See the <a href="/privacy">privacy statement</a>.</p>
    </div>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <form class="oc-form oc-form--filled inline-size-cap-34" action="#" onsubmit="return false" novalidate>
      <div class="oc-honeypot" aria-hidden="true">
        <label for="filled-website">Leave this field empty</label>
        <input type="text" id="filled-website" name="website" tabindex="-1" autocomplete="off">
      </div>
      <div class="oc-field-group oc-field-group--row">
        <div class="oc-field">
          <label class="oc-field-label" for="filled-name">Name</label>
          <input class="oc-input" id="filled-name" name="name" autocomplete="name" value="Customer 1">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="filled-email">E-mail</label>
          <input class="oc-input" type="email" id="filled-email" name="email" value="customer1@" aria-invalid="true" aria-describedby="filled-email-error">
          <p class="oc-field-error" id="filled-email-error">Fill in a valid e-mail address.</p>
        </div>
      </div>
      <div class="oc-field-group oc-field-group--row">
        <div class="oc-field">
          <label class="oc-field-label" for="filled-phone">Phone <span class="oc-field-label__hint">(optional)</span></label>
          <input class="oc-input" type="tel" id="filled-phone" name="phone" autocomplete="tel">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="filled-subject">What is it about?</label>
          <select class="oc-select" id="filled-subject" name="subject">
            <option value="">Choose a subject</option>
            <option>A new project</option>
            <option>Support</option>
          </select>
        </div>
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="filled-message">Your message</label>
        <textarea class="oc-input oc-textarea" id="filled-message" name="message" rows="5"></textarea>
      </div>
      <div class="oc-form-actions">
        <button class="oc-btn oc-btn--lg" type="submit">Send message</button>
        <p class="oc-form-note">We only use your details to answer you. See the <a href="#privacy">privacy statement</a>.</p>
      </div>
    </form>
    """
}
```

### While it sends

Set `aria-busy="true"` on the `.oc-form` while it sends: the submit button dims and shows a progress cursor. Disable the button too, so it is not sent twice. [contact-form.js](https://omniaui.eu/ui/blocks/contact-form) does both.

#### Forms - busy form

HTML:

```html
<form class="oc-form oc-form--filled inline-size-cap-34" aria-busy="true" action="#" onsubmit="return false">
  <div class="oc-field">
    <label class="oc-field-label" for="busy-email">E-mail</label>
    <input class="oc-input" type="email" id="busy-email" value="info@company1.example">
  </div>
  <div class="oc-form-actions">
    <button class="oc-btn oc-btn--lg" type="submit" disabled>Sending…</button>
  </div>
</form>
```

React:

```tsx
<form className="oc-form oc-form--filled" aria-busy={sending} onSubmit={send}>
  <FormField label="E-mail">
    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
  </FormField>
  <div className="oc-form-actions">
    <Button size="lg" type="submit" loading={sending} disabled={sending}>{sending ? "Sending…" : "Send"}</Button>
  </div>
</form>
```

Vue:

```vue
<form class="oc-form oc-form--filled" :aria-busy="sending" @submit.prevent="send">
  <OcFormField label="E-mail" v-slot="f">
    <OcInput :id="f.id" v-model="email" type="email" />
  </OcFormField>
  <div class="oc-form-actions">
    <OcButton size="lg" type="submit" :loading="sending" :disabled="sending">{{ sending ? 'Sending…' : 'Send' }}</OcButton>
  </div>
</form>
```

Blade:

```blade
{{-- A plain form marks itself busy and disables the button while the browser posts it --}}
<form class="oc-form oc-form--filled" method="post" action="{{ route('newsletter.subscribe') }}"
      onsubmit="this.setAttribute('aria-busy', 'true'); this.querySelector('[type=submit]').disabled = true">
    @csrf
    <x-oc::form-field label="E-mail" for="busy-email" name="email">
        <x-oc::input id="busy-email" name="email" type="email" :value="old('email')" />
    </x-oc::form-field>
    <div class="oc-form-actions">
        <x-oc::button size="lg" type="submit">Send</x-oc::button>
    </div>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;

class Newsletter extends Component
{
    #[Validate('required|email')]
    public string $email = 'info@company1.example';

    public function subscribe(): void
    {
        $this->validate();
        // add the address to the list
    }

    public function render()
    {
        return view('livewire.newsletter');
    }
}

{{-- resources/views/livewire/newsletter.blade.php --}}
{{-- wire:loading sets aria-busy on the form and disables the button while the request runs --}}
<form class="oc-form oc-form--filled" wire:submit="subscribe" wire:loading.attr="aria-busy">
    <x-oc::form-field label="E-mail" for="busy-email" name="email">
        <x-oc::wire.input id="busy-email" model="email" type="email" />
    </x-oc::form-field>
    <div class="oc-form-actions">
        <x-oc::button size="lg" type="submit" wire:loading.attr="disabled">
            <span wire:loading.remove>Send</span>
            <span wire:loading>Sending…</span>
        </x-oc::button>
    </div>
</form>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <form class="oc-form oc-form--filled inline-size-cap-34" aria-busy="true" action="#" onsubmit="return false">
      <div class="oc-field">
        <label class="oc-field-label" for="busy-email">E-mail</label>
        <input class="oc-input" type="email" id="busy-email" value="info@company1.example">
      </div>
      <div class="oc-form-actions">
        <button class="oc-btn oc-btn--lg" type="submit" disabled>Sending…</button>
      </div>
    </form>
    """
}
```

### Tooltip, required, label row

A field can carry more than a label: an info icon with a tooltip (`.oc-field-tooltip`, keyboard reachable), a required mark (`.oc-field-required`; the control gets `required` and `aria-required`), content at the end of the label row (`.oc-field-label-trailing`: a counter, a link) and an error tied to a key in your error bag (`error-key="email"`: `data-error-key` on the field and `email-error` as the id of the message). `hideLabel` keeps the label for screen readers only.

#### Forms - field extras

HTML:

```html
<div class="oc-field-group oc-field-group--row inline-size-cap-40">
  <div class="oc-field" data-error-key="email">
    <div class="oc-field-label-row">
      <label class="oc-field-label" for="fx-email">
        Email
        <span class="oc-field-required" aria-hidden="true">*</span>
      </label>
      <span class="oc-tooltip oc-field-tooltip-wrap" data-tooltip="We send the invoice to this address.">
        <button type="button" class="oc-field-tooltip" aria-label="More information" aria-describedby="fx-email-tip">
          <iconify-icon icon="mdi:information-outline" aria-hidden="true"></iconify-icon>
        </button>
        <span class="oc-visually-hidden" id="fx-email-tip">We send the invoice to this address.</span>
      </span>
    </div>
    <input class="oc-input" id="fx-email" type="email" value="info@company1" required aria-required="true" aria-invalid="true" aria-describedby="email-error">
    <p class="oc-field-error" id="email-error" role="alert">Fill in a valid e-mail address.</p>
  </div>
  <div class="oc-field">
    <div class="oc-field-label-row">
      <label class="oc-field-label" for="fx-reference">Reference</label>
      <span class="oc-field-label-trailing">Up to 20 characters</span>
    </div>
    <input class="oc-input" id="fx-reference" maxlength="20" value="Order 1001" aria-describedby="fx-reference-help">
    <p class="oc-field-description" id="fx-reference-help">Shown on the invoice.</p>
  </div>
  <div class="oc-field">
    <label class="oc-field-label oc-visually-hidden" for="fx-search">Search customers</label>
    <input class="oc-input" id="fx-search" type="search" placeholder="Search customers">
  </div>
</div>
```

React:

```tsx
import { useState } from "react";
import { FormField, Input } from "@birdycom/omniaui-react";

export function InvoiceContact({ errors }: { errors: Record<string, string | undefined> }) {
  const [email, setEmail] = useState("info@company1");
  const [reference, setReference] = useState("Order 1001");
  const [search, setSearch] = useState("");
  return (
    <div className="oc-field-group oc-field-group--row">
      <FormField
        label="Email"
        required
        tooltip="We send the invoice to this address."
        errorKey="email"
        error={errors.email ?? "Fill in a valid e-mail address."}
      >
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </FormField>
      <FormField label="Reference" labelTrailing="Up to 20 characters" description="Shown on the invoice.">
        <Input maxLength={20} value={reference} onChange={(e) => setReference(e.target.value)} />
      </FormField>
      <FormField label="Search customers" hideLabel>
        <Input type="search" placeholder="Search customers" value={search} onChange={(e) => setSearch(e.target.value)} />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFormField, OcInput } from '@birdycom/omniaui-vue'

const props = defineProps<{ errors: Record<string, string | undefined> }>()
const email = ref('info@company1')
const reference = ref('Order 1001')
const search = ref('')
</script>

<template>
  <div class="oc-field-group oc-field-group--row inline-size-cap-40">
    <OcFormField
      label="Email"
      required
      tooltip="We send the invoice to this address."
      error-key="email"
      :error="props.errors.email ?? 'Fill in a valid e-mail address.'"
      v-slot="f"
    >
      <OcInput
        :id="f.id"
        v-model="email"
        type="email"
        :required="f.required"
        :error="f.invalid"
        :aria-describedby="f.describedBy"
      />
    </OcFormField>
    <OcFormField
      label="Reference"
      label-trailing="Up to 20 characters"
      description="Shown on the invoice."
      v-slot="f"
    >
      <OcInput
        :id="f.id"
        v-model="reference"
        maxlength="20"
        :aria-describedby="f.describedBy"
      />
    </OcFormField>
    <OcFormField label="Search customers" hide-label v-slot="f">
      <OcInput
        :id="f.id"
        v-model="search"
        type="search"
        placeholder="Search customers"
      />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
{{-- error-key="email" shows $errors->first('email') and gives the message the id email-error --}}
<div class="oc-field-group oc-field-group--row inline-size-cap-40">
    <x-oc::form-field label="Email" for="email" required tooltip="We send the invoice to this address." error-key="email" error="Fill in a valid e-mail address.">
        <x-oc::input id="email" name="email" type="email" value="info@company1" required aria-required="true" aria-invalid="true" aria-describedby="email-error" />
    </x-oc::form-field>
    <x-oc::form-field label="Reference" for="reference" label-trailing="Up to 20 characters" description="Shown on the invoice.">
        <x-oc::input id="reference" name="reference" maxlength="20" value="Order 1001" aria-describedby="reference-help" />
    </x-oc::form-field>
    <x-oc::form-field label="Search customers" for="customer-search" hide-label>
        <x-oc::input id="customer-search" type="search" placeholder="Search customers" />
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceContact extends Component
{
    public string $email = 'info@company1';

    public string $reference = 'Order 1001';

    public string $search = '';

    public function updatedEmail(): void
    {
        $this->validateOnly('email', ['email' => 'required|email:rfc'], ['email.email' => 'Fill in a valid e-mail address.']);
    }

    public function render()
    {
        return view('livewire.invoice-contact');
    }
}

{{-- resources/views/livewire/invoice-contact.blade.php --}}
<div class="oc-field-group oc-field-group--row inline-size-cap-40">
    <x-oc::form-field label="Email" for="email" required tooltip="We send the invoice to this address." error-key="email">
        <x-oc::wire.input id="email" model="email" blur type="email" required aria-required="true" aria-describedby="email-error" />
    </x-oc::form-field>
    <x-oc::form-field label="Reference" for="reference" label-trailing="Up to 20 characters" description="Shown on the invoice.">
        <x-oc::wire.input id="reference" model="reference" live maxlength="20" aria-describedby="reference-help" />
    </x-oc::form-field>
    <x-oc::form-field label="Search customers" for="customer-search" hide-label>
        <x-oc::wire.input id="customer-search" model="search" live :debounce="300" type="search" placeholder="Search customers" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:information-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field-group oc-field-group--row inline-size-cap-40">
      <div class="oc-field" data-error-key="email">
        <div class="oc-field-label-row">
          <label class="oc-field-label" for="fx-email">
            Email
            <span class="oc-field-required" aria-hidden="true">*</span>
          </label>
          <span class="oc-tooltip oc-field-tooltip-wrap" data-tooltip="We send the invoice to this address.">
            <button type="button" class="oc-field-tooltip" aria-label="More information" aria-describedby="fx-email-tip">
              ${my_app.icons.webicon("mdi:information-outline")}
            </button>
            <span class="oc-visually-hidden" id="fx-email-tip">We send the invoice to this address.</span>
          </span>
        </div>
        <input class="oc-input" id="fx-email" type="email" value="info@company1" required aria-required="true" aria-invalid="true" aria-describedby="email-error">
        <p class="oc-field-error" id="email-error" role="alert">Fill in a valid e-mail address.</p>
      </div>
      <div class="oc-field">
        <div class="oc-field-label-row">
          <label class="oc-field-label" for="fx-reference">Reference</label>
          <span class="oc-field-label-trailing">Up to 20 characters</span>
        </div>
        <input class="oc-input" id="fx-reference" maxlength="20" value="Order 1001" aria-describedby="fx-reference-help">
        <p class="oc-field-description" id="fx-reference-help">Shown on the invoice.</p>
      </div>
      <div class="oc-field">
        <label class="oc-field-label oc-visually-hidden" for="fx-search">Search customers</label>
        <input class="oc-input" id="fx-search" type="search" placeholder="Search customers">
      </div>
    </div>
    """
}
```

### Mask and validation

An input can format while you type (`mask`: `iban`, `bic`, `vat`, `phone` or a pattern where `9` is a digit, `A` a letter and `*` anything) and check its value when you leave it (`validationType`: `iban` with the mod-97 check and the length per country, `bic`, `vat` for BE and NL, `email`, `phone`). The caret stays behind the character you typed. A wrong value gets `aria-invalid` and the field shows the `validationMessage`; it goes away as soon as the value is right. Type an IBAN with one wrong digit and press Tab. Prefixes and units stay in an [input group](./forms.md#input-group). Plain HTML and Blade use the small script `oc-input-mask.js` (`npx omniaui copy-js input-mask`).

#### Forms - mask and validation

HTML:

```html
<div class="oc-field-group oc-field-group--row inline-size-cap-40">
  <div class="oc-field">
    <label class="oc-field-label" for="mask-iban">IBAN</label>
    <input class="oc-input" id="mask-iban" name="iban" autocomplete="off" placeholder="BE68 5390 0754 7034" data-oc-mask="iban" data-oc-validate="iban" data-oc-validation-message="This is not a valid IBAN.">
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="mask-vat">VAT number</label>
    <input class="oc-input" id="mask-vat" name="vat" autocomplete="off" placeholder="BE0123.456.749" data-oc-mask="vat" data-oc-validate="vat" data-oc-validation-message="Use a BE or NL VAT number, such as BE0123.456.749.">
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="mask-phone">Phone</label>
    <input class="oc-input" id="mask-phone" name="phone" type="tel" placeholder="+32 470 12 34 56" data-oc-mask="phone" data-oc-validate="phone" data-oc-validation-message="Fill in a phone number.">
  </div>
  <div class="oc-field">
    <label class="oc-field-label" for="mask-postcode">Postcode (pattern 9999 AA)</label>
    <input class="oc-input" id="mask-postcode" name="postcode" placeholder="1234 AB" data-oc-mask="9999 AA">
  </div>
</div>
<script type="module" src="/js/oc-input-mask.js"></script>
```

React:

```tsx
import { useState } from "react";
import { FormField, Input } from "@birdycom/omniaui-react";

export function BankDetails() {
  const [iban, setIban] = useState("");
  const [vat, setVat] = useState("");
  const [phone, setPhone] = useState("");
  const [postcode, setPostcode] = useState("");
  return (
    <div className="oc-field-group oc-field-group--row">
      <FormField label="IBAN">
        <Input mask="iban" validationType="iban" validationMessage="This is not a valid IBAN." placeholder="BE68 5390 0754 7034" value={iban} onChange={(e) => setIban(e.target.value)} />
      </FormField>
      <FormField label="VAT number">
        <Input mask="vat" validationType="vat" validationMessage="Use a BE or NL VAT number, such as BE0123.456.749." placeholder="BE0123.456.749" value={vat} onChange={(e) => setVat(e.target.value)} />
      </FormField>
      <FormField label="Phone">
        <Input type="tel" mask="phone" validationType="phone" validationMessage="Fill in a phone number." placeholder="+32 470 12 34 56" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </FormField>
      <FormField label="Postcode (pattern 9999 AA)">
        <Input mask="9999 AA" placeholder="1234 AB" value={postcode} onChange={(e) => setPostcode(e.target.value)} />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcFormField, OcInput } from '@birdycom/omniaui-vue'

const iban = ref('')
const vat = ref('')
const phone = ref('')
const postcode = ref('')
</script>

<template>
  <div class="oc-field-group oc-field-group--row">
    <!-- An OcInput with validation-type tells its OcFormField; the field shows the message -->
    <OcFormField label="IBAN" v-slot="f">
      <OcInput :id="f.id" v-model="iban" mask="iban" validation-type="iban" validation-message="This is not a valid IBAN." placeholder="BE68 5390 0754 7034" :aria-describedby="f.describedBy" />
    </OcFormField>
    <OcFormField label="VAT number" v-slot="f">
      <OcInput :id="f.id" v-model="vat" mask="vat" validation-type="vat" validation-message="Use a BE or NL VAT number, such as BE0123.456.749." placeholder="BE0123.456.749" :aria-describedby="f.describedBy" />
    </OcFormField>
    <OcFormField label="Phone" v-slot="f">
      <OcInput :id="f.id" v-model="phone" type="tel" mask="phone" validation-type="phone" validation-message="Fill in a phone number." placeholder="+32 470 12 34 56" :aria-describedby="f.describedBy" />
    </OcFormField>
    <OcFormField label="Postcode (pattern 9999 AA)" v-slot="f">
      <OcInput :id="f.id" v-model="postcode" mask="9999 AA" placeholder="1234 AB" />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
{{-- Formatting and the blur check: oc-input-mask.js (npx omniaui copy-js input-mask). Validate on the server too. --}}
<div class="oc-field-group oc-field-group--row">
    <x-oc::form-field label="IBAN" for="iban" name="iban">
        <x-oc::input id="iban" name="iban" mask="iban" validation-type="iban" validation-message="This is not a valid IBAN." placeholder="BE68 5390 0754 7034" />
    </x-oc::form-field>
    <x-oc::form-field label="VAT number" for="vat" name="vat">
        <x-oc::input id="vat" name="vat" mask="vat" validation-type="vat" validation-message="Use a BE or NL VAT number, such as BE0123.456.749." placeholder="BE0123.456.749" />
    </x-oc::form-field>
    <x-oc::form-field label="Phone" for="phone" name="phone">
        <x-oc::input id="phone" name="phone" type="tel" mask="phone" validation-type="phone" validation-message="Fill in a phone number." placeholder="+32 470 12 34 56" />
    </x-oc::form-field>
    <x-oc::form-field label="Postcode (pattern 9999 AA)" for="postcode">
        <x-oc::input id="postcode" name="postcode" mask="9999 AA" placeholder="1234 AB" />
    </x-oc::form-field>
</div>
<script type="module" src="/js/oc-input-mask.js"></script>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class BankDetails extends Component
{
    public string $iban = '';

    public string $vat = '';

    public string $phone = '';

    public string $postcode = '';

    public function render()
    {
        return view('livewire.bank-details');
    }
}

{{-- resources/views/livewire/bank-details.blade.php --}}
<div class="oc-field-group oc-field-group--row">
    {{-- The script formats and checks in the browser; wire:model.blur sends the formatted value --}}
    <x-oc::form-field label="IBAN" for="iban">
        <x-oc::wire.input id="iban" model="iban" blur mask="iban" validation-type="iban" validation-message="This is not a valid IBAN." placeholder="BE68 5390 0754 7034" />
    </x-oc::form-field>
    <x-oc::form-field label="VAT number" for="vat">
        <x-oc::wire.input id="vat" model="vat" blur mask="vat" validation-type="vat" validation-message="Use a BE or NL VAT number, such as BE0123.456.749." placeholder="BE0123.456.749" />
    </x-oc::form-field>
    <x-oc::form-field label="Phone" for="phone">
        <x-oc::wire.input id="phone" model="phone" blur type="tel" mask="phone" validation-type="phone" validation-message="Fill in a phone number." placeholder="+32 470 12 34 56" />
    </x-oc::form-field>
    <x-oc::form-field label="Postcode (pattern 9999 AA)" for="postcode">
        <x-oc::wire.input id="postcode" model="postcode" blur mask="9999 AA" placeholder="1234 AB" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-field-group oc-field-group--row inline-size-cap-40">
      <div class="oc-field">
        <label class="oc-field-label" for="mask-iban">IBAN</label>
        <input class="oc-input" id="mask-iban" name="iban" autocomplete="off" placeholder="BE68 5390 0754 7034" data-oc-mask="iban" data-oc-validate="iban" data-oc-validation-message="This is not a valid IBAN.">
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="mask-vat">VAT number</label>
        <input class="oc-input" id="mask-vat" name="vat" autocomplete="off" placeholder="BE0123.456.749" data-oc-mask="vat" data-oc-validate="vat" data-oc-validation-message="Use a BE or NL VAT number, such as BE0123.456.749.">
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="mask-phone">Phone</label>
        <input class="oc-input" id="mask-phone" name="phone" type="tel" placeholder="+32 470 12 34 56" data-oc-mask="phone" data-oc-validate="phone" data-oc-validation-message="Fill in a phone number.">
      </div>
      <div class="oc-field">
        <label class="oc-field-label" for="mask-postcode">Postcode (pattern 9999 AA)</label>
        <input class="oc-input" id="mask-postcode" name="postcode" placeholder="1234 AB" data-oc-mask="9999 AA">
      </div>
    </div>
    <script type="module" src="/js/oc-input-mask.js"></script>
    """
}
```

### Ledger fields

`variant="ledger"` on a field (or on Input, Select, Textarea, Combobox and InputGroup) gives the compact bookkeeping look for invoice lines and other dense forms: about 2rem high, tabular figures, a lightly tinted fill, a thin border and a small muted label. The focus colour follows the module colour (`module="green"` sets `data-module`, see [Module colour](./module-color.md)) and falls back to the theme ring.

#### Forms - ledger fields

HTML:

```html
<div class="flex flex-wrap gap-2 w-full">
  <div class="oc-field oc-field--ledger inline-size-7" data-module="green">
    <label class="oc-field-label" for="ledger-code">Code</label>
    <input class="oc-input" id="ledger-code" value="A-1001">
  </div>
  <div class="oc-field oc-field--ledger grow shrink basis-12" data-module="green">
    <label class="oc-field-label" for="ledger-description">Description</label>
    <input class="oc-input" id="ledger-description" value="Consulting, November">
  </div>
  <div class="oc-field oc-field--ledger inline-size-5" data-module="green">
    <label class="oc-field-label" for="ledger-qty">Qty</label>
    <input class="oc-input" id="ledger-qty" inputmode="decimal" value="12">
  </div>
  <div class="oc-field oc-field--ledger w-6.5" data-module="green">
    <label class="oc-field-label" for="ledger-unit">Unit</label>
    <select class="oc-select" id="ledger-unit"><option>Hour</option><option>Day</option><option>Piece</option></select>
  </div>
  <div class="oc-field oc-field--ledger w-8.5" data-module="green">
    <label class="oc-field-label" for="ledger-price">Price</label>
    <div class="oc-input-group"><span class="oc-input-addon">EUR</span><input class="oc-input" id="ledger-price" inputmode="decimal" value="85.00"></div>
  </div>
  <div class="oc-field oc-field--ledger w-5.5" data-module="green">
    <label class="oc-field-label" for="ledger-vat">VAT</label>
    <select class="oc-select" id="ledger-vat"><option>21%</option><option>6%</option><option>0%</option></select>
  </div>
</div>
<!-- On a control without a field: .oc-input--ledger, .oc-select--ledger, .oc-textarea--ledger, .oc-input-group--ledger -->
```

React:

```tsx
import { useState } from "react";
import { FormField, Input, InputGroup, Select } from "@birdycom/omniaui-react";

export function InvoiceLineFields() {
  const [line, setLine] = useState({ code: "A-1001", description: "Consulting, November", qty: "12", unit: "Hour", price: "85.00", vat: "21%" });
  const set = (key: keyof typeof line) => (e: { target: { value: string } }) => setLine({ ...line, [key]: e.target.value });
  return (
    <div className="flex flex-wrap gap-2 w-full">
      <FormField label="Code" variant="ledger" module="green" className="inline-size-7">
        <Input value={line.code} onChange={set("code")} />
      </FormField>
      <FormField label="Description" variant="ledger" module="green" className="grow shrink basis-12">
        <Input value={line.description} onChange={set("description")} />
      </FormField>
      <FormField label="Qty" variant="ledger" module="green" className="inline-size-5">
        <Input inputMode="decimal" value={line.qty} onChange={set("qty")} />
      </FormField>
      <FormField label="Unit" variant="ledger" module="green" className="w-6.5">
        <Select options={["Hour", "Day", "Piece"]} value={line.unit} onChange={set("unit")} />
      </FormField>
      <FormField label="Price" variant="ledger" module="green" htmlFor="line-price" className="w-8.5">
        <InputGroup prefix="EUR">
          <Input id="line-price" inputMode="decimal" value={line.price} onChange={set("price")} />
        </InputGroup>
      </FormField>
      <FormField label="VAT" variant="ledger" module="green" className="w-5.5">
        <Select options={["21%", "6%", "0%"]} value={line.vat} onChange={set("vat")} />
      </FormField>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { reactive } from 'vue'
import { OcFormField, OcInput, OcInputGroup, OcSelect } from '@birdycom/omniaui-vue'

const line = reactive({ code: 'A-1001', description: 'Consulting, November', qty: '12', unit: 'Hour', price: '85.00', vat: '21%' })
</script>

<template>
  <div class="flex flex-wrap gap-2 w-full">
    <OcFormField label="Code" variant="ledger" module="green" class="inline-size-7" v-slot="f">
      <OcInput :id="f.id" v-model="line.code" />
    </OcFormField>
    <OcFormField label="Description" variant="ledger" module="green" class="grow shrink basis-12" v-slot="f">
      <OcInput :id="f.id" v-model="line.description" />
    </OcFormField>
    <OcFormField label="Qty" variant="ledger" module="green" class="inline-size-5" v-slot="f">
      <OcInput :id="f.id" v-model="line.qty" inputmode="decimal" />
    </OcFormField>
    <OcFormField label="Unit" variant="ledger" module="green" class="w-6.5" v-slot="f">
      <OcSelect :id="f.id" v-model="line.unit" :options="['Hour', 'Day', 'Piece']" />
    </OcFormField>
    <OcFormField label="Price" variant="ledger" module="green" class="w-8.5" v-slot="f">
      <OcInputGroup prefix="EUR"><OcInput :id="f.id" v-model="line.price" inputmode="decimal" /></OcInputGroup>
    </OcFormField>
    <OcFormField label="VAT" variant="ledger" module="green" class="w-5.5" v-slot="f">
      <OcSelect :id="f.id" v-model="line.vat" :options="['21%', '6%', '0%']" />
    </OcFormField>
  </div>
</template>
```

Blade:

```blade
<div class="flex flex-wrap gap-2 w-full">
    <x-oc::form-field label="Code" for="code" variant="ledger" module="green" class="inline-size-7">
        <x-oc::input id="code" name="code" value="A-1001" />
    </x-oc::form-field>
    <x-oc::form-field label="Description" for="description" variant="ledger" module="green" class="grow shrink basis-12">
        <x-oc::input id="description" name="description" value="Consulting, November" />
    </x-oc::form-field>
    <x-oc::form-field label="Qty" for="qty" variant="ledger" module="green" class="inline-size-5">
        <x-oc::input id="qty" name="qty" inputmode="decimal" value="12" />
    </x-oc::form-field>
    <x-oc::form-field label="Unit" for="unit" variant="ledger" module="green" class="w-6.5">
        <x-oc::select id="unit" name="unit" value="hour" :options="['hour' => 'Hour', 'day' => 'Day', 'piece' => 'Piece']" />
    </x-oc::form-field>
    <x-oc::form-field label="Price" for="price" variant="ledger" module="green" class="w-8.5">
        <x-oc::input-group id="price" name="price" prefix="EUR" inputmode="decimal" value="85.00" />
    </x-oc::form-field>
    <x-oc::form-field label="VAT" for="vat" variant="ledger" module="green" class="w-5.5">
        <x-oc::select id="vat" name="vat" value="21" :options="['21' => '21%', '6' => '6%', '0' => '0%']" />
    </x-oc::form-field>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class InvoiceLineFields extends Component
{
    public string $code = 'A-1001';

    public string $description = 'Consulting, November';

    public string $qty = '12';

    public string $unit = 'hour';

    public string $price = '85.00';

    public string $vat = '21';

    public function render()
    {
        return view('livewire.invoice-line-fields');
    }
}

{{-- resources/views/livewire/invoice-line-fields.blade.php --}}
<div class="flex flex-wrap gap-2 w-full">
    <x-oc::form-field label="Code" for="code" variant="ledger" module="green" class="inline-size-7">
        <x-oc::wire.input id="code" model="code" blur />
    </x-oc::form-field>
    <x-oc::form-field label="Description" for="description" variant="ledger" module="green" class="grow shrink basis-12">
        <x-oc::wire.input id="description" model="description" blur />
    </x-oc::form-field>
    <x-oc::form-field label="Qty" for="qty" variant="ledger" module="green" class="inline-size-5">
        <x-oc::wire.input id="qty" model="qty" blur inputmode="decimal" />
    </x-oc::form-field>
    <x-oc::form-field label="Unit" for="unit" variant="ledger" module="green" class="w-6.5">
        <x-oc::wire.select id="unit" model="unit" :options="['hour' => 'Hour', 'day' => 'Day', 'piece' => 'Piece']" />
    </x-oc::form-field>
    <x-oc::form-field label="Price" for="price" variant="ledger" module="green" class="w-8.5">
        <x-oc::input-group id="price" wire:model.blur="price" prefix="EUR" inputmode="decimal" />
    </x-oc::form-field>
    <x-oc::form-field label="VAT" for="vat" variant="ledger" module="green" class="w-5.5">
        <x-oc::wire.select id="vat" model="vat" :options="['21' => '21%', '6' => '6%', '0' => '0%']" />
    </x-oc::form-field>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap gap-2 w-full">
      <div class="oc-field oc-field--ledger inline-size-7" data-module="green">
        <label class="oc-field-label" for="ledger-code">Code</label>
        <input class="oc-input" id="ledger-code" value="A-1001">
      </div>
      <div class="oc-field oc-field--ledger grow shrink basis-12" data-module="green">
        <label class="oc-field-label" for="ledger-description">Description</label>
        <input class="oc-input" id="ledger-description" value="Consulting, November">
      </div>
      <div class="oc-field oc-field--ledger inline-size-5" data-module="green">
        <label class="oc-field-label" for="ledger-qty">Qty</label>
        <input class="oc-input" id="ledger-qty" inputmode="decimal" value="12">
      </div>
      <div class="oc-field oc-field--ledger w-6.5" data-module="green">
        <label class="oc-field-label" for="ledger-unit">Unit</label>
        <select class="oc-select" id="ledger-unit"><option>Hour</option><option>Day</option><option>Piece</option></select>
      </div>
      <div class="oc-field oc-field--ledger w-8.5" data-module="green">
        <label class="oc-field-label" for="ledger-price">Price</label>
        <div class="oc-input-group"><span class="oc-input-addon">EUR</span><input class="oc-input" id="ledger-price" inputmode="decimal" value="85.00"></div>
      </div>
      <div class="oc-field oc-field--ledger w-5.5" data-module="green">
        <label class="oc-field-label" for="ledger-vat">VAT</label>
        <select class="oc-select" id="ledger-vat"><option>21%</option><option>6%</option><option>0%</option></select>
      </div>
    </div>
    <!-- On a control without a field: .oc-input--ledger, .oc-select--ledger, .oc-textarea--ledger, .oc-input-group--ledger -->
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css` and `components-extra.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-field` | Wrapper: label, control and message stacked. `--horizontal` puts the label beside the control. |
| `.oc-field-label` | The label. |
| `.oc-field-description` / `.oc-field-error` | Help text / error message under the control. |
| `.oc-input` | Text input; also on `<textarea>`. |
| `.oc-select` | Native select. |
| `.oc-checkbox` / `.oc-radio` | Checkbox and radio in the theme colors. |
| `.oc-switch` + `.oc-switch-track` | A checkbox drawn as an on/off switch. |
| `.oc-input-group` + `.oc-input-addon` | Input with a prefix or suffix. |
| `aria-invalid="true"` | Error color on the control. |
| `.oc-form` | The fields of a form in one grid with one gap (`--oc-form-gap`, 1.1rem). `aria-busy="true"` dims the submit button while it sends. |
| `.oc-form--filled` | Fields with a fill, the strong border, more room and a 3px focus ring: sets the field tokens below. |
| `--oc-input-bg`, `--oc-input-border`, `--oc-input-padding`, `--oc-input-radius`, `--oc-input-size` | Field tokens of `.oc-input` and `.oc-select`; a theme or a form variant sets them. |
| `--oc-ring-width` / `--oc-ring-alpha` | Focus ring around a field: width (2px) and strength of `--oc-ring` (25%). |
| `.oc-textarea` | Textarea that only grows downwards; `--oc-textarea-min` is its minimum height (80px, 9rem in a filled form). |
| `.oc-field-label__hint` | Muted, normal weight addition in a label: _(optional)_. |
| `.oc-form-actions` + `.oc-form-note` | Submit button with a short note next to it (privacy); the note wraps under the button on a narrow form. |
| `.oc-field-label-row` + `.oc-field-label-trailing` | Label with content at the end of its row: a counter, a link (0.17.0). |
| `.oc-field-required` | Mark after the label of a required field (`aria-hidden`; the control has `required` + `aria-required`) (0.17.0). |
| `.oc-field-tooltip` | Info button after the label inside an `.oc-tooltip`; the text is also in a visually hidden span the button points to with `aria-describedby` (0.17.0). |
| `[data-error-key]` | Key of the field in the error bag; the message gets the id `<key>-error` (0.17.0). |
| `data-oc-mask` / `data-oc-validate` / `data-oc-validation-message` | `oc-input-mask.js`: format while typing (`iban`, `bic`, `vat`, `phone` or a pattern with `9`, `A`, `*`) and check on blur (`iban`, `bic`, `vat`, `email`, `phone`); writes the message into the field and fires `oc-input-validate` `{ valid, value, type }` (0.17.0). |
| `.oc-field--ledger`, `.oc-input--ledger`, `.oc-select--ledger`, `.oc-textarea--ledger`, `.oc-input-group--ledger` | Compact ledger look: 2rem high (`--oc-ledger-height`), tabular figures, tinted fill, small muted label; focus in `--oc-module` with the theme ring as fallback (0.17.0). |
| `.oc-honeypot` | A field for bots, off screen for people (not `display:none`). Give it `aria-hidden="true"`, the input `tabindex="-1"`. |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`display`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 7 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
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
