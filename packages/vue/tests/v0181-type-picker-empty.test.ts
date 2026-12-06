// File: packages/vue/tests/v0181-type-picker-empty.test.ts
// Map: OcBlockTypePicker without options -> renders the "no items" text
// Regression (0.18.1): without demo content OcBlockTypePicker crashed when options was left out.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import type { Component } from 'vue'
import { OcBlockTypePicker } from '../src'

describe('0.18.1 OcBlockTypePicker without options', () => {
  it('renders the empty text instead of crashing', () => {
    const wrapper = mount(OcBlockTypePicker as Component)
    expect(wrapper.find('.oc-block-type-picker-empty').text()).toBe('No block types yet.')
    expect(wrapper.find('input[type="radio"]').exists()).toBe(false)
  })
})
