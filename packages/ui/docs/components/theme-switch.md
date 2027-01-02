# Theme switch

Source: https://omniaui.eu/ui/components/theme-switch (version 0.19.11)

A system / light / dark switch built with radio inputs, `color-scheme`, `light-dark()` tokens and `:has()`: the whole page follows without JavaScript. Inside an element with `.oc-theme-scope` the switch themes only that element, as in the demo below.

## Examples

Pick a theme: the card next to the switch follows at once, because every token is `light-dark(light, dark)`. The demo is a theme scope, so the rest of this page keeps its own theme. The markup is also available as the snippet `packages/ui/snippets/theme-switch.html`.

#### Theme switch

HTML:

```html
<div class="gap-1 grid inline-size-cap-24 justify-items-start">
  <fieldset class="oc-theme-switch" aria-label="Color theme">
    <label><input type="radio" name="oc-theme" value="system" checked> System</label>
    <label><input type="radio" name="oc-theme" value="light"> Light</label>
    <label><input type="radio" name="oc-theme" value="dark"> Dark</label>
  </fieldset>
  <div class="oc-card inline-size-full">
    <div class="oc-card-header">
      <h3 class="oc-card-title">Monthly report</h3>
      <p class="oc-card-description">Follows the theme you pick.</p>
    </div>
    <div class="oc-card-content"><p class="oc-card-text">Revenue is up 12% compared with last month.</p></div>
    <div class="oc-card-footer"><button type="button" class="oc-btn oc-btn--outline">Details</button><button type="button" class="oc-btn">Download</button></div>
  </div>
</div>
```

React:

```tsx
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, ThemeSwitch } from "@birdycom/omniaui-react";

// CSS only (color-scheme + :has()): no state needed; save the choice yourself if you want it to last.
export function Example() {
  return (
    <div className="gap-1 grid inline-size-cap-24 justify-items-start">
      <ThemeSwitch name="oc-theme" />
      <Card className="inline-size-full">
        <CardHeader>
          <CardTitle>Monthly report</CardTitle>
          <CardDescription>Follows the theme you pick.</CardDescription>
        </CardHeader>
        <CardContent><p className="oc-card-text">Revenue is up 12% compared with last month.</p></CardContent>
        <CardFooter><Button variant="outline">Details</Button><Button>Download</Button></CardFooter>
      </Card>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcButton, OcCard, OcThemeSwitch } from '@birdycom/omniaui-vue'

const theme = ref<'system' | 'light' | 'dark'>('system')
</script>

<template>
  <div class="gap-1 grid inline-size-cap-24 justify-items-start">
    <OcThemeSwitch v-model="theme" name="oc-theme" />
    <OcCard title="Monthly report" description="Follows the theme you pick." class="inline-size-full">
      <p class="oc-card-text">Revenue is up 12% compared with last month.</p>
      <template #footer><OcButton variant="outline">Details</OcButton><OcButton>Download</OcButton></template>
    </OcCard>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1 grid inline-size-cap-24 justify-items-start">
    <x-oc::theme-switch name="oc-theme" />
    <x-oc::card title="Monthly report" description="Follows the theme you pick." class="inline-size-full">
        <p class="oc-card-text">Revenue is up 12% compared with last month.</p>
        <x-slot:footer><x-oc::button variant="outline">Details</x-oc::button><x-oc::button>Download</x-oc::button></x-slot:footer>
    </x-oc::card>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ThemeSwitch extends Component
{
    public function render()
    {
        return view('livewire.theme-switch');
    }
}

{{-- resources/views/livewire/theme-switch.blade.php --}}
{{-- CSS only (color-scheme + :has()): no state needed; save the choice yourself if you want it to last. --}}
<div class="gap-1 grid inline-size-cap-24 justify-items-start">
    <x-oc::theme-switch name="oc-theme" />
    <x-oc::card title="Monthly report" description="Follows the theme you pick." class="inline-size-full">
        <p class="oc-card-text">Revenue is up 12% compared with last month.</p>
        <x-slot:footer><x-oc::button variant="outline">Details</x-oc::button><x-oc::button>Download</x-oc::button></x-slot:footer>
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1 grid inline-size-cap-24 justify-items-start">
      <fieldset class="oc-theme-switch" aria-label="Color theme">
        <label><input type="radio" name="oc-theme" value="system" checked> System</label>
        <label><input type="radio" name="oc-theme" value="light"> Light</label>
        <label><input type="radio" name="oc-theme" value="dark"> Dark</label>
      </fieldset>
      <div class="oc-card inline-size-full">
        <div class="oc-card-header">
          <h3 class="oc-card-title">Monthly report</h3>
          <p class="oc-card-description">Follows the theme you pick.</p>
        </div>
        <div class="oc-card-content"><p class="oc-card-text">Revenue is up 12% compared with last month.</p></div>
        <div class="oc-card-footer"><button type="button" class="oc-btn oc-btn--outline">Details</button><button type="button" class="oc-btn">Download</button></div>
      </div>
    </div>
    """
}
```

