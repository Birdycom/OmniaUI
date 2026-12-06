<script setup lang="ts">
/**
 * Panel of the compound OcPopover (0.17.0): <div class="oc-popover" popover>, shown and hidden from the v-model:open state;
 * trigger clicks, Esc and outside clicks update it. side: top | right | bottom (default) | left; align: start (default) |
 * center | end; side-offset in px (default 4). title / text as in OcPopover. Default slot (scoped: { close }).
 * 0.18.0: lazy (the default slot renders from the first open on; with unmount-on-close only while open),
 * match-trigger-width (as wide as the trigger or anchor: data-match-width + CSS anchor-size, px fallback), and the
 * fallback placement (no anchor positioning) flips to the other side and shifts to stay inside the viewport.
 * Classes: .oc-popover(--sm/--lg)[data-side][data-align][data-match-width], -title, -text
 */
import { computed, inject, onBeforeUnmount, onMounted, ref, useAttrs, watch, watchEffect } from 'vue'
import { popoverKey } from '../composables/keys-d3'
import { whenSettled } from '../composables/settle'

const props = withDefaults(
  defineProps<{
    side?: 'top' | 'right' | 'bottom' | 'left'
    align?: 'start' | 'center' | 'end'
    sideOffset?: number
    size?: 'sm' | 'md' | 'lg'
    title?: string
    text?: string
    /** 0.18.0: render the default slot only from the first open on */
    lazy?: boolean
    /** 0.18.0: with lazy, unmount the slot again when the panel closes */
    unmountOnClose?: boolean
    /** 0.18.0: as wide as the trigger (or OcPopoverAnchor) */
    matchTriggerWidth?: boolean
  }>(),
  { side: 'bottom', align: 'start', size: 'md' },
)
const ctx = inject(popoverKey, null)
const el = ref<HTMLElement | null>(null)
const isOpen = computed(() => ctx?.open.value ?? false)
const opened = ref(isOpen.value)
watch(isOpen, (v) => { if (v) opened.value = true })
const showSlot = computed(() => !props.lazy || (props.unmountOnClose ? isOpen.value : opened.value || isOpen.value))
const OPPOSITE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const

/** Whether the browser positions with CSS anchors (no JS placement needed): anchor positioning with position-area. */
const supportsAnchors = () => typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('anchor-name: --oc-a') && CSS.supports('position-area: block-end')

/** The anchor: the OcPopoverAnchor, else the trigger (also an as-child trigger or one of your own with popovertarget). */
function anchorOf(panel: HTMLElement): HTMLElement | null {
  const own = ctx?.anchorEl.value ?? ctx?.triggerEl.value
  if (own) return own
  if (!panel.id || typeof CSS === 'undefined' || typeof CSS.escape !== 'function') return null
  return document.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(panel.id)}"]`)
}

/** 0.18.0: shows the panel with `source` as its implicit anchor (showPopover({ source })). True when the browser read the
 *  source option; a browser without it ignores the options and place() puts the panel there. */
function showFrom(panel: HTMLElement, source: HTMLElement | null): boolean {
  let taken = false
  // A reflow first: Firefox keeps a panel that was hidden in the same frame without its new anchor.
  void panel.offsetWidth
  const show = panel.showPopover as (this: HTMLElement, options?: { source?: HTMLElement }) => void
  if (source) show.call(panel, { get source() { taken = true; return source } })
  else show.call(panel)
  return taken
}

// 0.18.0: does CSS place the panel of this open (null: closed)? And did place() write top / left / width?
let byCss: boolean | null = null
let placed = false
let from: HTMLElement | null = null

function place(panel: HTMLElement) {
  const target = anchorOf(panel)
  if (!target) return
  const a = target.getBoundingClientRect()
  if (props.matchTriggerWidth) panel.style.width = `${a.width}px`
  const w = panel.offsetWidth
  const h = panel.offsetHeight
  const off = props.sideOffset ?? 4
  const m = 8
  const vw = window.innerWidth
  const vh = window.innerHeight
  const along = (start: number, size: number, own: number) => (props.align === 'start' ? start : props.align === 'end' ? start + size - own : start + (size - own) / 2)
  const at = (s: 'top' | 'right' | 'bottom' | 'left') => {
    if (s === 'top') return { top: a.top - h - off, left: along(a.left, a.width, w) }
    if (s === 'left') return { top: along(a.top, a.height, h), left: a.left - w - off }
    if (s === 'right') return { top: along(a.top, a.height, h), left: a.left + a.width + off }
    return { top: a.top + a.height + off, left: along(a.left, a.width, w) }
  }
  // Flip to the opposite side when the preferred side has no room and the other has more; then shift into the viewport.
  const room = (s: 'top' | 'right' | 'bottom' | 'left') => (s === 'top' ? a.top : s === 'bottom' ? vh - a.bottom : s === 'left' ? a.left : vw - a.right) - m
  const need = (s: 'top' | 'right' | 'bottom' | 'left') => (s === 'top' || s === 'bottom' ? h : w) + off
  const used = room(props.side) < need(props.side) && room(OPPOSITE[props.side]) > room(props.side) ? OPPOSITE[props.side] : props.side
  const p = at(used)
  const clamp = (v: number, own: number, max: number) => Math.max(m, Math.min(v, max - own - m))
  if (used === 'top' || used === 'bottom') p.left = clamp(p.left, w, vw)
  else p.top = clamp(p.top, h, vh)
  // 0.18.0: minus the margin the stylesheet puts on the open side (--oc-popover-offset), which the offset in px already
  // holds; before, both counted and the panel stood 8px from its anchor instead of 4.
  const cs = getComputedStyle(panel)
  panel.style.top = `${p.top - (parseFloat(cs.marginTop) || 0)}px`
  panel.style.left = `${p.left - (parseFloat(cs.marginLeft) || 0)}px`
  placed = true
}

