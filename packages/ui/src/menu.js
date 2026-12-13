// File: packages/ui/src/menu.js
// Map: helpers (items of one menu level, trigger of a menu, open/close) -> roles (menu, menuitem, separator, aria-haspopup)
//      -> keys in a menu (arrows, Home/End, type-ahead, sub-menus, Escape, Tab) -> keys on a trigger (ArrowDown/Up open)
//      -> focus on open (popover toggle event, toggle mode .is-open) -> install once per document (delegated) -> boot
// 0.18.0: keyboard for dropdown menus (.oc-dropdown-menu) after the WAI-ARIA menu button pattern, for the popover version
// and the class-toggle version (.oc-dropdown.is-open). Delegated on the document, so menus added later (Livewire morphs,
// React, Vue) work without binding. A menu inside <nav> (a site or navigation menu with plain links) and a menu with
// data-oc-menu="off" keep their own semantics: no role="menu" is forced on them.
//   - The trigger gets aria-haspopup="menu" and aria-expanded; ArrowDown / ArrowUp on it open the menu on the first or
//     last item. On open the first item gets the focus.
//   - In the menu: ArrowDown / ArrowUp to the next / previous item (round), Home / End, a letter to the next item that
//     starts with it, Escape closes and puts the focus back on the trigger, Tab closes and goes on from the trigger.
//   - Sub-menu (.oc-dropdown-sub): ArrowRight, Enter or Space on its item opens it on the first item; ArrowLeft or
//     Escape go back to that item.
//   - Check and radio items (role menuitemcheckbox / menuitemradio) toggle with Enter and Space, like any button.
// Closing a toggle-mode menu fires a cancelable "oc-menu-close" event on the menu (React and Vue close on it); a Blade
// toggle menu ([data-oc-dropdown]) is closed here.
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

const MENU = ".oc-dropdown-menu";
const LEVEL = ".oc-dropdown-menu, .oc-dropdown-submenu";
const ITEM = '.oc-dropdown-item, [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

/** A menu that gets the menu pattern (not inside <nav>, not data-oc-menu="off", not another role). */
export function isAppMenu(menu) {
  if (!menu || !menu.matches?.(MENU)) return false;
  if (menu.closest('[data-oc-menu="off"]')) return false;
  const role = menu.getAttribute("role");
  if (role === "menu") return true;
  return !role && !menu.closest("nav");
}

const usable = (el) => !el.hidden && !el.closest("[hidden]") && !el.disabled && el.getAttribute("aria-disabled") !== "true";

/** The items of one menu level (the menu itself or a sub-menu), without the items of deeper sub-menus. */
export function menuItems(level) {
  return [...level.querySelectorAll(ITEM)].filter((el) => el.closest(LEVEL) === level && usable(el));
}

