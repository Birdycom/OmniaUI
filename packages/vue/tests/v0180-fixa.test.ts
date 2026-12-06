// File: packages/vue/tests/v0180-fixa.test.ts
// Map: regression tests of the 0.18.0 fix round (part A): OcSortableList (ordered switch, duplicate values) -> OcTimeInput
//      slots (arrows keep the panel open) -> OcDecimalInput (integer paste, strict parse) -> OcPhoneInput (trunk 0, dial
//      paste, caret, shown text) -> later fixes
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref } from 'vue'
import OcSortableList from '../src/components/OcSortableList.vue'
import OcTimeInput from '../src/components/OcTimeInput.vue'
import OcDecimalInput from '../src/components/OcDecimalInput.vue'
import OcPhoneInput from '../src/components/OcPhoneInput.vue'

const ids = (root: Element) => [...root.querySelectorAll('li.oc-sortable-item')].map((li) => li.getAttribute('data-id'))

describe('A7/A8 OcSortableList', () => {
  it('A7 keeps working after `ordered` switches ul <-> ol', async () => {
    const items = ref(['a', 'b', 'c'])
    const ordered = ref(false)
    const Host = defineComponent({
      setup: () => () => h(OcSortableList, { items: items.value, ordered: ordered.value, arrows: true, 'onUpdate:items': (v: unknown) => { items.value = v as string[] } }),
    })
    const w = mount(Host, { attachTo: document.body })
    ordered.value = true
    await nextTick()
    await nextTick()
    expect(w.find('ol.oc-sortable-list').exists()).toBe(true)
    ;(w.element.querySelector('[data-id="c"] [data-oc-move="up"]') as HTMLButtonElement).click()
    await nextTick()
    expect(ids(w.element.parentElement!)).toEqual(['a', 'c', 'b'])
    w.unmount()
  })

  it('A8 the same value twice: unique keys and the grabbed row moves to the end', async () => {
    const items = ref(['x', 'y', 'x'])
    const Host = defineComponent({
      setup: () => () => h(OcSortableList, { items: items.value, 'onUpdate:items': (v: unknown) => { items.value = v as string[] } }),
    })
    const w = mount(Host, { attachTo: document.body })
    expect(ids(w.element.parentElement!)).toEqual(['x', 'y', 'x~2'])
    const grip = w.element.querySelector('[data-id="x"] .oc-sortable-row-grip') as HTMLButtonElement
    grip.focus()
    const key = async (k: string) => {
      ;(document.activeElement as HTMLElement).dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }))
      await nextTick()
    }
    await key(' ')
    await key('ArrowDown')
    await key('ArrowDown')
    expect(items.value).toEqual(['y', 'x', 'x'])
    expect(ids(w.element.parentElement!)).toEqual(['y', 'x~2', 'x'])
    w.unmount()
  })
})

describe('A3 OcTimeInput slots popover', () => {
  it('an arrow-key change fills the field but keeps the panel open; Enter picks and closes', async () => {
    const w = mount(OcTimeInput, { props: { slotsPopover: true, slots: ['09:00', '09:30'], modelValue: '' } })
    const panel = w.find('[popover]').element as HTMLElement
    const hide = vi.fn()
    Object.assign(panel, { hidePopover: hide, matches: (s: string) => s === ':popover-open' })
    const [a, b] = w.findAll('input[type="radio"]')
    await b.trigger('change')
    await b.trigger('click')
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual(['09:30'])
    expect(hide).not.toHaveBeenCalled()
    await a.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual(['09:00'])
    expect(hide).toHaveBeenCalledTimes(1)
    await w.find('.oc-time-slots').trigger('pointerdown')
    await b.trigger('click')
    expect(hide).toHaveBeenCalledTimes(2)
  })
})

