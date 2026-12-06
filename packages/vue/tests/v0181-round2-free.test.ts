// File: packages/vue/tests/v0181-round2-free.test.ts
// Map: OcCookieConsent policyHref (safeHref: six javascript: spellings -> no paragraph, no script URL; a safe href links)
//      -> OcBlockRouteSteps without steps (no crash, empty list with "No steps yet.")
// Regression (0.18.1, second round): OcCookieConsent wrote policyHref straight into the link and OcBlockRouteSteps
// required steps (props.steps.filter of undefined without it).
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { OcBlockRouteSteps, OcCookieConsent } from '../src'

const BAD = ['javascript:alert(1)', ' JaVaScRiPt:alert(1)', '\tjavascript:x', '&#106;avascript:x', '&#106avascript:x', 'java\nscript:x']

describe('OcCookieConsent policyHref', () => {
  it('a script URL in any spelling gives no link and no paragraph', () => {
    for (const bad of BAD) {
      const w = mount(OcCookieConsent, { props: { policyHref: bad, manual: true } })
      expect(w.html(), JSON.stringify(bad)).not.toMatch(/java\s*script|avascript/i)
      expect(w.find('.oc-cookie-consent__text').exists()).toBe(false)
      w.unmount()
    }
  })
  it('a safe href links', () => {
    const w = mount(OcCookieConsent, { props: { policyHref: '/cookies', manual: true } })
    expect(w.find('.oc-cookie-consent__text a').attributes('href')).toBe('/cookies')
  })
})

describe('OcBlockRouteSteps without steps', () => {
  it('renders an empty list with "No steps yet." (also with null)', () => {
    for (const steps of [undefined, null]) {
      const w = mount(OcBlockRouteSteps, { props: { title: 'Route 1', ...(steps === null ? { steps: null } : {}) } })
      expect(w.findAll('.oc-block-route-steps-item')).toHaveLength(0)
      expect(w.find('.oc-block-route-steps-empty').text()).toBe('No steps yet.')
    }
  })
})

// 0.18.1 round 2: the free safeHref follows the same rule as Href::safe and the Pro helper
import { safeHref as freeSafeHref } from '../src/href'
describe('safeHref (free Vue): same rule as Href::safe', () => {
  it('refuses entity spellings without a semicolon, a short hex and a value escaped once already', () => {
    for (const bad of ['javascript:x', ' JaVaScRiPt:x', '\tjavascript:x', '&#106;avascript:x', '&#106avascript:x', '&#x6Aavascript:x', '&#0000106avascript:x', '&amp;#106;avascript:x', 'java\nscript:x', 'vbscript:x', 'data:text/html,x']) {
      expect(freeSafeHref(bad), bad).toBeUndefined()
    }
    for (const ok of ['/a', 'https://example.test/', '#id', 'mailto:info@company1.example', 'tel:+3200000000', '?q=1']) {
      expect(freeSafeHref(ok)).toBe(ok)
    }
  })
})
