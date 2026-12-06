<!-- File: packages/vue/src/blocks/OcBlockShowcase.vue | Map: props -> eyebrow, title (slot) -> card grid of browser-framed projects -->
<!-- 0.18.1: href and image go through safeHref like Href::safe in Blade; a card without a safe href is a <span> with the same class (no href "#"). -->
<script setup lang="ts">
import { safeHref } from '../href'
/**
 * Portfolio grid: project cards with a browser frame around the screenshot.
 * `background` is any CSS background (use Omnia tokens, e.g. linear-gradient(135deg, var(--color-green-40), var(--color-teal-80))); `image` shows an img.
 * `pill` is the label above the name (`tag` still works). `cardMin`: minimum card width, default 20rem (as in the snippet:
 * .oc-card-grid--min-20; another value sets --oc-card-min). Slot: title. Classes: .oc-card-grid, .oc-product-card, .oc-browser-frame(__bar/__body), .oc-pill--accent
 */
export interface ShowcaseProject {
  name: string
  summary?: string
  /** Label above the name (same as `tag`). */
  pill?: string
  tag?: string
  accent?: string
  href?: string
  background?: string
  image?: string
  imageAlt?: string
  more?: string
}
withDefaults(defineProps<{ eyebrow?: string; title?: string; highlight?: string; projects: ShowcaseProject[]; cardMin?: string }>(), { cardMin: '20rem' })
</script>

<template>
  <section class="oc-section-pad">
    <div class="oc-container">
      <p v-if="eyebrow" class="oc-eyebrow">{{ eyebrow }}</p>
      <h2 class="oc-display oc-display--md"><slot name="title">{{ title }} <span v-if="highlight" class="oc-text-gradient">{{ highlight }}</span></slot></h2>
      <div :class="['oc-card-grid', cardMin === '20rem' && 'oc-card-grid--min-20']" :style="cardMin === '20rem' ? undefined : { '--oc-card-min': cardMin }">
        <component :is="safeHref(p.href) ? 'a' : 'span'" v-for="(p, i) in projects" :key="i" :class="['oc-product-card', p.accent && `oc-accent--${p.accent}`, 'p-0 overflow-hidden']" :href="safeHref(p.href)">
          <span class="oc-browser-frame m-1">
            <span class="oc-browser-frame__bar"><i></i><i></i><i></i></span>
            <span :class="['oc-browser-frame__body', p.background && 'oc-browser-frame__body--bg']" :style="p.background ? { '--oc-browser-frame-bg': p.background } : undefined">
              <img v-if="safeHref(p.image)" :src="safeHref(p.image)" :alt="p.imageAlt ?? ''" />
            </span>
          </span>
          <span class="grid gap-0.5 p-1.5 pt-0">
            <span v-if="p.pill ?? p.tag" class="oc-pill oc-pill--accent justify-self-start">{{ p.pill ?? p.tag }}</span>
            <span class="oc-product-card__name">{{ p.name }}</span>
            <span v-if="p.summary" class="oc-product-card__summary">{{ p.summary }}</span>
            <span v-if="p.more" class="oc-product-card__more">{{ p.more }}</span>
          </span>
        </component>
      </div>
    </div>
  </section>
</template>
