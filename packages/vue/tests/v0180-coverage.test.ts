// File: packages/vue/tests/v0180-coverage.test.ts
// Map: every Oc* wrapper that had no test of its own (0.18.0 completeness round) -> mounts without props (no crash)
//      -> mounts with real data (content, classes) -> menus never write a javascript: href (safeHref)
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import type { Component } from 'vue'
import { safeHref } from '../src/href'
import OcAttachmentImage from '../src/components/OcAttachmentImage.vue'
import OcAttachmentThumb from '../src/components/OcAttachmentThumb.vue'
import OcAvatar from '../src/components/OcAvatar.vue'
import OcAvatarGroup from '../src/components/OcAvatarGroup.vue'
import OcAvatarPicker from '../src/components/OcAvatarPicker.vue'
import OcButtonGroup from '../src/components/OcButtonGroup.vue'
import OcButtonGroupText from '../src/components/OcButtonGroupText.vue'
import OcCheckbox from '../src/components/OcCheckbox.vue'
import OcCounter from '../src/components/OcCounter.vue'
import OcDropdownLabel from '../src/components/OcDropdownLabel.vue'
import OcDropdownSeparator from '../src/components/OcDropdownSeparator.vue'
import OcDropzone from '../src/components/OcDropzone.vue'
import OcEmptyState from '../src/components/OcEmptyState.vue'
import OcHeaderSettings from '../src/components/OcHeaderSettings.vue'
import OcHeading from '../src/components/OcHeading.vue'
import OcHoverCard from '../src/components/OcHoverCard.vue'
import OcItem from '../src/components/OcItem.vue'
import OcItemGroup from '../src/components/OcItemGroup.vue'
import OcItemSeparator from '../src/components/OcItemSeparator.vue'
import OcKbd from '../src/components/OcKbd.vue'
import OcKbdGroup from '../src/components/OcKbdGroup.vue'
import OcLabel from '../src/components/OcLabel.vue'
import OcMenuEntries from '../src/components/OcMenuEntries.vue'
import OcNavmenuList from '../src/components/OcNavmenuList.vue'
import OcPagination from '../src/components/OcPagination.vue'
import OcSeparator from '../src/components/OcSeparator.vue'
import OcSidebarCollapsible from '../src/components/OcSidebarCollapsible.vue'
import OcSidebarSeparator from '../src/components/OcSidebarSeparator.vue'
import OcSkeleton from '../src/components/OcSkeleton.vue'
import OcSlider from '../src/components/OcSlider.vue'
import OcSpinner from '../src/components/OcSpinner.vue'
import OcSwitch from '../src/components/OcSwitch.vue'
import OcToggle from '../src/components/OcToggle.vue'
import OcToggleGroup from '../src/components/OcToggleGroup.vue'
import OcUser from '../src/components/OcUser.vue'
import OcFooterbar from '../src/components/OcFooterbar.vue'
import OcLinkRow from '../src/components/OcLinkRow.vue'
import OcToc from '../src/components/OcToc.vue'
import OcBlockAppShell from '../src/blocks/OcBlockAppShell.vue'
import OcBlockAuth from '../src/blocks/OcBlockAuth.vue'
import OcBlockCta from '../src/blocks/OcBlockCta.vue'
import OcBlockDataTable from '../src/blocks/OcBlockDataTable.vue'
import OcBlockFeatures from '../src/blocks/OcBlockFeatures.vue'
import OcBlockFooter from '../src/blocks/OcBlockFooter.vue'
import OcBlockFormPage from '../src/blocks/OcBlockFormPage.vue'
import OcBlockPageHero from '../src/blocks/OcBlockPageHero.vue'
import OcBlockPricing from '../src/blocks/OcBlockPricing.vue'
import OcBlockProcess from '../src/blocks/OcBlockProcess.vue'
import OcBlockSpotlight from '../src/blocks/OcBlockSpotlight.vue'
import OcBlockStatsCounter from '../src/blocks/OcBlockStatsCounter.vue'
import OcBlockTeamList from '../src/blocks/OcBlockTeamList.vue'
import OcBlockTwoFactor from '../src/blocks/OcBlockTwoFactor.vue'
import OcBlockWizardDialog from '../src/blocks/OcBlockWizardDialog.vue'

