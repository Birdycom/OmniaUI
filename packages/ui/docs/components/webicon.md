# Webicon

Source: https://omniaui.eu/ui/components/webicon (version 0.19.10)

An icon by its name, such as `mdi:home-outline` or `flag:be-4x3`, from the six webicon sets: MDI, MDI Light, Material Symbols, SVG Spinners, Flags and VSCode Icons. It is drawn as inline SVG in `currentColor`, from icon data your app bundles itself: nothing is fetched from the network and no icon script runs in the browser. See every icon in the [webicons catalog](../webicons.md). [All components](../components.md).

## Examples

The HTML is the inline SVG the components write: copy it as it is, it needs only the `.oc-icon` CSS of `@birdycom/omniaui`. React `<Webicon>`, Vue `<OcWebicon>` and Blade `<x-oc::webicon>` write it for you from the name. The markup is also available as the snippet `packages/ui/snippets/webicon.html`.

### One icon from each set

The name is the set prefix and the icon: `mdi:`, `mdi-light:`, `material-symbols:`, `svg-spinners:`, `flag:` and `vscode-icons:`. Single-color icons take the text color; flags and file icons keep their own colors. The spinner turns by itself: its animation is part of the SVG.

#### Webicon - one icon from each set

HTML:

```html
<svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:home-outline" aria-hidden="true"><path fill="currentColor" d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3"/></svg>
<svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:email" aria-hidden="true"><path fill="currentColor" d="M5 5h13a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3m0 1c-.5 0-.94.17-1.28.47l7.78 5.03l7.78-5.03C18.94 6.17 18.5 6 18 6zm6.5 6.71L3.13 7.28C3.05 7.5 3 7.75 3 8v9a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V8c0-.25-.05-.5-.13-.72z"/></svg>
<svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:rocket-launch-outline-rounded" aria-hidden="true"><path fill="currentColor" d="M7.1 11.35q.35-.7.725-1.35t.825-1.3l-1.4-.275l-2.1 2.1zm12.05-6.875q-1.75.05-3.737 1.025T11.8 8.1q-1.05 1.05-1.875 2.25T8.7 12.6l2.85 2.825q1.05-.4 2.25-1.225t2.25-1.875q1.625-1.625 2.6-3.6T19.675 5q0-.1-.038-.2t-.112-.175t-.175-.112t-.2-.038m-6.075 4.588q0-.838.575-1.413t1.425-.575t1.425.575t.575 1.413t-.575 1.412t-1.425.575t-1.425-.575t-.575-1.412m-.275 7.962L13.625 19l2.1-2.1l-.275-1.4q-.65.45-1.3.813t-1.35.712m8.775-13.35q.2 2.75-.9 5.363T17.2 14.025l.5 2.475q.1.5-.05.975t-.5.825L14 21.45q-.375.375-.9.288t-.725-.588l-1.525-3.575L6.575 13.3L3 11.775q-.5-.2-.6-.725t.275-.9L5.825 7q.35-.35.837-.5t.988-.05l2.475.5q2.375-2.375 4.988-3.475t5.362-.9q.2.025.4.113t.35.237t.238.35t.112.4m-17.65 12.3q.875-.875 2.138-.887t2.137.862t.863 2.138t-.888 2.137q-1.2 1.2-2.838 1.425t-3.287.45l.45-3.287q.225-1.637 1.425-2.838m1.425 1.4q-.425.425-.587 1.025T4.5 19.625q.625-.1 1.225-.25T6.75 18.8q.3-.3.325-.725T6.8 17.35t-.725-.288t-.725.313"/></svg>
<svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="svg-spinners:180-ring" aria-hidden="true"><path fill="currentColor" d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"><animateTransform attributeName="transform" dur="0.75s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"/></path></svg>
<svg class="oc-icon oc-icon--xl" viewBox="0 0 640 480" width="1.3333em" height="1em" fill="currentColor" style="--oc-icon-ratio: 1.3333" data-webicon="flag:be-4x3" aria-hidden="true"><g fill-rule="evenodd" stroke-width="1pt"><path fill="#000001" d="M0 0h213.3v480H0z"/><path fill="#ffd90c" d="M213.3 0h213.4v480H213.3z"/><path fill="#f31830" d="M426.7 0H640v480H426.7z"/></g></svg>
<svg class="oc-icon oc-icon--xl" viewBox="0 0 32 32" width="1em" height="1em" fill="currentColor" data-webicon="vscode-icons:file-type-vue" aria-hidden="true"><path fill="#41b883" d="M24.4 3.925H30l-14 24.15L2 3.925h10.71l3.29 5.6l3.22-5.6Z"/><path fill="#41b883" d="m2 3.925l14 24.15l14-24.15h-5.6L16 18.415L7.53 3.925Z"/><path fill="#35495e" d="M7.53 3.925L16 18.485l8.4-14.56h-5.18L16 9.525l-3.29-5.6Z"/></svg>
```

