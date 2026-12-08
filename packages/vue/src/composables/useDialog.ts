import { nextTick, onBeforeUnmount, onMounted, watch, type Ref } from 'vue'

/** 0.19.0: why a dialog opened or closed. Same words as detail.reason / detail.source of the oc-* events. */
export type OpenChangeReason = 'open' | 'close' | 'escape' | 'backdrop'
export interface OpenChangeDetails { reason: OpenChangeReason; source: 'user' | 'api' | 'system' }

/**
 * Keeps a native <dialog> in sync with a boolean `open` model:
 * open -> showModal(), closed -> close(). Native close (Esc, backdrop, form method=dialog)
 * is reported through `onClose` so v-model:open stays correct.
 * With `change` the model is not written: the callback receives the new value and why it changed.
 */
export function useDialog(open: Ref<boolean | undefined>, el: Ref<HTMLDialogElement | null>, change?: (open: boolean, details: OpenChangeDetails) => void) {
  function sync() {
    const dialog = el.value
    if (!dialog) return
    if (open.value && !dialog.open) dialog.showModal()
    else if (!open.value && dialog.open) dialog.close()
  }
  watch(open, sync, { flush: 'post' })
  onMounted(sync)
  // 0.19.0: last user interaction on the dialog (Escape, backdrop click, form submit), used to label the next close.
  let last: { details: OpenChangeDetails; at: number } | null = null
  const remember = (details: OpenChangeDetails) => { last = { details, at: Date.now() } }
  // The remembered user interaction when it is recent (under 1000 ms), otherwise the fallback.
  function take(fallback: OpenChangeDetails): OpenChangeDetails {
    const entry = last
    last = null
    return entry && Date.now() - entry.at < 1000 ? entry.details : fallback
  }
  function setOpen(v: boolean, details?: OpenChangeDetails) {
    if (!!open.value === v) return
    if (change) change(v, details ?? { reason: v ? 'open' : 'close', source: 'api' })
    else open.value = v
  }
  function onClose() {
    if (!open.value) return
    setOpen(false, take({ reason: 'close', source: 'api' }))
    // 0.18.1: a controlled parent that keeps open=true (one-way :open, or it refuses the close) left the dialog closed while
    // the model said open: the watch never fires when the value does not change. Sync once more after the update.
    nextTick(sync)
  }
  // Ignores anything that is not a details object (a MouseEvent when close is used as a click handler).
  function close(details?: OpenChangeDetails) {
    setOpen(false, details && typeof details === 'object' && 'reason' in details ? details : take({ reason: 'close', source: 'user' }))
  }
  onMounted(() => {
    const dialog = el.value
    if (!dialog) return
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') remember({ reason: 'escape', source: 'user' }) }
    const onCancel = () => {
      // The native cancel of a backdrop click keeps "backdrop".
      if (last && last.details.reason === 'backdrop' && Date.now() - last.at < 1000) return
      remember({ reason: 'escape', source: 'user' })
    }
    const onPointerDown = (e: Event) => { if (e.target === dialog) remember({ reason: 'backdrop', source: 'user' }) }
    const onSubmit = () => remember({ reason: 'close', source: 'user' })
    dialog.addEventListener('keydown', onKeyDown)
    dialog.addEventListener('cancel', onCancel)
    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('submit', onSubmit)
    onBeforeUnmount(() => {
      dialog.removeEventListener('keydown', onKeyDown)
      dialog.removeEventListener('cancel', onCancel)
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('submit', onSubmit)
    })
  })
  return { onClose, close, setOpen }
}
