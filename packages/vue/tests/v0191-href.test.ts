// Regression (0.19.1): href props a developer passes directly go through safeHref (no javascript: link).
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { OcAlphaTabs, OcBackLink, OcItem, OcLauncherCard, OcLinkArrow, OcLinkCard, OcNextTeaser, OcPagination, OcProductCard, OcStatCard, OcVersionBanner } from '../src'

const EVIL = 'javascript:alert(1)'

describe('direct href props', () => {
  it('drops a script href', () => {
    const cases: Array<[unknown, Record<string, unknown>]> = [
      [OcItem, { href: EVIL }],
      [OcProductCard, { name: 'P', href: EVIL }],
      [OcStatCard, { value: '1', label: 'L', href: EVIL }],
      [OcVersionBanner, { version: '1.0', href: EVIL }],
      [OcLauncherCard, { title: 'L', href: EVIL }],
      [OcLinkCard, { title: 'L', href: EVIL }],
      [OcLinkArrow, { href: EVIL }],
      [OcNextTeaser, { href: EVIL }],
      [OcBackLink, { href: EVIL }],
      [OcPagination, { modelValue: 1, total: 2, hrefFor: () => EVIL }],
      [OcAlphaTabs, { href: EVIL }],
    ]
    for (const [component, props] of cases) {
      const wrapper = mount(component as never, { props } as never)
      expect(wrapper.html()).not.toContain('javascript:')
    }
  })

  it('keeps a normal href', () => {
    expect(mount(OcItem as never, { props: { href: '/a' } } as never).find('a').attributes('href')).toBe('/a')
    expect(mount(OcLinkCard as never, { props: { title: 'L', href: '/b' } } as never).find('a').attributes('href')).toBe('/b')
  })
})

describe('no href="#" leftovers (D23)', () => {
  it('BackLink, HoverCard and SidebarMenuButton write no link to #', async () => {
    const { OcHoverCard, OcSidebarMenuButton } = await import('../src')
    for (const [c, props] of [[OcBackLink, {}], [OcHoverCard, { label: 'Hover' }], [OcSidebarMenuButton, { href: 'javascript:alert(1)' }]] as Array<[unknown, Record<string, unknown>]>) {
      expect(mount(c as never, { props } as never).html()).not.toContain('href="#"')
    }
    expect(mount(OcHoverCard as never, { props: { label: 'Hover' } } as never).find('a').exists()).toBe(false)
  })
})

describe('hero code without a title (D21)', () => {
  it('writes no empty heading', async () => {
    const { OcBlockHeroCode } = await import('../src')
    const w = mount(OcBlockHeroCode as never, { props: { lead: 'Lead' } } as never)
    expect(w.find('h1, h2').exists()).toBe(false)
    expect(mount(OcBlockHeroCode as never, { props: { title: 'T' } } as never).find('h1').exists()).toBe(true)
  })
})
