# Avatar picker

Source: https://omniaui.eu/ui/components/avatar-picker (version 0.19.11)

Pick a profile picture or a company logo: the preview (initials until there is an image), Upload and Remove, and dropping an image on it. The file input is a real `<input type="file">` inside the preview, so the form sends the file; `form-extras.js` shows the preview. [All components](../components.md).

## Example

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/avatar-picker.html`.

### Avatar and logo

Only images are taken: pick a PDF through "All files" and the picker refuses it with a message. The profile picture also has a 2 MB limit (`data-oc-max-kb`).

#### Avatar picker

HTML:

```html
<div class="gap-1.5 grid">
<div class="oc-avatar-picker" data-oc-max-kb="2048">
  <label class="oc-avatar-picker__preview oc-tooltip" for="oc-avatar-me" data-tooltip="Choose an image">
    <span data-oc-initials="">C1</span>
    <input class="oc-avatar-picker__file" id="oc-avatar-me" type="file" accept="image/png,image/jpeg,image/webp">
  </label>
  <div class="oc-avatar-picker__text">
    <span class="oc-avatar-picker__label">Profile picture</span>
    <span class="oc-avatar-picker__hint">PNG, JPG or WebP up to 2 MB, at least 256 × 256 px. Drop an image on the circle.</span>
    <div class="oc-avatar-picker__actions">
      <button type="button" class="oc-btn oc-btn--outline oc-btn--sm" data-oc-avatar-upload=""><iconify-icon icon="mdi:upload" aria-hidden="true"></iconify-icon>Upload</button>
      <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-avatar-remove=""><iconify-icon icon="mdi:close" aria-hidden="true"></iconify-icon>Remove</button>
    </div>
  </div>
</div>
<div class="oc-avatar-picker oc-avatar-picker--square oc-avatar-picker--logo">
  <label class="oc-avatar-picker__preview oc-tooltip" for="oc-logo-company" data-tooltip="Choose an image">
    <span data-oc-initials="">CO</span>
    <input class="oc-avatar-picker__file" id="oc-logo-company" type="file" accept="image/svg+xml,image/png">
  </label>
  <div class="oc-avatar-picker__text">
    <span class="oc-avatar-picker__label">Company logo</span>
    <span class="oc-avatar-picker__hint">SVG or PNG on a transparent background.</span>
    <div class="oc-avatar-picker__actions">
      <button type="button" class="oc-btn oc-btn--outline oc-btn--sm" data-oc-avatar-upload=""><iconify-icon icon="mdi:upload" aria-hidden="true"></iconify-icon>Upload</button>
      <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-avatar-remove=""><iconify-icon icon="mdi:close" aria-hidden="true"></iconify-icon>Remove</button>
    </div>
  </div>
</div>
</div>
```

React:

```tsx
import { AvatarPicker } from "@birdycom/omniaui-react";
import { useState } from "react";

