<script setup lang="ts">
/**
 * Side panel on a native <dialog>. v-model:open. Slots: header (replaces title + description),
 * default (body), footer (scoped: { close }). Classes: dialog.oc-sheet(--left/--top/--bottom),
 * .oc-sheet-content(--wide), -header, -title, -description, -body, -footer, -close.
 * glass: see-through panel and a light scrim without blur; inset: a strip of the page stays free beside the panel;
 * footer-panel: the footer is a block of content on its own background.
 * 0.18.0: floating (the panel floats free of the edge, margin and rounded corners: .oc-sheet--floating), rounded (.oc-sheet--rounded).
 * A bottom sheet is centered with --oc-sheet-max (40rem) from 48rem wide.
 * 0.19.0: open-change (open, details) reports why the dialog opened or closed.
 */
import { ref } from 'vue'
import { useDialog, type OpenChangeDetails } from '../composables/useDialog'
import { useUid } from '../composables/useUid'

withDefaults(
  defineProps<{
    side?: 'right' | 'left' | 'top' | 'bottom'
    wide?: boolean
    title?: string
    description?: string
    closeLabel?: string
    /** Round close button (.oc-close--round). */
    closeRound?: boolean
    /** Extra class on the close button. */
    closeClass?: string
    glass?: boolean
    inset?: boolean
    footerPanel?: boolean
    floating?: boolean
    rounded?: boolean
  }>(),
  { side: 'right', closeLabel: 'Close' },
)
const emit = defineEmits<{ 'open-change': [open: boolean, details: OpenChangeDetails] }>()
const open = defineModel<boolean>('open', { default: false })
const el = ref<HTMLDialogElement | null>(null)
const { onClose, close } = useDialog(open, el, (v, d) => { open.value = v; emit('open-change', v, d) })
const titleId = useUid('oc-sheet-title')
defineExpose({ close: () => close({ reason: 'close', source: 'api' }) })
</script>

<template>
  <dialog
    ref="el"
    :class="['oc-sheet', side !== 'right' && `oc-sheet--${side}`, glass && 'oc-sheet--glass', inset && 'oc-sheet--inset', floating && 'oc-sheet--floating', rounded && 'oc-sheet--rounded']"
    closedby="any"
    :aria-labelledby="title ? titleId : undefined"
    @close="onClose"
  >
    <div :class="['oc-sheet-content', wide && 'oc-sheet-content--wide']">
      <button :class="['oc-sheet-close', closeRound && 'oc-close--round', closeClass]" type="button" :aria-label="closeLabel" @click="close()">&times;</button>
      <div v-if="title || description || $slots.header" class="oc-sheet-header">
        <slot name="header">
          <h2 v-if="title" :id="titleId" class="oc-sheet-title">{{ title }}</h2>
          <p v-if="description" class="oc-sheet-description">{{ description }}</p>
        </slot>
      </div>
      <div v-if="$slots.default" class="oc-sheet-body"><slot /></div>
      <div v-if="$slots.footer" :class="['oc-sheet-footer', footerPanel && 'oc-sheet-footer--panel']"><slot name="footer" :close="() => close()" /></div>
    </div>
  </dialog>
</template>
