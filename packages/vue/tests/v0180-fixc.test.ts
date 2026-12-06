// File: packages/vue/tests/v0180-fixc.test.ts
// Map: OcChartLine axisWidth -> OcCardGrid subgrid -> OcToggleField align -> OcDropdown menu pattern (roles, toggle mode
//      keyboard) -> OcBlockAppHeader tooltip instead of a native title (0.18.0 fix round, part C)
import { describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import OcChartLine from '../src/components/OcChartLine.vue'
import OcCardGrid from '../src/components/OcCardGrid.vue'
import OcToggleField from '../src/components/OcToggleField.vue'
import OcDropdown from '../src/components/OcDropdown.vue'
import OcDropdownItem from '../src/components/OcDropdownItem.vue'
import OcDropdownSeparator from '../src/components/OcDropdownSeparator.vue'
import OcDropdownSub from '../src/components/OcDropdownSub.vue'
import OcBlockAppHeader from '../src/blocks/OcBlockAppHeader.vue'
import { axisWidthValue } from '../src/composables/chartLine'

const series = [{ name: 'Orders', values: [40, 65, 52, 74] }]
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms))

describe('OcChartLine axisWidth (0.18.0)', () => {
  it('sets --oc-chart-line-axis-width: a number is pixels, a string a CSS length', () => {
    const a = mount(OcChartLine, { props: { series, axisWidth: 48 } })
    expect((a.element as HTMLElement).style.getPropertyValue('--oc-chart-line-axis-width')).toBe('48px')
    const b = mount(OcChartLine, { props: { series, axisWidth: '3rem' } })
    expect((b.element as HTMLElement).style.getPropertyValue('--oc-chart-line-axis-width')).toBe('3rem')
    const c = mount(OcChartLine, { props: { series } })
    expect(c.element.getAttribute('style')).toBeNull()
  })
  it('ignores a value that is no length', () => {
    expect(axisWidthValue(-1)).toBeUndefined()
    expect(axisWidthValue('3rem; color: red')).toBeUndefined()
    expect(axisWidthValue('-2rem')).toBeUndefined()
    expect(axisWidthValue('40')).toBe('40px')
    const d = mount(OcChartLine, { props: { series, axisWidth: '1rem"' } })
    expect(d.element.getAttribute('style')).toBeNull()
  })
})

describe('OcCardGrid subgrid and OcToggleField align (0.18.0)', () => {
  it('subgrid adds .oc-card-grid--subgrid', () => {
    const w = mount(OcCardGrid, { props: { subgrid: true }, slots: { default: '<div />' } })
    expect(w.classes()).toEqual(['oc-card-grid', 'oc-card-grid--subgrid'])
    expect(mount(OcCardGrid).classes()).toEqual(['oc-card-grid'])
    const t = mount(OcCardGrid, { props: { subgrid: true, tracks: 'auto 1fr' } })
    expect((t.element as HTMLElement).style.getPropertyValue('--oc-card-tracks')).toBe('auto 1fr')
  })
  it('align="start" adds .oc-toggle-field--start', () => {
    const w = mount(OcToggleField, { props: { label: 'Auto backup', description: 'Every night.', card: true, align: 'start' } })
    expect(w.find('label').classes()).toEqual(['oc-toggle-field', 'oc-toggle-field--card', 'oc-toggle-field--start'])
    expect(mount(OcToggleField, { props: { label: 'Auto backup' } }).find('label').classes()).toEqual(['oc-toggle-field'])
  })
})

describe('OcDropdown: WAI-ARIA menu button pattern (0.18.0)', () => {
  it('menu, items, separator and sub-menu get their roles; the default trigger aria-haspopup', () => {
    const w = mount(OcDropdown, {
      props: { label: 'Actions' },
      slots: {
        default: () => [
          h(OcDropdownItem, null, () => 'Edit'),
          h(OcDropdownItem, { checked: true }, () => 'Archived'),
          h(OcDropdownSeparator),
          h(OcDropdownSub, { label: 'Share' }, () => [h(OcDropdownItem, null, () => 'Copy link')]),
        ],
      },
      attachTo: document.body,
    })
    const menu = document.body.querySelector('.oc-dropdown-menu')!
    expect(menu.getAttribute('role')).toBe('menu')
    expect([...menu.querySelectorAll('.oc-dropdown-item')].map((b) => b.getAttribute('role'))).toEqual(['menuitem', 'menuitemcheckbox', 'menuitem', 'menuitem'])
    expect(menu.querySelector('.oc-dropdown-separator')!.getAttribute('role')).toBe('separator')
    expect(menu.querySelector('.oc-dropdown-sub > button')!.getAttribute('aria-expanded')).toBe('false')
    expect(document.body.querySelector('button[popovertarget]')!.getAttribute('aria-haspopup')).toBe('menu')
    w.unmount()
  })

  it('toggle mode: the first item gets the focus on open, arrows go round, Escape closes and focuses the trigger', async () => {
    const w = mount(OcDropdown, {
      props: { label: 'Options', mode: 'toggle' },
      slots: { default: () => [h(OcDropdownItem, null, () => 'Rename'), h(OcDropdownItem, null, () => 'Duplicate'), h(OcDropdownItem, null, () => 'Delete')] },
      attachTo: document.body,
    })
    const trigger = w.find('button[aria-controls]')
    expect(trigger.attributes('aria-haspopup')).toBe('menu')
    ;(trigger.element as HTMLElement).focus()
    trigger.element.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }))
    await nextTick()
    await tick()
    expect(w.find('.oc-dropdown').classes()).toContain('is-open')
    expect(document.activeElement?.textContent).toBe('Rename')
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true }))
    expect(document.activeElement?.textContent).toBe('Delete')
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await nextTick()
    expect(w.find('.oc-dropdown').classes()).not.toContain('is-open')
    expect(document.activeElement).toBe(trigger.element)
    w.unmount()
  })
})

describe('OcBlockAppHeader sidebar toggle (0.18.0)', () => {
  it('an Omnia tooltip (data-tooltip) instead of a native title', () => {
    const w = mount(OcBlockAppHeader, { props: { toggleFor: 'shell-toggle' } })
    const label = w.find('label[for="shell-toggle"]')
    expect(label.attributes('title')).toBeUndefined()
    expect(label.attributes('data-tooltip')).toBe('Toggle sidebar')
    expect(label.classes()).toContain('oc-tooltip')
  })
})
