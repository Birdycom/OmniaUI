# Form section

Source: https://omniaui.eu/ui/components/form-section (version 0.19.10)

A long form in named parts that open and close. Native `<details>`: sections with the same `name` keep one open at a time. A section with an invalid field gets a red edge, also while it is closed, so an error is never hidden. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/form-section.html`.

### Contact form

#### Form section

HTML:

```html
<form class="inline-size-cap-44" onsubmit="event.preventDefault()">
<details class="oc-form-section" name="contact" open>
  <summary class="oc-form-section__summary">
    <span class="oc-form-section__icon"><iconify-icon icon="mdi:card-account-details-outline" aria-hidden="true"></iconify-icon></span>
    <span class="oc-form-section__heading"><span class="oc-form-section__title">General</span><span class="oc-form-section__hint">Name, VAT number and type</span></span>
    <span class="oc-form-section__status"><span class="oc-badge oc-badge--success">Complete</span></span>
  </summary>
  <div class="oc-form-section__body">
    <div class="oc-field"><label class="oc-field-label" for="fs-name">Name</label><input class="oc-input" id="fs-name" type="text" value="Company 1"></div>
    <div class="oc-field"><label class="oc-field-label" for="fs-vat">VAT number</label><input class="oc-input" id="fs-vat" type="text" value="BE0000.000.001"></div>
    <div class="oc-field"><label class="oc-field-label" for="fs-type">Type</label><input class="oc-input" id="fs-type" type="text" value="Company"></div>
  </div>
</details>
<details class="oc-form-section" name="contact">
  <summary class="oc-form-section__summary">
    <span class="oc-form-section__icon"><iconify-icon icon="mdi:map-marker-outline" aria-hidden="true"></iconify-icon></span>
    <span class="oc-form-section__heading"><span class="oc-form-section__title">Address</span><span class="oc-form-section__hint">Invoice and delivery address</span></span>
    <span class="oc-form-section__status"></span>
  </summary>
  <div class="oc-form-section__body">
    <div class="oc-field oc-form-section__wide"><label class="oc-field-label" for="fs-street">Street and number</label><input class="oc-input" id="fs-street" type="text" value="Company address 1"></div>
    <div class="oc-field"><label class="oc-field-label" for="fs-zip">Postal code</label><input class="oc-input" id="fs-zip" type="text" value="1000"></div>
    <div class="oc-field"><label class="oc-field-label" for="fs-city">City</label><input class="oc-input" id="fs-city" type="text" value="City 1"></div>
  </div>
</details>
<details class="oc-form-section" name="contact">
  <summary class="oc-form-section__summary">
    <span class="oc-form-section__icon"><iconify-icon icon="mdi:email-outline" aria-hidden="true"></iconify-icon></span>
    <span class="oc-form-section__heading"><span class="oc-form-section__title">Contact</span><span class="oc-form-section__hint">E-mail is not complete</span></span>
    <span class="oc-form-section__status"><span class="oc-badge oc-badge--destructive">1 error</span></span>
  </summary>
  <div class="oc-form-section__body">
    <div class="oc-field"><label class="oc-field-label" for="fs-mail">E-mail</label><input class="oc-input" id="fs-mail" type="email" value="info@company1" required aria-invalid="true" aria-describedby="fs-mail-error"><p class="oc-field-error" id="fs-mail-error">Add the domain ending, like info@company1.example.</p></div>
    <div class="oc-field"><label class="oc-field-label" for="fs-phone">Phone</label><input class="oc-input" id="fs-phone" type="tel" value="+32 012 34 56 71"></div>
  </div>
</details>
</form>
```

React:

```tsx
<form className="inline-size-cap-44" onSubmit={(e) => e.preventDefault()}>
  <FormSection name="contact" open title="General" hint="Name, VAT number and type"
    icon={<Webicon name="mdi:card-account-details-outline" />} status={<Badge variant="success">Complete</Badge>}>
    <FormField label="Name"><Input defaultValue="Company 1" /></FormField>
    <FormField label="VAT number"><Input defaultValue="BE0000.000.001" /></FormField>
    <FormField label="Type"><Input defaultValue="Company" /></FormField>
  </FormSection>
  <FormSection name="contact" title="Address" hint="Invoice and delivery address" icon={<Webicon name="mdi:map-marker-outline" />}>
    <FormField label="Street and number" className="oc-form-section__wide"><Input defaultValue="Company address 1" /></FormField>
    <FormField label="Postal code"><Input defaultValue="1000" /></FormField>
    <FormField label="City"><Input defaultValue="City 1" /></FormField>
  </FormSection>
  <FormSection name="contact" title="Contact" hint="E-mail is not complete"
    icon={<Webicon name="mdi:email-outline" />} status={<Badge variant="destructive">1 error</Badge>}>
    <FormField label="E-mail" error="Enter a full e-mail address, e.g. info@company1.example.">
      <Input type="email" defaultValue="info@company1" required />
    </FormField>
    <FormField label="Phone"><Input type="tel" defaultValue="+32 012 34 56 71" /></FormField>
  </FormSection>