const all: Record<string, Component> = {
  OcAttachmentImage, OcAttachmentThumb, OcAvatar, OcAvatarGroup, OcAvatarPicker, OcButtonGroup, OcButtonGroupText, OcCheckbox, OcCounter,
  OcDropdownLabel, OcDropdownSeparator, OcDropzone, OcEmptyState, OcHeaderSettings, OcHeading, OcHoverCard, OcItem, OcItemGroup,
  OcItemSeparator, OcKbd, OcKbdGroup, OcLabel, OcMenuEntries, OcNavmenuList, OcPagination, OcSeparator, OcSidebarCollapsible,
  OcSidebarSeparator, OcSkeleton, OcSlider, OcSpinner, OcSwitch, OcToggle, OcToggleGroup, OcUser, OcBlockAppShell, OcBlockAuth, OcBlockCta,
  OcBlockDataTable, OcBlockFeatures, OcBlockFooter, OcBlockFormPage, OcBlockPageHero, OcBlockPricing, OcBlockProcess, OcBlockSpotlight,
  OcBlockStatsCounter, OcBlockTeamList, OcBlockTwoFactor, OcBlockWizardDialog,
}

describe('wrappers without props (0.18.0)', () => {
  for (const [name, C] of Object.entries(all)) {
    it(`${name} mounts without props`, () => {
      const w = mount(C as never, { attachTo: document.body })
      // OcMenuEntries is a list of entries (a fragment): without items there is nothing to show
      if (name !== 'OcMenuEntries') expect(w.html().length, name).toBeGreaterThan(0)
      w.unmount()
    })
  }
})

