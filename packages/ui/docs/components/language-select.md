# Language select

Source: https://omniaui.eu/ui/components/language-select (version 0.19.10)

A compact locale or currency switcher for a site header. It is a native `<select>` in a small pill with a leading icon, so mobile users get the system picker and keyboards work out of the box. Your app listens to `change` (navigate to `/nl/`, set a cookie, or submit the form). [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/language-select.html`.

#### Language and currency

HTML:

```html
<div class="gap-0.5 flex flex-wrap align-items-center">
  <label class="oc-language-select">
    <span class="oc-language-select-icon" aria-hidden="true"><svg data-icon="mdi:web" viewBox="0 0 24 24" fill="currentColor"><path d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2" /></svg></span>
    <select class="oc-language-select-control" name="locale" aria-label="Language">
      <option value="en" selected>English</option>
      <option value="nl">Nederlands</option>
      <option value="fr">Français</option>
      <option value="de">Deutsch</option>
    </select>
  </label>
  <label class="oc-language-select oc-language-select--currency">
    <span class="oc-language-select-icon" aria-hidden="true">€</span>
    <select class="oc-language-select-control" name="currency" aria-label="Currency">
      <option value="EUR" selected>EUR</option>
      <option value="USD">USD</option>
      <option value="GBP">GBP</option>
    </select>
  </label>
</div>
```

React:

```tsx
import { useState } from "react";
import { LanguageSelect } from "@birdycom/omniaui-react";

const languages = [
  { value: "en", label: "English" },
  { value: "nl", label: "Nederlands" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
];
const currencies = [
  { value: "EUR", label: "EUR" },
  { value: "USD", label: "USD" },
  { value: "GBP", label: "GBP" },
];

export function Example() {
  const [locale, setLocale] = useState("en");
  const [currency, setCurrency] = useState("EUR");
  return (
    <div className="gap-0.5 flex flex-wrap align-items-center">
      <LanguageSelect name="locale" options={languages} value={locale} onChange={setLocale} />
      {/* currency: the € symbol in the primary color; pass icon="$" for another symbol */}
      <LanguageSelect currency name="currency" options={currencies} value={currency} onChange={setCurrency} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcLanguageSelect } from "@birdycom/omniaui-vue";

const languages = [
  { value: "en", label: "English" },
  { value: "nl", label: "Nederlands" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
];
const currencies = [
  { value: "EUR", label: "EUR" },
  { value: "USD", label: "USD" },
  { value: "GBP", label: "GBP" },
];
const locale = ref("en");
const currency = ref("EUR");
</script>

<template>
  <div class="gap-0.5 flex flex-wrap align-items-center">
    <OcLanguageSelect v-model="locale" name="locale" :options="languages" />
    <OcLanguageSelect v-model="currency" currency name="currency" :options="currencies" />
  </div>
</template>
```

Blade:

```blade
<div class="gap-0.5 flex flex-wrap align-items-center">
    <x-oc::language-select name="locale" :value="app()->getLocale()" :options="['en' => 'English', 'nl' => 'Nederlands', 'fr' => 'Français', 'de' => 'Deutsch']" />
    <x-oc::language-select currency name="currency" value="EUR" :options="['EUR' => 'EUR', 'USD' => 'USD', 'GBP' => 'GBP']" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ShopSettings extends Component
{
    public string $locale = 'en';

    public string $currency = 'EUR';

    public function updatedLocale(string $value): void
    {
        app()->setLocale($value);
    }

    public function render()
    {
        return view('livewire.shop-settings');
    }
}

{{-- resources/views/livewire/shop-settings.blade.php --}}
<div>
    {{-- attributes such as wire:model go to the select --}}
    <div class="gap-0.5 flex flex-wrap align-items-center">
        <x-oc::language-select wire:model.live="locale" :value="$locale" :options="['en' => 'English', 'nl' => 'Nederlands', 'fr' => 'Français', 'de' => 'Deutsch']" />
        <x-oc::language-select currency wire:model.live="currency" :value="$currency" :options="['EUR' => 'EUR', 'USD' => 'USD', 'GBP' => 'GBP']" />
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.5 flex flex-wrap align-items-center">
      <label class="oc-language-select">
        <span class="oc-language-select-icon" aria-hidden="true"><svg data-icon="mdi:web" viewBox="0 0 24 24" fill="currentColor"><path d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2" /></svg></span>
        <select class="oc-language-select-control" name="locale" aria-label="Language">
          <option value="en" selected>English</option>
          <option value="nl">Nederlands</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
        </select>
      </label>
      <label class="oc-language-select oc-language-select--currency">
        <span class="oc-language-select-icon" aria-hidden="true">€</span>
        <select class="oc-language-select-control" name="currency" aria-label="Currency">
          <option value="EUR" selected>EUR</option>
          <option value="USD">USD</option>
          <option value="GBP">GBP</option>
        </select>
      </label>
    </div>
    """
}
```

### Ghost, in a header bar

`--ghost` removes the frame until hover or focus. Short codes (`EN`, `NL`) keep it small.

#### Language select - ghost

HTML:

```html
<div class="round-theme border border-solid border-border p-inline-1 pv-0.5 flex align-items-center justify-between">
  <strong>Brand</strong>
  <div class="gap-0.5 flex align-items-center">
    <label class="oc-language-select oc-language-select--ghost">
      <span class="oc-language-select-icon" aria-hidden="true"><svg data-icon="mdi:web" viewBox="0 0 24 24" fill="currentColor"><path d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2" /></svg></span>
      <select class="oc-language-select-control" aria-label="Language"><option>EN</option><option selected>NL</option><option>FR</option></select>
    </label>
    <label class="oc-language-select oc-language-select--ghost oc-language-select--currency">
      <span class="oc-language-select-icon" aria-hidden="true">$</span>
      <select class="oc-language-select-control" aria-label="Currency"><option>USD</option><option>EUR</option></select>
    </label>
  </div>
</div>
```

React:

```tsx
import { LanguageSelect } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="round-theme border border-solid border-border p-inline-1 pv-0.5 flex align-items-center justify-between">
      <strong>Brand</strong>
      <div className="gap-0.5 flex align-items-center">
        <LanguageSelect ghost defaultValue="NL" options={["EN", "NL", "FR"].map((l) => ({ value: l, label: l }))} />
        <LanguageSelect ghost currency icon="$" options={["USD", "EUR"].map((c) => ({ value: c, label: c }))} />
      </div>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcLanguageSelect } from "@birdycom/omniaui-vue";

const lang = ref("NL");
const currency = ref("USD");
</script>

<template>
  <div class="round-theme border border-solid border-border p-inline-1 pv-0.5 flex align-items-center justify-between">
    <strong>Brand</strong>
    <div class="gap-0.5 flex align-items-center">
      <OcLanguageSelect v-model="lang" ghost :options="['EN', 'NL', 'FR'].map((l) => ({ value: l, label: l }))" />
      <OcLanguageSelect v-model="currency" ghost currency icon="$" :options="['USD', 'EUR'].map((c) => ({ value: c, label: c }))" />
    </div>
  </div>
</template>
```

Blade:

```blade
<div class="round-theme border border-solid border-border p-inline-1 pv-0.5 flex align-items-center justify-between">
    <strong>Brand</strong>
    <div class="gap-0.5 flex align-items-center">
        <x-oc::language-select ghost value="NL" :options="['EN' => 'EN', 'NL' => 'NL', 'FR' => 'FR']" />
        <x-oc::language-select ghost currency icon="$" :options="['USD' => 'USD', 'EUR' => 'EUR']" />
    </div>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LanguageSelectGhost extends Component
{
    public function render()
    {
        return view('livewire.language-select-ghost');
    }
}

{{-- resources/views/livewire/language-select-ghost.blade.php --}}
<div>
    <div class="round-theme border border-solid border-border p-inline-1 pv-0.5 flex align-items-center justify-between">
        <strong>Brand</strong>
        <div class="gap-0.5 flex align-items-center">
            <x-oc::language-select ghost value="NL" :options="['EN' => 'EN', 'NL' => 'NL', 'FR' => 'FR']" />
            <x-oc::language-select ghost currency icon="$" :options="['USD' => 'USD', 'EUR' => 'EUR']" />
        </div>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="round-theme border border-solid border-border p-inline-1 pv-0.5 flex align-items-center justify-between">
      <strong>Brand</strong>
      <div class="gap-0.5 flex align-items-center">
        <label class="oc-language-select oc-language-select--ghost">
          <span class="oc-language-select-icon" aria-hidden="true"><svg data-icon="mdi:web" viewBox="0 0 24 24" fill="currentColor"><path d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2" /></svg></span>
          <select class="oc-language-select-control" aria-label="Language"><option>EN</option><option selected>NL</option><option>FR</option></select>
        </label>
        <label class="oc-language-select oc-language-select--ghost oc-language-select--currency">
          <span class="oc-language-select-icon" aria-hidden="true">$$</span>
          <select class="oc-language-select-control" aria-label="Currency"><option>USD</option><option>EUR</option></select>
        </label>
      </div>
    </div>
    """
}
```

### Only the code, in a title bar

`--code` shows only the language code (`NL`) in a 34 × 30px button; open, the list shows the full names. The code comes from `data-code` on the label: `oc-form-extras.js` (and the React, Vue and Blade components) keep it in step with the choice, using the option's `data-code` or its value.

#### Language select - code

HTML:

```html
<div class="round-theme border border-solid border-border pv-0.2 flex align-items-center justify-between inline-size-cap-20 pr-0.2 pl-0.7">
  <strong>App 1</strong>
  <label class="oc-language-select oc-language-select--ghost oc-language-select--code" data-code="NL">
    <select class="oc-language-select-control" aria-label="Language">
      <option value="en">English</option>
      <option value="nl" selected>Nederlands</option>
      <option value="fr">Français</option>
      <option value="de">Deutsch</option>
    </select>
  </label>
</div>
```

React:

```tsx
import { LanguageSelect } from "@birdycom/omniaui-react";

const languages = [
  { value: "en", label: "English" },
  { value: "nl", label: "Nederlands" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
];

export function Example() {
  return (
    <div className="round-theme border border-solid border-border pv-0.2 flex align-items-center justify-between inline-size-cap-20 pr-0.2 pl-0.7">
      <strong>App 1</strong>
      {/* closed it shows only the code of the chosen language ("NL") */}
      <LanguageSelect ghost code defaultValue="nl" options={languages} />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcLanguageSelect } from "@birdycom/omniaui-vue";

const languages = [
  { value: "en", label: "English" },
  { value: "nl", label: "Nederlands" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
];
const locale = ref("nl");
</script>

<template>
  <div class="round-theme border border-solid border-border pv-0.2 flex align-items-center justify-between inline-size-cap-20 pr-0.2 pl-0.7">
    <strong>App 1</strong>
    <!-- closed it shows only the code of the chosen language ("NL") -->
    <OcLanguageSelect v-model="locale" ghost code :options="languages" />
  </div>
</template>
```

Blade:

```blade
<div class="round-theme border border-solid border-border pv-0.2 flex align-items-center justify-between inline-size-cap-20 pr-0.2 pl-0.7">
    <strong>App 1</strong>
    {{-- closed it shows only the code of the chosen language ("NL") --}}
    <x-oc::language-select ghost code value="nl" :options="['en' => 'English', 'nl' => 'Nederlands', 'fr' => 'Français', 'de' => 'Deutsch']" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LanguageSelectCode extends Component
{
    public function render()
    {
        return view('livewire.language-select-code');
    }
}

{{-- resources/views/livewire/language-select-code.blade.php --}}
<div>
    <div class="round-theme border border-solid border-border pv-0.2 flex align-items-center justify-between inline-size-cap-20 pr-0.2 pl-0.7">
        <strong>App 1</strong>
        {{-- closed it shows only the code of the chosen language ("NL") --}}
        <x-oc::language-select ghost code value="nl" :options="['en' => 'English', 'nl' => 'Nederlands', 'fr' => 'Français', 'de' => 'Deutsch']" />
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="round-theme border border-solid border-border pv-0.2 flex align-items-center justify-between inline-size-cap-20 pr-0.2 pl-0.7">
      <strong>App 1</strong>
      <label class="oc-language-select oc-language-select--ghost oc-language-select--code" data-code="NL">
        <select class="oc-language-select-control" aria-label="Language">
          <option value="en">English</option>
          <option value="nl" selected>Nederlands</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
        </select>
      </label>
    </div>
    """
}
```

### The open list

In Chrome and Edge (135 and later) the open list of every language select looks like the [OmniaUI dropdown](./dropdown.md): the popover colors, padding, radius and shadow, as wide as the longest language (at least 8rem), a check at the current language, under the field (above it only when it does not fit), and for `--code` aligned to the right of the button. It is still the native `<select>` (`appearance: base-select`), so keyboards, forms and `change` work as before; other browsers show the list of the system.

### Switch to the page in that language

Put `data-oc-language-select` on the label and the address of the same page in each language in the option values; `oc-language-select.js` (`npx omniaui copy-js language-select`) goes there on `change` and keeps the `#section` you were reading (`data-oc-keep-hash="false"` turns that off). A select needs a script to switch pages: put the links in a `<noscript>`, or use the dropdown below, which works without JavaScript.

```html
<label class="oc-language-select" data-oc-language-select>
  <select class="oc-language-select-control" aria-label="Language">
    <option value="/nl/privacy" selected>Nederlands</option>
    <option value="/en/privacy">English</option>
  </select>
</label>
<script type="module" src="/js/oc-language-select.js"></script>
```

### With the OmniaUI dropdown

The pill as a `<button>` opens an [OmniaUI dropdown](./dropdown.md) (`popovertarget` + `.oc-dropdown-menu`), styled like every other menu, without JavaScript. Use links to the translated pages (`hreflang`); `role="menuitemradio"` with `aria-checked="true"` marks the current language.

#### Language select - dropdown

HTML:

```html
<button type="button" class="oc-language-select" popovertarget="oc-language-menu" aria-label="Language: Nederlands">
  <span class="oc-language-select-icon" aria-hidden="true"><svg data-icon="mdi:web" viewBox="0 0 24 24" fill="currentColor"><path d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2"/></svg></span>
  Nederlands
</button>
<div class="oc-dropdown-menu" id="oc-language-menu" popover>
  <div class="oc-dropdown-label">Language</div>
  <a class="oc-dropdown-item" role="menuitemradio" aria-checked="false" href="?lang=en" hreflang="en" lang="en">English</a>
  <a class="oc-dropdown-item" role="menuitemradio" aria-checked="true" href="?lang=nl" hreflang="nl" lang="nl">Nederlands</a>
  <a class="oc-dropdown-item" role="menuitemradio" aria-checked="false" href="?lang=fr" hreflang="fr" lang="fr">Français</a>
  <a class="oc-dropdown-item" role="menuitemradio" aria-checked="false" href="?lang=de" hreflang="de" lang="de">Deutsch</a>
</div>
```

React:

```tsx
import { LanguageMenu } from "@birdycom/omniaui-react";

const languages = [
  { value: "en", label: "English", href: "?lang=en" },
  { value: "nl", label: "Nederlands", href: "?lang=nl" },
  { value: "fr", label: "Français", href: "?lang=fr" },
  { value: "de", label: "Deutsch", href: "?lang=de" },
];

export function Example() {
  // a button that opens a popover menu; with href every item is a link with hreflang
  return <LanguageMenu id="oc-language-menu" options={languages} value="nl" show="name" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcLanguageMenu } from "@birdycom/omniaui-vue";

const languages = [
  { value: "en", label: "English", href: "?lang=en" },
  { value: "nl", label: "Nederlands", href: "?lang=nl" },
  { value: "fr", label: "Français", href: "?lang=fr" },
  { value: "de", label: "Deutsch", href: "?lang=de" },
];
</script>

<template>
  <!-- a button that opens a popover menu; with href every item is a link with hreflang -->
  <OcLanguageMenu :options="languages" model-value="nl" show="name" />
</template>
```

Blade:

```blade
{{-- a button that opens a popover menu; with href every item is a link with hreflang --}}
<x-oc::language-menu id="oc-language-menu" show="name" :value="app()->getLocale()" :options="[
    'en' => ['label' => 'English', 'href' => '?lang=en'],
    'nl' => ['label' => 'Nederlands', 'href' => '?lang=nl'],
    'fr' => ['label' => 'Français', 'href' => '?lang=fr'],
    'de' => ['label' => 'Deutsch', 'href' => '?lang=de'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LanguageSelectDropdown extends Component
{
    public function render()
    {
        return view('livewire.language-select-dropdown');
    }
}

{{-- resources/views/livewire/language-select-dropdown.blade.php --}}
<div>
    {{-- a button that opens a popover menu; with href every item is a link with hreflang --}}
    <x-oc::language-menu id="oc-language-menu" show="name" :value="app()->getLocale()" :options="[
        'en' => ['label' => 'English', 'href' => '?lang=en'],
        'nl' => ['label' => 'Nederlands', 'href' => '?lang=nl'],
        'fr' => ['label' => 'Français', 'href' => '?lang=fr'],
        'de' => ['label' => 'Deutsch', 'href' => '?lang=de'],
    ]" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <button type="button" class="oc-language-select" popovertarget="oc-language-menu" aria-label="Language: Nederlands">
      <span class="oc-language-select-icon" aria-hidden="true"><svg data-icon="mdi:web" viewBox="0 0 24 24" fill="currentColor"><path d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2"/></svg></span>
      Nederlands
    </button>
    <div class="oc-dropdown-menu" id="oc-language-menu" popover>
      <div class="oc-dropdown-label">Language</div>
      <a class="oc-dropdown-item" role="menuitemradio" aria-checked="false" href="?lang=en" hreflang="en" lang="en">English</a>
      <a class="oc-dropdown-item" role="menuitemradio" aria-checked="true" href="?lang=nl" hreflang="nl" lang="nl">Nederlands</a>
      <a class="oc-dropdown-item" role="menuitemradio" aria-checked="false" href="?lang=fr" hreflang="fr" lang="fr">Français</a>
      <a class="oc-dropdown-item" role="menuitemradio" aria-checked="false" href="?lang=de" hreflang="de" lang="de">Deutsch</a>
    </div>
    """
}
```

### Menu with flags

The language menu of an app header: the button shows the flag and the code of the current language, the list shows each language with its flag, its name in that language (`lang="…"`, so screen readers read it right), its code, and a check at the current one (`aria-current="true"`). It is a popover (`popovertarget`), so it opens, closes with Esc or a click outside, and works with the keyboard without any script. On your site each item is a link to the page in that language (`hreflang`); in this demo the items only close the menu. React `LanguageMenu`, Vue `OcLanguageMenu` and Blade `React LanguageMenu and Vue OcLanguageMenu draw the flags as inline SVGlt;x-oc::language-menuReact LanguageMenu and Vue OcLanguageMenu draw the flags as inline SVGgt;` (since v0.17.0) draw the flags as inline SVG (see [Webicon](./webicon.md)), without the Iconify script: `flag:nl-4x3`, `be`, `fr`, `de`, `gb`, `it` and `us` are built in, any other flag you register once with `addWebicons`.

#### Language select - menu with flags

HTML:

```html
<div class="flex justify-between gap-1 w-full round-theme border border-solid border-border ph-0.7 pv-0.5 align-items-center">
  <strong>Company 1</strong>
  <button type="button" class="oc-language-select oc-language-select--ghost" popovertarget="oc-lang-flags" aria-label="Language: Nederlands">
    <span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:nl-4x3" aria-hidden="true"></iconify-icon></span>
    <span class="oc-language-select-code">NL</span>
  </button>
  <div class="oc-dropdown-menu oc-language-menu" id="oc-lang-flags" popover aria-label="Language">
    <a class="oc-dropdown-item" href="/en/" hreflang="en" lang="en"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:gb-4x3" aria-hidden="true"></iconify-icon></span><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></a>
    <a class="oc-dropdown-item" href="/nl/" hreflang="nl" lang="nl" aria-current="true"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:nl-4x3" aria-hidden="true"></iconify-icon></span><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></a>
    <a class="oc-dropdown-item" href="/fr/" hreflang="fr" lang="fr"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:fr-4x3" aria-hidden="true"></iconify-icon></span><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></a>
    <a class="oc-dropdown-item" href="/de/" hreflang="de" lang="de"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:de-4x3" aria-hidden="true"></iconify-icon></span><span>Deutsch</span><span class="oc-language-menu-code" aria-hidden="true">DE</span></a>
    <a class="oc-dropdown-item" href="/es/" hreflang="es" lang="es"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:es-4x3" aria-hidden="true"></iconify-icon></span><span>Español</span><span class="oc-language-menu-code" aria-hidden="true">ES</span></a>
  </div>
</div>
```

React:

```tsx
const languages = [
  { value: "en", label: "English", flag: "flag:gb-4x3", href: "/en/" },
  { value: "nl", label: "Nederlands", flag: "flag:nl-4x3", href: "/nl/" },
  { value: "fr", label: "Français", flag: "flag:fr-4x3", href: "/fr/" },
  { value: "de", label: "Deutsch", flag: "flag:de-4x3", href: "/de/" },
  { value: "es", label: "Español", flag: "flag:es-4x3", href: "/es/" },
];

<LanguageMenu options={languages} value="nl" ghost />
// Without href every item is a button: onChange gets the value (switch the language in the app).
<LanguageMenu options={languages.map(({ href, ...l }) => l)} value={lang} onChange={setLang} ghost />
```

Vue:

```vue
<OcLanguageMenu v-model="lang" :options="languages" ghost />
<!-- languages: [{ value: 'nl', label: 'Nederlands', flag: 'flag:nl-4x3', href?: '/nl/' }, …] -->
```

Blade:

```blade
<x-oc::language-menu ghost :value="app()->getLocale()" :options="[
    'en' => ['label' => 'English', 'flag' => 'flag:gb-4x3', 'href' => '/en/'],
    'nl' => ['label' => 'Nederlands', 'flag' => 'flag:nl-4x3', 'href' => '/nl/'],
    'fr' => ['label' => 'Français', 'flag' => 'flag:fr-4x3', 'href' => '/fr/'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LanguageSelectMenuWithFlags extends Component
{
    public function render()
    {
        return view('livewire.language-select-menu-with-flags');
    }
}

{{-- resources/views/livewire/language-select-menu-with-flags.blade.php --}}
<div>
    <x-oc::language-menu ghost :value="app()->getLocale()" :options="[
        'en' => ['label' => 'English', 'flag' => 'flag:gb-4x3', 'href' => '/en/'],
        'nl' => ['label' => 'Nederlands', 'flag' => 'flag:nl-4x3', 'href' => '/nl/'],
        'fr' => ['label' => 'Français', 'flag' => 'flag:fr-4x3', 'href' => '/fr/'],
    ]" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/flag omniaui webicons flag:de-4x3 flag:es-4x3 flag:fr-4x3 flag:gb-4x3 flag:nl-4x3 --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="flex justify-between gap-1 w-full round-theme border border-solid border-border ph-0.7 pv-0.5 align-items-center">
      <strong>Company 1</strong>
      <button type="button" class="oc-language-select oc-language-select--ghost" popovertarget="oc-lang-flags" aria-label="Language: Nederlands">
        <span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:nl-4x3")}</span>
        <span class="oc-language-select-code">NL</span>
      </button>
      <div class="oc-dropdown-menu oc-language-menu" id="oc-lang-flags" popover aria-label="Language">
        <a class="oc-dropdown-item" href="/en/" hreflang="en" lang="en"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:gb-4x3")}</span><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></a>
        <a class="oc-dropdown-item" href="/nl/" hreflang="nl" lang="nl" aria-current="true"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:nl-4x3")}</span><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></a>
        <a class="oc-dropdown-item" href="/fr/" hreflang="fr" lang="fr"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:fr-4x3")}</span><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></a>
        <a class="oc-dropdown-item" href="/de/" hreflang="de" lang="de"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:de-4x3")}</span><span>Deutsch</span><span class="oc-language-menu-code" aria-hidden="true">DE</span></a>
        <a class="oc-dropdown-item" href="/es/" hreflang="es" lang="es"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:es-4x3")}</span><span>Español</span><span class="oc-language-menu-code" aria-hidden="true">ES</span></a>
      </div>
    </div>
    """
}
```

### Flags from the language code

With `flags="auto"` you leave `flag` out of the options: the menu takes the flag from the language code. A region in the code wins (`nl-BE` shows Belgium, `en-US` the United States), otherwise the usual country of the language (`en` gb, `da` dk, `nl` nl). A `flag` on an option still wins, and `flagFor(code)` sets your own choice per language. The same rule is exported as `languageFlag(code)` (React, Vue) and `Webicons::languageFlag()` (Laravel). Flags other than the built-in seven you add with `npx omniaui webicons flag:es-4x3`.

#### Language select - flags from the language code

HTML:

```html
<div class="flex justify-between gap-1 w-full round-theme border border-solid border-border ph-0.7 pv-0.5 align-items-center">
  <strong>Company 1</strong>
  <button type="button" class="oc-language-select oc-language-select--ghost" popovertarget="oc-lang-auto" aria-label="Language: Nederlands (België)">
    <span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:be-4x3" aria-hidden="true"></iconify-icon></span>
    <span class="oc-language-select-code">NL</span>
  </button>
  <div class="oc-dropdown-menu oc-language-menu" id="oc-lang-auto" popover aria-label="Language">
    <button type="button" class="oc-dropdown-item" lang="en" popovertarget="oc-lang-auto" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:gb-4x3" aria-hidden="true"></iconify-icon></span><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></button>
    <button type="button" class="oc-dropdown-item" lang="nl-BE" popovertarget="oc-lang-auto" popovertargetaction="hide" aria-current="true"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:be-4x3" aria-hidden="true"></iconify-icon></span><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></button>
    <button type="button" class="oc-dropdown-item" lang="fr-BE" popovertarget="oc-lang-auto" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:be-4x3" aria-hidden="true"></iconify-icon></span><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></button>
    <button type="button" class="oc-dropdown-item" lang="de" popovertarget="oc-lang-auto" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:de-4x3" aria-hidden="true"></iconify-icon></span><span>Deutsch</span><span class="oc-language-menu-code" aria-hidden="true">DE</span></button>
  </div>
</div>
```

React:

```tsx
const languages = [
  { value: "en", label: "English" },              // gb
  { value: "nl-BE", label: "Nederlands", code: "NL" }, // be
  { value: "fr-BE", label: "Français", code: "FR" },   // be
  { value: "de", label: "Deutsch" },              // de
];

<LanguageMenu options={languages} value={lang} onChange={setLang} flags="auto" ghost />
// Your own choice for one language:
<LanguageMenu options={languages} flags="auto" flagFor={(code) => (code === "en" ? "flag:us-4x3" : undefined)} />
```

Vue:

```vue
<OcLanguageMenu v-model="lang" :options="languages" flags="auto" ghost />
<!-- languages: [{ value: 'nl-BE', label: 'Nederlands', code: 'NL' }, …] -->
```

Blade:

```blade
<x-oc::language-menu flags="auto" ghost :value="app()->getLocale()" :options="[
    'en' => ['label' => 'English'],
    'nl-BE' => ['label' => 'Nederlands', 'code' => 'NL'],
    'fr-BE' => ['label' => 'Français', 'code' => 'FR'],
]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LanguageSelectFlagsFromTheLanguageCode extends Component
{
    public function render()
    {
        return view('livewire.language-select-flags-from-the-language-code');
    }
}

{{-- resources/views/livewire/language-select-flags-from-the-language-code.blade.php --}}
<div>
    <x-oc::language-menu flags="auto" ghost :value="app()->getLocale()" :options="[
        'en' => ['label' => 'English'],
        'nl-BE' => ['label' => 'Nederlands', 'code' => 'NL'],
        'fr-BE' => ['label' => 'Français', 'code' => 'FR'],
    ]" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/flag omniaui webicons flag:be-4x3 flag:de-4x3 flag:gb-4x3 --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="flex justify-between gap-1 w-full round-theme border border-solid border-border ph-0.7 pv-0.5 align-items-center">
      <strong>Company 1</strong>
      <button type="button" class="oc-language-select oc-language-select--ghost" popovertarget="oc-lang-auto" aria-label="Language: Nederlands (België)">
        <span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:be-4x3")}</span>
        <span class="oc-language-select-code">NL</span>
      </button>
      <div class="oc-dropdown-menu oc-language-menu" id="oc-lang-auto" popover aria-label="Language">
        <button type="button" class="oc-dropdown-item" lang="en" popovertarget="oc-lang-auto" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:gb-4x3")}</span><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></button>
        <button type="button" class="oc-dropdown-item" lang="nl-BE" popovertarget="oc-lang-auto" popovertargetaction="hide" aria-current="true"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:be-4x3")}</span><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></button>
        <button type="button" class="oc-dropdown-item" lang="fr-BE" popovertarget="oc-lang-auto" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:be-4x3")}</span><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></button>
        <button type="button" class="oc-dropdown-item" lang="de" popovertarget="oc-lang-auto" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:de-4x3")}</span><span>Deutsch</span><span class="oc-language-menu-code" aria-hidden="true">DE</span></button>
      </div>
    </div>
    """
}
```

### Icon only, for a compact header

`--icon` makes the trigger a round button with only the current flag, or the globe when you do not use flags. The name goes in `aria-label` and in a tooltip under the button (`oc-tooltip oc-tooltip--bottom`), which steps aside while the menu is open. Hover or Tab to a button to see the tooltip, press Enter to open the list.

#### Language select - icon only

HTML:

```html
<div class="flex justify-between gap-1 w-full round-theme border border-solid border-border ph-0.7 pv-0.5 align-items-center">
  <strong>Company 1</strong>
  <div class="flex gap-1 align-items-center">
    <button type="button" class="oc-language-select oc-language-select--ghost oc-language-select--icon oc-tooltip oc-tooltip--bottom" popovertarget="oc-lang-icon" aria-label="Language: Français" data-tooltip="Language: Français">
      <span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:fr-4x3" aria-hidden="true"></iconify-icon></span>
    </button>
    <div class="oc-dropdown-menu oc-language-menu" id="oc-lang-icon" popover aria-label="Language">
      <a class="oc-dropdown-item" href="/en/" hreflang="en" lang="en"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:gb-4x3" aria-hidden="true"></iconify-icon></span><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></a>
      <a class="oc-dropdown-item" href="/nl/" hreflang="nl" lang="nl"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:nl-4x3" aria-hidden="true"></iconify-icon></span><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></a>
      <a class="oc-dropdown-item" href="/fr/" hreflang="fr" lang="fr" aria-current="true"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:fr-4x3" aria-hidden="true"></iconify-icon></span><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></a>
      <a class="oc-dropdown-item" href="/de/" hreflang="de" lang="de"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:de-4x3" aria-hidden="true"></iconify-icon></span><span>Deutsch</span><span class="oc-language-menu-code" aria-hidden="true">DE</span></a>
      <a class="oc-dropdown-item" href="/es/" hreflang="es" lang="es"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:es-4x3" aria-hidden="true"></iconify-icon></span><span>Español</span><span class="oc-language-menu-code" aria-hidden="true">ES</span></a>
    </div>
    <button type="button" class="oc-language-select oc-language-select--icon oc-tooltip oc-tooltip--bottom" popovertarget="oc-lang-globe" aria-label="Language: English" data-tooltip="Language: English">
      <span class="oc-language-select-icon" aria-hidden="true"><iconify-icon icon="mdi:web" aria-hidden="true"></iconify-icon></span>
    </button>
    <div class="oc-dropdown-menu oc-language-menu" id="oc-lang-globe" popover aria-label="Language">
      <a class="oc-dropdown-item" href="/en/" hreflang="en" lang="en" aria-current="true"><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></a>
      <a class="oc-dropdown-item" href="/nl/" hreflang="nl" lang="nl"><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></a>
      <a class="oc-dropdown-item" href="/fr/" hreflang="fr" lang="fr"><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></a>
    </div>
  </div>
</div>
```

React:

```tsx
<LanguageMenu options={languages} value="fr" compact ghost />
<LanguageMenu options={[{ value: "en", label: "English" }, { value: "nl", label: "Nederlands" }, { value: "fr", label: "Français" }]} value={lang} onChange={setLang} compact label="Language" />
```

Vue:

```vue
<OcLanguageMenu v-model="lang" :options="languages" compact ghost />
<OcLanguageMenu v-model="lang" :options="[{ value: 'en', label: 'English' }, { value: 'nl', label: 'Nederlands' }]" compact />
```

Blade:

```blade
<x-oc::language-menu compact ghost value="fr" :options="['fr' => ['label' => 'Français', 'flag' => 'flag:fr-4x3', 'href' => '/fr/'], 'en' => ['label' => 'English', 'flag' => 'flag:gb-4x3', 'href' => '/en/']]" />
<x-oc::language-menu compact value="en" :options="['en' => ['label' => 'English', 'href' => '/en/'], 'nl' => ['label' => 'Nederlands', 'href' => '/nl/']]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class LanguageSelectIconOnly extends Component
{
    public function render()
    {
        return view('livewire.language-select-icon-only');
    }
}

{{-- resources/views/livewire/language-select-icon-only.blade.php --}}
<div>
    <x-oc::language-menu compact ghost value="fr" :options="['fr' => ['label' => 'Français', 'flag' => 'flag:fr-4x3', 'href' => '/fr/'], 'en' => ['label' => 'English', 'flag' => 'flag:gb-4x3', 'href' => '/en/']]" />
    <x-oc::language-menu compact value="en" :options="['en' => ['label' => 'English', 'href' => '/en/'], 'nl' => ['label' => 'Nederlands', 'href' => '/nl/']]" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/flag -p @iconify-json/mdi omniaui webicons flag:de-4x3 flag:es-4x3 flag:fr-4x3 flag:gb-4x3 flag:nl-4x3 mdi:web --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="flex justify-between gap-1 w-full round-theme border border-solid border-border ph-0.7 pv-0.5 align-items-center">
      <strong>Company 1</strong>
      <div class="flex gap-1 align-items-center">
        <button type="button" class="oc-language-select oc-language-select--ghost oc-language-select--icon oc-tooltip oc-tooltip--bottom" popovertarget="oc-lang-icon" aria-label="Language: Français" data-tooltip="Language: Français">
          <span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:fr-4x3")}</span>
        </button>
        <div class="oc-dropdown-menu oc-language-menu" id="oc-lang-icon" popover aria-label="Language">
          <a class="oc-dropdown-item" href="/en/" hreflang="en" lang="en"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:gb-4x3")}</span><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></a>
          <a class="oc-dropdown-item" href="/nl/" hreflang="nl" lang="nl"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:nl-4x3")}</span><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></a>
          <a class="oc-dropdown-item" href="/fr/" hreflang="fr" lang="fr" aria-current="true"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:fr-4x3")}</span><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></a>
          <a class="oc-dropdown-item" href="/de/" hreflang="de" lang="de"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:de-4x3")}</span><span>Deutsch</span><span class="oc-language-menu-code" aria-hidden="true">DE</span></a>
          <a class="oc-dropdown-item" href="/es/" hreflang="es" lang="es"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:es-4x3")}</span><span>Español</span><span class="oc-language-menu-code" aria-hidden="true">ES</span></a>
        </div>
        <button type="button" class="oc-language-select oc-language-select--icon oc-tooltip oc-tooltip--bottom" popovertarget="oc-lang-globe" aria-label="Language: English" data-tooltip="Language: English">
          <span class="oc-language-select-icon" aria-hidden="true">${my_app.icons.webicon("mdi:web")}</span>
        </button>
        <div class="oc-dropdown-menu oc-language-menu" id="oc-lang-globe" popover aria-label="Language">
          <a class="oc-dropdown-item" href="/en/" hreflang="en" lang="en" aria-current="true"><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></a>
          <a class="oc-dropdown-item" href="/nl/" hreflang="nl" lang="nl"><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></a>
          <a class="oc-dropdown-item" href="/fr/" hreflang="fr" lang="fr"><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></a>
        </div>
      </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/forms-language-select.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-language-select` | Pill (a `<label>`) around icon and select. Modifiers: `--ghost`, `--currency`, `--code` (only the code, from `data-code`). `data-oc-language-select`: go to the page in the option value on change (`language-select.js`). |
| `.oc-language-select-icon` | Leading inline SVG or symbol, `aria-hidden="true"` |
| `.oc-language-select-control` | The native select; give it an `aria-label` |
| `button.oc-language-select` + `.oc-dropdown-menu` | Dropdown variant: the pill opens a popover menu with one link per language (`role="menuitemradio"`, `aria-checked` on the current one). |
| `.oc-dropdown-menu.oc-language-menu` | The language menu: per item a flag, the name in that language (`lang`), `.oc-language-menu-code` and a check at `aria-current="true"` (or `aria-checked="true"`) |
| `.oc-language-flag` | A 4:3 flag with a thin edge (webicon `flag:nl-4x3`, an svg or an img), in the trigger and in the items |
| `.oc-language-select-code` | The code in the trigger ("NL"), bold, the same width for every language |
| `.oc-language-select--icon` | Round icon-only trigger (flag or globe); put the name in `aria-label` and `data-tooltip` (`oc-tooltip oc-tooltip--bottom`) |

## Framework wrappers

`options` is a list of `{ value, label }`. Set `currency` for the currency look; `icon` replaces the globe or symbol. The menu is a separate component: `LanguageMenu` / `OcLanguageMenu` / `<x-oc::language-menu>` with options `{ value, label, flag?, code?, href? }` and `show="code|name"`, `compact`, `ghost`, `label`.

```html
<!-- React -->
<LanguageSelect value={locale} onChange={setLocale} options={[{ value: "en", label: "English" }]} />
<!-- Vue -->
<OcLanguageSelect v-model="currency" currency icon="€" :options="currencies" label="Currency" />
<!-- Laravel Blade -->
<x-oc::language-select name="locale" :value="app()->getLocale()" :options="['en' => 'English', 'nl' => 'Nederlands']" />
<!-- The menu with flags (React, Vue, Blade) -->
<LanguageMenu options={languages} value={lang} onChange={setLang} ghost />
<OcLanguageMenu v-model="lang" :options="languages" compact />
<x-oc::language-menu :value="app()->getLocale()" :options="['nl' => ['label' => 'Nederlands', 'flag' => 'flag:nl-4x3', 'href' => '/nl/']]" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/language-select.json` (also in the npm package).

### React

#### `<LanguageMenu>`

`button.oc-language-select` + `.oc-dropdown-menu.oc-language-menu`: a language menu with flags, native names and a check.

| Prop | Type | Description |
| --- | --- | --- |
| `options` _required_ | `LanguageMenuOption[]` |  |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `show` | `"code" \| "name"` | What the trigger shows next to the flag: the code ("NL", default) or the name. |
| `compact` | `boolean` | Round icon-only trigger (the current flag, or a globe without flags); the name goes in a tooltip. |
| `ghost` | `boolean` | No frame until hover or focus. |
| `label` | `string` | Word for "Language" in the accessible name, the tooltip and the menu (default "Language"). |
| `menuClassName` | `string` | Class for the menu. |
| `flags` | `"auto"` | "auto": a flag from the language code when an option has none (en -> gb, nl-BE -> be; see languageFlag). |
| `flagFor` | `(value: string) => ReactNode` | Your own flag per language code (a webicon name or a node); undefined falls back to flags="auto" or no flag. |

Also accepts the attributes of `Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange">`.

#### `<LanguageSelect>`

`.oc-language-select`: native select in a pill with a leading icon.

| Prop | Type | Description |
| --- | --- | --- |
| `options` _required_ | `LanguageSelectOption[]` |  |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onChange` | `(value: string) => void` |  |
| `currency` | `boolean` | Currency look (symbol in primary color). |
| `ghost` | `boolean` | No frame until hover / focus. |
| `code` | `boolean` | Closed it shows only the code ("NL"); pair with ghost in a title bar. The option's value, upper case. |
| `icon` | `ReactNode` | Replaces the globe icon (e.g. "€"). |
| `labelClassName` | `string` | Class for the wrapping label (`className` goes to the select). |

Also accepts the attributes of `Omit<SelectHTMLAttributes<HTMLSelectElement>, "value" | "defaultValue" | "onChange">`.

### Vue

#### `<OcLanguageMenu>`

Language select as a menu: button.oc-language-select opens .oc-dropdown-menu.oc-language-menu (popover API, no script). v-model = language value. An option with `href` is a link (hreflang) to the page in that language; without it a button that sets v-model. `flag` is a webicon name ("flag:nl-4x3"). `compact`: round icon-only trigger with a tooltip.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` _required_ | `LanguageMenuItem[]` | — |  |
| `show` | `'code' \| 'name'` | `'code'` |  |
| `compact` | `boolean` | — |  |
| `ghost` | `boolean` | — |  |
| `label` | `string` | `'Language'` |  |
| `flags` | `'auto'` | — | 'auto': a flag from the language code when an option has none (en -> gb, nl-BE -> be). |
| `flagFor` | `(value: string) => string \| undefined` | — | Your own flag (webicon name) per language code; undefined falls back to flags="auto" or no flag. |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | — |

#### `<OcLanguageSelect>`

Compact language / currency switcher. v-model = selected value. Slot `icon` replaces the globe / symbol. Same markup as packages/ui/snippets/language-select.html. class/style on the pill, other attributes on the select.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` _required_ | `LanguageSelectItem[]` | — |  |
| `label` | `string` | — | aria-label of the select (default "Language" / "Currency") |
| `currency` | `boolean` | — |  |
| `ghost` | `boolean` | — |  |
| `code` | `boolean` | — | Closed it shows only the code ("NL"), the value in upper case |
| `icon` | `string` | — | Text icon, e.g. "€" (default: globe, or € with `currency`) |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string` | — |

| Slot |
| --- |
| `icon` |

### Blade

#### `<x-oc::language-menu>`

| Prop | Default |
| --- | --- |
| `options` | `[]` |
| `value` | `null` |
| `show` | `'code'` |
| `compact` | `false` |
| `ghost` | `false` |
| `label` | `'Language'` |
| `id` | `null` |
| `flags` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`select`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/select) | ✓ 1 | ✓ 12 | ✓ 1 | ✓ 1 | ✓ 2 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`appearance`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance) | ✓ 84 (earlier ◐ -webkit- 1) | ✓ 84 (earlier ◐ -webkit- 12) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 3) | ✓ 70 (earlier ◐ -webkit- 15) | ✓ 84 (earlier ◐ -webkit- 18) | ✓ 80 (earlier ◐ -webkit- 64) | ✓ 15.4 (earlier ◐ -webkit- 1) | ✓ 14.0 (earlier ◐ -webkit- 1.0) | ✓ 60 (earlier ◐ -webkit- 14) |
| [`::focus-within`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-within) | ✓ 60 | ✓ 79 | ✓ 52 | ✓ 10.1 | ✓ 47 | ✓ 60 | ✓ 52 | ✓ 10.3 | ✓ 8.0 | ✓ 44 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |

Notes:

- select, Chrome: border-radius on <select> elements is ignored unless -webkit-appearance is overridden to an appropriate value.
- select, Firefox: Historically, Firefox has allowed keyboard and mouse events to bubble up from the <option> element to the parent <select> element, although this behavior is inconsistent across many browsers. For better Web compatibility (and for technical reasons), when Firefox is in multi-process mode the <select> element is displayed as a drop-down list. The behavior is unchanged if the <select> is presented inline and it has either the multiple attribute defined or a size attribute set to more than 1. Rather than watching <option> elements for events, you should watch for change events on <select>. See bug 1090602 for details.
- select, Safari: border-radius on <select> elements is ignored unless -webkit-appearance is overridden to an appropriate value.
- select, Chrome Android: border-radius on <select> elements is ignored unless -webkit-appearance is overridden to an appropriate value.
- select, Firefox Android: Firefox for Android, by default, sets a background-image gradient on all <select multiple> elements. This can be disabled using background-image: none.
- select, Safari iOS: border-radius on <select> elements is ignored unless -webkit-appearance is overridden to an appropriate value.
- select, Samsung Internet: border-radius on <select> elements is ignored unless -webkit-appearance is overridden to an appropriate value.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: select](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select) and [MDN: lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang) (set it on `<html>` after switching).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-language-select.css` | Styles |
| `packages/ui/snippets/language-select.html` | Copy-paste markup |
| `packages/react/src/components/LanguageSelect.tsx` / `packages/vue/src/components/OcLanguageSelect.vue` | Wrappers |
| `resources/views/components/language-select.blade.php` | Laravel: `<x-oc::language-select>` |

### Related pages

[Native select](./native-select.md) · [Theme switch](./theme-switch.md) · [Site header](./site-header.md)
