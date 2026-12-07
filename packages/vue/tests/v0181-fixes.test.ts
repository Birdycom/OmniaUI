// File: packages/vue/tests/v0181-fixes.test.ts
// Map: OcCommand (input is the combobox, row ids, aria-activedescendant follows the arrows, the list scrolls the active row
//      in view) -> useDialog (a parent that keeps :open="true" opens the dialog again after Escape / backdrop)
// Regression (0.18.1): OcCommand had no ids on its rows and no aria-activedescendant and did not scroll the active row into
// view; an OcModal whose parent keeps :open="true" (it ignores update:open) stayed closed after Escape while the prop said open.
import { beforeAll, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick, ref } from 'vue'
import { OcCommand, OcCommandGroup, OcCommandItem, OcModal } from '../src'

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
})

const ITEMS = [
  { label: 'New invoice', group: 'Invoices' },
  { label: 'All invoices', group: 'Invoices' },
  { label: 'Customer 1', group: 'Customers' },
  { label: 'Customer 2', group: 'Customers', disabled: true },
  { label: 'Customer 3', group: 'Customers' },
]

describe('OcCommand: ARIA 1.2 combobox', () => {
  it('the input is the combobox; it controls the list and points at the active row', () => {
    const w = mount(OcCommand, { props: { items: ITEMS } })
    const input = w.find('.oc-command-input')
    const list = w.find('.oc-command-list')
    expect(w.find('.oc-command').attributes('role')).toBeUndefined()
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-expanded')).toBe('true')
    expect(input.attributes('aria-autocomplete')).toBe('list')
    expect(input.attributes('aria-controls')).toBe(list.attributes('id'))
    const rows = w.findAll('.oc-command-item')
    const ids = rows.map((r) => r.attributes('id'))
    expect(new Set(ids).size).toBe(5)
    expect(input.attributes('aria-activedescendant')).toBe(ids[0])
  })

  it('the arrow keys move aria-activedescendant (skipping disabled rows) and the list scrolls the row into view', async () => {
    const w = mount(OcCommand, { props: { items: ITEMS }, attachTo: document.body })
    const input = w.find('.oc-command-input')
    const list = w.find('.oc-command-list').element as HTMLUListElement
    const rows = w.findAll('.oc-command-item').map((r) => r.element as HTMLElement)
    list.getBoundingClientRect = () => ({ top: 0, bottom: 100, left: 0, right: 200, width: 200, height: 100, x: 0, y: 0, toJSON() {} }) as DOMRect
    const box = (i: number) => () => {
      const top = i * 40 - list.scrollTop
      return { top, bottom: top + 40, left: 0, right: 200, width: 200, height: 40, x: 0, y: top, toJSON() {} } as DOMRect
    }
    const patch = () => w.findAll('.oc-command-item').forEach((r, i) => ((r.element as HTMLElement).getBoundingClientRect = box(i)))
    patch()
    await input.trigger('keydown', { key: 'ArrowDown' })
    patch()
    await input.trigger('keydown', { key: 'ArrowDown' })
    await nextTick()
    expect(input.attributes('aria-activedescendant')).toBe(rows[2].id)
    expect(list.scrollTop).toBe(20)
    patch()
    await input.trigger('keydown', { key: 'ArrowDown' })
    await nextTick()
    expect(input.attributes('aria-activedescendant')).toBe(rows[4].id)
    expect(list.scrollTop).toBe(100)
    w.unmount()
  })

  it('slotted rows get ids too; no active row when nothing matches', async () => {
    const w = mount(OcCommand, {
      slots: { default: () => h(OcCommandGroup, { label: 'Invoices' }, () => [h(OcCommandItem, { value: 'new' }, () => 'New invoice')]) },
    })
    const row = w.find('.oc-command-item')
    expect(row.attributes('id')).toMatch(/\S/)
    expect(w.find('.oc-command-input').attributes('aria-activedescendant')).toBe(row.attributes('id'))
    await w.find('.oc-command-input').setValue('zzz')
    expect(w.find('.oc-command-input').attributes('aria-activedescendant')).toBeUndefined()
  })
})

