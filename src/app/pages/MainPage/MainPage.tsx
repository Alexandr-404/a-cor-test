import { useState } from "react";

import { Sidebar } from "../../components/Sidebar/Sidebar";
import type { TreeNode } from "@alphacore/ui-kit";

export const MainPage = () => {
  const [expandedNodes, setExpandedNodes] = useState<Set<number>>(new Set());
  const [selectedNodeIds, setSelectedNodeIds] = useState<number[]>([]);

  const handleSelectNode = (node: TreeNode, checked?: boolean) => {
    setSelectedNodeIds((prev) =>
      checked ? [...prev, node.id] : prev.filter((id) => id !== node.id),
    );
  };
  return (
    <Sidebar
      expandedNodes={expandedNodes}
      setExpandedNodes={setExpandedNodes}
      selectedNodeIds={selectedNodeIds}
      onSelectNode={handleSelectNode}
    />
  );
};
