# Tag input

Source: https://omniaui.eu/ui/components/tag-input (version 0.19.10)

Chips (`.oc-tag`) can be used alone as labels. `.oc-tag-input` wraps chips and a text field in one bordered control. Adding on Enter and removing are handled by the wrapper component. [All components](../components.md).

## Example

Plain HTML and CSS. Below: the markup that builds it, also available as the snippet `packages/ui/snippets/tag-input.html`. Type a tag and press Enter or a comma, click × to remove one, or pick a suggestion.

#### Tag input

HTML:

```html
<div class="oc-tag-input" data-name="tags[]">
  <span class="oc-tag">design <button class="oc-tag-remove" type="button" aria-label="Remove design">×</button></span>
  <span class="oc-tag">internal <button class="oc-tag-remove" type="button" aria-label="Remove internal">×</button></span>
  <input type="text" placeholder="Add tag..." aria-label="Add tag" list="oc-tag-options">
</div>
<div class="oc-tag-suggestions">
  <button type="button">customer</button>
  <button type="button">supplier</button>
  <button type="button">partner</button>
</div>
```

React:

```tsx
<TagInput value={tags} onChange={setTags} suggestions={["customer", "supplier", "partner"]} />
```

Vue:

```vue
<OcTagInput v-model="tags" :suggestions="['customer', 'supplier', 'partner']" />
```

Blade:

```blade
<x-oc::tag-input name="tags" :tags="['design', 'internal']" :suggestions="['customer', 'supplier', 'partner']" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContactTags extends Component
{
    /** @var list<string> */
    public array $tags = ['design', 'internal'];

    public function save(): void
    {
        $this->validate(['tags' => 'array|max:10', 'tags.*' => 'string|max:30']);
    }

    public function render()
    {
        return view('livewire.contact-tags');
    }
}

{{-- resources/views/livewire/contact-tags.blade.php --}}
<div>
    <x-oc::wire.tag-input model="tags" :suggestions="['customer', 'supplier', 'partner']" />
    <button class="oc-btn oc-btn--sm" type="button" wire:click="save">Save tags</button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-tag-input" data-name="tags[]">
      <span class="oc-tag">design <button class="oc-tag-remove" type="button" aria-label="Remove design">×</button></span>
      <span class="oc-tag">internal <button class="oc-tag-remove" type="button" aria-label="Remove internal">×</button></span>
      <input type="text" placeholder="Add tag..." aria-label="Add tag" list="oc-tag-options">
    </div>
    <div class="oc-tag-suggestions">
      <button type="button">customer</button>
      <button type="button">supplier</button>
      <button type="button">partner</button>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/components.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-tag` | Chip |
| `.oc-tag-remove` | Remove button inside a chip |
| `.oc-tag-input` | Bordered container holding chips and one `<input>` |
| `.oc-tag-suggestions` | Row of suggestion buttons below the control |

### Optional script

Plain HTML pages need this small listener (React, Vue and Livewire wrappers have the behaviour built in). One script handles every tag input on the page.

```html
<script>
  // Tag input: Enter or comma adds a tag, × removes one, Backspace in the empty field removes the last one,
  // a suggestion button adds its text. With data-name="tags[]" on .oc-tag-input every tag carries a hidden field.
  (() => {
    const field = (box) => box.querySelector("input:not([type=hidden])");
    const tags = (box) => [...box.querySelectorAll(".oc-tag")];
    const label = (tag) => tag.firstChild.textContent.trim();
    const addTag = (box, text) => {
      const value = text.trim().replace(/,+$/, "");
      if (!value || tags(box).some((t) => label(t) === value)) return;
      const tag = document.createElement("span");
      tag.className = "oc-tag";
      tag.append(`${value} `);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "oc-tag-remove";
      remove.setAttribute("aria-label", `Remove ${value}`);
      remove.textContent = "×";
      tag.append(remove);
      if (box.dataset.name) {
        const hidden = document.createElement("input");
        hidden.type = "hidden"; hidden.name = box.dataset.name; hidden.value = value;
        tag.append(hidden);
      }
      box.insertBefore(tag, field(box));
    };
    document.addEventListener("keydown", (e) => {
      const box = e.target.closest?.(".oc-tag-input");
      if (!box || e.target !== field(box)) return;
      if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(box, e.target.value); e.target.value = ""; }
      else if (e.key === "Backspace" && !e.target.value) tags(box).pop()?.remove();
    });
    document.addEventListener("click", (e) => {
      const remove = e.target.closest?.(".oc-tag-remove");
      if (remove) { const box = remove.closest(".oc-tag-input"); remove.closest(".oc-tag").remove(); field(box)?.focus(); return; }
      const suggestion = e.target.closest?.(".oc-tag-suggestions button");
      const box = suggestion?.closest(".oc-tag-suggestions").previousElementSibling;
      if (box?.matches(".oc-tag-input")) addTag(box, suggestion.textContent);
    });
  })();
</script>
```

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { TagInput } from "@birdycom/omniaui-react";
<TagInput />
<!-- Vue -->
import { OcTagInput } from "@birdycom/omniaui-vue";
<OcTagInput />
<!-- Laravel Blade -->
<x-oc::tag-input />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/tag-input.json` (also in the npm package).

### React

#### `<TagInput>`

`.oc-tag-input`: chips with remove buttons and a free-text input (Enter or comma adds, Backspace removes).

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string[]` |  |
| `defaultValue` | `string[]` |  |
| `onChange` | `(tags: string[]) => void` |  |
| `suggestions` | `string[]` | Suggestion buttons below the control (already used tags are hidden). |
| `placeholder` | `string` |  |
| `label` | `string` | Accessible name of the text input. |
| `disabled` | `boolean` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">`.

