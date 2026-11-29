// File: packages/vue/tests/v0180-showcase.test.ts
// Map: OcBlockShowcase without cardMin -> the snippet's grid (.oc-card-grid--min-20, no style attribute); another cardMin
//      -> --oc-card-min (0.18.0: React, Vue, Blade and the snippet share the 20rem default)

import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import OcBlockShowcase from '../src/blocks/OcBlockShowcase.vue'

const projects = [{ href: '/p1', name: 'Project 1' }]

describe('OcBlockShowcase card width (0.18.0)', () => {
  it('uses the snippet default 20rem as a modifier class, without a style attribute', () => {
    const grid = mount(OcBlockShowcase, { props: { title: 'Websites', projects } }).find('.oc-card-grid')
    expect(grid.classes()).toEqual(['oc-card-grid', 'oc-card-grid--min-20'])
    expect(grid.attributes('style')).toBeUndefined()
  })

  it('sets --oc-card-min for another width and drops the default class', () => {
    const grid = mount(OcBlockShowcase, { props: { title: 'Websites', projects, cardMin: '14rem' } }).find('.oc-card-grid')
    expect(grid.classes()).toEqual(['oc-card-grid'])
    expect(grid.attributes('style')).toContain('--oc-card-min: 14rem')
  })
})
