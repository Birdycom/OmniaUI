// File: packages/react/src/blocks/BlockSidebar05.tsx | Map: BlockSidebar05 (items that fold a submenu with details/summary)
// Snippet: packages/blocks/blocks/sidebar-05.html. BlockSidebar01..05 share one frame; only the variant differs.
// 0.18.0: no demo content without props (brand, groups, user and breadcrumbs only when passed).
import { forwardRef } from "react";
import { SidebarBlockFrame } from "../blockParts/SidebarBlockFrame";
import type { SidebarBlockProps } from "../blockParts/SidebarBlockFrame";

export type BlockSidebar05Props = SidebarBlockProps;

/** `.oc-block-sb` with `.oc-sidebar-collapsible`: menu items that expand a submenu (native details/summary). */
export const BlockSidebar05 = forwardRef<HTMLDivElement, BlockSidebar05Props>(function BlockSidebar05(props, ref) {
  return <SidebarBlockFrame ref={ref} defaults={{ submenu: "collapsible" }} {...props} />;
});