### With icons

Add `.oc-theme-switch--icons` for a compact switch with a monitor, sun and moon. Each label keeps its text in `.oc-theme-switch__text`: hidden on screen, read by screen readers. A `title` gives a tooltip. A webicon next to visible text works without the modifier.

#### Theme switch with icons

HTML:

```html
<div class="oc-theme-scope gap-1 flex flex-wrap align-items-center">
  <fieldset class="oc-theme-switch oc-theme-switch--icons" aria-label="Color theme">
    <label class="oc-tooltip" data-tooltip="System"><input type="radio" name="oc-theme-icons" value="system" checked><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:monitor" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21 16H3V4h18m0-2H3c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h7v2H8v2h8v-2h-2v-2h7a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2" /></svg><span class="oc-theme-switch__text">System</span></label>
    <label class="oc-tooltip" data-tooltip="Light"><input type="radio" name="oc-theme-icons" value="light"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg><span class="oc-theme-switch__text">Light</span></label>
    <label class="oc-tooltip" data-tooltip="Dark"><input type="radio" name="oc-theme-icons" value="dark"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg><span class="oc-theme-switch__text">Dark</span></label>
  </fieldset>
  <fieldset class="oc-theme-switch" aria-label="Color theme, with text">
    <label><input type="radio" name="oc-theme-icons-text" value="system" checked><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:monitor" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21 16H3V4h18m0-2H3c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h7v2H8v2h8v-2h-2v-2h7a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2" /></svg> System</label>
    <label><input type="radio" name="oc-theme-icons-text" value="light"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg> Light</label>
    <label><input type="radio" name="oc-theme-icons-text" value="dark"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg> Dark</label>
  </fieldset>
</div>
```

React:

```tsx
import { ThemeSwitch } from "@birdycom/omniaui-react";

export function Example() {
  return (
    <div className="oc-theme-scope gap-1 flex flex-wrap align-items-center">
      <ThemeSwitch name="oc-theme-icons" icons />
      <ThemeSwitch name="oc-theme-icons-text" icons="text" aria-label="Color theme, with text" />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcThemeSwitch } from '@birdycom/omniaui-vue'
</script>

<template>
  <div class="oc-theme-scope gap-1 flex flex-wrap align-items-center">
    <OcThemeSwitch name="oc-theme-icons" icons />
    <OcThemeSwitch name="oc-theme-icons-text" icons="text" label="Color theme, with text" />
  </div>
</template>
```

Blade:

```blade
<div class="oc-theme-scope gap-1 flex flex-wrap align-items-center">
    <x-oc::theme-switch name="oc-theme-icons" icons />
    <x-oc::theme-switch name="oc-theme-icons-text" icons="text" label="Color theme, with text" />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ThemeSwitchIcons extends Component
{
    public function render()
    {
        return view('livewire.theme-switch-icons');
    }
}

{{-- resources/views/livewire/theme-switch-icons.blade.php --}}
<div class="oc-theme-scope gap-1 flex flex-wrap align-items-center">
    <x-oc::theme-switch name="oc-theme-icons" icons />
    <x-oc::theme-switch name="oc-theme-icons-text" icons="text" label="Color theme, with text" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-theme-scope gap-1 flex flex-wrap align-items-center">
      <fieldset class="oc-theme-switch oc-theme-switch--icons" aria-label="Color theme">
        <label class="oc-tooltip" data-tooltip="System"><input type="radio" name="oc-theme-icons" value="system" checked><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:monitor" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21 16H3V4h18m0-2H3c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h7v2H8v2h8v-2h-2v-2h7a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2" /></svg><span class="oc-theme-switch__text">System</span></label>
        <label class="oc-tooltip" data-tooltip="Light"><input type="radio" name="oc-theme-icons" value="light"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg><span class="oc-theme-switch__text">Light</span></label>
        <label class="oc-tooltip" data-tooltip="Dark"><input type="radio" name="oc-theme-icons" value="dark"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg><span class="oc-theme-switch__text">Dark</span></label>
      </fieldset>
      <fieldset class="oc-theme-switch" aria-label="Color theme, with text">
        <label><input type="radio" name="oc-theme-icons-text" value="system" checked><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:monitor" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21 16H3V4h18m0-2H3c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h7v2H8v2h8v-2h-2v-2h7a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2" /></svg> System</label>
        <label><input type="radio" name="oc-theme-icons-text" value="light"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg> Light</label>
        <label><input type="radio" name="oc-theme-icons-text" value="dark"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg> Dark</label>
      </fieldset>
    </div>
    """
}
```

React `<ThemeSwitch icons />`, Vue `<OcThemeSwitch icons />`, Blade `<x-oc::theme-switch :icons="true" />`. Load the [webicons](../webicons.md) script for `<iconify-icon>`.

### One button

For a narrow header there is no room for three choices. Put `data-oc-theme-toggle` on one button: each click switches between light and dark. **Try it:** click a button below and the demo box changes; click again to go back. In these docs every demo box is a `.oc-theme-scope`, so the button themes only that box (`data-theme` on the scope, nothing stored). In your own app the button is not inside a `.oc-theme-scope` and the whole page changes, and the choice is remembered. The button shows where a click takes you: a moon while it is light, a sun while it is dark. That works with two icons, one with `.oc-theme-img--light` and one with `.oc-theme-img--dark`; only the one for the current theme is shown. The same two classes work on text, as in the second button. The button needs the script below.

#### Theme switch - one button

HTML:

```html
<div class="gap-1.5 flex flex-wrap align-items-center">
  <!-- Icon only, for a header. The aria-label tells screen readers what it does. -->
  <button class="oc-btn oc-btn--outline oc-btn--icon" type="button" data-oc-theme-toggle="" aria-label="Switch between light and dark">
    <svg class="oc-theme-img--light" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg>
    <svg class="oc-theme-img--dark" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg>
  </button>

  <!-- With text: the label names the theme you get. -->
  <button class="oc-btn oc-btn--outline" type="button" data-oc-theme-toggle="">
    <svg class="oc-theme-img--light" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg>
    <svg class="oc-theme-img--dark" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg>
    <span class="oc-theme-img--light">Dark theme</span>
    <span class="oc-theme-img--dark">Light theme</span>
  </button>
</div>
```

React:

```tsx
import { useState } from "react";
import { ThemeToggle } from "@birdycom/omniaui-react";

export function Example() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return (
    <div className="gap-1.5 flex flex-wrap align-items-center">
      {/* Icon only, for a header: the tooltip says what a click does */}
      <ThemeToggle value={theme} onChange={setTheme} ghost={false} />
      {/* text: the icon and the name of the theme you get */}
      <ThemeToggle value={theme} onChange={setTheme} ghost={false} text />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { OcThemeToggle } from '@birdycom/omniaui-vue'

const theme = ref<'light' | 'dark'>('light')
</script>

<template>
  <div class="gap-1.5 flex flex-wrap align-items-center">
    <!-- Icon only, for a header: the tooltip says what a click does -->
    <OcThemeToggle v-model="theme" :ghost="false" />
    <!-- text: the icon and the name of the theme you get -->
    <OcThemeToggle v-model="theme" :ghost="false" text />
  </div>
</template>
```