React:

```tsx
import { Webicon } from "@birdycom/omniaui-react";

<Webicon name="mdi:home-outline" size="xl" />
<Webicon name="mdi-light:email" size="xl" />
<Webicon name="material-symbols:rocket-launch-outline-rounded" size="xl" />
<Webicon name="svg-spinners:180-ring" size="xl" />
<Webicon name="flag:be-4x3" size="xl" />
<Webicon name="vscode-icons:file-type-vue" size="xl" />
```

Vue:

```vue
<script setup lang="ts">
import { OcWebicon } from '@birdycom/omniaui-vue'
</script>

<OcWebicon name="mdi:home-outline" size="xl" />
<OcWebicon name="mdi-light:email" size="xl" />
<OcWebicon name="material-symbols:rocket-launch-outline-rounded" size="xl" />
<OcWebicon name="svg-spinners:180-ring" size="xl" />
<OcWebicon name="flag:be-4x3" size="xl" />
<OcWebicon name="vscode-icons:file-type-vue" size="xl" />
```

Blade:

```blade
<x-oc::webicon name="mdi:home-outline" size="xl" />
<x-oc::webicon name="mdi-light:email" size="xl" />
<x-oc::webicon name="material-symbols:rocket-launch-outline-rounded" size="xl" />
<x-oc::webicon name="svg-spinners:180-ring" size="xl" />
<x-oc::webicon name="flag:be-4x3" size="xl" />
<x-oc::webicon name="vscode-icons:file-type-vue" size="xl" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class WebiconOneIconFromEachSet extends Component
{
    public function render()
    {
        return view('livewire.webicon-one-icon-from-each-set');
    }
}

{{-- resources/views/livewire/webicon-one-icon-from-each-set.blade.php --}}
<div>
    <x-oc::webicon name="mdi:home-outline" size="xl" />
    <x-oc::webicon name="mdi-light:email" size="xl" />
    <x-oc::webicon name="material-symbols:rocket-launch-outline-rounded" size="xl" />
    <x-oc::webicon name="svg-spinners:180-ring" size="xl" />
    <x-oc::webicon name="flag:be-4x3" size="xl" />
    <x-oc::webicon name="vscode-icons:file-type-vue" size="xl" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:home-outline" aria-hidden="true"><path fill="currentColor" d="m12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81zM12 3L2 12h3v8h6v-6h2v6h6v-8h3"/></svg>
    <svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi-light:email" aria-hidden="true"><path fill="currentColor" d="M5 5h13a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3m0 1c-.5 0-.94.17-1.28.47l7.78 5.03l7.78-5.03C18.94 6.17 18.5 6 18 6zm6.5 6.71L3.13 7.28C3.05 7.5 3 7.75 3 8v9a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V8c0-.25-.05-.5-.13-.72z"/></svg>
    <svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="material-symbols:rocket-launch-outline-rounded" aria-hidden="true"><path fill="currentColor" d="M7.1 11.35q.35-.7.725-1.35t.825-1.3l-1.4-.275l-2.1 2.1zm12.05-6.875q-1.75.05-3.737 1.025T11.8 8.1q-1.05 1.05-1.875 2.25T8.7 12.6l2.85 2.825q1.05-.4 2.25-1.225t2.25-1.875q1.625-1.625 2.6-3.6T19.675 5q0-.1-.038-.2t-.112-.175t-.175-.112t-.2-.038m-6.075 4.588q0-.838.575-1.413t1.425-.575t1.425.575t.575 1.413t-.575 1.412t-1.425.575t-1.425-.575t-.575-1.412m-.275 7.962L13.625 19l2.1-2.1l-.275-1.4q-.65.45-1.3.813t-1.35.712m8.775-13.35q.2 2.75-.9 5.363T17.2 14.025l.5 2.475q.1.5-.05.975t-.5.825L14 21.45q-.375.375-.9.288t-.725-.588l-1.525-3.575L6.575 13.3L3 11.775q-.5-.2-.6-.725t.275-.9L5.825 7q.35-.35.837-.5t.988-.05l2.475.5q2.375-2.375 4.988-3.475t5.362-.9q.2.025.4.113t.35.237t.238.35t.112.4m-17.65 12.3q.875-.875 2.138-.887t2.137.862t.863 2.138t-.888 2.137q-1.2 1.2-2.838 1.425t-3.287.45l.45-3.287q.225-1.637 1.425-2.838m1.425 1.4q-.425.425-.587 1.025T4.5 19.625q.625-.1 1.225-.25T6.75 18.8q.3-.3.325-.725T6.8 17.35t-.725-.288t-.725.313"/></svg>
    <svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="svg-spinners:180-ring" aria-hidden="true"><path fill="currentColor" d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"><animateTransform attributeName="transform" dur="0.75s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"/></path></svg>
    <svg class="oc-icon oc-icon--xl" viewBox="0 0 640 480" width="1.3333em" height="1em" fill="currentColor" style="--oc-icon-ratio: 1.3333" data-webicon="flag:be-4x3" aria-hidden="true"><g fill-rule="evenodd" stroke-width="1pt"><path fill="#000001" d="M0 0h213.3v480H0z"/><path fill="#ffd90c" d="M213.3 0h213.4v480H213.3z"/><path fill="#f31830" d="M426.7 0H640v480H426.7z"/></g></svg>
    <svg class="oc-icon oc-icon--xl" viewBox="0 0 32 32" width="1em" height="1em" fill="currentColor" data-webicon="vscode-icons:file-type-vue" aria-hidden="true"><path fill="#41b883" d="M24.4 3.925H30l-14 24.15L2 3.925h10.71l3.29 5.6l3.22-5.6Z"/><path fill="#41b883" d="m2 3.925l14 24.15l14-24.15h-5.6L16 18.415L7.53 3.925Z"/><path fill="#35495e" d="M7.53 3.925L16 18.485l8.4-14.56h-5.18L16 9.525l-3.29-5.6Z"/></svg>
    """
}
```

