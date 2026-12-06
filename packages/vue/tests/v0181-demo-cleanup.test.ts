// File: packages/vue/tests/v0181-demo-cleanup.test.ts
// Regression (0.18.1, demo clean-up): OcAttachmentList, OcCookieConsent, OcDocViewer, OcProse, OcBlockHeroOrbit and
// OcBlockHeroCode show no demo content without props; OcBlockRouteSteps and OcBlockTypePicker show a neutral line without
// data and the search line only when data exists and the search hides it all.
import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import OcAttachmentList from '../src/components/OcAttachmentList.vue'
import OcCookieConsent from '../src/components/OcCookieConsent.vue'
import OcDocViewer from '../src/components/OcDocViewer.vue'
import OcProse from '../src/components/OcProse.vue'
import OcBlockHeroOrbit from '../src/blocks/OcBlockHeroOrbit.vue'
import OcBlockHeroCode from '../src/blocks/OcBlockHeroCode.vue'
import OcBlockRouteSteps from '../src/blocks/OcBlockRouteSteps.vue'
import OcBlockTypePicker from '../src/blocks/OcBlockTypePicker.vue'

const DEMO_WORDS = /Project 1|Customer \d|Company \d|Brochure|Site visit|kitchen|Anonymous visit|Embedded videos/i

describe('components without demo content', () => {
  afterEach(() => localStorage.clear())

  it('OcAttachmentList renders nothing without items; items and the slot fill it', () => {
    expect(mount(OcAttachmentList).find('.oc-attachment-list').exists()).toBe(false)
    expect(mount(OcAttachmentList, { props: { as: 'div', stack: true } }).html()).not.toContain('oc-attachment-list')
    const own = mount(OcAttachmentList, { props: { items: [{ name: 'Plan 1.pdf', size: '1 MB', href: '/plan-1.pdf' }] } })
    expect(own.findAll('ul.oc-attachment-list > li a.oc-attachment')).toHaveLength(1)
    expect(own.text()).toContain('Plan 1.pdf')
    const slot = mount(OcAttachmentList, { props: { as: 'div' }, slots: { default: '<span class="mine">x</span>' } })
    expect(slot.find('div.oc-attachment-list .mine').exists()).toBe(true)
  })

  it('OcCookieConsent: no demo categories, text or policy link; no Customize panel or Save choice without categories', () => {
    const bare = mount(OcCookieConsent, { props: { manual: true } })
    expect(bare.text()).not.toMatch(DEMO_WORDS)
    expect(bare.find('.oc-cookie-consent__text').exists()).toBe(false)
    expect(bare.find('details').exists()).toBe(false)
    expect(bare.find('[data-oc-consent="selected"]').exists()).toBe(false)
    expect(bare.find('a[href^="#"]').exists()).toBe(false)
    // bugscan 0.18.1: one "OK" button (only the necessary cookies) without categories
    const buttons = bare.findAll('.oc-cookie-consent__actions button')
    expect(buttons).toHaveLength(1)
    expect(buttons[0].attributes('data-oc-consent')).toBe('necessary')
    expect(buttons[0].text()).toBe('OK')
    expect(bare.find('[data-oc-consent="all"]').exists()).toBe(false)
    const own = mount(OcCookieConsent, { props: { manual: true, okLabel: 'Got it' } })
    expect(own.find('[data-oc-consent="necessary"]').text()).toBe('Got it')
    own.unmount()
    bare.unmount()
  })

  it('OcCookieConsent: policyHref gives a link paragraph, the text slot replaces it, categories fill the panel', async () => {
    const link = mount(OcCookieConsent, { props: { manual: true, policyHref: '/cookies' } })
    expect(link.find('.oc-cookie-consent__text a').attributes('href')).toBe('/cookies')
    expect(link.find('.oc-cookie-consent__text a').text()).toBe('Read the cookie policy')
    link.unmount()
    const own = mount(OcCookieConsent, {
      props: { manual: true, policyHref: '/cookies', categories: [{ name: 'necessary', label: 'Necessary', required: true }, { name: 'stats', label: 'Stats' }] },
      slots: { text: 'Own text.' },
      attachTo: document.body,
    })
    expect(own.find('.oc-cookie-consent__text').text()).toBe('Own text.')
    expect(own.findAll('.oc-cookie-consent__category')).toHaveLength(2)
    expect(own.find('[data-oc-consent="selected"]').exists()).toBe(true)
    await own.find('[data-oc-consent="all"]').trigger('click')
    expect(JSON.parse(localStorage.getItem('oc-consent')!)).toMatchObject({ necessary: true, stats: true })
    own.unmount()
  })

  it('OcDocViewer renders nothing without items (no grid, no dialogs)', () => {
    const bare = mount(OcDocViewer)
    expect(bare.find('.oc-doc-viewer-grid').exists()).toBe(false)
    expect(bare.find('dialog').exists()).toBe(false)
    const own = mount(OcDocViewer, { props: { idPrefix: 'd', items: [{ label: 'Plan 1', src: '/plan.pdf' }] } })
    expect(own.findAll('.oc-doc-viewer')).toHaveLength(1)
    expect(own.find('dialog#d-1').exists()).toBe(true)
  })

  it('OcProse keeps an empty wrapper without a slot', () => {
    expect(mount(OcProse).html()).toBe('<article class="oc-prose"></article>')
    expect(mount(OcProse, { slots: { default: '<p>Own</p>' } }).find('p').text()).toBe('Own')
  })

  it('OcBlockHeroOrbit: no demo marks (the ring stays, empty); marks fill it', () => {
    const bare = mount(OcBlockHeroOrbit, { props: { title: 'Hero' } })
    expect(bare.find('.oc-block-orbit-ring').exists()).toBe(true)
    expect(bare.findAll('.oc-block-orbit-mark')).toHaveLength(0)
    expect(mount(OcBlockHeroOrbit, { props: { title: 'Hero', marks: [{ glyph: 'A', accent: 'green' }] } }).findAll('.oc-block-orbit-mark')).toHaveLength(1)
  })

  it('OcBlockHeroCode: no demo tiles; tiles fill it', () => {
    expect(mount(OcBlockHeroCode, { props: { title: 'Hero', code: '' } }).findAll('.oc-icon-tile')).toHaveLength(0)
    const own = mount(OcBlockHeroCode, { props: { title: 'Hero', code: '', tiles: [{ glyph: 'A', accent: 'green', class: 'oc-block-hero-tile--1' }] } })
    expect(own.find('.oc-icon-tile.oc-block-hero-tile--1').text()).toBe('A')
  })
})

