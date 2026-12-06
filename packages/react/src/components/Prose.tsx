// File: packages/react/src/components/Prose.tsx
// Map: types -> ProseLead -> Prose (wrapper with size modifiers; no demo article since 0.18.1)
// Same markup as packages/ui/snippets/prose.html. Put plain HTML (h1-h4, p, lists, blockquote, table, figure, pre) inside.
import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";

export interface ProseProps extends HTMLAttributes<HTMLElement> {
  /** All spacing scales along; "compact" for widgets and panels (13 px, tighter, full width). */
  size?: "compact" | "sm" | "md" | "lg";
  /** No max width (default 68ch). */
  full?: boolean;
  as?: "article" | "div" | "section";
  /** The text (empty wrapper without it). */
  children?: ReactNode;
}

/** `p.oc-prose-lead`: larger intro paragraph. */
export function ProseLead({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx("oc-prose-lead", className)} {...rest} />;
}

/** `.oc-prose`: typography for long-form text written without classes. 0.18.1: no demo article; the wrapper stays
 * (also for `dangerouslySetInnerHTML`) and is empty without children. */
export const Prose = forwardRef<HTMLElement, ProseProps>(function Prose(
  { size = "md", full, as: Tag = "article", className, children, ...rest },
  ref,
) {
  return (
    <Tag ref={ref as React.Ref<HTMLElement & HTMLDivElement>} className={cx("oc-prose", size !== "md" && `oc-prose--${size}`, full && "oc-prose--full", className)} {...rest}>
      {children}
    </Tag>
  );
});
