"use client";

import { createContext, forwardRef, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, MouseEvent, MutableRefObject, ReactNode, RefObject } from "react";
import { attrs, cx } from "../utils";
import { useControllable, useMergedRef } from "../hooks";
import { mergeIntoChild } from "../asChild";
import { whenSettled } from "../settle";
import { Button } from "./Button";
import type { ButtonProps } from "./Button";

export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Content of the trigger button. Leave it out for the compound API: `<PopoverTrigger>`, `<PopoverContent>` (and
   *  `<PopoverAnchor>`) as children. */
  trigger?: ReactNode;
  triggerProps?: ButtonProps;
  size?: "sm" | "md" | "lg";
  title?: ReactNode;
  /** Short body text (`oc-popover-text`). */
  text?: ReactNode;
  /** Compound API: open state (controlled); with `onOpenChange`. */
  open?: boolean;
  /** Compound API: open on the first render (uncontrolled). */
  defaultOpen?: boolean;
  /** Compound API: called with the new open state (trigger click, Esc, outside click, close()). */
  onOpenChange?: (open: boolean) => void;
}

/** Trigger + `<div class="oc-popover" popover>` floating panel. Without `trigger`: root of the compound Popover. */
export const Popover = forwardRef<HTMLDivElement, PopoverProps>(function Popover(
  { trigger, triggerProps, size = "md", title, text, open, defaultOpen, onOpenChange, className, id, children, ...rest },
  ref,
) {
  const auto = useId();
  const panelId = id ?? `oc-popover-${auto.replace(/:/g, "")}`;
  if (trigger == null) {
    return <PopoverRoot id={panelId} open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>{children}</PopoverRoot>;
  }
  return (
    <>
      <Button variant="outline" type="button" {...triggerProps} popoverTarget={panelId}>{trigger}</Button>
      <div ref={ref} className={cx("oc-popover", size !== "md" && `oc-popover--${size}`, className)} id={panelId} {...attrs({ popover: "" })} {...rest}>
        {title != null && <h3 className="oc-popover-title">{title}</h3>}
        {text != null && <p className="oc-popover-text">{text}</p>}
        {children}
      </div>
    </>
  );
});

/* ---------------------------------------------------------------------------------------------
 * Compound Popover (0.17.0): <Popover open onOpenChange><PopoverAnchor/>?<PopoverTrigger>Open</PopoverTrigger>
 * <PopoverContent side="bottom" align="start">...</PopoverContent></Popover>. Native popover in the top layer; the
 * trigger is the implicit anchor (popovertarget). 0.18.0: no anchor name in a style any more: every open (a trigger
 * click, controlled open, defaultOpen) passes showPopover({ source }) with the PopoverAnchor or else the trigger. CSS
 * anchor positioning places it; a getBoundingClientRect fallback where the browser has none (or ignores the source).
 * ------------------------------------------------------------------------------------------- */

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
  anchorRef: RefObject<HTMLElement | null>;
  triggerRef: RefObject<HTMLElement | null>;
  anchored: boolean;
  setAnchored: (on: boolean) => void;
  /** 0.18.0: an id given on PopoverContent; the trigger then points to that one. */
  setContentId: (id: string | undefined) => void;
  /** 0.18.0: set by PopoverContent: opens the panel from its source (or closes it); false when it cannot. */
  toggleRef: MutableRefObject<(() => boolean) | null>;
}
const PopoverContext = createContext<PopoverContextValue | null>(null);

function usePopover(part: string): PopoverContextValue {
  const ctx = useContext(PopoverContext);
  if (!ctx) throw new Error(`<${part}> must be used inside <Popover> without a trigger prop.`);
  return ctx;
}

function PopoverRoot({ id, open, defaultOpen, onOpenChange, children }: { id: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; children?: ReactNode }) {
  const [isOpen, setOpen] = useControllable<boolean>(open, defaultOpen ?? false, onOpenChange);
  const anchorRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [anchored, setAnchored] = useState(false);
  const [ownId, setContentId] = useState<string | undefined>(undefined);
  const toggleRef = useRef<(() => boolean) | null>(null);
  const contentId = ownId ?? id;
  return (
    <PopoverContext.Provider value={{ open: isOpen, setOpen, contentId, anchorRef, triggerRef, anchored, setAnchored, setContentId, toggleRef }}>
      {children}
    </PopoverContext.Provider>
  );
}

