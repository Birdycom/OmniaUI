<!-- File: packages/vue/src/components/OcRating.vue | Map: props -> clamped score -> star bar -->
<script setup lang="ts">
/** Stars of a score (same markup as snippets/rating.html): halves and decimals, any number of stars. */
import { computed } from 'vue'

const props = withDefaults(defineProps<{ value: number; max?: number; size?: 'sm' | 'md' | 'lg'; label?: string }>(), { max: 5, size: 'md' })
// 0.18.1: NaN, Infinity or no number as the value is 0 stars; a max that is no finite number of 1 or more is 5 (at most 100).
const max = computed(() => (typeof props.max === 'number' && Number.isFinite(props.max) && props.max >= 1 ? Math.min(props.max, 100) : 5))
const score = computed(() => (typeof props.value === 'number' && Number.isFinite(props.value) ? Math.max(0, Math.min(max.value, props.value)) : 0))
// 0.18.0: 3 to 10 stars is a class (.oc-rating--max-7); another number stays data (--oc-rating-max).
const maxClass = computed(() => max.value !== 5 && Number.isInteger(max.value) && max.value >= 3 && max.value <= 10)
</script>

<template>
  <span
    :class="['oc-rating', size !== 'md' && `oc-rating--${size}`, maxClass && `oc-rating--max-${max}`]"
    :style="{ '--oc-rating': String(score), ...(max !== 5 && !maxClass ? { '--oc-rating-max': String(max) } : {}) }"
    role="img"
    :aria-label="label ?? `${score} out of ${max}`"
  ></span>
</template>