</form>
```

Vue:

```vue
<form class="inline-size-cap-44" @submit.prevent>
  <OcFormSection name="contact" open title="General" hint="Name, VAT number and type">
    <template #icon><OcWebicon name="mdi:card-account-details-outline" /></template>
    <template #status><OcBadge variant="success">Complete</OcBadge></template>
    <OcFormField label="Name" v-slot="f"><OcInput :id="f.id" model-value="Company 1" /></OcFormField>
    <OcFormField label="VAT number" v-slot="f"><OcInput :id="f.id" model-value="BE0000.000.001" /></OcFormField>
    <OcFormField label="Type" v-slot="f"><OcInput :id="f.id" model-value="Company" /></OcFormField>
  </OcFormSection>
  <OcFormSection name="contact" title="Address" hint="Invoice and delivery address">
    <template #icon><OcWebicon name="mdi:map-marker-outline" /></template>
    <OcFormField label="Street and number" class="oc-form-section__wide" v-slot="f"><OcInput :id="f.id" model-value="Company address 1" /></OcFormField>
    <OcFormField label="Postal code" v-slot="f"><OcInput :id="f.id" model-value="1000" /></OcFormField>
    <OcFormField label="City" v-slot="f"><OcInput :id="f.id" model-value="City 1" /></OcFormField>
  </OcFormSection>
  <OcFormSection name="contact" title="Contact" hint="E-mail is not complete">
    <template #icon><OcWebicon name="mdi:email-outline" /></template>
    <template #status><OcBadge variant="destructive">1 error</OcBadge></template>
    <OcFormField label="E-mail" error="Enter a full e-mail address, e.g. info@company1.example." v-slot="f">
      <OcInput :id="f.id" type="email" model-value="info@company1" required :error="f.invalid" :aria-describedby="f.describedBy" />
    </OcFormField>
    <OcFormField label="Phone" v-slot="f"><OcInput :id="f.id" type="tel" model-value="+32 012 34 56 71" /></OcFormField>
  </OcFormSection>
</form>
```

Blade:

```blade
<form method="POST" action="{{ route('profile.update') }}" class="inline-size-cap-44">
    @csrf
    <x-oc::form-section name="contact" open title="General" hint="Name, VAT number and type" icon="mdi:card-account-details-outline">
        <x-slot:status><x-oc::badge variant="success">Complete</x-oc::badge></x-slot:status>
        <x-oc::form-field label="Name" for="fs-name" name="name"><x-oc::input id="fs-name" name="name" value="Company 1" /></x-oc::form-field>
        <x-oc::form-field label="VAT number" for="fs-vat" name="vat"><x-oc::input id="fs-vat" name="vat" value="BE0000.000.001" /></x-oc::form-field>
        <x-oc::form-field label="Type" for="fs-type" name="type"><x-oc::input id="fs-type" name="type" value="Company" /></x-oc::form-field>
    </x-oc::form-section>
    <x-oc::form-section name="contact" title="Address" hint="Invoice and delivery address" icon="mdi:map-marker-outline">
        <x-oc::form-field label="Street and number" for="fs-street" name="street" class="oc-form-section__wide"><x-oc::input id="fs-street" name="street" value="Company address 1" /></x-oc::form-field>
        <x-oc::form-field label="Postal code" for="fs-zip" name="zip"><x-oc::input id="fs-zip" name="zip" value="1000" /></x-oc::form-field>
        <x-oc::form-field label="City" for="fs-city" name="city"><x-oc::input id="fs-city" name="city" value="City 1" /></x-oc::form-field>
    </x-oc::form-section>
    <x-oc::form-section name="contact" title="Contact" hint="E-mail is not complete" icon="mdi:email-outline">
        <x-slot:status><x-oc::badge variant="destructive">1 error</x-oc::badge></x-slot:status>
        <x-oc::form-field label="E-mail" for="fs-mail" name="email" error="Enter a full e-mail address, e.g. info@company1.example.">
            <x-oc::input id="fs-mail" name="email" type="email" value="info@company1" required :error="true" aria-describedby="fs-mail-error" />
        </x-oc::form-field>
        <x-oc::form-field label="Phone" for="fs-phone" name="phone"><x-oc::input id="fs-phone" name="phone" type="tel" value="+32 012 34 56 71" /></x-oc::form-field>
    </x-oc::form-section>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CompanyForm extends Component
{
    public string $name = 'Company 1';

    public string $vat = 'BE0000.000.001';

    public string $type = 'Company';

    public string $street = 'Company address 1';

    public string $zip = '1000';

    public string $city = 'City 1';

    public string $email = 'info@company1';

    public string $phone = '+32 012 34 56 71';

    /** @var array<string, list<string>> section => fields */
    public array $sections = [
        'general' => ['name', 'vat', 'type'],
        'address' => ['street', 'zip', 'city'],
        'contact' => ['email', 'phone'],
    ];

    protected function rules(): array
    {
        return [
            'name' => 'required', 'vat' => 'required', 'type' => 'required',
            'street' => 'required', 'zip' => 'required', 'city' => 'required',
            'email' => 'required|email:filter', 'phone' => 'nullable',
        ];
    }

    public function issues(string $section): int
    {
        return collect($this->sections[$section])->filter(fn ($field) => $this->getErrorBag()->has($field))->count();
    }

    public function save(): void
    {
        $this->validate();
    }

    public function render()
    {
        return view('livewire.company-form');
    }
}

