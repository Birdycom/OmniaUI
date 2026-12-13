// File: packages/vue/src/composables/keys-d3.ts
// Map: tabs context (OcTabs compound) -> dialog context (OcDialog) -> popover context (OcPopover compound)
// Injection keys of the 0.17.0 compound components (provide in the root, inject in the parts).

import type { InjectionKey, Ref } from 'vue'
import type { OpenChangeDetails } from './useDialog'

/** Provided by OcTabs without `tabs`, injected by OcTabsList / OcTabsTrigger / OcTabsContent. */
export interface TabsContext {
  value: Ref<string | undefined>
  select: (value: string) => void
  /** Base of the tab and panel ids. */
  base: string
  variant: Ref<'pill' | 'vertical' | undefined>
  /** 0.18.0: true when an OcTabsContent with this value is mounted (and always before the tabs mount: server render). */
  hasPanel?: (value: string) => boolean
  /** Called by OcTabsContent on mount; returns the unregister function. */
  register?: (value: string) => () => void
}
export const tabsKey: InjectionKey<TabsContext> = Symbol('oc-tabs')

/** Provided by OcDialog, injected by OcDialogTrigger / OcDialogContent / OcDialogTitle / OcDialogDescription / OcDialogClose. */
export interface DialogContext {
  open: Ref<boolean>
  /** 0.19.0: details say why the dialog opened or closed (open-change). */
  setOpen: (open: boolean, details?: OpenChangeDetails) => void
  contentId: string
  titleId: string
  descriptionId: string
}
export const dialogKey: InjectionKey<DialogContext> = Symbol('oc-dialog')

/** Provided by OcPopover in compound mode, injected by OcPopoverTrigger / OcPopoverContent / OcPopoverAnchor. */
export interface PopoverContext {
  open: Ref<boolean>
  setOpen: (open: boolean) => void
  contentId: string
  /** 0.18.0: an id given on OcPopoverContent; the trigger then points to that one. */
  ownId?: Ref<string | undefined>
  /** @deprecated 0.18.0: no longer set; the panel opens with showPopover({ source }) instead of an anchor name. */
  anchorName?: string
  anchored: Ref<boolean>
  anchorEl: Ref<HTMLElement | null>
  triggerEl: Ref<HTMLElement | null>
  /** 0.18.0: set by OcPopoverContent: opens the panel from its source (or closes it); false when it cannot. */
  toggle?: { fn: (() => boolean) | null }
}
export const popoverKey: InjectionKey<PopoverContext> = Symbol('oc-popover-compound')

/** A value as part of an id: characters that do not belong in an id become a dash. */
export const idPart = (value: string) => value.replace(/[^A-Za-z0-9_-]+/g, '-')
