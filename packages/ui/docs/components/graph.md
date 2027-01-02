# Graph

Source: https://omniaui.eu/ui/components/graph (version 0.19.10)

The look of a small network graph in SVG: a center (a person, an account, a server) with linked nodes around it, colored by level like the [severity card](./severity-card.md), with edges that flow outwards and a pulse in the middle. Draw it by hand, with d3 or with your own code; OmniaUI Pro's [network graph](./network-graph.md) lays it out for you. [All components](../components.md).

## Examples

Plain HTML and CSS. The markup is also available as the snippet `packages/ui/snippets/graph.html`.

### Drawn by hand

#### Graph - drawn by hand

HTML:

```html
<div class="oc-graph oc-graph--center oc-graph--cap-30">
  <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
    <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120" />
    <line class="oc-graph__edge" x1="0" y1="0" x2="114.1" y2="-37.1" />
    <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1" />
    <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1" />
    <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1" />
    <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21" /><circle class="oc-graph__halo" r="30" /><circle class="oc-graph__dot" r="21" /><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
    <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
    <g class="oc-graph__node" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
    <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
  </svg>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="oc-graph oc-graph--center oc-graph--cap-30">
      <svg className="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
        <line className="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120" />
        <line className="oc-graph__edge" x1="0" y1="0" x2="114.1" y2="-37.1" />
        <line className="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1" />
        <line className="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1" />
        <line className="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1" />
        <g className="oc-graph__node oc-graph__node--center"><circle className="oc-graph__pulse" r="21" /><circle className="oc-graph__halo" r="30" /><circle className="oc-graph__dot" r="21" /><text className="oc-graph__mark">◉</text><text className="oc-graph__label" y="35">Customer 1</text></g>
        <g className="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">!</text><text className="oc-graph__label" y="27">Forum 1</text></g>
        <g className="oc-graph__node" data-level="high" transform="translate(114.1 -37.1)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">▲</text><text className="oc-graph__label" y="27">Shop 2</text></g>
        <g className="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">●</text><text className="oc-graph__label" y="27">People finder 1</text></g>
        <g className="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">○</text><text className="oc-graph__label" y="27">Register 1</text></g>
        <g className="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">○</text><text className="oc-graph__label" y="27">Image search 1</text></g>
      </svg>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="oc-graph oc-graph--center oc-graph--cap-30">
    <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
      <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120" />
      <line class="oc-graph__edge" x1="0" y1="0" x2="114.1" y2="-37.1" />
      <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1" />
      <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1" />
      <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1" />
      <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21" /><circle class="oc-graph__halo" r="30" /><circle class="oc-graph__dot" r="21" /><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
      <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
      <g class="oc-graph__node" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
      <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
      <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
      <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
    </svg>
  </div>
</template>
```

Blade:

```blade
<div class="oc-graph oc-graph--center oc-graph--cap-30">
  <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
    <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="114.1" y2="-37.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1"/>
    <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21"/><circle class="oc-graph__halo" r="30"/><circle class="oc-graph__dot" r="21"/><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
    <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
    <g class="oc-graph__node" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
    <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
  </svg>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class GraphDrawnByHand extends Component
{
    public function render()
    {
        return view('livewire.graph-drawn-by-hand');
    }
}

{{-- resources/views/livewire/graph-drawn-by-hand.blade.php --}}
<div class="oc-graph oc-graph--center oc-graph--cap-30">
  <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
    <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="114.1" y2="-37.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1"/>
    <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21"/><circle class="oc-graph__halo" r="30"/><circle class="oc-graph__dot" r="21"/><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
    <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
    <g class="oc-graph__node" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
    <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
  </svg>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-graph oc-graph--center oc-graph--cap-30">
      <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
        <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120" />
        <line class="oc-graph__edge" x1="0" y1="0" x2="114.1" y2="-37.1" />
        <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1" />
        <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1" />
        <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1" />
        <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21" /><circle class="oc-graph__halo" r="30" /><circle class="oc-graph__dot" r="21" /><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
        <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
        <g class="oc-graph__node" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
        <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
        <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
        <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
      </svg>
    </div>
    """
}
```

### One node lit

#### Graph - one node lit

HTML:

```html
<div class="oc-graph is-focused oc-graph--center oc-graph--cap-30">
  <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
    <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120" />
    <line class="oc-graph__edge is-active" x1="0" y1="0" x2="114.1" y2="-37.1" />
    <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1" />
    <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1" />
    <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1" />
    <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21" /><circle class="oc-graph__halo" r="30" /><circle class="oc-graph__dot" r="21" /><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
    <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
    <g class="oc-graph__node is-active" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
    <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
  </svg>
</div>
```

React:

```tsx
export function Example() {
  return (
    <div className="oc-graph is-focused oc-graph--center oc-graph--cap-30">
      <svg className="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
        <line className="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120" />
        <line className="oc-graph__edge is-active" x1="0" y1="0" x2="114.1" y2="-37.1" />
        <line className="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1" />
        <line className="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1" />
        <line className="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1" />
        <g className="oc-graph__node oc-graph__node--center"><circle className="oc-graph__pulse" r="21" /><circle className="oc-graph__halo" r="30" /><circle className="oc-graph__dot" r="21" /><text className="oc-graph__mark">◉</text><text className="oc-graph__label" y="35">Customer 1</text></g>
        <g className="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">!</text><text className="oc-graph__label" y="27">Forum 1</text></g>
        <g className="oc-graph__node is-active" data-level="high" transform="translate(114.1 -37.1)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">▲</text><text className="oc-graph__label" y="27">Shop 2</text></g>
        <g className="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">●</text><text className="oc-graph__label" y="27">People finder 1</text></g>
        <g className="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">○</text><text className="oc-graph__label" y="27">Register 1</text></g>
        <g className="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle className="oc-graph__halo" r="21" /><circle className="oc-graph__dot" r="14" /><text className="oc-graph__mark">○</text><text className="oc-graph__label" y="27">Image search 1</text></g>
      </svg>
    </div>
  );
}
```

