// File: packages/react/src/components/CookieConsent.tsx
// Map: types -> storage helpers -> CookieConsent (reopen button, popover: title, text, categories, actions) -> effect
// Same markup as packages/ui/snippets/cookie-consent.html on popover="manual". The effect does what the snippet script does:
// show the banner when no choice is stored, save the choice in localStorage and fire "oc-consent" on document.
// 0.18.1: policyHref goes through safeHref; a javascript:, vbscript: or data: href counts as none (no paragraph).
"use client";

import { forwardRef, useEffect, useRef } from "react";
import type { HTMLAttributes, MouseEvent, ReactNode } from "react";
import { attrs, callAll, cx, safeHref } from "../utils";
import { useMergedRef } from "../hooks";

export interface CookieCategory {
  /** Input name and key in the stored choice (e.g. "statistics"). */
  name: string;
  label: string;
  text?: ReactNode;
  /** Always on (checked + disabled), e.g. necessary cookies. */
  required?: boolean;
}

/** Stored choice: `{ necessary: true, statistics, marketing, date }`. */
export type ConsentChoice = { necessary: boolean; date: string } & Record<string, boolean | string>;

export interface CookieConsentProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /**
   * 0.18.1: no demo categories. Without categories there is nothing to accept on top of the necessary cookies: no "Customize"
   * panel and one button (`okLabel`, stores only the necessary cookies) instead of "Only necessary" / "Save choice" / "Accept all".
   */
  categories?: CookieCategory[];
  title?: ReactNode;
  /** The text paragraph (put your policy link in it). No paragraph without `text` or `policyHref`. */
  text?: ReactNode;
  /** Policy link; shown as its own paragraph (`policyLabel`) when there is no `text`. */
  policyHref?: string;
  /** Text of that policy link (default "Read the cookie policy"). */
  policyLabel?: ReactNode;
  customizeLabel?: ReactNode;
  necessaryLabel?: ReactNode;
  selectedLabel?: ReactNode;
  allLabel?: ReactNode;
  /** 0.18.1: text of the single button without categories (default "OK"; stores only the necessary cookies). */
  okLabel?: ReactNode;
  /** Text of the "Cookie settings" button that opens the banner again; null hides it. */
  openLabel?: ReactNode;
  /** Full-width bar at the bottom (`--bar`). */
  bar?: boolean;
  /** Never open by itself (`data-oc-consent-manual`). */
  manual?: boolean;
  storageKey?: string;
  /** Called with the stored choice on load and after every choice. */
  onConsent?: (choice: ConsentChoice) => void;
}

const read = (key: string): ConsentChoice | null => {
  try { return JSON.parse(localStorage.getItem(key) ?? "null"); } catch { return null; }
};

/** `aside.oc-cookie-consent[popover=manual]` plus an optional `[data-oc-consent-open]` button. */
export const CookieConsent = forwardRef<HTMLElement, CookieConsentProps>(function CookieConsent(
  {
    categories = [], title = "We use cookies", text, policyHref, policyLabel = "Read the cookie policy", customizeLabel = "Customize",
    necessaryLabel = "Only necessary", selectedLabel = "Save choice", allLabel = "Accept all", okLabel = "OK", openLabel = "Cookie settings",
    bar, manual, storageKey = "oc-consent", onConsent, id = "oc-cookie-consent", className, onClick, ...rest
  },
  forwardedRef,
) {
  const box = useRef<HTMLElement>(null);
  const ref = useMergedRef(box, forwardedRef);
  const cb = useRef(onConsent);
  cb.current = onConsent;
  const inputs = () => Array.from(box.current?.querySelectorAll<HTMLInputElement>("input[name]") ?? []);
  const tell = (choice: ConsentChoice) => {
    document.dispatchEvent(new CustomEvent("oc-consent", { detail: choice }));
    cb.current?.(choice);
  };

  // On load: report a stored choice or show the banner; any [data-oc-consent-open] opens it again.
  useEffect(() => {
    const stored = read(storageKey);
    if (stored) tell(stored);
    else if (!manual) box.current?.showPopover?.();
    const reopen = (e: Event) => {
      if (!(e.target as Element | null)?.closest?.("[data-oc-consent-open]")) return;
      const choice = read(storageKey);
      for (const i of inputs()) if (!i.disabled) i.checked = !!choice?.[i.name];
      box.current?.showPopover?.();
    };
    document.addEventListener("click", reopen);
    return () => document.removeEventListener("click", reopen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, manual]);

  const choose = (e: MouseEvent<HTMLElement>) => {
    const mode = (e.target as HTMLElement).closest<HTMLElement>("[data-oc-consent]")?.dataset.ocConsent;
    if (!mode) return;
    const choice: ConsentChoice = { necessary: true, date: new Date().toISOString() };
    for (const i of inputs()) if (!i.disabled) choice[i.name] = mode === "all" || (mode === "selected" && i.checked);
    try { localStorage.setItem(storageKey, JSON.stringify(choice)); } catch { /* storage blocked */ }
    box.current?.hidePopover?.();
    tell(choice);
  };

  return (
    <>
      {openLabel != null && <button type="button" className="oc-btn oc-btn--outline oc-btn--sm" data-oc-consent-open="">{openLabel}</button>}
      <aside
        ref={ref}
        className={cx("oc-cookie-consent", bar && "oc-cookie-consent--bar", className)}
        id={id}
        {...attrs({ popover: "manual", "data-oc-consent-manual": manual ? "" : undefined })}
        aria-labelledby={`${id}-title`}
        onClick={callAll(choose, onClick)}
        {...rest}
      >
        <h2 className="oc-cookie-consent__title" id={`${id}-title`}><span aria-hidden="true">&#127850;</span> {title}</h2>
        {text != null ? (
          <p className="oc-cookie-consent__text">{text}</p>
        ) : safeHref(policyHref) ? (
          <p className="oc-cookie-consent__text"><a href={safeHref(policyHref)}>{policyLabel}</a></p>
        ) : null}
        {categories.length > 0 && (
          <details className="oc-cookie-consent__prefs">
            <summary>{customizeLabel}</summary>
            {categories.map((c) => (
              <div key={c.name} className="oc-cookie-consent__category">
                <span className="oc-cookie-consent__category-name">{c.label}</span>
                {c.text != null && <span className="oc-cookie-consent__category-text">{c.text}</span>}
                <label className="oc-switch">
                  <input type="checkbox" role="switch" name={c.name} defaultChecked={c.required} disabled={c.required} aria-label={`${c.label} cookies`} />
                  <span className="oc-switch-track" />
                </label>
              </div>
            ))}
          </details>
        )}
        <div className="oc-cookie-consent__actions">
          {categories.length > 0 ? (
            <>
              <button type="button" className="oc-btn oc-btn--outline" data-oc-consent="necessary">{necessaryLabel}</button>
              <button type="button" className="oc-btn oc-btn--secondary" data-oc-consent="selected">{selectedLabel}</button>
              <button type="button" className="oc-btn" data-oc-consent="all">{allLabel}</button>
            </>
          ) : (
            <button type="button" className="oc-btn" data-oc-consent="necessary">{okLabel}</button>
          )}
        </div>
      </aside>
    </>
  );
});