### Sizes

Five fixed sizes for places that need the same icon size everywhere, and no size at all for an icon in running text: it is then 1.25 times the font size and grows with it. A wide icon (a 4:3 flag) keeps its own ratio at every size.

#### Webicon - sizes

HTML:

```html
<svg class="oc-icon oc-icon--xs" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
<svg class="oc-icon oc-icon--sm" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
<svg class="oc-icon oc-icon--md" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
<svg class="oc-icon oc-icon--lg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
<svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
<span class="flex align-items-center gap-1">
  <svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
  <span>Text at the same size</span>
</span>
```

React:

```tsx
<Webicon name="mdi:bell-outline" size="xs" />
<Webicon name="mdi:bell-outline" size="sm" />
<Webicon name="mdi:bell-outline" size="md" />
<Webicon name="mdi:bell-outline" size="lg" />
<Webicon name="mdi:bell-outline" size="xl" />
<span className="flex align-items-center gap-1">
  <Webicon name="mdi:bell-outline" />
  <span>Text at the same size</span>
</span>
```

Vue:

```vue
<OcWebicon name="mdi:bell-outline" size="xs" />
<OcWebicon name="mdi:bell-outline" size="sm" />
<OcWebicon name="mdi:bell-outline" size="md" />
<OcWebicon name="mdi:bell-outline" size="lg" />
<OcWebicon name="mdi:bell-outline" size="xl" />
<span class="flex align-items-center gap-1">
  <OcWebicon name="mdi:bell-outline" />
  <span>Text at the same size</span>
</span>
```

Blade:

```blade
<x-oc::webicon name="mdi:bell-outline" size="xs" />
<x-oc::webicon name="mdi:bell-outline" size="sm" />
<x-oc::webicon name="mdi:bell-outline" size="md" />
<x-oc::webicon name="mdi:bell-outline" size="lg" />
<x-oc::webicon name="mdi:bell-outline" size="xl" />
<span class="flex align-items-center gap-1">
  <x-oc::webicon name="mdi:bell-outline" />
  <span>Text at the same size</span>
</span>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class WebiconSizes extends Component
{
    public function render()
    {
        return view('livewire.webicon-sizes');
    }
}

{{-- resources/views/livewire/webicon-sizes.blade.php --}}
<div>
    <x-oc::webicon name="mdi:bell-outline" size="xs" />
    <x-oc::webicon name="mdi:bell-outline" size="sm" />
    <x-oc::webicon name="mdi:bell-outline" size="md" />
    <x-oc::webicon name="mdi:bell-outline" size="lg" />
    <x-oc::webicon name="mdi:bell-outline" size="xl" />
    <span class="flex align-items-center gap-1">
        <x-oc::webicon name="mdi:bell-outline" />
        <span>Text at the same size</span>
    </span>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <svg class="oc-icon oc-icon--xs" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
    <svg class="oc-icon oc-icon--sm" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
    <svg class="oc-icon oc-icon--md" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
    <svg class="oc-icon oc-icon--lg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
    <svg class="oc-icon oc-icon--xl" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
    <span class="flex align-items-center gap-1">
      <svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:bell-outline" aria-hidden="true"><path fill="currentColor" d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"/></svg>
      <span>Text at the same size</span>
    </span>
    """
}
```

