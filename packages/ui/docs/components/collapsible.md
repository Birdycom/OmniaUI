# Collapsible section

Source: https://omniaui.eu/ui/components/collapsible (version 0.19.10)

A native `<details>` that looks like a card. Use `open` for the default state. Unlike the accordion, sections are independent. [All components](../components.md).

## Examples

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/collapsible.html`.

Click the title bar (or Tab to it and press Enter) to fold the section and open it again. It is a native `<details>`, so it needs no script.

#### Collapsible section

HTML:

```html
<details class="oc-collapsible" open>
  <summary>
    <svg data-icon="mdi:information-outline" class="oc-collapsible-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 9h2V7h-2m1 13c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m0-18A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m-1 15h2v-6h-2z" /></svg>
    <span class="oc-collapsible-title">General information</span>
  </summary>
  <div class="oc-collapsible-content">
    <div class="oc-field">
      <label class="oc-field-label" for="oc-collapsible-name">Name</label>
      <input class="oc-input" id="oc-collapsible-name" value="Company 1 BV">
    </div>
  </div>
</details>
```

React:

```tsx
<Collapsible defaultOpen title="General information" icon={<Webicon name="mdi:information-outline" bare className="oc-collapsible-icon" />}>
  <FormField label="Name">
    <Input defaultValue="Company 1 BV" />
  </FormField>
</Collapsible>
```

Vue:

```vue
<OcCollapsible title="General information" :open="true">
  <template #icon><OcWebicon name="mdi:information-outline" bare class="oc-collapsible-icon" /></template>
  <OcFormField label="Name" v-slot="f">
    <OcInput :id="f.id" model-value="Company 1 BV" />
  </OcFormField>
</OcCollapsible>
```

Blade:

```blade
<x-oc::collapsible title="General information" open>
    <x-slot:icon><x-oc::webicon name="mdi:information-outline" bare class="oc-collapsible-icon" /></x-slot:icon>
    <x-oc::form-field label="Name" for="company-name" name="name">
        <x-oc::input id="company-name" name="name" value="Company 1 BV" />
    </x-oc::form-field>
</x-oc::collapsible>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CompanyGeneral extends Component
{
    public string $name = 'Company 1 BV';

    public function render()
    {
        return view('livewire.company-general');
    }
}

