// File: packages/vue/tests/v0180-settle.test.ts
// Map: stand-ins (popover API, Web Animations) -> OcCombobox list waits for an OcSheet that slides in, the field works
//      meanwhile -> fallback above the field / inside the viewport -> OcPopoverContent hidden while its anchor moves
//      (data-oc-settling) -> fallback 4px from its anchor (the stylesheet margin no longer counts twice) -> OcContextMenu
// 0.18.0 regressions: see packages/react/test/v0180-settle.test.tsx (same cases).

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick } from 'vue'
import OcCombobox from '../src/components/OcCombobox.vue'
import OcContextMenu from '../src/components/OcContextMenu.vue'
import OcPopover from '../src/components/OcPopover.vue'
import OcPopoverTrigger from '../src/components/OcPopoverTrigger.vue'
import OcPopoverContent from '../src/components/OcPopoverContent.vue'
import { whenSettled } from '../src/composables/settle'

type Anim = { effect: unknown; playState: string; pending: boolean; timeline: unknown; finished: Promise<unknown>; end: () => void }
let anims: Anim[] = []
function slide(target: Element, props = ['translate']): Anim {
  let resolve!: (v: unknown) => void
  const finished = new Promise((r) => { resolve = r })
  const keyframe = Object.fromEntries([['offset', 0], ...props.map((p) => [p, '0'])])
  const a: Anim = {
    effect: { target, pseudoElement: null, getComputedTiming: () => ({ endTime: 300 }), getKeyframes: () => [keyframe] },
    playState: 'running',
    pending: false,
    timeline: null,
    finished,
    end: () => { a.playState = 'finished'; resolve(a) },
  }
  anims.push(a)
  return a
}

const realMatches = Element.prototype.matches
const proto = HTMLElement.prototype as unknown as Record<string, unknown>
const restore: (() => void)[] = []
beforeEach(() => {
  anims = []
  ;(document as unknown as { getAnimations: () => Anim[] }).getAnimations = () => anims.filter((a) => a.playState === 'running')
  // like a browser: beforetoggle before, toggle after every open and close
  // (beforetoggle of an open can be turned down with preventDefault, as in a browser)
  const fire = (target: HTMLElement, type: string, newState: string) => target.dispatchEvent(Object.assign(new Event(type, { cancelable: type === 'beforetoggle' && newState === 'open' }), { newState }))
  proto.showPopover = function (this: HTMLElement) { if (this.dataset.testOpen === '1') return; if (!fire(this, 'beforetoggle', 'open')) return; this.dataset.testOpen = '1'; fire(this, 'toggle', 'open') }
  proto.hidePopover = function (this: HTMLElement) { fire(this, 'beforetoggle', 'closed'); delete this.dataset.testOpen; fire(this, 'toggle', 'closed') }
  Element.prototype.matches = function (this: Element, sel: string) {
    if (sel === ':popover-open') return (this as HTMLElement).dataset?.testOpen === '1'
    return realMatches.call(this, sel)
  }
})
afterEach(() => {
  delete (document as unknown as { getAnimations?: unknown }).getAnimations
  delete proto.showPopover
  delete proto.hidePopover
  Element.prototype.matches = realMatches
  restore.splice(0).forEach((f) => f())
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  document.body.innerHTML = ''
})
const anchors = (on: boolean) => vi.stubGlobal('CSS', { supports: () => on, escape: (v: string) => v })
const tick = async () => { await nextTick(); await nextTick() }
const wait = (ms = 40) => new Promise((r) => setTimeout(r, ms))
function size(cls: string, prop: 'offsetWidth' | 'offsetHeight', value: number) {
  const before = Object.getOwnPropertyDescriptor(HTMLElement.prototype, prop)
  Object.defineProperty(HTMLElement.prototype, prop, { configurable: true, get(this: HTMLElement) { return this.classList?.contains(cls) ? value : 0 } })
  restore.push(() => { if (before) Object.defineProperty(HTMLElement.prototype, prop, before) })
}
function rect(cls: string, r: { left: number; top: number; width: number; height: number }) {
  const full = { ...r, right: r.left + r.width, bottom: r.top + r.height, x: r.left, y: r.top, toJSON: () => ({}) }
  const real = HTMLElement.prototype.getBoundingClientRect
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    return this.classList.contains(cls) ? (full as DOMRect) : real.call(this)
  })
}
const options = [{ value: '1', label: 'Customer 1' }, { value: '3', label: 'Customer 3' }]

