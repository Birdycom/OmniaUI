// File: packages/react/src/components/HoverCard.tsx
// Same markup as packages/ui/snippets/hover-card.html.
// 0.18.1: href goes through safeHref like Href::safe in Blade; without a safe href the trigger is a <button type="button">
//         with the same class, shown as a text link (.oc-btn--link without padding).
import { forwardRef, useId } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { attrs, cx, safeHref } from "../utils";

export interface HoverCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Text of the default trigger link. */
  label?: ReactNode;
  /** Target of the default trigger link (0.19.1: no href="#"; without a safe href the trigger is a button). */
  href?: string;
  /** Own trigger instead of the link: give it `interestfor={id}` and class `oc-hover-card-trigger`. */
  trigger?: (id: string) => ReactNode;
  /** Open above the trigger (`oc-hover-card--top`). */
  top?: boolean;
  /** Narrow card (`oc-hover-card-content--sm`). */
  small?: boolean;
}

/**
 * Preview on hover or focus (`interestfor` + `popover`, with a CSS hover fallback). Other props land on the
 * content element (`.oc-hover-card-content`); children are the card content.
 */
export const HoverCard = forwardRef<HTMLDivElement, HoverCardProps>(function HoverCard(
  // 0.19.1: no href="#"
  { label, href, trigger, top, small, id, className, children, ...rest },
  ref,
) {
  const auto = useId();
  const cardId = id ?? `oc-hover-card-${auto.replace(/:/g, "")}`;
  const link = safeHref(href);
  return (
    <span className={cx("oc-hover-card", top && "oc-hover-card--top")}>
      {trigger ? trigger(cardId) : link ? (
        <a className="oc-hover-card-trigger" href={link} {...attrs({ interestfor: cardId })}>{label}</a>
      ) : (
        <button type="button" className="oc-hover-card-trigger oc-btn oc-btn--link p-0" {...attrs({ interestfor: cardId })}>{label}</button>
      )}
      <div ref={ref} id={cardId} className={cx("oc-hover-card-content", small && "oc-hover-card-content--sm", className)} {...attrs({ popover: "" })} {...rest}>
        {children}
      </div>
    </span>
  );
});
