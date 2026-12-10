"use client";

import { Children, createContext, forwardRef, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { createPortal } from "react-dom";
import { attrs, cx } from "../utils";
import { useMergedRef } from "../hooks";
import { onModalChange, topModalDialog } from "../../../ui/src/modal-order.js";

export type ToastVariant = "success" | "error" | "warning" | "info";

const GLYPHS: Record<ToastVariant, string> = { success: "✓", error: "!", warning: "!", info: "i" };

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: ToastVariant;
  title: ReactNode;
  description?: ReactNode;
  /** Custom status glyph (defaults per variant). */
  icon?: ReactNode;
  /** Shows the dismiss button. */
  onDismiss?: () => void;
  dismissLabel?: string;
  /** 0.18.0: a button in the toast ("Undo"); a click runs `onClick` and then `onDismiss`. */
  action?: ToastAction;
}

/** 0.18.0: the button of a toast with an action. */
export interface ToastAction {
  label: ReactNode;
  onClick: () => void;
}

/** One `.oc-toast` notification (`role="alert"` for errors, `status` otherwise). */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { variant = "info", title, description, icon, onDismiss, dismissLabel = "Dismiss", action, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx("oc-toast", `oc-toast--${variant}`, className)} role={variant === "error" ? "alert" : "status"} {...rest}>
      <span className="oc-toast-icon" aria-hidden="true">{icon ?? GLYPHS[variant]}</span>
      <div className="oc-toast-body">
        <p className="oc-toast-title">{title}</p>
        {description != null && <p className="oc-toast-description">{description}</p>}
      </div>
      {action && (
        <button className="oc-toast-action" type="button" onClick={() => { action.onClick(); onDismiss?.(); }}>{action.label}</button>
      )}
      {onDismiss && (
        <button className="oc-toast-close" type="button" aria-label={dismissLabel} onClick={onDismiss}>&times;</button>
      )}
    </div>
  );
});

/**
 * `.oc-toast-container` (fixed bottom right; `top` or `static` for in-flow).
 * 0.19.0: on popover="manual" in the top layer, above an open modal dialog. A modal dialog makes everything outside it
 * inert, also a popover drawn above it, so while one is open the container is portalled into the modal dialog opened
 * last (not the last one in the page): the toasts stay clickable (dismiss, action). Every dialog that opens or closes
 * moves it again, also while a toast is showing; with no modal dialog open it goes back to its own place.
 */
export const ToastContainer = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement> & { top?: boolean; static?: boolean; children?: ReactNode }>(function ToastContainer(
  { top, static: isStatic, className, children, ...rest },
  ref,
) {
  const box = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(box, ref);
  const [host, setHost] = useState<HTMLDialogElement | null>(null);

  // A dialog opening or closing (in any order) runs the placement below again.
  const [dialogs, setDialogs] = useState(0);
  useEffect(() => {
    if (isStatic || typeof document === "undefined") return;
    return onModalChange(() => setDialogs((n) => n + 1));
  }, [isStatic]);

  // 0.19.0: re-show on every change so the container ends up on top of the top layer (above a modal dialog opened earlier).
  const count = Children.count(children);
  useEffect(() => {
    if (isStatic) return;
    const next = count > 0 && typeof document !== "undefined" ? topModalDialog() : null;
    if (next !== host) {
      setHost(next); // the render after this moves the container; this effect then runs again and shows it
      return;
    }
    const el = box.current;
    if (!el) return;
    const isOpen = () => {
      try { return el.matches(":popover-open"); } catch { return false; } // jsdom has no :popover-open
    };
    if (count > 0) {
      if (isOpen()) el.hidePopover?.();
      el.showPopover?.();
    } else if (isOpen()) {
      el.hidePopover?.();
    }
  }, [isStatic, count, host, dialogs]);

  const node = (
    <div
      ref={merged}
      className={cx("oc-toast-container", top && "oc-toast-container--top", isStatic && "oc-toast-container--static", className)}
      {...attrs({ popover: isStatic ? undefined : "manual" })}
      {...rest}
    >
      {children}
    </div>
  );
  return host && !isStatic ? createPortal(node, host) : node;
});

export interface ToastOptions {
  variant?: ToastVariant;
  title: ReactNode;
  description?: ReactNode;
  /** Auto-dismiss after ms (default 5000; 10000 with an action). Use 0 to keep the toast until dismissed. */
  duration?: number;
  /** 0.18.0: a button in the toast, e.g. { label: "Undo", onClick: undo }; it closes the toast. */
  action?: ToastAction;
}

interface ToastEntry extends ToastOptions {
  id: number;
}

interface ToastApi {
  /** Queue a toast; returns its id. */
  toast: (options: ToastOptions) => number;
  dismiss: (id?: number) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

export interface ToastProviderProps {
  children?: ReactNode;
  /** Stack at the top instead of the bottom. */
  top?: boolean;
  /** Default auto-dismiss in ms (default 5000). */
  duration?: number;
  /** Maximum toasts shown at once (oldest are dropped; default 5). */
  limit?: number;
}

/** Holds the toast queue and renders the fixed `.oc-toast-container`. Use `useToast()` below it. */
export function ToastProvider({ children, top, duration = 5000, limit = 5 }: ToastProviderProps) {
  const [items, setItems] = useState<ToastEntry[]>([]);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id?: number) => {
    if (id === undefined) {
      timers.current.forEach(clearTimeout);
      timers.current.clear();
      setItems([]);
      return;
    }
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setItems((list) => list.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      const id = nextId.current++;
      setItems((list) => [...list, { ...options, id }].slice(-limit));
      const ms = options.duration ?? (options.action ? Math.max(duration, 10000) : duration);
      if (ms > 0) timers.current.set(id, setTimeout(() => dismiss(id), ms));
      return id;
    },
    [dismiss, duration, limit],
  );

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach(clearTimeout);
  }, []);

  const api = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ToastContainer top={top} aria-live="polite">
        {items.map((t) => (
          <Toast key={t.id} variant={t.variant} title={t.title} description={t.description} action={t.action} onDismiss={() => dismiss(t.id)} />
        ))}
      </ToastContainer>
    </ToastContext.Provider>
  );
}

/** `const { toast, dismiss } = useToast()`: needs a surrounding `<ToastProvider>`. */
export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
