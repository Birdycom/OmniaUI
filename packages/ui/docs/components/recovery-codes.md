# Recovery codes

Source: https://omniaui.eu/ui/components/recovery-codes (version 0.19.10)

Shown once after enabling two-factor authentication. Copy/download are wrapper actions. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/recovery-codes.html`.

Click a code list to select it. _Download .txt_ saves the codes as a file (a `data:` link, no script); _Copy all_ needs the one line of script in its `onclick`, because only script can write to the clipboard.

#### Recovery codes

HTML:

```html
<div class="oc-recovery-codes">
  <h3 class="oc-recovery-codes-title">Recovery codes</h3>
  <p class="oc-recovery-codes-warning">Store these codes somewhere safe. Each code works once.</p>
  <ul class="oc-recovery-codes-list">
    <li>4F8K-92QA</li><li>M3ZP-71LD</li>
    <li>7TQX-0BNE</li><li>C8WV-5YHR</li>
    <li>2JDA-KE63</li><li>R9UG-X4MS</li>
  </ul>
  <div class="oc-recovery-codes-actions">
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" onclick="navigator.clipboard.writeText([...this.closest('.oc-recovery-codes').querySelectorAll('li')].map((li) => li.textContent).join('\n')); this.textContent = 'Copied'">Copy all</button>
    <a class="oc-btn oc-btn--outline oc-btn--sm" download="recovery-codes.txt" href="data:text/plain;charset=utf-8,4F8K-92QA%0AM3ZP-71LD%0A7TQX-0BNE%0AC8WV-5YHR%0A2JDA-KE63%0AR9UG-X4MS%0A">Download .txt</a>
  </div>
</div>
```

React:

```tsx
<RecoveryCodes
  codes={["4F8K-92QA", "M3ZP-71LD", "7TQX-0BNE", "C8WV-5YHR", "2JDA-KE63", "R9UG-X4MS"]}
  onCopy={() => toast({ variant: "success", title: "Codes copied" })}
/>
```

Vue:

```vue
<OcRecoveryCodes
  :codes="['4F8K-92QA', 'M3ZP-71LD', '7TQX-0BNE', 'C8WV-5YHR', '2JDA-KE63', 'R9UG-X4MS']"
  @copy="copied = true"
/>
```

Blade:

```blade
{{-- codes from the controller, e.g. $user->recoveryCodes() --}}
<x-oc::recovery-codes :codes="['4F8K-92QA', 'M3ZP-71LD', '7TQX-0BNE', 'C8WV-5YHR', '2JDA-KE63', 'R9UG-X4MS']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Illuminate\Support\Str;
use Livewire\Component;

class RecoveryCodesPanel extends Component
{
    /** @var list<string> */
    public array $codes = ['4F8K-92QA', 'M3ZP-71LD', '7TQX-0BNE', 'C8WV-5YHR', '2JDA-KE63', 'R9UG-X4MS'];

    public function regenerate(): void
    {
        $this->codes = collect(range(1, 6))
            ->map(fn () => strtoupper(Str::random(4)).'-'.strtoupper(Str::random(4)))
            ->all();
    }

    public function render()
    {
        return view('livewire.recovery-codes-panel');
    }
}