/** The trigger of a menu: the element with popovertarget or aria-controls pointing at its id. */
export function menuTrigger(menu) {
  const id = menu?.id;
  if (!id) {
    // toggle mode without an id: the button right before the menu in the .oc-dropdown wrapper
    const box = menu?.closest(".oc-dropdown");
    return box?.querySelector(":scope > button, :scope > [aria-expanded]") ?? null;
  }
  const doc = menu.ownerDocument;
  const esc = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(id) : id.replace(/["\\]/g, "\\$&");
  return doc.querySelector(`[popovertarget="${esc}"], [aria-controls="${esc}"]`);
}

const isPopover = (menu) => menu.hasAttribute("popover");
export function isMenuOpen(menu) {
  if (isPopover(menu)) {
    try { return menu.matches(":popover-open"); } catch { return false; }
  }
  return !!menu.closest(".oc-dropdown")?.classList.contains("is-open");
}

/** Roles of the menu pattern; an attribute that is already there is kept. */
export function applyMenuRoles(menu) {
  if (!isAppMenu(menu)) return;
  if (!menu.hasAttribute("role")) menu.setAttribute("role", "menu");
  for (const el of menu.querySelectorAll(".oc-dropdown-item")) if (!el.hasAttribute("role")) el.setAttribute("role", "menuitem");
  for (const el of menu.querySelectorAll(".oc-dropdown-separator")) if (!el.hasAttribute("role")) el.setAttribute("role", "separator");
  for (const el of menu.querySelectorAll(".oc-dropdown-submenu")) if (!el.hasAttribute("role")) el.setAttribute("role", "menu");
  for (const el of menu.querySelectorAll(".oc-dropdown-sub > .oc-dropdown-item")) {
    if (!el.hasAttribute("aria-haspopup")) el.setAttribute("aria-haspopup", "menu");
    if (!el.hasAttribute("aria-expanded")) el.setAttribute("aria-expanded", "false");
  }
  const trigger = menuTrigger(menu);
  if (trigger && !trigger.hasAttribute("aria-haspopup")) trigger.setAttribute("aria-haspopup", "menu");
}

function focusItem(list, index) {
  const el = list[(index + list.length) % list.length];
  el?.focus();
  return el;
}

/** Focus the first (or "last") item of a menu level. */
export function focusMenu(level, which = "first") {
  const list = menuItems(level);
  return focusItem(list, which === "last" ? list.length - 1 : 0);
}

/** Close a menu and (by default) put the focus back on its trigger. */
export function closeMenuEl(menu, { focusTrigger = true } = {}) {
  const trigger = menuTrigger(menu);
  if (isPopover(menu)) {
    try { menu.hidePopover(); } catch { /* already closed */ }
  } else {
    if (!emitOcEvent(menu, "oc-menu-close", null, { reason: "close", source: "user", cancelable: true }).defaultPrevented) {
      const box = menu.closest("[data-oc-dropdown]");
      if (box) {
        box.classList.remove("is-open");
        box.querySelector(":scope > button[aria-expanded]")?.setAttribute("aria-expanded", "false");
      }
    }
  }
  if (focusTrigger) trigger?.focus();
}

function openSub(item) {
  const sub = item.parentElement?.querySelector(":scope > .oc-dropdown-submenu");
  if (!sub) return false;
  item.setAttribute("aria-expanded", "true");
  focusMenu(sub, "first");
  return true;
}

/** Keydown inside a menu. Returns true when the key was used. */
export function menuKeydown(event, menu) {
  const target = event.target;
  const level = target.closest?.(LEVEL);
  if (!level || !menu.contains(level)) return false;
  const list = menuItems(level);
  const at = list.indexOf(target.closest(ITEM));
  const key = event.key;
  const sub = level.matches(".oc-dropdown-submenu");
  const done = () => { event.preventDefault(); event.stopPropagation(); return true; };
  if (key === "ArrowDown") { focusItem(list, at < 0 ? 0 : at + 1); return done(); }
  if (key === "ArrowUp") { focusItem(list, at < 0 ? list.length - 1 : at - 1); return done(); }
  if (key === "Home" || key === "PageUp") { focusItem(list, 0); return done(); }
  if (key === "End" || key === "PageDown") { focusItem(list, list.length - 1); return done(); }
  const item = at >= 0 ? list[at] : null;
  const opensSub = item && (item.getAttribute("aria-haspopup") === "menu" || item.parentElement?.matches(".oc-dropdown-sub"));
  if (opensSub && (key === "ArrowRight" || key === "Enter" || key === " ")) {
    if (openSub(item)) return done();
  }
  if (sub && (key === "ArrowLeft" || key === "Escape")) {
    const parentItem = level.parentElement?.querySelector(":scope > .oc-dropdown-item");
    parentItem?.setAttribute("aria-expanded", "false");
    parentItem?.focus();
    return done();
  }
  if (key === "Escape") { closeMenuEl(menu); return done(); }
  if (key === "Tab") {
    // the menu closes; the browser goes on from the trigger (no preventDefault)
    closeMenuEl(menu);
    return true;
  }
  if (key.length === 1 && key !== " " && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const ch = key.toLocaleLowerCase();
    const text = (el) => (el.textContent || "").trim().toLocaleLowerCase();
    for (let i = 1; i <= list.length; i++) {
      const el = list[(at + i + list.length) % list.length];
      if (text(el).startsWith(ch)) { el.focus(); return done(); }
    }
  }
  return false;
}

let lastTriggerKey = "";

/** Keydown on a trigger: ArrowDown / ArrowUp open the menu on the first / last item. */
export function triggerKeydown(event, menu) {
  const key = event.key;
  if (key !== "ArrowDown" && key !== "ArrowUp") {
    if (key === "Enter" || key === " ") lastTriggerKey = "first";
    return false;
  }
  event.preventDefault();
  lastTriggerKey = key === "ArrowUp" ? "last" : "first";
  if (isMenuOpen(menu)) { focusMenu(menu, lastTriggerKey); return true; }
  if (isPopover(menu)) {
    try { menu.showPopover({ source: event.currentTarget instanceof Element ? event.currentTarget : undefined }); } catch {
      try { menu.showPopover(); } catch { /* not supported */ }
    }
  } else event.target.click?.();
  return true;
}

function afterOpen(menu) {
  applyMenuRoles(menu);
  menuTrigger(menu)?.setAttribute("aria-expanded", "true");
  const which = lastTriggerKey || "first";
  lastTriggerKey = "";
  if (!menu.contains(menu.ownerDocument.activeElement)) focusMenu(menu, which);
}

const installed = new WeakSet();

/** Installs the menu keyboard on a document once (delegated listeners). Returns the document. */
export function installMenus(doc = typeof document !== "undefined" ? document : null) {
  if (!doc || installed.has(doc)) return doc;
  installed.add(doc);
  for (const m of doc.querySelectorAll(MENU)) applyMenuRoles(m);
  doc.addEventListener("keydown", (e) => {
    const t = e.target;
    if (!(t instanceof doc.defaultView.Element)) return;
    const menu = t.closest(MENU);
    if (e.defaultPrevented) return;
    if (menu) { if (isAppMenu(menu)) menuKeydown(e, menu); return; }
    const id = t.getAttribute("popovertarget") || (t.getAttribute("aria-haspopup") === "menu" || t.closest(".oc-dropdown") ? t.getAttribute("aria-controls") : null);
    let target = id ? doc.getElementById(id) : null;
    if (!target && t.closest(".oc-dropdown") && t.parentElement?.matches(".oc-dropdown")) target = t.parentElement.querySelector(`:scope > ${MENU}`);
    if (target && isAppMenu(target)) triggerKeydown(e, target);
  });
  // popover menus: focus on open, aria-expanded on the trigger
  doc.addEventListener("toggle", (e) => {
    const menu = e.target;
    if (!(menu instanceof doc.defaultView.Element) || !isAppMenu(menu)) return;
    if (e.newState === "open") afterOpen(menu);
    else {
      menuTrigger(menu)?.setAttribute("aria-expanded", "false");
      for (const el of menu.querySelectorAll('.oc-dropdown-sub > [aria-expanded="true"]')) el.setAttribute("aria-expanded", "false");
    }
  }, true);
  // toggle mode: the wrapper gets .is-open (a click, React or Vue state, Blade script)
  const View = doc.defaultView;
  if (View?.MutationObserver) {
    new View.MutationObserver((records) => {
      for (const r of records) {
        const box = r.target;
        if (!(box instanceof View.Element) || !box.matches(".oc-dropdown")) continue;
        const was = (r.oldValue || "").split(/\s+/).includes("is-open");
        const now = box.classList.contains("is-open");
        if (was === now) continue;
        const menu = box.querySelector(`:scope > ${MENU}`);
        if (!menu || !isAppMenu(menu)) continue;
        if (now) afterOpen(menu);
        else menuTrigger(menu)?.setAttribute("aria-expanded", "false");
      }
    }).observe(doc.documentElement, { subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
  }
  // sub-menus opened with the mouse or by focus: aria-expanded follows
  doc.addEventListener("focusin", (e) => {
    const t = e.target;
    if (!(t instanceof doc.defaultView.Element)) return;
    const menu = t.closest(MENU);
    if (!menu || !isAppMenu(menu)) return;
    for (const el of menu.querySelectorAll('.oc-dropdown-sub > [aria-haspopup="menu"]')) {
      const open = el.parentElement.contains(t) && t !== el;
      if (open || el.getAttribute("aria-expanded") === "true") el.setAttribute("aria-expanded", String(open));
    }
  });
  return doc;
}

// Starts on its own as /js/oc-menu.js (`npx omniaui copy-js menu`), with ?auto in the URL or data-oc-auto on the tag.
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-menu") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart()) {
  const boot = () => installMenus(document);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}
