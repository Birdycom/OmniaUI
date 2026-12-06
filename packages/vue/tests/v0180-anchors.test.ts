// File: packages/vue/tests/v0180-anchors.test.ts
// Map: OcRating max as a class (3 to 10) or data -> OcCombobox portal placed by CSS anchor positioning (no style) or
//      measured (fallback) -> compound OcPopover opened with showPopover({ source }), no anchor name in a style

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref } from 'vue'
import OcRating from '../src/components/OcRating.vue'
import OcCombobox from '../src/components/OcCombobox.vue'
import OcPopover from '../src/components/OcPopover.vue'
import OcPopoverTrigger from '../src/components/OcPopoverTrigger.vue'
import OcPopoverContent from '../src/components/OcPopoverContent.vue'
import OcPopoverAnchor from '../src/components/OcPopoverAnchor.vue'

// jsdom has no popover API: a stand-in that records the source of every open.
const realMatches = Element.prototype.matches
let sources: (Element | undefined)[] = []
beforeEach(() => {
  sources = []
  const el = HTMLElement.prototype as unknown as Record<string, unknown>
  // like a browser, a toggle event follows every open and close (synchronous here)
  const toggled = (target: HTMLElement, newState: string) => target.dispatchEvent(Object.assign(new Event('toggle'), { newState }))
  el.showPopover = function (this: HTMLElement, o?: { source?: Element }) { sources.push(o?.source); this.dataset.testOpen = '1'; toggled(this, 'open') }
  el.hidePopover = function (this: HTMLElement) { delete this.dataset.testOpen; toggled(this, 'closed') }
  Element.prototype.matches = function (this: Element, sel: string) {
    if (sel === ':popover-open') return (this as HTMLElement).dataset?.testOpen === '1'
    return realMatches.call(this, sel)
  }
})
afterEach(() => {
  const el = HTMLElement.prototype as unknown as Record<string, unknown>
  delete el.showPopover
  delete el.hidePopover
  Element.prototype.matches = realMatches
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})
/** A browser with the whole anchor positioning set (or, with false, one without any). */
const anchors = (on: boolean) => vi.stubGlobal('CSS', { supports: () => on, escape: (v: string) => v })
const tick = async () => { await nextTick(); await nextTick() }

describe('OcRating: the number of stars (0.18.0)', () => {
  it('3 to 10 is a class, 5 needs nothing, another number stays data', () => {
    const three = mount(OcRating, { props: { value: 2, max: 3 } }).element as HTMLElement
    const five = mount(OcRating, { props: { value: 4 } }).element as HTMLElement
    const ten = mount(OcRating, { props: { value: 7.5, max: 10 } }).element as HTMLElement
    const twelve = mount(OcRating, { props: { value: 9, max: 12 } }).element as HTMLElement
    expect(three.className).toBe('oc-rating oc-rating--max-3')
    expect(three.style.getPropertyValue('--oc-rating-max')).toBe('')
    expect(three.style.getPropertyValue('--oc-rating')).toBe('2')
    expect(five.className).toBe('oc-rating')
    expect(five.style.getPropertyValue('--oc-rating-max')).toBe('')
    expect(ten.classList.contains('oc-rating--max-10')).toBe(true)
    expect(twelve.className).toBe('oc-rating')
    expect(twelve.style.getPropertyValue('--oc-rating-max')).toBe('12')
    expect(three.getAttribute('aria-label')).toBe('2 out of 3')
  })
})

describe('OcCombobox portal and CSS anchor positioning (0.18.0)', () => {
  const options = [{ value: '1', label: 'Customer 1' }, { value: '2', label: 'Customer 2' }]
  it('with anchor positioning the list gets no style at all', async () => {
    anchors(true)
    const w = mount(OcCombobox, { props: { options, portal: true }, attachTo: document.body })
    await tick()
    await w.find('input[role=combobox]').trigger('focus')
    await w.find('input[role=combobox]').trigger('click')
    await tick()
    const list = w.element.querySelector('.oc-combobox-list--portal') as HTMLElement
    expect(list.getAttribute('popover')).toBe('manual')
    expect(list.dataset.testOpen).toBe('1')
    expect(list.getAttribute('style')).toBeNull()
    w.unmount()
  })
  it('without it the place is measured (fallback)', async () => {
    anchors(false)
    const w = mount(OcCombobox, { props: { options, portal: true }, attachTo: document.body })
    await tick()
    await w.find('input[role=combobox]').trigger('focus')
    await w.find('input[role=combobox]').trigger('click')
    await tick()
    const list = w.element.querySelector('.oc-combobox-list--portal') as HTMLElement
    expect(list.style.getPropertyValue('--oc-portal-top')).toMatch(/px$/)
    w.unmount()
  })
})

