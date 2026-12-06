<script setup lang="ts">
/**
 * Pricing cards with a featured plan. Emits `select` with the plan when its button is clicked.
 * Slot `action` (scoped: { plan }) replaces the button. Classes: .oc-block-pricing, -grid, -card(--featured),
 * -name, -desc, -price, -features
 * 0.18.1: an optional plan.href makes the action a link (as React's BlockPricing); it goes through safeHref, so a
 * javascript:, vbscript: or data: link stays the button with the same classes.
 */
import { safeHref } from '../href'

export interface PricingPlan {
  name: string
  description?: string
  price: string
  /** e.g. "/month" */
  period?: string
  features: string[]
  cta: string
  featured?: boolean
  /** Renders the action as a link when it is a safe URL. */
  href?: string
}
defineProps<{ title?: string; description?: string; plans: PricingPlan[] }>()
defineEmits<{ select: [plan: PricingPlan] }>()
</script>

<template>
  <div class="oc-block-pricing">
    <h2 v-if="title">{{ title }}</h2>
    <p v-if="description">{{ description }}</p>
    <div class="oc-block-pricing-grid">
      <div v-for="plan in plans" :key="plan.name" :class="['oc-block-pricing-card', plan.featured && 'oc-block-pricing-card--featured']">
        <p class="oc-block-pricing-name">{{ plan.name }}</p>
        <p v-if="plan.description" class="oc-block-pricing-desc">{{ plan.description }}</p>
        <p class="oc-block-pricing-price">{{ plan.price }} <span v-if="plan.period">{{ plan.period }}</span></p>
        <ul class="oc-block-pricing-features">
          <li v-for="f in plan.features" :key="f">{{ f }}</li>
        </ul>
        <slot name="action" :plan="plan">
          <a v-if="safeHref(plan.href)" :href="safeHref(plan.href)" :class="['oc-btn', !plan.featured && 'oc-btn--outline', 'w-full']" @click="$emit('select', plan)">{{ plan.cta }}</a>
          <button v-else :class="['oc-btn', !plan.featured && 'oc-btn--outline', 'w-full']" type="button" @click="$emit('select', plan)">{{ plan.cta }}</button>
        </slot>
      </div>
    </div>
  </div>
</template>