Blade:

```blade
<div class="gap-1.5 flex flex-wrap align-items-center">
    {{-- Icon only, for a header (needs theme.js: npx omniaui copy-js theme) --}}
    <x-oc::theme-toggle :ghost="false" />
    {{-- text: the icon and the name of the theme you get --}}
    <x-oc::theme-toggle :ghost="false" text />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ThemeToggle extends Component
{
    public function render()
    {
        return view('livewire.theme-toggle');
    }
}

{{-- resources/views/livewire/theme-toggle.blade.php --}}
{{-- theme.js switches the theme in the browser (npx omniaui copy-js theme); no server round trip needed. --}}
<div class="gap-1.5 flex flex-wrap align-items-center">
    {{-- Icon only, for a header --}}
    <x-oc::theme-toggle :ghost="false" />
    {{-- text: the icon and the name of the theme you get --}}
    <x-oc::theme-toggle :ghost="false" text />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.5 flex flex-wrap align-items-center">
      <!-- Icon only, for a header. The aria-label tells screen readers what it does. -->
      <button class="oc-btn oc-btn--outline oc-btn--icon" type="button" data-oc-theme-toggle="" aria-label="Switch between light and dark">
        <svg class="oc-theme-img--light" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg>
        <svg class="oc-theme-img--dark" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg>
      </button>

      <!-- With text: the label names the theme you get. -->
      <button class="oc-btn oc-btn--outline" type="button" data-oc-theme-toggle="">
        <svg class="oc-theme-img--light" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg>
        <svg class="oc-theme-img--dark" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg>
        <span class="oc-theme-img--light">Dark theme</span>
        <span class="oc-theme-img--dark">Light theme</span>
      </button>
    </div>
    """
}
```

### Language and theme together in a header

The settings of an app header as one small group: the language as a round flag button and the theme as one button, both without a frame until hover, each with its name in a tooltip under it. `.oc-header-settings` lines them up; it works in a glass header too. React `HeaderSettings` (with `ThemeToggle` for the theme alone), Vue `OcHeaderSettings` and Blade `<x-oc::header-settings>` build it from a list of languages; the flags come from the language codes. **Try it:** the theme button below switches only this demo box; in your app it switches the whole page. The React and Vue versions are controlled (`value` / `onChange`, `v-model`): your app decides what a click themes.

#### Theme switch - header settings

HTML:

```html
<div class="flex justify-between gap-1 w-full round-theme border border-solid border-border pv-0.5 ph-0.7 align-items-center">
  <strong>Company 1</strong>
  <div class="oc-header-settings" role="group" aria-label="Settings">
    <button type="button" class="oc-language-select oc-language-select--ghost oc-language-select--icon oc-tooltip oc-tooltip--bottom" popovertarget="oc-hs-lang" aria-label="Language: Nederlands" data-tooltip="Language: Nederlands">
      <span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:nl-4x3" aria-hidden="true"></iconify-icon></span>
    </button>
    <div class="oc-dropdown-menu oc-language-menu" id="oc-hs-lang" popover aria-label="Language">
      <button type="button" class="oc-dropdown-item" lang="nl" popovertarget="oc-hs-lang" popovertargetaction="hide" aria-current="true"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:nl-4x3" aria-hidden="true"></iconify-icon></span><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></button>
      <button type="button" class="oc-dropdown-item" lang="en" popovertarget="oc-hs-lang" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:gb-4x3" aria-hidden="true"></iconify-icon></span><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></button>
      <button type="button" class="oc-dropdown-item" lang="fr" popovertarget="oc-hs-lang" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true"><iconify-icon icon="flag:fr-4x3" aria-hidden="true"></iconify-icon></span><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></button>
    </div>
    <button class="oc-btn oc-btn--icon oc-btn--ghost oc-tooltip oc-tooltip--bottom" type="button" data-oc-theme-toggle aria-label="Switch between light and dark" data-tooltip="Light or dark">
      <iconify-icon class="oc-theme-img--light" icon="mdi:weather-night" aria-hidden="true"></iconify-icon>
      <iconify-icon class="oc-theme-img--dark" icon="mdi:white-balance-sunny" aria-hidden="true"></iconify-icon>
    </button>
  </div>
</div>
```

