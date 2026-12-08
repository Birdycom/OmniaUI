"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { RefObject, SyntheticEvent } from "react";

/** Merge several refs into one callback ref. */
export function useMergedRef<T>(...refs: Array<React.Ref<T> | undefined>) {
  return useCallback((node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, refs);
}

/** Controlled + uncontrolled value in one hook. */
export function useControllable<T, D = undefined>(value: T | undefined, defaultValue: T, onChange?: (v: T, details: D) => void) {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const set = useCallback(
    (next: T, details?: D) => {
      if (!controlled) setInner(next);
      // 0.19.0: the second argument only when there is one, so one-argument callers see the same call as before.
      if (details === undefined) (onChange as ((v: T) => void) | undefined)?.(next);
      else onChange?.(next, details);
    },
    [controlled, onChange],
  );
  return [current, set] as const;
}

/** 0.19.0: why a dialog opened or closed. Same words as detail.reason / detail.source of the oc-* events. */
export type OpenChangeReason = "open" | "close" | "escape" | "backdrop";
export interface OpenChangeDetails { reason: OpenChangeReason; source: "user" | "api" | "system" }

export interface DialogState {
  open?: boolean;
  defaultOpen?: boolean;
  /** 0.19.0: the second argument says why ({ reason, source }); handlers with one argument keep working. */
  onOpenChange?: (open: boolean, details: OpenChangeDetails) => void;
}

export const DialogContext = createContext<{ close: (details?: OpenChangeDetails) => void } | null>(null);
export const useDialogContext = () => useContext(DialogContext);

/**
 * Keeps a native <dialog> in sync with an `open` prop: showModal() / close() in an effect,
 * and reports native closes (Escape, backdrop, form method=dialog) through onOpenChange.
 */
export function useDialog(ref: RefObject<HTMLDialogElement | null>, { open, defaultOpen, onOpenChange }: DialogState) {
  const [isOpen, setOpen] = useControllable<boolean, OpenChangeDetails>(open, defaultOpen ?? false, onOpenChange);
  const openRef = useRef(isOpen);
  openRef.current = isOpen;
  // 0.19.0: last user interaction on the dialog (Escape, backdrop click, form submit), used to label the next close.
  const last = useRef<{ details: OpenChangeDetails; at: number } | null>(null);
  // 0.18.1: a native close (Escape, backdrop) of a controlled dialog whose parent keeps open=true left the dialog closed
  // while the prop said open (isOpen did not change, so the effect never ran again). After a native close the effect runs
  // once more and opens it again when the prop still says open.
  const [closes, setCloses] = useState(0);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal?.();
    else if (!isOpen && dialog.open) dialog.close?.();
  }, [isOpen, ref, closes]);

  // 0.19.0: remember why the dialog was interacted with, so the close that follows can report it.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const remember = (details: OpenChangeDetails) => {
      last.current = { details, at: Date.now() };
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") remember({ reason: "escape", source: "user" });
    };
    const onCancel = () => {
      // The native cancel of a backdrop click (closedby="any") keeps "backdrop".
      if (last.current && last.current.details.reason === "backdrop" && Date.now() - last.current.at < 1000) return;
      remember({ reason: "escape", source: "user" });
    };
    const onPointerDown = (e: Event) => {
      if (e.target === dialog) remember({ reason: "backdrop", source: "user" });
    };
    const onSubmit = () => remember({ reason: "close", source: "user" });
    dialog.addEventListener("keydown", onKeyDown);
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("submit", onSubmit);
    return () => {
      dialog.removeEventListener("keydown", onKeyDown);
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("submit", onSubmit);
    };
  }, [ref]);

  // The remembered user interaction when it is recent (under 1000 ms), otherwise the fallback.
  const take = useCallback((fallback: OpenChangeDetails): OpenChangeDetails => {
    const entry = last.current;
    last.current = null;
    return entry && Date.now() - entry.at < 1000 ? entry.details : fallback;
  }, []);

  const onClose = useCallback(
    (e: SyntheticEvent<HTMLDialogElement>) => {
      e.stopPropagation();
      if (openRef.current) {
        // A native close without a recent user interaction came from code: dialog.close().
        setOpen(false, take({ reason: "close", source: "api" }));
        setCloses((n) => n + 1);
      }
    },
    [setOpen, take],
  );
  // Ignores anything that is not a details object (a MouseEvent when close is used as a click handler).
  const close = useCallback(
    (details?: OpenChangeDetails) =>
      setOpen(false, details && typeof details === "object" && "reason" in details ? details : take({ reason: "close", source: "user" })),
    [setOpen, take],
  );
  const openWith = useCallback(
    (next: boolean, details?: OpenChangeDetails) => setOpen(next, details ?? { reason: next ? "open" : "close", source: "api" }),
    [setOpen],
  );
  return { open: isOpen, setOpen: openWith, close, onClose };
}