export function Example() {
  const [avatar, setAvatar] = useState<File | null>(null);
  const [logo, setLogo] = useState<File | null>(null);

  return (
    <div className="gap-1.5 grid">
      <AvatarPicker
        name="avatar"
        initials="C1"
        accept="image/png,image/jpeg,image/webp"
        maxKb={2048}
        hint="PNG, JPG or WebP up to 2 MB, at least 256 × 256 px. Drop an image on the circle."
        onChange={(file) => setAvatar(file)}
      />
      <AvatarPicker
        name="logo"
        initials="CO"
        label="Company logo"
        logo
        accept="image/svg+xml,image/png"
        hint="SVG or PNG on a transparent background."
        onChange={(file) => setLogo(file)}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAvatarPicker } from "@birdycom/omniaui-vue";
import { ref } from "vue";

const avatar = ref<File | null>(null);
const logo = ref<File | null>(null);
</script>

<template>
  <div class="gap-1.5 grid">
    <OcAvatarPicker
      name="avatar"
      initials="C1"
      accept="image/png,image/jpeg,image/webp"
      :max-kb="2048"
      hint="PNG, JPG or WebP up to 2 MB, at least 256 × 256 px. Drop an image on the circle."
      @change="avatar = $event"
    />
    <OcAvatarPicker
      name="logo"
      initials="CO"
      label="Company logo"
      logo
      accept="image/svg+xml,image/png"
      hint="SVG or PNG on a transparent background."
      @change="logo = $event"
    />
  </div>
</template>
```

Blade:

```blade
<div class="gap-1.5 grid">
    <x-oc::avatar-picker name="avatar" id="oc-avatar-me" initials="C1" accept="image/png,image/jpeg,image/webp" :max-kb="2048"
        hint="PNG, JPG or WebP up to 2 MB, at least 256 × 256 px. Drop an image on the circle." />
    <x-oc::avatar-picker name="logo" id="oc-logo-company" initials="CO" label="Company logo" logo accept="image/svg+xml,image/png"
        hint="SVG or PNG on a transparent background." />
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Attributes\Validate;
use Livewire\Component;
use Livewire\WithFileUploads;

class AvatarPicker extends Component
{
    use WithFileUploads;

    #[Validate('nullable|image|mimes:png,jpg,jpeg,webp|max:2048')]
    public $avatar;

    #[Validate('nullable|mimes:svg,png|max:1024')]
    public $logo;

    public function save(): void
    {
        $this->validate();

        if ($this->avatar) {
            $this->avatar->store('avatars', 'public');
        }
        if ($this->logo) {
            $this->logo->store('logos', 'public');
        }
    }

    public function render()
    {
        return view('livewire.avatar-picker');
    }
}

{{-- resources/views/livewire/avatar-picker.blade.php --}}
<form wire:submit="save" class="gap-1.5 grid">
    {{-- wire:model goes to the file input; the preview shows the new image at once --}}
    <x-oc::avatar-picker name="avatar" wire:model="avatar" id="oc-avatar-me" initials="C1" accept="image/png,image/jpeg,image/webp" :max-kb="2048"
        hint="PNG, JPG or WebP up to 2 MB, at least 256 × 256 px. Drop an image on the circle." />
    <x-oc::avatar-picker name="logo" wire:model="logo" id="oc-logo-company" initials="CO" label="Company logo" logo accept="image/svg+xml,image/png"
        hint="SVG or PNG on a transparent background." />
    <div><x-oc::button type="submit">Save</x-oc::button></div>
</form>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:close mdi:upload --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.5 grid">
    <div class="oc-avatar-picker" data-oc-max-kb="2048">
      <label class="oc-avatar-picker__preview oc-tooltip" for="oc-avatar-me" data-tooltip="Choose an image">
        <span data-oc-initials="">C1</span>
        <input class="oc-avatar-picker__file" id="oc-avatar-me" type="file" accept="image/png,image/jpeg,image/webp">
      </label>
      <div class="oc-avatar-picker__text">
        <span class="oc-avatar-picker__label">Profile picture</span>
        <span class="oc-avatar-picker__hint">PNG, JPG or WebP up to 2 MB, at least 256 × 256 px. Drop an image on the circle.</span>
        <div class="oc-avatar-picker__actions">
          <button type="button" class="oc-btn oc-btn--outline oc-btn--sm" data-oc-avatar-upload="">${my_app.icons.webicon("mdi:upload")}Upload</button>
          <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-avatar-remove="">${my_app.icons.webicon("mdi:close")}Remove</button>
        </div>
      </div>
    </div>
    <div class="oc-avatar-picker oc-avatar-picker--square oc-avatar-picker--logo">
      <label class="oc-avatar-picker__preview oc-tooltip" for="oc-logo-company" data-tooltip="Choose an image">
        <span data-oc-initials="">CO</span>
        <input class="oc-avatar-picker__file" id="oc-logo-company" type="file" accept="image/svg+xml,image/png">
      </label>
      <div class="oc-avatar-picker__text">
        <span class="oc-avatar-picker__label">Company logo</span>
        <span class="oc-avatar-picker__hint">SVG or PNG on a transparent background.</span>
        <div class="oc-avatar-picker__actions">
          <button type="button" class="oc-btn oc-btn--outline oc-btn--sm" data-oc-avatar-upload="">${my_app.icons.webicon("mdi:upload")}Upload</button>
          <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-avatar-remove="">${my_app.icons.webicon("mdi:close")}Remove</button>
        </div>
      </div>
    </div>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-avatar-picker` | Preview and text side by side. |
| `label.oc-avatar-picker__preview` | The preview; clicking it opens the file dialog (the file input fills it, invisible). |
| `[data-oc-initials]` | Shown until an image is picked. |
| `[data-oc-avatar-upload] / [data-oc-avatar-remove]` | Open the dialog / go back to the initials. Remove only shows while there is an image. |
| `.oc-avatar-picker--square / --logo` | Rounded square; `--logo` fits the whole image on white (no crop). |
| `accept` on the file input | Which files are allowed (`image/png,image/jpeg`, `.svg`). The browser's "All files" option still lets a PDF through, so the script checks again and refuses it. |
| `data-oc-max-kb` | Optional size limit in KB on `.oc-avatar-picker`; `data-oc-type-error` / `data-oc-size-error` replace the messages. |
| `.oc-avatar-picker__error` / `.is-invalid` | Added by the script when a file is refused: the reason in red (`role="alert"`) and a red outline. |
| `oc-avatar-change` | Event with `detail.file` (the File, or null after Remove). |
| `oc-avatar-invalid` | Event with `detail.file` and `detail.reason` when a file is refused. |

Send the file with the form (the input has a `name` in your app) or upload it yourself on `oc-avatar-change`. In Blade, `wire:model` (0.17.0) goes to the file input, so a Livewire component with `WithFileUploads` receives the file (see the Livewire tab); `input-attributes` adds more attributes to the input. Check the type and size on the server too: the browser check is for the user, not for security.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { AvatarPicker } from "@birdycom/omniaui-react";
<AvatarPicker />
<!-- Vue -->
import { OcAvatarPicker } from "@birdycom/omniaui-vue";
<OcAvatarPicker />
<!-- Laravel Blade -->
<x-oc::avatar-picker />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/avatar-picker.json` (also in the npm package).

### React

#### `<AvatarPicker>`

Avatar or logo picker with a preview, Upload and Remove, and drag and drop (`.oc-avatar-picker`).

| Prop | Type | Description |
| --- | --- | --- |
| `initials` _required_ | `string` |  |
| `label` | `string` |  |
| `hint` | `string` |  |
| `logo` | `boolean` | Rounded square and contain-fit (a company logo). |
| `name` | `string` | Name of the file input (sent with the form). |
| `accept` | `string` |  |
| `maxKb` | `number` | Refuse larger files (KB); the reason shows under the buttons. |
| `inputProps` | `InputHTMLAttributes<HTMLInputElement>` |  |
| `onChange` | `(file: File \| null) => void` |  |
| `onInvalid` | `(file: File, reason: string) => void` | A refused file (wrong type for accept, or larger than maxKb) and the reason. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "onInvalid">`.

### Vue

#### `<OcAvatarPicker>`

Avatar or logo picker with a preview, Upload and Remove, and drag and drop. Emits change (File or null) and invalid (File, reason) for a wrong type or a file over maxKb.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initials` _required_ | `string` | — |  |
| `label` | `string` | `'Profile picture'` |  |
| `hint` | `string` | — |  |
| `logo` | `boolean` | `false` |  |
| `name` | `string` | — |  |
| `accept` | `string` | `'image/*'` |  |
| `maxKb` | `number` | — |  |

| Event | Arguments |
| --- | --- |
| `change` | file: File \| null |
| `invalid` | file: File, reason: string |

### Blade

#### `<x-oc::avatar-picker>`

| Prop | Default |
| --- | --- |
| `initials` | `''` |
| `name` | `'avatar'` |
| `id` | `null` |
| `label` | `'Profile picture'` |
| `hint` | `null` |
| `logo` | `false` |
| `src` | `null` |
| `accept` | `'image/*'` |
| `maxKb` | `null` |
| `inputAttributes` | `[]` |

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
| `packages/ui/src/parts/forms-avatar-picker.css` | Styles |
| `packages/ui/snippets/avatar-picker.html` | Copy-paste markup |
| `packages/react/src/components/AvatarPicker.tsx` / `packages/vue/src/components/OcAvatarPicker.vue` | Wrappers |
| `resources/views/components/avatar-picker.blade.php` | Laravel: `<x-oc::avatar-picker>` |