React:

```tsx
<HeaderSettings
  languages={[{ value: "nl", label: "Nederlands" }, { value: "en", label: "English" }, { value: "fr", label: "Français" }]}
  language={lang} onLanguageChange={setLang}
  theme={theme} onThemeChange={setTheme}
/>
```

Vue:

```vue
<OcHeaderSettings v-model:language="lang" v-model:theme="theme" :languages="languages" />
```

Blade:

```blade
<x-oc::header-settings :language="app()->getLocale()" :languages="[
    'nl' => ['label' => 'Nederlands', 'href' => '/nl/'],
    'en' => ['label' => 'English', 'href' => '/en/'],
]" />
{{-- + /js/oc-theme.js for the theme button --}}
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AppHeader extends Component
{
    public function render()
    {
        return view('livewire.app-header');
    }
}

{{-- resources/views/livewire/app-header.blade.php --}}
<div class="flex justify-between gap-1 w-full round-theme border border-solid border-border pv-0.5 ph-0.7 align-items-center">
    <strong>Company 1</strong>
    {{-- The language links reload the page; the theme button needs theme.js --}}
    <x-oc::header-settings :language="app()->getLocale()" :languages="[
        'nl' => ['label' => 'Nederlands', 'href' => '/nl/'],
        'en' => ['label' => 'English', 'href' => '/en/'],
        'fr' => ['label' => 'Français', 'href' => '/fr/'],
    ]" />
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/flag -p @iconify-json/mdi omniaui webicons flag:fr-4x3 flag:gb-4x3 flag:nl-4x3 mdi:weather-night mdi:white-balance-sunny --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="flex justify-between gap-1 w-full round-theme border border-solid border-border pv-0.5 ph-0.7 align-items-center">
      <strong>Company 1</strong>
      <div class="oc-header-settings" role="group" aria-label="Settings">
        <button type="button" class="oc-language-select oc-language-select--ghost oc-language-select--icon oc-tooltip oc-tooltip--bottom" popovertarget="oc-hs-lang" aria-label="Language: Nederlands" data-tooltip="Language: Nederlands">
          <span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:nl-4x3")}</span>
        </button>
        <div class="oc-dropdown-menu oc-language-menu" id="oc-hs-lang" popover aria-label="Language">
          <button type="button" class="oc-dropdown-item" lang="nl" popovertarget="oc-hs-lang" popovertargetaction="hide" aria-current="true"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:nl-4x3")}</span><span>Nederlands</span><span class="oc-language-menu-code" aria-hidden="true">NL</span></button>
          <button type="button" class="oc-dropdown-item" lang="en" popovertarget="oc-hs-lang" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:gb-4x3")}</span><span>English</span><span class="oc-language-menu-code" aria-hidden="true">EN</span></button>
          <button type="button" class="oc-dropdown-item" lang="fr" popovertarget="oc-hs-lang" popovertargetaction="hide"><span class="oc-language-flag" aria-hidden="true">${my_app.icons.webicon("flag:fr-4x3")}</span><span>Français</span><span class="oc-language-menu-code" aria-hidden="true">FR</span></button>
        </div>
        <button class="oc-btn oc-btn--icon oc-btn--ghost oc-tooltip oc-tooltip--bottom" type="button" data-oc-theme-toggle aria-label="Switch between light and dark" data-tooltip="Light or dark">
          <span class="oc-theme-img--light">${my_app.icons.webicon("mdi:weather-night")}</span>
          <span class="oc-theme-img--dark">${my_app.icons.webicon("mdi:white-balance-sunny")}</span>
        </button>
      </div>
    </div>
    """
}
```

### Cards for a settings page

On a settings page there is room to show all three choices large: add `.oc-theme-switch--cards`. Click a card to switch; "System" follows the setting of the device. No script is needed for the switching itself.

