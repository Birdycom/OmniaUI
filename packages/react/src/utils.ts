import type { ReactNode } from "react";

export type ClassValue = string | false | null | undefined;

/** Join class names, skipping falsy values. */
export function cx(...parts: ClassValue[]): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * 0.18.1: a short text prop that may be a number (price note or discount, stock note), like Money::plain in Blade: a
 * finite number shows as itself, capped at -999999..999999 (1e20 as 999999); NaN, Infinity or a boolean shows nothing.
 * Text and elements stay as they are.
 */
export function plainText(value: ReactNode): ReactNode {
  if (typeof value === "boolean") return null;
  if (typeof value !== "number") return value;
  if (!Number.isFinite(value)) return null;
  const n = Math.max(-999999, Math.min(999999, value));
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 1e4) / 1e4);
}
/** True when plainText leaves something to show. */
export const hasText = (value: ReactNode): boolean => { const v = plainText(value); return v != null && v !== ""; };

/** `oc-btn` + `--secondary` -> `oc-btn oc-btn--secondary` (skips empty modifiers). */
export function mod(base: string, ...modifiers: ClassValue[]): string {
  return cx(base, ...modifiers.map((m) => (m ? `${base}--${m}` : null)));
}

/** Attributes React's types do not know yet (popover, invoker commands, closedby). */
export function attrs(record: Record<string, string | undefined>): object {
  return record;
}

export type Slot = ReactNode;

/** "Contact 1" -> "C1": the first letters of the first two words (as the Blade components do). */
export function initialsOf(name: unknown): string {
  // A ReactNode name (<>Contact 1 <small>(you)</small></>) counts by its text. A part in brackets ("(you)",
  // "(admin)") and words without a letter or digit ("·", "—") give no initial.
  return textOf(name).replace(/\([^)]*\)/g, " ").trim().split(/\s+/)
    .map((w) => w.match(/[\p{L}\p{N}]/u)?.[0] ?? "")
    .filter(Boolean).slice(0, 2).join("").toUpperCase();
}

/** The plain text of a React node: strings, numbers, arrays and the children of elements. */
export function textOf(node: unknown): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (typeof node === "object" && "props" in node) return textOf((node as { props?: { children?: unknown } }).props?.children);
  return "";
}

/** The href a menu may write from item data: undefined for an empty value, a value that is no text or finite number (true,
 *  an array, an object, NaN) or a javascript:, vbscript: or data: URL (also with spaces, control characters, Unicode
 *  whitespace or entities in front), the value as given otherwise. Same rule as Blade's Href::safe (shared cases:
 *  packages/ui/test/fixtures/href-cases.json). */
export function safeHref(href: unknown): string | undefined {
  if (typeof href === "number" ? !Number.isFinite(href) : typeof href !== "string") return undefined;
  const value = String(href).replace(HREF_TRIM, "");
  if (!value) return undefined;
  return HREF_ENTITY.some((entity) => hrefScript(value, entity)) ? undefined : value;
}

/** 0.18.1: what a browser reads at the start of a URL, as Href::safe reads it: entities decoded (also without ";", named
 *  ones in any case, and again until nothing changes for a value that was escaped more than once: "&#38;#38;#106;"),
 *  control characters, format characters and all Unicode whitespace (NBSP, U+FEFF, U+2028 …) dropped: the strictest
 *  reading. A hex entity without ";" is read both greedy ("&#x6Aa" = U+06AA, as a browser does) and with at most two digits
 *  ("&#x6Aavascript:"); an ambiguous spelling is refused either way. A surrogate (&#xD800;) or 0 decodes to nothing. */
const HREF_TRIM = /^[\p{Z}\p{Cc}\p{Cf}]+|[\p{Z}\p{Cc}\p{Cf}]+$/gu;
const HREF_ENTITY = [/&#(?:x([0-9a-f]+)|(\d+));?/gi, /&#(?:x(0*[0-9a-f]{1,2})|(\d+));?/gi];
const hrefChar = (code: number) =>
  Number.isInteger(code) && code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff) ? String.fromCodePoint(code) : "";
function hrefScript(value: string, entity: RegExp): boolean {
  let decoded = value;
  for (let round = 0; round < 64; round++) {
    const before = decoded;
    decoded = decoded
      .replace(entity, (_: string, h?: string, d?: string) => hrefChar(h ? parseInt(h, 16) : Number(d)))
      .replace(/&amp;/gi, "&")
      .replace(/&colon;/gi, ":")
      .replace(/&(?:tab|newline|nbsp);/gi, "");
    if (decoded === before) return /^(javascript|vbscript|data):/i.test(decoded.replace(/[\p{Z}\p{Cc}\p{Cf}\p{Cs}]+/gu, ""));
  }
  return true; // still changing after 64 rounds: refused
}

/** Call a handler, then call another one. */
export function callAll<E>(...fns: Array<((e: E) => void) | undefined>) {
  return (e: E) => fns.forEach((fn) => fn?.(e));
}
