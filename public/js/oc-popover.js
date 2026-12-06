// File: packages/ui/src/popover.js
// Map: properties that do not move an element -> moving animations around an anchor (whenSettled) -> the source of an
//      open (event.source, else the button with popovertarget / commandfor) -> an open while it moves waits, then
//      showPopover({ source }) (settlePopover) -> one listener per document (installPopovers) -> boot
// 0.18.0: a popover (.oc-popover[popover]) opened from plain HTML or Blade (popovertarget) or by Livewire (model on
// <x-oc::popover>, showPopover({ source })) while its trigger still moves (a sheet or drawer sliding in, a dialog
// scaling up) opens once the trigger has arrived, at its place, like the combobox list. Firefox places an anchored panel
// where its anchor was a frame or more earlier, so a panel shown during the slide trails behind; shown after it, it sits
// right in every browser. The open itself waits (it is turned down and done again with the same source): hiding an open
// panel with a style is not enough in Firefox, which keeps the styles of a flipped panel (position-try-fallbacks) from
// the moment it flipped, so the panel stayed invisible or did not flip back.
// The script writes no style; the closed panel carries data-oc-settling while it waits. Without this script a popover
// simply opens at once, as before. Panels of the React and Vue components wait on their own (they set data-oc-settling
// first); this script leaves them.

const PANEL = ".oc-popover[popover]";
const ATTR = "data-oc-settling";

/** Animated properties that do not move an element; any other (translate, scale, transform, inset, margin, size ...) may.
 *  Same list as whenSettled in combobox.js (this file is copied on its own as oc-popover.js, so it keeps its own copy). */
const STILL = /^(offset|easing|composite|computedOffset|opacity|color|caretColor|accentColor|outline\w*|background\w*|border\w*Color|boxShadow|textShadow|textDecorationColor|fill|stroke|filter|backdropFilter|visibility|display|overlay|contentVisibility|zIndex|cursor|pointerEvents)$/;
/** True when `a` is a running animation with an end, on `anchor` or one of its parents, that moves it. */
function moves(a, anchor, doc) {
  const fx = a.effect;
  const target = fx?.target;
  if (!target || fx.pseudoElement || typeof target.contains !== "function" || !target.contains(anchor)) return false;
  if (a.playState !== "running" && !a.pending) return false;
  if (a.timeline && a.timeline !== doc.timeline) return false;
  if (!Number.isFinite(fx.getComputedTiming?.().endTime)) return false;
  let frames;
  try { frames = fx.getKeyframes(); } catch { return true; }
  return frames.some((k) => Object.keys(k).some((p) => !STILL.test(p)));
}

/** Calls `done` once nothing around `anchor` moves any more: at once when no animation runs, else when the running ones
 *  have finished (plus one frame), at most after `max` ms. Returns a function that cancels the wait. */
export function whenSettled(anchor, done, max = 1000) {
  const doc = anchor?.ownerDocument;
  const running = () => (typeof doc?.getAnimations === "function" ? doc.getAnimations().filter((a) => moves(a, anchor, doc)) : []);
  const first = running();
  if (!first.length) { done(); return () => {}; }
  const win = doc.defaultView ?? globalThis;
  let over = false;
  const finish = () => { if (over) return; over = true; win.clearTimeout(timer); done(); };
  const timer = win.setTimeout(finish, max);
  const wait = (list) => Promise.all(list.map((a) => a.finished.catch(() => {}))).then(() => {
    if (over) return;
    const more = running();
    if (more.length) wait(more);
    // one frame later: Firefox still places an anchored panel at an older place in the frame the animation ends
    else if (typeof win.requestAnimationFrame === "function") win.requestAnimationFrame(finish);
    else finish();
  });
  wait(first);
  return () => { over = true; win.clearTimeout(timer); };
}

/** The element a popover opens from: the source of the toggle event (showPopover({ source }), a popovertarget or
 *  commandfor button in browsers that report it), else the first button with popovertarget or commandfor = its id. */
export function popoverSource(panel, event) {
  const src = event?.source;
  if (src && src.nodeType === 1) return src;
  const id = panel?.id;
  if (!id) return null;
  const doc = panel.ownerDocument;
  const q = String(id).replace(/["\\]/g, "\\$&");
  return doc.querySelector(`[popovertarget="${q}"], [commandfor="${q}"]`);
}

const waits = new WeakMap();
const reopening = new WeakSet();

const shown = (el) => el.isConnected && (typeof el.checkVisibility !== "function" || el.checkVisibility());

/** beforetoggle of one panel. An open while its source still moves is turned down (preventDefault) and done again with
 *  showPopover({ source }) once the source stands still; meanwhile the closed panel carries data-oc-settling. Removing
 *  that attribute cancels the pending open (the Livewire model turned off). Closing ends a wait. A panel that a wrapper
 *  (React, Vue) marked itself is left alone. Returns true when the open waits. */
export function settlePopover(panel, event) {
  if (reopening.has(panel)) return false;
  const own = waits.get(panel);
  if (event?.newState !== "open") {
    if (own) { own(); waits.delete(panel); panel.removeAttribute(ATTR); }
    return false;
  }
  if (own) {
    // a second open while it waits (another click on the trigger): it keeps waiting
    if (panel.hasAttribute(ATTR)) { event.preventDefault?.(); return true; }
    own();
    waits.delete(panel);
  } else if (panel.hasAttribute(ATTR)) return false;
  const source = popoverSource(panel, event);
  if (!source || event.cancelable === false) return false;
  let sync = true;
  let still = false;
  const cancel = whenSettled(source, () => {
    if (sync) { still = true; return; }
    waits.delete(panel);
    if (!panel.hasAttribute(ATTR)) return;
    panel.removeAttribute(ATTR);
    // the sheet or dialog closed meanwhile: nothing to open
    if (!shown(source)) return;
    reopening.add(panel);
    try { panel.showPopover({ source }); } catch {
      try { panel.showPopover(); } catch { /* not supported or no longer possible */ }
    } finally { reopening.delete(panel); }
  });
  sync = false;
  if (still) return false;
  event.preventDefault();
  panel.setAttribute(ATTR, "");
  waits.set(panel, cancel);
  return true;
}

/** One capture listener per document: beforetoggle does not bubble. It adds a one-time listener on the panel itself, so
 *  it runs after the panel's own listeners (a React or Vue panel marks itself there first). Returns the document. */
// a mark shared by every copy of this file (the package import and /js/oc-popover.js on one page install it once)
const INSTALLED = Symbol.for("omniaui.popovers");

export function installPopovers(doc = typeof document !== "undefined" ? document : null) {
  if (!doc || doc[INSTALLED]) return doc;
  doc[INSTALLED] = true;
  const Element = doc.defaultView?.Element;
  doc.addEventListener("beforetoggle", (e) => {
    const panel = e.target;
    if (!Element || !(panel instanceof Element) || !panel.matches(PANEL)) return;
    // an open that a listener turned down (preventDefault) does not happen: nothing to wait for
    const once = (ev) => { if (ev === e && !(ev.newState === "open" && ev.defaultPrevented)) settlePopover(panel, ev); };
    panel.addEventListener("beforetoggle", once, { once: true });
  }, true);
  return doc;
}

// Starts on its own as /js/oc-popover.js (`npx omniaui copy-js popover`), with ?auto in the URL or data-oc-auto on the tag.
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-popover") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart()) installPopovers(document);