{{-- resources/views/livewire/company-form.blade.php --}}
<form wire:submit="save" class="inline-size-cap-44">
    @foreach (['general' => ['General', 'Name, VAT number and type', 'mdi:card-account-details-outline'], 'address' => ['Address', 'Invoice and delivery address', 'mdi:map-marker-outline'], 'contact' => ['Contact', 'E-mail and phone', 'mdi:email-outline']] as $key => [$title, $hint, $icon])
        <x-oc::form-section name="contact" :open="$loop->first" :title="$title" :hint="$hint" :icon="$icon"
            :invalid="$this->issues($key) ? 'error' : null" :issues="$this->issues($key) ?: null" wire:key="section-{{ $key }}">
            @foreach ($sections[$key] as $field)
                <x-oc::form-field :label="ucfirst($field)" :for="'fs-'.$field" :name="$field" @class(['oc-form-section__wide' => $field === 'street'])>
                    <x-oc::wire.input :id="'fs-'.$field" :model="$field" blur />
                </x-oc::form-field>
            @endforeach
        </x-oc::form-section>
    @endforeach
    <x-oc::button type="submit">Save</x-oc::button>
</form>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:card-account-details-outline mdi:email-outline mdi:map-marker-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <form class="inline-size-cap-44" onsubmit="event.preventDefault()">
    <details class="oc-form-section" name="contact" open>
      <summary class="oc-form-section__summary">
        <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:card-account-details-outline")}</span>
        <span class="oc-form-section__heading"><span class="oc-form-section__title">General</span><span class="oc-form-section__hint">Name, VAT number and type</span></span>
        <span class="oc-form-section__status"><span class="oc-badge oc-badge--success">Complete</span></span>
      </summary>
      <div class="oc-form-section__body">
        <div class="oc-field"><label class="oc-field-label" for="fs-name">Name</label><input class="oc-input" id="fs-name" type="text" value="Company 1"></div>
        <div class="oc-field"><label class="oc-field-label" for="fs-vat">VAT number</label><input class="oc-input" id="fs-vat" type="text" value="BE0000.000.001"></div>
        <div class="oc-field"><label class="oc-field-label" for="fs-type">Type</label><input class="oc-input" id="fs-type" type="text" value="Company"></div>
      </div>
    </details>
    <details class="oc-form-section" name="contact">
      <summary class="oc-form-section__summary">
        <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:map-marker-outline")}</span>
        <span class="oc-form-section__heading"><span class="oc-form-section__title">Address</span><span class="oc-form-section__hint">Invoice and delivery address</span></span>
        <span class="oc-form-section__status"></span>
      </summary>
      <div class="oc-form-section__body">
        <div class="oc-field oc-form-section__wide"><label class="oc-field-label" for="fs-street">Street and number</label><input class="oc-input" id="fs-street" type="text" value="Company address 1"></div>
        <div class="oc-field"><label class="oc-field-label" for="fs-zip">Postal code</label><input class="oc-input" id="fs-zip" type="text" value="1000"></div>
        <div class="oc-field"><label class="oc-field-label" for="fs-city">City</label><input class="oc-input" id="fs-city" type="text" value="City 1"></div>
      </div>
    </details>
    <details class="oc-form-section" name="contact">
      <summary class="oc-form-section__summary">
        <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:email-outline")}</span>
        <span class="oc-form-section__heading"><span class="oc-form-section__title">Contact</span><span class="oc-form-section__hint">E-mail is not complete</span></span>
        <span class="oc-form-section__status"><span class="oc-badge oc-badge--destructive">1 error</span></span>
      </summary>
      <div class="oc-form-section__body">
        <div class="oc-field"><label class="oc-field-label" for="fs-mail">E-mail</label><input class="oc-input" id="fs-mail" type="email" value="info@company1" required aria-invalid="true" aria-describedby="fs-mail-error"><p class="oc-field-error" id="fs-mail-error">Add the domain ending, like info@company1.example.</p></div>
        <div class="oc-field"><label class="oc-field-label" for="fs-phone">Phone</label><input class="oc-input" id="fs-phone" type="tel" value="+32 012 34 56 71"></div>
      </div>
    </details>
    </form>
    """
}
```

### Errors and warnings from your own checks

The red edge above comes from the browser (`:user-invalid`, `aria-invalid`). When your app checks more (a step without a location, a photo that is too big), set `data-issue="error"` or `"warning"` on the section: the edge and the icon take that color, also while the section is closed, so a problem is never hidden. `.oc-form-section__count` puts the number in the header. React and Vue: `invalid` and `issues`; Blade: `invalid` and `:issues`. `data-issue` also works on `.oc-card`.

#### Form section - errors and warnings

HTML:

```html
<div class="inline-size-cap-44">
<details class="oc-form-section" name="step" data-issue="error">
  <summary class="oc-form-section__summary">
    <span class="oc-form-section__icon"><iconify-icon icon="mdi:map-marker-outline" aria-hidden="true"></iconify-icon></span>
    <span class="oc-form-section__heading"><span class="oc-form-section__title">Location</span><span class="oc-form-section__hint">Where the step starts</span></span>
    <span class="oc-form-section__status"><span class="oc-form-section__count" role="img" aria-label="2 errors">2</span></span>
  </summary>
  <div class="oc-form-section__body">
    <div class="oc-field"><label class="oc-field-label" for="fs-lat">Latitude</label><input class="oc-input" id="fs-lat" type="text" value="" aria-invalid="true"></div>
    <div class="oc-field"><label class="oc-field-label" for="fs-lng">Longitude</label><input class="oc-input" id="fs-lng" type="text" value="" aria-invalid="true"></div>
  </div>
</details>
<details class="oc-form-section" name="step" data-issue="warning">
  <summary class="oc-form-section__summary">
    <span class="oc-form-section__icon"><iconify-icon icon="mdi:image-outline" aria-hidden="true"></iconify-icon></span>
    <span class="oc-form-section__heading"><span class="oc-form-section__title">Photo</span><span class="oc-form-section__hint">Shown when the step opens</span></span>
    <span class="oc-form-section__status"><span class="oc-form-section__count" role="img" aria-label="1 warning">1</span></span>
  </summary>
  <div class="oc-form-section__body">
    <p class="oc-form-section__wide m-0">The photo is wider than 4000 pixels; it will be made smaller when you save.</p>
  </div>
</details>
<details class="oc-form-section" name="step">
  <summary class="oc-form-section__summary">
    <span class="oc-form-section__icon"><iconify-icon icon="mdi:text" aria-hidden="true"></iconify-icon></span>
    <span class="oc-form-section__heading"><span class="oc-form-section__title">Text</span><span class="oc-form-section__hint">Title and description</span></span>
    <span class="oc-form-section__status"><span class="oc-badge oc-badge--success">Complete</span></span>
  </summary>
  <div class="oc-form-section__body">
    <div class="oc-field"><label class="oc-field-label" for="fs-title">Title</label><input class="oc-input" id="fs-title" type="text" value="Step 1"></div>
  </div>
</details>
</div>
```

React:

```tsx
<FormSection name="step" title="Location" hint="Where the step starts" icon={<Webicon name="mdi:map-marker-outline" />} invalid="error" issues={2}>
  {/* fields */}
</FormSection>
<FormSection name="step" title="Photo" invalid="warning" issues={1}>…</FormSection>
```

Vue:

```vue
<OcFormSection name="step" title="Location" hint="Where the step starts" invalid="error" :issues="2">
  <template #icon><OcWebicon name="mdi:map-marker-outline" /></template>
  <!-- fields -->
</OcFormSection>
```

Blade:

```blade
<x-oc::form-section name="step" title="Location" hint="Where the step starts" icon="mdi:map-marker-outline" invalid="error" :issues="2">
    {{-- fields --}}
</x-oc::form-section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StepForm extends Component
{
    public string $latitude = '';

    public string $longitude = '';

    public int $photoWidth = 4800;

    public string $title = 'Step 1';

    public function mount(): void
    {
        $this->check();
    }

    public function check(): void
    {
        $this->resetErrorBag();
        $this->validate(['latitude' => 'required|numeric', 'longitude' => 'required|numeric'], [], ['latitude' => 'Latitude', 'longitude' => 'Longitude']);
    }

    public function render()
    {
        return view('livewire.step-form');
    }
}

{{-- resources/views/livewire/step-form.blade.php --}}
<div class="inline-size-cap-44">
    @php($locationErrors = collect(['latitude', 'longitude'])->filter(fn ($f) => $errors->has($f))->count())
    <x-oc::form-section name="step" title="Location" hint="Where the step starts" icon="mdi:map-marker-outline"
        :invalid="$locationErrors ? 'error' : null" :issues="$locationErrors ?: null">
        <x-oc::form-field label="Latitude" for="fs-lat" name="latitude"><x-oc::wire.input id="fs-lat" model="latitude" blur /></x-oc::form-field>
        <x-oc::form-field label="Longitude" for="fs-lng" name="longitude"><x-oc::wire.input id="fs-lng" model="longitude" blur /></x-oc::form-field>
    </x-oc::form-section>
    <x-oc::form-section name="step" title="Photo" hint="Shown when the step opens" icon="mdi:image-outline"
        :invalid="$photoWidth > 4000 ? 'warning' : null" :issues="$photoWidth > 4000 ? 1 : null">
        <p class="oc-form-section__wide m-0">The photo is wider than 4000 pixels; it will be made smaller when you save.</p>
    </x-oc::form-section>
    <x-oc::form-section name="step" title="Text" hint="Title and description" icon="mdi:text">
        <x-slot:status><x-oc::badge variant="success">Complete</x-oc::badge></x-slot:status>
        <x-oc::form-field label="Title" for="fs-title" name="title"><x-oc::wire.input id="fs-title" model="title" blur /></x-oc::form-field>
    </x-oc::form-section>
    <x-oc::button variant="outline" wire:click="check">Check the step</x-oc::button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:image-outline mdi:map-marker-outline mdi:text --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="inline-size-cap-44">
    <details class="oc-form-section" name="step" data-issue="error">
      <summary class="oc-form-section__summary">
        <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:map-marker-outline")}</span>
        <span class="oc-form-section__heading"><span class="oc-form-section__title">Location</span><span class="oc-form-section__hint">Where the step starts</span></span>
        <span class="oc-form-section__status"><span class="oc-form-section__count" role="img" aria-label="2 errors">2</span></span>
      </summary>
      <div class="oc-form-section__body">
        <div class="oc-field"><label class="oc-field-label" for="fs-lat">Latitude</label><input class="oc-input" id="fs-lat" type="text" value="" aria-invalid="true"></div>
        <div class="oc-field"><label class="oc-field-label" for="fs-lng">Longitude</label><input class="oc-input" id="fs-lng" type="text" value="" aria-invalid="true"></div>
      </div>
    </details>
    <details class="oc-form-section" name="step" data-issue="warning">
      <summary class="oc-form-section__summary">
        <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:image-outline")}</span>
        <span class="oc-form-section__heading"><span class="oc-form-section__title">Photo</span><span class="oc-form-section__hint">Shown when the step opens</span></span>
        <span class="oc-form-section__status"><span class="oc-form-section__count" role="img" aria-label="1 warning">1</span></span>
      </summary>
      <div class="oc-form-section__body">
        <p class="oc-form-section__wide m-0">The photo is wider than 4000 pixels; it will be made smaller when you save.</p>
      </div>
    </details>
    <details class="oc-form-section" name="step">
      <summary class="oc-form-section__summary">
        <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:text")}</span>
        <span class="oc-form-section__heading"><span class="oc-form-section__title">Text</span><span class="oc-form-section__hint">Title and description</span></span>
        <span class="oc-form-section__status"><span class="oc-badge oc-badge--success">Complete</span></span>
      </summary>
      <div class="oc-form-section__body">
        <div class="oc-field"><label class="oc-field-label" for="fs-title">Title</label><input class="oc-input" id="fs-title" type="text" value="Step 1"></div>
      </div>
    </details>
    </div>
    """
}
```

### Dense and open from the start

`dense` (`.oc-form-section--dense`) makes the header, icon and body smaller, for a long form in a side sheet or a panel. React and Vue: `defaultOpen` opens a section on the first render and leaves it to the visitor after that; Blade: `open`.

#### Form section - dense

HTML:

```html
<div class="inline-size-cap-36">
<details class="oc-form-section oc-form-section--dense" open>
  <summary class="oc-form-section__summary">
    <span class="oc-form-section__icon"><iconify-icon icon="mdi:map-marker-outline" aria-hidden="true"></iconify-icon></span>
    <span class="oc-form-section__heading"><span class="oc-form-section__title">Address</span><span class="oc-form-section__hint">Where we deliver</span></span>
    <span class="oc-form-section__status"></span>
  </summary>
  <div class="oc-form-section__body">
    <div class="oc-field"><label class="oc-field-label" for="fs-dense-street">Street</label><input class="oc-input" id="fs-dense-street" type="text" value="Main street 1"></div>
    <div class="oc-field"><label class="oc-field-label" for="fs-dense-city">City</label><input class="oc-input" id="fs-dense-city" type="text" value="City 1"></div>
  </div>