#### Theme switch - cards

HTML:

```html
<fieldset class="oc-theme-switch oc-theme-switch--cards inline-size-cap-30" aria-label="Color theme">
  <label><input type="radio" name="oc-theme" value="system" checked><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:monitor" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21 16H3V4h18m0-2H3c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h7v2H8v2h8v-2h-2v-2h7a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2" /></svg> System</label>
  <label><input type="radio" name="oc-theme" value="light"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg> Light</label>
  <label><input type="radio" name="oc-theme" value="dark"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg> Dark</label>
</fieldset>
```

React:

```tsx
import { ThemeSwitch } from "@birdycom/omniaui-react";

export function Example() {
  return <ThemeSwitch className="oc-theme-switch--cards inline-size-cap-30" name="oc-theme" icons="text" />;
}
```

Vue:

```vue
<script setup lang="ts">
import { OcThemeSwitch } from '@birdycom/omniaui-vue'
</script>

<template>
  <OcThemeSwitch class="oc-theme-switch--cards inline-size-cap-30" name="oc-theme" icons="text" />
</template>
```

Blade:

```blade
<x-oc::theme-switch class="oc-theme-switch--cards inline-size-cap-30" name="oc-theme" icons="text" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ThemeCards extends Component
{
    public function render()
    {
        return view('livewire.theme-cards');
    }
}

{{-- resources/views/livewire/theme-cards.blade.php --}}
<div>
    <x-oc::theme-switch class="oc-theme-switch--cards inline-size-cap-30" name="oc-theme" icons="text" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <fieldset class="oc-theme-switch oc-theme-switch--cards inline-size-cap-30" aria-label="Color theme">
      <label><input type="radio" name="oc-theme" value="system" checked><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:monitor" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21 16H3V4h18m0-2H3c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h7v2H8v2h8v-2h-2v-2h7a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2" /></svg> System</label>
      <label><input type="radio" name="oc-theme" value="light"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:white-balance-sunny" aria-hidden="true" focusable="false"><path fill="currentColor" d="m3.55 19.09l1.41 1.41l1.8-1.79l-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6s6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71l1.8 1.79l1.41-1.41l-1.79-1.8M20.45 5l-1.41-1.4l-1.8 1.79l1.42 1.42M13 1h-2v3h2M6.76 5.39L4.96 3.6L3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2" /></svg> Light</label>
      <label><input type="radio" name="oc-theme" value="dark"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:weather-night" aria-hidden="true" focusable="false"><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31" /></svg> Dark</label>
    </fieldset>
    """
}
```

### Remembering the choice

Switching is CSS only, but CSS cannot remember a choice between page loads. `theme.js` does that: it stores the choice in `localStorage`, puts it on `<html>` as `data-theme="light|dark"` (and the class `.dark`), checks the matching radio of every switch and keeps other tabs in step. With _System_ the attribute is removed and the page follows the operating system. Your own CSS and scripts then have one place to look: `html[data-theme="dark"]`.

```html
<!-- 1. In <head>, before the stylesheets: no flash of the wrong theme on load -->
<script>(function(){try{var t=localStorage.getItem("oc-theme"),d=document.documentElement;if(t==="light"||t==="dark"){d.setAttribute("data-theme",t);if(t==="dark")d.classList.add("dark")}}catch(e){}})();</script>

<!-- 2. The script: npx omniaui copy-js theme  puts oc-theme.js in public/js -->
<script type="module" src="/js/oc-theme.js"></script>
```

In a bundler: `import { initTheme } from "@birdycom/omniaui/theme.js"` and call `initTheme(document, { storageKey: "oc-theme", darkClass: true })`. It returns `get()`, `set("dark")` and `stop()`, and fires `oc-theme-change` on `<html>` with `detail.choice` and `detail.theme`. A button with `data-oc-theme-set="light"` sets one value. A toggle or set button inside a `.oc-theme-scope` sets `data-theme` on that scope only (not on `<html>`, not in storage) and fires `oc-theme-change` on the scope.

### The class .dark (Tailwind, shadcn)