export interface PopoverTriggerProps extends ButtonProps {
  /** Merge the trigger into the only child (it must be a <button>) instead of rendering an outline Button. */
  asChild?: boolean;
}

/** Opens and closes the compound Popover (`popovertarget`, so it is also the implicit anchor). */
export const PopoverTrigger = forwardRef<HTMLButtonElement, PopoverTriggerProps>(function PopoverTrigger({ asChild, children, onClick, ...rest }, forwardedRef) {
  const ctx = usePopover("PopoverTrigger");
  const ref = useMergedRef<HTMLButtonElement>(forwardedRef, ctx.triggerRef as RefObject<HTMLButtonElement | null>);
  // 0.18.0: the click opens the panel with showPopover({ source }) from the PopoverAnchor or this trigger, like the
  // native popovertarget toggle does from the trigger (also after an open without a source, which Firefox would otherwise
  // keep). The panel's toggle event updates the open state, as before. popovertarget stays, so a press on the open
  // trigger is no light dismiss.
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    e.preventDefault();
    if (!ctx.toggleRef.current?.()) ctx.setOpen(!ctx.open);
  };
  const props = { popoverTarget: ctx.contentId, "aria-expanded": ctx.open, "aria-controls": ctx.contentId, "aria-haspopup": "dialog" as const, onClick: toggle };
  if (asChild) {
    const merged = mergeIntoChild(children, { ...rest, ...props }, ref);
    if (merged) return merged;
  }
  return <Button ref={ref} variant="outline" type="button" {...rest} {...props}>{children}</Button>;
});

export interface PopoverAnchorProps extends HTMLAttributes<HTMLDivElement> {
  /** Name the only child as anchor instead of wrapping it in a <div>. */
  asChild?: boolean;
}

/** Positions PopoverContent against this element instead of the trigger (0.18.0: the panel opens with this element as
 *  its source, showPopover({ source }), so CSS anchor positioning uses it; no anchor name in a style). */
export const PopoverAnchor = forwardRef<HTMLDivElement, PopoverAnchorProps>(function PopoverAnchor({ asChild, children, ...rest }, forwardedRef) {
  const ctx = usePopover("PopoverAnchor");
  const ref = useMergedRef<HTMLDivElement>(forwardedRef, ctx.anchorRef as RefObject<HTMLDivElement | null>);
  const { setAnchored } = ctx;
  useEffect(() => {
    setAnchored(true);
    return () => setAnchored(false);
  }, [setAnchored]);
  if (asChild) {
    const merged = mergeIntoChild(children, { ...rest, "data-oc-popover-anchor": "" }, ref);
    if (merged) return merged;
  }
  return <div ref={ref} data-oc-popover-anchor="" {...rest}>{children}</div>;
});

export type PopoverSide = "top" | "right" | "bottom" | "left";
export type PopoverAlign = "start" | "center" | "end";

export interface PopoverContentProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Side of the trigger (or anchor) the panel opens on. Default bottom; flips when there is no room. */
  side?: PopoverSide;
  /** Alignment along that side. Default start. */
  align?: PopoverAlign;
  /** Gap between anchor and panel in px (default 4). */
  sideOffset?: number;
  size?: "sm" | "md" | "lg";
  title?: ReactNode;
  text?: ReactNode;
  /** 0.18.0: render the children only from the first open on (heavy content, data that loads on open). They stay
   *  mounted after closing, unless `unmountOnClose`. `title` and `text` always render. */
  lazy?: boolean;
  /** 0.18.0: with `lazy`, unmount the children again when the panel closes (fresh state on every open). */
  unmountOnClose?: boolean;
  /** 0.18.0: the panel is as wide as its trigger (or PopoverAnchor): `data-match-width`, CSS `anchor-size(width)`,
   *  the trigger width in px where the browser has no anchor positioning. */
  matchTriggerWidth?: boolean;
}