</details>
<details class="oc-form-section oc-form-section--dense">
  <summary class="oc-form-section__summary">
    <span class="oc-form-section__icon"><iconify-icon icon="mdi:phone-outline" aria-hidden="true"></iconify-icon></span>
    <span class="oc-form-section__heading"><span class="oc-form-section__title">Contact</span><span class="oc-form-section__hint">Phone and e-mail</span></span>
    <span class="oc-form-section__status"></span>
  </summary>
  <div class="oc-form-section__body">
    <div class="oc-field"><label class="oc-field-label" for="fs-dense-mail">E-mail</label><input class="oc-input" id="fs-dense-mail" type="email" value="info@company1.example"></div>
  </div>
</details>
</div>
```

React:

```tsx
import { FormField, FormSection, Input, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="inline-size-cap-36">
      <FormSection title="Address" hint="Where we deliver" icon={<Webicon name="mdi:map-marker-outline" />} dense defaultOpen>
        <FormField label="Street"><Input defaultValue="Main street 1" /></FormField>
        <FormField label="City"><Input defaultValue="City 1" /></FormField>
      </FormSection>
      <FormSection title="Contact" hint="Phone and e-mail" icon={<Webicon name="mdi:phone-outline" />} dense>
        <FormField label="E-mail"><Input type="email" defaultValue="info@company1.example" /></FormField>
      </FormSection>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcFormField, OcFormSection, OcInput, OcWebicon } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcFormSection title="Address" hint="Where we deliver" dense default-open>
    <template #icon><OcWebicon name="mdi:map-marker-outline" /></template>
    <OcFormField label="Street"><OcInput model-value="Main street 1" /></OcFormField>
    <OcFormField label="City"><OcInput model-value="City 1" /></OcFormField>
  </OcFormSection>
  <OcFormSection title="Contact" hint="Phone and e-mail" dense>
    <template #icon><OcWebicon name="mdi:phone-outline" /></template>
    <OcFormField label="E-mail"><OcInput type="email" model-value="info@company1.example" /></OcFormField>
  </OcFormSection>