Does your app switch themes with a class on `<html>`, as Tailwind and shadcn do? `class="dark"` works the same as `data-theme="dark"`, and `class="light"` the same as `data-theme="light"`, also when the operating system is set the other way. On any other element the class themes only that part of the page. The class only sets `color-scheme`. Every theme token is `light-dark(light, dark)` and picks its value where it is used, so badges, alerts, buttons, fields, cards and tabs all follow without extra CSS. The theme tokens of OmniaCSS (`oc-theme.css`) do the same, so this also works without the components.

```css
/* Keep this: the class sets the color-scheme, light-dark() follows it */
.dark { color-scheme: dark; }

/* Avoid: resetting it on .dark makes every light-dark() pick the light value (dark text on a dark page) */
.dark { color-scheme: normal; }
```

Re-theme with the tokens, not with a second set of colors under `.dark`: set `--oc-primary`, `--oc-info` and the others to a `light-dark()` pair once, and both themes are covered. `--oc-info` (with `--oc-info-foreground`) sits next to `--oc-success`, `--oc-warning` and `--oc-destructive`; the info badge, alert and toast use it.

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens, so everything follows light and dark mode.

| Class / attribute | Description |
| --- | --- |
| `.oc-theme-switch` | The segmented group (a `<fieldset>` with three radio labels). |
| `input[name="oc-theme"]` | Values `system`, `light` and `dark`. A checked `light` or `dark` sets `color-scheme` on `:root`. |
| `.oc-theme-switch--icons` | Icons only: smaller labels, the text in `.oc-theme-switch__text` is hidden on screen but read aloud. |
| `.oc-theme-switch__text` | The label text next to a webicon (needed with `--icons`, so screen readers still say System, Light or Dark). |
| `.oc-theme-scope` | On any element: a switch inside it themes only that element (previews, embedded widgets). |
| `.oc-theme-img--light / --dark` | On two images (or any two elements): only the one for the chosen theme is shown. Follows the operating system, `data-theme`, the class `.light` / `.dark` and a switch on the page. |
| `.oc-theme-scope` with own brand colors | A scope that sets `--oc-brand-1` / `--oc-brand-2` gets matching accents (`--oc-accent-from` / `-to`) without declaring them again. |
| `.oc-theme-switch--cards` | Three large choice cards with the icon above the label, for a settings page; the chosen card has a border in the primary color. |
| `modes` (React) / `options` (Vue, Blade) | Which choices the switch offers, in that order; `['light', 'dark']` leaves out System. |
| `ThemeToggle text` / `<x-oc::theme-toggle text>` | The one-button toggle with the icon and the name of the theme a click gives, instead of a tooltip. |
| `data-oc-theme-toggle` | On a button: light and dark in one click (needs `theme.js`); `aria-pressed` is true in dark. |
| `data-oc-theme-set="system\|light\|dark"` | On a button: sets that value (needs `theme.js`). |
| `theme.js` | Remembers the choice, sets `data-theme` and `.dark` on `<html>`, keeps every switch, button and tab in step. |
| `<html data-theme="light\|dark">` | A fixed theme without a switch, or the value restored by the optional script. |
| `<html class="light\|dark">` | The same as `data-theme`, for apps that switch with a class (Tailwind, shadcn). On another element it themes that part only. |
| `--oc-info` / `--oc-info-foreground` | The info tone (theme token, light and dark), used by `.oc-badge--info`, `.oc-alert--info` and `.oc-toast--info`. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { ThemeSwitch } from "@birdycom/omniaui-react";
<ThemeSwitch />
<!-- Vue -->
import { OcThemeSwitch } from "@birdycom/omniaui-vue";
<OcThemeSwitch />
<!-- Laravel Blade -->
<x-oc::theme-switch />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/theme-switch.json` (also in the npm package).

### React

#### `<HeaderSettings>`

`.oc-header-settings`: language and theme together in the header, ghost buttons with tooltips under them.

| Prop | Type | Description |
| --- | --- | --- |
| `languages` | `LanguageMenuOption[]` | The languages (leave out for no language menu); flags come from the codes. |
| `language` | `string` |  |
| `onLanguageChange` | `(value: string) => void` |  |
| `languageLabel` | `string` | Word for "Language" (tooltip and menu). |
| `theme` | `"light" \| "dark"` | The theme (leave out for no theme button). |
| `onThemeChange` | `(theme: "light" \| "dark") => void` |  |
| `themeLabels` | `ThemeToggleProps["labels"]` |  |
| `label` | `string` | Name of the group for a screen reader (default "Settings"). |
| `children` | `ReactNode` | More buttons after the two (help, account). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange">`.

