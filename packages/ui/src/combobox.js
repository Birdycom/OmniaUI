// File: packages/ui/src/combobox.js
// Map: label/value of an option -> filter -> option markup from data (setOptions) -> active option (arrows, Home/End)
//      -> choose (Enter, click; clear and custom rows) -> server search (event or URL, debounced) -> portal (list in body)
//      -> open/close -> bind one .oc-combobox -> init every [data-oc-combobox] -> boot
// Behaviour for the CSS combobox (.oc-combobox) in plain HTML and Blade: typing filters the list, the arrow keys move
// the active option (aria-activedescendant), Enter or a click chooses, Escape closes. The chosen option gets
// aria-selected, its label goes into the field and its icon (.oc-combobox-option-icon, or its image / emoji) into the
// field's .oc-combobox-icon. A hidden input in the wrapper (input[type=hidden]) gets the option's data-value, for forms.
// Catalog mode (0.17.0), all optional, on the wrapper:
//   data-oc-search="event"        no local filter; event oc-combobox-search { query } (debounced, loading row on); answer with root.ocSetOptions(items, query)
//   data-oc-search-url="/x?q="    no local filter; fetches url + query, JSON [{ value, label, description, icon, image, emoji, disabled }]
//   data-oc-search-delay="250"    debounce in ms
//   data-oc-portal                the list floats above everything (position: fixed under the field). 0.18.0: where the
//                                 browser has popovers the list stays in place as popover="manual" in the top layer, so
//                                 it also works inside a modal <dialog> (body content is inert there); elsewhere it moves
//                                 to document.body while open. Where CSS anchor positioning works (anchoredList) CSS
//                                 places it and the script writes no style on it; elsewhere the script sets the place as
//                                 data (--oc-portal-top / -left / -width), above the field when there is no room below.
//                                 While a sheet, drawer or dialog around the field is still animating in, the list waits
//                                 until it has arrived (whenSettled); the field takes typing and keys all the time
//   li.oc-combobox-clear          a row with data-value="" that clears the choice
//   li.oc-combobox-custom         a row that takes what was typed (data-oc-custom-label='Use "{query}"'), shown when nothing matches exactly
//   .oc-combobox-footer > a       a manage link under the list (event oc-combobox-manage)
// Events on the wrapper: oc-combobox-change { value, label, custom }, oc-combobox-search { query }, oc-combobox-manage.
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

const OPTION = ".oc-combobox-option";

/** 0.18.0: can CSS place the top-layer list itself? The whole set the stylesheet uses (same test as its @supports):
 *  anchor-scope (one name per combobox), position-area, position-try-fallbacks (flip) and anchor-size (width). Then the
 *  script sets nothing on the list; otherwise it measures the field (fallback). */
export function anchoredList(win = globalThis) {
  const css = win.CSS;
  if (!css || typeof css.supports !== "function") return false;
  return ["anchor-scope: --a", "position-area: block-end", "position-try-fallbacks: flip-block", "width: anchor-size(width)"].every((d) => css.supports(d));
}
/** 0.18.0: while you type in an icon-only trigger the field opens towards the start; CSS flips it towards the end when
 *  the start has no room (anchor-scope + position-try-fallbacks). Without that support: measure once and set
 *  [data-typing-end] when the field would start left of the screen (right of it in rtl). Returns the flag. */
export function fitTypingField(root, input, win = globalThis) {
  const css = win.CSS;
  if (!root || !input) return false;
  if (!root.hasAttribute("data-typing")) { root.removeAttribute("data-typing-end"); return false; }
  if (css && typeof css.supports === "function" && css.supports("anchor-scope: --a") && css.supports("position-try-fallbacks: flip-inline")) return false;
  root.removeAttribute("data-typing-end");
  const r = input.getBoundingClientRect();
  const rtl = win.getComputedStyle?.(root).direction === "rtl";
  const out = rtl ? r.right > (win.innerWidth || 0) - 4 : r.left < 4;
  root.toggleAttribute("data-typing-end", out);
  return out;
}
const VISUAL = ".oc-combobox-option-icon, .oc-combobox-option-image, .oc-combobox-option-emoji";

