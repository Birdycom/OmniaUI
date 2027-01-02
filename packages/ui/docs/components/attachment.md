# Attachment

Source: https://omniaui.eu/ui/components/attachment (version 0.19.10)

A file chip or an image preview for chat messages and composers. The icon tile shows the extension and is tinted per type (PDF, document, sheet, archive, image); the chip shows the name, the size and, in a composer, a remove button. Upload progress and errors are states on the same chip. Install with `npx omniaui add attachment`. [All components](../components.md).

## Examples

From top to bottom: file chips in a message, an image preview, and the row of files waiting in a composer (a pasted screenshot, an upload in progress and a file that is too large). The pictures are placeholders; use an `<img>`.

Hover a file chip or the picture: the frame lights up. In your app each one is a link to the file; in this preview they go nowhere.

#### Attachment

HTML:

```html
<div class="gap-1.2 grid inline-size-full max-inline-size-40">
  <ul class="oc-attachment-list" aria-label="Files in this message">
    <li><a class="oc-attachment oc-attachment--pdf" href="/files/quote.pdf"><span class="oc-attachment__icon" aria-hidden="true">PDF</span><span class="oc-attachment__body"><span class="oc-attachment__name">Quote kitchen Project 1 v2.pdf</span><span class="oc-attachment__size">1.2 MB</span></span></a></li>
    <li><a class="oc-attachment oc-attachment--sheet" href="/files/measurements.xlsx"><span class="oc-attachment__icon" aria-hidden="true">XLS</span><span class="oc-attachment__body"><span class="oc-attachment__name">Measurements ground floor.xlsx</span><span class="oc-attachment__size">86 KB</span></span></a></li>
    <li><a class="oc-attachment oc-attachment--doc" href="/files/contract.docx"><span class="oc-attachment__icon" aria-hidden="true">DOC</span><span class="oc-attachment__body"><span class="oc-attachment__name">Contract addendum.docx</span><span class="oc-attachment__size">240 KB</span></span></a></li>
    <li><a class="oc-attachment oc-attachment--zip" href="/files/plans.zip"><span class="oc-attachment__icon" aria-hidden="true">ZIP</span><span class="oc-attachment__body"><span class="oc-attachment__name">Plans architect.zip</span><span class="oc-attachment__size">14.8 MB</span></span></a></li>
  </ul>

  <a class="oc-attachment-image" href="/files/worktop-sample.jpg">
    <img src="/img/blocks/otp-split-photo.webp" alt="Photo of the stone worktop sample">
    <span class="oc-attachment-image__caption">worktop-sample.jpg · 2.1 MB</span>
  </a>

  <div class="oc-attachment-list" aria-label="Files to send">
    <div class="oc-attachment-thumb">
      <img src="/img/blocks/dashboard-01.jpg" alt="Pasted screenshot">
      <button type="button" class="oc-attachment__remove" aria-label="Remove screenshot.png">✕</button>
    </div>
    <div class="oc-attachment oc-attachment--pdf oc-attachment--uploading" style="--oc-attachment-progress:65%">
      <span class="oc-attachment__icon" aria-hidden="true">PDF</span>
      <span class="oc-attachment__body"><span class="oc-attachment__name">Delivery note 4471.pdf</span><span class="oc-attachment__size" role="status">Uploading… 65%</span></span>
      <button type="button" class="oc-attachment__remove" aria-label="Cancel upload of Delivery note 4471.pdf">✕</button>
    </div>
    <div class="oc-attachment oc-attachment--image oc-attachment--error">
      <span class="oc-attachment__icon" aria-hidden="true">HEIC</span>
      <span class="oc-attachment__body"><span class="oc-attachment__name">IMG_2048.heic</span><span class="oc-attachment__size">Larger than 25 MB</span></span>
      <button type="button" class="oc-attachment__remove" aria-label="Remove IMG_2048.heic">✕</button>
    </div>
  </div>
</div>
```

React:

