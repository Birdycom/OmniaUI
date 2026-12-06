// File: packages/vue/tests/v0181-round4-numbers.test.ts
// Map: OcPrice with the text "NaN" / "Infinity", numeric text "4.95", NaN, Infinity, -Infinity, 1e20
// Regression (0.18.1, fourth round): a text price "NaN" showed "NaN" and a numeric text "4.95" stayed unformatted, while
// Blade formats both as an amount (Money::isNumberLike). Other text ("On request") still shows as it is.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { OcPrice } from '../src'

const amount = (props: Record<string, unknown>) => mount(OcPrice, { props: props as never }).find('.oc-price__amount').text()

describe('OcPrice with text and huge numbers', () => {
  it('never renders NaN or Infinity', () => {
    for (const bad of [NaN, Infinity, -Infinity, 'NaN', 'nan', ' Infinity ', '-Infinity', 'INF']) {
      const w = mount(OcPrice, { props: { amount: bad, old: bad } as never })
      expect(w.text(), String(bad)).not.toMatch(/NaN|Infinity|INF|∞/i)
      expect(w.find('.oc-price__amount').text(), String(bad)).toContain('0,00')
      w.unmount()
    }
  })
  it('numeric text formats like a number (as Blade); other text shows as it is', () => {
    expect(amount({ amount: '4.95' })).toBe(amount({ amount: 4.95 }))
    expect(amount({ amount: ' 4.95 ' })).toContain('4,95')
    expect(amount({ amount: '1e20' })).toBe(amount({ amount: 1e20 }))
    expect(amount({ amount: 1e20 })).not.toMatch(/NaN|∞|e\+/i)
    expect(amount({ amount: 'On request' })).toBe('On request')
    expect(amount({ amount: '0x10' })).toBe('0x10')
  })
})
