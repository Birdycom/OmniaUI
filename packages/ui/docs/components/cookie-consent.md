# Cookie consent

Source: https://omniaui.eu/ui/components/cookie-consent (version 0.19.11)

A cookie banner with categories (necessary, statistics, marketing) on `popover="manual"`: it sits in the top layer, never blocks the page and slides in from the corner. "Customize" is a native `<details>` with the switch component. A small script remembers the choice and tells your page with an `oc-consent` event. Install with `npx omniaui add cookie-consent`. [All components](../components.md).

## Example

On this page the banner has `data-oc-consent-manual`, so it only opens with the button. On a real site it opens by itself until the visitor has chosen. Your choice is stored in `localStorage` under `oc-consent`.

Press the button: the banner slides in at the bottom of the window. Open Customize, switch Statistics on and press Save choice; open it again and your choice is still set.

#### Cookie consent

HTML:

```html
<button type="button" class="oc-btn oc-btn--outline oc-btn--sm" data-oc-consent-open="">Open the cookie banner</button>

<aside class="oc-cookie-consent" id="oc-cookie-consent" popover="manual" data-oc-consent-manual="" aria-labelledby="oc-cookie-consent-title">
  <h2 class="oc-cookie-consent__title" id="oc-cookie-consent-title"><iconify-icon icon="mdi:cookie-outline" aria-hidden="true"></iconify-icon> We use cookies</h2>
  <p class="oc-cookie-consent__text">Necessary cookies keep the site working. With your permission we also measure visits to improve the site. Read the <a href="/cookie-policy">cookie policy</a>.</p>
  <details class="oc-cookie-consent__prefs">
    <summary>Customize</summary>
    <div class="oc-cookie-consent__category">
      <span class="oc-cookie-consent__category-name">Necessary</span>
      <span class="oc-cookie-consent__category-text">Session, security and your cookie choice. Always on.</span>
      <label class="oc-switch"><input type="checkbox" role="switch" name="necessary" checked disabled aria-label="Necessary cookies"><span class="oc-switch-track"></span></label>
    </div>
    <div class="oc-cookie-consent__category">
      <span class="oc-cookie-consent__category-name">Statistics</span>
      <span class="oc-cookie-consent__category-text">Anonymous visit counts.</span>
      <label class="oc-switch"><input type="checkbox" role="switch" name="statistics" aria-label="Statistics cookies"><span class="oc-switch-track"></span></label>
    </div>
    <div class="oc-cookie-consent__category">
      <span class="oc-cookie-consent__category-name">Marketing</span>
      <span class="oc-cookie-consent__category-text">Embedded videos and ads that track you.</span>
      <label class="oc-switch"><input type="checkbox" role="switch" name="marketing" aria-label="Marketing cookies"><span class="oc-switch-track"></span></label>
    </div>
  </details>
  <div class="oc-cookie-consent__actions">
    <button type="button" class="oc-btn oc-btn--outline" data-oc-consent="necessary">Only necessary</button>
    <button type="button" class="oc-btn oc-btn--secondary" data-oc-consent="selected">Save choice</button>
    <button type="button" class="oc-btn" data-oc-consent="all">Accept all</button>
  </div>
</aside>
<script>
// Cookie consent: show when no choice is stored, save the choice, tell the page (event "oc-consent").
(() => {
  const box = document.getElementById("oc-cookie-consent");
  if (!box) return;
  const KEY = "oc-consent";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const inputs = () => [...box.querySelectorAll("input[name]")];
  const apply = (choice) => { for (const i of inputs()) if (!i.disabled) i.checked = !!choice?.[i.name]; };
  const stored = read();
  if (stored) document.dispatchEvent(new CustomEvent("oc-consent", { detail: stored }));
  else if (!box.hasAttribute("data-oc-consent-manual")) box.showPopover();
  box.addEventListener("click", (e) => {
    const mode = e.target.closest("[data-oc-consent]")?.dataset.ocConsent;
    if (!mode) return;
    const choice = { necessary: true, date: new Date().toISOString() };
    for (const i of inputs()) if (!i.disabled) choice[i.name] = mode === "all" || (mode === "selected" && i.checked);
    try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch {}
    box.hidePopover();
    document.dispatchEvent(new CustomEvent("oc-consent", { detail: choice }));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-oc-consent-open]")) return;
    apply(read());
    box.showPopover();
  });
})();
</script>
```

React:

```tsx
const categories = [
  { name: "necessary", label: "Necessary", text: "Session, security and your cookie choice. Always on.", required: true },
  { name: "statistics", label: "Statistics", text: "Anonymous visit counts." },
  { name: "marketing", label: "Marketing", text: "Embedded videos and ads that track you." },
];

{/* manual: only opens from its "Cookie settings" button (leave it out to show the banner until a choice is stored) */}
<CookieConsent
  manual
  openLabel="Open the cookie banner"
  categories={categories}
  text={<>Necessary cookies keep the site working. With your permission we also measure visits to improve the site. Read the <a href="/cookie-policy">cookie policy</a>.</>}
  onConsent={(choice) => {
    if (choice.statistics) loadStatistics();
  }}
/>
```

Vue:

```vue
<script setup lang="ts">
const categories = [
  { name: 'necessary', label: 'Necessary', text: 'Session, security and your cookie choice. Always on.', required: true },
  { name: 'statistics', label: 'Statistics', text: 'Anonymous visit counts.' },
  { name: 'marketing', label: 'Marketing', text: 'Embedded videos and ads that track you.' },
]
const loadStatistics = () => { /* your own loader */ }
</script>

<template>
  <!-- manual: only opens from its "Cookie settings" button (leave it out to show the banner until a choice is stored) -->
  <OcCookieConsent
    manual
    open-label="Open the cookie banner"
    :categories="categories"
    @consent="(choice) => choice.statistics && loadStatistics()"
  >
    <template #text>Necessary cookies keep the site working. With your permission we also measure visits to improve the site. Read the <a href="/cookie-policy">cookie policy</a>.</template>
  </OcCookieConsent>
</template>
```

Blade:

```blade
{{-- manual: only opens from its "Cookie settings" button (leave it out to show the banner until a choice is stored) --}}
<x-oc::cookie-consent manual open-label="Open the cookie banner" :categories="[
    ['name' => 'necessary', 'label' => 'Necessary', 'text' => 'Session, security and your cookie choice. Always on.', 'required' => true],
    ['name' => 'statistics', 'label' => 'Statistics', 'text' => 'Anonymous visit counts.'],
    ['name' => 'marketing', 'label' => 'Marketing', 'text' => 'Embedded videos and ads that track you.'],
]">
    Necessary cookies keep the site working. With your permission we also measure visits to improve the site. Read the <a href="/cookie-policy">cookie policy</a>.
</x-oc::cookie-consent>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CookieChoice extends Component
{
    /** @var array<string, bool|string> */
    public array $choice = [];

    /** The switches under "Customize"; the name is the key in the stored choice. */
    public array $categories = [
        ['name' => 'necessary', 'label' => 'Necessary', 'text' => 'Session, security and your cookie choice. Always on.', 'required' => true],
        ['name' => 'statistics', 'label' => 'Statistics', 'text' => 'Anonymous visit counts.'],
        ['name' => 'marketing', 'label' => 'Marketing', 'text' => 'Embedded videos and ads that track you.'],
    ];

    /** The banner stores the choice in the browser and fires "oc-consent"; keep a copy on the server. */
    public function store(array $choice): void
    {
        $this->choice = $choice;
        session(['cookie_consent' => $choice]);
    }

    public function render()
    {
        return view('livewire.cookie-choice');
    }
}

{{-- resources/views/livewire/cookie-choice.blade.php --}}
<div x-data x-on:oc-consent.document="$wire.store($event.detail)">
    <div wire:ignore>
        <x-oc::cookie-consent manual open-label="Open the cookie banner" :categories="$categories">
            Necessary cookies keep the site working. With your permission we also measure visits to improve the site. Read the <a href="/cookie-policy">cookie policy</a>.
        </x-oc::cookie-consent>
    </div>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:cookie-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <button type="button" class="oc-btn oc-btn--outline oc-btn--sm" data-oc-consent-open="">Open the cookie banner</button>

    <aside class="oc-cookie-consent" id="oc-cookie-consent" popover="manual" data-oc-consent-manual="" aria-labelledby="oc-cookie-consent-title">
      <h2 class="oc-cookie-consent__title" id="oc-cookie-consent-title">${my_app.icons.webicon("mdi:cookie-outline")} We use cookies</h2>
      <p class="oc-cookie-consent__text">Necessary cookies keep the site working. With your permission we also measure visits to improve the site. Read the <a href="/cookie-policy">cookie policy</a>.</p>
      <details class="oc-cookie-consent__prefs">
        <summary>Customize</summary>
        <div class="oc-cookie-consent__category">
          <span class="oc-cookie-consent__category-name">Necessary</span>
          <span class="oc-cookie-consent__category-text">Session, security and your cookie choice. Always on.</span>
          <label class="oc-switch"><input type="checkbox" role="switch" name="necessary" checked disabled aria-label="Necessary cookies"><span class="oc-switch-track"></span></label>
        </div>
        <div class="oc-cookie-consent__category">
          <span class="oc-cookie-consent__category-name">Statistics</span>
          <span class="oc-cookie-consent__category-text">Anonymous visit counts.</span>
          <label class="oc-switch"><input type="checkbox" role="switch" name="statistics" aria-label="Statistics cookies"><span class="oc-switch-track"></span></label>
        </div>
        <div class="oc-cookie-consent__category">
          <span class="oc-cookie-consent__category-name">Marketing</span>
          <span class="oc-cookie-consent__category-text">Embedded videos and ads that track you.</span>
          <label class="oc-switch"><input type="checkbox" role="switch" name="marketing" aria-label="Marketing cookies"><span class="oc-switch-track"></span></label>
        </div>
      </details>
      <div class="oc-cookie-consent__actions">
        <button type="button" class="oc-btn oc-btn--outline" data-oc-consent="necessary">Only necessary</button>
        <button type="button" class="oc-btn oc-btn--secondary" data-oc-consent="selected">Save choice</button>
        <button type="button" class="oc-btn" data-oc-consent="all">Accept all</button>
      </div>
    </aside>
    <script>
    // Cookie consent: show when no choice is stored, save the choice, tell the page (event "oc-consent").
    (() => {
      const box = document.getElementById("oc-cookie-consent");
      if (!box) return;
      const KEY = "oc-consent";
      const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
      const inputs = () => [...box.querySelectorAll("input[name]")];
      const apply = (choice) => { for (const i of inputs()) if (!i.disabled) i.checked = !!choice?.[i.name]; };
      const stored = read();
      if (stored) document.dispatchEvent(new CustomEvent("oc-consent", { detail: stored }));
      else if (!box.hasAttribute("data-oc-consent-manual")) box.showPopover();
      box.addEventListener("click", (e) => {
        const mode = e.target.closest("[data-oc-consent]")?.dataset.ocConsent;
        if (!mode) return;
        const choice = { necessary: true, date: new Date().toISOString() };
        for (const i of inputs()) if (!i.disabled) choice[i.name] = mode === "all" || (mode === "selected" && i.checked);
        try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch {}
        box.hidePopover();
        document.dispatchEvent(new CustomEvent("oc-consent", { detail: choice }));
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest("[data-oc-consent-open]")) return;
        apply(read());
        box.showPopover();
      });
    })();
    </script>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/app-cookie-consent.css`. Colors are Omnia theme tokens only.