/** Whether the browser positions with CSS anchors (no JS placement needed): anchor positioning with position-area. */
const supportsAnchors = () => typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("anchor-name: --oc-a") && CSS.supports("position-area: block-end");

/** 0.18.0: shows a popover with `source` as its implicit anchor (showPopover({ source })). True when the browser read the
 *  source option; a browser without it ignores the options and the caller places the panel itself. */
function showFrom(el: HTMLElement, source: HTMLElement | null): boolean {
  let taken = false;
  // A reflow first: Firefox keeps a panel that was hidden in the same frame without its new anchor.
  void el.offsetWidth;
  const show = el.showPopover as (this: HTMLElement, options?: { source?: HTMLElement }) => void;
  if (source) show.call(el, { get source() { taken = true; return source; } });
  else show.call(el);
  return taken;
}

/** The trigger of a panel when no ref reached it (a trigger of your own with popovertarget). */
function findTrigger(el: HTMLElement): HTMLElement | null {
  if (!el.id || typeof document === "undefined" || typeof CSS === "undefined" || typeof CSS.escape !== "function") return null;
  return document.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(el.id)}"]`);
}

const OPPOSITE: Record<PopoverSide, PopoverSide> = { top: "bottom", bottom: "top", left: "right", right: "left" };

/**
 * Fixed `top`/`left` (px) for a panel of `panel` size next to `anchor`, for browsers without anchor positioning.
 * 0.18.0: with `viewport` ({ width, height }) it flips to the opposite side when the preferred side has no room and the
 * other has more, and shifts along the side so the panel stays `margin` px (default 8) inside the viewport; `side` in the
 * result is then the side it ended up on.
 */
export function popoverPosition(
  anchor: { top: number; left: number; width: number; height: number },
  panel: { width: number; height: number },
  side: PopoverSide = "bottom",
  align: PopoverAlign = "start",
  offset = 4,
  viewport?: { width: number; height: number },
  margin = 8,
): { top: number; left: number; side?: PopoverSide } {
  const along = (start: number, size: number, own: number) => (align === "start" ? start : align === "end" ? start + size - own : start + (size - own) / 2);
  const at = (s: PopoverSide) => {
    if (s === "top") return { top: anchor.top - panel.height - offset, left: along(anchor.left, anchor.width, panel.width) };
    if (s === "left") return { top: along(anchor.top, anchor.height, panel.height), left: anchor.left - panel.width - offset };
    if (s === "right") return { top: along(anchor.top, anchor.height, panel.height), left: anchor.left + anchor.width + offset };
    return { top: anchor.top + anchor.height + offset, left: along(anchor.left, anchor.width, panel.width) };
  };
  if (!viewport) return at(side);
  // Room on each side of the anchor.
  const room = (s: PopoverSide) =>
    s === "top" ? anchor.top - margin
      : s === "bottom" ? viewport.height - (anchor.top + anchor.height) - margin
        : s === "left" ? anchor.left - margin
          : viewport.width - (anchor.left + anchor.width) - margin;
  const need = (s: PopoverSide) => (s === "top" || s === "bottom" ? panel.height : panel.width) + offset;
  let used = side;
  if (room(side) < need(side) && room(OPPOSITE[side]) > room(side)) used = OPPOSITE[side];
  const p = at(used);
  const clamp = (v: number, own: number, max: number) => Math.max(margin, Math.min(v, max - own - margin));
  if (used === "top" || used === "bottom") p.left = clamp(p.left, panel.width, viewport.width);
  else p.top = clamp(p.top, panel.height, viewport.height);
  return { ...p, side: used };
}

