// File: packages/vue/src/blockParts/sidebarBlock.ts | Map: data types -> props -> initials helper
// 0.18.0: no demo data any more (brand, groups, user and breadcrumbs only when passed).
// Shared by the sidebar page blocks (OcBlockSidebar01..05). Lives outside src/blocks so the index generator does not list it.

export interface SidebarBlockSubItem {
  label: string
  href?: string
  current?: boolean
}

export interface SidebarBlockItem {
  label: string
  href?: string
  /** Webicon name ("mdi:cog-outline"). */
  icon?: string
  badge?: string | number
  /** aria-current="page". */
  current?: boolean
  /** Submenu: a visible list or, with submenu="collapsible", a details element. */
  items?: SidebarBlockSubItem[]
  /** Collapsible submenu opened on load. */
  open?: boolean
}

export interface SidebarBlockGroup {
  label?: string
  items: SidebarBlockItem[]
  /** Collapsible groups: opened on load (default true). */
  open?: boolean
}

export interface SidebarBlockBrand {
  title: string
  sub?: string
  /** Webicon name in the tile (default mdi:layers-outline). */
  icon?: string
  href?: string
}

export interface SidebarBlockUser {
  name: string
  email?: string
  /** Avatar text (default: the initials of the name). */
  initials?: string
}

export interface SidebarBlockCrumb {
  label: string
  href?: string
  /** Webicon name before the label. */
  icon?: string
}

export interface SidebarBlockProps {
  /** Brand row in the sidebar header; null hides it. */
  brand?: SidebarBlockBrand | null
  groups?: SidebarBlockGroup[]
  /** User row in the sidebar footer; null hides it. The `footer` slot replaces it. */
  user?: SidebarBlockUser | null
  /** Breadcrumb in the top bar of the main column. */
  breadcrumbs?: SidebarBlockCrumb[]
  /** Group labels as details/summary that fold the group. */
  collapsibleGroups?: boolean
  /** Submenus as visible lists ("list") or as details/summary ("collapsible"). */
  submenu?: 'list' | 'collapsible'
  /** Rounded, shadowed panel over a muted page (--floating). */
  floating?: boolean
  /** aria-label of the aside. */
  navLabel?: string
}

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase()
