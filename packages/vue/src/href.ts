// File: packages/vue/src/href.ts | Map: safeHref (menus, breadcrumbs, tree, toc …)
// The href a component may write from item data: undefined for an empty value, a value that is no text or finite number
// (true, an array, an object, NaN) or a javascript:, vbscript: or data: URL (also with spaces, control characters, Unicode
// whitespace or entities in front), the value as given otherwise. Same rule as Blade's Href::safe and React's safeHref
// (shared cases: packages/ui/test/fixtures/href-cases.json): a script link in item data never runs on a click.

export function safeHref(href: unknown): string | undefined {
  if (typeof href === 'number' ? !Number.isFinite(href) : typeof href !== 'string') return undefined
  const value = String(href).replace(HREF_TRIM, '')
  if (!value) return undefined
  return HREF_ENTITY.some((entity) => hrefScript(value, entity)) ? undefined : value
}

/** 0.18.1: what a browser reads at the start of a URL, as Href::safe reads it: entities decoded (also without ";", named
 *  ones in any case, and again until nothing changes for a value that was escaped more than once: "&#38;#38;#106;"),
 *  control characters, format characters and all Unicode whitespace (NBSP, U+FEFF, U+2028 …) dropped: the strictest
 *  reading. A hex entity without ";" is read both greedy ("&#x6Aa" = U+06AA, as a browser does) and with at most two digits
 *  ("&#x6Aavascript:"); an ambiguous spelling is refused either way. A surrogate (&#xD800;) or 0 decodes to nothing. */
const HREF_TRIM = /^[\p{Z}\p{Cc}\p{Cf}]+|[\p{Z}\p{Cc}\p{Cf}]+$/gu
const HREF_ENTITY = [/&#(?:x([0-9a-f]+)|(\d+));?/gi, /&#(?:x(0*[0-9a-f]{1,2})|(\d+));?/gi]
const hrefChar = (code: number) =>
  Number.isInteger(code) && code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff) ? String.fromCodePoint(code) : ''
function hrefScript(value: string, entity: RegExp): boolean {
  let decoded = value
  for (let round = 0; round < 64; round++) {
    const before = decoded
    decoded = decoded
      .replace(entity, (_: string, h?: string, d?: string) => hrefChar(h ? parseInt(h, 16) : Number(d)))
      .replace(/&amp;/gi, '&')
      .replace(/&colon;/gi, ':')
      .replace(/&(?:tab|newline|nbsp);/gi, '')
    if (decoded === before) return /^(javascript|vbscript|data):/i.test(decoded.replace(/[\p{Z}\p{Cc}\p{Cf}\p{Cs}]+/gu, ''))
  }
  return true // still changing after 64 rounds: refused
}
