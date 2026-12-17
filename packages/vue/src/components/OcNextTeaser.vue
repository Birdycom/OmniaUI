<!-- File: packages/vue/src/components/OcNextTeaser.vue | Map: props -> a.oc-next-teaser -> label -> name (mark slot) -> tagline -->
<script setup lang="ts">
/**
 * "Next product" teaser card. Slots: mark (e.g. an OcProductMark size="sm"), name, tagline.
 * Classes: .oc-next-teaser (--prev), __label, __name, __tagline
 */
// 0.19.1: href goes through safeHref (no javascript: link)
import { computed } from 'vue'
import { safeHref } from '../href'

const props = withDefaults(
  defineProps<{
    href: string
    label?: string
    name?: string
    tagline?: string
    prev?: boolean
  }>(),
  { label: 'Next product' },
)
const safe = computed(() => safeHref(props.href))
</script>

<template>
  <a :class="['oc-next-teaser', prev && 'oc-next-teaser--prev']" :href="safe">
    <span v-if="label" class="oc-next-teaser__label">{{ label }}</span>
    <span class="oc-next-teaser__name"><slot name="mark" /><slot name="name">{{ name }}</slot></span>
    <span v-if="tagline || $slots.tagline" class="oc-next-teaser__tagline"><slot name="tagline">{{ tagline }}</slot></span>
  </a>
</template>
