# Entity card

Source: https://omniaui.eu/ui/components/entity-card (version 0.19.11)

A framed square cell with a picture, glyph or icon, next to a detail column: eyebrow, title, description and a small list of facts. Use it for dictionary entries, symbols, collection items or products. It stacks by itself in narrow containers (container query). [All components](../components.md).

## Examples

Plain HTML and CSS. The facts are a real `<dl>`; the tags are [Badges](./badge.md).

#### Entity card

HTML:

```html
<article class="oc-entity-card max-inline-size-34">
  <div class="oc-entity-card__grid">
    <div class="oc-entity-card__frame"><span class="oc-entity-card__glyph" aria-hidden="true">☥</span></div>
    <div class="oc-entity-card__body">
      <p class="oc-entity-card__eyebrow">Symbol · Ancient Egypt</p>
      <h3 class="oc-entity-card__title">Ankh</h3>
      <p class="oc-entity-card__description">The sign of life. Often held by gods in temple reliefs.</p>
      <dl class="oc-entity-card__facts">
        <dt>Code</dt><dd>S34</dd>
        <dt>Period</dt><dd>Early Dynastic onwards</dd>
        <dt>Reading</dt><dd>ʿnḫ</dd>
      </dl>
    </div>
  </div>
  <div class="oc-entity-card__footer">
    <span class="oc-badge oc-badge--secondary">Life</span>
    <span class="oc-badge oc-badge--secondary">Amulet</span>
  </div>
</article>
```

React:

```tsx
<EntityCard
  className="max-inline-size-34"
  glyph="☥"
  eyebrow="Symbol · Ancient Egypt"
  title="Ankh"
  description="The sign of life. Often held by gods in temple reliefs."
  facts={[["Code", "S34"], ["Period", "Early Dynastic onwards"], ["Reading", "ʿnḫ"]]}
  footer={<>
    <Badge variant="secondary">Life</Badge>
    <Badge variant="secondary">Amulet</Badge>
  </>}
/>
```

Vue:

```vue
<OcEntityCard
  class="max-inline-size-34"
  glyph="☥"
  eyebrow="Symbol · Ancient Egypt"
  title="Ankh"
  description="The sign of life. Often held by gods in temple reliefs."
  :facts="[['Code', 'S34'], ['Period', 'Early Dynastic onwards'], ['Reading', 'ʿnḫ']]"
>
  <template #footer>
    <OcBadge variant="secondary">Life</OcBadge>
    <OcBadge variant="secondary">Amulet</OcBadge>
  </template>
</OcEntityCard>
```

Blade:

```blade
<x-oc::entity-card
    class="max-inline-size-34"
    glyph="☥"
    eyebrow="Symbol · Ancient Egypt"
    title="Ankh"
    description="The sign of life. Often held by gods in temple reliefs."
    :facts="['Code' => 'S34', 'Period' => 'Early Dynastic onwards', 'Reading' => 'ʿnḫ']"
>
    <x-slot:footer>
        <x-oc::badge variant="secondary">Life</x-oc::badge>
        <x-oc::badge variant="secondary">Amulet</x-oc::badge>
    </x-slot:footer>
</x-oc::entity-card>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class SymbolCard extends Component
{
    public string $glyph = '☥';

    public string $name = 'Ankh';

    /** @var array<string, string> */
    public array $facts = ['Code' => 'S34', 'Period' => 'Early Dynastic onwards', 'Reading' => 'ʿnḫ'];

    /** @var list<string> */
    public array $tags = ['Life', 'Amulet'];

    public function render()
    {
        return view('livewire.symbol-card');
    }
}

{{-- resources/views/livewire/symbol-card.blade.php --}}
<div>
    <x-oc::entity-card class="max-inline-size-34" :glyph="$glyph" eyebrow="Symbol · Ancient Egypt" :title="$name"
        description="The sign of life. Often held by gods in temple reliefs." :facts="$facts">
        <x-slot:footer>
            @foreach ($tags as $tag)
                <x-oc::badge variant="secondary">{{ $tag }}</x-oc::badge>
            @endforeach
        </x-slot:footer>
    </x-oc::entity-card>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-entity-card max-inline-size-34">
      <div class="oc-entity-card__grid">
        <div class="oc-entity-card__frame"><span class="oc-entity-card__glyph" aria-hidden="true">☥</span></div>
        <div class="oc-entity-card__body">
          <p class="oc-entity-card__eyebrow">Symbol · Ancient Egypt</p>
          <h3 class="oc-entity-card__title">Ankh</h3>
          <p class="oc-entity-card__description">The sign of life. Often held by gods in temple reliefs.</p>
          <dl class="oc-entity-card__facts">
            <dt>Code</dt><dd>S34</dd>
            <dt>Period</dt><dd>Early Dynastic onwards</dd>
            <dt>Reading</dt><dd>ʿnḫ</dd>
          </dl>
        </div>
      </div>
      <div class="oc-entity-card__footer">
        <span class="oc-badge oc-badge--secondary">Life</span>
        <span class="oc-badge oc-badge--secondary">Amulet</span>
      </div>
    </article>
    """
}
```

