import { nextTick, onMounted, watch, type Ref } from 'vue'

/**
 * Keeps a native <dialog> in sync with a boolean `open` model:
 * open -> showModal(), closed -> close(). Native close (Esc, backdrop, form method=dialog)
 * is reported through `onClose` so v-model:open stays correct.
 */
export function useDialog(open: Ref<boolean | undefined>, el: Ref<HTMLDialogElement | null>) {
  function sync() {
    const dialog = el.value
    if (!dialog) return
    if (open.value && !dialog.open) dialog.showModal()
    else if (!open.value && dialog.open) dialog.close()
  }
  watch(open, sync, { flush: 'post' })
  onMounted(sync)
  function onClose() {
    if (!open.value) return
    open.value = false
    // 0.18.1: a controlled parent that keeps open=true (one-way :open, or it refuses the close) left the dialog closed while
    // the model said open: the watch never fires when the value does not change. Sync once more after the update.
    nextTick(sync)
  }
  return { onClose }
}
