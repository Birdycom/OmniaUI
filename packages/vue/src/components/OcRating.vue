<!-- File: packages/vue/src/components/OcRating.vue | Map: props -> clamped score -> star bar -->
<script setup lang="ts">
/** Stars of a score (same markup as snippets/rating.html): halves and decimals, any number of stars. */
import { computed } from 'vue'

const props = withDefaults(defineProps<{ value: number; max?: number; size?: 'sm' | 'md' | 'lg'; label?: string }>(), { max: 5, size: 'md' })
const score = computed(() => Math.max(0, Math.min(props.max, props.value)))
// 0.18.0: 3 to 10 stars is a class (.oc-rating--max-7); another number stays data (--oc-rating-max).
const maxClass = computed(() => props.max !== 5 && Number.isInteger(props.max) && props.max >= 3 && props.max <= 10)
</script>

<template>
  <span
    :class="['oc-rating', size !== 'md' && `oc-rating--${size}`, maxClass && `oc-rating--max-${max}`]"
    :style="{ '--oc-rating': String(score), ...(max !== 5 && !maxClass ? { '--oc-rating-max': String(max) } : {}) }"
    role="img"
    :aria-label="label ?? `${score} out of ${max}`"
  ></span>
</template>