| Class / attribute | Description |
| --- | --- |
| `aside.oc-cookie-consent[popover=manual]` | The banner, bottom-right; `--bar` full width at the bottom |
| `.oc-cookie-consent__title / __text` | Heading and text with the policy link |
| `details.oc-cookie-consent__prefs` | "Customize": the category rows |
| `.oc-cookie-consent__category` | One purpose: `__category-name`, `__category-text` and an `.oc-switch` (input `name` = key) |
| `.oc-cookie-consent__actions > [data-oc-consent]` | `necessary`, `selected` or `all` |
| `[data-oc-consent-open]` | Any button or link that opens the banner again |
| `[data-oc-consent-manual]` | On the banner: never opens by itself |
| `event oc-consent` | Fired on `document` with `{ necessary, statistics, marketing, date }`, on load and after a choice |

### Platform features used

| Feature | Role |
| --- | --- |
| `popover="manual"` | Top layer without blocking the page; only the script closes it |
| `@starting-style` + `allow-discrete` | Slide-in when it opens |
| `<details>` | Preferences without a script |

### Load scripts after consent

```html
<script>
document.addEventListener("oc-consent", (e) => {
  if (e.detail.statistics) loadAnalytics();      // your own loader
  if (e.detail.marketing) enableVideoEmbeds();
});
</script>
<a href="#" data-oc-consent-open>Cookie settings</a>   <!-- in the footer -->
```