describe('compound OcPopover opens from its trigger or OcPopoverAnchor (0.18.0)', () => {
  const Host = defineComponent({
    props: { withAnchor: Boolean, asChild: Boolean },
    setup(props) {
      const open = ref(false)
      return () => [
        h('button', { type: 'button', class: 'outside', onClick: () => { open.value = !open.value } }, 'Outside'),
        h(OcPopover, { open: open.value, 'onUpdate:open': (v: boolean | undefined) => { open.value = !!v } }, () => [
          props.withAnchor ? h(OcPopoverAnchor, null, () => 'Row 1') : null,
          props.asChild ? h(OcPopoverTrigger, { asChild: true }, () => h('button', { type: 'button', class: 'own' }, 'Own')) : h(OcPopoverTrigger, null, () => 'Details'),
          h(OcPopoverContent, { side: 'right', sideOffset: 8, matchTriggerWidth: true }, () => 'Body'),
        ]),
      ]
    },
  })

  it('a controlled open passes the trigger as source; CSS places it, no style but the offset', async () => {
    anchors(true)
    const w = mount(Host, { attachTo: document.body })
    await tick()
    await w.find('.outside').trigger('click')
    await tick()
    const trigger = w.find('[popovertarget]').element
    const panel = w.find('.oc-popover').element as HTMLElement
    expect(panel.dataset.testOpen).toBe('1')
    expect(sources).toEqual([trigger])
    expect(panel.style.getPropertyValue('--oc-popover-offset')).toBe('8px')
    expect(panel.style.top).toBe('')
    expect(panel.style.width).toBe('')
    expect(panel.getAttribute('style')).not.toMatch(/anchor/)
    w.unmount()
  })

  it('with an OcPopoverAnchor the trigger opens from the anchor and closes again', async () => {
    anchors(true)
    const w = mount(Host, { props: { withAnchor: true }, attachTo: document.body })
    await tick()
    const trigger = w.find('[popovertarget]').element as HTMLElement
    const anchor = w.find('[data-oc-popover-anchor]').element as HTMLElement
    expect(anchor.getAttribute('style')).toBeNull()
    const click = new MouseEvent('click', { bubbles: true, cancelable: true })
    trigger.dispatchEvent(click)
    await tick()
    expect(click.defaultPrevented).toBe(true)
    const panel = w.find('.oc-popover').element as HTMLElement
    expect(panel.dataset.testOpen).toBe('1')
    expect(sources).toEqual([anchor])
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await tick()
    expect(panel.dataset.testOpen).toBeUndefined()
    w.unmount()
  })

  it('without an OcPopoverAnchor the click opens from the trigger (source), also after an open without one', async () => {
    anchors(true)
    const w = mount(Host, { attachTo: document.body })
    await tick()
    const trigger = w.find('[popovertarget]').element as HTMLElement
    const panel = w.find('.oc-popover').element as HTMLElement
    panel.showPopover()
    panel.hidePopover()
    sources = []
    const click = new MouseEvent('click', { bubbles: true, cancelable: true })
    trigger.dispatchEvent(click)
    await tick()
    expect(click.defaultPrevented).toBe(true)
    expect(panel.dataset.testOpen).toBe('1')
    expect(sources).toEqual([trigger])
    trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await tick()
    expect(panel.dataset.testOpen).toBeUndefined()
    w.unmount()
  })

  it('a browser that ignores the source (or has no anchor positioning) gets the measured place', async () => {
    anchors(false)
    ;(HTMLElement.prototype as unknown as Record<string, unknown>).showPopover = function (this: HTMLElement) { this.dataset.testOpen = '1' }
    const w = mount(Host, { attachTo: document.body })
    await tick()
    await w.find('.outside').trigger('click')
    await tick()
    const panel = w.find('.oc-popover').element as HTMLElement
    expect(panel.style.top).toMatch(/px$/)
    expect(panel.style.left).toMatch(/px$/)
    expect(panel.style.width).toMatch(/px$/)
    w.unmount()
  })

  it('an as-child trigger (no ref of its own) is still the source', async () => {
    anchors(true)
    const w = mount(Host, { props: { asChild: true }, attachTo: document.body })
    await tick()
    await w.find('.outside').trigger('click')
    await tick()
    expect(sources).toEqual([w.find('button.own').element])
    w.unmount()
  })
})
