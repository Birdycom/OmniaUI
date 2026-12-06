<!-- File: packages/vue/src/blocks/OcBlockHeroCode.vue | Map: props -> copy (eyebrow, title, lead, actions) -> visual (tiles + code window) -->
<script setup lang="ts">
/**
 * Landing hero: eyebrow, display title with a gradient word, lead, buttons and a code window with floating icon tiles.
 * `title` + `highlight` (gradient word) + `titleEnd`, or the `title` slot. Slots: lead, actions, visual (replaces the code window).
 * `tiles`: floating tiles ({ glyph, accent, class, style }; default positions .oc-block-hero-tile--1..3), `[]` for none. `codeDark`: dark code window.
 * Classes: .oc-section-pad, .oc-container, .oc-split, .oc-eyebrow, .oc-display, .oc-text-gradient, .oc-lead, .oc-code-window (--dark)
 */
import type { StyleValue } from 'vue'

export interface HeroTile {
  glyph: string
  accent: string
  /** 0.18.0: position class, e.g. oc-block-hero-tile--1 .. --3 (the snippet positions). */
  class?: string
  /** Own position (inset, animation-delay), next to or instead of `class`. */
  style?: StyleValue
}
withDefaults(
  defineProps<{
    eyebrow?: string
    title?: string
    /** 0.17.0: heading level of the title (default 1; 2 for a hero lower on the page, same look). */
    headingLevel?: 1 | 2
    highlight?: string
    titleEnd?: string
    lead?: string
    code?: string
    codeTitle?: string
    tiles?: HeroTile[]
    codeDark?: boolean
  }>(),
  {
    headingLevel: 1,
    tiles: () => [
      { glyph: '◆', accent: 'green', class: 'oc-block-hero-tile--1' },
      { glyph: '◉', accent: 'violet', class: 'oc-block-hero-tile--2' },
      { glyph: '▲', accent: 'orange', class: 'oc-block-hero-tile--3' },
    ],
    codeDark: false,
  },
)
</script>

<template>
  <section class="oc-section-pad">
    <div class="oc-container oc-split">
      <div>
        <p v-if="eyebrow" class="oc-eyebrow">{{ eyebrow }}</p>
        <component :is="headingLevel === 2 ? 'h2' : 'h1'" class="oc-display">
          <slot name="title">{{ title }} <span v-if="highlight" class="oc-text-gradient">{{ highlight }}</span>{{ titleEnd }}</slot>
        </component>
        <p v-if="lead || $slots.lead" class="oc-lead"><slot name="lead">{{ lead }}</slot></p>
        <div v-if="$slots.actions" class="flex flex-wrap gap-1 mt-2"><slot name="actions" /></div>
      </div>
      <div class="relative p-2">
        <slot name="visual">
          <span v-for="(tile, i) in tiles" :key="i" :class="['oc-icon-tile oc-icon-tile--float', `oc-accent--${tile.accent}`, 'absolute', tile.class]" :style="tile.style" aria-hidden="true">{{ tile.glyph }}</span>
          <div :class="['oc-code-window', codeDark && 'oc-code-window--dark']">
            <div class="oc-code-window__bar"><i></i><i></i><i></i><span v-if="codeTitle" class="oc-code-window__title">{{ codeTitle }}</span></div>
            <pre class="oc-code-window__body">{{ code }}</pre>
          </div>
        </slot>
      </div>
    </div>
  </section>
</template>
