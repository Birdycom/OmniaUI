// File: packages/vue/tests/v0181-round3-calendar.test.ts
// Map: OcCalendar / OcDatePicker with v-model "" and locale nl_BE (works as nl-BE) -> bad locales (no crash, English)
//      -> bad dates (v-model, today, month, min, max, range ignored)
// Regression (0.18.1, third round): the Vue calendar passed locale and dates straight to Intl and monthGrid, so
// locale "nl_BE" or "de@calendar=hebrew" threw a RangeError and month "abc" drew a grid of NaN days.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { OcCalendar, OcDatePicker } from '../src'

const BAD_LOCALES = ['', 'xx_', 'de@calendar=hebrew', '../../x', 'x'.repeat(300), 'C']
const BAD_DATES = ['', 'abc', '2026-13-45', '2026-02-30', '2026-1-5']

describe('OcCalendar: v-model "" and locale nl_BE', () => {
  it('nl_BE works as nl-BE and an empty v-model is no pick', () => {
    const w = mount(OcCalendar, { props: { modelValue: '', month: '2026-10', today: '2026-10-14', locale: 'nl_BE' } })
    expect(w.find('.oc-calendar-title').text()).toBe('oktober 2026')
    expect(w.find('[aria-selected="true"]').exists()).toBe(false)
    expect(w.find('.oc-calendar-day--today').attributes('data-date')).toBe('2026-10-14')
  })
  it('a bad locale falls back to English without a crash', () => {
    for (const locale of BAD_LOCALES) {
      const w = mount(OcCalendar, { props: { month: '2026-10', locale } })
      expect(w.find('.oc-calendar-title').text(), JSON.stringify(locale.slice(0, 20))).toBe('October 2026')
      w.unmount()
    }
  })
})

describe('OcCalendar: bad dates are ignored', () => {
  it('v-model, today, month, min, max and range that are no real date give a normal month and no NaN', () => {
    for (const bad of BAD_DATES) {
      const w = mount(OcCalendar, { props: { modelValue: bad, today: bad, month: bad, min: bad, max: bad } })
      expect(w.html(), bad).not.toMatch(/NaN|Invalid/)
      expect(w.findAll('button.oc-calendar-day')).toHaveLength(42)
      expect(w.find('[aria-selected="true"]').exists()).toBe(false)
      expect(w.find('button.oc-calendar-day[disabled]').exists()).toBe(false)
      expect(w.find('.oc-calendar-day--today').exists()).toBe(true)
      w.unmount()
      const r = mount(OcCalendar, { props: { mode: 'range', range: { start: bad, end: '2026-10-20' }, month: '2026-10' } })
      expect(r.find('[aria-selected="true"]').exists()).toBe(false)
      expect(r.find('.oc-calendar-day--range-middle').exists()).toBe(false)
      r.unmount()
    }
  })
})

describe('OcDatePicker: v-model "" and bad locales', () => {
  it('v-model "" shows the placeholder, nl_BE writes Dutch', () => {
    const empty = mount(OcDatePicker, { props: { modelValue: '', locale: 'nl_BE', name: 'date' } })
    expect(empty.find('.oc-date-picker-trigger').text()).toContain('Pick a date')
    expect(empty.find('.oc-date-picker-trigger').attributes('data-empty')).toBe('')
    expect((empty.find('input[name="date"]').element as HTMLInputElement).value).toBe('')
    empty.unmount()
    const nl = mount(OcDatePicker, { props: { modelValue: '2026-10-16', locale: 'nl_BE' } })
    expect(nl.find('.oc-date-picker-trigger').text()).toContain('16 oktober 2026')
    nl.unmount()
  })
  it('a bad locale or bad v-model never throws', () => {
    for (const locale of BAD_LOCALES) {
      const w = mount(OcDatePicker, { props: { modelValue: '2026-10-16', locale } })
      expect(w.find('.oc-date-picker-trigger').text()).toContain('October 16, 2026')
      w.unmount()
    }
    for (const bad of BAD_DATES) {
      const w = mount(OcDatePicker, { props: { modelValue: bad } })
      expect(w.html()).not.toMatch(/NaN|Invalid/)
      w.unmount()
    }
  })
})
