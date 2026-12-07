<!-- File: packages/vue/src/components/OcProse.vue | Map: props -> wrapper with size modifiers -> default slot (empty without content) -->
<script setup lang="ts">
/**
 * Typography for long-form text written without classes (same markup as snippets/prose.html). Slot default = the text
 * (put .oc-prose-lead on the intro paragraph); 0.18.1: no demo article, the wrapper is empty without content.
 * size: compact (widgets, 13 px) | sm | md | lg, full = no max width.
 * Classes: .oc-prose(--compact/--sm/--lg/--full), .oc-prose-lead
 */
withDefaults(defineProps<{ size?: 'compact' | 'sm' | 'md' | 'lg'; full?: boolean; as?: 'article' | 'div' | 'section' }>(), { size: 'md', as: 'article' })
</script>

<template>
  <component :is="as" :class="['oc-prose', size !== 'md' && `oc-prose--${size}`, full && 'oc-prose--full']">
    <slot />
  </component>
</template>
