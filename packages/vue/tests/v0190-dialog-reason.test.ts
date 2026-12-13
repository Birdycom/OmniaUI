import { beforeAll, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick } from 'vue'
import { OcCommand, OcDialog, OcDialogClose, OcDialogContent, OcDialogTrigger, OcModal } from '../src'

// jsdom has no <dialog> behaviour yet.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
})

describe('0.19.0 dialog open-change', () => {
  it('OcModal close button reports close/user and update:open', async () => {
    const w = mount(OcModal, { props: { open: true, closeButton: true, title: 'Edit' }, attachTo: document.body })
    await w.find('.oc-modal-close').trigger('click')
    expect(w.emitted('open-change')![0]).toEqual([false, { reason: 'close', source: 'user' }])
    expect(w.emitted('update:open')![0]).toEqual([false])
    w.unmount()
  })

  it('OcModal Escape keydown labels the next close as escape/user', async () => {
    const w = mount(OcModal, { props: { open: true }, attachTo: document.body })
    const dialog = w.find('dialog.oc-modal').element as HTMLDialogElement
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    dialog.close()
    await nextTick()
    const events = w.emitted('open-change')!
    expect(events[events.length - 1]).toEqual([false, { reason: 'escape', source: 'user' }])
    w.unmount()
  })

  it('OcModal pointerdown on the dialog labels the next close as backdrop/user', async () => {
    const w = mount(OcModal, { props: { open: true }, attachTo: document.body })
    const dialog = w.find('dialog.oc-modal').element as HTMLDialogElement
    dialog.dispatchEvent(new Event('pointerdown'))
    dialog.close()
    await nextTick()
    const events = w.emitted('open-change')!
    expect(events[events.length - 1]).toEqual([false, { reason: 'backdrop', source: 'user' }])
    w.unmount()
  })

  it('OcModal native close() without interaction reports close/api', async () => {
    const w = mount(OcModal, { props: { open: true }, attachTo: document.body })
    const dialog = w.find('dialog.oc-modal').element as HTMLDialogElement
    dialog.close()
    await nextTick()
    const events = w.emitted('open-change')!
    expect(events[events.length - 1]).toEqual([false, { reason: 'close', source: 'api' }])
    w.unmount()
  })

  it('OcModal exposed close() reports close/api', async () => {
    const w = mount(OcModal, { props: { open: true }, attachTo: document.body })
    ;(w.vm as unknown as { close: () => void }).close()
    await nextTick()
    const events = w.emitted('open-change')!
    expect(events[events.length - 1]).toEqual([false, { reason: 'close', source: 'api' }])
    w.unmount()
  })

  it('compound OcDialog reports open/user on the trigger and close/user on the close button', async () => {
    const w = mount(
      defineComponent({
        render: () =>
          h(OcDialog, null, {
            default: () => [
              h(OcDialogTrigger, null, { default: () => 'Open' }),
              h(OcDialogContent, null, { default: () => h(OcDialogClose, null, { default: () => 'Done' }) }),
            ],
          }),
      }),
      { attachTo: document.body },
    )
    const trigger = w.findAll('button').find((b) => b.text() === 'Open')!
    await trigger.trigger('click')
    await nextTick()
    expect(w.findComponent(OcDialog).emitted('open-change')![0]).toEqual([true, { reason: 'open', source: 'user' }])
    const done = w.findAll('button').find((b) => b.text() === 'Done')!
    await done.trigger('click')
    await nextTick()
    const events = w.findComponent(OcDialog).emitted('open-change')!
    expect(events[events.length - 1]).toEqual([false, { reason: 'close', source: 'user' }])
    w.unmount()
  })
})

describe('0.19.0 OcCommand details', () => {
  it('select and query-change carry { reason, source }', async () => {
    const w = mount(OcCommand, { props: { items: [{ label: 'New invoice' }] } })
    const input = w.find('input')
    await input.setValue('new')
    expect(w.emitted('query-change')!.at(-1)).toEqual(['new', { reason: 'input', source: 'user' }])
    await input.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('select')![0][1]).toEqual({ reason: 'select', source: 'user' })
    await input.setValue('')
    expect(w.emitted('query-change')!.at(-1)).toEqual(['', { reason: 'clear', source: 'user' }])
  })
})
