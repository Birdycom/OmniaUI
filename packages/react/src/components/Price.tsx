// Same markup as packages/ui/snippets/price.html.
// 0.18.1: formatPrice never shows "€ NaN" (NaN / Infinity format as 0, like the Blade price), never throws on a bad
//         locale or currency (falls back to "en" / "EUR"; "nl_BE" works as "nl-BE") and shows -0,004 as 0,00.
// 0.18.1: a numeric text ("4.95") formats as an amount like Blade; the text "NaN" / "Infinity" shows 0, not "NaN".
import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx, hasText, plainText } from "../utils";

/** 0.18.1: is this meant as a number (a number, numeric text "4.95", or the text NaN / INF / Infinity)? Like
 *  Money::isNumberLike in Blade; other text ("On request") is not. */
export function isNumberLike(value: unknown): value is number | string {
  if (typeof value === "number") return true;
  return typeof value === "string" && /^\s*[+-]?((\d+\.?\d*|\.\d+)(e[+-]?\d+)?|nan|inf|infinity)\s*$/i.test(value);
}

/** Format an amount with Intl (locale and currency), or pass a string through.
 *  0.18.1: numeric text ("4.95") formats like a number (as in Blade); the text "NaN" / "Infinity" formats as 0. */
export function formatPrice(amount: number | string, currency = "EUR", locale = "nl-BE"): string {
  if (!isNumberLike(amount)) return amount == null || typeof amount === "object" ? "" : String(amount);
  const n = typeof amount === "number" ? amount : Number(amount.trim());
  const loc = typeof locale === "string" ? locale.trim().replace(/_/g, "-") : "";
  const cur = typeof currency === "string" ? currency.trim() : "";
  let fmt: Intl.NumberFormat | undefined;
  for (const [l, c] of [[loc, cur], ["en", cur], [loc, "EUR"], ["en", "EUR"]]) {
    try { fmt = new Intl.NumberFormat(l || "en", { style: "currency", currency: c || "EUR" }); break; } catch { /* next */ }
  }
  const f = fmt as Intl.NumberFormat;
  const step = 10 ** (f.resolvedOptions().maximumFractionDigits ?? 2);
  const value = Number.isFinite(n) ? Math.round(n * step) / step : 0;
  return f.format(value === 0 ? 0 : value);
}

export interface PriceProps extends HTMLAttributes<HTMLDivElement> {
  amount: number | string;
  /** Old price (struck through). */
  old?: number | string;
  /** Discount badge text ("-20%"). */
  discount?: ReactNode;
  /** Quiet note: "excl. VAT". */
  note?: ReactNode;
  /** The other amount: "€ 180,29 incl. VAT". */
  alt?: ReactNode;
  currency?: string;
  locale?: string;
  size?: "sm" | "md" | "lg";
  sale?: boolean;
  inline?: boolean;
  end?: boolean;
}

/** A price with old price, discount, VAT note and the other amount (`.oc-price`). */
export const Price = forwardRef<HTMLDivElement, PriceProps>(function Price(
  { amount, old, discount, note, alt, currency = "EUR", locale = "nl-BE", size = "md", sale, inline, end, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx("oc-price", size !== "md" && `oc-price--${size}`, sale && "oc-price--sale", inline && "oc-price--inline", end && "oc-price--end", className)} {...rest}>
      <div className="oc-price__main">
        <span className="oc-price__amount">{formatPrice(amount, currency, locale)}</span>
        {old != null && <s className="oc-price__old">{formatPrice(old, currency, locale)}</s>}
        {/* 0.18.1: NaN / Infinity / true show nothing, 1e20 is capped (plainText, like Money::plain in Blade) */}
        {hasText(discount) && <span className="oc-badge oc-badge--destructive">{plainText(discount)}</span>}
      </div>
      {hasText(note) && <span className="oc-price__note">{plainText(note)}</span>}
      {hasText(alt) && <span className="oc-price__alt">{plainText(alt)}</span>}
    </div>
  );
});
