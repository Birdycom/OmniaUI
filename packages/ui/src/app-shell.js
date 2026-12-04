// File: packages/ui/src/app-shell.js
// Map: is the sidebar an overlay? -> close (uncheck + change event + focus) -> document listeners (link click, Escape) -> boot
// 0.18.0: the app shell block (.oc-block-shell) opens its sidebar with a hidden checkbox (.oc-block-shell-toggle), no
// JavaScript. On a small screen (< 48rem) or in a narrow shell (<= 44rem) the open sidebar lies over the page; a click
// outside closes it with CSS, but a link inside it (an in-page anchor, an Inertia or Livewire visit) and Escape cannot.
// This script closes it in those two cases. On a wide shell the checkbox folds the sidebar to icons: then nothing happens.
// One set of document listeners serves every shell on the page, also shells added later (React, Vue, wire:navigate).
// React and Vue (BlockAppShell / OcBlockAppShell) call initAppShells() themselves; plain HTML loads
// <script type="module" src="/js/oc-app-shell.js"></script> (`npx omniaui copy-js app-shell`); Blade and Livewire
// (<x-oc::block.app-shell>) carry the same code inline.

// <oc-app-shell-core>
const OC_SHELL_SMALL = "(max-width: 47.99rem)";
const OC_SHELL_NARROW_REM = 44;

/** True when the open sidebar of this shell lies over the page (small screen or narrow shell), not folded to icons. */
function ocShellIsOverlay(shell) {
  if (typeof window.matchMedia === "function" && window.matchMedia(OC_SHELL_SMALL).matches) return true;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return shell.getBoundingClientRect().width <= OC_SHELL_NARROW_REM * rem;
}

/** Uncheck the toggle (a change event keeps a Vue v-model or Livewire binding in step) and return the focus to it. */
function ocShellClose(toggle, focus) {
  toggle.checked = false;
  toggle.dispatchEvent(new Event("change", { bubbles: true }));
  if (focus) toggle.focus({ preventScroll: true });
}

function ocShellOpenToggle(shell) {
  const toggle = shell.querySelector(":scope > .oc-block-shell-toggle");
  return toggle && toggle.checked && ocShellIsOverlay(shell) ? toggle : null;
}

/** An open popover or dialog (an older browser without :popover-open only checks dialogs). */
function ocShellLayerOpen() {
  try {
    return !!document.querySelector(":popover-open, dialog[open]");
  } catch {
    return !!document.querySelector("dialog[open]");
  }
}

function ocShellListen() {
  if (window.__ocAppShell) return;
  window.__ocAppShell = true;
  // A link in the overlay sidebar: close it (the visit itself goes on; a <summary> or button does not close it).
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.(".oc-block-shell > .oc-sidebar a[href]");
    const toggle = link && ocShellOpenToggle(link.closest(".oc-block-shell"));
    if (toggle) ocShellClose(toggle, false);
  });
  // Escape closes the overlay sidebar, unless an open popover or dialog takes that Escape first.
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (ocShellLayerOpen()) return;
    for (const shell of document.querySelectorAll(".oc-block-shell")) {
      const toggle = ocShellOpenToggle(shell);
      if (toggle) { ocShellClose(toggle, true); event.preventDefault(); }
    }
  });
}
// </oc-app-shell-core>

/** Wire the link-click and Escape handling for every app shell (once per page; safe to call again). */
export function initAppShells() {
  if (typeof document === "undefined") return;
  ocShellListen();
}

/** For tests: whether this shell's open sidebar counts as an overlay right now. */
export const isAppShellOverlay = (shell) => ocShellIsOverlay(shell);

// Starts on its own when loaded straight from a <script type="module"> tag (/js/oc-app-shell.js or ?auto).
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-app-shell") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart()) initAppShells();
