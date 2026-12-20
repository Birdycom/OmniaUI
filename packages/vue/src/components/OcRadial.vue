<!-- File: packages/vue/src/components/OcRadial.vue | Map: props -> clamped rings -> figure (svg rings + center, legend) -->
<script setup lang="ts">
/**
 * Radial meter: up to five concentric rings, one arc per value (0-100), a center text and a legend (same markup as
 * snippets/radial.html). The arc is drawn by CSS from --oc-radial-value. rings: { label, value, text? }[]; the first ring is
 * the outermost. Slots: center (big text), caption. Nothing is drawn without rings. Classes: .oc-radial(--live) __plot __svg
 * __ring __track __arc __center __value __caption __legend __swatch __label __amount
 */
import { computed } from 'vue'

export interface RadialRing { label: string; value: number; text?: string }
const props = withDefaults(
  defineProps<{
    rings?: RadialRing[]
    /** Big text in the middle (or the center slot). */
    center?: string | number
    caption?: string
    /** Short transition, for a value every few seconds. */
    live?: boolean
    /** Diameter: a number is pixels, a string a CSS length. Default 11rem. */
    size?: number | string
    legend?: boolean
  }>(),
  { rings: () => [], legend: true },
)
const clamp = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(100, Math.round(v))) : 0)
const shown = computed(() => props.rings.slice(0, 5).map((r, i) => ({ ...r, v: clamp(r.value), radius: 46 - i * 9 })))
const diameter = computed(() => {
  const s = props.size
  if (typeof s === 'number') return Number.isFinite(s) && s > 0 ? `${s}px` : undefined
  return typeof s === 'string' && /^[\w.%()+\-*/, ]+$/.test(s) && !s.startsWith('-') ? s : undefined
})
const label = computed(() => (shown.value.length ? shown.value.map((r) => `${r.label} ${r.v}%`).join(', ') : undefined))
</script>

<template>
  <figure :class="['oc-radial', live && 'oc-radial--live']" :style="diameter ? { '--oc-radial-size': diameter } : undefined" :aria-label="label">
    <div v-if="shown.length" class="oc-radial__plot">
      <svg class="oc-radial__svg" viewBox="0 0 100 100" aria-hidden="true">
        <g v-for="(r, i) in shown" :key="i" class="oc-radial__ring" :data-empty="r.v === 0 ? '' : undefined" :style="{ '--oc-radial-value': r.v }">
          <circle class="oc-radial__track" cx="50" cy="50" :r="r.radius" pathLength="100" />
          <circle class="oc-radial__arc" cx="50" cy="50" :r="r.radius" pathLength="100" />
        </g>
      </svg>
      <div v-if="center != null || caption != null || $slots.center" class="oc-radial__center">
        <span v-if="center != null || $slots.center" class="oc-radial__value"><slot name="center">{{ center }}</slot></span>
        <span v-if="caption != null" class="oc-radial__caption">{{ caption }}</span>
      </div>
    </div>
    <ul v-if="legend && shown.length" class="oc-radial__legend">
      <li v-for="(r, i) in shown" :key="i"><span class="oc-radial__swatch"></span><span class="oc-radial__label">{{ r.label }}</span><span class="oc-radial__amount">{{ r.text ?? `${r.v}%` }}</span></li>
    </ul>
  </figure>
</template>
