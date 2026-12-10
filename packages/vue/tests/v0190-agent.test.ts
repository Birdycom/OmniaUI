// File: packages/vue/tests/v0190-agent.test.ts
// Map: useAgentBridge -> window.ocAgent on mount -> snapshot (opt-in form, password secret) -> destroy before unmount

import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { useAgentBridge } from '../src/composables/useAgentBridge'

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
})