### Vue

#### `<OcTagInput>`

Chips with remove buttons and a free-text input with suggestions. v-model: string[]. Enter or comma adds the typed tag, Backspace on an empty input removes the last one. Classes: .oc-tag, .oc-tag-remove, .oc-tag-input, .oc-tag-suggestions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `suggestions` | `string[]` | `() => []` |  |
| `placeholder` | `string` | `'Add tag...'` |  |
| `label` | `string` | `'Add tag'` |  |

| v-model | Type | Default |
| --- | --- | --- |
| `v-model` | `string[]` | `() => []` |

### Blade

#### `<x-oc::tag-input>`

| Prop | Default |
| --- | --- |
| `tags` | `[]` |
| `name` | `'tags'` |
| `placeholder` | `'Add tag...'` |
| `suggestions` | `[]` |
| `label` | `'Add tag'` |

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
| `packages/ui/snippets/tag-input.html` | Copy-paste markup |
| `packages/react/src/components/TagInput.tsx` / `packages/vue/src/components/OcTagInput.vue` | Wrappers |
| `resources/views/components/tag-input.blade.php` | Laravel: `<x-oc::tag-input>` |

/* Demo behaviour: the same script as the optional script above. */ // Tag input: Enter or comma adds a tag, × removes one, Backspace in the empty field removes the last one, // a suggestion button adds its text. With data-name="tags[]" on .oc-tag-input every tag carries a hidden field. (() => { const field = (box) => box.querySelector("input:not([type=hidden])"); const tags = (box) => [...box.querySelectorAll(".oc-tag")]; const label = (tag) => tag.firstChild.textContent.trim(); const addTag = (box, text) => { const value = text.trim().replace(/,+$/, ""); if (!value || tags(box).some((t) => label(t) === value)) return; const tag = document.createElement("span"); tag.className = "oc-tag"; tag.append(`${value} `); const remove = document.createElement("button"); remove.type = "button"; remove.className = "oc-tag-remove"; remove.setAttribute("aria-label", `Remove ${value}`); remove.textContent = "×"; tag.append(remove); if (box.dataset.name) { const hidden = document.createElement("input"); hidden.type = "hidden"; hidden.name = box.dataset.name; hidden.value = value; tag.append(hidden); } box.insertBefore(tag, field(box)); }; document.addEventListener("keydown", (e) => { const box = e.target.closest?.(".oc-tag-input"); if (!box || e.target !== field(box)) return; if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(box, e.target.value); e.target.value = ""; } else if (e.key === "Backspace" && !e.target.value) tags(box).pop()?.remove(); }); document.addEventListener("click", (e) => { const remove = e.target.closest?.(".oc-tag-remove"); if (remove) { const box = remove.closest(".oc-tag-input"); remove.closest(".oc-tag").remove(); field(box)?.focus(); return; } const suggestion = e.target.closest?.(".oc-tag-suggestions button"); const box = suggestion?.closest(".oc-tag-suggestions").previousElementSibling; if (box?.matches(".oc-tag-input")) addTag(box, suggestion.textContent); }); })();
