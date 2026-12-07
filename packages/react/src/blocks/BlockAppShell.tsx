// File: packages/react/src/blocks/BlockAppShell.tsx
// 0.18.1: breadcrumb hrefs go through safeHref like Href::safe in Blade; a crumb without a safe href is plain text.
import { forwardRef, useEffect, useId } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx, safeHref } from "../utils";
import type { BreadcrumbItemData } from "../components/Breadcrumb";
import { webiconNode } from "../components/Webicon";
import { initAppShells } from "../../../ui/src/app-shell.js";

/** 0.18.0: closes the overlay sidebar of every app shell after a link or on Escape (also used by Pro dashboards). */
export { initAppShells };

export interface BlockAppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** A `<Sidebar>`; rendered as the first grid child. */
  sidebar: ReactNode;
  /** A `<BlockAppHeader toggleFor={toggleId}>`. */
  header?: ReactNode;
  /** Breadcrumb strip under the header bar; `icon` (a webicon name or a node) is drawn before the label, as in the snippet. */
  breadcrumbs?: BreadcrumbItemData[];
  /** Id of the collapse checkbox; pass the same value to `BlockAppHeader`'s `toggleFor`. */
  toggleId?: string;
  /** Shell height (`--oc-block-shell-height`, default 100dvh). */
  height?: string;
  /** Accessible name of the hidden sidebar checkbox (default "Toggle sidebar"): it folds the sidebar on a wide screen and
   *  opens it over the page on a small one. Use the same text as `BlockAppHeader`'s `toggleLabel`. */
  toggleLabel?: string;
}

/** `.oc-block-shell`: sidebar, header bar, breadcrumb strip and the scrolling content. */
export const BlockAppShell = forwardRef<HTMLDivElement, BlockAppShellProps>(function BlockAppShell(
  { sidebar, header, breadcrumbs, toggleId, height, toggleLabel = "Toggle sidebar", className, style, children, ...rest },
  ref,
) {
  const auto = useId();
  const id = toggleId ?? `oc-shell-toggle-${auto.replace(/:/g, "")}`;
  // 0.18.0: below 48rem (or in a narrow shell) a link in the open sidebar and Escape close it (app-shell.js).
  useEffect(() => { initAppShells(); }, []);
  return (
    <div
      ref={ref}
      className={cx("oc-block-shell", className)}
      style={height ? ({ "--oc-block-shell-height": height, ...style } as CSSProperties) : style}
      {...rest}
    >
      <input className="oc-block-shell-toggle" type="checkbox" id={id} aria-label={toggleLabel} />
      {sidebar}
      <div className="oc-block-shell-main">
        {header}
        {breadcrumbs && (
          <div className="oc-block-shell-breadcrumbs">
            <nav aria-label="Breadcrumb">
              <ol className="oc-breadcrumb oc-breadcrumb--chevron">
                {breadcrumbs.map((item, i) =>
                  safeHref(item.href) && i < breadcrumbs.length - 1 ? (
                    <li className="oc-breadcrumb-item" key={i}><a href={safeHref(item.href)}>{webiconNode(item.icon)}{item.label}</a></li>
                  ) : (
                    <li className="oc-breadcrumb-item" aria-current="page" key={i}>{webiconNode(item.icon)}{item.label}</li>
                  ),
                )}
              </ol>
            </nav>
          </div>
        )}
        <main className="oc-block-shell-content">{children}</main>
      </div>
    </div>
  );
});
