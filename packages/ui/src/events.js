// File: packages/ui/src/events.js
// Map: reason/source lists -> emitOcEvent (detail with reason, source, cancel()) -> export
// 0.19.0: every oc-* event of the scripts carries detail.reason (why it fired), detail.source (who started it) and
// detail.cancel(). cancel() is preventDefault() on events that can really be cancelled (event.cancelable); on all
// other events it does nothing and logs a console warning. The scripts are copied one by one (npx omniaui copy-js),
// so each script carries its own copy of the block between the oc-event marker comments below; a test keeps
// those copies identical to this file.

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

/** Values of detail.source: "user" (click, key, drag, typing), "api" (a call from code), "system" (timer, resize, start-up),
 * "agent" (the agent bridge, agent.js: an AI agent in the browser acting through snapshot/query/act). */
export const OC_EVENT_SOURCES = Object.freeze(["user", "api", "system", "agent"]);
/** Values of detail.reason used by the scripts (an event may also keep an older reason value it already had). */
export const OC_EVENT_REASONS = Object.freeze([
  "select", "clear", "custom", "input", "search", "manage", "submit", "timer", "sort", "filter", "page", "pageSize",
  "trashed", "toggle", "upload", "action", "bulk", "rename", "invalid", "move", "resize", "change", "error", "notice",
  "init", "reorder", "close", "back", "snapshot", "query", "confirm",
]);
export { emitOcEvent };
