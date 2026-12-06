// File: packages/vue/tests/v0181-round5-rating.test.ts
// Map: OcRating with NaN, Infinity, -Infinity, 1e20 and a bad max -> --oc-rating and the label stay finite numbers
// Regression (0.18.1, fifth round): <OcRating :value="NaN" /> wrote --oc-rating: NaN and "NaN out of 5". Same rule as
// the React Rating and the Blade rating (Money::rating): 0 stars, max 5.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { OcRating } from '../src'

const star = (props: Record<string, unknown>) => {
  const w = mount(OcRating, { props: props as never })
  const el = w.find('.oc-rating').element as HTMLElement
  const out = { score: el.style.getPropertyValue('--oc-rating'), label: el.getAttribute('aria-label') ?? '' }
  w.unmount()
  return out
}

describe('OcRating with bad numbers', () => {
  it('NaN, Infinity and -Infinity are 0 stars', () => {
    for (const bad of [NaN, Infinity, -Infinity, '4']) {
      const r = star({ value: bad })
      expect(r.score, String(bad)).toBe('0')
      expect(r.label, String(bad)).toBe('0 out of 5')
    }
  })
  it('1e20 is the maximum, a normal score stays', () => {
    expect(star({ value: 1e20 }).score).toBe('5')
    expect(star({ value: 4.5 }).label).toBe('4.5 out of 5')
  })
  it('a max that is no finite number of 1 or more is 5', () => {
    for (const max of [NaN, Infinity, -Infinity, 0, -3]) {
      const r = star({ value: 3, max })
      expect(r.label, String(max)).toBe('3 out of 5')
    }
  })
})