function sync() {
  const panel = el.value
  if (!panel || typeof panel.showPopover !== 'function') return
  let shown = false
  try { shown = panel.matches(':popover-open') } catch { shown = false }
  try {
    // Opened from the state: always with a source, so CSS anchors it like a click on the trigger does.
    if (isOpen.value && !shown) {
      from = anchorOf(panel)
      byCss = showFrom(panel, from) && supportsAnchors()
    } else if (!isOpen.value && shown) panel.hidePopover()
  } catch { /* not connected */ }
  if (!isOpen.value) { byCss = null; from = null; return }
  // Opened by the browser (a click on the trigger, popovertarget): the trigger is its implicit anchor.
  if (byCss == null) byCss = supportsAnchors()
  if (!byCss) { place(panel); return }
  // CSS places it: clear what place() wrote on an earlier open.
  if (placed) { panel.style.top = ''; panel.style.left = ''; panel.style.width = ''; placed = false }
}

function onToggle(e: Event) {
  const now = (e as Event & { newState?: string }).newState === 'open'
  if (now !== isOpen.value) ctx?.setOpen(now)
}

// 0.18.0: a panel that opens while its anchor still moves (an OcSheet sliding in, an OcModal scaling up) does not open
// yet: the open is turned down (beforetoggle preventDefault) and done again from the anchor once it has arrived, as
// oc-popover.js does. Meanwhile the closed panel carries data-oc-settling. Showing it open but invisible was not enough:
// Firefox places an anchored panel where its anchor was a frame earlier, so the first visible frame could be off.
let stopSettle: (() => void) | null = null
let reopening = false
function onBeforeToggle(e: Event) {
  const panel = el.value
  if (!panel || reopening) return
  if ((e as Event & { newState?: string }).newState !== 'open') {
    stopSettle?.()
    stopSettle = null
    panel.removeAttribute('data-oc-settling')
    return
  }
  if (stopSettle) {
    // a second open while it waits (another click, the state again): it keeps waiting
    if (panel.hasAttribute('data-oc-settling')) { e.preventDefault(); return }
    stopSettle()
    stopSettle = null
  }
  const source = anchorOf(panel)
  if (!source || !e.cancelable) return
  let first = true
  let still = false
  const cancel = whenSettled(source, () => {
    if (first) { still = true; return }
    stopSettle = null
    if (!panel.hasAttribute('data-oc-settling')) return
    panel.removeAttribute('data-oc-settling')
    // the sheet or dialog closed meanwhile: nothing to open
    if (!source.isConnected || (typeof source.checkVisibility === 'function' && !source.checkVisibility())) return
    reopening = true
    try {
      from = source
      byCss = showFrom(panel, source) && supportsAnchors()
      if (byCss === false) place(panel)
    } catch { /* no longer possible */ } finally { reopening = false }
  })
  first = false
  if (still) return
  e.preventDefault()
  panel.setAttribute('data-oc-settling', '')
  stopSettle = cancel
}

watch(isOpen, sync, { flush: 'post' })
// The trigger click: open from the source (OcPopoverAnchor, else the trigger) or close; the toggle event syncs the state.
function toggleFromTrigger(): boolean {
  const panel = el.value
  if (!panel || typeof panel.showPopover !== 'function') return false
  try {
    if (panel.matches(':popover-open')) panel.hidePopover()
    else {
      from = anchorOf(panel)
      byCss = showFrom(panel, from) && supportsAnchors()
    }
  } catch { return false }
  return true
}
if (ctx?.toggle) ctx.toggle.fn = toggleFromTrigger
onBeforeUnmount(() => { if (ctx?.toggle?.fn === toggleFromTrigger) ctx.toggle.fn = null })
// An OcPopoverAnchor that came after the open (later in the slot, or mounted later): open again from it.
watch(() => ctx?.anchorEl.value, (anchor) => {
  const panel = el.value
  if (!panel || !anchor || !isOpen.value || !byCss || from === anchor) return
  try {
    panel.hidePopover()
    showFrom(panel, anchor)
    from = anchor
  } catch { /* not connected */ }
}, { flush: 'post' })
onMounted(() => {
  el.value?.addEventListener('toggle', onToggle)
  el.value?.addEventListener('beforetoggle', onBeforeToggle)
  sync()
})
onBeforeUnmount(() => {
  el.value?.removeEventListener('toggle', onToggle)
  el.value?.removeEventListener('beforetoggle', onBeforeToggle)
  stopSettle?.()
})

const style = computed(() => (props.sideOffset != null ? { '--oc-popover-offset': `${props.sideOffset}px` } : undefined))
const close = () => ctx?.setOpen(false)
// 0.18.0: an id of your own on the panel: the trigger follows it (popovertarget / aria-controls)
const ownAttrs = useAttrs()
watchEffect(() => { if (ctx?.ownId) ctx.ownId.value = (ownAttrs.id as string | undefined) || undefined })
onBeforeUnmount(() => { if (ctx?.ownId) ctx.ownId.value = undefined })
</script>

<template>
  <div
    :id="($attrs.id as string | undefined) || ctx?.contentId"
    ref="el"
    :class="['oc-popover', size !== 'md' && `oc-popover--${size}`]"
    role="dialog"
    :data-side="side"
    :data-align="align"
    :data-state="isOpen ? 'open' : 'closed'"
    :data-match-width="matchTriggerWidth ? '' : undefined"
    :style="style"
    popover
  >
    <h3 v-if="title" class="oc-popover-title">{{ title }}</h3>
    <p v-if="text" class="oc-popover-text">{{ text }}</p>
    <slot v-if="showSlot" :close="close" />
  </div>
</template>