Add a category by adding a `.oc-cookie-consent__category` row; the input `name` becomes the key in the stored choice. Use `--bar` for a full-width bar at the bottom.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { CookieConsent } from "@birdycom/omniaui-react";
<CookieConsent />
<!-- Vue -->
import { OcCookieConsent } from "@birdycom/omniaui-vue";
<OcCookieConsent />
<!-- Laravel Blade -->
<x-oc::cookie-consent />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/cookie-consent.json` (also in the npm package).

### React

#### `<CookieConsent>`

`aside.oc-cookie-consent[popover=manual]` plus an optional `[data-oc-consent-open]` button.

| Prop | Type | Description |
| --- | --- | --- |
| `categories` | `CookieCategory[]` | 0.18.1: no demo categories. Without categories there is nothing to accept on top of the necessary cookies: no "Customize" panel and one button (`okLabel`, stores only the necessary cookies) instead of "Only necessary" / "Save choice" / "Accept all". |
| `title` | `ReactNode` |  |
| `text` | `ReactNode` | The text paragraph (put your policy link in it). No paragraph without `text` or `policyHref`. |
| `policyHref` | `string` | Policy link; shown as its own paragraph (`policyLabel`) when there is no `text`. |
| `policyLabel` | `ReactNode` | Text of that policy link (default "Read the cookie policy"). |
| `customizeLabel` | `ReactNode` |  |
| `necessaryLabel` | `ReactNode` |  |
| `selectedLabel` | `ReactNode` |  |
| `allLabel` | `ReactNode` |  |
| `okLabel` | `ReactNode` | 0.18.1: text of the single button without categories (default "OK"; stores only the necessary cookies). |
| `openLabel` | `ReactNode` | Text of the "Cookie settings" button that opens the banner again; null hides it. |
| `bar` | `boolean` | Full-width bar at the bottom (`--bar`). |
| `manual` | `boolean` | Never open by itself (`data-oc-consent-manual`). |
| `storageKey` | `string` |  |
| `onConsent` | `(choice: ConsentChoice) => void` | Called with the stored choice on load and after every choice. |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcCookieConsent>`

Cookie banner on popover="manual" (same markup as snippets/cookie-consent.html). Like the snippet script it shows itself when no choice is stored, saves { necessary, <categories>, date } in localStorage and fires "oc-consent" on document. Emits: consent (the choice, also on load when one is stored). Slot: text (replaces the paragraph content). Classes: .oc-cookie-consent(--bar) __title __text __prefs __category __category-name __category-text __actions 0.18.1: policyHref goes through safeHref; a javascript:, vbscript: or data: href counts as none (no paragraph).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `categories` | `CookieCategory[]` | `() => []` | 0.18.1: no demo categories. Without them there is no "Customize" panel and one button (okLabel, stores only the necessary cookies) instead of "Only necessary" / "Save choice" / "Accept all". |
| `title` | `string` | `'We use cookies'` |  |
| `policyHref` | `string` | — | Policy link, shown as its own paragraph (policyLabel) when the text slot is empty. |
| `policyLabel` | `string` | `'Read the cookie policy'` |  |
| `customizeLabel` | `string` | `'Customize'` |  |
| `necessaryLabel` | `string` | `'Only necessary'` |  |
| `selectedLabel` | `string` | `'Save choice'` |  |
| `allLabel` | `string` | `'Accept all'` |  |
| `okLabel` | `string` | `'OK'` | 0.18.1: text of the single button without categories (default "OK"). |
| `openLabel` | `string` | `'Cookie settings'` | Text of the "Cookie settings" button; empty string hides it. |
| `bar` | `boolean` | — |  |
| `manual` | `boolean` | — |  |
| `storageKey` | `string` | `'oc-consent'` |  |
| `id` | `string` | `'oc-cookie-consent'` |  |

| Event | Arguments |
| --- | --- |
| `consent` | choice: ConsentChoice |

| Slot |
| --- |
| `text` |

### Blade

#### `<x-oc::cookie-consent>`

| Prop | Default |
| --- | --- |
| `id` | `'oc-cookie-consent'` |
| `categories` | `[]` |
| `title` | `'We use cookies'` |
| `policyHref` | `null` |
| `policyLabel` | `'Read the cookie policy'` |
| `customizeLabel` | `'Customize'` |
| `necessaryLabel` | `'Only necessary'` |
| `selectedLabel` | `'Save choice'` |
| `allLabel` | `'Accept all'` |
| `okLabel` | `'OK'` |
| `openLabel` | `'Cookie settings'` |
| `bar` | `false` |
| `manual` | `false` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.5 | ✓ 24.0 | ✓ 78 |
| [`transition-behavior`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior) | ✓ 117 | ✓ 117 | ✓ 129 | ✓ 17.4 | ✓ 103 | ✓ 117 | ✓ 129 | ✓ 17.4 | ✓ 24.0 | ✓ 78 |
| [`details`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/details) | ✓ 12 | ✓ 79 | ✓ 49 | ✓ 6 | ✓ 15 | ✓ 18 | ✓ 49 | ✓ 6 | ✓ 1.0 | ✓ 14 |

Notes:

- details, Firefox: Before Firefox 57, there was a bug meaning that <details> elements can't be made open by default using the open attribute if they have a CSS animation active on them.
- details, Firefox Android: There is a bug meaning that <details> elements can't be made open by default using the open attribute if they have a CSS animation active on them.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

Based on the cookie banner of a production site, rebuilt on the popover API with OmniaUI switches.

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/app-cookie-consent.css` | Styles |
| `packages/ui/snippets/cookie-consent.html` | Markup + optional script |