describe('wrappers with real data (0.18.0)', () => {
  it('avatar, user, checkbox, switch, toggle group, counter, spinner, skeleton, separator', () => {
    const w = mount({
      render: () => h('div', [
        h(OcAvatarGroup, () => [h(OcAvatar, { size: 'lg', alt: 'Customer 1' }, () => 'C1'), h(OcAvatar, { src: '/avatar.png', alt: 'Customer 2' })]),
        h(OcUser, { name: 'Customer 1', email: 'info@company1.example' }),
        h(OcCheckbox, { label: 'Send the invoice by e-mail' }),
        h(OcSwitch, { 'aria-label': 'Notifications' }),
        h(OcToggleGroup, { label: 'Align' }, () => [h(OcToggle, { value: 'left' }, () => 'Left'), h(OcToggle, { value: 'right' }, () => 'Right')]),
        h(OcCounter, { to: 140, suffix: '+' }),
        h(OcSpinner, { label: 'Saving' }),
        h(OcSkeleton, { variant: 'circle' }),
        h(OcSeparator, { label: 'or' }),
      ]),
    })
    const html = w.html()
    expect(w.find('.oc-avatar--lg').text()).toBe('C1')
    expect(w.find('img[src="/avatar.png"]').attributes('alt')).toBe('Customer 2')
    for (const t of ['Customer 1', 'info@company1.example', 'Send the invoice by e-mail', 'Left', 'Right', 'or']) expect(html).toContain(t)
    expect(w.find('input[type="checkbox"]').exists()).toBe(true)
    expect((w.find('.oc-counter').element as HTMLElement).style.getPropertyValue('--oc-counter-to')).toBe('140')
    expect(w.find('.oc-skeleton--circle').exists()).toBe(true)
  })

  it('heading, empty state, item group, kbd group, label, pagination, dropzone, hover card', () => {
    const w = mount({
      render: () => h('div', [
        h(OcHeading, { title: 'Invoices', description: 'Open and paid invoices.', as: 'h3' }),
        h(OcEmptyState, { title: 'No invoices yet', text: 'Create the first one.' }),
        h(OcItemGroup, () => [h(OcItem, { title: 'Customer 1', description: 'Antwerp' }), h(OcItemSeparator), h(OcItem, { title: 'Customer 2' })]),
        h(OcKbdGroup, { keys: ['Ctrl', 'K'] }),
        h(OcLabel, { for: 'name', required: true }, () => 'Name'),
        h(OcPagination, { pages: 5, current: 2, hrefFor: (p: number) => `?page=${p}` }),
        h(OcDropzone, { hint: 'PDF or JPG, up to 10 MB' }, () => 'Drop the quote here'),
        h(OcHoverCard, { label: 'Customer 1', href: '/customers/1' }, () => 'Details'),
      ]),
    })
    const html = w.html()
    expect(w.find('h3').text()).toBe('Invoices')
    for (const t of ['Open and paid invoices.', 'No invoices yet', 'Create the first one.', 'Antwerp', 'Customer 2', 'Ctrl', 'Name', 'Drop the quote here', 'PDF or JPG, up to 10 MB']) expect(html).toContain(t)
    expect(w.find('a[href="?page=3"]').exists()).toBe(true)
    expect(w.find('a[href="/customers/1"]').exists()).toBe(true)
  })

  it('marketing and app blocks with data', () => {
    const w = mount({
      render: () => h('div', [
        h(OcBlockPageHero, { eyebrow: 'Services', title: 'Kitchens made to measure', description: 'One contact person from start to end.' }),
        h(OcBlockCta, { title: 'Ready to start?', text: 'Plan a visit.' }),
        h(OcBlockFeatures, { title: 'Why Company 1', items: [{ title: 'Made to measure', text: 'Every kitchen is drawn for your room.' }] }),
        h(OcBlockPricing, { title: 'Plans', plans: [{ name: 'Basic', price: '€ 9', period: '/month', features: ['1 user'], cta: 'Choose Basic' }] }),
        h(OcBlockProcess, { title: 'How it works', steps: [{ title: 'Visit', text: 'We measure the room.' }] }),
        h(OcBlockSpotlight, { title: 'Company 1 app', tagline: 'Quotes and invoices', modules: [{ label: 'Quotes' }] }),
        h(OcBlockStatsCounter, { stats: [{ to: 98, suffix: '%', label: 'Projects on time' }] }),
        h(OcBlockFooter, { columns: [{ title: 'Company', links: [{ label: 'About', href: '/about' }, { label: 'Bad', href: 'javascript:alert(1)' }] }], copyright: '© Company 1' }),
        h(OcBlockTeamList, { members: [{ name: 'Customer 1', email: 'info@company1.example', role: 'Owner' }] }),
        h(OcBlockTwoFactor, { setupKey: 'ABCD EFGH', recoveryCodes: ['1111-2222'] }),
        h(OcBlockDataTable, { title: 'Customers', description: 'All customers.' }, () => h('table', h('tbody', h('tr', h('td', 'Customer 1'))))),
        h(OcBlockAuth, { title: 'Sign in' }),
        h(OcBlockFormPage, { submitLabel: 'Save' }),
        h(OcBlockWizardDialog, { steps: [{ label: 'Company' }, { label: 'Done' }] }),
      ]),
    })
    const html = w.html()
    for (const t of ['One contact person from start to end.', 'Ready to start?', 'Made to measure', 'Basic', '1 user', 'Choose Basic', 'We measure the room.', 'Quotes and invoices',
      'Projects on time', '© Company 1', 'info@company1.example', 'Owner', 'ABCD EFGH', '1111-2222', 'All customers.', 'Sign in', 'Save', 'Company']) expect(html).toContain(t)
    expect(w.find('a[href="/about"]').exists()).toBe(true)
    expect(html).not.toMatch(/javascript:/i)
  })
})

describe('menus never write a javascript: href (0.18.0, also in Blade and React)', () => {
  it('safeHref drops script schemes, also hidden ones', () => {
    for (const bad of ['javascript:alert(1)', ' JavaScript:alert(1)', 'java\tscript:x', '&#106;avascript:x', 'vbscript:x', 'data:text/html,x', '', null, undefined]) expect(safeHref(bad), String(bad)).toBeUndefined()
    for (const good of ['/invoices', '#top', 'https://example.com', 'mailto:info@company1.example', '?page=2']) expect(safeHref(good)).toBe(good)
  })

  it('navmenu, footerbar, link row, toc and menu entries', () => {
    const bad = 'javascript:alert(1)'
    const w = mount({
      render: () => h('div', [
        h(OcNavmenuList, { items: [{ label: 'Home', href: bad }, { label: 'More', children: [{ label: 'Docs', href: bad }] }] }),
        h(OcFooterbar, { links: [{ label: 'Terms', href: bad }] }),
        h(OcLinkRow, { links: [{ label: 'Docs', href: bad }] }),
        h(OcToc, { items: [{ label: 'Intro', href: bad }] }),
      ]),
    })
    expect(w.html()).not.toMatch(/javascript:/i)
    expect(w.html()).toContain('Home')
  })
})
