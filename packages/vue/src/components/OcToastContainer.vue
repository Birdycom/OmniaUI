<script setup lang="ts">
/** Fixed stack that renders the useToast() queue. Mount once near the app root. Classes: .oc-toast-container(--top/--static). 0.19.0: on popover="manual" in the top layer, above an open modal dialog. */
import { onMounted, ref, watch } from 'vue'
import { useToast } from '../composables/useToast'
import OcToast from './OcToast.vue'

const props = withDefaults(defineProps<{ position?: 'bottom' | 'top'; static?: boolean }>(), { position: 'bottom' })
const { toasts, dismiss } = useToast()
const box = ref<HTMLElement | null>(null)

// 0.19.0: re-show on every change so the container ends up on top of the top layer (above a modal dialog opened earlier).
const sync = () => {
  const el = box.value
  if (props.static || !el) return
  const isOpen = () => {
    try { return el.matches(':popover-open') } catch { return false } // jsdom has no :popover-open
  }
  if (toasts.length > 0) {
    if (isOpen()) el.hidePopover?.()
    el.showPopover?.()
  } else if (isOpen()) {
    el.hidePopover?.()
  }
}
watch(() => toasts.length, sync, { flush: 'post' })
onMounted(sync)
</script>

<template>
  <div ref="box" :popover="static ? undefined : 'manual'" :class="['oc-toast-container', position === 'top' && 'oc-toast-container--top', static && 'oc-toast-container--static']">
    <OcToast
      v-for="t in toasts"
      :key="t.id"
      :variant="t.variant"
      :title="t.title"
      :description="t.description"
      :action="t.action"
      @dismiss="dismiss(t.id)"
    />
  </div>
</template>
