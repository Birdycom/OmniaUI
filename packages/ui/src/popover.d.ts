// File: packages/ui/src/popover.d.ts
// Types for the popover settle script (0.18.0): a .oc-popover opened while its trigger still moves waits until it stands still.

/** Calls `done` once nothing around `anchor` moves any more (at once, or after the running animations plus one frame, at
 *  most after `max` ms). Returns a function that cancels the wait. Same logic as whenSettled in combobox.js. */
export function whenSettled(anchor: Element | null | undefined, done: () => void, max?: number): () => void;
/** The element a popover opens from: event.source (showPopover({ source })), else the button with popovertarget or commandfor = its id. */
export function popoverSource(panel: Element | null | undefined, event?: Event & { source?: Element | null }): Element | null;
/** beforetoggle of one .oc-popover: an open while its source moves is turned down and done again with
 *  showPopover({ source }) once it stands still (data-oc-settling on the closed panel meanwhile; removing it cancels the
 *  open). Closing ends the wait. A panel a wrapper already marked (React, Vue) is left alone. True when the open waits. */
export function settlePopover(panel: HTMLElement, event: Event & { newState?: string; source?: Element | null }): boolean;
/** Installs one capture listener for beforetoggle on a document (once); returns the document. */
export function installPopovers(doc?: Document | null): Document | null;
