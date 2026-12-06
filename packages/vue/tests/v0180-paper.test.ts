// File: packages/vue/tests/v0180-paper.test.ts
// Map: a table, a badge and a link inside OcPaper -> all inside the .oc-paper element (the light color scope of the CSS, 0.18.0)

import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { mount } from '@vue/test-utils'
import OcPaper from '../src/components/OcPaper.vue'
import OcTable from '../src/components/OcTable.vue'
import OcBadge from '../src/components/OcBadge.vue'

describe('OcPaper as a light color scope (0.18.0)', () => {
  it('puts a table, a badge and a link inside .oc-paper', () => {
    const w = mount(OcPaper, {
      props: { sheet: true, tone: 'bright', smooth: true },
      slots: {
        default: () => [
          h('a', { class: 'oc-link', href: '#' }, 'INV-0001'),
          h(OcBadge, { variant: 'success' }, () => 'Paid'),
          h(OcTable, { layout: 'auto' }, () => h('tbody', h('tr', h('td', 'Product 1')))),
        ],
      },
    })
    expect(w.classes()).toEqual(['oc-paper', 'oc-paper--bright', 'oc-paper--sheet', 'oc-paper--smooth'])
    for (const sel of ['.oc-table-wrap > table.oc-table.oc-table--auto', '.oc-badge.oc-badge--success', 'a.oc-link']) {
      expect(w.find(sel).exists()).toBe(true)
      expect(w.find(sel).element.closest('.oc-paper')).toBe(w.element)
    }
  })
})