```tsx
import { Attachment, AttachmentImage, AttachmentList, AttachmentThumb, type AttachmentFile } from "@birdycom/omniaui-react";

const files: AttachmentFile[] = [
  { name: "Quote kitchen Project 1 v2.pdf", size: "1.2 MB", href: "/files/quote.pdf" },
  { name: "Measurements ground floor.xlsx", size: "86 KB", href: "/files/measurements.xlsx" },
  { name: "Contract addendum.docx", size: "240 KB", href: "/files/contract.docx" },
  { name: "Plans architect.zip", size: "14.8 MB", href: "/files/plans.zip" },
];

export function Example() {
  return (
    <div className="gap-1.2 grid inline-size-full max-inline-size-40">
      {/* the type (icon color) and the icon text come from the extension */}
      <AttachmentList items={files} aria-label="Files in this message" />

      <AttachmentImage href="/files/worktop-sample.jpg" src="/img/blocks/otp-split-photo.webp" alt="Photo of the stone worktop sample" caption="worktop-sample.jpg · 2.1 MB" />

      <AttachmentList as="div" aria-label="Files to send">
        <AttachmentThumb src="/img/blocks/dashboard-01.jpg" alt="Pasted screenshot" removeLabel="Remove screenshot.png" onRemove={() => {}} />
        <Attachment name="Delivery note 4471.pdf" state="uploading" progress={65} size="Uploading… 65%" removable removeLabel="Cancel upload of Delivery note 4471.pdf" />
        <Attachment name="IMG_2048.heic" state="error" size="Larger than 25 MB" removable />
      </AttachmentList>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcAttachment, OcAttachmentImage, OcAttachmentList, OcAttachmentThumb } from "@birdycom/omniaui-vue";

const files = [
  { name: "Quote kitchen Project 1 v2.pdf", size: "1.2 MB", href: "/files/quote.pdf" },
  { name: "Measurements ground floor.xlsx", size: "86 KB", href: "/files/measurements.xlsx" },
  { name: "Contract addendum.docx", size: "240 KB", href: "/files/contract.docx" },
  { name: "Plans architect.zip", size: "14.8 MB", href: "/files/plans.zip" },
];
</script>

<template>
  <div class="gap-1.2 grid inline-size-full max-inline-size-40">
    <!-- the type (icon color) and the icon text come from the extension -->
    <OcAttachmentList :items="files" label="Files in this message" />

    <OcAttachmentImage href="/files/worktop-sample.jpg" src="/img/blocks/otp-split-photo.webp" alt="Photo of the stone worktop sample" caption="worktop-sample.jpg · 2.1 MB" />

    <OcAttachmentList as="div" label="Files to send">
      <OcAttachmentThumb src="/img/blocks/dashboard-01.jpg" alt="Pasted screenshot" remove-label="Remove screenshot.png" />
      <OcAttachment name="Delivery note 4471.pdf" state="uploading" :progress="65" size="Uploading… 65%" removable remove-label="Cancel upload of Delivery note 4471.pdf" />
      <OcAttachment name="IMG_2048.heic" state="error" size="Larger than 25 MB" removable />
    </OcAttachmentList>
  </div>
</template>
```

Blade:

