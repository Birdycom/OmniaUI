// File: packages/ui/src/modal-order.js
// Map: one MutationObserver per document on dialog[open] (+ close events) -> opening order -> topModalDialog() / onModalChange()
// 0.19.0: the modal dialog on top is the one opened last, wherever it sits in the page (nested dialogs, portals).
// Used by the toast containers (React, Vue) to move into the dialog on top, so their buttons stay clickable.

const states = new WeakMap();

function track(doc) {
  let state = states.get(doc);
  if (state) return state;
  state = { opened: [], listeners: new Set() };
  states.set(doc, state);
  const notify = () => {
    for (const fn of [...state.listeners]) fn();
  };
  const Observer = doc.defaultView?.MutationObserver;
  if (Observer && doc.documentElement) {
    new Observer((records) => {
      let changed = false;
      for (const record of records) {
        if (record.type === "attributes") {
          if (record.target.localName !== "dialog") continue;
          const at = state.opened.indexOf(record.target);
          if (at > -1) state.opened.splice(at, 1);
          if (record.target.hasAttribute("open")) state.opened.push(record.target);
          changed = true;
        } else if (state.opened.some((dialog) => !dialog.isConnected)) {
          // An open dialog taken out of the page leaves the top layer too.
          state.opened = state.opened.filter((dialog) => dialog.isConnected);
          changed = true;
        }
      }
      if (changed) notify();
    }).observe(doc.documentElement, { attributes: true, attributeFilter: ["open"], subtree: true, childList: true });
  }
  doc.addEventListener("close", (event) => {
    if (event.target?.localName === "dialog") notify();
  }, true);
  return state;
}

/** The open modal dialog that was opened last (page order for dialogs opened before tracking started), or null. */
export function topModalDialog(doc = globalThis.document) {
  if (!doc) return null;
  const { opened } = track(doc);
  let open;
  try {
    open = [...doc.querySelectorAll("dialog:modal")];
  } catch {
    return null; // no :modal support (old browsers, jsdom without it)
  }
  // Array sort is stable: untracked dialogs (index -1) keep their page order below the tracked ones.
  open.sort((a, b) => opened.indexOf(a) - opened.indexOf(b));
  return open[open.length - 1] ?? null;
}

/** Calls fn whenever a dialog opens or closes (also one taken out of the page); returns the unsubscribe function. */
export function onModalChange(fn, doc = globalThis.document) {
  if (!doc) return () => {};
  const state = track(doc);
  state.listeners.add(fn);
  return () => {
    state.listeners.delete(fn);
  };
}