describe('OcCommand: label, stable row ids and scroll after typing (bugscan 0.18.1)', () => {
  it('the input is named by label (default Search commands, as React and Blade)', () => {
    expect(mount(OcCommand, { props: { items: ITEMS } }).find('.oc-command-input').attributes('aria-label')).toBe('Search commands')
    expect(mount(OcCommand, { props: { items: ITEMS, label: 'Find' } }).find('.oc-command-input').attributes('aria-label')).toBe('Find')
  })

  it('an aria-label on OcCommand names the input, not the root; an empty label falls back (round 2)', () => {
    const w = mount(OcCommand, { props: { items: ITEMS }, attrs: { 'aria-label': 'Quick actions', id: 'cmd' } })
    expect(w.find('.oc-command').attributes('aria-label')).toBeUndefined()
    expect(w.find('.oc-command').attributes('id')).toBe('cmd')
    expect(w.find('.oc-command-input').attributes('aria-label')).toBe('Quick actions')
    const by = mount(OcCommand, { props: { items: ITEMS }, attrs: { 'aria-labelledby': 'cmd-title' } })
    expect(by.find('.oc-command').attributes('aria-labelledby')).toBeUndefined()
    expect(by.find('.oc-command-input').attributes('aria-labelledby')).toBe('cmd-title')
    expect(by.find('.oc-command-input').attributes('aria-label')).toBeUndefined()
    expect(mount(OcCommand, { props: { items: ITEMS, label: '' } }).find('.oc-command-input').attributes('aria-label')).toBe('Search commands')
  })

  it('a row keeps its id when the list is filtered or rows are added before it', async () => {
    const w = mount(OcCommand, { props: { items: ITEMS } })
    const idOf = (text: string) => w.findAll('.oc-command-item').find((r) => r.text() === text)!.attributes('id')
    const before = idOf('Customer 3')
    await w.find('.oc-command-input').setValue('customer 3')
    expect(idOf('Customer 3')).toBe(before)
    await w.find('.oc-command-input').setValue('')
    await w.setProps({ items: [{ label: 'First' }, ...ITEMS] })
    expect(idOf('Customer 3')).toBe(before)
  })

  it('after typing the (new) active row is scrolled into view, not only after the arrow keys', async () => {
    const w = mount(OcCommand, { props: { items: ITEMS }, attachTo: document.body })
    const list = w.find('.oc-command-list').element as HTMLUListElement
    list.getBoundingClientRect = () => ({ top: 0, bottom: 100, left: 0, right: 200, width: 200, height: 100, x: 0, y: 0, toJSON() {} }) as DOMRect
    list.scrollTop = 200 // the user scrolled down
    // the rows have their place in the full list (40px each, row n at n * 40)
    const place = (el: HTMLElement, n: number) => (el.getBoundingClientRect = () => {
      const top = n * 40 - list.scrollTop
      return { top, bottom: top + 40, left: 0, right: 200, width: 200, height: 40, x: 0, y: top, toJSON() {} } as DOMRect
    })
    const proto = HTMLElement.prototype.getBoundingClientRect
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.classList.contains('oc-command-item')) {
        place(this, [...this.parentElement!.querySelectorAll('.oc-command-item')].indexOf(this))
        return this.getBoundingClientRect()
      }
      return proto.call(this)
    }
    await w.find('.oc-command-input').setValue('invoice')
    await nextTick()
    await nextTick()
    HTMLElement.prototype.getBoundingClientRect = proto
    const active = w.find('.oc-command-input').attributes('aria-activedescendant')
    expect(active).toBe(w.findAll('.oc-command-item')[0].attributes('id'))
    expect(list.scrollTop).toBe(0)
    w.unmount()
  })
})

describe('useDialog: controlled open', () => {
  it('a parent that keeps :open="true" (it ignores update:open) opens the dialog again after a native close', async () => {
    const refused: boolean[] = []
    const w = mount(OcModal, { props: { open: true, 'onUpdate:open': (v: boolean) => refused.push(v) }, slots: { default: () => 'Body' }, attachTo: document.body })
    await nextTick()
    const dialog = w.find('dialog').element as HTMLDialogElement
    expect(dialog.open).toBe(true)
    dialog.close() // what Escape or a backdrop click does natively
    await nextTick()
    await nextTick()
    expect(refused).toEqual([false])
    expect(dialog.open).toBe(true)
    w.unmount()
  })

  it('v-model: the close sticks and the dialog opens again later', async () => {
    const open = ref(true)
    const w = mount({ setup: () => () => h(OcModal, { open: open.value, 'onUpdate:open': (v: boolean) => (open.value = v) }, () => 'Body') }, { attachTo: document.body })
    await nextTick()
    const dialog = w.find('dialog').element as HTMLDialogElement
    dialog.close()
    await nextTick()
    await nextTick()
    expect(open.value).toBe(false)
    expect(dialog.open).toBe(false)
    open.value = true
    await nextTick()
    await nextTick()
    expect(dialog.open).toBe(true)
    w.unmount()
  })
})

describe('OcCommand: a value with a tilde never meets a repeat (round 3)', () => {
  it('values x, x and x~2 get three different row ids', () => {
    const w = mount(OcCommand, { props: { items: [{ label: 'One', value: 'x' }, { label: 'Two', value: 'x' }, { label: 'Three', value: 'x~2' }] } })
    const ids = w.findAll('.oc-command-item').map((r) => r.attributes('id')!.replace(/^.*-option-/, ''))
    expect(ids).toEqual(['x', 'x--2', 'x_7e_2'])
  })
})
