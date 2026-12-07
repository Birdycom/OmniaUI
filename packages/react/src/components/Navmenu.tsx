// File: packages/react/src/components/Navmenu.tsx
// 0.18.1: NavmenuLink writes its href through safeHref like Href::safe in Blade; without a safe href it is a span (or a
// button with an onClick), never href="#" or an <a> without href (sixth round).
import { forwardRef, useId } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, LiHTMLAttributes, ReactNode, Ref } from "react";
import { attrs, cx, safeHref } from "../utils";

export interface NavmenuProps extends HTMLAttributes<HTMLUListElement> {
  /** `aria-label` of the wrapping <nav>. */
  label?: string;
  /** Class for the wrapping <nav> (e.g. `oc-block-appbar-nav`). */
  navClassName?: string;
  /** `site`: outlined pill links, the current one with a primary border (`oc-navmenu--site`, the site header menu). */
  variant?: "site";
}

/** `<nav><ul class="oc-navmenu">`: horizontal navigation links. */
export const Navmenu = forwardRef<HTMLUListElement, NavmenuProps>(function Navmenu(
  { label = "Navigation", navClassName, variant, className, ...rest },
  ref,
) {
  return (
    <nav aria-label={label} className={navClassName}>
      <ul ref={ref} className={cx("oc-navmenu", variant && `oc-navmenu--${variant}`, className)} {...rest} />
    </nav>
  );
});

/** `<li>` of a Navmenu. */
export function NavmenuItem(props: LiHTMLAttributes<HTMLLIElement>) {
  return <li {...props} />;
}

export interface NavmenuLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Current page (`aria-current="page"`). */
  current?: boolean;
}

const LINK_ONLY = new Set(["target", "rel", "download", "hrefLang", "ping", "referrerPolicy", "type", "media"]);

/** `<a class="oc-navmenu-link">`; without a safe href a span (or a button with an onClick). */
export const NavmenuLink = forwardRef<HTMLAnchorElement, NavmenuLinkProps>(function NavmenuLink(
  { current, className, href, ...rest },
  ref,
) {
  // 0.18.1: like the Blade navmenu, a missing or unsafe href (javascript:, vbscript:, data:) gives a span, or a button
  // when there is an onClick; never "#".
  const link = safeHref(href);
  const shared = { className: cx("oc-navmenu-link", className), "aria-current": current ? ("page" as const) : undefined };
  if (link != null) return <a ref={ref} {...shared} href={link} {...rest} />;
  // Link-only attributes (target, rel, download …) have no meaning on a span or button.
  const plain: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(rest)) if (!LINK_ONLY.has(k)) plain[k] = v;
  if (plain.onClick) return <button ref={ref as unknown as Ref<HTMLButtonElement>} type="button" {...shared} {...(plain as unknown as ButtonHTMLAttributes<HTMLButtonElement>)} />;
  return <span ref={ref as unknown as Ref<HTMLSpanElement>} {...shared} {...(plain as HTMLAttributes<HTMLSpanElement>)} />;
});

export interface NavmenuDropdownProps extends HTMLAttributes<HTMLDivElement> {
  /** Trigger text (button with a chevron). */
  label: ReactNode;
}

/** `<li>` with a caret trigger button and a `.oc-dropdown-menu[popover]` of children. */
export const NavmenuDropdown = forwardRef<HTMLDivElement, NavmenuDropdownProps>(function NavmenuDropdown(
  { label, className, id, children, ...rest },
  ref,
) {
  const auto = useId();
  const menuId = id ?? `oc-navmenu-${auto.replace(/:/g, "")}`;
  return (
    <li>
      <button className="oc-navmenu-link oc-navmenu-link--caret" type="button" popoverTarget={menuId}>{label}</button>
      <div ref={ref} className={cx("oc-dropdown-menu", className)} id={menuId} {...attrs({ popover: "" })} {...rest}>
        {children}
      </div>
    </li>
  );
});
