import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { OcToastContainer, useToast } from '../src'

// 0.19.0: OcToastContainer sits on popover="manual" in the top layer, above an open modal dialog.
describe('0.19.0 toast container top layer', () => {
  const proto = HTMLElement.prototype as unknown as Record<string, unknown>
  let show: ReturnType<typeof vi.fn>
  let hide: ReturnType<typeof vi.fn>

  beforeEach(() => {
    show = vi.fn()
    hide = vi.fn()
    proto.showPopover = show
    proto.hidePopover = hide
  })

  afterEach(() => {
    useToast().clear()
    delete proto.showPopover
    delete proto.hidePopover
  })

  it('puts the container on popover="manual" and shows it when toasts arrive', async () => {
    const w = mount(OcToastContainer)
    expect(w.find('.oc-toast-container').attributes('popover')).toBe('manual')
    useToast().push({ title: 'Saved', variant: 'success' })
    await nextTick()
    expect(w.findAll('.oc-toast')).toHaveLength(1)
    expect(show).toHaveBeenCalled()
    w.unmount()
  })

  it('renders no popover attribute when static', async () => {
    const w = mount(OcToastContainer, { props: { static: true } })
    expect(w.find('.oc-toast-container').attributes('popover')).toBeUndefined()
    useToast().push({ title: 'Saved', variant: 'success' })
    await nextTick()
    expect(w.findAll('.oc-toast')).toHaveLength(1)
    expect(show).not.toHaveBeenCalled()
    w.unmount()
  })

  it('moves into an open modal dialog (else the toasts are inert) and back when it closes', async () => {
    const dialog = document.createElement('dialog')
    document.body.append(dialog)
    const realQsa = document.querySelectorAll.bind(document)
    let modalOpen = true
    const qsa = vi.spyOn(document, 'querySelectorAll').mockImplementation(((sel: string) =>
      sel === 'dialog:modal' ? (modalOpen ? [dialog] : []) : realQsa(sel)) as typeof document.querySelectorAll)
    const w = mount(OcToastContainer, { attachTo: document.body, attrs: { 'data-test': 'toasts' } })
    useToast().push({ title: 'Saved', variant: 'success' })
    await nextTick()
    await nextTick()
    const box = dialog.querySelector<HTMLElement>('.oc-toast-container')
    expect(box?.textContent).toContain('Saved')
    expect(box?.getAttribute('data-test')).toBe('toasts')
    expect(show).toHaveBeenCalled()

    modalOpen = false
    dialog.dispatchEvent(new Event('close'))
    await nextTick()
    await nextTick()
    expect(dialog.querySelector('.oc-toast-container')).toBeNull()
    expect(document.querySelector('.oc-toast-container')?.textContent).toContain('Saved')
    w.unmount()
    qsa.mockRestore()
    dialog.remove()
  })

  // Rescan 0.19.0: the dialog on top is the one opened last, not the last one in the page; a dialog that opens while a
  // toast is showing takes the container along.
  const flush = async () => {
    await Promise.resolve()
    await nextTick()
    await nextTick()
  }
  function setup() {
    const first = document.createElement('dialog')
    const second = document.createElement('dialog')
    document.body.append(first, second)
    const realQsa = document.querySelectorAll.bind(document)
    const qsa = vi.spyOn(document, 'querySelectorAll').mockImplementation(((sel: string) =>
      realQsa(sel === 'dialog:modal' ? 'dialog[open]' : sel)) as typeof document.querySelectorAll)
    const w = mount(OcToastContainer, { attachTo: document.body })
    const done = () => { w.unmount(); qsa.mockRestore(); first.remove(); second.remove() }
    return { first, second, done }
  }

  it('moves into the dialog opened last, also when it comes earlier in the page', async () => {
    const { first, second, done } = setup()
    second.setAttribute('open', '')
    await flush()
    first.setAttribute('open', '')
    await flush()
    useToast().push({ title: 'Saved', variant: 'success', duration: 0 })
    await flush()
    expect(first.querySelector('.oc-toast-container')?.textContent).toContain('Saved')
    expect(second.querySelector('.oc-toast-container')).toBeNull()
    first.removeAttribute('open')
    await flush()
    expect(second.querySelector('.oc-toast-container')?.textContent).toContain('Saved')
    second.removeAttribute('open')
    await flush()
    expect(document.querySelector('dialog .oc-toast-container')).toBeNull()
    expect(document.querySelector('.oc-toast-container')?.textContent).toContain('Saved')
    done()
  })

  it('a dialog that opens after the toast takes the container along', async () => {
    const { first, done } = setup()
    useToast().push({ title: 'Saved', variant: 'success', duration: 0 })
    await flush()
    expect(document.querySelector('dialog .oc-toast-container')).toBeNull()
    first.setAttribute('open', '')
    await flush()
    expect(first.querySelector('.oc-toast-container')?.textContent).toContain('Saved')
    done()
  })
})
