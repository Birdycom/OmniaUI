// File: packages/ui/src/menu.d.ts
// Types for the dropdown menu keyboard (0.18.0, WAI-ARIA menu button pattern on .oc-dropdown-menu).

/** True for a menu that gets the menu pattern: role="menu" or no role outside <nav>, and not data-oc-menu="off". */
export function isAppMenu(menu: Element | null | undefined): boolean;
/** The usable items of one menu level (the menu or a sub-menu), without the items of deeper sub-menus. */
export function menuItems(level: Element): HTMLElement[];
/** The trigger of a menu (popovertarget or aria-controls pointing at its id). */
export function menuTrigger(menu: Element | null | undefined): HTMLElement | null;
/** Is the menu open (popover open, or its .oc-dropdown wrapper has .is-open). */
export function isMenuOpen(menu: Element): boolean;
/** Adds role="menu" / "menuitem" / "separator", aria-haspopup on the trigger and sub-menu items (kept when already set). */
export function applyMenuRoles(menu: Element): void;
/** Focuses the first or last item of a menu level. */
export function focusMenu(level: Element, which?: "first" | "last"): HTMLElement | undefined;
/** Closes a menu (popover, or "oc-menu-close" in toggle mode) and focuses its trigger. */
export function closeMenuEl(menu: HTMLElement, options?: { focusTrigger?: boolean }): void;
/** Keydown inside a menu: arrows, Home / End, type-ahead, sub-menus, Escape, Tab. True when the key was used. */
export function menuKeydown(event: KeyboardEvent, menu: HTMLElement): boolean;
/** Keydown on a trigger: ArrowDown / ArrowUp open the menu on the first / last item. */
export function triggerKeydown(event: KeyboardEvent, menu: HTMLElement): boolean;
/** Installs the delegated menu keyboard on a document once; returns the document. */
export function installMenus(doc?: Document | null): Document | null;
