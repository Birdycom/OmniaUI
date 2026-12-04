// File: packages/vue/tests/v0180-app-shell.test.ts
// Regression (0.18.0): OcBlockAppShell names its checkbox with toggleLabel (default "Toggle sidebar"), and below 48rem a
// link in the open sidebar or Escape closes it; v-model:collapsed hears the close. A wide shell is not touched.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import OcBlockAppShell from '../src/blocks/OcBlockAppShell.vue'

function setScreen(small: boolean, width: number) {
  window.matchMedia = vi.fn().mockImplementation((q: string) => ({ matches: small && q.includes('max-width'), media: q, addEventListener() {}, removeEventListener() {} })) as never
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width, height: 600, top: 0, left: 0, right: width, bottom: 600, x: 0, y: 0, toJSON() {} } as DOMRect)
}
afterEach(() => { vi.restoreAllMocks(); document.body.innerHTML = '' })

const make = (props: Record<string, unknown> = {}) => mount(OcBlockAppShell, {
  attachTo: document.body,
  props,
  slots: { sidebar: () => h('aside', { class: 'oc-sidebar' }, [h('a', { href: '#contacts' }, 'Contacts')]), default: () => h('p', 'Page') },
})

describe('OcBlockAppShell 0.18.0', () => {
  it('names the checkbox Toggle sidebar by default and takes toggleLabel', () => {
    expect(make().find('.oc-block-shell-toggle').attributes('aria-label')).toBe('Toggle sidebar')
    expect(make({ toggleLabel: 'Menu' }).find('.oc-block-shell-toggle').attributes('aria-label')).toBe('Menu')
  })

  it('small screen: a link closes the open sidebar and updates v-model:collapsed', async () => {
    setScreen(true, 360)
    const w = make({ collapsed: true, 'onUpdate:collapsed': (v: boolean) => w.setProps({ collapsed: v }) })
    await nextTick()
    const box = w.find('.oc-block-shell-toggle').element as HTMLInputElement
    expect(box.checked).toBe(true)
    ;(w.find('a').element as HTMLAnchorElement).click()
    await nextTick()
    expect(box.checked).toBe(false)
    expect(w.props('collapsed')).toBe(false)
  })

  it('small screen: Escape closes it; wide shell: Escape leaves the icon rail', async () => {
    setScreen(true, 360)
    const w = make({ collapsed: true })
    await nextTick()
    const box = w.find('.oc-block-shell-toggle').element as HTMLInputElement
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    expect(box.checked).toBe(false)
    w.unmount()
    vi.restoreAllMocks()
    setScreen(false, 1280)
    const wide = make({ collapsed: true })
    await nextTick()
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    expect((wide.find('.oc-block-shell-toggle').element as HTMLInputElement).checked).toBe(true)
  })
})
