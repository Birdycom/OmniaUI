// File: packages/vue/tests/v0181-round3-price.test.ts
// Map: OcPrice with NaN, Infinity, -0.004, a bad locale or currency -> no "NaN", no "∞", no minus, no crash
// Regression (0.18.1, third round): OcPrice showed "€ NaN" for NaN, "€ ∞" for Infinity and "-€ 0,00" for -0.004, and threw a
// RangeError for a locale or currency Intl does not accept ("nl_BE", "xx_", "nope").
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { OcPrice } from '../src'

const amount = (props: Record<string, unknown>) => mount(OcPrice, { props: props as never }).find('.oc-price__amount').text()

describe('OcPrice', () => {
  it('NaN, Infinity and -0.004 show 0,00 without NaN, ∞ or a minus sign', () => {
    for (const bad of [NaN, Infinity, -Infinity, -0.004]) {
      const w = mount(OcPrice, { props: { amount: bad, old: bad } })
      expect(w.text(), String(bad)).not.toMatch(/NaN|∞|-|−/)
      expect(w.find('.oc-price__amount').text()).toContain('0,00')
      w.unmount()
    }
  })
  it('a bad locale or currency falls back to en / EUR; nl_BE works as nl-BE', () => {
    expect(amount({ amount: 12.5, locale: 'nl_BE' })).toBe(amount({ amount: 12.5, locale: 'nl-BE' }))
    for (const locale of ['xx_', 'de@calendar=hebrew', '../../x', 'x'.repeat(300), 'C', '']) expect(amount({ amount: 12.5, locale })).toBe('€12.50')
    for (const currency of ['nope', '', 'E']) expect(amount({ amount: 12.5, currency })).toContain('12,50')
    expect(amount({ amount: 'On request' })).toBe('On request')
  })
})