### Color and a label

The icon is painted in `currentColor`, so the text color of the icon (or of its parent) colors it; here the theme colors `--oc-success`, `--oc-warning` and `--oc-destructive`, which change with light and dark. An icon that carries meaning, such as the state of an invoice here, gets a `label`: it becomes `role="img"` with that name and a `<title>` (hover it). Without a label the icon is decorative and hidden from screen readers.

#### Webicon - color and a label

HTML:

```html
<ul class="grid gap-1 m-0 p-0 w-full list-none">
  <li class="flex align-items-center gap-1"><svg class="oc-icon oc-icon--md text-success" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:check-circle" role="img" aria-label="Paid"><title>Paid</title><path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10s10-4.5 10-10S17.5 2 12 2m-2 15l-5-5l1.41-1.41L10 14.17l7.59-7.59L19 8z"/></svg><span>Invoice 1 for Customer 1</span></li>
  <li class="flex align-items-center gap-1"><svg class="oc-icon oc-icon--md text-warning" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:clock-outline" role="img" aria-label="Waiting"><title>Waiting</title><path fill="currentColor" d="M12 20a8 8 0 0 0 8-8a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8m0-18a10 10 0 0 1 10 10a10 10 0 0 1-10 10C6.47 22 2 17.5 2 12A10 10 0 0 1 12 2m.5 5v5.25l4.5 2.67l-.75 1.23L11 13V7z"/></svg><span>Invoice 2 for Customer 2</span></li>
  <li class="flex align-items-center gap-1"><svg class="oc-icon oc-icon--md text-destructive" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:alert-circle-outline" role="img" aria-label="Overdue"><title>Overdue</title><path fill="currentColor" d="M11 15h2v2h-2zm0-8h2v6h-2zm1-5C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 18a8 8 0 0 1-8-8a8 8 0 0 1 8-8a8 8 0 0 1 8 8a8 8 0 0 1-8 8"/></svg><span>Invoice 3 for Customer 3</span></li>
</ul>
```

React:

```tsx
<ul>
  <li><Webicon name="mdi:check-circle" size="md" className="text-success" label="Paid" /> Invoice 1 for Customer 1</li>
  <li><Webicon name="mdi:clock-outline" size="md" className="text-warning" label="Waiting" /> Invoice 2 for Customer 2</li>
  <li><Webicon name="mdi:alert-circle-outline" size="md" className="text-destructive" label="Overdue" /> Invoice 3 for Customer 3</li>
</ul>
```

Vue:

```vue
<ul>
  <li><OcWebicon name="mdi:check-circle" size="md" class="text-success" label="Paid" /> Invoice 1 for Customer 1</li>
  <li><OcWebicon name="mdi:clock-outline" size="md" class="text-warning" label="Waiting" /> Invoice 2 for Customer 2</li>
  <li><OcWebicon name="mdi:alert-circle-outline" size="md" class="text-destructive" label="Overdue" /> Invoice 3 for Customer 3</li>
</ul>
```

Blade:

```blade
<ul>
    <li><x-oc::webicon name="mdi:check-circle" size="md" class="text-success" label="Paid" /> Invoice 1 for Customer 1</li>
    <li><x-oc::webicon name="mdi:clock-outline" size="md" class="text-warning" label="Waiting" /> Invoice 2 for Customer 2</li>
    <li><x-oc::webicon name="mdi:alert-circle-outline" size="md" class="text-destructive" label="Overdue" /> Invoice 3 for Customer 3</li>
</ul>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class WebiconColorAndALabel extends Component
{
    public function render()
    {
        return view('livewire.webicon-color-and-a-label');
    }
}

{{-- resources/views/livewire/webicon-color-and-a-label.blade.php --}}
<ul>
    <li><x-oc::webicon name="mdi:check-circle" size="md" class="text-success" label="Paid" /> Invoice 1 for Customer 1</li>
    <li><x-oc::webicon name="mdi:clock-outline" size="md" class="text-warning" label="Waiting" /> Invoice 2 for Customer 2</li>
    <li><x-oc::webicon name="mdi:alert-circle-outline" size="md" class="text-destructive" label="Overdue" /> Invoice 3 for Customer 3</li>
</ul>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <ul class="grid gap-1 m-0 p-0 w-full list-none">
      <li class="flex align-items-center gap-1"><svg class="oc-icon oc-icon--md text-success" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:check-circle" role="img" aria-label="Paid"><title>Paid</title><path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10s10-4.5 10-10S17.5 2 12 2m-2 15l-5-5l1.41-1.41L10 14.17l7.59-7.59L19 8z"/></svg><span>Invoice 1 for Customer 1</span></li>
      <li class="flex align-items-center gap-1"><svg class="oc-icon oc-icon--md text-warning" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:clock-outline" role="img" aria-label="Waiting"><title>Waiting</title><path fill="currentColor" d="M12 20a8 8 0 0 0 8-8a8 8 0 0 0-8-8a8 8 0 0 0-8 8a8 8 0 0 0 8 8m0-18a10 10 0 0 1 10 10a10 10 0 0 1-10 10C6.47 22 2 17.5 2 12A10 10 0 0 1 12 2m.5 5v5.25l4.5 2.67l-.75 1.23L11 13V7z"/></svg><span>Invoice 2 for Customer 2</span></li>
      <li class="flex align-items-center gap-1"><svg class="oc-icon oc-icon--md text-destructive" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:alert-circle-outline" role="img" aria-label="Overdue"><title>Overdue</title><path fill="currentColor" d="M11 15h2v2h-2zm0-8h2v6h-2zm1-5C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 18a8 8 0 0 1-8-8a8 8 0 0 1 8-8a8 8 0 0 1 8 8a8 8 0 0 1-8 8"/></svg><span>Invoice 3 for Customer 3</span></li>
    </ul>
    """
}
```

### In a button

In a button the icon is 1.1 times the font size and sits before the label. An icon-only button puts its name on the button itself (`aria-label`); the icon stays decorative.

#### Webicon - in a button

HTML:

```html
<div class="flex flex-wrap align-items-center gap-1">
  <button class="oc-btn" type="button"><svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:download" aria-hidden="true"><path fill="currentColor" d="M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7z"/></svg>Download</button>
  <button class="oc-btn oc-btn--outline" type="button"><svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"/></svg>Edit</button>
  <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="Settings"><svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:cog-outline" aria-hidden="true"><path fill="currentColor" d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z"/></svg></button>
  <button class="oc-btn oc-btn--destructive" type="button"><svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z"/></svg>Delete</button>
</div>
```

React:

```tsx
<Button><Webicon name="mdi:download" />Download</Button>
<Button variant="outline"><Webicon name="mdi:pencil-outline" />Edit</Button>
<Button variant="ghost" icon aria-label="Settings"><Webicon name="mdi:cog-outline" /></Button>
<Button variant="destructive"><Webicon name="mdi:trash-can-outline" />Delete</Button>
```

Vue:

```vue
<OcButton><OcWebicon name="mdi:download" />Download</OcButton>
<OcButton variant="outline"><OcWebicon name="mdi:pencil-outline" />Edit</OcButton>
<OcButton variant="ghost" icon aria-label="Settings"><OcWebicon name="mdi:cog-outline" /></OcButton>
<OcButton variant="destructive"><OcWebicon name="mdi:trash-can-outline" />Delete</OcButton>
```

Blade:

```blade
<x-oc::button><x-oc::webicon name="mdi:download" />Download</x-oc::button>
<x-oc::button variant="outline"><x-oc::webicon name="mdi:pencil-outline" />Edit</x-oc::button>
<x-oc::button variant="ghost" icon aria-label="Settings"><x-oc::webicon name="mdi:cog-outline" /></x-oc::button>
<x-oc::button variant="destructive"><x-oc::webicon name="mdi:trash-can-outline" />Delete</x-oc::button>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class WebiconInAButton extends Component
{
    public function render()
    {
        return view('livewire.webicon-in-a-button');
    }
}

{{-- resources/views/livewire/webicon-in-a-button.blade.php --}}
<div>
    <x-oc::button><x-oc::webicon name="mdi:download" />Download</x-oc::button>
    <x-oc::button variant="outline"><x-oc::webicon name="mdi:pencil-outline" />Edit</x-oc::button>
    <x-oc::button variant="ghost" icon aria-label="Settings"><x-oc::webicon name="mdi:cog-outline" /></x-oc::button>
    <x-oc::button variant="destructive"><x-oc::webicon name="mdi:trash-can-outline" />Delete</x-oc::button>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="flex flex-wrap align-items-center gap-1">
      <button class="oc-btn" type="button"><svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:download" aria-hidden="true"><path fill="currentColor" d="M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7z"/></svg>Download</button>
      <button class="oc-btn oc-btn--outline" type="button"><svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:pencil-outline" aria-hidden="true"><path fill="currentColor" d="m14.06 9l.94.94L5.92 19H5v-.92zm3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83l3.75 3.75l1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"/></svg>Edit</button>
      <button class="oc-btn oc-btn--ghost oc-btn--icon" type="button" aria-label="Settings"><svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:cog-outline" aria-hidden="true"><path fill="currentColor" d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z"/></svg></button>
      <button class="oc-btn oc-btn--destructive" type="button"><svg class="oc-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" data-webicon="mdi:trash-can-outline" aria-hidden="true"><path fill="currentColor" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z"/></svg>Delete</button>
    </div>
    """
}
```

## Register the icons you use

The icon data comes from the Iconify JSON packages of the six sets (`npm i -D @iconify-json/mdi @iconify-json/flag …`), installed in your own project. Nothing is fetched at run time. A whole set is large (MDI is about 3 MB), so a production app registers only the icons it uses.

### Best: a small file with only your icons

`npx omniaui webicons` reads the installed sets and writes one JSON file with just the icons you name, or every icon name it finds in your source with `--scan`. Run it again when you use a new icon (or in a `prebuild` script).

```bash
npx omniaui webicons --scan src --out src/webicons.json
# or by name
npx omniaui webicons mdi:home-outline mdi:cog-outline flag:be-4x3 --out src/webicons.json
```