/** `<div class="oc-popover" popover>` of the compound Popover, synced with the open state. */
export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(function PopoverContent(
  { side = "bottom", align = "start", sideOffset, size = "md", title, text, lazy, unmountOnClose, matchTriggerWidth, className, style, children, id, ...rest },
  forwardedRef,
) {
  const ctx = usePopover("PopoverContent");
  // 0.18.0: an id of your own replaced the generated one on the panel only, so popovertarget / aria-controls of the
  // trigger pointed nowhere; now the trigger follows it
  const { setContentId } = ctx;
  useLayoutEffect(() => {
    setContentId(id || undefined);
    return () => setContentId(undefined);
  }, [id, setContentId]);
  // lazy: children from the first open on (and only while open with unmountOnClose).
  const [opened, setOpened] = useState(ctx.open);
  if (ctx.open && !opened) setOpened(true);
  const renderChildren = !lazy || (unmountOnClose ? ctx.open : opened || ctx.open);
  const inner = useRef<HTMLDivElement>(null);
  const ref = useMergedRef(inner, forwardedRef);
  const { open, setOpen } = ctx;
  const openRef = useRef(open);
  openRef.current = open;
  // 0.18.0: does CSS place the panel of this open (null: closed)? And did the fallback write top / left / width?
  const byCssRef = useRef<boolean | null>(null);
  const placedRef = useRef(false);
  const fromRef = useRef<HTMLElement | null>(null);
  // The fallback place (no anchor positioning, or a browser that ignored the source): fixed top / left in px. 0.18.0: minus
  // the margin the stylesheet puts on the open side (--oc-popover-offset), which the offset in px already holds; before,
  // both counted and the panel stood 8px from its anchor instead of 4.
  const placeFallback = (el: HTMLElement, source: HTMLElement) => {
    const r = source.getBoundingClientRect();
    if (matchTriggerWidth) el.style.width = `${r.width}px`;
    const view = typeof window !== "undefined" ? { width: window.innerWidth, height: window.innerHeight } : undefined;
    const p = popoverPosition(r, { width: el.offsetWidth, height: el.offsetHeight }, side, align, sideOffset ?? 4, view);
    const cs = typeof getComputedStyle === "function" ? getComputedStyle(el) : null;
    el.style.top = `${p.top - (parseFloat(cs?.marginTop ?? "") || 0)}px`;
    el.style.left = `${p.left - (parseFloat(cs?.marginLeft ?? "") || 0)}px`;
    placedRef.current = true;
  };
  const placeRef = useRef(placeFallback);
  placeRef.current = placeFallback;
  // The trigger click: open from the source (PopoverAnchor, else the trigger) or close; the toggle event syncs the state.
  const { toggleRef, anchorRef, triggerRef } = ctx;
  useLayoutEffect(() => {
    toggleRef.current = () => {
      const el = inner.current;
      if (!el || typeof el.showPopover !== "function") return false;
      try {
        if (el.matches(":popover-open")) el.hidePopover();
        else {
          const source = anchorRef.current ?? triggerRef.current ?? findTrigger(el);
          byCssRef.current = showFrom(el, source) && supportsAnchors();
          fromRef.current = source;
        }
      } catch { return false; }
      return true;
    };
    return () => { toggleRef.current = null; };
  }, [toggleRef, anchorRef, triggerRef]);

  // Native toggles (trigger click, Esc, light dismiss) -> onOpenChange.
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      const now = (e as Event & { newState?: string }).newState === "open";
      if (now !== openRef.current) setOpen(now);
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, [setOpen]);

  // 0.18.0: a panel that opens while its anchor still moves (a Sheet sliding in, a Dialog scaling up) does not open yet:
  // the open is turned down (beforetoggle preventDefault) and done again from the anchor once it has arrived, as
  // oc-popover.js does. Meanwhile the closed panel carries data-oc-settling. Showing it open but invisible was not enough:
  // Firefox places an anchored panel where its anchor was a frame earlier, so the first visible frame could be off.
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    let stop: (() => void) | null = null;
    let reopening = false;
    const onBefore = (e: Event) => {
      if (reopening) return;
      if ((e as Event & { newState?: string }).newState !== "open") {
        stop?.();
        stop = null;
        el.removeAttribute("data-oc-settling");
        return;
      }
      if (stop) {
        // a second open while it waits (another click, the state again): it keeps waiting
        if (el.hasAttribute("data-oc-settling")) { e.preventDefault(); return; }
        stop();
        stop = null;
      }
      const source = anchorRef.current ?? triggerRef.current ?? findTrigger(el);
      if (!source || !e.cancelable) return;
      let sync = true;
      let still = false;
      const cancel = whenSettled(source, () => {
        if (sync) { still = true; return; }
        stop = null;
        if (!el.hasAttribute("data-oc-settling")) return;
        el.removeAttribute("data-oc-settling");
        // the sheet or dialog closed meanwhile: nothing to open
        if (!source.isConnected || (typeof source.checkVisibility === "function" && !source.checkVisibility())) return;
        reopening = true;
        try {
          byCssRef.current = showFrom(el, source) && supportsAnchors();
          fromRef.current = source;
          if (byCssRef.current === false) placeRef.current(el, source);
        } catch { /* no longer possible */ } finally { reopening = false; }
      });
      sync = false;
      if (still) return;
      e.preventDefault();
      el.setAttribute("data-oc-settling", "");
      stop = cancel;
    };
    el.addEventListener("beforetoggle", onBefore);
    return () => { el.removeEventListener("beforetoggle", onBefore); stop?.(); el.removeAttribute("data-oc-settling"); };
  }, [anchorRef, triggerRef]);

  // State -> native popover (controlled open, or a toggle the owner turned down).
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el || typeof el.showPopover !== "function") return;
    let shown = false;
    try { shown = el.matches(":popover-open"); } catch { shown = false; }
    // The anchor: the PopoverAnchor, else the trigger.
    const anchor = ctx.anchorRef.current;
    const source = anchor ?? ctx.triggerRef.current ?? findTrigger(el);
    try {
      // Opened from the state: always with a source, so CSS anchors it like a click on the trigger does.
      if (open && !shown) {
        byCssRef.current = showFrom(el, source) && supportsAnchors();
        fromRef.current = source;
      } else if (!open && shown) el.hidePopover();
      else if (open && shown && byCssRef.current && anchor && fromRef.current !== anchor) {
        // A PopoverAnchor that came after the open (later in the tree, or mounted later): open again from it.
        el.hidePopover();
        showFrom(el, anchor);
        fromRef.current = anchor;
      }
    } catch { /* not connected or not a popover */ }
    if (!open) { byCssRef.current = null; fromRef.current = null; return; }
    // Opened by the browser (a click on the trigger, popovertarget): the trigger is its implicit anchor.
    if (byCssRef.current == null) byCssRef.current = supportsAnchors();
    if (byCssRef.current) {
      // CSS places it: clear what the fallback wrote on an earlier open.
      if (placedRef.current) { el.style.top = ""; el.style.left = ""; el.style.width = ""; placedRef.current = false; }
      return;
    }
    if (source) placeFallback(el, source);
  }, [open, side, align, sideOffset, matchTriggerWidth, renderChildren, ctx.anchored, ctx.anchorRef, ctx.triggerRef]);

  const vars = {
    ...(sideOffset != null ? { "--oc-popover-offset": `${sideOffset}px` } : {}),
    ...style,
  } as CSSProperties;
  return (
    <div
      ref={ref}
      className={cx("oc-popover", size !== "md" && `oc-popover--${size}`, className)}
      id={id || ctx.contentId}
      role="dialog"
      data-side={side}
      data-align={align}
      data-state={open ? "open" : "closed"}
      data-match-width={matchTriggerWidth ? "" : undefined}
      style={vars}
      {...attrs({ popover: "" })}
      {...rest}
    >
      {title != null && <h3 className="oc-popover-title">{title}</h3>}
      {text != null && <p className="oc-popover-text">{text}</p>}
      {renderChildren ? children : null}
    </div>
  );
});

/** A button that closes the surrounding compound Popover. */
export const PopoverClose = forwardRef<HTMLButtonElement, ButtonProps>(function PopoverClose({ onClick, ...rest }, ref) {
  const ctx = usePopover("PopoverClose");
  const close = useCallback((e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (!e.defaultPrevented) ctx.setOpen(false);
  }, [onClick, ctx]);
  return <Button ref={ref} type="button" {...rest} onClick={close} />;
});