describe('whenSettled (0.18.0)', () => {
  it('runs at once without moving animations, waits for a parent that slides, and can be cancelled', async () => {
    document.body.innerHTML = '<div id="sheet"><input id="f"></div>'
    const field = document.getElementById('f')!
    const done = vi.fn()
    slide(document.getElementById('sheet')!, ['opacity'])
    whenSettled(field, done)
    expect(done).toHaveBeenCalledTimes(1)
    const a = slide(document.getElementById('sheet')!, ['translate'])
    whenSettled(field, done)
    expect(done).toHaveBeenCalledTimes(1)
    a.end()
    await vi.waitFor(() => expect(done).toHaveBeenCalledTimes(2))
    const b = slide(document.getElementById('sheet')!, ['scale'])
    whenSettled(field, done)()
    b.end()
    await wait()
    expect(done).toHaveBeenCalledTimes(2)
  })
})

describe('OcCombobox list while a sheet slides in (0.18.0)', () => {
  it('is shown once the sheet has arrived; typing and Enter work meanwhile', async () => {
    anchors(true)
    const Host = defineComponent({ setup: () => () => h('div', { class: 'sheet' }, [h(OcCombobox, { options, portal: true, label: 'Customer' })]) })
    const w = mount(Host, { attachTo: document.body })
    await tick()
    const a = slide(w.element as Element)
    const input = w.find('input[role=combobox]')
    await input.trigger('focus')
    await input.trigger('click')
    await tick()
    const list = w.element.querySelector('.oc-combobox-list--portal') as HTMLElement
    expect(input.attributes('aria-expanded')).toBe('true')
    expect(list.dataset.testOpen).toBeUndefined()
    expect(list.dataset.open).toBe('false')
    await input.setValue('3')
    a.end()
    await wait()
    await tick()
    expect(list.dataset.testOpen).toBe('1')
    expect(list.dataset.open).toBe('')
    await input.trigger('keydown', { key: 'Enter' })
    expect(w.findComponent(OcCombobox).emitted('update:modelValue')?.at(-1)).toEqual(['3'])
    w.unmount()
  })

  it('fallback: the list is at least 12rem wide, like CSS anchor positioning', async () => {
    anchors(false)
    rect('oc-combobox', { left: 20, top: 100, width: 120, height: 36 })
    const w = mount(OcCombobox, { props: { options, portal: true, label: 'Customer' }, attachTo: document.body })
    await tick()
    await w.find('input[role=combobox]').trigger('focus')
    await w.find('input[role=combobox]').trigger('click')
    await tick()
    await tick()
    const list = (w.element.querySelector('.oc-combobox-list--portal') ?? document.querySelector('.oc-combobox-list--portal')) as HTMLElement
    expect(list.style.getPropertyValue('--oc-portal-width')).toBe('192px')
    w.unmount()
  })

  it('fallback: above the field when there is no room below, and inside the viewport', async () => {
    anchors(false)
    rect('oc-combobox', { left: 900, top: 700, width: 200, height: 36 })
    size('oc-combobox-list', 'offsetHeight', 160)
    const w = mount(OcCombobox, { props: { options, portal: true, label: 'Customer' }, attachTo: document.body })
    await tick()
    await w.find('input[role=combobox]').trigger('focus')
    await w.find('input[role=combobox]').trigger('click')
    await tick()
    await tick()
    const list = (w.element.querySelector('.oc-combobox-list--portal') ?? document.querySelector('.oc-combobox-list--portal')) as HTMLElement
    expect(list.style.getPropertyValue('--oc-portal-top')).toBe(`${700 - 4 - 160}px`)
    expect(list.style.getPropertyValue('--oc-portal-left')).toBe(`${window.innerWidth - 200 - 8}px`)
    expect(list.style.getPropertyValue('--oc-portal-width')).toBe('200px')
    w.unmount()
  })
})

