<!-- File: packages/vue/src/components/OcAttachmentList.vue | Map: props -> ul (li > chip) or div of chips (nothing without files) -->
<script setup lang="ts">
/**
 * Wrapping row of file chips (snippets/attachment.html). items = AttachmentFile[]; slot default replaces them.
 * 0.18.1: no demo files; nothing renders without items or slot. stack = one per line. as = ul (default) or div.
 * Emits: remove(file, index). Classes: .oc-attachment-list(--stack)
 */
import { useSlots } from 'vue'
import OcAttachment, { type AttachmentFile } from './OcAttachment.vue'

withDefaults(defineProps<{ items?: AttachmentFile[]; stack?: boolean; as?: 'ul' | 'div'; label?: string }>(), {
  as: 'ul',
  label: 'Files in this message',
  items: () => [],
})
const emit = defineEmits<{ remove: [file: AttachmentFile, index: number] }>()
const slots = useSlots()
</script>

<template>
  <component :is="as" v-if="slots.default || items.length" :class="['oc-attachment-list', stack && 'oc-attachment-list--stack']" :aria-label="label">
    <slot>
      <template v-for="(f, i) in items" :key="i">
        <li v-if="as === 'ul'"><OcAttachment v-bind="f" @remove="emit('remove', f, i)" /></li>
        <OcAttachment v-else v-bind="f" @remove="emit('remove', f, i)" />
      </template>
    </slot>
  </component>
</template>
