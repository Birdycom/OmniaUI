<!-- 0.18.1: href goes through safeHref like Href::safe in Blade (no javascript:, vbscript: or data: link). -->
<script setup lang="ts">
/**
 * Compound breadcrumb (0.17.1): a level you can go back to. An <a> by default; `as` renders your router link
 * (RouterLink, Inertia Link …) with the same attributes (to, …). href: the link. icon: a webicon name before the label.
 */
import type { Component } from 'vue'
import OcWebicon from './OcWebicon.vue'
import { safeHref } from '../href'

withDefaults(defineProps<{ as?: string | Component; href?: string; icon?: string }>(), { as: 'a' })
</script>

<template>
  <component :is="as" class="oc-breadcrumb-link" v-bind="safeHref(href) === undefined ? {} : { href: safeHref(href) }"><OcWebicon v-if="icon" :name="icon" bare fallback="iconify" /><slot /></component>
</template>
