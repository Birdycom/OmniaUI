// File: packages/vue/tests/v0192-combobox.test.ts
// Map: OcCombobox searchOpen / searchClose -> commitTypedText (typed text taken over on leaving the field)
//      -> a choice keeps the focus in the field
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import OcCombobox from '../src/components/OcCombobox.vue'
import OcCommand from '../src/components/OcCommand.vue'

const options = [{ value: 'a', label: 'Option 1' }, { value: 'b', label: 'Option 2' }]

describe('OcCombobox 0.19.2', () => {
  it('keeps the command results list out of the tab order too', () => {
    const w = mount(OcCommand, { props: { items: [{ label: 'Open contacts', group: 'Suggestions' }] } })
    expect(w.find('[role=listbox]').attributes('tabindex')).toBe('-1')
  })
  it('keeps the list out of the tab order', () => {
    const w = mount(OcCombobox, { props: { options } })
    expect(w.find('[role=listbox]').attributes('tabindex')).toBe('-1')
  })
  it('reports the list opening and closing', async () => {
    const w = mount(OcCombobox, { props: { options } })
    expect(w.emitted('searchOpen')).toBeUndefined()
    await w.find('input').trigger('click')
    expect(w.emitted('searchOpen')).toHaveLength(1)
    await w.find('input').trigger('keydown', { key: 'Escape' })
    expect(w.emitted('searchClose')).toHaveLength(1)
  })
  it('hands over typed text on leaving the field, but not after a choice or without typing', async () => {
    const w = mount(OcCombobox, { props: { options }, attachTo: document.body })
    const input = w.find('input')
    await input.trigger('focus')
    await input.trigger('blur')
    expect(w.emitted('commitTypedText')).toBeUndefined()
    await input.setValue('  Something else ')
    await input.trigger('blur')
    expect(w.emitted('commitTypedText')![0]).toEqual(['Something else'])
    await input.setValue('Option 2')
    await input.trigger('keydown', { key: 'Enter' })
    await input.trigger('blur')
    expect(w.emitted('commitTypedText')).toHaveLength(1)
    w.unmount()
  })
  it('puts the focus back in the field after a choice that moved it to the page', async () => {
    const w = mount(OcCombobox, { props: { options }, attachTo: document.body })
    const input = w.find('input').element as HTMLInputElement
    input.focus()
    await w.find('input').setValue('Option')
    const row = w.find('.oc-combobox-option').element as HTMLElement
    row.tabIndex = -1
    row.focus()
    expect(document.activeElement).toBe(row)
    await w.find('.oc-combobox-option').trigger('click')
    expect(document.activeElement).toBe(input)
    w.unmount()
  })
})
