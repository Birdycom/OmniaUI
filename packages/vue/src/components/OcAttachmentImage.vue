<!-- File: packages/vue/src/components/OcAttachmentImage.vue | Map: props -> a.oc-attachment-image (img or placeholder art, caption) -->
<!-- 0.18.1: href and src go through safeHref like Href::safe in Blade; without a safe href the preview is a <span> with the same class. -->
<script setup lang="ts">
import { safeHref } from '../href'
/** Image preview inside a message (4 : 3, same markup as snippets/attachment.html). No src = placeholder art. Classes: .oc-attachment-image, __caption */
defineProps<{ href?: string; src?: string; alt: string; art?: number; caption?: string }>()
</script>

<template>
  <component :is="safeHref(href) ? 'a' : 'span'" class="oc-attachment-image" :href="safeHref(href)">
    <img v-if="safeHref(src)" :src="safeHref(src)" :alt="alt" />
    <span v-else :class="['oc-media-art', art != null && `oc-media-art--${art}`]" role="img" :aria-label="alt"></span>
    <span v-if="caption" class="oc-attachment-image__caption">{{ caption }}</span>
  </component>
</template>
