<!-- File: packages/vue/src/components/OcPrice.vue | Map: props -> formatted amounts -> main line, note, alternative -->
<script setup lang="ts">
import { plainText } from '../text'
/** A price with old price, discount, VAT note and the other amount (same markup as snippets/price.html).
 *  0.18.1: NaN / Infinity format as 0 (no "€ NaN", like the Blade price), a bad locale or currency falls back to
 *  "en" / "EUR" ("nl_BE" works as "nl-BE"), -0,004 shows 0,00 without a minus sign. */
const props = withDefaults(defineProps<{
  amount: number | string
  old?: number | string
  discount?: string
  note?: string
  alt?: string
  currency?: string
  locale?: string
  size?: 'sm' | 'md' | 'lg'
  sale?: boolean
  inline?: boolean
  end?: boolean
}>(), { currency: 'EUR', locale: 'nl-BE', size: 'md' })
/** 0.18.1: numeric text ("4.95") formats as an amount like Blade (Money::isNumberLike); the text "NaN" / "Infinity"
 *  shows 0; other text ("On request") shows as it is. */
function numberLike(v: unknown): v is number | string {
  if (typeof v === 'number') return true
  return typeof v === 'string' && /^\s*[+-]?((\d+\.?\d*|\.\d+)(e[+-]?\d+)?|nan|inf|infinity)\s*$/i.test(v)
}
function format(v: number | string): string {
  if (!numberLike(v)) return v == null || typeof v === 'object' ? '' : String(v)
  const n = typeof v === 'number' ? v : Number(v.trim())
  const loc = typeof props.locale === 'string' ? props.locale.trim().replace(/_/g, '-') : ''
  const cur = typeof props.currency === 'string' ? props.currency.trim() : ''
  let fmt: Intl.NumberFormat | undefined
  for (const [l, c] of [[loc, cur], ['en', cur], [loc, 'EUR'], ['en', 'EUR']]) {
    try { fmt = new Intl.NumberFormat(l || 'en', { style: 'currency', currency: c || 'EUR' }); break } catch { /* next */ }
  }
  const f = fmt as Intl.NumberFormat
  const step = 10 ** (f.resolvedOptions().maximumFractionDigits ?? 2)
  const value = Number.isFinite(n) ? Math.round(n * step) / step : 0
  return f.format(value === 0 ? 0 : value)
}
</script>

<template>
  <div :class="['oc-price', size !== 'md' && `oc-price--${size}`, sale && 'oc-price--sale', inline && 'oc-price--inline', end && 'oc-price--end']">
    <div class="oc-price__main">
      <span class="oc-price__amount">{{ format(amount) }}</span>
      <s v-if="old != null" class="oc-price__old">{{ format(old) }}</s>
      <span v-if="plainText(discount)" class="oc-badge oc-badge--destructive">{{ plainText(discount) }}</span>
    </div>
    <span v-if="plainText(note)" class="oc-price__note">{{ plainText(note) }}</span>
    <span v-if="plainText(alt)" class="oc-price__alt">{{ plainText(alt) }}</span>
  </div>
</template>