```blade
<div class="gap-1.2 grid inline-size-full max-inline-size-40">
    {{-- the type (icon color) and the icon text come from the extension --}}
    <x-oc::attachment.list label="Files in this message" :items="[
        ['name' => 'Quote kitchen Project 1 v2.pdf', 'size' => '1.2 MB', 'href' => '/files/quote.pdf'],
        ['name' => 'Measurements ground floor.xlsx', 'size' => '86 KB', 'href' => '/files/measurements.xlsx'],
        ['name' => 'Contract addendum.docx', 'size' => '240 KB', 'href' => '/files/contract.docx'],
        ['name' => 'Plans architect.zip', 'size' => '14.8 MB', 'href' => '/files/plans.zip'],
    ]" />

    <x-oc::attachment.image href="/files/worktop-sample.jpg" src="/img/blocks/otp-split-photo.webp" alt="Photo of the stone worktop sample" caption="worktop-sample.jpg · 2.1 MB" />

    <x-oc::attachment.list as="div" label="Files to send">
        <x-oc::attachment.thumb src="/img/blocks/dashboard-01.jpg" alt="Pasted screenshot" remove-label="Remove screenshot.png" />
        <x-oc::attachment name="Delivery note 4471.pdf" state="uploading" :progress="65" size="Uploading… 65%" removable remove-label="Cancel upload of Delivery note 4471.pdf" />
        <x-oc::attachment name="IMG_2048.heic" state="error" size="Larger than 25 MB" removable />
    </x-oc::attachment.list>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class Attachment extends Component
{
    public function render()
    {
        return view('livewire.attachment');
    }
}

{{-- resources/views/livewire/attachment.blade.php --}}
<div>
    <div class="gap-1.2 grid inline-size-full max-inline-size-40">
        {{-- the type (icon color) and the icon text come from the extension --}}
        <x-oc::attachment.list label="Files in this message" :items="[
            ['name' => 'Quote kitchen Project 1 v2.pdf', 'size' => '1.2 MB', 'href' => '/files/quote.pdf'],
            ['name' => 'Measurements ground floor.xlsx', 'size' => '86 KB', 'href' => '/files/measurements.xlsx'],
            ['name' => 'Contract addendum.docx', 'size' => '240 KB', 'href' => '/files/contract.docx'],
            ['name' => 'Plans architect.zip', 'size' => '14.8 MB', 'href' => '/files/plans.zip'],
        ]" />

        <x-oc::attachment.image href="/files/worktop-sample.jpg" src="/img/blocks/otp-split-photo.webp" alt="Photo of the stone worktop sample" caption="worktop-sample.jpg · 2.1 MB" />

        <x-oc::attachment.list as="div" label="Files to send">
            <x-oc::attachment.thumb src="/img/blocks/dashboard-01.jpg" alt="Pasted screenshot" remove-label="Remove screenshot.png" />
            <x-oc::attachment name="Delivery note 4471.pdf" state="uploading" :progress="65" size="Uploading… 65%" removable remove-label="Cancel upload of Delivery note 4471.pdf" />
            <x-oc::attachment name="IMG_2048.heic" state="error" size="Larger than 25 MB" removable />
        </x-oc::attachment.list>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-1.2 grid inline-size-full max-inline-size-40">
      <ul class="oc-attachment-list" aria-label="Files in this message">
        <li><a class="oc-attachment oc-attachment--pdf" href="/files/quote.pdf"><span class="oc-attachment__icon" aria-hidden="true">PDF</span><span class="oc-attachment__body"><span class="oc-attachment__name">Quote kitchen Project 1 v2.pdf</span><span class="oc-attachment__size">1.2 MB</span></span></a></li>
        <li><a class="oc-attachment oc-attachment--sheet" href="/files/measurements.xlsx"><span class="oc-attachment__icon" aria-hidden="true">XLS</span><span class="oc-attachment__body"><span class="oc-attachment__name">Measurements ground floor.xlsx</span><span class="oc-attachment__size">86 KB</span></span></a></li>
        <li><a class="oc-attachment oc-attachment--doc" href="/files/contract.docx"><span class="oc-attachment__icon" aria-hidden="true">DOC</span><span class="oc-attachment__body"><span class="oc-attachment__name">Contract addendum.docx</span><span class="oc-attachment__size">240 KB</span></span></a></li>
        <li><a class="oc-attachment oc-attachment--zip" href="/files/plans.zip"><span class="oc-attachment__icon" aria-hidden="true">ZIP</span><span class="oc-attachment__body"><span class="oc-attachment__name">Plans architect.zip</span><span class="oc-attachment__size">14.8 MB</span></span></a></li>
      </ul>

      <a class="oc-attachment-image" href="/files/worktop-sample.jpg">
        <img src="/img/blocks/otp-split-photo.webp" alt="Photo of the stone worktop sample">
        <span class="oc-attachment-image__caption">worktop-sample.jpg · 2.1 MB</span>
      </a>

      <div class="oc-attachment-list" aria-label="Files to send">
        <div class="oc-attachment-thumb">
          <img src="/img/blocks/dashboard-01.jpg" alt="Pasted screenshot">
          <button type="button" class="oc-attachment__remove" aria-label="Remove screenshot.png">✕</button>
        </div>
        <div class="oc-attachment oc-attachment--pdf oc-attachment--uploading" style="--oc-attachment-progress:65%">
          <span class="oc-attachment__icon" aria-hidden="true">PDF</span>
          <span class="oc-attachment__body"><span class="oc-attachment__name">Delivery note 4471.pdf</span><span class="oc-attachment__size" role="status">Uploading… 65%</span></span>
          <button type="button" class="oc-attachment__remove" aria-label="Cancel upload of Delivery note 4471.pdf">✕</button>
        </div>
        <div class="oc-attachment oc-attachment--image oc-attachment--error">
          <span class="oc-attachment__icon" aria-hidden="true">HEIC</span>
          <span class="oc-attachment__body"><span class="oc-attachment__name">IMG_2048.heic</span><span class="oc-attachment__size">Larger than 25 MB</span></span>
          <button type="button" class="oc-attachment__remove" aria-label="Remove IMG_2048.heic">✕</button>
        </div>
      </div>
    </div>
    """
}
```

