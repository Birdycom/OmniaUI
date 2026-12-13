// File: packages/vue/tests/v0190-agent.test.ts
// Map: useAgentBridge -> window.ocAgent on mount -> snapshot (opt-in form, password secret) -> destroy before unmount

import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { useAgentBridge } from '../src/composables/useAgentBridge'
import { OcCopyField, OcPasswordInput } from '../src'

const Demo = defineComponent({
  setup() {
    const bridge = useAgentBridge({ global: true })
    return { bridge }
  },
  render() {
    return h('form', { 'data-agent': '' }, [
      h('label', { for: 'agent-v' }, 'Customer'),
      h('input', { id: 'agent-v', value: 'Customer 1' }),
      h('input', { type: 'password', 'aria-label': 'Password', value: 'hunter2' }),
    ])
  },
})

describe('useAgentBridge 0.19.0', () => {
  it('starts the bridge on mount, keeps the password secret and stops before unmount', () => {
    const wrapper = mount(Demo, { attachTo: document.body })
    expect(window.ocAgent).toBeDefined()
    expect(window.ocAgent).toBe(wrapper.vm.bridge)
    const snap = window.ocAgent!.snapshot()
    expect(snap.elements.find((e) => e.name === 'Customer')?.value).toBe('Customer 1')
    expect(snap.elements.find((e) => e.name === 'Password')?.secret).toBe(true)
    expect(JSON.stringify(snap)).not.toContain('hunter2')
    wrapper.unmount()
    expect(window.ocAgent).toBeUndefined()
  })

  it('OcPasswordInput has autocomplete current-password by default (overridable) and stays secret after show', async () => {
    const Login = defineComponent({
      setup() {
        return { bridge: useAgentBridge() }
      },
      render() {
        return h('form', { 'data-agent': '' }, [h(OcPasswordInput, { 'aria-label': 'Password', modelValue: 'hunter2' })])
      },
    })
    const wrapper = mount(Login, { attachTo: document.body })
    expect(wrapper.find('input').attributes('autocomplete')).toBe('current-password')
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('input').attributes('type')).toBe('text')
    const snap = wrapper.vm.bridge!.snapshot()
    expect(snap.elements.find((e) => e.name === 'Password')?.secret).toBe(true)
    expect(JSON.stringify(snap)).not.toContain('hunter2')
    wrapper.unmount()
    const custom = mount(OcPasswordInput, { attrs: { autocomplete: 'new-password' } })
    expect(custom.find('input').attributes('autocomplete')).toBe('new-password')
  })

  it('a masked OcCopyField stays secret after Show value', async () => {
    const Keys = defineComponent({
      setup() {
        return { bridge: useAgentBridge() }
      },
      render() {
        return h('div', { 'data-agent': '' }, [h(OcCopyField, { label: 'API key', value: 'sk_live_company1', masked: true })])
      },
    })
    const wrapper = mount(Keys, { attachTo: document.body })
    await wrapper.find('.oc-copy-field-toggle').trigger('click')
    expect(wrapper.find('input.oc-copy-field-value').attributes('type')).toBe('text')
    const snap = wrapper.vm.bridge!.snapshot()
    expect(snap.elements.find((e) => e.name === 'API key')?.secret).toBe(true)
    expect(JSON.stringify(snap) + wrapper.vm.bridge!.snapshot({ format: 'text' })).not.toContain('sk_live')
    wrapper.unmount()
  })
})