// 0.18.0: properties whose animation does not move an element. Any other property (translate, scale, transform, inset,
// margin, size ...) may, so a list anchored to a field inside it waits for it.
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

/** 0.18.0: calls `done` once nothing around `anchor` moves any more: at once when no animation runs, else when the running
 *  ones (a sheet or drawer sliding in, a dialog scaling up) have finished, at most after `max` ms. Firefox places an
 *  anchored panel where its anchor was a frame or more earlier, so a list shown during the slide trails behind the field;
 *  shown after it, it sits right in every browser. Returns a function that cancels the wait. */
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

/** Text label of an option (without the icon, image, emoji or description). */
export function optionLabel(option) {
  const own = option.querySelector(".oc-combobox-option-label");
  if (own) return own.textContent.trim();
  return [...option.childNodes].filter((n) => !(n.nodeType === 1 && n.matches(VISUAL))).map((n) => n.textContent).join("").trim();
}

/** Value of an option: data-value, else its label. */
export function optionValue(option) {
  return option.dataset.value ?? optionLabel(option);
}

/** True when the label contains the query (case and accents ignored). */
export function matches(label, query) {
  return fold(label).includes(fold(query).trim());
}
const fold = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** One <li class="oc-combobox-option"> from data: { value, label, description, icon, image, emoji, disabled }. */
export function optionElement(item, doc = document) {
  const li = doc.createElement("li");
  li.className = "oc-combobox-option";
  li.setAttribute("role", "option");
  li.tabIndex = -1;
  li.dataset.value = String(item.value ?? item.label ?? "");
  li.setAttribute("aria-selected", "false");
  if (item.disabled) li.setAttribute("aria-disabled", "true");
  if (item.icon) {
    const span = doc.createElement("span");
    span.className = "oc-combobox-option-icon";
    span.setAttribute("aria-hidden", "true");
    const icon = doc.createElement("iconify-icon");
    icon.setAttribute("icon", String(item.icon));
    icon.setAttribute("aria-hidden", "true");
    span.append(icon);
    li.append(span);
  } else if (item.image) {
    const img = doc.createElement("img");
    img.className = "oc-combobox-option-image";
    img.src = String(item.image);
    img.alt = "";
    li.append(img);
  } else if (item.emoji) {
    const span = doc.createElement("span");
    span.className = "oc-combobox-option-emoji";
    span.setAttribute("aria-hidden", "true");
    span.textContent = String(item.emoji);
    li.append(span);
  }
  if (item.description) {
    const text = doc.createElement("span");
    text.className = "oc-combobox-option-text";
    const label = doc.createElement("span");
    label.className = "oc-combobox-option-label";
    label.textContent = String(item.label ?? "");
    const desc = doc.createElement("span");
    desc.className = "oc-combobox-option-description";
    desc.textContent = String(item.description);
    text.append(label, desc);
    li.append(text);
  } else li.append(doc.createTextNode(String(item.label ?? "")));
  return li;
}

/** Markup for the field icon of an option: its icon, image or emoji (empty when it has none). */
function visualHtml(option) {
  const icon = option.querySelector(":scope > .oc-combobox-option-icon");
  if (icon) return icon.innerHTML;
  const other = option.querySelector(":scope > .oc-combobox-option-image, :scope > .oc-combobox-option-emoji");
  return other ? other.outerHTML : null;
}

let uid = 0;

// 0.18.0: focus alone opens the list only when the user tabbed into the field. A dialog, sheet or drawer that focuses
// the field when it opens (autofocus, focus()) leaves the list closed until a click, typing, Arrow Down or Enter.
const watched = new WeakSet();
let tabAt = -Infinity;
const now = () => (globalThis.performance?.now?.() ?? Date.now());
function watchTab(doc) {
  if (!doc || watched.has(doc)) return;
  watched.add(doc);
  doc.addEventListener("keydown", (e) => { if (e.key === "Tab") tabAt = now(); }, true);
}
/** True right after a Tab press: the focus that follows came from the user, not from a script or autofocus. */
export function focusFromTab() { return now() - tabAt < 400; }