### Picture, stacked and small

A picture fills the frame. `--stacked` puts the frame on top (good for grids); `--sm` is a compact list item.

#### Variants

HTML:

```html
<article class="oc-entity-card oc-entity-card--stacked">
  <div class="oc-entity-card__grid">
    <div class="oc-entity-card__frame"><img src="/img/shop/product-4.svg" alt="Clay pot" width="240" height="240"></div>
    <div class="oc-entity-card__body"><p class="oc-entity-card__eyebrow">Collection · Room 4</p><h3 class="oc-entity-card__title">Clay pot</h3><p class="oc-entity-card__description">Hand-thrown, 3rd century.</p></div>
  </div>
</article>

<article class="oc-entity-card oc-entity-card--sm">
  <div class="oc-entity-card__grid">
    <div class="oc-entity-card__frame"><span class="oc-entity-card__glyph" aria-hidden="true">☉</span></div>
    <div class="oc-entity-card__body"><h3 class="oc-entity-card__title">Ra</h3><p class="oc-entity-card__description">Sun disk · N5</p></div>
  </div>
</article>
<article class="oc-entity-card oc-entity-card--sm">
  <div class="oc-entity-card__grid">
    <div class="oc-entity-card__frame"><span class="oc-entity-card__glyph" aria-hidden="true">☾</span></div>
    <div class="oc-entity-card__body"><h3 class="oc-entity-card__title">Iah</h3><p class="oc-entity-card__description">Moon · N11</p></div>
  </div>
</article>
```

React:

```tsx
<EntityCard stacked media={<img src="/img/shop/product-4.svg" alt="Clay pot" width={240} height={240} />}
  eyebrow="Collection · Room 4" title="Clay pot" description="Hand-thrown, 3rd century." />

<EntityCard size="sm" glyph="☉" title="Ra" description="Sun disk · N5" />
<EntityCard size="sm" glyph="☾" title="Iah" description="Moon · N11" />
```

Vue:

```vue
<OcEntityCard stacked eyebrow="Collection · Room 4" title="Clay pot" description="Hand-thrown, 3rd century.">
  <template #media><img src="/img/shop/product-4.svg" alt="Clay pot" width="240" height="240"></template>
</OcEntityCard>

<OcEntityCard size="sm" glyph="☉" title="Ra" description="Sun disk · N5" />
<OcEntityCard size="sm" glyph="☾" title="Iah" description="Moon · N11" />
```

Blade:

```blade
<x-oc::entity-card stacked eyebrow="Collection · Room 4" title="Clay pot" description="Hand-thrown, 3rd century.">
    <x-slot:media><img src="/img/shop/product-4.svg" alt="Clay pot" width="240" height="240"></x-slot:media>
</x-oc::entity-card>

<x-oc::entity-card size="sm" glyph="☉" title="Ra" description="Sun disk · N5" />
<x-oc::entity-card size="sm" glyph="☾" title="Iah" description="Moon · N11" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class CollectionCards extends Component
{
    /** @var list<array{glyph: string, title: string, description: string}> */
    public array $signs = [
        ['glyph' => '☉', 'title' => 'Ra', 'description' => 'Sun disk · N5'],
        ['glyph' => '☾', 'title' => 'Iah', 'description' => 'Moon · N11'],
    ];

    public function render()
    {
        return view('livewire.collection-cards');
    }
}

{{-- resources/views/livewire/collection-cards.blade.php --}}
<div>
    <x-oc::entity-card stacked eyebrow="Collection · Room 4" title="Clay pot" description="Hand-thrown, 3rd century.">
        <x-slot:media><img src="/img/shop/product-4.svg" alt="Clay pot" width="240" height="240"></x-slot:media>
    </x-oc::entity-card>

    @foreach ($signs as $sign)
        <x-oc::entity-card size="sm" :glyph="$sign['glyph']" :title="$sign['title']" :description="$sign['description']" />
    @endforeach
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <article class="oc-entity-card oc-entity-card--stacked">
      <div class="oc-entity-card__grid">
        <div class="oc-entity-card__frame"><img src="/img/shop/product-4.svg" alt="Clay pot" width="240" height="240"></div>
        <div class="oc-entity-card__body"><p class="oc-entity-card__eyebrow">Collection · Room 4</p><h3 class="oc-entity-card__title">Clay pot</h3><p class="oc-entity-card__description">Hand-thrown, 3rd century.</p></div>
      </div>
    </article>

    <article class="oc-entity-card oc-entity-card--sm">
      <div class="oc-entity-card__grid">
        <div class="oc-entity-card__frame"><span class="oc-entity-card__glyph" aria-hidden="true">☉</span></div>
        <div class="oc-entity-card__body"><h3 class="oc-entity-card__title">Ra</h3><p class="oc-entity-card__description">Sun disk · N5</p></div>
      </div>
    </article>
    <article class="oc-entity-card oc-entity-card--sm">
      <div class="oc-entity-card__grid">
        <div class="oc-entity-card__frame"><span class="oc-entity-card__glyph" aria-hidden="true">☾</span></div>
        <div class="oc-entity-card__body"><h3 class="oc-entity-card__title">Iah</h3><p class="oc-entity-card__description">Moon · N11</p></div>
      </div>
    </article>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/media-entity-card.css`. Colors are theme tokens (`--oc-*`), so light and dark mode work without extra classes.