{{-- resources/views/livewire/company-general.blade.php --}}
<div>
    <x-oc::collapsible title="General information" open>
        <x-slot:icon><x-oc::webicon name="mdi:information-outline" bare class="oc-collapsible-icon" /></x-slot:icon>
        <x-oc::form-field label="Name" for="company-name" name="name">
            <x-oc::wire.input id="company-name" model="name" blur />
        </x-oc::form-field>
    </x-oc::collapsible>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <details class="oc-collapsible" open>
      <summary>
        <svg data-icon="mdi:information-outline" class="oc-collapsible-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 9h2V7h-2m1 13c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m0-18A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m-1 15h2v-6h-2z" /></svg>
        <span class="oc-collapsible-title">General information</span>
      </summary>
      <div class="oc-collapsible-content">
        <div class="oc-field">
          <label class="oc-field-label" for="oc-collapsible-name">Name</label>
          <input class="oc-input" id="oc-collapsible-name" value="Company 1 BV">
        </div>
      </div>
    </details>
    """
}
```

### Plain, for a list inside a panel

`--plain` drops the card (no background, border or shadow): the sections become a calm list with a thin line between them, for use inside a card, a sheet or a block that already has its own surface. The rows are at least 44px high, easy to tap. Open and close them with a click or with Tab and Enter.

#### Collapsible - plain

HTML:

```html
<div class="oc-card w-full oc-card--p-0.5 max-inline-size-30">
  <details class="oc-collapsible oc-collapsible--plain" open>
    <summary><span class="oc-collapsible-title">Opening hours</span></summary>
    <div class="oc-collapsible-content">Monday to Friday, 9:00 to 17:00. Closed on public holidays.</div>
  </details>
  <details class="oc-collapsible oc-collapsible--plain">
    <summary><span class="oc-collapsible-title">Address</span></summary>
    <div class="oc-collapsible-content">Company 1, Street 1, 1000 City 1.</div>
  </details>
  <details class="oc-collapsible oc-collapsible--plain">
    <summary><span class="oc-collapsible-title">Contact</span></summary>
    <div class="oc-collapsible-content">info@company1.example</div>
  </details>
</div>
```

React:

```tsx
<Card className="p-0.5 max-inline-size-30">
  <Collapsible plain defaultOpen title="Opening hours">Monday to Friday, 9:00 to 17:00. Closed on public holidays.</Collapsible>
  <Collapsible plain title="Address">Company 1, Street 1, 1000 City 1.</Collapsible>
  <Collapsible plain title="Contact">info@company1.example</Collapsible>
</Card>
```

Vue:

```vue
<OcCollapsible plain :open="true" title="Opening hours">Monday to Friday, 9:00 to 17:00. Closed on public holidays.</OcCollapsible>
<OcCollapsible plain title="Address">Company 1, Street 1, 1000 City 1.</OcCollapsible>
<OcCollapsible plain title="Contact">info@company1.example</OcCollapsible>
```

Blade:

```blade
<x-oc::collapsible plain open title="Opening hours">Monday to Friday, 9:00 to 17:00. Closed on public holidays.</x-oc::collapsible>
<x-oc::collapsible plain title="Address">Company 1, Street 1, 1000 City 1.</x-oc::collapsible>
<x-oc::collapsible plain title="Contact">info@company1.example</x-oc::collapsible>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CompanyInfo extends Component
{
    /** @var array<string, string> title => text */
    public array $sections = [
        'Opening hours' => 'Monday to Friday, 9:00 to 17:00. Closed on public holidays.',
        'Address' => 'Company 1, Street 1, 1000 City 1.',
        'Contact' => 'info@company1.example',
    ];

    public function render()
    {
        return view('livewire.company-info');
    }
}

{{-- resources/views/livewire/company-info.blade.php --}}
<div>
    <x-oc::card class="w-full oc-card--p-0.5 max-inline-size-30">
        @foreach ($sections as $title => $text)
            <x-oc::collapsible plain :open="$loop->first" :title="$title">{{ $text }}</x-oc::collapsible>
        @endforeach
    </x-oc::card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-card w-full oc-card--p-0.5 max-inline-size-30">
      <details class="oc-collapsible oc-collapsible--plain" open>
        <summary><span class="oc-collapsible-title">Opening hours</span></summary>
        <div class="oc-collapsible-content">Monday to Friday, 9:00 to 17:00. Closed on public holidays.</div>
      </details>
      <details class="oc-collapsible oc-collapsible--plain">
        <summary><span class="oc-collapsible-title">Address</span></summary>
        <div class="oc-collapsible-content">Company 1, Street 1, 1000 City 1.</div>
      </details>
      <details class="oc-collapsible oc-collapsible--plain">
        <summary><span class="oc-collapsible-title">Contact</span></summary>
        <div class="oc-collapsible-content">info@company1.example</div>
      </details>
    </div>
    """
}
```

### Hint, maybe at a cost

A tip the player opens on purpose. `.oc-collapsible--hint` draws a dashed frame in the warning tone until it is opened, with a lightbulb, and `.oc-collapsible-meta` puts the cost (or a count) in the header before the chevron. With `once` the React, Vue and Blade components keep an opened hint open: a seen hint stays seen. Your app takes the points off in `onOpenChange`.

#### Collapsible - hint

HTML:

```html
<div class="gap-0.7 grid inline-size-cap-30">
  <details class="oc-collapsible oc-collapsible--hint oc-collapsible--dense">
    <summary>
      <span class="oc-collapsible-icon" aria-hidden="true"><iconify-icon icon="mdi:lightbulb-on-outline"></iconify-icon></span>
      <span class="oc-collapsible-title">Show a hint</span>
      <span class="oc-collapsible-meta">−5 points</span>
    </summary>
    <div class="oc-collapsible-content">Look up at the clock above the gate: the year is carved in the stone.</div>
  </details>
  <details class="oc-collapsible oc-collapsible--hint oc-collapsible--dense" open>
    <summary>
      <span class="oc-collapsible-icon" aria-hidden="true"><iconify-icon icon="mdi:lightbulb-on-outline"></iconify-icon></span>
      <span class="oc-collapsible-title">Second hint</span>
      <span class="oc-collapsible-meta">−10 points</span>
    </summary>
    <div class="oc-collapsible-content">It is the same year as the tower of the town hall.</div>
  </details>
</div>
```

React:

```tsx
<Collapsible hint once dense meta="−5 points" title="Show a hint" onOpenChange={(open) => open && useHint(1)}>
  Look up at the clock above the gate: the year is carved in the stone.
</Collapsible>
```

Vue:

```vue
<OcCollapsible hint once dense meta="−5 points" title="Show a hint" @update:open="(o) => o && useHint(1)">
  Look up at the clock above the gate: the year is carved in the stone.
</OcCollapsible>
```

Blade:

```blade
<x-oc::collapsible hint dense meta="−5 points" title="Show a hint">
    Look up at the clock above the gate: the year is carved in the stone.
</x-oc::collapsible>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StepHints extends Component
{
    public int $points = 100;

    /** @var list<int> */
    public array $used = [];

    public function useHint(int $hint): void
    {
        if (! in_array($hint, $this->used, true)) {
            $this->used[] = $hint;
            $this->points -= $hint === 1 ? 5 : 10;
        }
    }

    public function render()
    {
        return view('livewire.step-hints');
    }
}