{{-- resources/views/livewire/recovery-codes-panel.blade.php --}}
<div>
    <x-oc::recovery-codes :codes="$codes" />
    <x-oc::button variant="ghost" size="sm" wire:click="regenerate" wire:confirm="The old codes stop working. Continue?">New codes</x-oc::button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-recovery-codes">
      <h3 class="oc-recovery-codes-title">Recovery codes</h3>
      <p class="oc-recovery-codes-warning">Store these codes somewhere safe. Each code works once.</p>
      <ul class="oc-recovery-codes-list">
        <li>4F8K-92QA</li><li>M3ZP-71LD</li>
        <li>7TQX-0BNE</li><li>C8WV-5YHR</li>
        <li>2JDA-KE63</li><li>R9UG-X4MS</li>
      </ul>
      <div class="oc-recovery-codes-actions">
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" onclick="navigator.clipboard.writeText([...this.closest('.oc-recovery-codes').querySelectorAll('li')].map((li) => li.textContent).join('\\n')); this.textContent = 'Copied'">Copy all</button>
        <a class="oc-btn oc-btn--outline oc-btn--sm" download="recovery-codes.txt" href="data:text/plain;charset=utf-8,4F8K-92QA%0AM3ZP-71LD%0A7TQX-0BNE%0AC8WV-5YHR%0A2JDA-KE63%0AR9UG-X4MS%0A">Download .txt</a>
      </div>
    </div>
    """
}
```

### Icons, copied feedback and print

The warning starts with an alert icon and the buttons carry icons (copy, download, print), all Omnia webicons. After _Copy all_ the button says `copiedLabel` ("Copied") for two seconds and a hidden live region announces it. `print` adds a Print button that prints only the codes (a hidden frame, not the whole page). `icons={false}` leaves the icons out.

#### Recovery codes - icons, feedback and print

HTML:

```html
<div class="oc-recovery-codes">
  <h3 class="oc-recovery-codes-title">Recovery codes</h3>
  <p class="oc-recovery-codes-warning"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2L1 21h22M12 6l7.53 13H4.47M11 10v4h2v-4m-2 6v2h2v-2"/></svg><span>Store these codes somewhere safe. Each code works once.</span></p>
  <ul class="oc-recovery-codes-list">
    <li>4F8K-92QA</li><li>M3ZP-71LD</li>
    <li>7TQX-0BNE</li><li>C8WV-5YHR</li>
    <li>2JDA-KE63</li><li>R9UG-X4MS</li>
  </ul>
  <div class="oc-recovery-codes-actions">
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-recovery="copy" data-copied-label="Copied"><svg class="oc-recovery-codes-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg><svg class="oc-recovery-codes-icon-copied" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z"/></svg><span class="oc-recovery-codes-label">Copy all</span></button>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-recovery="download"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7z"/></svg><span>Download .txt</span></button>
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-recovery="print"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18 3H6v4h12m1 5a1 1 0 0 1-1-1a1 1 0 0 1 1-1a1 1 0 0 1 1 1a1 1 0 0 1-1 1m-3 7H8v-5h8m3-6H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3"/></svg><span>Print</span></button>
  </div>
  <span class="oc-recovery-codes-status oc-visually-hidden" role="status" aria-live="polite"></span>
</div>

<!-- once per page: copy (with feedback), download and print -->
<script>
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-oc-recovery]');
    if (!btn) return;
    const panel = btn.closest('.oc-recovery-codes');
    const codes = Array.from(panel.querySelectorAll('.oc-recovery-codes-list li')).map((li) => li.textContent.trim());
    const text = codes.join('\n');
    const action = btn.dataset.ocRecovery;
    if (action === 'copy') {
      try { await navigator.clipboard.writeText(text); } catch { return; }
      // data-copied-label: feedback on the button and in the live region (.oc-recovery-codes-status)
      const label = btn.querySelector('.oc-recovery-codes-label');
      const status = panel.querySelector('.oc-recovery-codes-status');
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
      return;
    }
    if (action === 'print') {
      // only the codes on paper: a hidden iframe with the title and the list
      const esc = (t) => t.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
      const title = esc(panel.querySelector('.oc-recovery-codes-title')?.textContent.trim() || 'Recovery codes');
      const frame = document.createElement('iframe');
      frame.setAttribute('aria-hidden', 'true');
      frame.style.cssText = 'position:fixed;inline-size:0;block-size:0;border:0;inset:auto auto 0 0';
      frame.srcdoc = `<!doctype html><meta charset="utf-8"><title>${title}</title><style>body{font:14px ui-monospace,Consolas,monospace;margin:2cm}h1{font:600 16px system-ui,sans-serif}ul{list-style:none;padding:0;columns:2}</style><h1>${title}</h1><ul>${codes.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`;
      frame.addEventListener('load', () => { frame.contentWindow.print(); setTimeout(() => frame.remove(), 1000); });
      document.body.append(frame);
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text + '\n'], { type: 'text/plain' }));
    a.download = btn.dataset.filename || 'recovery-codes.txt';
    a.click();
    URL.revokeObjectURL(a.href);
  });
</script>
```

React:

```tsx
<RecoveryCodes
  codes={["4F8K-92QA", "M3ZP-71LD", "7TQX-0BNE", "C8WV-5YHR", "2JDA-KE63", "R9UG-X4MS"]}
  copiedLabel="Copied"
  print
/>
```

Vue:

```vue
<OcRecoveryCodes
  :codes="['4F8K-92QA', 'M3ZP-71LD', '7TQX-0BNE', 'C8WV-5YHR', '2JDA-KE63', 'R9UG-X4MS']"
  copied-label="Copied"
  print
/>
```

Blade:

```blade
<x-oc::recovery-codes :codes="$codes" copied-label="Copied" print />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RecoveryCodesPrint extends Component
{
    /** @var list<string> */
    public array $codes = ['4F8K-92QA', 'M3ZP-71LD', '7TQX-0BNE', 'C8WV-5YHR', '2JDA-KE63', 'R9UG-X4MS'];

    public function render()
    {
        return view('livewire.recovery-codes-print');
    }
}

{{-- resources/views/livewire/recovery-codes-print.blade.php --}}
<div>
    <x-oc::recovery-codes :codes="$codes" copied-label="Copied" print />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-recovery-codes">
      <h3 class="oc-recovery-codes-title">Recovery codes</h3>
      <p class="oc-recovery-codes-warning"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2L1 21h22M12 6l7.53 13H4.47M11 10v4h2v-4m-2 6v2h2v-2"/></svg><span>Store these codes somewhere safe. Each code works once.</span></p>
      <ul class="oc-recovery-codes-list">
        <li>4F8K-92QA</li><li>M3ZP-71LD</li>
        <li>7TQX-0BNE</li><li>C8WV-5YHR</li>
        <li>2JDA-KE63</li><li>R9UG-X4MS</li>
      </ul>
      <div class="oc-recovery-codes-actions">
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-recovery="copy" data-copied-label="Copied"><svg class="oc-recovery-codes-icon-copy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg><svg class="oc-recovery-codes-icon-copied" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M21 7L9 19l-5.5-5.5l1.41-1.41L9 16.17L19.59 5.59z"/></svg><span class="oc-recovery-codes-label">Copy all</span></button>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-recovery="download"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7z"/></svg><span>Download .txt</span></button>
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button" data-oc-recovery="print"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18 3H6v4h12m1 5a1 1 0 0 1-1-1a1 1 0 0 1 1-1a1 1 0 0 1 1 1a1 1 0 0 1-1 1m-3 7H8v-5h8m3-6H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3"/></svg><span>Print</span></button>
      </div>
      <span class="oc-recovery-codes-status oc-visually-hidden" role="status" aria-live="polite"></span>
    </div>

    <!-- once per page: copy (with feedback), download and print -->
    <script>
      document.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-oc-recovery]');
        if (!btn) return;
        const panel = btn.closest('.oc-recovery-codes');
        const codes = Array.from(panel.querySelectorAll('.oc-recovery-codes-list li')).map((li) => li.textContent.trim());
        const text = codes.join('\\n');
        const action = btn.dataset.ocRecovery;
        if (action === 'copy') {
          try { await navigator.clipboard.writeText(text); } catch { return; }
          // data-copied-label: feedback on the button and in the live region (.oc-recovery-codes-status)
          const label = btn.querySelector('.oc-recovery-codes-label');
          const status = panel.querySelector('.oc-recovery-codes-status');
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
          return;
        }
        if (action === 'print') {
          // only the codes on paper: a hidden iframe with the title and the list
          const esc = (t) => t.replace(/[&<>"']/g, (ch) => `&#$${ch.charCodeAt(0)};`);
          const title = esc(panel.querySelector('.oc-recovery-codes-title')?.textContent.trim() || 'Recovery codes');
          const frame = document.createElement('iframe');
          frame.setAttribute('aria-hidden', 'true');
          frame.style.cssText = 'position:fixed;inline-size:0;block-size:0;border:0;inset:auto auto 0 0';
          frame.srcdoc = `<!doctype html><meta charset="utf-8"><title>$${title}</title><style>body{font:14px ui-monospace,Consolas,monospace;margin:2cm}h1{font:600 16px system-ui,sans-serif}ul{list-style:none;padding:0;columns:2}</style><h1>$${title}</h1><ul>$${codes.map((c) => `<li>$${esc(c)}</li>`).join('')}</ul>`;
          frame.addEventListener('load', () => { frame.contentWindow.print(); setTimeout(() => frame.remove(), 1000); });
          document.body.append(frame);
          return;
        }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([text + '\\n'], { type: 'text/plain' }));
        a.download = btn.dataset.filename || 'recovery-codes.txt';
        a.click();
        URL.revokeObjectURL(a.href);
      });
    </script>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-recovery-codes` | Panel (warning tint) |
| `.oc-recovery-codes-title / -warning` | Heading and explanation |
| `.oc-recovery-codes-list` | Two-column monospace grid (selectable with one click) |
| `.oc-recovery-codes-actions` | Button row. `data-oc-recovery="copy\|download\|print"` wires a button to the optional script. |
| `.oc-recovery-codes-warning` icon | An `svg` before the text (mdi:alert-outline) takes the warning color (0.17.0). |
| `data-copied-label` + `.oc-recovery-codes-label` | The copy button shows the copied label (default "Copied") for 2s; `.oc-recovery-codes-icon-copy` / `-copied` swap on `.is-copied` (0.17.0). Prop `copiedLabel`. |
| `.oc-recovery-codes-status` | Visually hidden `role="status"` live region that announces the copied label (0.17.0). |
| `print`, `printLabel`, `icons` (props) | A Print button that prints only the codes; icons on the buttons and the warning (default on) (0.17.0). React also exports `printRecoveryCodes(codes, title)`. |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { RecoveryCodes } from "@birdycom/omniaui-react";
<RecoveryCodes />
<!-- Vue -->
import { OcRecoveryCodes } from "@birdycom/omniaui-vue";
<OcRecoveryCodes />
<!-- Laravel Blade -->
<x-oc::recovery-codes />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/recovery-codes.json` (also in the npm package).

### React

#### `<RecoveryCodes>`

`.oc-recovery-codes`: warning panel with a code grid, "Copy all", "Download .txt" and optionally "Print".

| Prop | Type | Description |
| --- | --- | --- |
| `codes` _required_ | `string[]` |  |
| `title` | `ReactNode` |  |
| `warning` | `ReactNode` |  |
| `copyLabel` | `string` |  |
| `copiedLabel` | `string` | Feedback on the copy button and in a live region after copying (default "Copied"). |
| `downloadLabel` | `string` |  |
| `print` | `boolean` | A "Print" button (prints only the codes). Default false. |
| `printLabel` | `string` |  |
| `fileName` | `string` | File name of the download (default `recovery-codes.txt`). |
| `icons` | `boolean` | Icons on the buttons and at the warning (Omnia webicons). Default true. |
| `onCopy` | `(codes: string[]) => void` |  |
| `onDownload` | `(codes: string[]) => void` |  |
| `onPrint` | `(codes: string[]) => void` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "title" | "onCopy">`.

### Vue

#### `<OcRecoveryCodes>`

Warning panel with a code grid plus "copy all" and "download .txt" actions (handled here), and optionally "print" (only the codes). Emits `copy`, `download` and `print`. Slot: actions (replaces the buttons). 0.17.0: copiedLabel (feedback on the copy button and in a live region), print / printLabel, icons (Omnia webicons on the buttons and at the warning; default true).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `codes` _required_ | `string[]` | — |  |
| `title` | `string` | `'Recovery codes'` |  |
| `warning` | `string` | `'Store these codes somewhere safe. Each code works once.'` |  |
| `copyLabel` | `string` | `'Copy all'` |  |
| `copiedLabel` | `string` | `'Copied'` |  |
| `downloadLabel` | `string` | `'Download .txt'` |  |
| `print` | `boolean` | `false` |  |
| `printLabel` | `string` | `'Print'` |  |
| `filename` | `string` | `'recovery-codes.txt'` |  |
| `icons` | `boolean` | `true` |  |

| Event | Arguments |
| --- | --- |
| `copy` | — |
| `download` | — |
| `print` | — |

| Slot |
| --- |
| `actions` |

### Blade

#### `<x-oc::recovery-codes>`

| Prop | Default |
| --- | --- |
| `codes` | `[]` |
| `title` | `'Recovery codes'` |
| `warning` | `'Store these codes somewhere safe. Each code works once.'` |
| `copy` | `'Copy all'` |
| `copiedLabel` | `'Copied'` |
| `download` | `'Download .txt'` |
| `print` | `false` |
| `printLabel` | `'Print'` |
| `filename` | `'recovery-codes.txt'` |
| `icons` | `true` |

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
| `packages/ui/snippets/recovery-codes.html` | Copy-paste markup |
| `packages/react/src/components/RecoveryCodes.tsx` / `packages/vue/src/components/OcRecoveryCodes.vue` | Wrappers |
| `resources/views/components/recovery-codes.blade.php` | Laravel: `<x-oc::recovery-codes>` |