/* ---------------------------------------------------------------------------------------------
 * Menu keyboard helpers (shared by DropdownMenu, Menubar and ContextMenu)
 * ------------------------------------------------------------------------------------------- */

/** Focusable items that belong directly to a `[role=menu]` (sub-menu triggers included, sub-menu items excluded). */
export function menuItems(menu: Element): HTMLElement[] {
  const out: HTMLElement[] = [];
  for (const child of Array.from(menu.children)) {
    if (child.matches('[role^="menuitem"]')) out.push(child as HTMLElement);
    else if (child.classList.contains("oc-dropdown-sub") && child.firstElementChild) out.push(child.firstElementChild as HTMLElement);
  }
  return out.filter((el) => el.getAttribute("aria-disabled") !== "true" && !(el as HTMLButtonElement).disabled);
}

/**
 * Roving focus inside an `.oc-dropdown-menu[role=menu]`: ArrowDown / ArrowUp (wrapping), Home, End,
 * ArrowRight on a sub-menu trigger enters the sub-menu, ArrowLeft inside a sub-menu returns to its trigger.
 * Returns `true` (and calls preventDefault) when the key was handled.
 */
export function handleMenuKeyDown(e: React.KeyboardEvent<HTMLElement>): boolean {
  const item = (e.target as HTMLElement).closest<HTMLElement>('[role^="menuitem"]');
  const menu = item?.closest<HTMLElement>('[role="menu"]');
  if (!item || !menu) return false;
  const items = menuItems(menu);
  const at = items.indexOf(item);
  let next: HTMLElement | undefined;
  switch (e.key) {
    case "ArrowDown":
      next = items[(at + 1) % items.length];
      break;
    case "ArrowUp":
      next = items[(at - 1 + items.length) % items.length];
      break;
    case "Home":
      next = items[0];
      break;
    case "End":
      next = items[items.length - 1];
      break;
    case "ArrowRight": {
      const sub = item.parentElement?.classList.contains("oc-dropdown-sub") ? item.parentElement.querySelector<HTMLElement>(".oc-dropdown-submenu") : null;
      next = sub ? menuItems(sub)[0] : undefined;
      break;
    }
    case "ArrowLeft":
      if (menu.classList.contains("oc-dropdown-submenu")) next = menu.parentElement?.firstElementChild as HTMLElement | undefined;
      break;
    default:
      return false;
  }
  if (!next) return false;
  e.preventDefault();
  e.stopPropagation();
  next.focus();
  return true;
}

/** Closes the popover a menu item lives in. */
export function closeMenuOf(el: Element | null) {
  (el?.closest("[popover]") as (HTMLElement & { hidePopover?: () => void }) | null)?.hidePopover?.();
}

/** Focuses the first menu item whenever the popover opens (the native `toggle` event). */
export function useMenuAutofocus(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      if ((e as Event & { newState?: string }).newState === "open") menuItems(el)[0]?.focus();
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, [ref]);
}