/** Starts one .oc-combobox. Returns a function that stops it. */
export function bindCombobox(root) {
  const input = root.querySelector(".oc-combobox-input");
  const popup = root.querySelector(":scope > .oc-combobox-list") ?? root.querySelector(".oc-combobox-list");
  if (!input || !popup || root.dataset.ocBound != null) return () => {};
  const list = popup.matches('[role="listbox"]') ? popup : popup.querySelector('[role="listbox"]') ?? popup;
  // 0.19.2: a scrollable list is a Tab stop in Chrome, also when closed: keep it out of the tab order (focus stays in the field)
  list.tabIndex = -1;
  popup.tabIndex = -1;
  root.dataset.ocBound = "";
  const doc = root.ownerDocument;
  const win = doc.defaultView ?? globalThis;
  watchTab(doc);
  // data-oc-fixed on the icon slot (0.17.2, an icon-only trigger with a code such as "NL"): the slot keeps its content.
  const slot = root.querySelector(":scope > .oc-combobox-icon:not([data-oc-fixed])");
  const placeholderIcon = slot ? slot.innerHTML : "";
  const hidden = root.querySelector(':scope > input[type="hidden"]');
  const empty = list.querySelector(".oc-combobox-empty");
  const custom = list.querySelector(".oc-combobox-custom");
  const customTemplate = custom?.dataset.ocCustomLabel || 'Use "{query}"';
  const searchUrl = root.dataset.ocSearchUrl;
  const remote = root.dataset.ocSearch != null || searchUrl != null;
  const delay = Number(root.dataset.ocSearchDelay ?? 250);
  const portal = root.dataset.ocPortal != null;
  const options = () => [...list.querySelectorAll(OPTION)];
  const plain = () => options().filter((o) => !o.matches(".oc-combobox-clear, .oc-combobox-custom"));
  const enabled = () => options().filter((o) => !o.hidden && o.getAttribute("aria-disabled") !== "true");
  const ids = () => options().forEach((o) => { if (!o.id) o.id = `oc-combobox-option-${++uid}`; });
  ids();

  // Portal. 0.18.0: with popover support the popup stays in the wrapper as popover="manual" and is shown in the top
  // layer (fixed to the viewport, above a modal dialog, not cut off by a transformed or clipping parent). A manual
  // popover has no light dismiss: blur and Escape close it below. Without popover support the popup leaves the wrapper
  // while open and comes back when it closes (a marker keeps its place).
  const topLayer = portal && typeof popup.showPopover === "function";
  if (topLayer) {
    popup.setAttribute("popover", "manual");
    popup.classList.add("oc-combobox-list--portal");
    if (root.dataset.module) popup.dataset.module = root.dataset.module;
  }
  // 0.18.0: in the top layer CSS anchor positioning places the list (under the field, flips when there is no room); only
  // browsers without it get the measured place below.
  const byCss = topLayer && anchoredList(win);
  const marker = portal && !topLayer ? doc.createComment("oc-combobox-list") : null;
  // The measured place, as data (.oc-combobox-list--portal is fixed and reads it; no other style on the list).
  const place = () => {
    const r = root.getBoundingClientRect();
    const vw = win.innerWidth || 0;
    const vh = win.innerHeight || 0;
    // 0.18.0: the list is at least 12rem wide (as with CSS anchor positioning), at most the viewport minus 16px.
    const rem = parseFloat(win.getComputedStyle(doc.documentElement).fontSize) || 16;
    const width = Math.min(Math.max(r.width, 12 * rem), vw ? vw - 16 : Infinity);
    // 0.18.0: inside the viewport (8px from its edges): aligned with the end of the field when it does not fit from its
    // start (as CSS flip-inline does), and above the field when there is no room below it but more above.
    const left = vw ? Math.max(8, Math.min(r.left + width > vw - 8 ? r.right - width : r.left, vw - width - 8)) : r.left;
    const height = popup.offsetHeight || 0;
    const below = vh - r.bottom - 12;
    const above = r.top - 12;
    const top = vh && height > below && above > below ? Math.max(8, r.top - 4 - height) : r.bottom + 4;
    popup.style.setProperty("--oc-portal-top", `${top}px`);
    popup.style.setProperty("--oc-portal-left", `${left}px`);
    popup.style.setProperty("--oc-portal-width", `${width}px`);
  };
  // While open the list follows the field: scroll and resize, and (0.18.0) every frame during the first second, so it
  // keeps up with a sheet or drawer that is still sliding in (a dialog focuses the field before its panel has arrived).
  let following = false;
  let frame = 0;
  let last = "";
  let until = 0;
  const track = (now) => {
    const r = root.getBoundingClientRect();
    const key = `${r.left},${r.bottom},${r.width},${popup.offsetHeight}`;
    if (key !== last) { last = key; place(); }
    if (!until) until = now + 1000;
    if (now < until) frame = win.requestAnimationFrame(track);
  };
  const follow = (on) => {
    if (on === following) return;
    following = on;
    const fn = on ? "addEventListener" : "removeEventListener";
    win[fn]("scroll", place, true);
    win[fn]("resize", place);
    if (typeof win.requestAnimationFrame !== "function") return;
    if (on) { last = ""; until = 0; frame = win.requestAnimationFrame(track); }
    else win.cancelAnimationFrame(frame);
  };
  const shown = () => { try { return popup.matches(":popover-open"); } catch { return false; } };
  // 0.18.0: the list is shown once nothing around the field moves (whenSettled); closing cancels a wait.
  let waiting = null;
  const showPortal = (open) => {
    if (!portal) return;
    if (waiting) { waiting(); waiting = null; }
    if (!open) { reveal(false); return; }
    let now = true;
    let done = false;
    const stop = whenSettled(input, () => { done = true; if (!now) waiting = null; reveal(true); });
    now = false;
    if (!done) waiting = stop;
  };
  const reveal = (open) => {
    if (topLayer) {
      if (open) {
        if (!byCss) place();
        try { if (!shown()) popup.showPopover(); } catch { /* not connected */ }
        // shown now, so its height is known: below or above the field
        if (!byCss) place();
        popup.dataset.open = "";
      } else {
        popup.dataset.open = "false";
        try { if (shown()) popup.hidePopover(); } catch { /* already closed */ }
      }
      if (!byCss) follow(open);
      return;
    }
    if (open) {
      if (popup.parentNode !== doc.body) {
        popup.before(marker);
        popup.classList.add("oc-combobox-list--portal");
        if (root.dataset.module) popup.dataset.module = root.dataset.module;
        doc.body.append(popup);
        follow(true);
      }
      place();
      popup.dataset.open = "";
    } else if (popup.parentNode === doc.body) {
      popup.dataset.open = "false";
      marker.replaceWith(popup);
      follow(false);
    } else popup.dataset.open = "false";
  };

  const focused = () => root.contains(doc.activeElement);
  const setOpen = (open) => {
    if (open) root.removeAttribute("data-open");
    else root.dataset.open = "false";
    input.setAttribute("aria-expanded", String(open && focused()));
    showPortal(open && focused());
  };
  const setActive = (option) => {
    options().forEach((o) => o.toggleAttribute("data-active", o === option));
    if (option) {
      input.setAttribute("aria-activedescendant", option.id);
      option.scrollIntoView?.({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  };
  const setLoading = (on) => {
    list.toggleAttribute("aria-busy", on);
    if (on) list.setAttribute("aria-busy", "true");
    let row = list.querySelector(".oc-combobox-loading");
    if (on && !row) {
      row = doc.createElement("li");
      row.className = "oc-combobox-loading";
      row.setAttribute("role", "presentation");
      row.textContent = root.dataset.ocLoadingText || "Loading...";
      list.append(row);
    }
    if (row) row.hidden = !on;
    if (on && empty) empty.hidden = true;
  };
  const updateCustom = (q) => {
    if (!custom) return false;
    const query = q.trim();
    const show = query !== "" && !plain().some((o) => fold(optionLabel(o)) === fold(query));
    custom.hidden = !show;
    custom.dataset.value = query;
    custom.textContent = customTemplate.replace("{query}", query);
    return show;
  };
  const filter = () => {
    const q = input.value;
    let shown = 0;
    plain().forEach((o) => { o.hidden = remote ? false : !matches(optionLabel(o), q); if (!o.hidden) shown++; });
    const withCustom = updateCustom(q);
    if (empty) empty.hidden = shown > 0 || withCustom || list.getAttribute("aria-busy") === "true";
    if (slot && !q) slot.innerHTML = placeholderIcon;
    setActive(enabled().find((o) => !o.matches(".oc-combobox-clear")) ?? null);
    if (following) place();
  };
  const choose = (option) => {
    if (!option || option.getAttribute("aria-disabled") === "true") return;
    const isClear = option.matches(".oc-combobox-clear");
    const isCustom = option.matches(".oc-combobox-custom");
    options().forEach((o) => o.setAttribute("aria-selected", String(o === option && !isClear)));
    const value = isClear ? "" : isCustom ? option.dataset.value ?? "" : optionValue(option);
    const label = isClear ? "" : isCustom ? value : optionLabel(option);
    input.value = label;
    root.removeAttribute("data-typing");
    root.removeAttribute("data-typing-end");
    if (hidden) hidden.value = value;
    if (slot) slot.innerHTML = (!isClear && !isCustom && visualHtml(option)) || placeholderIcon;
    plain().forEach((o) => { o.hidden = false; });
    if (custom) custom.hidden = true;
    if (empty) empty.hidden = true;
    setOpen(false);
    // 0.19.0: an icon-only trigger that keeps the focus after a choice (Enter, a click in the list) hides the new label
    // again, so the next key starts a new search instead of being added behind the invisible label.
    if (doc.activeElement === input) selectHidden();
    emitOcEvent(root, "oc-combobox-change", { value, label, custom: isCustom }, { reason: isClear ? "clear" : isCustom ? "custom" : "select", source: "user" });
  };

  /** Replaces the plain options with new ones from data (server search results). With `query`, an answer for an older
   *  question than what is in the field now is dropped. */
  const setOptions = (items, query) => {
    if (query != null && query !== input.value) return;
    plain().forEach((o) => o.remove());
    const before = custom ?? empty ?? list.querySelector(".oc-combobox-loading");
    const current = hidden?.value;
    for (const item of items ?? []) {
      const li = optionElement(item, doc);
      if (current != null && current !== "" && li.dataset.value === current) li.setAttribute("aria-selected", "true");
      if (before && before.parentNode === list) list.insertBefore(li, before);
      else list.append(li);
    }
    ids();
    setLoading(false);
    filter();
  };
  root.ocSetOptions = setOptions;

  // Server search, debounced; an older answer that arrives after a newer question is dropped.
  let timer;
  let asked = 0;
  const search = () => {
    clearTimeout(timer);
    const query = input.value;
    timer = setTimeout(async () => {
      const ticket = ++asked;
      if (!searchUrl) {
        // The listener answers with root.ocSetOptions(items, query); that also ends the loading row.
        setLoading(true);
        emitOcEvent(root, "oc-combobox-search", { query }, { reason: "search", source: "user" });
        return;
      }
      setLoading(true);
      try {
        const url = searchUrl + encodeURIComponent(query);
        const init = { headers: { Accept: "application/json" } };
        const res = await (win.fetch ? win.fetch(url, init) : fetch(url, init));
        const items = await res.json();
        if (ticket === asked) setOptions(Array.isArray(items) ? items : items?.data ?? []);
      } catch {
        if (ticket === asked) setLoading(false);
      }
    }, delay);
  };

  let hiddenLabel = null;
  const onInput = () => {
    // 0.18.1: the first key in an icon-only trigger replaces the invisible chosen label (no select() any more)
    if (hiddenLabel != null) {
      const v = input.value;
      if (hiddenLabel && v.startsWith(hiddenLabel)) input.value = v.slice(hiddenLabel.length);
      else if (v.length < hiddenLabel.length) input.value = "";
      hiddenLabel = null;
    }
    // 0.18.0: an icon-only trigger shows the query while you type (CSS: [data-typing])
    root.toggleAttribute("data-typing", input.value !== "");
    fitTypingField(root, input);
    setOpen(true);
    if (remote) { search(); updateCustom(input.value); }
    filter();
  };
  const onKey = (e) => {
    const items = enabled();
    const at = items.findIndex((o) => o.hasAttribute("data-active"));
    const move = (i) => { setOpen(true); setActive(items[(i + items.length) % items.length] ?? null); e.preventDefault(); };
    if (e.key === "ArrowDown") move(root.dataset.open === "false" ? Math.max(at, 0) : at + 1);
    else if (e.key === "ArrowUp") move(at <= 0 ? items.length - 1 : at - 1);
    else if (e.key === "Home" && root.dataset.open !== "false") move(0);
    else if (e.key === "End" && root.dataset.open !== "false") move(items.length - 1);
    else if (e.key === "Enter" && at >= 0 && root.dataset.open !== "false") { e.preventDefault(); choose(items[at]); }
    else if (e.key === "Enter" && root.dataset.open === "false") { e.preventDefault(); setOpen(true); }
    else if (e.key === "Escape" && root.dataset.open !== "false") { e.preventDefault(); setOpen(false); }
  };
  // An icon-only trigger hides the chosen label in its field. 0.18.1: no select() (the selection showed the label as grey
  // text over the icon): the caret goes to the end of the label (on click too) and the first key replaces it (onInput).
  const iconOnly = root.classList.contains("oc-combobox--icon-only");
  const selectHidden = () => {
    if (!iconOnly || root.hasAttribute("data-typing")) return;
    hiddenLabel = input.value;
    try { input.setSelectionRange(input.value.length, input.value.length); } catch { /* not a text field */ }
  };
  const onClickInput = () => { selectHidden(); if (root.dataset.open === "false") setOpen(true); };
  // A press in the list (an option, the scrollbar, the footer) keeps the focus in the field; a link still follows its click.
  const onDown = (e) => e.preventDefault();
  const onClick = (e) => {
    const link = e.target.closest(".oc-combobox-footer a");
    if (link) {
      emitOcEvent(root, "oc-combobox-manage", { href: link.getAttribute("href") }, { reason: "manage", source: "user" });
      setOpen(false);
      return;
    }
    choose(e.target.closest(OPTION));
  };
  const onFocus = (e) => {
    if (e?.target === input) selectHidden();
    // Focus from a script or autofocus (a dialog that opens) keeps the list closed; a click opens it right after.
    if (e?.target === input && !root.contains(e.relatedTarget) && !focusFromTab()) root.dataset.open = "false";
    input.setAttribute("aria-expanded", String(root.dataset.open !== "false"));
    if (root.dataset.open !== "false") showPortal(true);
  };
  const onBlur = (e) => {
    if (root.contains(e.relatedTarget) || popup.contains(e.relatedTarget)) return;
    root.removeAttribute("data-typing");
    root.removeAttribute("data-typing-end");
    input.setAttribute("aria-expanded", "false");
    root.removeAttribute("data-open");
    showPortal(false);
    setActive(null);
  };

  input.addEventListener("input", onInput);
  input.addEventListener("keydown", onKey);
  input.addEventListener("click", onClickInput);
  popup.addEventListener("mousedown", onDown);
  popup.addEventListener("click", onClick);
  root.addEventListener("focusin", onFocus);
  root.addEventListener("focusout", onBlur);
  const chosen = options().find((o) => o.getAttribute("aria-selected") === "true");
  if (chosen && slot) slot.innerHTML = visualHtml(chosen) ?? placeholderIcon;
  if (custom) custom.hidden = true;
  return () => {
    clearTimeout(timer);
    showPortal(false);
    input.removeEventListener("input", onInput);
    input.removeEventListener("keydown", onKey);
    input.removeEventListener("click", onClickInput);
    popup.removeEventListener("mousedown", onDown);
    popup.removeEventListener("click", onClick);
    root.removeEventListener("focusin", onFocus);
    root.removeEventListener("focusout", onBlur);
    delete root.ocSetOptions;
    delete root.dataset.ocBound;
  };
}

/** Starts every .oc-combobox[data-oc-combobox] in scope. Returns a function that stops them. */
export function initCombobox(scope = document) {
  const stops = [...scope.querySelectorAll(".oc-combobox[data-oc-combobox]")].map(bindCombobox);
  return () => stops.forEach((stop) => stop());
}

// Starts on its own as /js/oc-combobox.js (`npx omniaui copy-js combobox`), with ?auto in the URL or data-oc-auto on
// the tag.
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-combobox") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart()) {
  const boot = () => initCombobox(document);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}
