// File: packages/react/src/blocks/BlockSidebar04.tsx | Map: BlockSidebar04 (sidebar-01 groups on a floating panel)
// Snippet: packages/blocks/blocks/sidebar-04.html. BlockSidebar01..05 share one frame; only the variant differs.
// 0.18.0: no demo content without props (brand, groups, user and breadcrumbs only when passed).
import { forwardRef } from "react";
import { SidebarBlockFrame } from "../blockParts/SidebarBlockFrame";
import type { SidebarBlockProps } from "../blockParts/SidebarBlockFrame";

export type BlockSidebar04Props = SidebarBlockProps;

/** `.oc-block-sb--floating` + `.oc-sidebar--floating`: the sidebar as a rounded, shadowed panel over a muted page. */
export const BlockSidebar04 = forwardRef<HTMLDivElement, BlockSidebar04Props>(function BlockSidebar04(props, ref) {
  return <SidebarBlockFrame ref={ref} defaults={{ floating: true }} {...props} />;
});