### Above a composer

Put the list of files to send right above the [chat composer](./chat-composer.md). The file input stays a native `<input type="file">`.

#### Above a composer

HTML:

```html
<div class="gap-0.5 grid inline-size-full max-inline-size-lg">
  <ul class="oc-attachment-list oc-attachment-list--stack" aria-label="Files to send">
    <li><div class="oc-attachment oc-attachment--image"><span class="oc-attachment__icon"><span class="oc-media-art oc-media-art--3" role="img" aria-label="Preview of screenshot-14-10.png"></span></span><span class="oc-attachment__body"><span class="oc-attachment__name">screenshot-14-10.png</span><span class="oc-attachment__size">412 KB</span></span><button type="button" class="oc-attachment__remove" aria-label="Remove screenshot-14-10.png">✕</button></div></li>
    <li><div class="oc-attachment oc-attachment--pdf"><span class="oc-attachment__icon" aria-hidden="true">PDF</span><span class="oc-attachment__body"><span class="oc-attachment__name">Floor plan kitchen.pdf</span><span class="oc-attachment__size">3.4 MB</span></span><button type="button" class="oc-attachment__remove" aria-label="Remove Floor plan kitchen.pdf">✕</button></div></li>
  </ul>
  <form class="oc-chat-composer oc-chat-composer--inline" action="/messages" method="post" aria-label="Message">
    <label class="oc-visually-hidden" for="oc-attachment-demo-input">Message</label>
    <textarea class="oc-chat-composer__input" id="oc-attachment-demo-input" rows="1" placeholder="Add a note to the files…"></textarea>
    <div class="oc-chat-composer__bar">
      <div class="oc-chat-composer__tools"><button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 6v11.5a4 4 0 0 1-4 4a4 4 0 0 1-4-4V5a2.5 2.5 0 0 1 2.5-2.5A2.5 2.5 0 0 1 13.5 5v10.5a1 1 0 0 1-1 1a1 1 0 0 1-1-1V6H10v9.5a2.5 2.5 0 0 0 2.5 2.5a2.5 2.5 0 0 0 2.5-2.5V5a4 4 0 0 0-4-4a4 4 0 0 0-4 4v12.5a5.5 5.5 0 0 0 5.5 5.5a5.5 5.5 0 0 0 5.5-5.5V6z"/></svg></button></div>
      <button type="submit" class="oc-chat-composer__send" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z"/></svg></button>
    </div>
  </form>
</div>
```

React:

