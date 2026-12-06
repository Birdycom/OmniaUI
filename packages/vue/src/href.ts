// File: packages/vue/src/href.ts | Map: safeHref (menus, breadcrumbs, tree, toc …)
// The href a component may write from item data: undefined for an empty value or a javascript:, vbscript: or data: URL
// (also with spaces, control characters or entities in front), the value as given otherwise. Same rule as Blade's
// Href::safe and React's safeHref: a script link in item data never runs on a click.

export function safeHref(href: unknown): string | undefined {
  if (href == null || href === false) return undefined
  const value = String(href).trim()
  if (!value) return undefined
  const decoded = value
    .replace(/&#x([0-9a-f]+);?/gi, (_, h: string) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&#(\d+);?/g, (_, d: string) => String.fromCharCode(+d))
    .replace(/&colon;/gi, ':')
    .replace(/&tab;|&newline;/gi, '')
  const scheme = decoded.replace(/[\u0000- \u007f]+/g, '').toLowerCase()
  return /^(javascript|vbscript|data):/.test(scheme) ? undefined : value
}
