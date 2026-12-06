<!-- File: packages/vue/src/components/OcMessageList.vue | Map: props -> .oc-message-list -> dividers and OcMessage rows -->
<script setup lang="ts">
/**
 * Column of messages and dividers (snippets/message.html). items: (MessageData | { divider, system? })[] (0.18.0: empty by
 * default, no demo conversation); slot default replaces them. log = role="log" (default true). Emits: action(name, message, index).
 * Classes: .oc-message-list, .oc-message-divider(--system)
 */
import OcMessage, { type MessageData } from './OcMessage.vue'

export type MessageListItem = MessageData | { divider: string; system?: boolean }
withDefaults(defineProps<{ items?: MessageListItem[]; log?: boolean; label?: string }>(), {
  log: true,
  label: 'Conversation',
  items: () => [],
})
const emit = defineEmits<{ action: [name: string, message: MessageData, index: number] }>()
const isDivider = (item: MessageListItem): item is { divider: string; system?: boolean } => 'divider' in item
</script>

<template>
  <div class="oc-message-list" :role="log ? 'log' : undefined" :aria-label="log ? label : undefined">
    <slot>
      <template v-for="(item, i) in items" :key="i">
        <div v-if="isDivider(item)" :class="['oc-message-divider', item.system && 'oc-message-divider--system']" :role="item.system ? 'note' : undefined"><span>{{ item.divider }}</span></div>
        <OcMessage v-else v-bind="item" @action="(name: string) => emit('action', name, item as MessageData, i)" />
      </template>
    </slot>
  </div>
</template>