```tsx
import { useState } from "react";
import { AttachmentList, ChatComposer, Webicon, type AttachmentFile } from "@birdycom/omniaui-react";

export function Example() {
  const [files, setFiles] = useState<AttachmentFile[]>([
    { name: "screenshot-14-10.png", size: "412 KB", image: "/uploads/screenshot-14-10.png", removable: true },
    { name: "Floor plan kitchen.pdf", size: "3.4 MB", removable: true },
  ]);
  return (
    <div className="gap-0.5 grid inline-size-full max-inline-size-lg">
      <AttachmentList stack items={files} aria-label="Files to send" onRemove={(_, i) => setFiles(files.filter((__, j) => j !== i))} />
      <ChatComposer
        inline
        placeholder="Add a note to the files…"
        tools={<button type="button" className="oc-chat-composer__tool" aria-label="Attach a file"><Webicon name="mdi:paperclip" /></button>}
        onSend={(text) => console.log("send", text, files)}
      />
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcAttachment, OcAttachmentList, OcChatComposer, OcWebicon } from "@birdycom/omniaui-vue";

const files = ref([
  { name: "screenshot-14-10.png", size: "412 KB", image: "/uploads/screenshot-14-10.png" },
  { name: "Floor plan kitchen.pdf", size: "3.4 MB" },
]);
const note = ref("");
const send = (text: string) => console.log("send", text, files.value);
</script>

<template>
  <div class="gap-0.5 grid inline-size-full max-inline-size-lg">
    <OcAttachmentList stack label="Files to send">
      <li v-for="(file, i) in files" :key="file.name">
        <OcAttachment v-bind="file" removable :remove-label="`Remove ${file.name}`" @remove="files.splice(i, 1)" />
      </li>
    </OcAttachmentList>
    <OcChatComposer v-model="note" inline placeholder="Add a note to the files…" @send="send">
      <template #tools>
        <button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><OcWebicon name="mdi:paperclip" /></button>
      </template>
    </OcChatComposer>
  </div>
</template>
```

Blade:

```blade
<div class="gap-0.5 grid inline-size-full max-inline-size-lg">
    {{-- removing a file is up to your app: the remove buttons are plain buttons --}}
    <x-oc::attachment.list stack label="Files to send" :items="[
        ['name' => 'screenshot-14-10.png', 'size' => '412 KB', 'image' => '/uploads/screenshot-14-10.png', 'removable' => true],
        ['name' => 'Floor plan kitchen.pdf', 'size' => '3.4 MB', 'removable' => true],
    ]" />
    <x-oc::chat-composer inline action="/messages" id="oc-attachment-demo-input" placeholder="Add a note to the files…">
        @csrf
        <x-slot:tools><button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><x-oc::webicon name="mdi:paperclip" /></button></x-slot:tools>
    </x-oc::chat-composer>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class AttachmentAboveAComposer extends Component
{
    public function render()
    {
        return view('livewire.attachment-above-a-composer');
    }
}

{{-- resources/views/livewire/attachment-above-a-composer.blade.php --}}
<div>
    <div class="gap-0.5 grid inline-size-full max-inline-size-lg">
        {{-- removing a file is up to your app: the remove buttons are plain buttons --}}
        <x-oc::attachment.list stack label="Files to send" :items="[
            ['name' => 'screenshot-14-10.png', 'size' => '412 KB', 'image' => '/uploads/screenshot-14-10.png', 'removable' => true],
            ['name' => 'Floor plan kitchen.pdf', 'size' => '3.4 MB', 'removable' => true],
        ]" />
        <x-oc::chat-composer inline action="/messages" id="oc-attachment-demo-input" placeholder="Add a note to the files…">
            @csrf
            <x-slot:tools><button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><x-oc::webicon name="mdi:paperclip" /></button></x-slot:tools>
        </x-oc::chat-composer>
    </div>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.5 grid inline-size-full max-inline-size-lg">
      <ul class="oc-attachment-list oc-attachment-list--stack" aria-label="Files to send">
        <li><div class="oc-attachment oc-attachment--image"><span class="oc-attachment__icon"><span class="oc-media-art oc-media-art--3" role="img" aria-label="Preview of screenshot-14-10.png"></span></span><span class="oc-attachment__body"><span class="oc-attachment__name">screenshot-14-10.png</span><span class="oc-attachment__size">412 KB</span></span><button type="button" class="oc-attachment__remove" aria-label="Remove screenshot-14-10.png">✕</button></div></li>
        <li><div class="oc-attachment oc-attachment--pdf"><span class="oc-attachment__icon" aria-hidden="true">PDF</span><span class="oc-attachment__body"><span class="oc-attachment__name">Floor plan kitchen.pdf</span><span class="oc-attachment__size">3.4 MB</span></span><button type="button" class="oc-attachment__remove" aria-label="Remove Floor plan kitchen.pdf">✕</button></div></li>
      </ul>
      <form class="oc-chat-composer oc-chat-composer--inline" action="/messages" method="post" aria-label="Message">
        <label class="oc-visually-hidden" for="oc-attachment-demo-input">Message</label>
        <textarea class="oc-chat-composer__input" id="oc-attachment-demo-input" rows="1" placeholder="Add a note to the files…"></textarea>
        <div class="oc-chat-composer__bar">
          <div class="oc-chat-composer__tools"><button type="button" class="oc-chat-composer__tool" aria-label="Attach a file"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 6v11.5a4 4 0 0 1-4 4a4 4 0 0 1-4-4V5a2.5 2.5 0 0 1 2.5-2.5A2.5 2.5 0 0 1 13.5 5v10.5a1 1 0 0 1-1 1a1 1 0 0 1-1-1V6H10v9.5a2.5 2.5 0 0 0 2.5 2.5a2.5 2.5 0 0 0 2.5-2.5V5a4 4 0 0 0-4-4a4 4 0 0 0-4 4v12.5a5.5 5.5 0 0 0 5.5 5.5a5.5 5.5 0 0 0 5.5-5.5V6z"/></svg></button></div>
          <button type="submit" class="oc-chat-composer__send" aria-label="Send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2l-15 2z"/></svg></button>
        </div>
      </form>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-attachment.css`. Colors are Omnia theme tokens only.

