// File: packages/ui/src/app-shell.d.ts
// Types for the app shell script (closes the overlay sidebar after a link or on Escape).

/** Wire the link-click and Escape handling for every .oc-block-shell (once per page; safe to call again). */
export function initAppShells(): void;
/** Whether the open sidebar of this shell lies over the page (small screen or narrow shell). */
export function isAppShellOverlay(shell: HTMLElement): boolean;
