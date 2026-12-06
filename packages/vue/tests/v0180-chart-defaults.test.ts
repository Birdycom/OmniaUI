// File: packages/vue/tests/v0180-chart-defaults.test.ts
// Map: OcChartLine without props (nothing invented) -> own data without labels (no demo months) -> variant spark (no axes, legend)
// Regression 0.18.0: missing props used to fall back to demo text, demo months and demo data; spark drew axes that overflowed a tile.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import OcChartLine from '../src/components/OcChartLine.vue'

const DEMO_TEXT = /Visitors|January|June 2026|\bJan\b|Desktop|Mobile|186|305/

describe('OcChartLine shows only what is passed (0.18.0)', () => {
  it('renders no demo title, labels, legend or data without props', () => {
    const w = mount(OcChartLine)
    expect(w.text()).not.toMatch(DEMO_TEXT)
    expect(w.html()).not.toMatch(/aria-label="Visitors/)
    for (const sel of ['.oc-chart-line__head', '.oc-chart-line__y', '.oc-chart-line__x', '.oc-chart-legend', '.oc-chart-line__cols']) expect(w.find(sel).exists()).toBe(false)
    expect(w.findAll('.oc-chart-line__series')).toHaveLength(0)
  })

  it('own data without labels gets no demo months, no tooltip heading and no aria-label on the list', () => {
    const w = mount(OcChartLine, { props: { series: [{ name: 'Orders', values: [3, 5, 4, 8, 6, 7, 9, 2, 4, 6] }] } })
    expect(w.text()).not.toMatch(DEMO_TEXT)
    expect(w.find('.oc-chart-line__x').exists()).toBe(false)
    expect(w.find('.oc-chart-line__tip strong').exists()).toBe(false)
    expect(w.find('.oc-chart-line__cols').attributes('aria-label')).toBeUndefined()
    expect(w.find('.oc-chart-line__col').attributes('aria-label')).toBe('Orders 3')
    expect(w.findAll('.oc-chart-line__col')).toHaveLength(10)
    expect(w.find('.oc-chart-legend').text()).toBe('Orders')
  })

  it('variant spark draws no axes, axis labels or legend, even when labels are given', () => {
    const w = mount(OcChartLine, { props: {
      variant: 'spark', sub: 'Weekly sign-ups', value: '74', series: [{ name: 'Sign-ups', values: [42, 48, 45, 51] }],
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], xLabels: ['W1', 'W2', 'W3', 'W4'],
    } })
    expect(w.classes()).toContain('oc-chart-line--spark')
    for (const sel of ['.oc-chart-line__y', '.oc-chart-line__x', '.oc-chart-legend', '.oc-chart-line__title']) expect(w.find(sel).exists()).toBe(false)
    expect(w.find('.oc-chart-line__tip strong').text()).toBe('Week 1')
  })
})
