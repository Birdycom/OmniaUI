// File: packages/vue/tests/v0180-rich-text.test.ts
// Map: OcRichText markup (toolbar, OcWebicon, tooltips, popover, hidden input) -> v-model in and out (sanitized, XSS) -> not written
//      during focus -> disabled / readOnly -> missing sanitizer
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref } from 'vue'
import Squire from 'squire-rte'
import DOMPurify from 'dompurify'
import OcRichText from '../src/components/OcRichText.vue'

describe('OcRichText (0.18.0)', () => {
  it('renders the toolbar, binds the engine and sanitizes the model value', async () => {
    const w = mount(OcRichText, {
      attachTo: document.body,
      props: { engine: Squire, sanitize: DOMPurify, name: 'body', label: 'Mail text', modelValue: '<div>Dear {customer}<img src=x onerror="alert(1)"></div>' },
    })
    await nextTick()
    const bar = w.find('.oc-rich-text__toolbar[role="toolbar"]')
    expect(bar.findAll('.oc-toggle-group')).toHaveLength(5)
    const bold = bar.find('[data-oc-rt="bold"]')
    expect(bold.attributes('data-tooltip')).toBe('Bold (Ctrl+B)')
    expect(bold.attributes('title')).toBeUndefined()
    expect(bold.find('svg[data-webicon="mdi:format-bold"]').exists()).toBe(true)
    expect(bar.find('[data-oc-rt="link"]').attributes('popovertarget')).toBe(w.find('.oc-rich-text__link').attributes('id'))
    const content = w.find('.oc-rich-text__content')
    expect(content.attributes('contenteditable')).toBe('true')
    expect(content.attributes('aria-label')).toBe('Mail text')
    expect(content.element.innerHTML).toBe('<div>Dear {customer}</div>')
    w.unmount()
  })

  it('v-model: a command emits the new HTML; a new model value waits until the text loses focus', async () => {
    const html = ref('<div>One</div>')
    const Host = defineComponent({
      setup: () => () => h(OcRichText, { engine: Squire, sanitize: DOMPurify, modelValue: html.value, 'onUpdate:modelValue': (v: string) => { html.value = v } }),
    })
    const w = mount(Host, { attachTo: document.body })
    await nextTick()
    const content = w.find('.oc-rich-text__content').element as HTMLElement
    content.focus()
    const range = document.createRange()
    range.selectNodeContents(content.querySelector('div')!)
    getSelection()!.removeAllRanges()
    getSelection()!.addRange(range)
    await w.find('[data-oc-rt="underline"]').trigger('click')
    expect(html.value).toBe('<div><u>One</u></div>')
    html.value = '<div>Two</div>'
    await nextTick()
    expect(content.innerHTML).toBe('<div><u>One</u></div>')
    content.blur()
    expect(content.innerHTML).toBe('<div>Two</div>')
    w.unmount()
  })

  it('disabled and readOnly lock the text and the toolbar; paper adds its class', async () => {
    const w = mount(OcRichText, { attachTo: document.body, props: { engine: Squire, sanitize: DOMPurify, disabled: true, paper: true } })
    await nextTick()
    expect(w.classes()).toContain('oc-rich-text--paper')
    expect(w.find('.oc-rich-text__content').attributes('contenteditable')).toBe('false')
    expect(w.findAll('[data-oc-rt]').every((b) => (b.element as HTMLButtonElement).disabled)).toBe(true)
    await w.setProps({ disabled: false, readOnly: true })
    expect(w.find('.oc-rich-text__content').attributes('aria-readonly')).toBe('true')
    w.unmount()
  })

  it('without a sanitizer nothing is editable and the notice says why', async () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {})
    const w = mount(OcRichText, { attachTo: document.body, props: { engine: Squire, sanitize: undefined as never } })
    await nextTick()
    expect(w.find('[contenteditable]').exists()).toBe(false)
    expect(w.find('.oc-rich-text__notice').text()).toMatch(/DOMPurify/)
    err.mockRestore()
    w.unmount()
  })
})