{{-- resources/views/livewire/step-hints.blade.php --}}
<div class="gap-0.7 grid inline-size-cap-30">
    {{-- the first toggle costs the points; hint stays open once seen --}}
    <x-oc::collapsible hint dense meta="−5 points" title="Show a hint" :open="in_array(1, $used)" x-on:toggle.once="$wire.useHint(1)">
        Look up at the clock above the gate: the year is carved in the stone.
    </x-oc::collapsible>
    <x-oc::collapsible hint dense meta="−10 points" title="Second hint" :open="in_array(2, $used)" x-on:toggle.once="$wire.useHint(2)">
        It is the same year as the tower of the town hall.
    </x-oc::collapsible>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:lightbulb-on-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <div class="gap-0.7 grid inline-size-cap-30">
      <details class="oc-collapsible oc-collapsible--hint oc-collapsible--dense">
        <summary>
          <span class="oc-collapsible-icon" aria-hidden="true">${my_app.icons.webicon("mdi:lightbulb-on-outline")}</span>
          <span class="oc-collapsible-title">Show a hint</span>
          <span class="oc-collapsible-meta">−5 points</span>
        </summary>
        <div class="oc-collapsible-content">Look up at the clock above the gate: the year is carved in the stone.</div>
      </details>
      <details class="oc-collapsible oc-collapsible--hint oc-collapsible--dense" open>
        <summary>
          <span class="oc-collapsible-icon" aria-hidden="true">${my_app.icons.webicon("mdi:lightbulb-on-outline")}</span>
          <span class="oc-collapsible-title">Second hint</span>
          <span class="oc-collapsible-meta">−10 points</span>
        </summary>
        <div class="oc-collapsible-content">It is the same year as the tower of the town hall.</div>
      </details>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes. Slots: icon, title (summary), content (default).

| Class / attribute | Description |
| --- | --- |
| `.oc-collapsible--hint` + `.oc-collapsible-meta` | A tip opened on purpose (dashed warning frame, lightbulb) and a pill in the header (cost, count). Props `hint`, `meta`, `once` (stays open once opened) |
| `details.oc-collapsible` | Root. Modifiers: `--dense` (compact paddings), `--plain` (no card: a list of sections inside a panel, a line between neighbours). React / Vue / Blade: `dense`, `plain`. |
| `summary` | Header row with `.oc-collapsible-icon` + `.oc-collapsible-title`; the chevron is CSS |
| `.oc-collapsible-content` | Body with a top border |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { Collapsible } from "@birdycom/omniaui-react";
<Collapsible />
<!-- Vue -->
import { OcCollapsible } from "@birdycom/omniaui-vue";
<OcCollapsible />
<!-- Laravel Blade -->
<x-oc::collapsible />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/collapsible.json` (also in the npm package).

### React

#### `<Collapsible>`

`<details class="oc-collapsible">` card-style section.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` | Summary text (`oc-collapsible-title`). |
| `icon` | `ReactNode` | Optional leading icon, e.g. an inline `<svg className="oc-collapsible-icon">`. |
| `dense` | `boolean` | Compact paddings. |
| `plain` | `boolean` | No card: for a list of sections inside a panel (`oc-collapsible--plain`). |
| `hint` | `boolean` | A tip the user opens on purpose (`oc-collapsible--hint`, a lightbulb unless you pass `icon`). |
| `meta` | `ReactNode` | A pill in the header before the chevron ("−5 points", a count). |
| `once` | `boolean` | Once opened it stays open (a seen hint stays seen). |
| `open` | `boolean` |  |
| `defaultOpen` | `boolean` |  |
| `onOpenChange` | `(open: boolean) => void` |  |

Also accepts the attributes of `Omit<DetailsHTMLAttributes<HTMLDetailsElement>, "title" | "open" | "onToggle">`.

### Vue

#### `<OcCollapsible>`

Card-style details/summary section. v-model:open. Slots: icon, title, default (content). Classes: --dense, --plain (no card), --hint (a tip opened on purpose, lightbulb), meta (pill before the chevron), once (stays open once opened).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — |  |
| `dense` | `boolean` | — |  |
| `plain` | `boolean` | — |  |
| `hint` | `boolean` | — |  |
| `meta` | `string` | — |  |
| `once` | `boolean` | — |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model:open` | `boolean` | `false` |

| Slot |
| --- |
| `icon` |
| `title` |
| `default` |

### Blade

#### `<x-oc::collapsible>`

| Prop | Default |
| --- | --- |
| `title` | — |
| `open` | `false` |
| `dense` | `false` |
| `plain` | `false` |
| `hint` | `false` |
| `meta` | `null` |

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
| `packages/ui/snippets/collapsible.html` | Copy-paste markup |
| `packages/react/src/components/Collapsible.tsx` / `packages/vue/src/components/OcCollapsible.vue` | Wrappers |
| `resources/views/components/collapsible.blade.php` | Laravel: `<x-oc::collapsible>` |
