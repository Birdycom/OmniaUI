// File: packages/vue/tests/v0181-round7-plain-text.test.ts
// Map: OcPrice discount / note / alt and OcStock note with NaN, Infinity, -Infinity, 1e20, true and an array -> nothing
//      or a capped number
// Regression (0.18.1): the same input crashed the Blade stock and price; Vue showed "NaN", "Infinity", "1e+20" or JSON.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { OcPrice, OcStock } from '../src'

const BAD: unknown[] = [NaN, Infinity, -Infinity, 1e20, true, ['x']]
const DIRTY = /NaN|Infinity|e\+\d|true|\[/

describe('plain text props that may be numbers (Vue)', () => {
  it.each(BAD)('OcPrice and OcStock with %s', (bad) => {
    const p = mount(OcPrice, { props: { amount: 10, discount: bad, note: bad, alt: bad } as never })
    const s = mount(OcStock, { props: { level: 'low', note: bad } as never, slots: { default: 'In stock' } })
    expect(p.html() + s.html()).not.toMatch(DIRTY)
    if (bad !== 1e20) {
      expect(p.find('.oc-badge').exists()).toBe(false)
      expect(s.find('.oc-stock__note').exists()).toBe(false)
    } else {
      expect(s.find('.oc-stock__note').text()).toContain('999999')
    }
  })
})