Vue:

```vue
<template>
  <div class="oc-graph is-focused oc-graph--center oc-graph--cap-30">
    <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
      <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120" />
      <line class="oc-graph__edge is-active" x1="0" y1="0" x2="114.1" y2="-37.1" />
      <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1" />
      <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1" />
      <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1" />
      <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21" /><circle class="oc-graph__halo" r="30" /><circle class="oc-graph__dot" r="21" /><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
      <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
      <g class="oc-graph__node is-active" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
      <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
      <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
      <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
    </svg>
  </div>
</template>
```

Blade:

```blade
<div class="oc-graph is-focused oc-graph--center oc-graph--cap-30">
  <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
    <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120"/>
    <line class="oc-graph__edge is-active" x1="0" y1="0" x2="114.1" y2="-37.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1"/>
    <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21"/><circle class="oc-graph__halo" r="30"/><circle class="oc-graph__dot" r="21"/><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
    <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
    <g class="oc-graph__node is-active" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
    <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
  </svg>
</div>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class GraphOneNodeLit extends Component
{
    public function render()
    {
        return view('livewire.graph-one-node-lit');
    }
}

{{-- resources/views/livewire/graph-one-node-lit.blade.php --}}
<div class="oc-graph is-focused oc-graph--center oc-graph--cap-30">
  <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
    <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120"/>
    <line class="oc-graph__edge is-active" x1="0" y1="0" x2="114.1" y2="-37.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1"/>
    <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1"/>
    <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21"/><circle class="oc-graph__halo" r="30"/><circle class="oc-graph__dot" r="21"/><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
    <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
    <g class="oc-graph__node is-active" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
    <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
    <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21"/><circle class="oc-graph__dot" r="14"/><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
  </svg>
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <div class="oc-graph is-focused oc-graph--center oc-graph--cap-30">
      <svg class="oc-graph__svg" viewBox="-170 -170 340 340" role="img" aria-label="Customer 1 and 5 sources">
        <line class="oc-graph__edge" x1="0" y1="0" x2="0" y2="-120" />
        <line class="oc-graph__edge is-active" x1="0" y1="0" x2="114.1" y2="-37.1" />
        <line class="oc-graph__edge" x1="0" y1="0" x2="70.5" y2="97.1" />
        <line class="oc-graph__edge" x1="0" y1="0" x2="-70.5" y2="97.1" />
        <line class="oc-graph__edge" x1="0" y1="0" x2="-114.1" y2="-37.1" />
        <g class="oc-graph__node oc-graph__node--center"><circle class="oc-graph__pulse" r="21" /><circle class="oc-graph__halo" r="30" /><circle class="oc-graph__dot" r="21" /><text class="oc-graph__mark">◉</text><text class="oc-graph__label" y="35">Customer 1</text></g>
        <g class="oc-graph__node" data-level="critical" transform="translate(0 -120)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">!</text><text class="oc-graph__label" y="27">Forum 1</text></g>
        <g class="oc-graph__node is-active" data-level="high" transform="translate(114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">▲</text><text class="oc-graph__label" y="27">Shop 2</text></g>
        <g class="oc-graph__node" data-level="medium" transform="translate(70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">●</text><text class="oc-graph__label" y="27">People finder 1</text></g>
        <g class="oc-graph__node" data-level="low" transform="translate(-70.5 97.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Register 1</text></g>
        <g class="oc-graph__node" data-level="low" transform="translate(-114.1 -37.1)"><circle class="oc-graph__halo" r="21" /><circle class="oc-graph__dot" r="14" /><text class="oc-graph__mark">○</text><text class="oc-graph__label" y="27">Image search 1</text></g>
      </svg>
    </div>
    """
}
```

## Reference

Styles live in `packages/ui/src/parts/`. Colors are theme tokens, so light and dark mode work without extra classes.

| Class / attribute | Description |
| --- | --- |
| `.oc-graph / .oc-graph__svg` | The frame (accent color `--oc-graph-accent`) and the SVG, which scales with its width. |
| `.oc-graph__edge` | A dashed line in the accent color that flows outwards. |
| `.oc-graph__node[data-level]` | A node group: `low`, `medium`, `high` or `critical` sets `--oc-graph-color`. |
| `.oc-graph__halo / __dot / __mark / __label` | Soft ring, dot, sign inside and the name under it. |
| `.oc-graph__node--center + .oc-graph__pulse` | The center in the accent color with a ring that grows and fades. |
| `.is-focused / .is-active` | On the graph and one node (and its edge): that node lights up, the rest dims. |
| `.oc-graph__tip (+ -level, -title, -meta)` | Tooltip for the node under the pointer; `data-level` colors its first line. |

Give nodes you can click `tabindex="0"`, `role="button"` and an `aria-label`. With _reduce motion_ on, the edges and the pulse stand still.

## API reference

Props, events and slots of the wrappers, generated from `packages/ui/api/graph.json` (also in the npm package).

## Source & Further Reading

### Source files

| File | Contains |
| --- | --- |
| `packages/ui/src/parts/data-graph.css` | Styles |
| `packages/ui/snippets/graph.html` | Copy-paste markup |
