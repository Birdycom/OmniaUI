<!-- 0.18.1: href goes through safeHref like Href::safe in Blade; without a safe href the trigger is a <button type="button"> with the same class, shown as a text link. -->
<script setup lang="ts">
import { safeHref } from '../href'
/**
 * Preview on hover/focus (interestfor + popover, CSS hover fallback). The trigger is the `trigger` slot
 * (scoped: { id }) or a link with `label` and `href`; default slot = card content.
 * Classes: .oc-hover-card(--top), -trigger, -content(--sm). Attributes land on the content element.
 */
import { useAttrs } from 'vue'
import { useUid } from '../composables/useUid'

defineOptions({ inheritAttrs: false })
defineProps<{ label?: string; href?: string; top?: boolean; small?: boolean }>()
const attrs = useAttrs()
const id = (attrs.id as string | undefined) ?? useUid('oc-hover-card')
</script>

<template>
  <span :class="['oc-hover-card', top && 'oc-hover-card--top']">
    <slot name="trigger" :id="id">
      <!-- 0.19.1: no hash link without a safe href -->
      <a v-if="safeHref(href)" class="oc-hover-card-trigger" :href="safeHref(href)" :interestfor="id">{{ label }}</a>
      <button v-else type="button" class="oc-hover-card-trigger oc-btn oc-btn--link p-0" :interestfor="id">{{ label }}</button>
    </slot>
    <div v-bind="attrs" :id="id" :class="['oc-hover-card-content', small && 'oc-hover-card-content--sm']" popover>
      <slot />
    </div>
  </span>
</template>
