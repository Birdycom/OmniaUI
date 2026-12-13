// File: packages/ui/src/back-link.js
// Map: same-site history? -> bind one .oc-back-link[data-oc-back] (label, click) -> bind every one -> boot
// Back link with a fallback: <a class="oc-back-link" href="/products" data-oc-back data-oc-fallback-label="Back to Products">Back</a>.
// When the visitor came from a page of the same site (document.referrer on this origin, or more than one entry in the
// tab's history), a click goes back (history.back()) so filters and scroll position stay. Otherwise the link simply
// follows its href (the fallback) and, with data-oc-fallback-label, shows that label. Without the script it is a plain link.
// 0.18.0: a plain click first dispatches a cancelable `oc-back` event on the link; preventDefault() in a listener
// (link.addEventListener("oc-back", e => { e.preventDefault(); closePanel(); })) replaces the navigation.
// 0.19.0: oc-* events carry detail.reason, detail.source and detail.cancel() (see events.js); e.detail.cancel() on
// oc-back does the same as e.preventDefault().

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

/** True when going back stays on this site: the referrer has this origin, or the tab has more than one history entry. */
export function canGoBack(win = typeof window === "undefined" ? undefined : window) {
  if (!win) return false;
  try {
    const ref = win.document.referrer;
    if (ref && new URL(ref).origin === win.location.origin) return true;
  } catch {
    // An unparsable referrer counts as none.
  }
  return win.history.length > 1;
}

/** Bind one back link: fallback label now, history.back() on a plain click when there is somewhere to go back to. */
export function bindBackLink(link) {
  if (!link || link.dataset.ocBound !== undefined) return;
  link.dataset.ocBound = "";
  const win = link.ownerDocument.defaultView;
  const back = canGoBack(win);
  const label = link.dataset.ocFallbackLabel;
  if (!back && label) link.textContent = label;
  link.addEventListener("click", (event) => {
    // Ctrl/Cmd/Shift/middle click: let the browser open the fallback href in a new tab or window.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // 0.18.0: a cancelable oc-back event first; a listener that calls preventDefault() or e.detail.cancel() runs its own back action.
    if (emitOcEvent(link, "oc-back", null, { reason: "back", source: "user", cancelable: true }).defaultPrevented) {
      event.preventDefault();
      return;
    }
    if (!canGoBack(win)) return;
    event.preventDefault();
    win.history.back();
  });
}

/** Bind every .oc-back-link[data-oc-back] under scope. */
export function initBackLinks(scope = document) {
  scope.querySelectorAll(".oc-back-link[data-oc-back], a[data-oc-back]").forEach(bindBackLink);
}

// Starts on its own as /js/oc-back-link.js (`npx omniaui copy-js`), with ?auto in the URL or data-oc-auto on the tag.
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-back-link") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart()) {
  const boot = () => initBackLinks(document);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}
