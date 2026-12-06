<!-- File: packages/vue/src/blockParts/OcAuthBlock.vue | Map: props (kind + frame + fields) -> page / split / minimal root -> form: logo tile, head, social, fields per kind, hint, submit, foot, legal -->
<!-- 0.18.1: the form action, logoHref, photo and every link go through safeHref like Href::safe in Blade (no javascript:, vbscript: or data:); an unsafe action leaves the attribute out, an unsafe logo link gives a <span> with the same class, other links without a safe href are their plain label. -->
<script setup lang="ts">
import { safeHref } from '../href'
/**
 * @internal Shared renderer of the auth page blocks (OcBlockLogin01..03, OcBlockSignup01..02, OcBlockOtp01..02,
 * OcBlockForgotPassword, OcBlockResetPassword). Not listed as a block: it lives outside src/blocks.
 * Emits `submit` (native SubmitEvent), `social` (index), `complete` (otp code).
 * Slots: default (replaces the fields; the submit button stays), panel (panel content), panel-logo, footer, legal.
 */
import { computed, h, ref } from 'vue'
import type { FunctionalComponent } from 'vue'
import { useUid } from '../composables/useUid'
import OcWebicon from '../components/OcWebicon.vue'
import OcPasswordInput from '../components/OcPasswordInput.vue'
import OcOtpInput from '../components/OcOtpInput.vue'
import { AUTH_ICONS } from './authBlock'
import type { AuthBlockAllProps, AuthBlockPanel } from './authBlock'

const props = withDefaults(defineProps<AuthBlockAllProps & { defaultPanel?: AuthBlockPanel }>(), {
  layout: 'card',
  socialPosition: 'top',
  headingLevel: 1,
  action: '#',
  method: 'post',
  emailLabel: 'E-mail',
  passwordLabel: 'Password',
  password: true,
  codeLabel: 'Verification code',
  length: 6,
})
const emit = defineEmits<{ submit: [event: SubmitEvent]; social: [index: number]; complete: [code: string] }>()
const code = defineModel<string>('code', { default: '' })
const id = useUid('oc-auth').replace(/[^\w-]/g, '')
const otp = ref(code.value)

