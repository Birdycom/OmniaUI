// File: packages/vue/tests/v0181-fuzz-href.test.ts
// Map: shared href cases (packages/ui/test/fixtures/href-cases.json) -> safeHref -> fuzz over every export with script URLs
//      in URL props (flat on the component and deep in item data) -> only href props the developer gives himself stay open.
// 0.18.1: Vue writes a javascript:, vbscript: or data: href as given. Every component and block whose Blade twin uses
// Href::safe now uses safeHref too; without a safe href it writes a span or button with the same class, as Blade does.
// img and video sources are not filtered (an image cannot run script).
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import * as Free from '../src'
import { safeHref } from '../src/href'
import hrefCases from '../../ui/test/fixtures/href-cases.json'

const cases: Array<{ value: string; safe: string | null }> = hrefCases.cases

describe('safeHref = Href::safe (shared cases)', () => {
  it('every shared case gives the same answer', () => {
    expect(cases.length).toBeGreaterThanOrEqual(30)
    for (const { value, safe } of cases) expect([value, safeHref(value) ?? null]).toEqual([value, safe])
  })
  // 0.18.1 (fourth round): true, arrays and objects are no link, as in Pro and Href::safe; NaN and Infinity neither.
  it('values that are no text give the same answer', () => {
    const others = (hrefCases as unknown as { others: Array<{ value: unknown; safe: string | null }> }).others
    expect(others.length).toBeGreaterThanOrEqual(10)
    for (const { value, safe } of others) expect([value, safeHref(value) ?? null]).toEqual([value, safe])
    for (const value of [NaN, Infinity, -Infinity, undefined]) expect(safeHref(value)).toBeUndefined()
  })
})

const PAY = [
  'javascript:alert(1)',
  ' JAVASCRIPT:alert(1)',
  'java\tscript:alert(1)',
  '\u0001javascript:alert(1)',
  'vbscript:msgbox(1)',
  'VBScript:msgbox(1)',
  'data:text/html,<b>x</b>',
  ' data:text/html;base64,PGI+eDwvYj4=',
]
const URLK = ['href', 'src', 'action', 'url', 'link', 'to', 'image', 'thumb', 'poster', 'avatar', 'logoHref', 'brandHref',
  'titleHref', 'forgotHref', 'policyHref', 'download', 'preview', 'logo', 'signupHref', 'loginHref', 'termsHref',
  'privacyHref', 'backHref', 'moreHref', 'viewAllHref', 'actionHref', 'homeHref', 'cancelHref', 'checkoutHref']
const LISTS = ['items', 'children', 'links', 'actions', 'sections', 'groups', 'rows', 'docs', 'breadcrumbs', 'nav', 'social',
  'legal', 'lines', 'contacts', 'products', 'tabs', 'menus', 'entries', 'files', 'attachments', 'shots', 'steps', 'plans',
  'features', 'members', 'cards', 'projects', 'columns']
const OBJECTS = ['quote', 'doc', 'newsletter', 'user', 'brand', 'profile', 'account']

function item(pl: string, depth = 0): Record<string, unknown> {
  const u: Record<string, unknown> = { id: 'i' + depth, key: 'k' + depth, label: 'Item 1', title: 'Item 1', name: 'Item 1',
    text: 'Text 1', value: 'v1', sender: 'Customer 1', icon: 'mdi:home', cells: { a: 'A' }, values: { a: 'A' }, price: 1, quantity: 1 }
  for (const k of URLK) u[k] = pl
  u.hrefFor = () => pl
  if (depth < 2) {
    for (const k of LISTS) u[k] = [item(pl, depth + 1)]
    for (const k of OBJECTS) u[k] = item(pl, depth + 1)
  }
  u.columns = [{ key: 'a', label: 'A' }]
  return u
}

// An href on a <div> (an unknown prop that falls through to the root) is not a link; only these elements follow one.
// img, video and audio sources and posters are not script.
const LINKS = new Set(['a', 'area', 'base', 'link', 'use', 'image'])
function linkAttr(tag: string, name: string): boolean {
  if (name === 'href' || name === 'xlink:href') return LINKS.has(tag)
  if (name === 'action') return tag === 'form'
  if (name === 'formaction') return tag === 'button' || tag === 'input'
  if (name === 'data-oc-href') return true // the row link data-table.js opens
  if (name === 'src') return tag === 'iframe' || tag === 'frame' || tag === 'embed' || tag === 'script'
  return tag === 'object' && name === 'data'
}
function scan(root: Element): string[] {
  const bad: string[] = []
  root.querySelectorAll('*').forEach((el) => {
    const tag = el.tagName.toLowerCase()
    for (const a of Array.from(el.attributes)) {
      if (/^on/i.test(a.name) && /alert|msgbox/.test(a.value)) bad.push(`<${tag} ${a.name}>`)
      if (!linkAttr(tag, a.name.toLowerCase())) continue
      const v = a.value.replace(/[\u0000- \u007f]+/g, '').toLowerCase()
      if (/^(javascript|vbscript|data):/.test(v)) bad.push(`<${tag} ${a.name}>`)
    }
  })
  return [...new Set(bad)]
}

