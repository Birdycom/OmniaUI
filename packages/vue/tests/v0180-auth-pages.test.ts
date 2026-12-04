// File: packages/vue/tests/v0180-auth-pages.test.ts
// Regression (0.18.0, auth page blocks): (7) fullPage fills the viewport without the frame; (8) without props no demo
// content (links to "#", demo e-mail, names, quotes, social buttons); (9) password show / hide texts as props and
// noValidate turns the browser's own messages off.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import OcBlockLogin01 from '../src/blocks/OcBlockLogin01.vue'
import OcBlockLogin02 from '../src/blocks/OcBlockLogin02.vue'
import OcBlockLogin03 from '../src/blocks/OcBlockLogin03.vue'
import OcBlockSignup01 from '../src/blocks/OcBlockSignup01.vue'
import OcBlockSignup02 from '../src/blocks/OcBlockSignup02.vue'
import OcBlockOtp01 from '../src/blocks/OcBlockOtp01.vue'
import OcBlockOtp02 from '../src/blocks/OcBlockOtp02.vue'
import OcBlockForgotPassword from '../src/blocks/OcBlockForgotPassword.vue'
import OcBlockResetPassword from '../src/blocks/OcBlockResetPassword.vue'

const ALL = { OcBlockLogin01, OcBlockLogin02, OcBlockLogin03, OcBlockSignup01, OcBlockSignup02, OcBlockOtp01, OcBlockOtp02, OcBlockForgotPassword, OcBlockResetPassword }

describe('auth page blocks 0.18.0', () => {
  it.each(Object.entries(ALL))('%s shows no demo content without props', (_, Block) => {
    const w = mount(Block as never)
    expect(w.find('a[href="#"]').exists()).toBe(false)
    for (const sel of ['.oc-block-authcard-foot', '.oc-block-authcard-legal', '.oc-block-authsocial', '.oc-block-authduo-quote', '.oc-block-authduo-logo']) expect(w.find(sel).exists()).toBe(false)
    expect(w.html()).not.toMatch(/company1|Company 1|Contact 1|Customer \d/)
    for (const input of w.findAll('input')) expect(input.attributes('placeholder')).toBeUndefined()
  })

  it('fullPage: --full on the card, split and minimal root', () => {
    expect(mount(OcBlockLogin01, { props: { fullPage: true } }).classes()).toEqual(['oc-block-authpage', 'oc-block-authpage--plain', 'oc-block-authpage--full'])
    expect(mount(OcBlockLogin02, { props: { fullPage: true } }).classes()).toEqual(['oc-block-authduo', 'oc-block-authduo--full'])
    expect(mount(OcBlockLogin01, { props: { layout: 'minimal', fullPage: true } }).classes()).toEqual(['oc-block-authmin', 'oc-block-authmin--full'])
  })

  it('noValidate: novalidate on the form, fields keep required and type=email', () => {
    const w = mount(OcBlockLogin01, { props: { noValidate: true } })
    expect(w.find('form').attributes('novalidate')).toBeDefined()
    expect(w.find('input[name=email]').attributes('type')).toBe('email')
    expect(mount(OcBlockLogin01).find('form').attributes('novalidate')).toBeUndefined()
  })

  it('password show / hide texts are props', () => {
    for (const Block of [OcBlockLogin01, OcBlockSignup01, OcBlockResetPassword]) {
      const w = mount(Block as unknown as typeof OcBlockLogin01, { props: { showPasswordLabel: 'Tonen', hidePasswordLabel: 'Verbergen', togglePasswordLabel: 'Wachtwoord tonen' } })
      const buttons = w.findAll('.oc-input-reveal-button')
      expect(buttons.length).toBeGreaterThan(0)
      for (const b of buttons) {
        expect(b.text()).toBe('Tonen')
        expect(b.attributes('aria-label')).toBe('Wachtwoord tonen')
      }
    }
    expect(mount(OcBlockLogin01).find('.oc-input-reveal-button').text()).toBe('Show')
  })
})
