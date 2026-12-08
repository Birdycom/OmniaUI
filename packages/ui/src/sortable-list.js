// File: packages/ui/src/sortable-list.js
// Map: helpers (items, ids, live region) -> move (DOM or callback) -> keyboard (Space/Enter grab, arrows, Escape) -> arrow buttons
//      -> pointer drag (mouse, pen, touch: ghost + drop line) -> bind -> init -> boot
// Sortable list (0.18.0): <ol class="oc-sortable-list" data-oc-sortable> with li.oc-sortable-item[data-id] children, each with a
// button.oc-sortable-row-grip. Drag the grip with a finger, pen or mouse (pointer events, so it works on a tablet), or focus
// it and press Space (or Enter) to pick the item up, the arrow keys to move it and Space again to drop it (Escape puts it back).
// Optional arrow buttons: [data-oc-move="up"] / [data-oc-move="down"] in an item. Every change is announced in a polite
// live region and fires "oc-reorder" on the list ({ from, to, order: [ids] }). data-oc-reorder-call="method" also calls that
// method on the Livewire component around the list with the new order.
// Frameworks: bindSortableList(list, { move: false, onReorder }) leaves the DOM alone and only reports from / to, so React or
// Vue re-render the items themselves.
// 0.19.0: oc-* events carry detail.reason, detail.source and detail.cancel() (see events.js).

// <oc-event>
/** 0.19.0: dispatch an oc-* CustomEvent; detail gets reason, source and cancel() (existing detail keys win). */
function emitOcEvent(target, name, detail, { reason = "change", source = "user", cancelable = false, bubbles = true } = {}) {
  const win = target.ownerDocument?.defaultView ?? globalThis;
  let event;
  const cancel = () => {
    if (event.cancelable) event.preventDefault();
    else win.console?.warn?.(`${name} cannot be cancelled; cancel() does nothing here.`);
  };
  event = new win.CustomEvent(name, { bubbles, cancelable, detail: { reason, source, ...detail, cancel } });
  target.dispatchEvent(event);
  return event;
}
// </oc-event>

const ITEM = ".oc-sortable-item";
const GRIP = ".oc-sortable-row-grip";

/** The sortable items of a list, in DOM order (the drop line and the ghost do not count). */
export function sortableItems(list) {
  return [...list.children].filter((el) => el.matches(ITEM));
}

/** The ids of the items (data-value, else data-id, else their text), in order. data-value carries the real value when
 *  data-id had to be made unique (a list with the same value twice). */
export function sortableOrder(list) {
  return sortableItems(list).map((el) => el.dataset.value ?? el.dataset.id ?? el.textContent.trim());
}

/** Unique keys for a framework list (React / Vue): keyOf(item, index), a repeated key gets "~2", "~3", ... After a move,
 *  pass the keys you moved along (pending = { items, keys }): when the new items are those same values, those keys come
 *  back, so the moved row keeps its key (and its focus) even when two rows have the same value. */
export function sortableKeys(items, keyOf, pending) {
  if (pending && pending.items.length === items.length && pending.items.every((v, i) => Object.is(v, items[i]))) return pending.keys;
  const seen = new Map();
  return items.map((item, i) => {
    const k = String(keyOf(item, i));
    const n = (seen.get(k) ?? 0) + 1;
    seen.set(k, n);
    return n === 1 ? k : `${k}~${n}`;
  });
}

