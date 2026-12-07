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
    expect(w.attributes('popover')).toBe('manual')
    useToast().push({ title: 'Saved', variant: 'success' })
    await nextTick()
    expect(w.findAll('.oc-toast')).toHaveLength(1)
    expect(show).toHaveBeenCalled()
    w.unmount()
  })

  it('renders no popover attribute when static', async () => {
    const w = mount(OcToastContainer, { props: { static: true } })
    expect(w.attributes('popover')).toBeUndefined()
    useToast().push({ title: 'Saved', variant: 'success' })
    await nextTick()
    expect(w.findAll('.oc-toast')).toHaveLength(1)
    expect(show).not.toHaveBeenCalled()
    w.unmount()
  })
})
