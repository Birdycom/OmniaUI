// File: packages/vue/src/composables/settle.ts
// Map: properties that do not move an element -> moving animations around an anchor -> whenSettled
// 0.18.0: a floating panel (the combobox list, a popover) that opens while its anchor still moves (a sheet or drawer
// sliding in, a dialog scaling up) waits until it has arrived. Firefox places an anchored panel where its anchor was a
// frame or more earlier, so a panel shown during the slide trails behind; shown after it, it sits right in every browser.
// Same logic as whenSettled in packages/ui/src/combobox.js.

/** Animated properties that do not move an element; any other (translate, scale, transform, inset, margin, size ...) may. */
const STILL = /^(offset|easing|composite|computedOffset|opacity|color|caretColor|accentColor|outline\w*|background\w*|border\w*Color|boxShadow|textShadow|textDecorationColor|fill|stroke|filter|backdropFilter|visibility|display|overlay|contentVisibility|zIndex|cursor|pointerEvents)$/;

/** True when `a` is a running animation with an end, on `anchor` or one of its parents, that moves it. */
function moves(a: Animation, anchor: Element, doc: Document): boolean {
  const fx = a.effect as KeyframeEffect | null;
  const target = fx?.target;
  if (!fx || !target || fx.pseudoElement || typeof target.contains !== "function" || !target.contains(anchor)) return false;
  if (a.playState !== "running" && !a.pending) return false;
  if (a.timeline && a.timeline !== doc.timeline) return false;
  if (!Number.isFinite(Number(fx.getComputedTiming?.().endTime))) return false;
  let frames: ComputedKeyframe[];
  try { frames = fx.getKeyframes(); } catch { return true; }
  return frames.some((k) => Object.keys(k).some((p) => !STILL.test(p)));
}

/**
 * Calls `done` once nothing around `anchor` moves any more: at once when no animation runs, else when the running ones
 * have finished, at most after `max` ms. Returns a function that cancels the wait.
 */
export function whenSettled(anchor: Element | null | undefined, done: () => void, max = 1000): () => void {
  const doc = anchor?.ownerDocument;
  const running = () => (anchor && doc && typeof doc.getAnimations === "function" ? doc.getAnimations().filter((a) => moves(a, anchor, doc)) : []);
  const first = running();
  if (!first.length) { done(); return () => {}; }
  const win = doc?.defaultView ?? globalThis;
  let over = false;
  const finish = () => { if (over) return; over = true; win.clearTimeout(timer); done(); };
  const timer = win.setTimeout(finish, max);
  const wait = (list: Animation[]): void => {
    Promise.all(list.map((a) => a.finished.catch(() => undefined))).then(() => {
      if (over) return;
      const more = running();
      if (more.length) wait(more);
      // one frame later: Firefox still places an anchored panel at an older place in the frame the animation ends
      else if (typeof win.requestAnimationFrame === "function") win.requestAnimationFrame(finish);
      else finish();
    });
  };
  wait(first);
  return () => { over = true; win.clearTimeout(timer); };
}
