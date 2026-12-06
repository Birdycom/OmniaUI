// File: packages/react/src/blocks/BlockSidebar03.tsx | Map: BlockSidebar03 (items with always visible submenus)
// Snippet: packages/blocks/blocks/sidebar-03.html. BlockSidebar01..05 share one frame; only the variant differs.
// 0.18.0: no demo content without props (brand, groups, user and breadcrumbs only when passed).
import { forwardRef } from "react";
import { SidebarBlockFrame } from "../blockParts/SidebarBlockFrame";
import type { SidebarBlockProps } from "../blockParts/SidebarBlockFrame";

export type BlockSidebar03Props = SidebarBlockProps;

/** `.oc-block-sb` with `.oc-sidebar-menu-sub`: menu items with nested lists that stay visible, guided by a line. */
export const BlockSidebar03 = forwardRef<HTMLDivElement, BlockSidebar03Props>(function BlockSidebar03(props, ref) {
  return <SidebarBlockFrame ref={ref} defaults={{ submenu: "list" }} {...props} />;
});
