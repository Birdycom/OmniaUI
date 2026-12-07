<!-- File: packages/vue/src/blocks/OcBlockPortfolioGrid.vue | Map: props -> head (title, lead, link slot) -> grid of OcProjectCard -->
<!-- 0.18.1: linkHref goes through safeHref like Href::safe in Blade (an unsafe one gives a <span class="oc-link-arrow">); the project cards are OcProjectCard, which checks href and image itself. -->
<script setup lang="ts">
import { safeHref } from '../href'
/**
 * Portfolio section: heading, lead, "all projects" link and a grid of project cards.
 * `title` + `highlight` (gradient word). `link` + `linkHref` (+ `linkTone`) renders an OcLinkArrow. Slots: link, default (own cards). Classes: .oc-block-portfolio (--two), -head, -lead, -grid
 */
import OcProjectCard from '../components/OcProjectCard.vue'
import OcLinkArrow from '../components/OcLinkArrow.vue'
import { useUid } from '../composables/useUid'

export interface PortfolioGridProject {
  href: string
  name: string
  type?: string
  meta?: string
  more?: string
  image?: string
  imageAlt?: string
  accent?: string
}
withDefaults(
  defineProps<{
    eyebrow?: string
    title?: string
    highlight?: string
    lead?: string
    projects?: PortfolioGridProject[]
    two?: boolean
    link?: string
    linkHref?: string
    linkTone?: 'default' | 'accent' | 'muted'
  }>(),
  { projects: () => [] },
)
const titleId = useUid('oc-portfolio-title')
</script>

<template>
  <section :class="['oc-block-portfolio oc-section-pad', two && 'oc-block-portfolio--two']" :aria-labelledby="titleId">
    <div class="oc-container">
      <div class="oc-block-portfolio-head">
        <div>
          <p v-if="eyebrow" class="oc-eyebrow">{{ eyebrow }}</p>
          <h2 :id="titleId" class="oc-display oc-display--md">{{ title }} <span v-if="highlight" class="oc-text-gradient">{{ highlight }}</span></h2>
          <p v-if="lead" class="oc-block-portfolio-lead">{{ lead }}</p>
        </div>
        <slot name="link"><OcLinkArrow v-if="link && safeHref(linkHref)" :href="safeHref(linkHref)!" :tone="linkTone">{{ link }}</OcLinkArrow><span v-else-if="link && linkHref" :class="['oc-link-arrow', (linkTone === 'accent' || linkTone === 'muted') && `oc-link-arrow--${linkTone}`]">{{ link }}</span></slot>
      </div>
      <div class="oc-block-portfolio-grid">
        <slot>
          <OcProjectCard
            v-for="(p, i) in projects"
            :key="i"
            :class="p.accent && `oc-accent--${p.accent}`"
            :href="p.href"
            :name="p.name"
            :type="p.type"
            :meta="p.meta"
            :more="p.more ?? 'View project'"
            :image="p.image"
            :image-alt="p.imageAlt"
          />
        </slot>
      </div>
    </div>
  </section>
</template>