const tile = computed(() => (props.icon === null ? null : props.icon ?? (props.layout === 'split' ? null : AUTH_ICONS[props.kind])))
const p = computed<AuthBlockPanel>(() => ({ ...props.defaultPanel, ...props.panel }))
const tone = computed(() => p.value.tone ?? 'image')
// Like Blade: quotes, brackets and backslashes are escaped so the photo URL cannot leave url('…').
const photoUrl = computed(() => safeHref(p.value.photo)?.replace(/[\r\n]/g, '').replace(/["'()\\]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()))
const panelStyle = computed(() => (tone.value === 'photo' && photoUrl.value ? { '--oc-authduo-photo': `url('${photoUrl.value}')` } : undefined))
const rootClass = computed(() =>
  props.layout === 'split'
    ? ['oc-block-authduo', props.reverse && 'oc-block-authduo--reverse', props.fullPage && 'oc-block-authduo--full']
    : props.layout === 'minimal'
      ? ['oc-block-authmin', props.fullPage && 'oc-block-authmin--full']
      : ['oc-block-authpage', !props.muted && 'oc-block-authpage--plain', props.fullPage && 'oc-block-authpage--full'],
)
const formClass = computed(() => ['oc-block-authcard', props.layout !== 'card' && 'oc-block-authcard--flat', props.wide && 'oc-block-authcard--wide'])
/** 0.18.0: show / hide texts of the password fields (undefined keeps the OcPasswordInput defaults). */
const pwTexts = computed(() => {
  const t: Record<string, string> = {}
  if (props.showPasswordLabel != null) t.showLabel = props.showPasswordLabel
  if (props.hidePasswordLabel != null) t.hideLabel = props.hidePasswordLabel
  if (props.togglePasswordLabel != null) t.toggleLabel = props.togglePasswordLabel
  return t
})
const hasSocial = computed(() => (props.social?.length ?? 0) > 0)
/** A div with class `cls`, or only its children when `cls` is empty (the card / minimal layouts have no grid). */
const Wrap: FunctionalComponent<{ cls?: string }> = (wp, { slots }) => (wp.cls ? h('div', { class: wp.cls }, slots.default?.()) : slots.default?.())
const onCode = (v: string) => {
  otp.value = v
  code.value = v
}
</script>

<template>
  <div :class="rootClass">
    <Wrap :cls="layout === 'split' ? 'oc-block-authduo-grid' : undefined">
      <aside v-if="layout === 'split'" :class="['oc-block-authduo-panel', `oc-block-authduo-panel--${tone}`]" :style="panelStyle">
        <slot name="panel">
          <component :is="safeHref(p.logoHref ?? '/') ? 'a' : 'span'" v-if="p.logo || p.logoHref || $slots['panel-logo']" class="oc-block-authduo-logo" :href="safeHref(p.logoHref ?? '/')"><slot name="panel-logo"><OcWebicon name="mdi:layers-outline" bare fallback="iconify" /> {{ p.logo }}</slot></component>
          <blockquote v-if="p.quote" class="oc-block-authduo-quote">
            <p>{{ p.quote }}</p>
            <footer v-if="p.quoteAuthor">{{ p.quoteAuthor }}</footer>
          </blockquote>
        </slot>
      </aside>
      <Wrap :cls="layout === 'split' ? 'oc-block-authduo-form' : undefined">
        <form :class="formClass" :action="safeHref(action)" :method="method" :novalidate="noValidate || undefined" @submit="emit('submit', $event as SubmitEvent)">
          <span v-if="tile" class="oc-block-authcard-logo"><OcWebicon :name="tile" bare fallback="iconify" /></span>
          <div v-if="title || text" class="oc-block-authcard-head">
            <component :is="headingLevel === 2 ? 'h2' : 'h1'" v-if="title" class="oc-block-authcard-title">{{ title }}</component>
            <p v-if="text" class="oc-block-authcard-text">{{ text }}</p>
          </div>
          <template v-if="hasSocial && socialPosition === 'top'">
            <div class="oc-block-authsocial"><button v-for="(s, i) in social" :key="i" class="oc-btn oc-btn--outline" type="button" @click="emit('social', i)">{{ s }}</button></div>
            <div v-if="dividerLabel" class="oc-separator-text">{{ dividerLabel }}</div>
          </template>
          <div class="oc-block-authcard-fields">
            <slot>
              <div v-if="kind === 'signup' && nameLabel" class="oc-field">
                <label class="oc-field-label" :for="`${id}-name`">{{ nameLabel }}</label>
                <input :id="`${id}-name`" class="oc-input" name="name" type="text" autocomplete="name" required :placeholder="namePlaceholder" />
              </div>
              <div v-if="kind === 'login' || kind === 'signup' || kind === 'forgot'" class="oc-field">
                <label class="oc-field-label" :for="`${id}-email`">{{ emailLabel }}</label>
                <input :id="`${id}-email`" class="oc-input" name="email" type="email" :autocomplete="kind === 'signup' ? 'email' : 'username'" required :placeholder="emailPlaceholder" />
              </div>
              <div v-if="(kind === 'login' && password) || kind === 'signup' || kind === 'reset'" class="oc-field">
                <label class="oc-field-label" :for="`${id}-password`">{{ passwordLabel }}</label>
                <OcPasswordInput v-bind="pwTexts" :id="`${id}-password`" name="password" :autocomplete="kind === 'login' ? 'current-password' : 'new-password'" required />
              </div>
              <div v-if="(kind === 'signup' || kind === 'reset') && confirmLabel" class="oc-field">
                <label class="oc-field-label" :for="`${id}-confirm`">{{ confirmLabel }}</label>
                <OcPasswordInput v-bind="pwTexts" :id="`${id}-confirm`" name="password_confirmation" autocomplete="new-password" required />
              </div>
              <div v-if="kind === 'login' && (rememberLabel || forgot)" class="oc-block-authcard-row">
                <label v-if="rememberLabel"><input class="oc-checkbox" type="checkbox" name="remember" /> {{ rememberLabel }}</label>
                <a v-if="forgot && safeHref(forgot.href)" class="oc-link" :href="safeHref(forgot.href)">{{ forgot.label }}</a>
              </div>
              <label v-if="kind === 'signup' && terms"><input class="oc-checkbox" type="checkbox" name="terms" required /> {{ terms }}<template v-if="termsLink">{{ ' ' }}<a v-if="safeHref(termsLink.href)" class="oc-link" :href="safeHref(termsLink.href)">{{ termsLink.label }}</a><span v-else>{{ termsLink.label }}</span></template></label>
              <div v-if="kind === 'otp'" class="oc-field">
                <label class="oc-field-label" :for="`${id}-code`">{{ codeLabel }}</label>
                <OcOtpInput :id="`${id}-code`" name="code" :length="length" :model-value="otp" @update:model-value="onCode" @complete="emit('complete', $event)" />
                <p v-if="description" class="oc-field-description">{{ description }}</p>
              </div>
            </slot>
            <p v-if="hint" class="oc-block-authcard-hint">{{ hint }}</p>
            <button class="oc-btn oc-block-authcard-submit" type="submit">{{ submitLabel }}</button>
          </div>
          <template v-if="hasSocial && socialPosition === 'bottom'">
            <div v-if="dividerLabel" class="oc-separator-text">{{ dividerLabel }}</div>
            <div class="oc-block-authsocial"><button v-for="(s, i) in social" :key="i" class="oc-btn oc-btn--outline" type="button" @click="emit('social', i)">{{ s }}</button></div>
          </template>
          <p v-if="$slots.footer || footer || footerLink" class="oc-block-authcard-foot"><slot name="footer">{{ footer }}{{ footer && footerLink ? ' ' : '' }}<template v-if="footerLink"><a v-if="safeHref(footerLink.href)" :href="safeHref(footerLink.href)">{{ footerLink.label }}</a><span v-else>{{ footerLink.label }}</span></template></slot></p>
          <p v-if="$slots.legal || legal" class="oc-block-authcard-legal"><slot name="legal">{{ legal }}<template v-for="(l, i) in legalLinks ?? []" :key="i">{{ i === 0 ? ' ' : ' and ' }}<a v-if="safeHref(l.href)" :href="safeHref(l.href)">{{ l.label }}</a><span v-else>{{ l.label }}</span></template><template v-if="legalLinks?.length">.</template></slot></p>
        </form>
      </Wrap>
    </Wrap>
  </div>
</template>
