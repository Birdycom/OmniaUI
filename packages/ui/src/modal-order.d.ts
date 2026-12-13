// File: packages/ui/src/modal-order.d.ts
// Types for modal-order.js: the modal dialog opened last, and a change listener.

/** The open modal dialog that was opened last (page order for dialogs opened before tracking started), or null. */
export function topModalDialog(doc?: Document): HTMLDialogElement | null;

/** Calls fn whenever a dialog opens or closes (also one taken out of the page); returns the unsubscribe function. */
export function onModalChange(fn: () => void, doc?: Document): () => void;