describe('route-steps and type-picker: empty line', () => {
  const steps = [{ id: 's1', name: 'Step 1' }, { id: 's2', name: 'Step 2' }]
  const options = [{ value: 'text', label: 'Text' }, { value: 'image', label: 'Image' }]

  it('OcBlockRouteSteps: neutral line without steps, search line only when steps exist and nothing matches', async () => {
    const bare = mount(OcBlockRouteSteps, { props: { title: 'Steps', steps: [] } })
    expect(bare.find('.oc-block-route-steps-empty').text()).toBe('No steps yet.')
    expect(bare.text()).not.toContain('matches your search')
    expect(mount(OcBlockRouteSteps, { props: { title: 'Steps', steps: [], noItemsText: 'Add a first step.' } }).find('.oc-block-route-steps-empty').text()).toBe('Add a first step.')

    const full = mount(OcBlockRouteSteps, { props: { title: 'Steps', steps } })
    expect(full.find('.oc-block-route-steps-empty').exists()).toBe(false)
    await full.find('.oc-block-route-steps-search').setValue('zzz')
    expect(full.find('.oc-block-route-steps-empty').text()).toBe('No step matches your search.')
  })

  it('OcBlockTypePicker: neutral line without options (pick and action), search line only on a search without matches', async () => {
    for (const mode of ['pick', 'action'] as const) {
      const bare = mount(OcBlockTypePicker, { props: { options: [], mode } })
      expect(bare.find('.oc-block-type-picker-empty').text()).toBe('No block types yet.')
      expect(mount(OcBlockTypePicker, { props: { options: [], mode, noItemsText: 'Nothing to add.' } }).find('.oc-block-type-picker-empty').text()).toBe('Nothing to add.')

      const full = mount(OcBlockTypePicker, { props: { options, mode, emptyText: 'No match.' } })
      expect(full.find('.oc-block-type-picker-empty').exists()).toBe(false)
      await full.find('.oc-block-type-picker-search').setValue('zzz')
      expect(full.find('.oc-block-type-picker-empty').text()).toBe('No match.')
    }
  })
})
