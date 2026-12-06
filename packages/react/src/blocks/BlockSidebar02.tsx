// File: packages/react/src/blocks/BlockSidebar02.tsx | Map: BlockSidebar02 (group labels as details/summary)
// Snippet: packages/blocks/blocks/sidebar-02.html. BlockSidebar01..05 share one frame; only the variant differs.
// 0.18.0: no demo content without props (brand, groups, user and breadcrumbs only when passed).
import { forwardRef } from "react";
import { SidebarBlockFrame } from "../blockParts/SidebarBlockFrame";
import type { SidebarBlockProps } from "../blockParts/SidebarBlockFrame";

export type BlockSidebar02Props = SidebarBlockProps;

/** `.oc-block-sb` with `.oc-block-sb-group` details: each group label folds its group (native details). */
export const BlockSidebar02 = forwardRef<HTMLDivElement, BlockSidebar02Props>(function BlockSidebar02(props, ref) {
  return <SidebarBlockFrame ref={ref} defaults={{ collapsibleGroups: true }} {...props} />;
});
