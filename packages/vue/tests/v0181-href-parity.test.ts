// File: packages/vue/tests/v0181-href-parity.test.ts
// Map: OcDataTable row link -> OcBlockSidebar01 (no "#" any more) -> site header / footer -> app header, team list,
//      profile tabs -> auth block (logo, forgot, action) -> live frame and shot grid -> safe links still work
// Regression (0.18.1, third round): these parts wrote an href, action or iframe src from props or item data without
// safeHref, while their Blade twin uses Href::safe. The fuzz test (v0181-fuzz-href) cannot reach the ones that need their
// own required props or slots; these cases do.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import {
  OcBlockAppHeader, OcBlockLogin02, OcBlockProfileHeader, OcBlockSidebar01, OcBlockSiteFooter, OcBlockSiteHeader,
  OcBlockTeamList, OcDataTable, OcLiveFrame, OcShotGrid,
} from '../src'

const BAD = ['vbscript:msgbox(1)', 'data:text/html,<b>x</b>', ' JAVASCRIPT:alert(1)', '&#106avascript:alert(1)']

/** Links, form actions, frames and row links that would run a script URL. */
function scriptUrls(root: Element): string[] {
  const out: string[] = []
  root.querySelectorAll('[href], form[action], iframe[src], [data-oc-href]').forEach((el) => {
    for (const name of ['href', 'action', 'src', 'data-oc-href']) {
      const v = el.getAttribute(name)
      if (v == null) continue
      if (/^(javascript|vbscript|data):/.test(v.replace(/[\u0000- \u007f]+/g, '').toLowerCase())) out.push(`${el.tagName.toLowerCase()} ${name}`)
      if (/^&#/.test(v)) out.push(`${el.tagName.toLowerCase()} ${name} (entity)`)
    }
  })
  return out
}

describe('0.18.1: no script URL from item data (parity with Href::safe)', () => {
  it('OcDataTable writes no unsafe data-oc-href; a safe row link stays', () => {
    for (const bad of BAD) {
      const w = mount(OcDataTable, { props: { columns: [{ key: 'name', header: 'Name' }], rows: [{ key: '1', cells: { name: 'Customer 1' }, href: bad }, { key: '2', cells: { name: 'Customer 2' }, href: '/customers/2' }] } as never })
      expect(scriptUrls(w.element as Element)).toEqual([])
      expect(w.find('[data-oc-key="2"]').attributes('data-oc-href')).toBe('/customers/2')
      w.unmount()
    }
  })

  it('OcBlockSidebar01: an unsafe or missing href gives a button / span / plain crumb, never href="#"', () => {
    for (const bad of BAD) {
      const w = mount(OcBlockSidebar01, { props: {
        brand: { title: 'Company 1', href: bad },
        groups: [{ label: 'Main', items: [{ label: 'Item 1', href: bad, items: [{ label: 'Sub 1', href: bad }] }, { label: 'Item 2' }, { label: 'Item 3', href: '/items/3' }] }],
        breadcrumbs: [{ label: 'Home', href: bad }, { label: 'Page 1' }],
      } as never })
      expect(scriptUrls(w.element as Element)).toEqual([])
      expect(w.find('a[href="#"]').exists()).toBe(false)
      expect(w.find('span.oc-sidebar-menu-button--lg').exists()).toBe(true)
      expect(w.findAll('button.oc-sidebar-menu-button').length).toBeGreaterThanOrEqual(3)
      expect(w.find('a.oc-sidebar-menu-button[href="/items/3"]').exists()).toBe(true)
      w.unmount()
    }
  })

  it('OcBlockSiteHeader and OcBlockSiteFooter: brand, links, social and newsletter action', () => {
    for (const bad of BAD) {
      const header = mount(OcBlockSiteHeader, { props: { homeHref: bad, items: [{ label: 'Link 1', href: bad }, { label: 'Link 2', href: '/two' }] } as never, slots: { brand: () => 'Company 1' } })
      expect(scriptUrls(header.element as Element)).toEqual([])
      expect(header.find('span.oc-site-header__brand').exists()).toBe(true)
      expect(header.find('a[href="/two"]').exists()).toBe(true)
      header.unmount()
      const footer = mount(OcBlockSiteFooter, { props: {
        columns: [{ title: 'Column 1', links: [{ label: 'Link 1', href: bad }], lines: [{ label: 'Line 1', href: bad }], more: [{ title: 'More', links: [{ label: 'Link 2', href: bad }] }] }],
        social: [{ label: 'Social 1', icon: 'mdi:home', href: bad }],
        newsletter: { action: bad },
        legal: [{ label: 'Terms', href: bad }, { label: 'Privacy', href: '/privacy' }],
      } as never })
      expect(scriptUrls(footer.element as Element)).toEqual([])
      expect(footer.find('form.oc-site-footer__signup').attributes('action')).toBeUndefined()
      expect(footer.find('a[href="/privacy"]').exists()).toBe(true)
      footer.unmount()
    }
  })

  it('OcBlockAppHeader nav, OcBlockTeamList actions and OcBlockProfileHeader tabs', () => {
    for (const bad of BAD) {
      const bar = mount(OcBlockAppHeader, { props: { navItems: [{ label: 'Item 1', href: bad }, { label: 'Item 2', href: '/two' }], overflow: true } as never })
      expect(scriptUrls(bar.element as Element)).toEqual([])
      bar.unmount()
      const team = mount(OcBlockTeamList, { props: { members: [{ name: 'Customer 1', actions: [{ label: 'Open', href: bad }] }] } as never })
      expect(scriptUrls(team.element as Element)).toEqual([])
      expect(team.find('button.oc-dropdown-item').exists()).toBe(true)
      team.unmount()
      const profile = mount(OcBlockProfileHeader, { props: { name: 'Customer 1', tabs: [{ label: 'Tab 1', href: bad }] } as never, slots: { avatar: () => h('span', 'C1') } })
      expect(scriptUrls(profile.element as Element)).toEqual([])
      profile.unmount()
    }
  })

  it('auth block: logo, forgot link and form action', () => {
    for (const bad of BAD) {
      const w = mount(OcBlockLogin02, { props: { action: bad, panel: { logo: 'Company 1', logoHref: bad, photo: bad, tone: 'photo' }, forgot: { label: 'Forgot?', href: bad } } as never })
      expect(scriptUrls(w.element as Element)).toEqual([])
      expect(w.find('form').attributes('action')).toBeUndefined()
      expect(w.find('span.oc-block-authduo-logo').exists()).toBe(true)
      w.unmount()
    }
  })

  it('OcLiveFrame renders no iframe and OcShotGrid leaves out a shot without a safe src', () => {
    for (const bad of BAD) {
      const frame = mount(OcLiveFrame, { props: { src: bad } })
      expect(frame.find('iframe').exists()).toBe(false)
      frame.unmount()
      const shots = mount(OcShotGrid, { props: { items: [{ src: bad, alt: 'Shot 1' }, { src: '/shot-2.png', alt: 'Shot 2', href: bad }] } })
      expect(scriptUrls(shots.element as Element)).toEqual([])
      expect(shots.findAll('figure.oc-shot')).toHaveLength(1)
      expect(shots.find('figure.oc-shot a').exists()).toBe(false)
      shots.unmount()
    }
  })
})