| Class | Description |
| --- | --- |
| `.oc-entity-card` | Card (inline-size container); `--stacked`, `--sm` |
| `.oc-entity-card__grid` | Frame \| body grid |
| `.oc-entity-card__frame` | Square double frame; `--contain` for logos / symbols |
| `.oc-entity-card__glyph` | Large character or icon inside the frame |
| `.oc-entity-card__eyebrow / __title / __description` | Text of the detail column |
| `dl.oc-entity-card__facts` | Key / value facts |
| `.oc-entity-card__footer` | Tags or actions under a divider |

### Accessibility

- A decorative glyph gets`aria-hidden="true"`when the title already names it; a meaningful picture keeps its`alt`.
- Facts are a description list (`<dt>`/`<dd>`), so screen readers pair each key with its value.
- To make the whole card a link, wrap the title text in an`<a>`; keep other links in the footer.

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { EntityCard } from "@birdycom/omniaui-react";
<EntityCard />
<!-- Vue -->
import { OcEntityCard } from "@birdycom/omniaui-vue";
<OcEntityCard />
<!-- Laravel Blade -->
<x-oc::entity-card />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/entity-card.json` (also in the npm package).

### React

#### `<EntityCard>`

`article.oc-entity-card`: framed media cell + detail column.

| Prop | Type | Description |
| --- | --- | --- |
| `title` _required_ | `ReactNode` |  |
| `eyebrow` | `ReactNode` |  |
| `description` | `ReactNode` |  |
| `src` | `string` | Picture in the frame. |
| `alt` | `string` |  |
| `glyph` | `ReactNode` | Large character or icon in the frame (when there is no `src`). |
| `media` | `ReactNode` | Anything else for the frame (svg, placeholder art). Wins over src / glyph. |
| `contain` | `boolean` | Keep a margin around a logo / symbol picture (`__frame--contain`). |
| `facts` | `Array<[ReactNode, ReactNode]>` | Key / value facts, rendered as a <dl>. |
| `footer` | `ReactNode` | Tags or actions under a divider. |
| `stacked` | `boolean` |  |
| `size` | `"sm" \| "md"` |  |

Also accepts the attributes of `Omit<HTMLAttributes<HTMLElement>, "title">`.

### Vue

#### `<OcEntityCard>`

Framed media cell + detail column (same markup as snippets/entity-card.html). Props: title, eyebrow, description, src / alt or glyph (frame content), contain, facts ([key, value][]), stacked, size (sm|md). Slots: media (frame content), default (extra body content), footer. Classes: .oc-entity-card(--stacked/--sm), __grid, __frame(--contain), __glyph, __body, __eyebrow, __title, __description, __facts, __footer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` _required_ | `string` | — |  |
| `eyebrow` | `string` | — |  |
| `description` | `string` | — |  |
| `src` | `string` | — |  |
| `alt` | `string` | `''` |  |
| `glyph` | `string` | — |  |
| `contain` | `boolean` | — |  |
| `facts` | `[string, string][]` | — |  |
| `stacked` | `boolean` | — |  |
| `size` | `'sm' \| 'md'` | `'md'` |  |

| Slot |
| --- |
| `media` |
| `default` |
| `footer` |

### Blade

#### `<x-oc::entity-card>`

| Prop | Default |
| --- | --- |
| `title` | — |
| `eyebrow` | `null` |
| `description` | `null` |
| `src` | `null` |
| `alt` | `''` |
| `glyph` | `null` |
| `contain` | `false` |
| `facts` | `[]` |
| `stacked` | `false` |
| `size` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`@container`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`container-type`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type) | ✓ 105 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 91 | ✓ 105 | ✓ 110 | ✓ 16 | ✓ 20.0 | ✓ 72 |
| [`aspect-ratio`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio) | ✓ 88 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 74 | ✓ 88 | ✓ 89 | ✓ 15 | ✓ 15.0 | ✓ 63 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries), [MDN: <dl>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl).

### Files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/media-entity-card.css` | Styles |
| `packages/ui/snippets/entity-card.html` | Markup |
| `packages/react/src/components/EntityCard.tsx` · `packages/vue/src/components/OcEntityCard.vue` | React and Vue wrappers |
| `php-packages/omniaui-laravel/resources/views/components/entity-card.blade.php` | `<x-oc::entity-card>` |