An `--out` file that ends in `.blood` becomes a module with `webicon("mdi:plus")` for [Blood](../frameworks-blood.md#icons).

```tsx
// main.tsx (React) or main.ts (Vue): once, before the app renders
import { addWebicons } from "@birdycom/omniaui-react"; // Vue: from "@birdycom/omniaui-vue"
import icons from "./webicons.json";

addWebicons(icons);
```

### A whole set, or part of one

`registerWebicons(set)` takes an Iconify JSON set. Handy while you build; your bundle then holds the whole set. With a list of names only those icons are kept (the import still adds the file to the bundle, so the subset file above stays the lightest).

```tsx
import { registerWebicons, addWebicons } from "@birdycom/omniaui-react";
import mdi from "@iconify-json/mdi/icons.json";
import flags from "@iconify-json/flag/icons.json";

registerWebicons(mdi);                                   // every MDI icon
registerWebicons(flags, ["be-4x3", "lu-4x3"]);           // only these two
addWebicons({ "mdi:company": "M12 3L2 12h3v8h14v-8h3z" }); // your own: a 24x24 path or an SVG body
```

### Laravel Blade

`<x-oc::webicon>` reads the sets from `node_modules/@iconify-json/<set>/icons.json` of the app, once per request. Faster: write a subset file and list it in `config/omniacss.php`; it is read first. `webicons.path` points to another folder with the sets.

The icon props of the Blade components (`icon` on a breadcrumb item, a combobox option, a dropdown item, a feature card, the language flags, the theme switch …) go through `<x-oc::webicon>` too, so they are inline SVG without any script. An icon that is not on disk falls back to `<iconify-icon>` (`fallback="iconify"`), so pages that still load the Iconify runtime keep working. Run `npx omniaui webicons --scan resources --out resources/webicons.json` once to put every icon you use on disk.

```php
// npx omniaui webicons --scan resources --out resources/webicons.json
'webicons' => [
    'files' => [resource_path('webicons.json')],
    'path' => env('OMNIACSS_WEBICONS_PATH'), // default: base_path('node_modules/@iconify-json')
],
```

### Plain HTML

Copy the SVG from the HTML tab of a demo (or from the [catalog](../webicons.md)) and keep the classes and attributes: `class="oc-icon"`, `viewBox`, `fill="currentColor"` and `aria-hidden="true"` or a `role="img"` with a title.

### Built in

A set of 100 icons comes with the React, Vue and Blade packages: every icon OmniaUI's own components and blocks draw by themselves (check marks, chevrons, close, arrows, the theme switch, status badges, alerts, uploads, the sidebar and route blocks …) and a few flags, so no app has to register those: `mdi:check`, `mdi:check-all`, `mdi:close`, `mdi:menu`, `mdi:magnify`, `mdi:calendar`, `mdi:dots-vertical`, `mdi:content-copy`, `mdi:chevron-down`, `mdi:chevron-up`, `mdi:chevron-left`, `mdi:chevron-right`, `mdi:arrow-up`, `mdi:arrow-down`, `mdi:arrow-left`, `mdi:arrow-right`, `mdi:trash-can-outline`, `mdi:walk`, `mdi:flag-checkered`, `mdi:map-marker-outline`, `mdi:target`, `mdi:text`, `mdi:web`, `mdi:monitor`, `mdi:white-balance-sunny`, `mdi:weather-night`, `mdi:lock-outline`, `mdi:lightbulb-on-outline`, `mdi:eye`, `mdi:eye-off`, `mdi:download`, `mdi:printer`, `mdi:alert-outline`, `mdi:heart`, `mdi:star`, `material-symbols:arrow-outward-rounded`, `mdi:check-circle-outline`, `mdi:clock-outline`, `mdi:alert-circle-outline`, `mdi:pencil-outline`, `mdi:send-outline`, `mdi:cancel`, `mdi:check-decagram-outline`, `mdi:close-circle-outline`, `mdi:circle-medium`, `mdi:circle-off-outline`, `mdi:archive-outline`, `mdi:alert-octagon-outline`, `mdi:cash-refund`, `mdi:calendar-clock-outline`, `mdi:progress-clock`, `mdi:timer-sand`, `mdi:sleep`, `mdi:dots-horizontal`, `mdi:information-outline`, `mdi:home-outline`, `mdi:account-outline`, `mdi:account-group-outline`, `mdi:card-account-details-outline`, `mdi:file-document-outline`, `mdi:folder-outline`, `mdi:book-open-variant-outline`, `mdi:code-tags`, `mdi:cog-outline`, `mdi:chart-bar`, `mdi:dock-left`, `mdi:layers-outline`, `mdi:shield-outline`, `mdi:email-outline`, `mdi:phone-outline`, `mdi:headset`, `mdi:upload`, `mdi:tray-arrow-up`, `mdi:eye-outline`, `mdi:image-outline`, `mdi:camera-outline`, `mdi:help-circle-outline`, `mdi:timer-outline`, `mdi:plus`, `mdi:link-variant`, `mdi:open-in-new`, `mdi:play-circle`, `mdi:play-circle-outline`, `mdi:application-cog-outline`, `mdi:format-list-bulleted`, `mdi:calendar-blank-outline`, `flag:nl-4x3`, `flag:be-4x3`, `flag:fr-4x3`, `flag:de-4x3`, `flag:gb-4x3`, `flag:it-4x3`, `flag:us-4x3`. Your own registrations come first. An icon that is not registered draws nothing and gives one warning in the console (React, Vue) or the log (Blade, with `APP_DEBUG`).

Components that take an icon name (language menu flags, combobox, dropdown items, breadcrumb, cards, theme switch, the route blocks …) draw it the same way. For a name you did not register there, they still write the `<iconify-icon>` element as before, so an app that loads the Iconify script keeps working.

## Reference

Styles live in `packages/ui/src/parts/site-base.css`.

| Class / prop | Description |
| --- | --- |
| `.oc-icon` | 1.25em high (1.1em in a button), never squeezed in a flex row. The size is `--oc-icon-size` |
| `.oc-icon--xs / --sm / --md / --lg / --xl` | Fixed sizes: 0.875, 1, 1.25, 1.5 and 2rem. React / Vue / Blade: `size` |
| `--oc-icon-ratio` | Width divided by height for a wide icon (a 4:3 flag: 1.3333); the components set it |
| `svg[data-webicon]` | Every webicon the components draw: inline-block on the text line, also where a reset makes every SVG a block |
| `name` | Set prefix and icon: `mdi:home-outline` |
| `label` | Accessible name: `role="img"`, `aria-label` and a `<title>`. Without it: `aria-hidden="true"` |
| `bare` | No `oc-icon` class: 1em high like the Iconify element, for a place that sizes the icon itself |
| `fallback` | `"none"` (default): an unregistered name draws nothing. `"iconify"`: an `<iconify-icon>` for apps that load the Iconify script (React, Vue) |
| `registerWebicons(set, names?)` | An Iconify JSON set, whole or only `names` (React, Vue) |
| `addWebicons(icons)` | A map by full name (the file of `npx omniaui webicons`), a 24x24 path or an SVG body per name, or a set (React, Vue) |
| `hasWebicon(name)` / `getWebicon(name)` | Is it registered / its data (body, box) |
| `npx omniaui webicons [name…] --scan <dir> --out <file>` | A JSON file with only those icons, from the installed `@iconify-json` sets, or a Blood module when the file ends in `.blood`; without `--out` it prints the JSON |

## Framework wrappers

`name`, `size`, `label`, `bare` on all three; `fallback` in React and Vue. Other attributes (a class, an id) go on the `<svg>`.

```html
<!-- React -->
<Webicon name="mdi:home-outline" size="lg" label="Home" />
<!-- Vue -->
<OcWebicon name="flag:be-4x3" size="md" />
<!-- Laravel Blade -->
<x-oc::webicon name="mdi:cog-outline" class="oc-text-muted" />
```

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/webicon.json` (also in the npm package).

### React

#### `<Webicon>`

`svg.oc-icon[data-webicon]`: a webicon as inline SVG in currentColor. Register icons first (see registerWebicons).

| Prop | Type | Description |
| --- | --- | --- |
| `name` _required_ | `string` | Full name: set prefix + icon ("mdi:home", "material-symbols:arrow-outward-rounded", "flag:nl-4x3"). |
| `size` | `WebiconSize` | Fixed size: xs 0.875rem, sm 1rem, md 1.25rem, lg 1.5rem, xl 2rem. Without it the icon is 1.25em (follows the text). |
| `label` | `string` | Accessible name: the icon becomes role="img" with a <title>. Without it the icon is decorative (aria-hidden). |
| `bare` | `boolean` | No oc-icon class: 1em high like the Iconify element, for places that size the icon themselves. |
| `fallback` | `"none" \| "iconify"` | An unregistered name: draw nothing (default) or an <iconify-icon> for apps that load the Iconify runtime. |

Also accepts the attributes of `Omit<SVGProps<SVGSVGElement>, "name" | "children">`.

### Vue

#### `<OcWebicon>`

A webicon by name ("mdi:home", "flag:nl-4x3") as inline SVG in currentColor, from icons the app registered with registerWebicons / addWebicons (no network; a small set is built in). size: xs | sm | md | lg | xl (fixed rem); without it 1.25em. label: role="img" with a <title>, else aria-hidden. bare: no oc-icon class (1em, like the Iconify element). fallback: "none" (draw nothing for an unregistered name) or "iconify" (an <iconify-icon> for apps that load the Iconify runtime).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` _required_ | `string` | — |  |
| `size` | `WebiconSize` | — |  |
| `label` | `string` | — |  |
| `bare` | `boolean` | `false` |  |
| `fallback` | `'none' \| 'iconify'` | `'none'` |  |

### Blade

#### `<x-oc::webicon>`

| Prop | Default |
| --- | --- |
| `name` | — |
| `size` | `null` |
| `label` | `null` |
| `bare` | `false` |
| `fallback` | `null` |

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`svg`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/svg) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 3 | ✓ 8 | ✓ 18 | ✓ 4 | ✓ 2 | ✓ 1.0 | ✓ 10.1 |
| [`title`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/title) | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 3 | ✓ 8 | ✓ 18 | ✓ 4 | ✓ 3 | ✓ 1.0 | ✓ 14 |
| `currentcolor()` | ✓ 1 | ✓ 12 | ✓ 1.5 | ✓ 4 | ✓ 9.5 | ✓ 18 | ✓ 4 | ✓ 3.2 | ✓ 1.0 | ✓ 14 |
| [`custom-property`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--*) | ✓ 49 | ✓ 15 | ✓ 31 | ✓ 9.1 | ✓ 36 | ✓ 49 | ✓ 31 | ✓ 9.3 | ✓ 5.0 | ✓ 36 |

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

See [MDN: <svg>](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/svg), [MDN: currentColor](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#currentcolor_keyword) and the [Iconify JSON format](https://iconify.design/docs/types/iconify-json.html).

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/site-base.css` | Styles (`.oc-icon`, sizes) |
| `packages/ui/snippets/webicon.html` | Copy-paste markup |
| `packages/ui/bin/lib/webicons.mjs` | `npx omniaui webicons` |
| `packages/react/src/components/Webicon.tsx / packages/vue/src/components/OcWebicon.vue` | Wrappers; the registry is `src/webicons.ts`, the built-in icons `src/webicons-builtin.ts` |
| `resources/views/components/webicon.blade.php`, `src/Webicons.php` | Laravel: `<x-oc::webicon>` |

### Related pages

[Webicons catalog](../webicons.md) · [Language select](./language-select.md) · [Button](./button.md)