| Class / attribute | Description |
| --- | --- |
| `.oc-attachment-list (--stack)` | Wrapping row of chips, or one per line at full width |
| `.oc-attachment` | File chip (link or div), max 20rem wide |
| `--pdf / --doc / --sheet / --zip / --image` | Tint of the icon tile per file type |
| `--uploading` + `--oc-attachment-progress` | Progress line along the bottom (set the percentage inline) |
| `--error` | Red border and message |
| `.oc-attachment__icon` | Page tile with the extension, or an `img` for a small preview |
| `.oc-attachment__body / __name / __size` | Name (truncates) and size or status |
| `button.oc-attachment__remove` | Round remove button |
| `a.oc-attachment-image / __caption` | Image preview in a message (4 : 3) with an optional caption |
| `.oc-attachment-thumb` | Square thumbnail with a remove button on top |

### Platform features used

| Feature | Role |
| --- | --- |
| `clip-path` + gradient | Page tile with a folded corner |
| `color-mix()` | Type tint from a theme token |
| Custom property | Upload progress without a script |

### Accessibility and keyboard

- A chip that opens or downloads the file is a link (`<a href download>`); in a composer it is a plain`div`with a remove`<button>`. The link and the button are separate tab stops.
- The extension tile is decorative (`aria-hidden="true"`): the file name already says the type. Image previews need`alt`text.
- Remove buttons need an`aria-label`with the file name ("Remove Floor plan kitchen.pdf"), so a list of them stays clear.
- Put`role="status"`on the size text while uploading, so progress and errors are announced. The error state uses words as well as color.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Attachment } from "@birdycom/omniaui-react";
<Attachment />
<!-- Vue -->
import { OcAttachment } from "@birdycom/omniaui-vue";
<OcAttachment />
<!-- Laravel Blade -->
<x-oc::attachment />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/attachment.json` (also in the npm package).

### React

#### `<Attachment>`

`.oc-attachment` file chip: icon tile, name, size and an optional remove button.

| Prop | Type | Description |
| --- | --- | --- |
| `onRemove` | `() => void` |  |
| `name` _required_ | `string` |  |
| `size` | `ReactNode` | "1.2 MB", or the error text when `state` is "error". |
| `type` | `AttachmentType` | Icon tint. Derived from the extension when empty. |
| `ext` | `string` | Text in the icon tile (default: the extension, e.g. "PDF", "XLS"). |
| `href` | `string` | Download link (the chip becomes an `<a download>` unless it is removable). |
| `image` | `string` | Small preview image in the icon tile. |
| `state` | `"uploading" \| "error"` |  |
| `progress` | `number` | Upload progress in % (shown while uploading). |
| `removable` | `boolean` | Show the remove button (composer). |
| `removeLabel` | `string` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "type">`.

