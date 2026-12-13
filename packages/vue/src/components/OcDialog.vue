<script setup lang="ts">
/**
 * Root of the compound dialog (0.17.0): holds the open state (v-model:open, or default-open) for OcDialogTrigger,
 * OcDialogContent, OcDialogTitle, OcDialogDescription and OcDialogClose. Renders no markup of its own.
 * Default slot (scoped: { open, close }). 0.19.0: open-change (open, details) reports why the dialog opened or closed.
 */
import { provide, ref, watch } from 'vue'
import { dialogKey } from '../composables/keys-d3'
import type { OpenChangeDetails } from '../composables/useDialog'
import { useUid } from '../composables/useUid'

const props = defineProps<{ defaultOpen?: boolean }>()
const emit = defineEmits<{ 'open-change': [open: boolean, details: OpenChangeDetails] }>()
const open = defineModel<boolean | undefined>('open', { default: undefined })
const inner = ref<boolean>(open.value ?? props.defaultOpen ?? false)
watch(open, (v) => { if (v !== undefined) inner.value = v })
const setOpen = (v: boolean, details?: OpenChangeDetails) => {
  if (inner.value === v) return
  inner.value = v
  open.value = v
  emit('open-change', v, details ?? { reason: v ? 'open' : 'close', source: 'api' })
}
const base = useUid('oc-dialog')
provide(dialogKey, { open: inner, setOpen, contentId: base, titleId: `${base}-title`, descriptionId: `${base}-description` })
const close = () => setOpen(false, { reason: 'close', source: 'user' })
defineExpose({ close: () => setOpen(false, { reason: 'close', source: 'api' }), show: () => setOpen(true, { reason: 'open', source: 'api' }) })
</script>

<template>
  <slot :open="inner" :close="close" />
</template>
