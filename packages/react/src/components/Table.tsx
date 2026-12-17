// File: packages/react/src/components/Table.tsx
// 0.18.1: TableRowAction writes its href through safeHref (no javascript:, vbscript: or data:); an unsafe href gives the button.
import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactNode, TableHTMLAttributes, TdHTMLAttributes } from "react";
import { cx, safeHref } from "../utils";

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  striped?: boolean;
  compact?: boolean;
  borderless?: boolean;
  sticky?: boolean;
  /** `<caption>` text. */
  caption?: ReactNode;
  /** Class for the `oc-table-wrap` scroll container. */
  wrapClassName?: string;
  /** "auto": columns sized by their content (`.oc-table--auto`); default "fixed". */
  layout?: "fixed" | "auto";
}

/** `div.oc-table-wrap > table.oc-table` */
export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { striped, compact, borderless, sticky, caption, wrapClassName, layout, className, children, ...rest },
  ref,
) {
  return (
    <div className={cx("oc-table-wrap", wrapClassName)}>
      <table
        ref={ref}
        className={cx(
          "oc-table",
          striped && "oc-table--striped",
          compact && "oc-table--compact",
          borderless && "oc-table--borderless",
          sticky && "oc-table--sticky",
          layout === "auto" && "oc-table--auto",
          className,
        )}
        {...rest}
      >
        {caption != null && <caption>{caption}</caption>}
        {children}
      </table>
    </div>
  );
});

export interface TableSortProps extends AnchorHTMLAttributes<HTMLAnchorElement> {}

/** `a.oc-table-sort` inside a `<th aria-sort="ascending|descending">`. */
export const TableSort = forwardRef<HTMLAnchorElement, TableSortProps>(function TableSort({ className, ...rest }, ref) {
  return <a ref={ref} className={cx("oc-table-sort", className)} {...rest} />;
});

/** `td.oc-table-actions` */
/** `compact`: icons only, the labels of `TableActionIcon showLabel` stay hidden. */
/** tinted: light tint at rest per tone (0.19.1); a stronger one on hover. */
export function TableActions({ className, compact, tinted, ...rest }: TdHTMLAttributes<HTMLTableCellElement> & { compact?: boolean; tinted?: boolean }) {
  return <td className={cx("oc-table-actions", compact && "oc-table-actions--compact", tinted && "oc-table-actions--tinted", className)} {...rest} />;
}

type RowActionProps = {
  tone?: "default" | "destructive" | "primary" | "success" | "info";
} & (
  | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
);

/** `.oc-table-row-action`: link (with `href`) or button. */
export function TableRowAction({ tone = "default", className, ...props }: RowActionProps) {
  const cls = cx("oc-table-row-action", tone !== "default" && `oc-table-row-action--${tone}`, className);
  const link = safeHref(props.href);
  if (link) return <a className={cls} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)} href={link} />;
  const buttonProps: Record<string, unknown> = { ...(props as Record<string, unknown>) };
  delete buttonProps.href;
  return <button type="button" className={cls} {...(buttonProps as ButtonHTMLAttributes<HTMLButtonElement>)} />;
}

/** Empty-state row: `<tr class="oc-table-empty"><td colspan>`; put an `<EmptyState>` inside. */
export function TableEmpty({ colSpan, children, ...rest }: HTMLAttributes<HTMLTableRowElement> & { colSpan: number }) {
  return (
    <tr className="oc-table-empty" {...rest}>
      <td colSpan={colSpan}>{children}</td>
    </tr>
  );
}
