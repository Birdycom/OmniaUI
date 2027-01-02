# Rich text

Source: https://omniaui.eu/ui/components/rich-text (version 0.19.10)

A small editor for mail texts, templates and signatures: bold, italic, underline, bulleted and numbered lists, links, images, clear formatting, undo and redo. Text pasted from Outlook or Word keeps its tables, colours and fonts; everything that comes in is sanitized. Template tokens such as `{customer}` stay plain text. [All components](../components.md).

## Examples

Markup and CSS, with `rich-text.js` for the behaviour. The editing engine ([squire-rte](https://github.com/neilj/Squire), MIT) and the sanitizer ([DOMPurify](https://github.com/cure53/DOMPurify)) are installed by your app and passed in, so they are only in the bundles that use them. The markup is also the snippet `packages/ui/snippets/rich-text.html`.

### Mail text

Select text and use the toolbar or the shortcuts (Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+K for a link). The tokens between braces are plain text that your app fills in. The HTML goes to the form in a hidden input (`name`) and to `onChange` / `v-model` / the Livewire property.

#### Rich text - mail text

HTML:

```html
<!-- once: npm install squire-rte dompurify, then npx omniaui copy-js squire purify rich-text -->
<script type="module" src="/js/oc-squire.js"></script>
<script type="module" src="/js/oc-purify.js"></script>
<script type="module" src="/js/oc-rich-text.js"></script>

<form method="post" action="/templates/1">
  <!-- the script draws the toolbar when the markup has none; the full markup is the snippet rich-text.html -->
  <div class="inline-size-full max-inline-size-40">
    <div class="oc-rich-text" id="rt-mail" data-oc-rich-text="" data-placeholder="Write your message">
      <div class="oc-rich-text__toolbar" role="toolbar" aria-label="Formatting" aria-controls="rt-mail-content">
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bold" aria-pressed="false" aria-label="Bold" data-tooltip="Bold (Ctrl+B)">
            <iconify-icon icon="mdi:format-bold" aria-hidden="true"></iconify-icon>
          </button>
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="italic" aria-pressed="false" aria-label="Italic" data-tooltip="Italic (Ctrl+I)">
            <iconify-icon icon="mdi:format-italic" aria-hidden="true"></iconify-icon>
          </button>
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="underline" aria-pressed="false" aria-label="Underline" data-tooltip="Underline (Ctrl+U)">
            <iconify-icon icon="mdi:format-underline" aria-hidden="true"></iconify-icon>
          </button>
        </div>
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bulletList" aria-pressed="false" aria-label="Bulleted list" data-tooltip="Bulleted list">
            <iconify-icon icon="mdi:format-list-bulleted" aria-hidden="true"></iconify-icon>
          </button>
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="numberedList" aria-pressed="false" aria-label="Numbered list" data-tooltip="Numbered list">
            <iconify-icon icon="mdi:format-list-numbered" aria-hidden="true"></iconify-icon>
          </button>
        </div>
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="link" aria-pressed="false" aria-label="Link" data-tooltip="Link (Ctrl+K)" popovertarget="rt-mail-link">
            <iconify-icon icon="mdi:link-variant" aria-hidden="true"></iconify-icon>
          </button>
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="image" aria-label="Image" data-tooltip="Image">
            <iconify-icon icon="mdi:image-outline" aria-hidden="true"></iconify-icon>
          </button>
        </div>
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="clear" aria-label="Clear formatting" data-tooltip="Clear formatting">
            <iconify-icon icon="mdi:format-clear" aria-hidden="true"></iconify-icon>
          </button>
        </div>
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="undo" aria-label="Undo" data-tooltip="Undo (Ctrl+Z)">
            <iconify-icon icon="mdi:undo" aria-hidden="true"></iconify-icon>
          </button>
          <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="redo" aria-label="Redo" data-tooltip="Redo (Ctrl+Y)">
            <iconify-icon icon="mdi:redo" aria-hidden="true"></iconify-icon>
          </button>
        </div>
      </div>
      <div class="oc-rich-text__content" id="rt-mail-content" aria-label="Mail text" data-placeholder="Write your message"></div>
      <div class="oc-popover oc-rich-text__link" id="rt-mail-link" popover="">
        <label class="oc-field-label" for="rt-mail-link-url">Link address</label>
        <input class="oc-input" id="rt-mail-link-url" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://" aria-describedby="rt-mail-link-error">
        <p class="oc-field-error oc-rich-text__link-error" id="rt-mail-link-error"></p>
        <div class="oc-rich-text__link-actions">
          <button type="button" class="oc-btn oc-btn--sm" data-oc-rt-link="apply">Apply</button>
          <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">Remove link</button>
        </div>
      </div>
      <input type="file" class="oc-rich-text__file" accept="image/png,image/jpeg,image/gif,image/webp" hidden tabindex="-1" aria-hidden="true">
      <input type="hidden" class="oc-rich-text__value" name="body" value="<div>Dear {customer},</div><div><br></div><div>Your order <b>{order_number}</b> is ready. Pick it up at the shop, or we deliver it on <u>{delivery_date}</u>.</div><ul><li>Opening hours: Monday to Friday, 9:00 to 17:00</li><li>Questions? Mail <a href=&quot;mailto:info@company1.example&quot;>info@company1.example</a></li></ul><div>Kind regards,</div><div>Company 1</div>">
      <p class="oc-rich-text__notice" id="rt-mail-notice" role="status" aria-live="polite"></p>
    </div>
  </div>
  <button type="submit" class="oc-btn">Save template</button>
</form>
<script>
  document.addEventListener("oc-rich-text-change", (e) => console.log(e.detail.html));
</script>
```

React:

```tsx
import { useState } from "react";
import Squire from "squire-rte";
import DOMPurify from "dompurify";
import { RichText, Button } from "@birdycom/omniaui-react";

export function MailText() {
  const [body, setBody] = useState(
    '<div>Dear {customer},</div><div><br></div><div>Your order <b>{order_number}</b> is ready. Pick it up at the shop, or we deliver it on <u>{delivery_date}</u>.</div><ul><li>Opening hours: Monday to Friday, 9:00 to 17:00</li><li>Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a></li></ul><div>Kind regards,</div><div>Company 1</div>'
  );

  return (
    <div className="inline-size-full max-inline-size-40">
      <form method="post" action="/templates/1">
        <RichText
          engine={Squire}
          sanitize={DOMPurify}
          value={body}
          onChange={setBody}
          name="body"
          label="Mail text"
          placeholder="Write your message"
        />
        <Button type="submit">Save template</Button>
      </form>
    </div>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import Squire from "squire-rte";
import DOMPurify from "dompurify";
import { OcRichText, OcButton } from "@birdycom/omniaui-vue";

const body = ref(
  '<div>Dear {customer},</div><div><br></div><div>Your order <b>{order_number}</b> is ready. Pick it up at the shop, or we deliver it on <u>{delivery_date}</u>.</div><ul><li>Opening hours: Monday to Friday, 9:00 to 17:00</li><li>Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a></li></ul><div>Kind regards,</div><div>Company 1</div>'
);
</script>

<template>
  <div class="inline-size-full max-inline-size-40">
    <form method="post" action="/templates/1">
      <OcRichText
        v-model="body"
        :engine="Squire"
        :sanitize="DOMPurify"
        name="body"
        label="Mail text"
        placeholder="Write your message"
      />
      <OcButton type="submit">Save template</OcButton>
    </form>
  </div>
</template>
```

Blade:

```blade
{{-- once in the layout (npm install squire-rte dompurify; npx omniaui copy-js squire purify rich-text):
<script type="module" src="/js/oc-squire.js"></script>
<script type="module" src="/js/oc-purify.js"></script>
<script type="module" src="/js/oc-rich-text.js"></script> --}}
@php
    $template = '<div>Dear {customer},</div><div><br></div><div>Your order <b>{order_number}</b> is ready. Pick it up at the shop, or we deliver it on <u>{delivery_date}</u>.</div><ul><li>Opening hours: Monday to Friday, 9:00 to 17:00</li><li>Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a></li></ul><div>Kind regards,</div><div>Company 1</div>';
@endphp
<form method="post" action="/templates/1">
    @csrf
    <x-oc::rich-text name="body" label="Mail text" placeholder="Write your message"
        :value="old('body', $template)" />
    <button type="submit" class="oc-btn">Save template</button>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class MailTemplate extends Component
{
    public string $body = '<div>Dear {customer},</div><div><br></div><div>Your order <b>{order_number}</b> is ready. Pick it up at the shop, or we deliver it on <u>{delivery_date}</u>.</div><ul><li>Opening hours: Monday to Friday, 9:00 to 17:00</li><li>Questions? Mail <a href="mailto:info@company1.example">info@company1.example</a></li></ul><div>Kind regards,</div><div>Company 1</div>';

    public function save(): void
    {
        // Sanitize $this->body on the server (an HTML purifier) before you store or send it.
    }

    public function render()
    {
        return view('livewire.mail-template');
    }
}

{{-- resources/views/livewire/mail-template.blade.php --}}
<div>
    <x-oc::wire.rich-text model="body" label="Mail text" placeholder="Write your message" />
    <button type="button" class="oc-btn" wire:click="save">Save template</button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:format-bold mdi:format-clear mdi:format-italic mdi:format-list-bulleted mdi:format-list-numbered mdi:format-underline mdi:image-outline mdi:link-variant mdi:redo mdi:undo --out icons.blood
pub fn example() -> html.Html {
    html"""
    <!-- once: npm install squire-rte dompurify, then npx omniaui copy-js squire purify rich-text -->
    <script type="module" src="/js/oc-squire.js"></script>
    <script type="module" src="/js/oc-purify.js"></script>
    <script type="module" src="/js/oc-rich-text.js"></script>

    <form method="post" action="/templates/1">
      <!-- the script draws the toolbar when the markup has none; the full markup is the snippet rich-text.html -->
      <div class="inline-size-full max-inline-size-40">
        <div class="oc-rich-text" id="rt-mail" data-oc-rich-text="" data-placeholder="Write your message">
          <div class="oc-rich-text__toolbar" role="toolbar" aria-label="Formatting" aria-controls="rt-mail-content">
            <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bold" aria-pressed="false" aria-label="Bold" data-tooltip="Bold (Ctrl+B)">
                ${my_app.icons.webicon("mdi:format-bold")}
              </button>
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="italic" aria-pressed="false" aria-label="Italic" data-tooltip="Italic (Ctrl+I)">
                ${my_app.icons.webicon("mdi:format-italic")}
              </button>
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="underline" aria-pressed="false" aria-label="Underline" data-tooltip="Underline (Ctrl+U)">
                ${my_app.icons.webicon("mdi:format-underline")}
              </button>
            </div>
            <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bulletList" aria-pressed="false" aria-label="Bulleted list" data-tooltip="Bulleted list">
                ${my_app.icons.webicon("mdi:format-list-bulleted")}
              </button>
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="numberedList" aria-pressed="false" aria-label="Numbered list" data-tooltip="Numbered list">
                ${my_app.icons.webicon("mdi:format-list-numbered")}
              </button>
            </div>
            <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="link" aria-pressed="false" aria-label="Link" data-tooltip="Link (Ctrl+K)" popovertarget="rt-mail-link">
                ${my_app.icons.webicon("mdi:link-variant")}
              </button>
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="image" aria-label="Image" data-tooltip="Image">
                ${my_app.icons.webicon("mdi:image-outline")}
              </button>
            </div>
            <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="clear" aria-label="Clear formatting" data-tooltip="Clear formatting">
                ${my_app.icons.webicon("mdi:format-clear")}
              </button>
            </div>
            <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="undo" aria-label="Undo" data-tooltip="Undo (Ctrl+Z)">
                ${my_app.icons.webicon("mdi:undo")}
              </button>
              <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="redo" aria-label="Redo" data-tooltip="Redo (Ctrl+Y)">
                ${my_app.icons.webicon("mdi:redo")}
              </button>
            </div>
          </div>
          <div class="oc-rich-text__content" id="rt-mail-content" aria-label="Mail text" data-placeholder="Write your message"></div>
          <div class="oc-popover oc-rich-text__link" id="rt-mail-link" popover="">
            <label class="oc-field-label" for="rt-mail-link-url">Link address</label>
            <input class="oc-input" id="rt-mail-link-url" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://" aria-describedby="rt-mail-link-error">
            <p class="oc-field-error oc-rich-text__link-error" id="rt-mail-link-error"></p>
            <div class="oc-rich-text__link-actions">
              <button type="button" class="oc-btn oc-btn--sm" data-oc-rt-link="apply">Apply</button>
              <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">Remove link</button>
            </div>
          </div>
          <input type="file" class="oc-rich-text__file" accept="image/png,image/jpeg,image/gif,image/webp" hidden tabindex="-1" aria-hidden="true">
          <input type="hidden" class="oc-rich-text__value" name="body" value="<div>Dear {customer},</div><div><br></div><div>Your order <b>{order_number}</b> is ready. Pick it up at the shop, or we deliver it on <u>{delivery_date}</u>.</div><ul><li>Opening hours: Monday to Friday, 9:00 to 17:00</li><li>Questions? Mail <a href=&quot;mailto:info@company1.example&quot;>info@company1.example</a></li></ul><div>Kind regards,</div><div>Company 1</div>">
          <p class="oc-rich-text__notice" id="rt-mail-notice" role="status" aria-live="polite"></p>
        </div>
      </div>
      <button type="submit" class="oc-btn">Save template</button>
    </form>
    <script>
      document.addEventListener("oc-rich-text-change", (e) => console.log(e.detail.html));
    </script>
    """
}
```

### Signature with a logo

`paper` gives the text a light canvas in both themes, as the message looks in a mail program, so pasted dark text stays readable. The image button uploads through `onImageUpload` (React), `image-upload` (Vue) or `upload-url` (Blade, Livewire); without a hook an image becomes a `data:` URI of at most 256 KB. The demo embeds its logo as a PNG; the code uses a URL.

#### Rich text - signature

HTML:

```html
<!-- once: npm install squire-rte dompurify, then npx omniaui copy-js squire purify rich-text -->
<script type="module" src="/js/oc-squire.js"></script>
<script type="module" src="/js/oc-purify.js"></script>
<script type="module" src="/js/oc-rich-text.js"></script>

<div class="inline-size-full max-inline-size-40">
<div class="oc-rich-text oc-rich-text--paper oc-rich-text--min-h-7" id="rt-signature" data-oc-rich-text data-name="signature" data-oc-upload-url="/signature-images">
  <div class="oc-rich-text__toolbar" role="toolbar" aria-label="Formatting" aria-controls="rt-signature-content">
    <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bold" aria-pressed="false" aria-label="Bold" data-tooltip="Bold (Ctrl+B)"><iconify-icon icon="mdi:format-bold" aria-hidden="true"></iconify-icon></button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="italic" aria-pressed="false" aria-label="Italic" data-tooltip="Italic (Ctrl+I)"><iconify-icon icon="mdi:format-italic" aria-hidden="true"></iconify-icon></button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="underline" aria-pressed="false" aria-label="Underline" data-tooltip="Underline (Ctrl+U)"><iconify-icon icon="mdi:format-underline" aria-hidden="true"></iconify-icon></button></div>
    <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bulletList" aria-pressed="false" aria-label="Bulleted list" data-tooltip="Bulleted list"><iconify-icon icon="mdi:format-list-bulleted" aria-hidden="true"></iconify-icon></button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="numberedList" aria-pressed="false" aria-label="Numbered list" data-tooltip="Numbered list"><iconify-icon icon="mdi:format-list-numbered" aria-hidden="true"></iconify-icon></button></div>
    <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="link" aria-pressed="false" aria-label="Link" data-tooltip="Link (Ctrl+K)" popovertarget="rt-signature-link"><iconify-icon icon="mdi:link-variant" aria-hidden="true"></iconify-icon></button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="image" aria-label="Image" data-tooltip="Image"><iconify-icon icon="mdi:image-outline" aria-hidden="true"></iconify-icon></button></div>
    <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="clear" aria-label="Clear formatting" data-tooltip="Clear formatting"><iconify-icon icon="mdi:format-clear" aria-hidden="true"></iconify-icon></button></div>
    <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="undo" aria-label="Undo" data-tooltip="Undo (Ctrl+Z)"><iconify-icon icon="mdi:undo" aria-hidden="true"></iconify-icon></button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="redo" aria-label="Redo" data-tooltip="Redo (Ctrl+Y)"><iconify-icon icon="mdi:redo" aria-hidden="true"></iconify-icon></button></div>
  </div>
  <div class="oc-rich-text__content" id="rt-signature-content" aria-label="Signature"></div>
  <div class="oc-popover oc-rich-text__link" id="rt-signature-link" popover>
    <label class="oc-field-label" for="rt-signature-link-url">Link address</label>
    <input class="oc-input" id="rt-signature-link-url" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://" aria-describedby="rt-signature-link-error">
    <p class="oc-field-error oc-rich-text__link-error" id="rt-signature-link-error"></p>
    <div class="oc-rich-text__link-actions"><button type="button" class="oc-btn oc-btn--sm" data-oc-rt-link="apply">Apply</button><button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">Remove link</button></div>
  </div>
  <input type="file" class="oc-rich-text__file" accept="image/png,image/jpeg,image/gif,image/webp" hidden tabindex="-1" aria-hidden="true">
  <input type="hidden" class="oc-rich-text__value" name="signature" value="&lt;table style=&quot;border-collapse: collapse&quot;&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td style=&quot;padding: 0 12px 0 0; vertical-align: middle&quot;&gt;&lt;img src=&quot;data:image/png;base64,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&quot; alt=&quot;Company 1&quot; width=&quot;117&quot; height=&quot;26&quot;&gt;&lt;/td&gt;&lt;td style=&quot;padding: 0 0 0 12px; border-left: 2px solid #1d4e89; font-family: Arial, sans-serif; font-size: 13px; color: #333333&quot;&gt;&lt;div&gt;&lt;b style=&quot;color: #1d4e89&quot;&gt;Customer 1&lt;/b&gt;&lt;/div&gt;&lt;div&gt;Sales, Company 1&lt;/div&gt;&lt;div&gt;&lt;a href=&quot;tel:+3220000000&quot;&gt;+32 2 000 00 00&lt;/a&gt; &amp;middot; &lt;a href=&quot;mailto:info@company1.example&quot;&gt;info@company1.example&lt;/a&gt;&lt;/div&gt;&lt;div&gt;&lt;a href=&quot;https://company1.example&quot;&gt;company1.example&lt;/a&gt;&lt;/div&gt;&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;">
  <p class="oc-rich-text__notice" id="rt-signature-notice" role="status" aria-live="polite"></p>
</div>
</div>
```

React:

```tsx
import { useState } from "react";
import Squire from "squire-rte";
import DOMPurify from "dompurify";
import { RichText } from "@birdycom/omniaui-react";

const SIGNATURE = '<table style="border-collapse: collapse"><tbody><tr><td style="padding: 0 12px 0 0; vertical-align: middle"><img src="https://company1.example/logo.png" alt="Company 1" width="117" height="26"></td><td style="padding: 0 0 0 12px; border-left: 2px solid #1d4e89; font-family: Arial, sans-serif; font-size: 13px; color: #333333"><div><b style="color: #1d4e89">Customer 1</b></div><div>Sales, Company 1</div><div><a href="tel:+3220000000">+32 2 000 00 00</a> &middot; <a href="mailto:info@company1.example">info@company1.example</a></div><div><a href="https://company1.example">company1.example</a></div></td></tr></tbody></table>';

/** Upload the image to your server and return its https URL (else it becomes a data: URI up to 256 KB). */
async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/signature-images", { method: "POST", body });
  return (await res.json()).url;
}

export function SignatureEditor() {
  const [signature, setSignature] = useState(SIGNATURE);
  return (
    <RichText paper engine={Squire} sanitize={DOMPurify} value={signature} onChange={setSignature} onImageUpload={uploadImage} label="Signature" minHeight="7rem" />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import Squire from "squire-rte";
import DOMPurify from "dompurify";
import { OcRichText } from "@birdycom/omniaui-vue";

const signature = ref('<table style="border-collapse: collapse"><tbody><tr><td style="padding: 0 12px 0 0; vertical-align: middle"><img src="https://company1.example/logo.png" alt="Company 1" width="117" height="26"></td><td style="padding: 0 0 0 12px; border-left: 2px solid #1d4e89; font-family: Arial, sans-serif; font-size: 13px; color: #333333"><div><b style="color: #1d4e89">Customer 1</b></div><div>Sales, Company 1</div><div><a href="tel:+3220000000">+32 2 000 00 00</a> &middot; <a href="mailto:info@company1.example">info@company1.example</a></div><div><a href="https://company1.example">company1.example</a></div></td></tr></tbody></table>');

async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/signature-images", { method: "POST", body });
  return (await res.json()).url;
}
</script>

<template>
  <OcRichText v-model="signature" paper :engine="Squire" :sanitize="DOMPurify" :image-upload="uploadImage" label="Signature" min-height="7rem" />
</template>
```

Blade:

```blade
{{-- upload-url gets the image as "file" (with the CSRF token) and answers JSON { "url": "https://..." } --}}
@php($signature = '<table style="border-collapse: collapse"><tbody><tr><td style="padding: 0 12px 0 0; vertical-align: middle"><img src="https://company1.example/logo.png" alt="Company 1" width="117" height="26"></td><td style="padding: 0 0 0 12px; border-left: 2px solid #1d4e89; font-family: Arial, sans-serif; font-size: 13px; color: #333333"><div><b style="color: #1d4e89">Customer 1</b></div><div>Sales, Company 1</div><div><a href="tel:+3220000000">+32 2 000 00 00</a> &middot; <a href="mailto:info@company1.example">info@company1.example</a></div><div><a href="https://company1.example">company1.example</a></div></td></tr></tbody></table>')
<form method="post" action="/profile/signature">
    @csrf
    <x-oc::rich-text paper name="signature" label="Signature" min-height="7rem" upload-url="/signature-images"
        :value="old('signature', $signature)" />
    <button type="submit" class="oc-btn">Save signature</button>
</form>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SignatureEditor extends Component
{
    public string $signature = '<table style="border-collapse: collapse"><tbody><tr><td style="padding: 0 12px 0 0; vertical-align: middle"><img src="https://company1.example/logo.png" alt="Company 1" width="117" height="26"></td><td style="padding: 0 0 0 12px; border-left: 2px solid #1d4e89; font-family: Arial, sans-serif; font-size: 13px; color: #333333"><div><b style="color: #1d4e89">Customer 1</b></div><div>Sales, Company 1</div><div><a href="tel:+3220000000">+32 2 000 00 00</a> &middot; <a href="mailto:info@company1.example">info@company1.example</a></div><div><a href="https://company1.example">company1.example</a></div></td></tr></tbody></table>';

    public function save(): void
    {
        // Sanitize $this->signature on the server before you store it.
    }

    public function render()
    {
        return view('livewire.signature-editor');
    }
}

{{-- resources/views/livewire/signature-editor.blade.php --}}
<div>
    <x-oc::wire.rich-text model="signature" paper label="Signature" min-height="7rem" upload-url="/signature-images" />
    <button type="button" class="oc-btn" wire:click="save">Save signature</button>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:format-bold mdi:format-clear mdi:format-italic mdi:format-list-bulleted mdi:format-list-numbered mdi:format-underline mdi:image-outline mdi:link-variant mdi:redo mdi:undo --out icons.blood
pub fn example() -> html.Html {
    html"""
    <!-- once: npm install squire-rte dompurify, then npx omniaui copy-js squire purify rich-text -->
    <script type="module" src="/js/oc-squire.js"></script>
    <script type="module" src="/js/oc-purify.js"></script>
    <script type="module" src="/js/oc-rich-text.js"></script>

    <div class="inline-size-full max-inline-size-40">
    <div class="oc-rich-text oc-rich-text--paper oc-rich-text--min-h-7" id="rt-signature" data-oc-rich-text data-name="signature" data-oc-upload-url="/signature-images">
      <div class="oc-rich-text__toolbar" role="toolbar" aria-label="Formatting" aria-controls="rt-signature-content">
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bold" aria-pressed="false" aria-label="Bold" data-tooltip="Bold (Ctrl+B)">${my_app.icons.webicon("mdi:format-bold")}</button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="italic" aria-pressed="false" aria-label="Italic" data-tooltip="Italic (Ctrl+I)">${my_app.icons.webicon("mdi:format-italic")}</button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="underline" aria-pressed="false" aria-label="Underline" data-tooltip="Underline (Ctrl+U)">${my_app.icons.webicon("mdi:format-underline")}</button></div>
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bulletList" aria-pressed="false" aria-label="Bulleted list" data-tooltip="Bulleted list">${my_app.icons.webicon("mdi:format-list-bulleted")}</button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="numberedList" aria-pressed="false" aria-label="Numbered list" data-tooltip="Numbered list">${my_app.icons.webicon("mdi:format-list-numbered")}</button></div>
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="link" aria-pressed="false" aria-label="Link" data-tooltip="Link (Ctrl+K)" popovertarget="rt-signature-link">${my_app.icons.webicon("mdi:link-variant")}</button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="image" aria-label="Image" data-tooltip="Image">${my_app.icons.webicon("mdi:image-outline")}</button></div>
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="clear" aria-label="Clear formatting" data-tooltip="Clear formatting">${my_app.icons.webicon("mdi:format-clear")}</button></div>
        <div class="oc-toggle-group oc-toggle-group--spaced" role="group"><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="undo" aria-label="Undo" data-tooltip="Undo (Ctrl+Z)">${my_app.icons.webicon("mdi:undo")}</button><button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="redo" aria-label="Redo" data-tooltip="Redo (Ctrl+Y)">${my_app.icons.webicon("mdi:redo")}</button></div>
      </div>
      <div class="oc-rich-text__content" id="rt-signature-content" aria-label="Signature"></div>
      <div class="oc-popover oc-rich-text__link" id="rt-signature-link" popover>
        <label class="oc-field-label" for="rt-signature-link-url">Link address</label>
        <input class="oc-input" id="rt-signature-link-url" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://" aria-describedby="rt-signature-link-error">
        <p class="oc-field-error oc-rich-text__link-error" id="rt-signature-link-error"></p>
        <div class="oc-rich-text__link-actions"><button type="button" class="oc-btn oc-btn--sm" data-oc-rt-link="apply">Apply</button><button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">Remove link</button></div>
      </div>
      <input type="file" class="oc-rich-text__file" accept="image/png,image/jpeg,image/gif,image/webp" hidden tabindex="-1" aria-hidden="true">
      <input type="hidden" class="oc-rich-text__value" name="signature" value="&lt;table style=&quot;border-collapse: collapse&quot;&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td style=&quot;padding: 0 12px 0 0; vertical-align: middle&quot;&gt;&lt;img src=&quot;data:image/png;base64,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&quot; alt=&quot;Company 1&quot; width=&quot;117&quot; height=&quot;26&quot;&gt;&lt;/td&gt;&lt;td style=&quot;padding: 0 0 0 12px; border-left: 2px solid #1d4e89; font-family: Arial, sans-serif; font-size: 13px; color: #333333&quot;&gt;&lt;div&gt;&lt;b style=&quot;color: #1d4e89&quot;&gt;Customer 1&lt;/b&gt;&lt;/div&gt;&lt;div&gt;Sales, Company 1&lt;/div&gt;&lt;div&gt;&lt;a href=&quot;tel:+3220000000&quot;&gt;+32 2 000 00 00&lt;/a&gt; &amp;middot; &lt;a href=&quot;mailto:info@company1.example&quot;&gt;info@company1.example&lt;/a&gt;&lt;/div&gt;&lt;div&gt;&lt;a href=&quot;https://company1.example&quot;&gt;company1.example&lt;/a&gt;&lt;/div&gt;&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;">
      <p class="oc-rich-text__notice" id="rt-signature-notice" role="status" aria-live="polite"></p>
    </div>
    </div>
    """
}
```

### In a dialog

The link field is a popover in the top layer, so it opens above a modal dialog, a sheet or a drawer.

#### Rich text - in a dialog

HTML:

```html
<button class="oc-btn oc-btn--outline" command="show-modal" commandfor="rt-reply-dialog">Write a reply</button>
<dialog class="oc-modal" id="rt-reply-dialog" closedby="any" aria-labelledby="rt-reply-dialog-title">
  <div class="oc-modal-content">
    <div class="oc-modal-header">
      <h2 class="oc-modal-title" id="rt-reply-dialog-title">Reply to Customer 1</h2>
    </div>
    <div class="oc-modal-body">
      <div class="oc-rich-text" id="rt-reply" data-oc-rich-text="" data-placeholder="Write your reply">
        <div class="oc-rich-text__toolbar" role="toolbar" aria-label="Formatting" aria-controls="rt-reply-content">
          <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bold" aria-pressed="false" aria-label="Bold" data-tooltip="Bold (Ctrl+B)">
              <iconify-icon icon="mdi:format-bold" aria-hidden="true"></iconify-icon>
            </button>
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="italic" aria-pressed="false" aria-label="Italic" data-tooltip="Italic (Ctrl+I)">
              <iconify-icon icon="mdi:format-italic" aria-hidden="true"></iconify-icon>
            </button>
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="underline" aria-pressed="false" aria-label="Underline" data-tooltip="Underline (Ctrl+U)">
              <iconify-icon icon="mdi:format-underline" aria-hidden="true"></iconify-icon>
            </button>
          </div>
          <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bulletList" aria-pressed="false" aria-label="Bulleted list" data-tooltip="Bulleted list">
              <iconify-icon icon="mdi:format-list-bulleted" aria-hidden="true"></iconify-icon>
            </button>
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="numberedList" aria-pressed="false" aria-label="Numbered list" data-tooltip="Numbered list">
              <iconify-icon icon="mdi:format-list-numbered" aria-hidden="true"></iconify-icon>
            </button>
          </div>
          <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="link" aria-pressed="false" aria-label="Link" data-tooltip="Link (Ctrl+K)" popovertarget="rt-reply-link">
              <iconify-icon icon="mdi:link-variant" aria-hidden="true"></iconify-icon>
            </button>
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="image" aria-label="Image" data-tooltip="Image">
              <iconify-icon icon="mdi:image-outline" aria-hidden="true"></iconify-icon>
            </button>
          </div>
          <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="clear" aria-label="Clear formatting" data-tooltip="Clear formatting">
              <iconify-icon icon="mdi:format-clear" aria-hidden="true"></iconify-icon>
            </button>
          </div>
          <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="undo" aria-label="Undo" data-tooltip="Undo (Ctrl+Z)">
              <iconify-icon icon="mdi:undo" aria-hidden="true"></iconify-icon>
            </button>
            <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="redo" aria-label="Redo" data-tooltip="Redo (Ctrl+Y)">
              <iconify-icon icon="mdi:redo" aria-hidden="true"></iconify-icon>
            </button>
          </div>
        </div>
        <div class="oc-rich-text__content" id="rt-reply-content" aria-label="Reply" autofocus="" data-placeholder="Write your reply"></div>
        <div class="oc-popover oc-rich-text__link" id="rt-reply-link" popover="">
          <label class="oc-field-label" for="rt-reply-link-url">Link address</label>
          <input class="oc-input" id="rt-reply-link-url" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://" aria-describedby="rt-reply-link-error">
          <p class="oc-field-error oc-rich-text__link-error" id="rt-reply-link-error"></p>
          <div class="oc-rich-text__link-actions">
            <button type="button" class="oc-btn oc-btn--sm" data-oc-rt-link="apply">Apply</button>
            <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">Remove link</button>
          </div>
        </div>
        <input type="file" class="oc-rich-text__file" accept="image/png,image/jpeg,image/gif,image/webp" hidden tabindex="-1" aria-hidden="true">
        <input type="hidden" class="oc-rich-text__value" value="">
        <p class="oc-rich-text__notice" id="rt-reply-notice" role="status" aria-live="polite"></p>
      </div>
    </div>
    <div class="oc-modal-footer">
      <button class="oc-btn oc-btn--outline" command="close" commandfor="rt-reply-dialog">Cancel</button>
      <button class="oc-btn" command="close" commandfor="rt-reply-dialog">Send</button>
    </div>
  </div>
</dialog>
```

React:

```tsx
import { useState } from "react";
import Squire from "squire-rte";
import DOMPurify from "dompurify";
import { Button, Modal, ModalClose, RichText } from "@birdycom/omniaui-react";

export function ReplyDialog() {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState("");
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Write a reply</Button>
      <Modal open={open} onOpenChange={setOpen} title="Reply to Customer 1" footer={<>
        <ModalClose variant="outline">Cancel</ModalClose>
        <Button onClick={() => setOpen(false)}>Send</Button>
      </>}>
        <div className="oc-modal-body">
          <RichText engine={Squire} sanitize={DOMPurify} value={reply} onChange={setReply} label="Reply" placeholder="Write your reply" />
        </div>
      </Modal>
    </>
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import Squire from "squire-rte";
import DOMPurify from "dompurify";
import { OcButton, OcModal, OcRichText } from "@birdycom/omniaui-vue";

const open = ref(false);
const reply = ref("");
</script>

<template>
  <OcButton variant="outline" @click="open = true">Write a reply</OcButton>
  <OcModal v-model:open="open" title="Reply to Customer 1">
    <OcRichText v-model="reply" :engine="Squire" :sanitize="DOMPurify" label="Reply" placeholder="Write your reply" />
    <template #footer="{ close }">
      <OcButton variant="outline" @click="close">Cancel</OcButton>
      <OcButton @click="close">Send</OcButton>
    </template>
  </OcModal>
</template>
```

Blade:

```blade
<x-oc::modal id="reply-dialog" title="Reply to Customer 1">
    <x-slot:trigger><x-oc::button variant="outline" command="show-modal" commandfor="reply-dialog">Write a reply</x-oc::button></x-slot:trigger>
    <x-oc::rich-text name="reply" label="Reply" placeholder="Write your reply" />
    <x-slot:footer>
        <x-oc::button variant="outline" command="close" commandfor="reply-dialog">Cancel</x-oc::button>
        <x-oc::button command="close" commandfor="reply-dialog">Send</x-oc::button>
    </x-slot:footer>
</x-oc::modal>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;
use Omniacss\Livewire\WithOcModal;

class ReplyDialog extends Component
{
    use WithOcModal;

    public string $reply = '';

    public function send(): void
    {
        // Sanitize $this->reply on the server, then send it.
        $this->reply = '';
        $this->closeOcModal('reply');
    }

    public function render()
    {
        return view('livewire.reply-dialog');
    }
}

{{-- resources/views/livewire/reply-dialog.blade.php --}}
<div>
    <x-oc::button variant="outline" wire:click="openOcModal('reply')">Write a reply</x-oc::button>
    <x-oc::wire.modal name="reply" title="Reply to Customer 1">
        <x-oc::wire.rich-text model="reply" label="Reply" placeholder="Write your reply" />
        <x-slot:footer>
            <x-oc::button variant="outline" x-on:click="open = false">Cancel</x-oc::button>
            <x-oc::button wire:click="send">Send</x-oc::button>
        </x-slot:footer>
    </x-oc::wire.modal>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:format-bold mdi:format-clear mdi:format-italic mdi:format-list-bulleted mdi:format-list-numbered mdi:format-underline mdi:image-outline mdi:link-variant mdi:redo mdi:undo --out icons.blood
pub fn example() -> html.Html {
    html"""
    <button class="oc-btn oc-btn--outline" command="show-modal" commandfor="rt-reply-dialog">Write a reply</button>
    <dialog class="oc-modal" id="rt-reply-dialog" closedby="any" aria-labelledby="rt-reply-dialog-title">
      <div class="oc-modal-content">
        <div class="oc-modal-header">
          <h2 class="oc-modal-title" id="rt-reply-dialog-title">Reply to Customer 1</h2>
        </div>
        <div class="oc-modal-body">
          <div class="oc-rich-text" id="rt-reply" data-oc-rich-text="" data-placeholder="Write your reply">
            <div class="oc-rich-text__toolbar" role="toolbar" aria-label="Formatting" aria-controls="rt-reply-content">
              <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bold" aria-pressed="false" aria-label="Bold" data-tooltip="Bold (Ctrl+B)">
                  ${my_app.icons.webicon("mdi:format-bold")}
                </button>
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="italic" aria-pressed="false" aria-label="Italic" data-tooltip="Italic (Ctrl+I)">
                  ${my_app.icons.webicon("mdi:format-italic")}
                </button>
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="underline" aria-pressed="false" aria-label="Underline" data-tooltip="Underline (Ctrl+U)">
                  ${my_app.icons.webicon("mdi:format-underline")}
                </button>
              </div>
              <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="bulletList" aria-pressed="false" aria-label="Bulleted list" data-tooltip="Bulleted list">
                  ${my_app.icons.webicon("mdi:format-list-bulleted")}
                </button>
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="numberedList" aria-pressed="false" aria-label="Numbered list" data-tooltip="Numbered list">
                  ${my_app.icons.webicon("mdi:format-list-numbered")}
                </button>
              </div>
              <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="link" aria-pressed="false" aria-label="Link" data-tooltip="Link (Ctrl+K)" popovertarget="rt-reply-link">
                  ${my_app.icons.webicon("mdi:link-variant")}
                </button>
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="image" aria-label="Image" data-tooltip="Image">
                  ${my_app.icons.webicon("mdi:image-outline")}
                </button>
              </div>
              <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="clear" aria-label="Clear formatting" data-tooltip="Clear formatting">
                  ${my_app.icons.webicon("mdi:format-clear")}
                </button>
              </div>
              <div class="oc-toggle-group oc-toggle-group--spaced" role="group">
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="undo" aria-label="Undo" data-tooltip="Undo (Ctrl+Z)">
                  ${my_app.icons.webicon("mdi:undo")}
                </button>
                <button type="button" class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom" data-oc-rt="redo" aria-label="Redo" data-tooltip="Redo (Ctrl+Y)">
                  ${my_app.icons.webicon("mdi:redo")}
                </button>
              </div>
            </div>
            <div class="oc-rich-text__content" id="rt-reply-content" aria-label="Reply" autofocus="" data-placeholder="Write your reply"></div>
            <div class="oc-popover oc-rich-text__link" id="rt-reply-link" popover="">
              <label class="oc-field-label" for="rt-reply-link-url">Link address</label>
              <input class="oc-input" id="rt-reply-link-url" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://" aria-describedby="rt-reply-link-error">
              <p class="oc-field-error oc-rich-text__link-error" id="rt-reply-link-error"></p>
              <div class="oc-rich-text__link-actions">
                <button type="button" class="oc-btn oc-btn--sm" data-oc-rt-link="apply">Apply</button>
                <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">Remove link</button>
              </div>
            </div>
            <input type="file" class="oc-rich-text__file" accept="image/png,image/jpeg,image/gif,image/webp" hidden tabindex="-1" aria-hidden="true">
            <input type="hidden" class="oc-rich-text__value" value="">
            <p class="oc-rich-text__notice" id="rt-reply-notice" role="status" aria-live="polite"></p>
          </div>
        </div>
        <div class="oc-modal-footer">
          <button class="oc-btn oc-btn--outline" command="close" commandfor="rt-reply-dialog">Cancel</button>
          <button class="oc-btn" command="close" commandfor="rt-reply-dialog">Send</button>
        </div>
      </div>
    </dialog>
    """
}
```

## Install

Two packages next to OmniaUI, both optional peers: only apps with a rich text field need them.

```bash
npm install squire-rte dompurify
```

- **React and Vue:**import them where you use the editor and pass them:`engine={Squire} sanitize={DOMPurify}`.
- **Plain HTML, Blade, Livewire:**`npx omniaui copy-js squire purify rich-text`copies`oc-squire.js`,`oc-purify.js`and`oc-rich-text.js`to`public/js`; load the three in that order. The script starts every`[data-oc-rich-text]`on the page with`window.Squire`and`window.DOMPurify`.
- **Your own script:**`import { bindRichText } from "@birdycom/omniaui/rich-text.js"`and`bindRichText(el, { engine: Squire, sanitize: DOMPurify, onChange })`; it returns an API with`getHTML`,`setHTML`,`setValue`,`focus`,`exec`and`destroy`.
- Without an engine or a sanitizer the editor does not start: it shows why in its status line and logs an error. It never falls back to an unfiltered editable field.

## Pasting from Outlook and Word

Office HTML is cleaned before it lands in the text.

- Kept: tables (widths, padding, borders, background colours), text colours, fonts and sizes, bold, italic, underline, links and images that are`https`or embedded PNG, JPEG, GIF or WebP.
- Removed: conditional comments,`o:`,`v:`and`w:`tags,`class="Mso..."`,`mso-*`styles and the style sheet Word sends along.
- Word list paragraphs (`MsoListParagraph`,`mso-list: l1 level2`) become real bulleted or numbered lists, nested by level.
- Images that point to a file on the computer (`file:///`) or to a mail attachment (`cid:`) cannot be shown on another device: they are left out and the status line says so. Add them again with the image button.

## Security

The value you pass in, a paste and a drop all go through DOMPurify and then through an allowlist of the editor.

- Links: only`https:`,`http:`,`mailto:`and`tel:`(or a whole template token such as`{unsubscribe_url}`); every link gets`rel="noopener noreferrer"`.
- Images:`https:`/`http:`or`data:image/png|jpeg|gif|webp`; no SVG.
- No`on*`attributes, scripts, frames, forms or embedded objects; styles keep text, colour, size, spacing and border properties only (no`position`, no`url()`).
- **Sanitize on the server as well.**A browser check can be skipped by anyone who posts to your endpoint: clean the HTML again on the server (for example with an HTML purifier) before you store it or send it as a mail.

## Keyboard

| Keys | Action |
| --- | --- |
| `Ctrl+B` / `Ctrl+I` / `Ctrl+U` | Bold, italic, underline (Cmd on a Mac). |
| `Ctrl+K` | Opens the link field; Enter applies, Escape closes and goes back to the text. |
| `Ctrl+Z` / `Ctrl+Y` | Undo, redo. |
| `Ctrl+Shift+8` / `Ctrl+Shift+9` | Bulleted list, numbered list. Tab and Shift+Tab in a list change the level. |
| `Shift+Tab` from the text | To the toolbar: one tab stop, the arrow keys, Home and End move between the buttons, Escape goes back to the text. |

## Reference

Styles in `packages/ui/src/parts/forms-rich-text.css`, behaviour in `packages/ui/src/rich-text.js`. The toolbar reuses [Toggle group](./toggle.md) and [Tooltip](./tooltip.md), the link field is a [Popover](./popover.md).

| Class / attribute | Description |
| --- | --- |
| `.oc-rich-text[data-oc-rich-text]` | The frame, with the look and focus ring of `.oc-input`. `data-placeholder`, `data-name`, `data-oc-upload-url`, `data-oc-max-image-size`, `data-oc-min-height`, `data-oc-disabled`, `data-oc-readonly`. |
| `.oc-rich-text--paper` | A light canvas in both themes. Prop `paper`. |
| `.oc-rich-text--error` / `[aria-invalid]` | Red border. Prop `invalid`. |
| `.oc-rich-text__toolbar[role=toolbar]` | Groups of `.oc-toggle` buttons with `data-oc-rt` (`bold`, `italic`, `underline`, `bulletList`, `numberedList`, `link`, `image`, `clear`, `undo`, `redo`) and `aria-pressed`. Prop `toolbar`: the commands in order, `"\|"` starts a group. |
| `.oc-rich-text__content` | The text (`role="textbox"`). `--oc-rich-text-min-height` (10rem, prop `minHeight`) and `--oc-rich-text-max-height`. |
| `.oc-rich-text__link[popover]` | The link field with Apply and Remove link. |
| `input.oc-rich-text__value` | The HTML for a plain form post (prop `name`); Blade reads the start value from it. |
| `.oc-rich-text__notice` | Status line: local images left out, an image that is too large, an upload that failed. |
| Events on the root | `oc-rich-text-change` `{ html }`, `oc-rich-text-notice` `{ type, message }`, `oc-rich-text-ready` `{ api }`, `oc-rich-text-error`. |
| `labels` | All texts (English by default): `bold`, `italic`, ..., `linkUrl`, `linkApply`, `linkRemove`, `linkInvalid`, `imageTooLarge`, `localImages`, `missing`. |

Wrappers: React `<RichText engine sanitize value onChange onImageUpload paper />` (with `apiRef` for the API), Vue `<OcRichText v-model :engine :sanitize :image-upload paper />`, Blade `<x-oc::rich-text name value upload-url paper />` (no Alpine needed), Livewire `<x-oc::wire.rich-text model="body" />` (`wire:ignore` + `$wire.entangle`). A controlled value is not written into the editor while it has focus; it is applied when the focus leaves.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { RichText } from "@birdycom/omniaui-react";
<RichText />
<!-- Vue -->
import { OcRichText } from "@birdycom/omniaui-vue";
<OcRichText />
<!-- Laravel Blade -->
<x-oc::rich-text />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/rich-text.json` (also in the npm package).

### React

#### `<RichText>`

`div.oc-rich-text`: toolbar (bold, italic, underline, lists, link, image, clear, undo, redo) over a sanitized rich text field.

| Prop | Type | Description |
| --- | --- | --- |
| `engine` _required_ | `RichTextEngineSource` | The editing engine: `import Squire from "squire-rte"`. |
| `sanitize` _required_ | `RichTextSanitizer` | The sanitizer: `import DOMPurify from "dompurify"`, or a function html => clean html. |
| `value` | `string` | Controlled HTML. Not written into the editor while it has focus (applied on blur). |
| `defaultValue` | `string` |  |
| `onChange` | `(html: string) => void` | The HTML after every change ("" when empty). |
| `placeholder` | `string` |  |
| `disabled` | `boolean` |  |
| `readOnly` | `boolean` | Text can be read and selected, not changed; the toolbar is hidden. |
| `name` | `string` | Hidden input with the HTML, for a plain form post. |
| `label` | `string` | Accessible name of the text box (default labels.content, "Message"). |
| `labels` | `Partial<RichTextLabels>` | Texts of the toolbar, the link field and the notices (English by default). |
| `toolbar` | `Array<RichTextCommand \| "\|">` | Commands in order; "\|" starts a new group. |
| `minHeight` | `string` | Minimum height of the text (CSS length, default 10rem). |
| `onImageUpload` | `(file: File) => Promise<string \| { url: string }> \| string \| { url: string }` | Upload an image and return its https URL. Without it an image becomes a data: URI up to maxImageSize. |
| `maxImageSize` | `number` | Largest data: image in bytes (default 256 KB). |
| `onNotice` | `(notice: RichTextNotice) => void` | A pasted local image, an image that is too large, an upload that failed. |
| `paper` | `boolean` | A light canvas in both themes, as the message looks in a mail program. |
| `invalid` | `boolean` | Red border (validation). |
| `apiRef` | `Ref<RichTextApi \| null>` | The editor API (getHTML, setHTML, focus, exec, engine ...). |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children">`.

### Vue

#### `<OcRichText>`

Rich text (0.18.0): a small editor for mail texts and signatures. Pass the engine and the sanitizer yourself, so they are only in the bundles that use them: import Squire from 'squire-rte'; import DOMPurify from 'dompurify'; <OcRichText v-model="html" :engine="Squire" :sanitize="DOMPurify" /> Without either the editor shows why and stays read-only. Sanitize the HTML on the server too before you store or send it. Events: update:modelValue (html), notice ({ type, message }). Prop image-upload: (file) => url; else data: images up to max-image-size. Classes: .oc-rich-text (--paper, --error), .oc-rich-text__toolbar, .oc-rich-text__content, .oc-rich-text__link, .oc-rich-text__notice

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `engine` _required_ | `RichTextEngineSource` | — | The editing engine: import Squire from 'squire-rte'. |
| `sanitize` _required_ | `RichTextSanitizer` | — | The sanitizer: import DOMPurify from 'dompurify', or a function html => clean html. |
| `modelValue` | `string` | `undefined` |  |
| `defaultValue` | `string` | `''` |  |
| `placeholder` | `string` | `undefined` |  |
| `disabled` | `boolean` | — |  |
| `readOnly` | `boolean` | — |  |
| `name` | `string` | `undefined` | Hidden input with the HTML, for a plain form post. |
| `label` | `string` | `undefined` | Accessible name of the text box (default labels.content, "Message"). |
| `labels` | `Partial<RichTextLabels>` | `undefined` |  |
| `toolbar` | `Array<RichTextCommand \| '\|'>` | `() => richTextToolbar` |  |
| `minHeight` | `string` | `undefined` | Minimum height of the text (CSS length, default 10rem). |
| `imageUpload` | `(file: File) => Promise<string \| { url: string }> \| string \| { url: string }` | `undefined` | Upload an image and return its https URL; without it an image becomes a data: URI up to maxImageSize. |
| `maxImageSize` | `number` | `undefined` | Largest data: image in bytes (default 256 KB). |
| `paper` | `boolean` | — | A light canvas in both themes, as the message looks in a mail program. |
| `invalid` | `boolean` | — |  |
| `id` | `string` | `undefined` |  |

| Event | Arguments |
| --- | --- |
| `update:modelValue` | html: string |
| `notice` | notice: RichTextNotice |

### Blade

#### `<x-oc::rich-text>`

| Prop | Default |
| --- | --- |
| `name` | `null` |
| `value` | `''` |
| `placeholder` | `null` |
| `label` | `null` |
| `paper` | `false` |
| `invalid` | `false` |
| `disabled` | `false` |
| `readonly` | `false` |
| `uploadUrl` | `null` |
| `maxImageSize` | `null` |
| `minHeight` | `null` |
| `labels` | `[]` |
| `toolbar` | `null` |
| `id` | `null` |

### Events

DOM events (CustomEvent) the component fires; listen with `addEventListener`.

| Event | Module |
| --- | --- |
| `oc-rich-text-change` | rich-text |
| `oc-rich-text-error` | rich-text |
| `oc-rich-text-notice` | rich-text |
| `oc-rich-text-ready` | rich-text |

## Browser support

Editable content, the clipboard events and popovers work in all current browsers. The engine supports the current Chrome, Edge, Firefox and Safari.

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`contentEditable`](https://developer.mozilla.org/docs/Web/API/HTMLElement/contentEditable) | ✓ 1 | ✓ 12 | ✓ 3 | ✓ 3 | ✓ 9 | ✓ 18 | ✓ 4 | ✓ 1 | ✓ 1.0 | ✓ 10.1 |
| [`ClipboardEvent`](https://developer.mozilla.org/docs/Web/API/ClipboardEvent) | ✓ 41 | ✓ 12 | ✓ 22 | ✓ 10.1 | ✓ 28 | ✓ 41 | ✓ 22 | ✓ 10.3 | ✓ 4.0 | ✓ 28 |
| [`FileReader`](https://developer.mozilla.org/docs/Web/API/FileReader) | ✓ 6 | ✓ 12 | ✓ 3.6 | ✓ 6 | ✓ 11 | ✓ 18 | ✓ 32 | ✓ 6 | ✓ 1.0 | ✓ 11 |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |

Notes:

- ClipboardEvent, Firefox: When pasting multiple files, only returns the first file. See bug 1954680.; Before Firefox 140, when pasting multiple files, and the first file was not acceptable, returned no file. See bug 1961170.
- ClipboardEvent, Firefox Android: When pasting multiple files, only returns the first file. See bug 1954680.; Before Firefox for Android 140, when pasting multiple files, and the first file was not acceptable, returned no file. See bug 1961170.
- FileReader, Firefox: Before Firefox 4, Blob parameters were File parameters.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & further reading

CSS: `packages/ui/src/parts/forms-rich-text.css`. Script: `packages/ui/src/rich-text.js`. Wrappers: React `RichText`, Vue `OcRichText`, Blade `<x-oc::rich-text>`, Livewire `<x-oc::wire.rich-text>`.

- [Squire (squire-rte), MIT](https://github.com/neilj/Squire)
- [DOMPurify](https://github.com/cure53/DOMPurify)
- [MDN: contenteditable](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/contenteditable)

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/forms-rich-text.css` | Styles |
| `packages/ui/snippets/rich-text.html` | Copy-paste markup |
| `packages/react/src/components/RichText.tsx` / `packages/vue/src/components/OcRichText.vue` | Wrappers |
| `resources/views/components/rich-text.blade.php` | Laravel: `<x-oc::rich-text>` |