describe('OcPopoverContent while its anchor moves, and the fallback offset (0.18.0)', () => {
  const Host = defineComponent({
    props: { side: { type: String, default: 'bottom' }, sideOffset: Number, cls: String },
    setup: (props) => () => h('div', { class: 'sheet' }, [
      h(OcPopover, null, () => [
        h(OcPopoverTrigger, null, () => 'Details'),
        h(OcPopoverContent, { side: props.side as 'bottom', sideOffset: props.sideOffset, class: props.cls }, () => 'Body'),
      ]),
    ]),
  })

  it('does not open (closed, data-oc-settling) until the sheet has arrived, then opens', async () => {
    anchors(true)
    const w = mount(Host, { attachTo: document.body })
    await tick()
    const a = slide(w.element as Element)
    await w.find('button').trigger('click')
    await tick()
    const panel = document.querySelector('.oc-popover') as HTMLElement
    expect(panel.dataset.testOpen).toBeUndefined()
    expect(panel.hasAttribute('data-oc-settling')).toBe(true)
    // another click while it waits: it keeps waiting, still closed
    await w.find('button').trigger('click')
    await tick()
    expect(panel.dataset.testOpen).toBeUndefined()
    a.end()
    await wait()
    expect(panel.hasAttribute('data-oc-settling')).toBe(false)
    expect(panel.dataset.testOpen).toBe('1')
    w.unmount()
  })

  it('fallback: 4px from the anchor on every side, also with side-offset (the margin no longer counts twice)', async () => {
    anchors(false)
    const style = document.createElement('style')
    // the stylesheet margin of the open side (jsdom does not resolve var(), so the values are written out)
    style.textContent = `.oc-popover[data-side="bottom"] { margin-top: 4px; }
      .oc-popover[data-side="right"] { margin-left: 4px; }
      .oc-popover.off-12[data-side="bottom"] { margin-top: 12px; }`
    document.head.append(style)
    restore.push(() => style.remove())
    rect('oc-btn', { left: 100, top: 100, width: 80, height: 30 })
    size('oc-popover', 'offsetWidth', 200)
    size('oc-popover', 'offsetHeight', 120)
    for (const [side, offset, cls, top, left] of [['bottom', undefined, '', 130, 100], ['right', undefined, '', 100, 180], ['bottom', 12, 'off-12', 130, 100]] as const) {
      const w = mount(Host, { props: { side, sideOffset: offset, cls }, attachTo: document.body })
      await tick()
      await w.find('button').trigger('click')
      await tick()
      const panel = document.querySelector('.oc-popover') as HTMLElement
      expect([side, panel.style.top, panel.style.left]).toEqual([side, `${top}px`, `${left}px`])
      w.unmount()
    }
  })
})

describe('OcContextMenu stays inside the screen (0.18.0)', () => {
  it('opens left of / above the pointer near the right and bottom edge, measured once open', async () => {
    size('oc-context-menu', 'offsetWidth', 220)
    size('oc-context-menu', 'offsetHeight', 300)
    const w = mount(OcContextMenu, { props: { items: [{ label: 'Reload' }] }, slots: { default: () => 'Right-click here' }, attachTo: document.body })
    await tick()
    const area = document.querySelector('.oc-context-area') as HTMLElement
    const menu = document.querySelector('.oc-context-menu') as HTMLElement
    area.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: window.innerWidth - 50, clientY: window.innerHeight - 40 }))
    expect(menu.style.getPropertyValue('--oc-context-x')).toBe(`${window.innerWidth - 50 - 220}px`)
    expect(menu.style.getPropertyValue('--oc-context-y')).toBe(`${window.innerHeight - 40 - 300}px`)
    area.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 100, clientY: 80 }))
    expect(menu.style.getPropertyValue('--oc-context-x')).toBe('100px')
    expect(menu.style.getPropertyValue('--oc-context-y')).toBe('80px')
    w.unmount()
  })
})
