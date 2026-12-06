// File: packages/vue/tests/v0180-tabs-a11y.test.ts
// Regression (0.18.0): a compound tab pointed aria-controls at its panel id even when no OcTabsContent for that value was
// rendered (a panel that is not in the DOM). aria-controls now only appears while the panel is mounted; force-mount is unchanged.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref } from 'vue'
import OcTabs from '../src/components/OcTabs.vue'
import OcTabsList from '../src/components/OcTabsList.vue'
import OcTabsTrigger from '../src/components/OcTabsTrigger.vue'
import OcTabsContent from '../src/components/OcTabsContent.vue'
import { createSSRApp } from 'vue'
import { renderToString } from '@vue/server-renderer'

const OnlyActive = defineComponent({
  setup() {
    const tab = ref('a')
    return () =>
      h(OcTabs, { name: 't', modelValue: tab.value, 'onUpdate:modelValue': (v: string | undefined) => { tab.value = v ?? 'a' } }, () => [
        h(OcTabsList, null, () => [h(OcTabsTrigger, { value: 'a' }, () => 'A'), h(OcTabsTrigger, { value: 'b' }, () => 'B')]),
        tab.value === 'a' ? h(OcTabsContent, { value: 'a' }, () => 'Panel A') : h(OcTabsContent, { value: 'b' }, () => 'Panel B'),
      ])
  },
})

describe('compound OcTabs aria-controls', () => {
  it('only points at panels that are in the DOM, also after switching', async () => {
    const w = mount(OnlyActive, { attachTo: document.body })
    await nextTick()
    expect(w.find('#t-tab-a').attributes('aria-controls')).toBe('t-a')
    expect(w.find('#t-tab-b').attributes('aria-controls')).toBeUndefined()
    for (const t of w.findAll('[aria-controls]')) expect(w.find(`#${t.attributes('aria-controls')}`).exists()).toBe(true)

    await w.find('#t-tab-b').trigger('click')
    await nextTick()
    expect(w.find('#t-tab-b').attributes('aria-controls')).toBe('t-b')
    expect(w.find('#t-tab-a').attributes('aria-controls')).toBeUndefined()
    w.unmount()
  })

  it('keeps aria-controls for every rendered panel (force-mount unchanged)', async () => {
    const w = mount(OcTabs, {
      props: { name: 'u', defaultValue: 'a' },
      slots: {
        default: () => [
          h(OcTabsList, null, () => [h(OcTabsTrigger, { value: 'a' }, () => 'A'), h(OcTabsTrigger, { value: 'b' }, () => 'B')]),
          h(OcTabsContent, { value: 'a' }, () => 'Panel A'),
          h(OcTabsContent, { value: 'b', forceMount: false }, () => 'Panel B'),
        ],
      },
    })
    await nextTick()
    expect(w.find('#u-tab-b').attributes('aria-controls')).toBe('u-b')
    expect(w.find('#u-b').exists()).toBe(true)
    expect(w.find('#u-b').text()).toBe('')
    expect(w.find('#u-a').text()).toBe('Panel A')
  })

  it('the props API in buttons mode is unchanged', () => {
    const w = mount(OcTabs, { props: { name: 'v', mode: 'buttons', tabs: [{ label: 'A' }, { label: 'B' }] } })
    expect(w.find('#v-tab-2').attributes('aria-controls')).toBe('v-2')
    expect(w.find('#v-2').exists()).toBe(true)
  })
  it('counts panels per value: two panels with one value, one removed, still points at the other', async () => {
    const both = ref(true)
    const Two = defineComponent({
      setup: () => () =>
        h(OcTabs, { name: 'w', defaultValue: 'a' }, () => [
          h(OcTabsList, null, () => [h(OcTabsTrigger, { value: 'a' }, () => 'A')]),
          h(OcTabsContent, { value: 'a' }, () => 'One'),
          both.value ? h(OcTabsContent, { value: 'a', key: 'two' }, () => 'Two') : null,
        ]),
    })
    const w = mount(Two)
    await nextTick()
    both.value = false
    await nextTick()
    await nextTick()
    expect(w.find('#w-tab-a').attributes('aria-controls')).toBe('w-a')
  })

  it('the server render keeps aria-controls, so hydration matches', async () => {
    const app = createSSRApp({
      render: () =>
        h(OcTabs, { name: 's', defaultValue: 'a' }, () => [
          h(OcTabsList, null, () => [h(OcTabsTrigger, { value: 'a' }, () => 'A'), h(OcTabsTrigger, { value: 'b' }, () => 'B')]),
          h(OcTabsContent, { value: 'a' }, () => 'A'),
          h(OcTabsContent, { value: 'b' }, () => 'B'),
        ]),
    })
    const html = await renderToString(app)
    expect(html).toContain('aria-controls="s-a"')
    expect(html).toContain('aria-controls="s-b"')
  })
})
