import { Stack, Tree, type TreeNode } from "@alphacore/ui-kit";

import { treeData } from "../../mock/mock";
import { TreeToolbar } from "../TreeToolbar/TreeToolbar";
import { filterTree, getAllIds } from "../../utils/treeUtils";
import styles from "./Sidebar.module.scss";

type Props = {
  searchQuery: string;
  expandedNodes: Set<number>;
  setExpandedNodes: React.Dispatch<React.SetStateAction<Set<number>>>;
  selectedNodeIds: number[];
  onSelectNode: (node: TreeNode, checked?: boolean) => void;
};

export const Sidebar = ({
  searchQuery,
  expandedNodes,
  setExpandedNodes,
  selectedNodeIds,
  onSelectNode,
}: Props) => {
  const handleExpandAll = () => {
    setExpandedNodes(new Set(getAllIds(treeData)));
  };

  const handleCollapseAll = () => {
    setExpandedNodes(new Set());
  };

  const filtered = filterTree(treeData, searchQuery);

  return (
    <Stack className={styles.container}>
      <TreeToolbar
        onExpandAll={handleExpandAll}
        onCollapseAll={handleCollapseAll}
      />

      <Tree
        width={450}
        height={750}
        treeData={filtered}
        expandedNodes={expandedNodes}
        setExpandedNodes={setExpandedNodes}
        onSelectNode={onSelectNode}
        selectedNodeIds={selectedNodeIds}
        withCheckbox
        preExpand={false}
        clearParent
      />
    </Stack>
  );
};