describe('A5/A14 OcDecimalInput', () => {
  it('integer: a pasted 12,50 is 12, not 1250; 0x10 and 1e3 are not numbers', async () => {
    const w = mount(OcDecimalInput, { props: { integer: true, modelValue: null } })
    await w.find('input').setValue('12,50')
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual([12])
    expect((w.find('input').element as HTMLInputElement).value).toBe('12')
    const d = mount(OcDecimalInput, { props: { modelValue: 5, locale: 'en-US', 'onUpdate:modelValue': (v: unknown) => d.setProps({ modelValue: v as number | null }) } })
    await d.find('input').setValue('0x10')
    expect(d.emitted('update:modelValue')!.at(-1)).toEqual([null])
    await d.find('input').setValue('7')
    await d.find('input').setValue('1e3')
    expect(d.emitted('update:modelValue')!.at(-1)).toEqual([null])
  })
})

describe('A6 OcPhoneInput', () => {
  it('drops the trunk 0 and a pasted dial code; another listed country is picked', async () => {
    const w = mount(OcPhoneInput, { props: { modelValue: '' } })
    const input = w.find('input')
    await input.setValue('0470 12 34 56')
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual(['+32470123456'])
    await input.setValue('+32 470 12 34 57')
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual(['+32470123457'])
    await input.setValue('+31 6 12 34 56 78')
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual(['+31612345678'])
    expect(w.emitted('update:dial')!.at(-1)).toEqual(['+31'])
  })
  it('a letter or a Backspace on a space never stays in the field; the caret stays behind the same digit', async () => {
    const w = mount(OcPhoneInput, { props: { modelValue: '+32470123456', 'onUpdate:modelValue': (v: unknown) => w.setProps({ modelValue: v as string }) }, attachTo: document.body })
    const el = w.find('input').element as HTMLInputElement
    el.focus()
    el.value = '470 12a 34 56'
    el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText' }))
    await nextTick()
    expect(el.value).toBe('470 12 34 56')
    el.value = '470 1234 56'
    el.setSelectionRange(6, 6)
    el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'deleteContentBackward' }))
    await nextTick()
    expect(el.value).toBe('470 13 45 6')
    expect(el.selectionStart).toBe(5)
    w.unmount()
  })
})

import OcSaveStatus from '../src/components/OcSaveStatus.vue'
import OcCommand from '../src/components/OcCommand.vue'
import OcSplitBar from '../src/components/OcSplitBar.vue'
import OcTabs from '../src/components/OcTabs.vue'
import OcChartLine from '../src/components/OcChartLine.vue'
import OcCombobox from '../src/components/OcCombobox.vue'
import OcModeBadge from '../src/components/OcModeBadge.vue'
import OcOtpInput from '../src/components/OcOtpInput.vue'
import OcPopover from '../src/components/OcPopover.vue'
import OcPopoverTrigger from '../src/components/OcPopoverTrigger.vue'
import OcPopoverContent from '../src/components/OcPopoverContent.vue'

describe('A9 / A13 OcSaveStatus', () => {
  it('an unreadable savedAt shows no time instead of throwing; compact uses an Omnia tooltip', () => {
    expect(() => mount(OcSaveStatus, { props: { state: 'saved', savedAt: 'later' } })).not.toThrow()
    const c = mount(OcSaveStatus, { props: { state: 'saved', compact: true }, attrs: { id: 'st' } })
    expect(c.classes()).toContain('oc-tooltip')
    expect(c.attributes('data-tooltip')).toBe('Saved')
    expect(c.attributes('title')).toBeUndefined()
    expect(c.attributes('id')).toBe('st')
  })
})

describe('A10 OcCommand', () => {
  it('two rows with the same label render both, one active', () => {
    const w = mount(OcCommand, { props: { items: [{ label: 'Open', group: 'A' }, { label: 'Open', group: 'B' }] } })
    expect(w.findAll('.oc-command-item')).toHaveLength(2)
    expect(w.findAll('[aria-selected="true"]')).toHaveLength(1)
  })
})

describe('A11 / A13 OcSplitBar', () => {
  it('parts above max against their sum, a negative part counts as 0, tooltips instead of title', () => {
    const w = mount(OcSplitBar, { props: { legend: true, max: 10, segments: [{ value: 8, label: 'Done' }, { value: 4, label: 'Late' }, { value: -3, label: 'Lost' }] } })
    const segs = w.findAll('.oc-progress-segment')
    expect(segs.map((s) => (s.element as HTMLElement).style.getPropertyValue('--oc-progress-value'))).toEqual(['66.67%', '33.33%', '0%'])
    expect(segs[2].attributes('data-tooltip')).toBe('Lost: 0')
    expect(segs[2].attributes('title')).toBeUndefined()
    expect(w.findAll('.oc-progress-legend li')[2].text()).toBe('Lost 0')
  })
})

