<!-- 0.18.1: href goes through safeHref (no javascript:, vbscript: or data: link). -->
<script setup lang="ts">
import { safeHref } from '../href'
/** A small link in the primary color for a card footer ("Manage members"). Class: .oc-card-link */
defineProps<{ href?: string }>()
</script>

<template>
  <a class="oc-card-link" :href="safeHref(href)"><slot /></a>
</template>
