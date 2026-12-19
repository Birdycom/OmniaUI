// File: packages/vue/tests/v0192-radial.test.ts
// Map: OcRadial (rings, clamping, legend, center) -> OcChartLine (fade, isolate)
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import OcRadial from '../src/components/OcRadial.vue'
import OcChartLine from '../src/components/OcChartLine.vue'

describe('OcRadial', () => {
  it('draws nothing without rings', () => {
    const w = mount(OcRadial)
    expect(w.find('.oc-radial__svg').exists()).toBe(false)
  })
  it('draws a ring per value on shrinking radii, clamped, at most five', () => {
    const rings = Array.from({ length: 7 }, (_, i) => ({ label: `Resource ${i + 1}`, value: i === 1 ? 250 : 10 * (i + 1) }))
    const w = mount(OcRadial, { props: { rings, center: '10%', caption: 'Resource 1', live: true } })
    expect(w.findAll('.oc-radial__arc').map((a) => a.attributes('r'))).toEqual(['46', '37', '28', '19', '10'])
    expect(w.findAll('.oc-radial__legend li').length).toBe(5)
    expect((w.findAll('.oc-radial__ring')[1].element as HTMLElement).style.getPropertyValue('--oc-radial-value')).toBe('100')
    expect(w.find('figure').classes()).toContain('oc-radial--live')
    expect(w.find('.oc-radial__value').text()).toBe('10%')
  })
})

describe('OcChartLine fade and isolate', () => {
  const series = [{ name: 'Series 1', values: [1, 3, 2] }, { name: 'Series 2', values: [2, 1, 4] }]
  it('adds the fade class', () => {
    expect(mount(OcChartLine, { props: { series, fade: true } }).find('figure').classes()).toContain('oc-chart-line--fade')
  })
  it('isolates a series by a click and shows all again on a second click', async () => {
    const w = mount(OcChartLine, { props: { series, isolate: true } })
    const buttons = w.findAll('.oc-chart-legend button')
    expect(buttons.length).toBe(2)
    await buttons[1].trigger('click')
    expect(w.find('figure').attributes('data-selected')).toBe('2')
    expect(w.emitted('update:selected')![0]).toEqual([1])
    await w.findAll('.oc-chart-legend button')[1].trigger('click')
    expect(w.find('figure').attributes('data-selected')).toBeUndefined()
  })
  it('has a plain legend without isolate', () => {
    expect(mount(OcChartLine, { props: { series } }).find('.oc-chart-legend button').exists()).toBe(false)
  })
})
