// File: packages/vue/src/text.ts
// Map: plainText (a short text prop that may be a number)
// 0.18.1: like Money::plain in Blade and plainText in React: a finite number shows as itself, capped at -999999..999999
// (1e20 as 999999); NaN, Infinity, a boolean, an array or an object shows nothing; text stays as it is.
export function plainText(value: unknown): string {
  if (typeof value === 'string') return value
  if (typeof value !== 'number' || !Number.isFinite(value)) return ''
  const n = Math.max(-999999, Math.min(999999, value))
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 1e4) / 1e4)
}
