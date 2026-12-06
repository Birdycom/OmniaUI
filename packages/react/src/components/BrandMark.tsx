// File: packages/react/src/components/BrandMark.tsx
// Same markup as packages/ui/snippets/brand-mark.html.
// 0.18.1: href goes through safeHref like Href::safe in Blade; without a safe href the mark is a <span> with the same class.
import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx, safeHref } from "../utils";

export interface BrandMarkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** The mark: an <svg className="oc-brand-mark__icon"> or <img className="oc-brand-mark__icon">. */
  icon?: ReactNode;
  /** The name before the accent part. */
  name: ReactNode;
  /** Part of the name in the brand gradient. */
  accent?: ReactNode;
  tagline?: ReactNode;
  size?: "sm" | "md" | "lg";
}

/** Logo from an icon and text (`.oc-brand-mark`): word mark with a gradient part and a tagline. */
export const BrandMark = forwardRef<HTMLAnchorElement, BrandMarkProps>(function BrandMark(
  { icon, name, accent, tagline, size = "md", className, href, ...rest },
  ref,
) {
  const link = safeHref(href);
  const Tag = link ? "a" : "span";
  return (
    <Tag ref={ref} className={cx("oc-brand-mark", size !== "md" && `oc-brand-mark--${size}`, className)} href={link} {...rest}>
      {icon}
      <span className="oc-brand-mark__text">
        <span className="oc-brand-mark__word">{name}{accent != null && <span className="oc-brand-mark__accent">{accent}</span>}</span>
        {tagline != null && <span className="oc-brand-mark__tagline">{tagline}</span>}
      </span>
    </Tag>
  );
});