#### `<ThemeSwitch>`

`.oc-theme-switch` radio group. The CSS applies `color-scheme` through `:has()`, so no state is needed; `onChange` lets you persist the choice.

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `ThemeMode` |  |
| `defaultValue` | `ThemeMode` |  |
| `onChange` | `(mode: ThemeMode) => void` |  |
| `modes` | `ThemeMode[]` | Which modes to offer (default all three). |
| `name` | `string` | Radio group name (generated when omitted). |
| `as` | `"fieldset" \| "div"` | Render a `div role="radiogroup"` (compact app bars) instead of a `fieldset`. |
| `icons` | `boolean \| "text"` | Monitor / sun / moon webicons (inline SVG, built in): `true` shows only the icons (`--icons`, text for screen readers and as tooltip), `"text"` shows icon and text. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcHeaderSettings>`

Language and theme of an app header as one group of round ghost buttons with tooltips (0.17.0). v-model:language, v-model:theme. Default slot: more buttons after the two.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `languages` | `LanguageMenuItem[]` | — |  |
| `languageLabel` | `string` | `'Language'` |  |
| `themeLabels` | `{ toDark?: string; toLight?: string }` | — |  |
| `label` | `string` | `'Settings'` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:language` | `string` | — |
| `v-model:theme` | `'light' \| 'dark'` | — |

| Slot |
| --- |
| `default` |

#### `<OcThemeSwitch>`

System / light / dark switch (CSS only: color-scheme + :has()). v-model: 'system' | 'light' | 'dark'. `options` limits the choices; `as="div"` renders a role="radiogroup" div instead of a fieldset. `icons`: monitor / sun / moon webicons (inline SVG, built in); `true` = icons only (text for screen readers), `'text'` = icon + text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `Theme[]` | `() => ['system', 'light', 'dark']` |  |
| `as` | `'fieldset' \| 'div'` | `'fieldset'` |  |
| `label` | `string` | `'Color theme'` |  |
| `name` | `string` | — |  |
| `icons` | `boolean \| 'text'` | `false` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `Theme` | `'system'` |

#### `<OcThemeToggle>`

One button that switches between light and dark (0.17.0). v-model: 'light' | 'dark'. aria-pressed is true in dark; the tooltip says what a click does. text: icon and that text in the button instead of a tooltip.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ghost` | `boolean` | `true` |  |
| `labels` | `{ toDark?: string; toLight?: string }` | — |  |
| `text` | `boolean` | `false` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `'light' \| 'dark'` | `'light'` |

### Blade

#### `<x-oc::header-settings>`

| Prop | Default |
| --- | --- |
| `languages` | `[]` |
| `language` | `null` |
| `languageLabel` | `'Language'` |
| `theme` | `true` |
| `themeLabels` | `[]` |
| `label` | `'Settings'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`color-scheme`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color-scheme) | ✓ 81 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 68 | ✓ 81 | ✓ 96 | ✓ 13 | ✓ 13.0 | ✓ 58 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`:has`](https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:has) | ✓ 105 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 91 | ✓ 105 | ✓ 121 | ✓ 15.4 | ✓ 20.0 | ✓ 72 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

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
| `packages/ui/snippets/theme-switch.html` | Copy-paste markup |
| `packages/react/src/components/ThemeSwitch.tsx` / `packages/vue/src/components/OcThemeSwitch.vue` | Wrappers |
| `resources/views/components/theme-switch.blade.php` | Laravel: `<x-oc::theme-switch>` |
