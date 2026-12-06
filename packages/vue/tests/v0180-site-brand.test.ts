// File: packages/vue/tests/v0180-site-brand.test.ts
// Regression (0.18.0 bug scan): OcBlockSiteHeader rendered an empty logo link without a brand slot (no accessible name).
// The link only renders with the brand slot (or brandMark); the footer already showed nothing.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import OcBlockSiteHeader from '../src/blocks/OcBlockSiteHeader.vue'
import OcBlockSiteFooter from '../src/blocks/OcBlockSiteFooter.vue'

describe('site header and footer without brand', () => {
  it('no empty logo link', () => {
    expect(mount(OcBlockSiteHeader).find('.oc-site-header__brand').exists()).toBe(false)
    expect(mount(OcBlockSiteFooter, { props: { about: 'About us' } }).find('.oc-site-header__brand').exists()).toBe(false)
    expect(mount(OcBlockSiteFooter, { props: { variant: 'center', about: 'About us' } }).find('.oc-site-header__brand').exists()).toBe(false)
  })

  it('the link is there with a brand slot', () => {
    const w = mount(OcBlockSiteHeader, { slots: { brand: 'Company 1' } })
    expect(w.find('.oc-site-header__brand').text()).toBe('Company 1')
  })
})