/**
 * Coordinator decision 0.18.1: these components keep the href the developer passes on the component itself (the same
 * value in Blade is not filtered either). Only that own href (OcToast: actionHref) is exempt, only on the component's <a>.
 * OcDialogTrigger, OcDialogClose and OcPopoverTrigger are an OcButton (their href falls through to it).
 * OcAlphaTabs and OcPagination build their links from the developer's own href/hrefFor, not from item data.
 */
const OWN_HREF = new Set(['OcButton', 'OcDialogTrigger', 'OcDialogClose', 'OcPopoverTrigger', 'OcLinkCard', 'OcLinkArrow', 'OcLauncherCard', 'OcNextTeaser', 'OcBackLink', 'OcItem',
  'OcProductCard', 'OcStatCard', 'OcTableSort', 'OcSortHeader', 'OcToast', 'OcAlphaTabs', 'OcPagination', 'OcVersionBanner'])
const exempt = (name: string, finding: string) => OWN_HREF.has(name) && finding === '<a href>'

describe('no script URL from props or item data (all Vue exports)', () => {
  it('fuzz', () => {
    const out: Record<string, string[]> = {}
    let rendered = 0 // a guard against a fuzz that renders nothing
    const err = console.error
    const warn = console.warn
    console.error = () => {}
    console.warn = () => {}
    // jsdom has no canvas; the particle field asks for one. Not about links.
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = (() => null) as never
    try {
      for (const [name, C] of Object.entries(Free)) {
        if (!/^[A-Z]/.test(name)) continue
        const c = C as Record<string, unknown> | undefined
        if (!c || typeof c !== 'object' || !(c.setup || c.render || c.__name)) continue
        for (const pl of PAY) {
          for (const mode of ['flat', 'deep']) {
            const props: Record<string, unknown> = mode === 'flat' ? Object.fromEntries(URLK.map((k) => [k, pl])) : item(pl)
            delete props.key
            let findings: string[] = []
            try {
              const w = mount(C as never, { props: props as never, slots: { default: () => 'Slot 1' }, attachTo: document.body })
              findings = scan(document.body)
              rendered++
              w.unmount()
            } catch {
              // a component that needs other props: not about links
            }
            document.body.innerHTML = ''
            for (const finding of findings) {
              if (exempt(name, finding)) continue
              const row = `${mode} ${finding}`
              if (!(out[name] ??= []).includes(row)) out[name].push(row)
            }
          }
        }
      }
    } finally {
      console.error = err
      console.warn = warn
      HTMLCanvasElement.prototype.getContext = getContext
    }
    expect(out).toEqual({})
    expect(rendered).toBeGreaterThan(2000)
  }, 600000)
})

// 0.18.1 (fourth round): OcBlockPricing takes plan.href like React (through safeHref); a script href stays the button.
describe('OcBlockPricing: plans[].href through safeHref', () => {
  const plan = (href: unknown) => ({ name: 'Plan 1', price: '€ 10', features: ['Feature 1'], cta: 'Choose', href })
  it('a script href stays the button with the same classes', () => {
    for (const pl of [...PAY, true]) {
      const w = mount(Free.OcBlockPricing as never, { props: { plans: [plan(pl)] } as never })
      expect(scan(w.element as Element)).toEqual([])
      expect(w.find('a').exists()).toBe(false)
      expect(w.findAll('button.oc-btn.oc-btn--outline.w-full').length).toBe(1)
      w.unmount()
    }
  })
  it('a safe href is a link with the same classes; without href the button as before', () => {
    const w = mount(Free.OcBlockPricing as never, { props: { plans: [plan('/plans/1'), { ...plan(undefined), name: 'Plan 2' }] } as never })
    expect(w.find('a.oc-btn.oc-btn--outline.w-full').attributes('href')).toBe('/plans/1')
    expect(w.findAll('button.oc-btn.w-full').length).toBe(1)
    w.unmount()
  })
})

// 0.18.1 (fourth round): OcToc writes no <a> without href; an unsafe or missing href is a span with the same class.
describe('OcToc: no link without a safe href', () => {
  it('span.oc-toc-link for an unsafe or missing href, a.oc-toc-link for a safe one', () => {
    const items = [{ href: '#install', label: 'Install' }, { href: 'javascript:alert(1)', label: 'Bad', current: true },
      { href: undefined, label: 'None' }]
    const w = mount(Free.OcToc as never, { props: { items, groups: [{ label: 'Group 1', items }], spy: false } as never })
    expect(w.findAll('a.oc-toc-link').length).toBe(2)
    expect(w.findAll('a:not([href])').length).toBe(0)
    expect(w.findAll('span.oc-toc-link').length).toBe(4)
    expect(w.find("span.oc-toc-link[aria-current='true']").text()).toBe('Bad')
    w.unmount()
  })
})