</template>
```

Blade:

```blade
<x-oc::form-section title="Address" hint="Where we deliver" icon="mdi:map-marker-outline" dense open>
    <x-oc::form-field label="Street" for="street"><x-oc::input id="street" name="street" value="Main street 1" /></x-oc::form-field>
    <x-oc::form-field label="City" for="city"><x-oc::input id="city" name="city" value="City 1" /></x-oc::form-field>
</x-oc::form-section>
<x-oc::form-section title="Contact" hint="Phone and e-mail" icon="mdi:phone-outline" dense>
    <x-oc::form-field label="E-mail" for="mail"><x-oc::input id="mail" name="email" type="email" value="info@company1.example" /></x-oc::form-field>
</x-oc::form-section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CustomerSheet extends Component
{
    public function render()
    {
        return view('livewire.customer-sheet');
    }
}

{{-- resources/views/livewire/customer-sheet.blade.php --}}
<div>
    <x-oc::form-section title="Address" hint="Where we deliver" icon="mdi:map-marker-outline" dense open>
        <x-oc::form-field label="Street" for="street"><x-oc::input id="street" name="street" value="Main street 1" /></x-oc::form-field>
        <x-oc::form-field label="City" for="city"><x-oc::input id="city" name="city" value="City 1" /></x-oc::form-field>
    </x-oc::form-section>
    <x-oc::form-section title="Contact" hint="Phone and e-mail" icon="mdi:phone-outline" dense>
        <x-oc::form-field label="E-mail" for="mail"><x-oc::input id="mail" name="email" type="email" value="info@company1.example" /></x-oc::form-field>
    </x-oc::form-section>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:map-marker-outline mdi:phone-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="inline-size-cap-36">
    <details class="oc-form-section oc-form-section--dense" open>
      <summary class="oc-form-section__summary">
        <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:map-marker-outline")}</span>
        <span class="oc-form-section__heading"><span class="oc-form-section__title">Address</span><span class="oc-form-section__hint">Where we deliver</span></span>
        <span class="oc-form-section__status"></span>
      </summary>
      <div class="oc-form-section__body">
        <div class="oc-field"><label class="oc-field-label" for="fs-dense-street">Street</label><input class="oc-input" id="fs-dense-street" type="text" value="Main street 1"></div>
        <div class="oc-field"><label class="oc-field-label" for="fs-dense-city">City</label><input class="oc-input" id="fs-dense-city" type="text" value="City 1"></div>
      </div>
    </details>
    <details class="oc-form-section oc-form-section--dense">
      <summary class="oc-form-section__summary">
        <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:phone-outline")}</span>
        <span class="oc-form-section__heading"><span class="oc-form-section__title">Contact</span><span class="oc-form-section__hint">Phone and e-mail</span></span>
        <span class="oc-form-section__status"></span>
      </summary>
      <div class="oc-form-section__body">
        <div class="oc-field"><label class="oc-field-label" for="fs-dense-mail">E-mail</label><input class="oc-input" id="fs-dense-mail" type="email" value="info@company1.example"></div>
      </div>
    </details>
    </div>
    """
}
```

### Module colour

`module` (`data-module`) gives the icon tile, the focus ring of the fields and a `variant="module"` badge the [module colour](./module-color.md). A section with an error or warning keeps its red or orange tile. Inside a `data-module` wrapper every section follows without the prop.

#### Form section - module colour

HTML:

```html
<div class="inline-size-cap-36">
  <details class="oc-form-section" data-module="teal" open>
    <summary class="oc-form-section__summary">
      <span class="oc-form-section__icon"><iconify-icon icon="mdi:truck-outline" aria-hidden="true"></iconify-icon></span>
      <span class="oc-form-section__heading"><span class="oc-form-section__title">Delivery</span><span class="oc-form-section__hint">Address and date</span></span>
      <span class="oc-form-section__status"><span class="oc-badge oc-badge--module">Planning</span></span>
    </summary>
    <div class="oc-form-section__body">
      <div class="oc-field"><label class="oc-field-label" for="fs-module-street">Street</label><input class="oc-input" id="fs-module-street" type="text" value="Main street 1"></div>
      <div class="oc-field"><label class="oc-field-label" for="fs-module-date">Date</label><input class="oc-input" id="fs-module-date" type="date" value="2026-12-01"></div>
    </div>
  </details>
</div>
```

React:

```tsx
import { Badge, FormField, FormSection, Input, Webicon } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <FormSection title="Delivery" hint="Address and date" module="teal" defaultOpen
      icon={<Webicon name="mdi:truck-outline" />} status={<Badge variant="module">Planning</Badge>}>
      <FormField label="Street"><Input defaultValue="Main street 1" /></FormField>
      <FormField label="Date"><Input type="date" defaultValue="2026-12-01" /></FormField>
    </FormSection>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBadge, OcFormField, OcFormSection, OcInput, OcWebicon } from "@birdycom/omniaui-vue";
</script>

<template>
  <OcFormSection title="Delivery" hint="Address and date" module="teal" default-open>
    <template #icon><OcWebicon name="mdi:truck-outline" /></template>
    <template #status><OcBadge variant="module">Planning</OcBadge></template>
    <OcFormField label="Street"><OcInput model-value="Main street 1" /></OcFormField>
    <OcFormField label="Date"><OcInput type="date" model-value="2026-12-01" /></OcFormField>
  </OcFormSection>
</template>
```

Blade:

```blade
<x-oc::form-section title="Delivery" hint="Address and date" icon="mdi:truck-outline" module="teal" open>
    <x-slot:status><x-oc::badge variant="module">Planning</x-oc::badge></x-slot:status>
    <x-oc::form-field label="Street" for="street"><x-oc::input id="street" name="street" value="Main street 1" /></x-oc::form-field>
    <x-oc::form-field label="Date" for="date"><x-oc::input id="date" name="date" type="date" value="2026-12-01" /></x-oc::form-field>
</x-oc::form-section>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class DeliveryForm extends Component
{
    public string $street = 'Main street 1';

    public string $date = '2026-12-01';

    public function render()
    {
        return view('livewire.delivery-form');
    }
}

{{-- resources/views/livewire/delivery-form.blade.php --}}
<div>
    <x-oc::form-section title="Delivery" hint="Address and date" icon="mdi:truck-outline" module="teal" open>
        <x-slot:status>
            <x-oc::badge variant="module">Planning</x-oc::badge>
        </x-slot:status>
        <x-oc::form-field label="Street" for="street"><x-oc::input id="street" wire:model.blur="street" /></x-oc::form-field>
        <x-oc::form-field label="Date" for="date"><x-oc::input id="date" type="date" wire:model.blur="date" /></x-oc::form-field>
    </x-oc::form-section>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:truck-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="inline-size-cap-36">
      <details class="oc-form-section" data-module="teal" open>
        <summary class="oc-form-section__summary">
          <span class="oc-form-section__icon">${my_app.icons.webicon("mdi:truck-outline")}</span>
          <span class="oc-form-section__heading"><span class="oc-form-section__title">Delivery</span><span class="oc-form-section__hint">Address and date</span></span>
          <span class="oc-form-section__status"><span class="oc-badge oc-badge--module">Planning</span></span>
        </summary>
        <div class="oc-form-section__body">
          <div class="oc-field"><label class="oc-field-label" for="fs-module-street">Street</label><input class="oc-input" id="fs-module-street" type="text" value="Main street 1"></div>
          <div class="oc-field"><label class="oc-field-label" for="fs-module-date">Date</label><input class="oc-input" id="fs-module-date" type="date" value="2026-12-01"></div>
        </div>
      </details>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-form-section` | A `<details>`; same `name` on siblings = one open at a time. |
| `.oc-form-section__summary` | Icon, heading (title + hint), status and a chevron. |
| `.oc-form-section__icon` | The webicon of the section in a tinted square. |
| `.oc-form-section__status` | Free slot: a badge (Complete, 1 error), a count … |
| `[data-issue="error\|warning"]` | Your own check found something: red or orange edge and icon, also while closed (also on `.oc-card`). Prop `invalid`. |
| `.oc-form-section__count` | The number of problems in the header (`role="img"` + `aria-label`). Prop `issues`. |
| `.oc-form-section__body` | The fields in a responsive grid; `.oc-form-section__wide` spans the full row. |
| `.oc-form-section--dense` | Smaller header, icon and body for a panel or side sheet. Prop `dense` (React, Vue, Blade). |
| `open` / `defaultOpen` | Open on the first render; the visitor opens and closes it after that. React and Vue: `defaultOpen`; Blade and Vue: `open`. |
| `:user-invalid / [aria-invalid]` | A field that fails validation after the user touched it colors the section red. |

Try it: open Contact, clear the e-mail field and leave it; the section turns red. No script.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { FormSection } from "@birdycom/omniaui-react";
<FormSection />
<!-- Vue -->
import { OcFormSection } from "@birdycom/omniaui-vue";
<OcFormSection />
<!-- Laravel Blade -->
<x-oc::form-section />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/form-section.json` (also in the npm package).

### React

#### `<FormSection>`

`<details class="oc-form-section">`: icon, title, hint, status; children are the fields (responsive grid).

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `hint` | `ReactNode` |  |
| `icon` | `ReactNode` | Webicon or SVG in the tinted square. |
| `status` | `ReactNode` | Right side of the header: a badge (Complete, 1 error) … |
| `invalid` | `"error" \| "warning"` | Your own check found something: a red ("error") or orange ("warning") edge, also while closed. |
| `issues` | `number` | Number of problems, shown as a small count in the header (with `invalid`). |
| `issuesLabel` | `string` | Accessible text for the count (default "3 errors" / "3 warnings"). |
| `dense` | `boolean` | Tighter header and body (`.oc-form-section--dense`), for long forms in a panel. |
| `defaultOpen` | `boolean` | Open on first render; the visitor opens and closes it after that (use `open` to control it yourself). |
| `module` | `string` | 0.17.0: module colour (`data-module`): blue, green, purple, gold, cyan, pink, red, orange, teal, slate, or your own name. |

Also accepts the attributes of `Omit<DetailsHTMLAttributes<HTMLDetailsElement>, "title">`.

### Vue

#### `<OcFormSection>`

Collapsible form section. Slots: icon, status, default (the fields). Same `name` on siblings = one open at a time. invalid ("error" | "warning"): your own check found something (edge, also while closed); issues: the count in the header. dense: tighter header and body (.oc-form-section--dense). defaultOpen: open on first render (same as `open`). module (0.17.0): data-module (blue, green, purple, gold, cyan, pink, red, orange, teal, slate, or your own name).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `hint` | `string` | — |  |
| `name` | `string` | — |  |
| `open` | `boolean` | `false` |  |
| `invalid` | `'error' \| 'warning'` | — |  |
| `issues` | `number` | — |  |
| `issuesLabel` | `string` | — |  |
| `dense` | `boolean` | — |  |
| `defaultOpen` | `boolean` | — |  |
| `module` | `string` | — |  |

| Slot |
| --- |
| `icon` |
| `status` |
| `default` |

### Blade

#### `<x-oc::form-section>`

| Prop | Default |
| --- | --- |
| `title` | `''` |
| `hint` | `null` |
| `icon` | `null` |
| `name` | `null` |
| `open` | `false` |
| `status` | `null` |
| `invalid` | `null` |
| `issues` | `null` |
| `issuesLabel` | `null` |
| `dense` | `false` |
| `module` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `details name` | ✓ 120 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 106 | ✓ 120 | ✓ 130 | ✓ 17.2 | ✓ 25.0 | ✓ 80 |
| [`::details-content`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::details-content) | ✓ 131 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 116 | ✓ 131 | ✓ 143 | ✓ 18.4 | ✓ 29.0 | ✓ 87 |
| [`interpolate-size`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size) | ✓ 129 | ✓ 129 | ✕ | ✕ | ✓ 115 | ✓ 129 | ✕ | ✕ | ✓ 28.0 | ✓ 86 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- ::details-content, Safari: Does not support chaining pseudo-elements after ::details-content. See bug 283446.
- ::details-content, Safari iOS: Does not support chaining pseudo-elements after ::details-content. See bug 283446.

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
| `packages/ui/src/parts/forms-form-section.css` | Styles |
| `packages/ui/snippets/form-section.html` | Copy-paste markup |
| `packages/react/src/components/FormSection.tsx` / `packages/vue/src/components/OcFormSection.vue` | Wrappers |
| `resources/views/components/form-section.blade.php` | Laravel: `<x-oc::form-section>` |