### Vue

#### `<OcAttachment>`

File chip (same markup as snippets/attachment.html): icon tile by type, name, size, upload / error state and remove button. With href (and not removable) it is an <a download>. Emits: remove. Classes: .oc-attachment(--pdf/--doc/--sheet/--zip/--image, --uploading/--error) __icon __body __name __size __remove; --oc-attachment-progress while uploading.

| Event | Arguments |
| --- | --- |
| `remove` | — |

#### `<OcAttachmentImage>`

Image preview inside a message (4 : 3, same markup as snippets/attachment.html). No src = placeholder art. Classes: .oc-attachment-image, __caption

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — |  |
| `src` | `string` | — |  |
| `alt` _required_ | `string` | — |  |
| `art` | `number` | — |  |
| `caption` | `string` | — |  |

#### `<OcAttachmentList>`

Wrapping row of file chips (snippets/attachment.html). items = AttachmentFile[]; slot default replaces them. 0.18.1: no demo files; nothing renders without items or slot. stack = one per line. as = ul (default) or div. Emits: remove(file, index). Classes: .oc-attachment-list(--stack)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `AttachmentFile[]` | `() => []` |  |
| `stack` | `boolean` | — |  |
| `as` | `'ul' \| 'div'` | `'ul'` |  |
| `label` | `string` | `'Files in this message'` |  |

| Event | Arguments |
| --- | --- |
| `remove` | file: AttachmentFile, index: number |

| Slot |
| --- |
| `default` |

#### `<OcAttachmentThumb>`

Square thumbnail of a pasted screenshot (snippets/attachment.html). removeLabel adds the remove button. Emits: remove.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — |  |
| `alt` _required_ | `string` | — |  |
| `art` | `number` | — |  |
| `removeLabel` | `string` | — |  |
| `as` | `'div' \| 'span'` | `'div'` |  |

| Event | Arguments |
| --- | --- |
| `remove` | — |

### Blade

#### `<x-oc::attachment>`

| Prop | Default |
| --- | --- |
| `name` | `''` |
| `size` | `null` |
| `type` | `null` |
| `ext` | `null` |
| `href` | `null` |
| `image` | `null` |
| `state` | `null` |
| `progress` | `0` |
| `removable` | `false` |
| `removeLabel` | `null` |

#### `<x-oc::attachment.image>`

| Prop | Default |
| --- | --- |
| `href` | `null` |
| `src` | `null` |
| `alt` | `''` |
| `art` | `null` |
| `caption` | `null` |

#### `<x-oc::attachment.list>`

| Prop | Default |
| --- | --- |
| `items` | `[]` |
| `stack` | `false` |
| `as` | `'ul'` |
| `label` | `'Files in this message'` |

#### `<x-oc::attachment.thumb>`

| Prop | Default |
| --- | --- |
| `src` | `null` |
| `alt` | `''` |
| `art` | `null` |
| `removeLabel` | `null` |
| `as` | `'div'` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`clip-path`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path) | ✓ 55 (earlier ◐ -webkit- 23) | ✓ 79 | ✓ 3.5 | ✓ 9.1 (earlier ◐ -webkit- 7) | ✓ 42 (earlier ◐ -webkit- 15) | ✓ 55 (earlier ◐ -webkit- 25) | ✓ 4 | ✓ 9.3 (earlier ◐ -webkit- 7) | ✓ 6.0 (earlier ◐ -webkit- 1.5) | ✓ 42 (earlier ◐ -webkit- 14) |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`object-fit`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit) | ✓ 32 | ✓ 79 | ✓ 36 | ✓ 10 | ✓ 19 | ✓ 32 | ✓ 36 | ✓ 10 | ✓ 2.0 | ✓ 19 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-attachment.css` | Styles |
| `packages/ui/snippets/attachment.html` | Markup |
