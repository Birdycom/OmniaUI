// File: packages/vue/tests/v0190-button-soft.test.ts | Map: OcButton variant="soft" (0.19.0)
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import OcButton from '../src/components/OcButton.vue'

describe('OcButton variant="soft" (0.19.0)', () => {
  it('adds .oc-btn--soft with a size and as an icon button', () => {
    const a = mount(OcButton, { props: { variant: 'soft', size: 'sm' }, slots: { default: 'Small' } })
    expect(a.find('button').classes()).toEqual(['oc-btn', 'oc-btn--soft', 'oc-btn--sm'])
    const b = mount(OcButton, { props: { variant: 'soft', icon: true }, attrs: { 'aria-label': 'Add to favorites' } })
    expect(b.find('button').classes()).toEqual(['oc-btn', 'oc-btn--soft', 'oc-btn--icon'])
  })
  it('keeps loading and disabled, and works as a link', () => {
    const w = mount(OcButton, { props: { variant: 'soft', loading: true }, slots: { default: 'Saving' } })
    expect(w.find('button').attributes('aria-busy')).toBe('true')
    expect(w.find('button').attributes('disabled')).toBeDefined()
    const l = mount(OcButton, { props: { variant: 'soft', href: '/customers' }, slots: { default: 'Customers' } })
    expect(l.find('a').classes()).toEqual(['oc-btn', 'oc-btn--soft'])
  })
  it('tone colours the gradient, only with variant soft', () => {
    const a = mount(OcButton, { props: { variant: 'soft', tone: 'warning' }, slots: { default: 'Warning' } })
    expect(a.find('button').classes()).toEqual(['oc-btn', 'oc-btn--soft', 'oc-btn--soft-warning'])
    const b = mount(OcButton, { props: { variant: 'ghost', tone: 'warning' }, slots: { default: 'Ghost' } })
    expect(b.find('button').classes()).toEqual(['oc-btn', 'oc-btn--ghost'])
  })
  it('module and the --oc-btn-tone variable reach the button', () => {
    const m = mount(OcButton, { props: { variant: 'soft', module: 'purple' }, slots: { default: 'Module purple' } })
    expect(m.find('button').attributes('data-module')).toBe('purple')
    const o = mount(OcButton, { props: { variant: 'soft' }, attrs: { style: '--oc-btn-tone: var(--color-coral-60)' }, slots: { default: 'Own colour' } })
    expect(o.find('button').attributes('style')).toContain('--oc-btn-tone: var(--color-coral-60)')
  })
})