describe('A41 / A12 OcTabs radio', () => {
  it('with v-model the chosen panel is checked at the start', () => {
    const w = mount(OcTabs, { props: { modelValue: 'b', tabs: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] } })
    const radios = w.findAll('input[type="radio"]')
    expect((radios[1].element as HTMLInputElement).checked).toBe(true)
    expect((radios[0].element as HTMLInputElement).checked).toBe(false)
  })
  it('without v-model the first tab is checked; a change updates the model', async () => {
    const w = mount(OcTabs, { props: { tabs: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] } })
    const radios = w.findAll('input[type="radio"]')
    expect((radios[0].element as HTMLInputElement).checked).toBe(true)
    await radios[1].trigger('change')
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual(['b'])
  })
})

describe('A19 / A20 / A21 / A48 OcChartLine', () => {
  it('gaps leave no undefined / NaN; 0 in the head is shown; axis without noise; negatives inside', () => {
    const w = mount(OcChartLine, { props: { title: 0, value: 0, labels: ['Jan', 'Feb', 'Mar'], series: [{ name: 'A', values: [0.1, 0.2, 0.3] }, { name: 'B', values: [-0.2, null] }] } })
    expect(w.html()).not.toMatch(/undefined|NaN/)
    expect(w.find('.oc-chart-line__title').text()).toBe('0')
    expect(w.find('.oc-chart-line__value').text()).toBe('0')
    expect(w.find('.oc-chart-line__y').text()).not.toMatch(/0000000/)
    expect(w.findAll('.oc-chart-line__col')[2].attributes('aria-label')).toBe('Mar: A 0.3')
    const ys = w.findAll('.oc-chart-line__dot').filter((d) => d.attributes('hidden') === undefined).map((d) => parseFloat((d.element as HTMLElement).style.getPropertyValue('--y')))
    expect(ys.every((y) => y >= 0 && y <= 100)).toBe(true)
  })
})

describe('A26 OcCombobox', () => {
  it('1 and "1" are two rows with their own id', async () => {
    const w = mount(OcCombobox, { props: { options: [{ value: 1, label: 'One (number)' }, { value: '1', label: 'One (text)' }] }, attachTo: document.body })
    await w.find('input').trigger('focus')
    const ids = w.findAll('.oc-combobox-option').map((o) => o.attributes('id'))
    expect(new Set(ids).size).toBe(ids.length)
    w.unmount()
  })
})

describe('A34 OcModeBadge', () => {
  it('an unknown mode shows its own name', () => {
    expect(mount(OcModeBadge, { props: { mode: 'demo' as 'test' } }).text()).toBe('demo')
    expect(mount(OcModeBadge, { props: { mode: 'test' } }).text()).toBe('Test')
  })
})

describe('A42 OcOtpInput', () => {
  it('a numeric code takes digits only', async () => {
    const w = mount(OcOtpInput, { props: { modelValue: '' } })
    await w.find('input').setValue('12ab34')
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual(['1234'])
    expect((w.find('input').element as HTMLInputElement).value).toBe('1234')
  })
})

describe('A43 OcPopoverContent id', () => {
  it('an id of your own on the panel: the trigger points to it', async () => {
    const Host = defineComponent({ setup: () => () => h(OcPopover, null, () => [h(OcPopoverTrigger, null, () => 'Open'), h(OcPopoverContent, { id: 'team-info' }, () => 'Team 1')]) })
    const w = mount(Host, { attachTo: document.body })
    await nextTick()
    expect(w.find('.oc-popover').attributes('id')).toBe('team-info')
    expect(w.find('button').attributes('popovertarget')).toBe('team-info')
    expect(w.find('button').attributes('aria-controls')).toBe('team-info')
    w.unmount()
  })
})
