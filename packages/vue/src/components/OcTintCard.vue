<!-- File: packages/vue/src/components/OcTintCard.vue | Map: card (a or article) -> corner art -> head (title + arrow chip) -> text (slot) -> meta -->
<!-- 0.18.1: href and titleHref go through safeHref like Href::safe in Blade; without a safe href the card is the <article>. -->
<script setup lang="ts">
import { safeHref } from '../href'
/** Link card tinted in one color, with a large drifting webicon in the corner (snippets/tint-card.html).
 *  icon = webicon name (or slot `icon`); tone = primary|success|warning|destructive|info|muted; slots: default (text), icon, meta.
 *  titleHref: a link on the title (.oc-tint-card__link, covers the card) while the card stays an <article>. */
import OcWebicon from './OcWebicon.vue'
withDefaults(
  defineProps<{
    title: string
    href?: string
    icon?: string
    tone?: 'primary' | 'success' | 'warning' | 'destructive' | 'info' | 'muted'
    meta?: string
    size?: 'md' | 'lg'
    headingLevel?: 2 | 3 | 4
    noArrow?: boolean
    /** Pro shape (.oc-tint-card--fill, needs OmniaUI Pro CSS). */
    fill?: boolean
    /** Link on the title while the card stays an <article> (a card with more than one link). */
    titleHref?: string
  }>(),
  { headingLevel: 3 },
)
</script>

<template>
  <component
    :is="safeHref(href) ? 'a' : 'article'"
    :href="safeHref(href)"
    :class="['oc-tint-card', tone && tone !== 'primary' && `oc-tint-card--${tone}`, size === 'lg' && 'oc-tint-card--lg', fill && 'oc-tint-card--fill']"
  >
    <span v-if="$slots.icon" class="oc-tint-card__art" aria-hidden="true"><slot name="icon" /></span>
    <OcWebicon v-else-if="icon" class="oc-tint-card__art" :name="icon" bare fallback="iconify" />
    <div class="oc-tint-card__head">
      <component :is="`h${headingLevel}`" class="oc-tint-card__title"><a v-if="safeHref(titleHref) && !safeHref(href)" class="oc-tint-card__link" :href="safeHref(titleHref)">{{ title }}</a><template v-else>{{ title }}</template></component>
      <span v-if="!noArrow" class="oc-tint-card__go" aria-hidden="true"><OcWebicon name="material-symbols:arrow-outward-rounded" bare fallback="iconify" /></span>
    </div>
    <p v-if="$slots.default" class="oc-tint-card__text"><slot /></p>
    <p v-if="meta || $slots.meta" class="oc-tint-card__meta"><slot name="meta">{{ meta }}</slot></p>
  </component>
</template>
