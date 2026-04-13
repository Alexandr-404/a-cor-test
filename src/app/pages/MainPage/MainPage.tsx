import { useCallback, useState } from "react";

import { Sidebar } from "../../components/Sidebar/Sidebar";
import { Stack, type TreeNode } from "@alphacore/ui-kit";
import { SearchBar } from "../../components/SearchBar/SearchBar";
import type { FilterState } from "../../shared/types/tree";
import { MainArea } from "../../components/MainArea/MainArea";
import { findNode } from "../../utils/treeUtils";
import { treeData } from "../../mock/mock";

import styles from "./MainPage.module.scss";

const initialFilters: FilterState = {
  assignedToMe: false,
  allAssigned: false,
  inLibrary: false,
  notInLibrary: false,
};

export const MainPage = () => {
  const [expandedNodes, setExpandedNodes] = useState<Set<number>>(new Set());
  const [selectedNodeIds, setSelectedNodeIds] = useState<number[]>([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);

  //   const handleSelectNode = (node: TreeNode, checked?: boolean) => {
  //     setSelectedNodeIds((prev) =>
  //       checked ? [...prev, node.id] : prev.filter((id) => id !== node.id),
  //     );
  //   };

  const handleFilterChange = useCallback(
    (key: keyof FilterState, value: boolean) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const handleSelectNode = useCallback((node: TreeNode, checked?: boolean) => {
    setSelectedNodeIds((prev) =>
      checked ? [...prev, node.id] : prev.filter((id) => id !== node.id),
    );
    // Показываем описание при любом клике на узел
    const found = findNode(treeData, node.id);
    if (found) setSelectedNode(found);
  }, []);
  console.log("selectedNode:", { selectedNode });
  return (
    <Stack className={styles.container}>
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filters={filters}
        onFilterChange={handleFilterChange}
      />
      <Stack className={styles.main}>
        <Sidebar
          searchQuery={searchQuery}
          expandedNodes={expandedNodes}
          setExpandedNodes={setExpandedNodes}
          selectedNodeIds={selectedNodeIds}
          onSelectNode={handleSelectNode}
        />
        <MainArea selectedNode={selectedNode} />
      </Stack>
    </Stack>
  );
};
