<script setup lang="ts">
/** Fixed stack that renders the useToast() queue. Mount once near the app root. Classes: .oc-toast-container(--top/--static). 0.19.0: on popover="manual" in the top layer, above an open modal dialog, and teleported into the modal dialog opened last (not the last one in the page) so the toasts stay clickable; every dialog that opens or closes moves it again. */
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { onModalChange, topModalDialog } from '../../../ui/src/modal-order.js'
import { useToast } from '../composables/useToast'
import OcToast from './OcToast.vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ position?: 'bottom' | 'top'; static?: boolean }>(), { position: 'bottom' })
const { toasts, dismiss } = useToast()
const box = ref<HTMLElement | null>(null)
// A modal dialog makes everything outside it inert, also a popover drawn above it: while one is open the container
// moves into the modal dialog opened last (Teleport) and goes back to its own place when none is open.
const host = shallowRef<HTMLDialogElement | null>(null)

// 0.19.0: re-show on every change so the container ends up on top of the top layer (above a modal dialog opened earlier).
const sync = () => {
  if (props.static) return
  const next = toasts.length > 0 ? topModalDialog() : null
  if (next !== host.value) {
    host.value = next // the watch on host runs sync again once the container has moved
    return
  }
  const el = box.value
  if (!el) return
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
watch(host, () => sync(), { flush: 'post' })
// Every dialog that opens or closes (in any order) places the container again.
let stop: (() => void) | null = null
onMounted(() => {
  if (!props.static) stop = onModalChange(sync)
  sync()
})
onBeforeUnmount(() => stop?.())
</script>

<template>
  <Teleport :to="host ?? 'body'" :disabled="!host || static">
    <div v-bind="$attrs" ref="box" :popover="static ? undefined : 'manual'" :class="['oc-toast-container', position === 'top' && 'oc-toast-container--top', static && 'oc-toast-container--static']">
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
  </Teleport>
</template>
