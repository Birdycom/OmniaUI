// File: packages/vue/tests/v0181-round6-no-hash.test.ts
// Map: OcNavmenuList, OcTopbar brand, OcBlockFooter links, OcBlockAppHeader nav (also overflow) and the OcBlockSpotlight CTA
//      with a missing or unsafe href -> no href="#", no <a> without href, the label stays (span or button, as Blade)
// Regression (0.18.1, sixth round): these wrote href="#" (or an <a> without href) where Blade writes a span or a button.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { OcBlockAppHeader, OcBlockFooter, OcBlockSpotlight, OcTopbar } from '../src'
import OcNavmenuList from '../src/components/OcNavmenuList.vue'

const BAD = 'javascript:alert(1)'
const check = (html: string, keep: string[]) => {
  expect(html).not.toContain('href="#"')
  expect(html).not.toMatch(/javascript/i)
  expect(html).not.toMatch(/<a(?![^>]*href=)[^>]*>/)
  for (const k of keep) expect(html).toContain(k)
}

describe('no dead links without a safe href', () => {
  it('OcNavmenuList: span for a link, button for a dropdown child', () => {
    const w = mount(OcNavmenuList, { props: { items: [{ label: 'Link 1', href: BAD, current: true }, { label: 'Link 2' }, { label: 'Menu 1', children: [{ label: 'Child 1', href: BAD }, { label: 'Child 2', href: '/two' }] }] } as never })
    check(w.html(), ['Link 1', 'Link 2', 'Child 1'])
    expect(w.find('span.oc-navmenu-link[aria-current="page"]').text()).toBe('Link 1')
    expect(w.find('button.oc-dropdown-item').text()).toBe('Child 1')
  })
  it('OcTopbar: the brand is a span without a safe brandHref', () => {
    const w = mount(OcTopbar, { props: { brand: 'Company 1', brandHref: BAD } as never })
    check(w.html(), ['Company 1'])
    expect(w.find('span.oc-topbar-brand').exists()).toBe(true)
  })
  it('OcTopbar: a link without a safe href is a span (0.19.0)', () => {
    const w = mount(OcTopbar, { props: { brand: 'Company 1', links: [{ label: 'Link 1', href: BAD, current: true }, { label: 'Link 2', href: '' }, { label: 'Link 3', href: '/three' }] } as never })
    check(w.html(), ['Link 1', 'Link 2'])
    expect(w.find('span.oc-navmenu-link[aria-current="page"]').text()).toBe('Link 1')
    expect(w.find('a.oc-navmenu-link[href="/three"]').exists()).toBe(true)
  })
  it('OcBlockFooter: a link without a safe href is text', () => {
    const w = mount(OcBlockFooter, { props: { columns: [{ title: 'Column 1', links: [{ label: 'Link 1', href: BAD }, { label: 'Link 2' }, { label: 'Link 3', href: '/three' }] }] } as never })
    check(w.html(), ['Link 1', 'Link 2'])
    expect(w.find('a[href="/three"]').exists()).toBe(true)
  })
  it('OcBlockAppHeader: nav and More menu without href="#"', () => {
    for (const overflow of [false, true]) {
      const w = mount(OcBlockAppHeader, { props: { title: 'Company 1', overflow, navItems: [{ label: 'Item 1', href: BAD, current: true }, { label: 'Item 2', href: '/two' }] } as never })
      check(w.html(), ['Item 1'])
      w.unmount()
    }
  })
  it('OcBlockSpotlight: the CTA is a button without a safe href', () => {
    for (const ctaHref of [BAD, undefined]) {
      const w = mount(OcBlockSpotlight, { props: { title: 'Product 1', ctaLabel: 'Start', ctaHref } as never })
      check(w.html(), ['Start'])
      expect(w.find('button.oc-btn--gradient').text()).toBe('Start')
      w.unmount()
    }
    expect(mount(OcBlockSpotlight, { props: { title: 'Product 1', ctaLabel: 'Start', ctaHref: '/start' } }).find('a[href="/start"]').exists()).toBe(true)
  })
})