/** Move one entry of an array from `from` to `to` (a new array). */
export function moveEntry(items, from, to) {
  const next = items.slice();
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

const labelOf = (item) => item.dataset.label || item.querySelector(".oc-sortable-item__body")?.textContent.trim() || item.textContent.trim();

/** A visually hidden live region next to the list (made once). Inside a Livewire component a morph removes every node the
 *  server did not render, so there it goes to the dialog / popover around the list, else to the end of the body. */
function liveRegion(list) {
  if (list._ocLive?.isConnected) return list._ocLive;
  const live = list.ownerDocument.createElement("div");
  live.className = "oc-sr-only oc-visually-hidden";
  live.setAttribute("aria-live", "polite");
  live.setAttribute("aria-atomic", "true");
  live.setAttribute("data-oc-sortable-live", "");
  if (list.closest("[wire\\:id]")) (list.closest("dialog, [popover]") ?? list.ownerDocument.body).append(live);
  else list.after(live);
  list._ocLive = live;
  return live;
}

/** Livewire: after a morph, bind new lists and give bound lists their state back (grabbed item, aria-pressed, focus). */
function hookLivewire(win) {
  if (!win || win._ocSortableHook) return;
  const doc = win.document;
  let queued = false;
  const after = () => {
    if (queued) return;
    queued = true;
    win.queueMicrotask(() => {
      queued = false;
      initSortableLists(doc);
      doc.querySelectorAll("[data-oc-sortable]").forEach((l) => l._ocSortable?.restore());
    });
  };
  win._ocSortableHook = { hooked: false };
  const hook = () => {
    if (win._ocSortableHook.hooked || !win.Livewire?.hook) return;
    win._ocSortableHook.hooked = true;
    win.Livewire.hook("morphed", after);
  };
  hook();
  if (!win._ocSortableHook.hooked) doc.addEventListener("livewire:init", hook, { once: true });
  doc.addEventListener("livewire:navigated", after);
}

/** Bind one list. Options: move (default true: move the DOM node), onReorder(from, to, order), messages
 *  { grabbed, moved, dropped, cancelled } with {label}, {pos} and {count}. Returns { destroy, order }. */
export function bindSortableList(list, options = {}) {
  if (!list || list._ocSortable) return list?._ocSortable;
  const doc = list.ownerDocument;
  const win = doc.defaultView;
  const opts = { move: list.dataset.ocSortableMove !== "false", ...options };
  let moving = false; // true while reorder() moves the node (see onBlur)
  let focusId = null; // data-id of the item whose grip had the focus at the last move (given back after a Livewire morph)
  const byId = (id) => (id == null ? null : sortableItems(list).find((el) => el.dataset.id === id) ?? null);
  const text = {
    grabbed: "{label} grabbed. Position {pos} of {count}. Use the arrow keys to move, Space to drop, Escape to cancel.",
    moved: "{label}: position {pos} of {count}.",
    dropped: "{label} dropped at position {pos} of {count}.",
    cancelled: "Move cancelled. {label} is back at position {pos} of {count}.",
    ...(opts.messages || {}),
  };
  const say = (key, item) => {
    const write = () => {
      const items = sortableItems(list);
      liveRegion(list).textContent = text[key]
        .replace("{label}", labelOf(item))
        .replace("{pos}", String(items.indexOf(item) + 1))
        .replace("{count}", String(items.length));
    };
    // a framework list (move: false) renders the new order after this handler: read the position after that
    if (opts.move) write();
    else win.setTimeout(write, 0);
  };

  /** Move the item at `from` to index `to` (in the list without the item), report it, keep the focus on its grip. */
  function reorder(from, to) {
    const items = sortableItems(list);
    if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return false;
    const item = items[from];
    const id = item.dataset.id;
    const hadFocus = item.contains(doc.activeElement) ? doc.activeElement : null;
    if (opts.move) {
      const rest = items.filter((el) => el !== item);
      const ref = rest[to] ?? null;
      // Chrome fires focusout on the grip while the node is taken out and put back: that is not the user leaving
      moving = true;
      try { list.insertBefore(item, ref ?? (rest.length ? rest[rest.length - 1].nextSibling : null)); } finally { moving = false; }
    }
    const order = sortableOrder(list);
    opts.onReorder?.(from, to, order);
    emitOcEvent(list, "oc-reorder", { from, to, order, id }, { reason: "reorder", source: "user" });
    const call = list.dataset.ocReorderCall;
    if (call && win.Livewire) {
      const host = list.closest("[wire\\:id]");
      const wire = host && win.Livewire.find(host.getAttribute("wire:id"));
      if (wire) (wire.call ? wire.call(call, order) : wire[call]?.(order));
    }
    // a moved node can lose focus; a re-rendered framework list gets the same item back by its data-id
    const refocus = () => {
      const again = id != null ? sortableItems(list).find((el) => el.dataset.id === id) : item;
      const target = hadFocus && again ? (again.contains(hadFocus) ? hadFocus : again.querySelector(GRIP)) : null;
      if (target && doc.activeElement !== target) target.focus({ preventScroll: true });
    };
    if (hadFocus) { focusId = id ?? null; refocus(); win.requestAnimationFrame?.(refocus); }
    return true;
  }

  // keyboard: Space / Enter picks up and drops, arrows move, Home / End to the ends, Escape cancels
  let grabbed = null; // { item, start }
  const setGrab = (item, on) => {
    item.classList.toggle("oc-sortable-item--grabbed", on);
    item.querySelector(GRIP)?.setAttribute("aria-pressed", String(on));
  };
  function onKey(e) {
    const grip = e.target.closest?.(GRIP);
    if (!grip || !list.contains(grip) || grip.disabled) return;
    const item = grip.closest(ITEM);
    const items = sortableItems(list);
    const index = items.indexOf(item);
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (grabbed?.item === item) {
        setGrab(item, false);
        grabbed = null;
        say("dropped", item);
      } else {
        if (grabbed) setGrab(grabbed.item, false);
        grabbed = { item, start: index };
        setGrab(item, true);
        say("grabbed", item);
      }
      return;
    }
    if (!grabbed || grabbed.item !== item) return;
    let to = null;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") to = index - 1;
    else if (e.key === "ArrowDown" || e.key === "ArrowRight") to = index + 1;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = items.length - 1;
    else if (e.key === "Escape") {
      e.preventDefault();
      reorder(index, grabbed.start);
      const back = sortableItems(list).find((el) => el.dataset.id != null && el.dataset.id === item.dataset.id) ?? item;
      setGrab(back, false);
      grabbed = null;
      say("cancelled", back);
      return;
    }
    if (to == null) return;
    e.preventDefault();
    if (reorder(index, Math.max(0, Math.min(items.length - 1, to)))) {
      const now = sortableItems(list).find((el) => el.dataset.id != null && el.dataset.id === item.dataset.id) ?? item;
      if (now !== item) { setGrab(item, false); setGrab(now, true); grabbed.item = now; }
      say("moved", now);
    }
  }
  // a click somewhere else means the user left: a later morph must not pull the focus back
  function onDocDown(e) {
    if (!list.contains(e.target)) focusId = null;
  }
  function onBlur(e) {
    if (e.relatedTarget && !list.contains(e.relatedTarget)) focusId = null;
    // Leaving the grabbed grip drops the item where it is. Moving a focused node also fires focusout in Chrome (our own
    // insertBefore, or a React / Vue re-render after onReorder): that is not the user leaving, so a focusout without a
    // new focus target is decided after reorder() gave the grip its focus back (next frames).
    const g = grabbed;
    if (moving || !g || e.target !== g.item.querySelector(GRIP) || g.item.contains(e.relatedTarget)) return;
    const drop = () => {
      if (grabbed !== g || g.item.contains(doc.activeElement)) return;
      setGrab(g.item, false);
      grabbed = null;
    };
    if (e.relatedTarget == null && win.requestAnimationFrame) win.requestAnimationFrame(() => win.requestAnimationFrame(drop));
    else drop();
  }

  // arrow buttons in an item
  function onClick(e) {
    const btn = e.target.closest?.("[data-oc-move]");
    if (!btn || !list.contains(btn) || btn.disabled) return;
    const item = btn.closest(ITEM);
    const index = sortableItems(list).indexOf(item);
    const to = btn.dataset.ocMove === "up" ? index - 1 : index + 1;
    if (reorder(index, to)) say("moved", sortableItems(list).find((el) => el.dataset.id != null && el.dataset.id === item.dataset.id) ?? item);
  }

  // pointer drag: the grip follows the pointer as a ghost; a drop line shows where it lands
  let drag = null; // { item, from, ghost, line, dx, dy, to, id }
  function targetIndex(y) {
    const rest = sortableItems(list).filter((el) => el !== drag.item);
    let to = rest.length;
    for (let i = 0; i < rest.length; i++) {
      const r = rest[i].getBoundingClientRect();
      if (y < r.top + r.height / 2) { to = i; break; }
    }
    return { to, rest };
  }
  function onDown(e) {
    const grip = e.target.closest?.(GRIP);
    if (!grip || !list.contains(grip) || grip.disabled || e.button > 0 || drag) return;
    const item = grip.closest(ITEM);
    if (!item) return;
    e.preventDefault();
    const rect = item.getBoundingClientRect();
    const ghost = item.cloneNode(true);
    ghost.removeAttribute("id");
    ghost.classList.add("oc-drag-ghost");
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.inlineSize = `${rect.width}px`;
    ghost.style.left = `${rect.left}px`;
    ghost.style.top = `${rect.top}px`;
    const line = doc.createElement("li");
    line.className = "oc-dropline";
    line.setAttribute("role", "presentation");
    line.setAttribute("aria-hidden", "true");
    // in the top layer (popover="manual"), so it stays above an open dialog or sheet; without popovers in the open
    // dialog around the list (also top layer), else at the end of the body
    const top = typeof ghost.showPopover === "function";
    if (top) ghost.setAttribute("popover", "manual");
    (top ? doc.body : list.closest("dialog[open]") ?? doc.body).append(ghost);
    if (top) { try { ghost.showPopover(); } catch { /* not supported here */ } }
    item.classList.add("oc-sortable-item--dragging");
    list.classList.add("is-sorting");
    drag = { item, from: sortableItems(list).indexOf(item), ghost, line, dx: e.clientX - rect.left, dy: e.clientY - rect.top, to: null, pointer: e.pointerId };
    try { grip.setPointerCapture?.(e.pointerId); } catch { /* jsdom, old browsers */ }
    doc.addEventListener("keydown", onDragKey, true);
    onMove(e);
  }
  // Escape while dragging cancels the drag: the item stays where it was
  function onDragKey(e) {
    if (e.key !== "Escape" || !drag) return;
    e.preventDefault();
    e.stopPropagation();
    const item = drag.item;
    finish(null, false);
    say("cancelled", item);
  }
  function onMove(e) {
    if (!drag || e.pointerId !== drag.pointer) return;
    drag.ghost.style.left = `${e.clientX - drag.dx}px`;
    drag.ghost.style.top = `${e.clientY - drag.dy}px`;
    const { to, rest } = targetIndex(e.clientY);
    if (to === drag.to) return;
    drag.to = to;
    if (rest[to]) list.insertBefore(drag.line, rest[to]);
    else list.append(drag.line);
  }
  function finish(e, commit) {
    if (!drag || (e && e.pointerId !== drag.pointer)) return;
    const { item, from, ghost, line, to } = drag;
    drag = null;
    doc.removeEventListener("keydown", onDragKey, true);
    try { if (ghost.matches(":popover-open")) ghost.hidePopover(); } catch { /* older engines */ }
    ghost.remove();
    line.remove();
    item.classList.remove("oc-sortable-item--dragging");
    list.classList.remove("is-sorting");
    if (commit && to != null && reorder(from, to)) say("dropped", sortableItems(list).find((el) => el.dataset.id != null && el.dataset.id === item.dataset.id) ?? item);
  }
  const onUp = (e) => finish(e, true);
  const onCancel = (e) => finish(e, false);

  list.addEventListener("keydown", onKey);
  list.addEventListener("focusout", onBlur);
  list.addEventListener("click", onClick);
  list.addEventListener("pointerdown", onDown);
  list.addEventListener("pointermove", onMove);
  list.addEventListener("pointerup", onUp);
  list.addEventListener("pointercancel", onCancel);
  list.addEventListener("lostpointercapture", onCancel);
  doc.addEventListener("pointerdown", onDocDown, true);
  sortableItems(list).forEach((item) => item.querySelector(GRIP)?.setAttribute("aria-pressed", "false"));
  hookLivewire(win);

  const api = {
    order: () => sortableOrder(list),
    reorder,
    destroy() {
      finish(null, false);
      list.removeEventListener("keydown", onKey);
      list.removeEventListener("focusout", onBlur);
      list.removeEventListener("click", onClick);
      list.removeEventListener("pointerdown", onDown);
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerup", onUp);
      list.removeEventListener("pointercancel", onCancel);
      list.removeEventListener("lostpointercapture", onCancel);
      doc.removeEventListener("pointerdown", onDocDown, true);
      list._ocLive?.remove();
      delete list._ocLive;
      delete list._ocSortable;
    },
    /** After a re-render that reset the markup (Livewire morph): aria-pressed on every grip, the grabbed item by its
     *  data-id, and the focus back on its grip when the morph left it on the body. */
    restore() {
      if (grabbed) {
        const now = byId(grabbed.item.dataset.id) ?? (grabbed.item.isConnected ? grabbed.item : null);
        if (now) grabbed.item = now;
        else grabbed = null;
      }
      sortableItems(list).forEach((item) => setGrab(item, grabbed?.item === item));
      const active = doc.activeElement;
      const lost = !active || active === doc.body || !active.isConnected;
      const target = grabbed?.item ?? byId(focusId);
      if (lost && target) target.querySelector(GRIP)?.focus({ preventScroll: true });
    },
    /** Swap in new options (a framework re-render with a new callback). */
    set(next) { Object.assign(opts, next); },
  };
  list._ocSortable = api;
  return api;
}

/** Bind every [data-oc-sortable] list under scope (once each). */
export function initSortableLists(scope = document) {
  scope.querySelectorAll("[data-oc-sortable]").forEach((list) => bindSortableList(list));
}

// Starts on its own as /js/oc-sortable-list.js (`npx omniaui copy-js sortable-list`), with ?auto or data-oc-auto on the tag.
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-sortable-list") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart()) {
  const boot = () => {
    initSortableLists(document);
    // Livewire re-renders: bind new lists and restore the state of bound ones after every update
    hookLivewire(window);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}
