// File: packages/ui/src/calendar.d.ts
// Types for the calendar behaviour (pick a day or a range, arrow keys) of the CSS calendar.

/** The ISO date `days` after (or before) an ISO date ("2026-10-31", 1 -> "2026-11-01"). */
export function shiftDate(iso: string, days: number): string;
/** aria-selected and the --range-* classes of one day for a choice (one day, or start..end). */
export function dayState(iso: string, start?: string, end?: string): { selected: boolean; cls: string[] };
/** Starts one [data-oc-calendar] root; returns a function that stops it. Event: oc-calendar-change. */
export function bindCalendar(root: HTMLElement): () => void;
/** Date picker: hides the nearest open [popover] around a calendar root; true when it closed one. */
export function closePicker(root: Element): boolean;
/** Starts every [data-oc-calendar] in scope. */
export function initCalendar(scope?: ParentNode): Array<() => void>;
/** 6 weeks of 7 days for a month grid ("2026-10"), Monday first (1) or Sunday first (0); outside = another month. */
export function monthGrid(month: string, weekStart?: 0 | 1): Array<Array<{ iso: string; day: number; outside: boolean }>>;
/** "2026-10" plus or minus some months. */
export function shiftMonth(month: string, by: number): string;
/** 0.18.1: true for a real "2026-10-20". */
export function isIsoDate(v: unknown): v is string;
/** 0.18.1: true for a real "2026-10". */
export function isIsoMonth(v: unknown): v is string;
/** 0.18.1: a locale Intl accepts ("nl_BE" -> "nl-BE"); undefined stays undefined, anything bad becomes "en". */
export function safeLocale(v: unknown): string | undefined;
/** 0.18.1: an Intl.DateTimeFormat that never throws (a bad locale falls back to English). */
export function dateFormat(locale: unknown, options?: Intl.DateTimeFormatOptions): Intl.DateTimeFormat;
/** 0.19.1: the numeric day-first format (31/12/2026) of a locale: "nl" becomes "nl-BE", "en" becomes "en-GB"; any other
 *  locale (with a region or not) is used as it is. A bad locale falls back to "en-GB". */
export function numericDateFormat(locale: unknown): Intl.DateTimeFormat;
